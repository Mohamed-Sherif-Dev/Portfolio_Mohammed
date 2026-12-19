import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const hasUpstash =
  !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN;

const upstash = hasUpstash
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(3, "10 m"),
      prefix: "portfolio-contact",
    })
  : null;

// Fallback للتطوير فقط (مش فعّال على Vercel لأن كل instance ليه ذاكرة منفصلة)
const memory = new Map();

async function allowed(ip) {
  if (upstash) return (await upstash.limit(ip)).success;
  const now = Date.now();
  const hits = (memory.get(ip) || []).filter((t) => now - t < 600000);
  if (hits.length >= 3) return false;
  hits.push(now);
  memory.set(ip, hits);
  return true;
}

const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// WhatsApp template params: ممنوع newlines/tabs
const waClean = (s, max) =>
  s.replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim().slice(0, max);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(body) {
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const message = String(body?.message ?? "").trim();
  const errors = {};
  if (name.length < 2 || name.length > 80) errors.name = "Name must be 2-80 characters";
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Please enter a valid email";
  if (message.length < 10 || message.length > 2000)
    errors.message = "Message must be 10-2000 characters";
  return { name, email, message, errors };
}

async function sendEmail({ name, email, message }) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return null; // مش متفعّل

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      reply_to: email,
      subject: `📩 New portfolio message from ${name}`,
      text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px">
          <h2 style="margin:0 0 4px">New message from your portfolio</h2>
          <p style="color:#666;margin:0 0 16px">Sent via the Contact form</p>
          <p><b>Name:</b> ${escapeHtml(name)}</p>
          <p><b>Email:</b> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p><b>Message:</b></p>
          <div style="white-space:pre-wrap;background:#f5f5f5;padding:12px;border-radius:8px">${escapeHtml(message)}</div>
        </div>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return true;
}

async function sendWhatsApp({ name, email, message }) {
  const { WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_TO, WHATSAPP_TEMPLATE_NAME } =
    process.env;
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_TO || !WHATSAPP_TEMPLATE_NAME)
    return null; // مش متفعّل

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: WHATSAPP_TO,
        type: "template",
        template: {
          name: WHATSAPP_TEMPLATE_NAME,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: waClean(name, 60) },
                { type: "text", text: waClean(email, 100) },
                { type: "text", text: waClean(message, 400) },
              ],
            },
          ],
        },
      }),
    }
  );
  if (!res.ok) throw new Error(`WhatsApp ${res.status}: ${await res.text()}`);
  return true;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const ip =
    req.headers["x-real-ip"] ||
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    "unknown";

  try {
    if (!(await allowed(ip))) {
      return res
        .status(429)
        .json({ ok: false, error: "Too many requests. Please try again in a few minutes." });
    }
  } catch (e) {
    console.error("[contact] rate limit error:", e); // لو Upstash وقع منوقفش الرسائل الحقيقية
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid request." });
    }
  }

  // Honeypot: البوت بياخد "نجاح" وهمي ومفيش حاجة بتتبعت
  if (body?.website) return res.status(200).json({ ok: true });

  const { name, email, message, errors } = validate(body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, error: "Please check the form fields.", fields: errors });
  }

  const [emailRes, waRes] = await Promise.allSettled([
    sendEmail({ name, email, message }),
    sendWhatsApp({ name, email, message }),
  ]);

  if (emailRes.status === "rejected") console.error("[contact] email failed:", emailRes.reason);
  if (waRes.status === "rejected") console.error("[contact] whatsapp failed:", waRes.reason);

  const delivered =
    (emailRes.status === "fulfilled" && emailRes.value === true) ||
    (waRes.status === "fulfilled" && waRes.value === true);

  if (!delivered) {
    return res.status(502).json({
      ok: false,
      error: "Couldn't send your message right now. Please try again or email me directly.",
    });
  }
  return res.status(200).json({ ok: true });
}