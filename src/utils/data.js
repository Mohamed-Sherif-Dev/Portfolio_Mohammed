import {
  Code2,
  Briefcase,
  Award,
  Rocket,
  Heart,
  Coffee,
  BookOpen,
  Zap,
  Database,
  Server,
  Cloud,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import POROJECT_IMG_8 from "../assets/images/project-8.png";
import POROJECT_IMG_F15 from "../assets/images/Front-15.png";
import POROJECT_IMG_b1 from "../assets/images/backend1.jpeg";
import Backend2 from "../assets/images/backend2.jfif";
import ProjectRect from "../assets/images/learning-platform-frontend.png";
import appointment from "../assets/images/appointmen.png";
import BACKEND_ECOMMERCE from "../assets/images/backend-ecommerce.jpeg";
import Devgigs from "../assets/images/devgigs.png";
import ai_Task_Manager from "../assets/images/ai-Task.png";
import cryptovision from "../assets/images/cryptovision.png";
import DevCanvas from "../assets/images/DevCanvas.png";
import MindFlow from "../assets/images/MindFlow.png";
import GitPulse from "../assets/images/GitPulse.png";
import DevMarket_API from "../assets/images/DevMarketAPI.png";
import ConnectAPI from "../assets/images/ConnectAPI.png";
import TrackFlow_backend from "../assets/images/TrackFlow-backend.png";
import Git_Assistant from "../assets/images/Git_Assistant.png";
import Git_Assistant2 from "../assets/images/Git_Assistant2.png";
import API_Contract from "../assets/images/API-Contract.png";
import HireFlow_AI from "../assets/images/HireFlow.png";
import NestSocial_API from "../assets/images/NestSocial-API.png";
import LUXE from "../assets/images/LUXE.png";
import Safarni from "../assets/images/safarni.png";
import DtaPlus from "../assets/images/DataPulse.png";
import RestoProe from "../assets/images/RestoProe.png";
import Swagger from "../assets/images/Swagger.png";
import SaaSPlatfor from "../assets/images/SaaS-Platfor.png";
import Platfrom from "../assets/images/Platfrom.png";
import FlowSync from "../assets/images/FlowSync.png";
import LadingPage from "../assets/images/سكون برو _ جهاز تدليك الرقبة والأكتاف الحراري اللاسلكي - الدفع عند الاستلام - Google Chrome 09_12_2026 04_31_12 م.png";
import LadingPage2 from "../assets/images/LadingPage2.png";
import SportivaImg from "../assets/images/SPORTIVA _ Performance Sportswear, Footwear & Gym Gear - Google Chrome 14_12_2026 04_46_54 م.png";
import meridia from "../assets/images/meridia.png";
import NexoraImg from "../assets/images/NexoraImg.png";
import veyraHealth from "../assets/images/veyraHealth.png";
export const SKILLS_CATEGORY = [
  {
    title: "Frontend",
    icon: Code2,
    description: "Crafting beautiful, responsive user interfaces",
    skills: [
      { name: "React", level: 95, color: "bg-blue-500" },
      { name: "TypeScript", level: 90, color: "bg-blue-600" },
      { name: "Next.js", level: 88, color: "bg-gray-800" },
      { name: "Tailwind CSS", level: 92, color: "bg-cyan-500" },
    ],
  },

  {
    title: "Backend",
    icon: Server,
    description: "Building scalable and efficient server-side applications",
    skills: [
      { name: "Node.js", level: 90, color: "bg-green-600" },
      { name: "JavaScript", level: 90, color: "bg-yellow-500" },
      { name: "Express.js", level: 85, color: "bg-gray-700" },
      { name: "REST API", level: 88, color: "bg-orange-500" },
    ],
  },

  {
    title: "Databases",
    icon: Database,
    description: "Designing and managing data storage solutions",
    skills: [
      { name: "MongoDB", level: 87, color: "bg-green-600" },
      { name: "MySQL", level: 82, color: "bg-blue-600" },
      { name: "PostgreSQL", level: 80, color: "bg-indigo-600" },
      { name: "Prisma", level: 80, color: "bg-indigo-600" },
    ],
  },

  {
    title: "DevOps",
    icon: Cloud,
    description: "Deploying and scaling applications",
    skills: [
      { name: "Docker", level: 82, color: "bg-blue-600" },
      { name: "Vercel", level: 90, color: "bg-gray-900" },
      { name: "Git", level: 95, color: "bg-orange-700" },
    ],
  },
];

export const TECH_STACK = [
  "JavaScript",
  "HTML5",
  "CSS3",
  "Vite",
  "Figma",
  "Notion",
  "Tailwind CSS",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
];

export const STATS = [
  { number: "35+", label: "Projects Completed" },
  { number: "3+", label: "Years Experience" },
  { number: "20+", label: "Technologies" },
  { number: "90%", label: "Client Satisfaction" },
];

export const PROJECTS = [

{
    id: 35,
    title: "Veyra Health – Multi-Tenant Healthcare SaaS Platform",
    description:
      "Full-stack multi-tenant healthcare platform uniting a patient booking portal, multi-branch hospital workspace (scheduling, live queues, EHR, inpatient beds, lab, pharmacy, and billing), and a super admin console—secured with PostgreSQL Row-Level Security (RLS), role-based access control, and transactional double-booking prevention.",
    image: veyraHealth,
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "RLS",
      "Zod",
    ],
    liveUrl: "https://veyra-health-mu.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/veyra-health",
    featured: true,
    category: "Full Stack",
  },

  {
    id: 34,
    title: "MERIDIA — Luxury Travel Marketplace",
    description:
      "Full-stack bilingual (AR/EN with RTL/LTR) multi-vendor luxury travel marketplace built with Next.js App Router, TypeScript, Tailwind CSS, and Supabase. Features PostgreSQL with Row Level Security (RLS), role-based access control (RBAC), Supabase Auth, a live Trip Builder saving drafts to the database, a central Admin Console for managing users and provider approvals, dynamic commission architecture, and clean separation between live data and demo adapters.",
    image: meridia,
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Zod",
      "Framer Motion",
    ],
    liveUrl: "https://meridia-marketplace.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/meridia-marketplace",
    featured: true,
    category: "Full Stack",
  },

  {
    id: 1,
    title: "نيكسورا (Nexora) — منصة تجارة إلكترونية متكاملة (Full Stack)",
    description:
      "منصة تجارة إلكترونية متكاملة بتجربة عربية كاملة (RTL) مبنية بمعمارية حديثة تشمل واجهة متجر سريعة، بحثاً وفلترة متقدمة، سلة تسوق ومفضلة، إتمام طلب مع التحقق الكامل للأسعار والمخزون والكوبونات على الخادم، حسابات عملاء وإدارة عناوين، ولوحة تحكم إدارة شاملة للمنتجات ورفع الصور المباشر، الطلبات، الأقسام، المخزون، التقييمات، وإعدادات المتجر.",
    image: NexoraImg,
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase",
      "PostgreSQL & RLS",
      "Supabase Storage",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Framer Motion",
      "RTL Architecture",
    ],
    liveUrl: "https://nexora-modern-tech-commerce.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/Nexora-Modern-Tech-Commerce",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 2,
    title:
      "أوريليا ريزيدنسز (AURELIA RESIDENCES) — صفحة هبوط عقارية فاخرة لتوليد العملاء المحتملين",
    description:
      "قالب صفحة هبوط عقارية فاخر ومصمم خصيصاً لزيادة التحويلات وجذب العملاء المحتملين (Lead Generation) للمطورين العقاريين وشركات التسويق العقاري في مصر والسعودية والإمارات ودول الخليج. يتميز التصميم بهوية بصرية راقية (الأخضر الغامق، العاجي الدافئ، والبرونزي) مع دعم كامل للغة العربية واتجاه RTL، وبنية بيانات مركزية تتيح تخصيص اسم المشروع والوحدات وخطط السداد والعملات وصيغ الهواتف لكل سوق بسهولة تامة دون تعديل مكونات الواجهة.",
    image: LadingPage2,
    tags: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "React 19",
      "Lucide React",
      "SEO Optimization",
      "Responsive Design",
      "RTL Architecture",
    ],
    liveUrl: "https://luxury-real-estate-lead-generation-iota.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/Luxury-Real-Estate-Lead-Generation-Landing-Page.git",
    featured: true,
    category: "Frontend",
  },
  {
    id: 3,
    title: "Scalable Auth System – Enterprise Authentication API",
    description:
      "Production-ready authentication and authorization system built with NestJS. Features JWT access & refresh tokens with rotation, RBAC, OAuth (Google & GitHub), 2FA, email verification, Redis-based token blacklisting, and advanced security mechanisms like rate limiting and brute-force protection.",
    image: Swagger,
    tags: [
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "JWT",
      "OAuth",
      "RBAC",
    ],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/Scalable-Auth-System",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Scalable-Auth-System",
    featured: true,
    category: "Backend",
  },
  {
    id: 4,
    title:
      "سبورتيفا (SPORTIVA) – منصة تجارة إلكترونية رياضية متكاملة (Full Stack)",
    description:
      "منصة تجارة إلكترونية رياضية متكاملة مبنية بمعمارية Full Stack حديثة، تدعم العربية والإنجليزية بالكامل (RTL/LTR) ونظام عملة السوق المصري مع الدفع عند الاستلام (COD). تتضمن قاعدة بيانات PostgreSQL معزولة بسياسات أمان RLS، مصادقة Supabase Auth، تخزين صور المنتجات عبر Supabase Storage، دالة ذرية (Atomic RPC) لإنشاء الطلبات وخصم المخزون ومنع التكرار، حساب الأسعار والكوبونات على السيرفر، بالإضافة إلى لوحة تحكم إدارة (Admin Dashboard) شاملة لإدارة المنتجات والمتغيرات والمخزون والطلبات والعملاء والكوبونات.",
    image: SportivaImg,
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase",
      "PostgreSQL & RLS",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Framer Motion",
      "RTL/LTR Architecture",
    ],
    liveUrl: "https://sportiva-sage.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/SPORTIVA",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 5,
    title: "FlowSync AI | AI-Powered Project Management Dashboard",
    description:
      "Enterprise-grade AI-powered project management dashboard designed to streamline team collaboration, task organization, analytics, and productivity through an intuitive SaaS interface featuring Kanban boards, interactive dashboards, AI recommendations, notifications, and responsive user experience.",
    image: FlowSync,
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Framer Motion",
      "Recharts",
      "React Hook Form",
      "Zod",
      "Responsive",
      "AI UI",
      "Dashboard",
    ],
    liveUrl: "https://flow-sync-ai-frontend.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/FlowSync-AI-Frontend",
    featured: true,
    category: "Frontend",
  },
  {
    id: 6,
    title: "DevMarket API",
    description:
      "Production-ready backend API for a digital marketplace. Features JWT authentication, refresh tokens, email verification, Stripe payments, Redis caching, file uploads, and scalable architecture using Node.js and TypeScript.",
    image: DevMarket_API,
    tags: [
      "Node.js",
      "Express",
      "TypeScript",
      "MongoDB",
      "Redis",
      "Stripe",
      "JWT",
      "Cloudinary",
    ],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/DevMarket-AI-Backend", // مفيش live لأن ده backend
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/DevMarket-AI-Backend",
    featured: true,
    category: "Backend",
  },
  {
    id: 7,
    title: "SupplyChain Pro – Supplier Relationship Platform",
    description:
      "Enterprise-grade supplier relationship management platform for managing suppliers, purchase orders, contracts, payments, and analytics. Built for real business workflows with advanced reporting and procurement operations.",
    image: Platfrom,
    tags: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Tailwind",
      "JWT",
      "RBAC",
      "Analytics",
    ],
    liveUrl: "https://srm-platform-beige.vercel.app/dashboard",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/SRM-Platform",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 8,
    title: "سكون برو — قالب صفحة هبوط لمنتج واحد (الدفع عند الاستلام COD)",
    description:
      "قالب صفحة هبوط عالي التحويل (Single Product Landing Page) مخصص للتجارة الإلكترونية بنظام الدفع عند الاستلام (Cash on Delivery) في مصر والسعودية ودول الخليج، وموجّه لحملات الإعلانات المدفوعة (TikTok Ads، Meta Ads، Snapchat Ads).",
    image: LadingPage,
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://premium-cod-landing-page-developmen.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/Premium-COD-Landing-Page-Development-1.git",
    featured: true,
    category: "Frontend",
  },
  {
    id: 9,
    title: "ConnectAPI",
    description:
      "A production-ready social media REST API featuring real-time interactions, authentication system, posts, comments, likes, and scalable background jobs using queues.",
    image: ConnectAPI,
    tags: [
      "Node.js",
      "Express",
      "TypeScript",
      "MongoDB",
      "Socket.io",
      "Redis",
      "Bull Queue",
      "JWT",
      "Jest",
      "Docker",
    ],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/Connecttapi-Backend",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Connecttapi-Backend",
    featured: true,
    category: "Backend",
  },
  {
    id: 10,
    title: "Enterprise SaaS Platform (Multi-Tenant System)",
    description:
      "Production-ready SaaS platform built with Next.js 15. Features multi-tenant architecture, authentication (JWT + OAuth), role-based access control (RBAC), subscription billing system, API keys, webhooks, and a full admin dashboard.",
    image: SaaSPlatfor,
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Neon",
      "NextAuth",
      "JWT",
      "OAuth",
      "RBAC",
      "SaaS",
      "Multi-Tenant",
    ],
    liveUrl: "https://saas-platform-lovat.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/saas-platform",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 11,
    title: "RestoPro – Restaurant Admin Dashboard",
    description:
      "Modern restaurant management dashboard with real-time analytics, order tracking, and full CRUD operations. Features interactive charts, dark/light mode, and optimized state management using Zustand.",
    image: RestoProe,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Zustand",
      "Recharts",
      "Framer Motion",
    ],
    liveUrl: "https://resto-pro-frontend.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/RestoPro_Frontend",
    featured: true,
    category: "Frontend",
  },
  {
    id: 12,
    title: "TrackFlow API",
    description:
      "A real-time event analytics backend powered by Apache Kafka and PostgreSQL. Processes high-volume event streams with Redis caching and scalable architecture, similar to Google Analytics but as an API.",
    image: TrackFlow_backend,
    tags: [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Kafka",
      "Redis",
      "Docker",
    ],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/TrackFlow-backend",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/TrackFlow-backend",
    featured: true,
    category: "Backend",
  },
  {
    id: 13,
    title: "Safarni",
    description:
      "A full-stack travel booking platform where users can search and book flights, hotels, tours, and car rentals. Built with Next.js 15, Prisma, PostgreSQL (Neon), and NextAuth with a modern UI and real-world features like authentication, checkout, and booking management.",
    image: Safarni,
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Tailwind",
      "Stripe",
    ],
    liveUrl: "https://safarni-full-stack-develop.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/Safarni-Full-stack-develop",
    featured: true,
    category: "Fullstack",
  },
  {
    id: 14,
    title: "CryptoVision",
    description:
      "A modern crypto market dashboard that provides real-time prices, portfolio tracking, and interactive charts. Users can monitor top cryptocurrencies and manage their assets through a clean and responsive UI.",
    image: cryptovision,
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "React Query",
      "Recharts",
      "Tailwind CSS",
      "Zustand",
    ],
    liveUrl: "https://cryptovision-frontend.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Cryptovision_frontend",
    featured: true,
    category: "Frontend",
  },
  {
    id: 15,
    title: "NestSocial API",
    description:
      "Production-ready social media REST API built with NestJS. Features authentication (JWT + refresh tokens), real-time notifications with WebSockets, scalable architecture, and full test coverage.",
    image: NestSocial_API,
    tags: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "JWT",
      "Docker",
      "Full Stack",
    ],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/Nest-Social",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Nest-Social",
    featured: true,
    category: "Fullstack",
  },
  {
    id: 16,
    title: "HireFlow",
    description:
      "AI-powered recruitment platform that analyzes CVs, matches candidates with jobs, and automates hiring workflows using intelligent scoring and job recommendations.",
    image: HireFlow_AI,
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "OpenRouter API",
      "LLM",
      "AI",
      "Full Stack",
    ],
    liveUrl: "https://hire-flow-full-stack.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/HireFlow_Full_Stack",
    featured: true,
    category: "Fullstack",
  },
  {
    id: 17,
    title: "DevCanvas",
    description:
      "An AI-powered live code editor that allows developers to write HTML, CSS, and JavaScript with real-time preview and AI code generation. Includes smart editor features, templates, and interactive 3D UI.",
    image: DevCanvas,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "CodeMirror",
      "AI",
    ],
    liveUrl: "https://devcanvas-frontend.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/devcanvas-Frontend",
    featured: true,
    category: "Frontend",
  },
  {
    id: 18,
    title: "Backend-Ecommerce",
    description:
      "RESTful backend API for e-commerce operations including authentication, product management, inventory handling, order processing, and secure user workflows.",
    image: POROJECT_IMG_b1,
    tags: ["javaScript", "Node.js", "MongoDB", "mongoose", "express"],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/Projeact-Backend-Stor",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Projeact-Backend-Stor",
    featured: true,
    category: "Backend",
  },
  {
    id: 19,
    title: "DevGigs",
    description:
      "A full-stack SaaS Freelance Job Board where companies post projects and developers find work. Built with Next.js 15, PostgreSQL, Stripe payments, and Google Auth.",
    image: Devgigs,
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "NextAuth",
      "Tailwind",
    ],
    liveUrl: "https://devgigs-zeta.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Devgigs",
    featured: true,
    category: "Full_Stack",
  },
  {
    id: 20,
    title: "GitPuls",
    description:
      "An AI-powered GitHub analytics dashboard that provides deep insights into developer profiles, including repository stats, language breakdown, and intelligent developer analysis.",
    image: GitPulse,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AI",
      "OpenRouter",
      "Recharts",
      "Framer Motion",
    ],
    liveUrl: "https://git-puls-frontend.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/GitPuls-Frontend",
    featured: true,
    category: "Frontend",
  },
  {
    id: 21,
    title: "Backend-Ecommerce",
    description:
      "Scalable Node.js backend architecture designed for online stores with modular routing, database integration, validation layers, and role-based access control.",
    image: Backend2,
    tags: ["javaScript", "Node.js", "MongoDB", "mongoose", "express"],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/Backend-Task/tree/main",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Backend-Task/tree/main",
    featured: true,
    category: "Backend",
  },
  {
    id: 22,
    title: "AI Task Manager",
    description:
      "A full-stack AI-powered task management platform that helps users transform high-level goals into actionable tasks. Users can create projects, manage tasks, and leverage AI to automatically generate structured task breakdowns. Features secure Google authentication, real-time data handling, and a scalable backend built with Prisma and PostgreSQL. Designed with a clean, modern UI and deployed on Vercel for seamless performance.",
    image: ai_Task_Manager,
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Tailwind CSS",
      "OpenRouter AI",
    ],
    liveUrl: "https://ai-task-manager-sage-tau.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Ai-Task-Manager",
    featured: true,
    category: "Full_Stack",
  },
  {
    id: 23,
    title: "MindFlow",
    description:
      "AI-powered mental wellness and focus app that helps users track mood, improve focus, and build healthy habits with interactive tools and real-time visualizations.",
    image: MindFlow,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "WebGL",
      "Framer Motion",
      "AI",
    ],
    liveUrl: "https://mindflow-frontend-pearl.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Mindflow-Frontend",
    featured: true,
    category: "Frontend",
  },
  {
    id: 24,
    title: "Commerce API",
    description:
      "Backend for an e-commerce platform with product management, user authentication, and order processing.",
    image: BACKEND_ECOMMERCE,
    tags: ["TypeScript", "Node.js", "Express", "MongoDB", "REST API"],
    liveUrl: "https://github.com/Mohamed-Sherif-Dev/Backend_typeScript",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Backend_typeScript",
  },
  {
    id: 26,
    title: "DataPulse – Analytics Dashboard",
    description:
      "A modern analytics dashboard built with Next.js 15, featuring real-time data visualization, interactive charts, and a complete admin interface for monitoring users, revenue, and system performance. Includes dashboards, analytics tracking, user management, and order monitoring.",
    image: DtaPlus,
    tags: ["Next.js", "TypeScript", "Tailwind", "Recharts", "Framer Motion"],
    liveUrl: "https://data-plus-blush.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/DATA_Plus",
    featured: false,
    category: "Frontend",
  },
  {
    id: 27,
    title: "LUXE",
    description:
      "A premium luxury e-commerce frontend for accessories including watches, rings, necklaces, bracelets, and sunglasses. Built with Next.js 15 and designed with a modern dark UI and smooth animations.",
    image: LUXE, // حط هنا اسم الصورة عندك
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand"],
    liveUrl: "https://luxe-frontend-two.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/LUXE-FRONTEND",
    featured: true,
    category: "Frontend",
  },
  {
    id: 28,
    title: "Git Assistant (AI Tool)",
    description:
      "AI-powered Git assistant that generates commit messages, PR descriptions, branch names, and code reviews. Built to help developers automate repetitive Git tasks and follow best practices.",
    image: Git_Assistant,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "OpenRouter API",
      "LLM",
      "Developer Tools",
    ],
    liveUrl: "https://git-assistant-new-frontend.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/Git-Assistant_NEW_Frontend",
    featured: true,
    category: "Frontend",
  },
  {
    id: 29,
    title: "Debug Companion – AI Debugging Tool",
    description:
      "AI-powered debugging assistant that analyzes error messages and stack traces to provide clear explanations, root causes, and actionable fixes. Helps developers resolve issues faster without searching manually.",
    image: Git_Assistant2,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "OpenRouter API",
      "LLM",
      "Developer Tools",
    ],
    liveUrl: "https://debug-companion-frontend-new.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/Debug-Companion-Frontend_new",
    featured: true,
    category: "Frontend",
  },
  {
    id: 30,
    title: "API Contract Validator 🛡️",
    description:
      "A developer tool that detects mismatches between frontend expected schema and backend API responses. Helps catch type errors, missing fields, and naming conflicts before production.",
    image: API_Contract,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Monaco Editor",
      "OpenRouter API",
      "LLM",
      "Developer Tools",
    ],
    liveUrl: "https://api-contract-validator-new.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/Api-Contract-Validator_New",
    featured: true,
    category: "Frontend",
  },
  {
    id: 31,
    title: "ShopEase Frontend",
    description:
      "Modern e-commerce storefront built with React and Tailwind CSS. Features product browsing, category filtering, shopping cart management, responsive design, and optimized user experience across all devices.",
    image: POROJECT_IMG_F15,
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    liveUrl: "https://shopping-e-abi-react-2.vercel.app",
    githubUrl: "https://github.com/Mohamed-Sherif-Dev/Shopping-E-abi-React-2",
    featured: true,
    category: "Frontend",
  },
  {
    id: 32,
    title: "Modern Storefront",
    description:
      "A responsive React-based online store with reusable components, dynamic product listings, search functionality, and modern UI patterns focused on performance and usability.",
    image: ProjectRect,
    tags: ["React", "Tailwind", "Framer motion", "JavaScript"],
    liveUrl: "https://learning-platform-frontend-dev1.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Sherif-Dev/learning-platform-frontend-dev1",
    featured: true,
    category: "Frontend",
  },
  {
    id: 33,
    title: "appointment-system",
    description:
      "Appointment scheduling platform that enables users to book, update, and manage appointments through an intuitive calendar interface and real-time availability tracking.",
    image: appointment,
    tags: ["React", "Tailwind", "Framer motion", "JavaScript", "TypeScript"],
    liveUrl: "https://appointment-system-sepia.vercel.app",
    githubUrl: "https://github.com/Abdulrahmanfawzy/appointment-system.git",
    featured: true,
    category: "Training_Team",
  },
];

export const JOURNEY_STEPS = [
  {
    year: "2022",
    title: "Started Coding Journey",
    company: "Self-taught",
    description:
      "Began learning web development with HTML, CSS, and JavaScript. Built my first website and fell in love with clean code.",
    icon: Code2,
    color: "bg-blue-500",
  },
  {
    year: "2023",
    title: "First Internship",
    company: "TechStart Inc.",
    description:
      "Joined as a frontend intern, working with React and learning modern development practices. Contributed to real-world projects.",
    icon: Briefcase,
    color: "bg-green-500",
  },
  {
    year: "2024",
    title: "Full Stack Developer && Open Source Contributor",
    company: "Digital Solutions Ltd.",
    description:
      "Promoted to full-time developer role. Built end-to-end applications using MERN stack and led junior developers.",
    icon: Rocket,
    color: "bg-orange-500",
  },
  {
    year: "2025",
    title: "Freelance & Open Source",
    company: "Independent",
    description:
      "Started freelancing and contributing to open source projects. Launched 3 successful web applications.",
    icon: Award,
    color: "bg-pink-500",
  },
  {
    year: "2026",
    title: "Full Stack Developer && FRONTEND DEVELOPER",
    company: "Present",
    description:
      "Currently building innovative solutions and exploring new technologies like AI integration and advanced frontend frameworks.",
    icon: Zap,
    color: "bg-cyan-500",
  },
];

export const PASSIONS = [
  {
    icon: Heart,
    title: "User Experience",
    description: "Crafting intuitive interfaces that users love",
  },
  {
    icon: Coffee,
    title: "Problem Solving",
    description: "Turning complex challenges into elegant solutions",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Always exploring new technologies and best practices",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "Github",
    icon: FiGithub,
    url: "https://github.com/Mohamed-Sherif-Dev",
    color: "hover:text-gray-400",
    bgColor: "hover:bg-gray-800",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    url: "https://www.linkedin.com/in/mohammed-sherif-a57445363",
    color: "hover:text-blue-400",
    bgColor: "hover:bg-blue-800",
  },
  {
    name: "Twitter",
    icon: FiTwitter,
    url: "",
    color: "hover:text-sky-400",
    bgColor: "hover:bg-sky-800",
  },
  {
    name: "Email",
    icon: Mail,
    url: "momh120130@gmail.com",
    color: "hover:text-red-400",
    bgColor: "hover:bg-red-800",
  },
];

export const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Location",
    value: "Cairo, Egypt",
  },
  {
    icon: Mail,
    label: "Email",
    value: "momh120130@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "01127648263",
  },
];
