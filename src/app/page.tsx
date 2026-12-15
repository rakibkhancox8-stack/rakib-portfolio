"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

type CategoryName =
  | "App Development"
  | "Web Development"
  | "Graphic & Video"
  | "AI & Branding";

type PortfolioItem = {
  id: string;
  title: string;
  category: CategoryName;
  type: string;
  status: string;
  summary: string;
  simpleSample: string;
  previewLabel: string;
  previewSub: string;
  previewScreens?: Array<{
    screenTitle: string;
    screenNote: string;
  }>;
  highlights: string[];
  stackOrTools: string[];
};

type ServiceItem = {
  id: string;
  title: string;
  category: CategoryName;
  shortDesc: string;
  sampleWork: string;
  deliverables: string[];
};

const WHATSAPP_NUMBER = "8801835053834";

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function CategoryIcon({
  category,
  className = "h-4 w-4",
}: {
  category: CategoryName;
  className?: string;
}) {
  switch (category) {
    case "App Development":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={className}
        >
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M11 18h2" />
          <circle cx="12" cy="9.5" r="2.2" />
          <path d="M8.8 14.2c.8-1.1 2-1.7 3.2-1.7s2.4.6 3.2 1.7" />
        </svg>
      );
    case "Web Development":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={className}
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
          <path d="M8 14l2 2-2 2" />
          <path d="M13 18h3" />
        </svg>
      );
    case "Graphic & Video":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={className}
        >
          <rect x="2.5" y="5" width="14" height="14" rx="2" />
          <path d="M16.5 10l5-3v10l-5-3v-4z" />
          <circle cx="8" cy="11" r="1.5" />
        </svg>
      );
    case "AI & Branding":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={className}
        >
          <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
          <path d="M18.5 15l.9 2.1L21.5 18l-2.1.9-.9 2.1-.9-2.1L16 18l2.1-.9.4-2.1z" />
        </svg>
      );
  }
}

const categoryTheme: Record<
  CategoryName,
  {
    badgeBg: string;
    cardBorder: string;
    topBar: string;
    accentText: string;
    previewBg: string;
  }
> = {
  "App Development": {
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    cardBorder: "hover:border-emerald-300",
    topBar: "from-emerald-600 to-teal-500",
    accentText: "text-emerald-700",
    previewBg: "from-slate-900 via-emerald-950 to-slate-900",
  },
  "Web Development": {
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    cardBorder: "hover:border-blue-300",
    topBar: "from-blue-600 to-cyan-500",
    accentText: "text-blue-700",
    previewBg: "from-slate-900 via-blue-950 to-slate-900",
  },
  "Graphic & Video": {
    badgeBg: "bg-purple-50 text-purple-700 border-purple-200",
    cardBorder: "hover:border-purple-300",
    topBar: "from-purple-600 to-pink-500",
    accentText: "text-purple-700",
    previewBg: "from-slate-900 via-purple-950 to-slate-900",
  },
  "AI & Branding": {
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    cardBorder: "hover:border-amber-300",
    topBar: "from-amber-500 to-orange-600",
    accentText: "text-amber-700",
    previewBg: "from-slate-900 via-amber-950 to-slate-900",
  },
};

const portfolioItems: PortfolioItem[] = [
  {
    id: "app-smartlook-ui",
    title: "SmartLookAI Android App",
    category: "App Development",
    type: "Android App",
    status: "In Progress",
    summary:
      "Android virtual makeover and smart chat assistant app with creator profile card, style preview and clean mobile screen flow.",
    simpleSample:
      "Work Sample: Profile Header + Style Selector + Live Preview Screen.",
    previewLabel: "SmartLookAI - Screen 1 & 2",
    previewSub: "Virtual Makeover & Chat UI",
    previewScreens: [
      {
        screenTitle: "Screen 01 - Profile & Style Hub",
        screenNote: "Creator profile frame, quick presets & active status.",
      },
      {
        screenTitle: "Screen 02 - Makeover Preview",
        screenNote: "Clean comparison card & instant action button.",
      },
    ],
    highlights: [
      "Native Android layout with clean card hierarchy and spacing",
      "Profile visual preview integrated inside mobile screens",
      "Structured screens for smooth everyday mobile use",
    ],
    stackOrTools: ["Android Studio", "Java & XML", "Material UI"],
  },
  {
    id: "app-hisabnote-ui",
    title: "HisabNote & Record App",
    category: "App Development",
    type: "Android App",
    status: "Completed",
    summary:
      "Practical Android utility app for tracking daily entries, records and summaries with operator profile card and list view.",
    simpleSample:
      "Work Sample: Operator Card + Entry Form + Summary List Screen.",
    previewLabel: "HisabNote - Screen 1 & 2",
    previewSub: "Daily Records & Summary UI",
    previewScreens: [
      {
        screenTitle: "Screen 01 - Summary Dashboard",
        screenNote: "Quick totals, recent entries & operator profile badge.",
      },
      {
        screenTitle: "Screen 02 - Entry & Filter List",
        screenNote: "Simple input fields & organized record list.",
      },
    ],
    highlights: [
      "Clear summary cards for fast daily record tracking",
      "Clean form and list screens without clutter",
      "Built for reliable mobile data handling",
    ],
    stackOrTools: ["Java & XML", "SQLite / Firebase", "Android UI"],
  },
  {
    id: "app-service-hub-ui",
    title: "Service & Support Mobile App",
    category: "App Development",
    type: "Android App",
    status: "Active",
    summary:
      "Mobile service & support interface featuring creator profile preview, service categories and status cards.",
    simpleSample:
      "Work Sample: Profile Banner + Service Cards + Status Screen.",
    previewLabel: "Service App - Screen 1 & 2",
    previewSub: "Service Hub & Status UI",
    previewScreens: [
      {
        screenTitle: "Screen 01 - Creator & Services",
        screenNote: "Profile card with quick service category buttons.",
      },
      {
        screenTitle: "Screen 02 - Ticket & Status",
        screenNote: "Clear status updates & direct action flow.",
      },
    ],
    highlights: [
      "Mobile-first screen proportions with crisp typography",
      "Profile preview displayed cleanly inside app screen cards",
      "Organized flow for client requests and updates",
    ],
    stackOrTools: ["Android Studio", "XML Layouts", "Mobile UX"],
  },
  {
    id: "web-storefront",
    title: "PoshakGhor Storefront UI",
    category: "Web Development",
    type: "Web Platform",
    status: "Completed",
    summary:
      "Responsive web storefront layout with hero banner, featured showcase and clear navigation across mobile and desktop.",
    simpleSample:
      "Work Sample: Hero Section + Showcase Grid + Quick Action CTA.",
    previewLabel: "Storefront Web Preview",
    previewSub: "Responsive Web Layout",
    highlights: [
      "Clean desktop and mobile responsive grids",
      "Fast section flow with clear call-to-action buttons",
      "Structured layout ready for live deployment",
    ],
    stackOrTools: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "web-portfolio-system",
    title: "RAKIB Interactive Portfolio Web",
    category: "Web Development",
    type: "Web App",
    status: "Completed",
    summary:
      "Multi-section interactive portfolio with category filtering, service inspector and modal detail views.",
    simpleSample:
      "Work Sample: Filter Tabs + Interactive Cards + Detail Modal.",
    previewLabel: "Portfolio Web System",
    previewSub: "Interactive UI & Filters",
    highlights: [
      "Smooth scroll progress and hover transitions",
      "Interactive category & service selection states",
      "Optimized for mobile, tablet and desktop screens",
    ],
    stackOrTools: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "gv-thumbnail-pack",
    title: "Creator Thumbnail & Promo Visuals",
    category: "Graphic & Video",
    type: "Visual & Video",
    status: "Completed",
    summary:
      "High-contrast thumbnails, social graphics and video frame compositions built around a clear subject and short hook.",
    simpleSample:
      "Work Sample: Subject Focus + Bold Hook + Paced Video Cut.",
    previewLabel: "Graphic & Video Frame",
    previewSub: "Visual Composition & Cut",
    highlights: [
      "Strong visual focal point with balanced contrast",
      "Clean framing suited for social & video previews",
      "Smooth pacing and consistent visual tone",
    ],
    stackOrTools: ["Graphic Layout", "Video Editing", "AI Visuals"],
  },
  {
    id: "ai-brand-identity",
    title: "RAKIB Brand & AI Workflow",
    category: "AI & Branding",
    type: "Brand & AI",
    status: "Active",
    summary:
      "Cohesive personal brand identity combining clean typography, animated motion and practical AI-assisted workflows.",
    simpleSample:
      "Work Sample: Brand Identity + Motion Accent + Smart AI Flow.",
    previewLabel: "Brand & AI Showcase",
    previewSub: "Identity & Creative Flow",
    highlights: [
      "Consistent visual identity across web and social touchpoints",
      "Practical AI tools for faster creative iteration",
      "Clear tagline: Ideas. Creativity. Technology.",
    ],
    stackOrTools: ["Brand Identity", "AI Workflows", "UI Direction"],
  },
];

const servicesList: ServiceItem[] = [
  {
    id: "android-app-dev",
    title: "Android App Development",
    category: "App Development",
    shortDesc:
      "Native Android apps with clean screens, forms, lists and mobile previews.",
    sampleWork:
      "Work Sample: Profile & Dashboard screen + Detail/Form screen + List view.",
    deliverables: [
      "Android Studio screens & navigation flow",
      "Profile/card UI & structured mobile lists",
      "Clean, responsive mobile usability",
    ],
  },
  {
    id: "web-dev-design",
    title: "Website Design & Development",
    category: "Web Development",
    shortDesc:
      "Modern, responsive websites with clean sections and interactive features.",
    sampleWork:
      "Work Sample: Hero banner + Feature/Project cards + Inquiry CTA.",
    deliverables: [
      "Responsive Next.js / React pages",
      "Smooth animations & interactive UI",
      "Ready-to-host modern web structure",
    ],
  },
  {
    id: "graphic-video-edit",
    title: "Graphic Design & Video Editing",
    category: "Graphic & Video",
    shortDesc:
      "Thumbnails, social banners, AI video concepts and clean video edits.",
    sampleWork:
      "Work Sample: Eye-catching visual card + short paced edit with clean flow.",
    deliverables: [
      "Thumbnails, posters & promotional visuals",
      "Video cuts, pacing & AI-assisted visuals",
      "Ready-to-share formats for digital platforms",
    ],
  },
  {
    id: "ai-branding-sol",
    title: "AI & Branding Solutions",
    category: "AI & Branding",
    shortDesc:
      "Cohesive brand styling paired with smart AI workflows for everyday speed.",
    sampleWork:
      "Work Sample: Brand look & feel + reusable templates + AI workflow setup.",
    deliverables: [
      "Consistent brand visual direction",
      "Smart AI content & workflow assistance",
      "Practical digital solutions for growth",
    ],
  },
];

const skillGroups: Array<{
  category: CategoryName;
  items: string[];
  simpleExample: string;
  previewTag: string;
}> = [
  {
    category: "App Development",
    items: ["Android Studio", "Java & XML", "Firebase", "SQLite"],
    simpleExample:
      "Work Sample: App screens, profile cards, forms & list views.",
    previewTag: "Mobile UI & Screens",
  },
  {
    category: "Web Development",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    simpleExample:
      "Work Sample: Landing pages, responsive grids & interactive modals.",
    previewTag: "Web Layouts & UI",
  },
  {
    category: "Graphic & Video",
    items: ["Thumbnails", "Product Retouching", "Video Editing", "AI Video"],
    simpleExample:
      "Work Sample: Promo banners, visual cards & short video cuts.",
    previewTag: "Visual & Video Cuts",
  },
  {
    category: "AI & Branding",
    items: ["Brand Identity", "AI Workflows", "UI Direction", "Problem Solving"],
    simpleExample:
      "Work Sample: Cohesive brand styling & faster AI-assisted drafts.",
    previewTag: "Brand & AI Flow",
  },
];

const categories: Array<"All" | CategoryName> = [
  "All",
  "App Development",
  "Web Development",
  "Graphic & Video",
  "AI & Branding",
];

const ROMANTIC_ENGLISH_VOICE =
  "Hey there... welcome to Rakib's world. Where ideas whisper, creativity breathes, and technology brings dreams to life. Take your time exploring apps, websites, visuals, and brand stories crafted with heart.";

const ROMANTIC_BANGLA_VOICE =
  "স্বাগতম... রাকিবের পোর্টফলিওতে আপনাকে আন্তরিক ভালোবাসা ও শুভেচ্ছা। যেখানে প্রতিটি ভাবনায় আছে মমতা, সৃজনশীলতায় আছে ছোঁয়া, আর প্রযুক্তিতে আছে নতুন স্বপ্নের পথচলা। ঘুরে দেখুন কাজের নমুনাগুলো, আর ভালো লাগলে সরাসরি কথা বলুন।";

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<"All" | CategoryName>(
    "All"
  );
  const [activePortfolio, setActivePortfolio] = useState<PortfolioItem | null>(
    null
  );
  const [activeService, setActiveService] = useState<ServiceItem>(
    servicesList[0]
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  const romanticAudioRef = useRef<HTMLAudioElement | null>(null);

  const playRomanticSpeechSynthesis = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsSpeaking(false);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();

      const enVoice =
        voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith("en") &&
            /female|samantha|victoria|zira|aria|jenny|ava/i.test(v.name)
        ) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
        null;

      const bnVoice =
        voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith("bn") &&
            /female|tanisha|nabanita|priyanka/i.test(v.name)
        ) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("bn")) ||
        null;

      const enUtterance = new SpeechSynthesisUtterance(ROMANTIC_ENGLISH_VOICE);
      enUtterance.lang = enVoice?.lang || "en-US";
      if (enVoice) enUtterance.voice = enVoice;
      enUtterance.rate = 0.88;
      enUtterance.pitch = 1.08;

      const bnUtterance = new SpeechSynthesisUtterance(ROMANTIC_BANGLA_VOICE);
      bnUtterance.lang = bnVoice?.lang || "bn-BD";
      if (bnVoice) bnUtterance.voice = bnVoice;
      bnUtterance.rate = 0.86;
      bnUtterance.pitch = 1.06;

      enUtterance.onstart = () => setIsSpeaking(true);
      bnUtterance.onstart = () => setIsSpeaking(true);
      bnUtterance.onend = () => setIsSpeaking(false);
      bnUtterance.onerror = () => setIsSpeaking(false);
      enUtterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(enUtterance);
      window.speechSynthesis.speak(bnUtterance);
    } catch {
      setIsSpeaking(false);
    }
  }, []);

  // Once started on click, subsequent clicks do NOT stop it until completion
  const handleProfileClickRomanticVoice = useCallback(() => {
    if (isSpeaking) {
      return;
    }

    setIsSpeaking(true);

    const audioEl = romanticAudioRef.current;
    if (audioEl && audioEl.getAttribute("src")) {
      audioEl.currentTime = 0;
      audioEl.play().catch(() => {
        playRomanticSpeechSynthesis();
      });
      return;
    }

    playRomanticSpeechSynthesis();
  }, [isSpeaking, playRomanticSpeechSynthesis]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
        );
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredPortfolio =
    selectedCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen w-full overflow-x-clip scroll-smooth bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <style>{`
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.45;
            transform: scale(1);
          }
          50% {
            opacity: 0.85;
            transform: scale(1.08);
          }
        }
        @keyframes multiColorMask {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @keyframes bdFlagWaveTop {
          0%, 100% {
            transform: perspective(420px) rotateY(-14deg) skewY(-2.5deg);
          }
          50% {
            transform: perspective(420px) rotateY(14deg) skewY(2.5deg);
          }
        }
        @keyframes fourCornerPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.25);
            opacity: 1;
          }
        }
        @keyframes orbitSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes particleDriftA {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
            opacity: 0.45;
          }
          50% {
            transform: translate(14px, -10px) scale(1.35);
            opacity: 0.95;
          }
        }
        @keyframes particleDriftB {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
            opacity: 0.4;
          }
          50% {
            transform: translate(-12px, 10px) scale(1.3);
            opacity: 0.9;
          }
        }
        @keyframes minarBreathe {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }
        @keyframes softBounceDot {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }
        .animate-float-slow {
          animation: floatSlow 4.8s ease-in-out infinite;
        }
        .animate-fade-up {
          animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-fade-up-delay {
          animation: fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
        }
        .animate-pulse-glow {
          animation: pulseGlow 5.5s ease-in-out infinite;
        }
        .rakib-multicolor-text {
          background-image: linear-gradient(
            90deg,
            #1d4ed8,
            #06b6d4,
            #9333ea,
            #ec4899,
            #f59e0b,
            #10b981,
            #2563eb
          );
          background-size: 320% 320%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: multiColorMask 3.8s ease-in-out infinite;
        }
        .bd-top-flag-wave {
          transform-origin: left center;
          animation: bdFlagWaveTop 2.5s ease-in-out infinite;
        }
        .four-corner-node {
          animation: fourCornerPulse 2s ease-in-out infinite;
        }
        .bd-orbit-ring {
          animation: orbitSlow 16s linear infinite;
        }
        .bd-particle-a {
          animation: particleDriftA 4.2s ease-in-out infinite;
        }
        .bd-particle-b {
          animation: particleDriftB 5s ease-in-out infinite;
        }
        .bd-minar-breathe {
          animation: minarBreathe 3.2s ease-in-out infinite;
        }
        .animate-soft-dot {
          animation: softBounceDot 1.8s ease-in-out infinite;
        }
      `}</style>

      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 z-50 h-1 w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Header / Navigation */}
      <Navbar />

      <main className="w-full">
        <audio
          ref={romanticAudioRef}
          src="/romantic-welcome.mp3"
          preload="metadata"
          onEnded={() => setIsSpeaking(false)}
          onError={() => {
            // Fallback to browser romantic speech synthesis when custom MP3 is not added
          }}
        />

        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-slate-50/70">
          <div className="animate-pulse-glow pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl sm:h-80 sm:w-80" />
          <div className="animate-pulse-glow pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-indigo-200/45 blur-3xl sm:h-80 sm:w-80" />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-8 sm:gap-10 sm:px-6 md:grid-cols-12 md:py-14">
            <div className="animate-fade-up min-w-0 space-y-5 md:col-span-6">
              {/* Unique Bangladesh Stage Animation across Upper Space (Flag + Shaheed Minar + 4-Corner Motion + Floating Particles) */}
              <div className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 p-4 text-white shadow-xl sm:p-5">
                {/* Ambient Floating Particles */}
                <span className="bd-particle-a pointer-events-none absolute top-4 left-12 h-2.5 w-2.5 rounded-full bg-emerald-400/80 blur-[1px]" />
                <span className="bd-particle-b pointer-events-none absolute top-7 right-16 h-3 w-3 rounded-full bg-[#F42A41]/80 blur-[1px]" />
                <span className="bd-particle-a pointer-events-none absolute bottom-4 left-1/3 h-2 w-2 rounded-full bg-amber-300/80" />
                <span className="bd-particle-b pointer-events-none absolute right-8 bottom-5 h-2.5 w-2.5 rounded-full bg-emerald-300/75" />

                {/* Four Corner Animated Brackets */}
                <span className="four-corner-node pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 rounded-tl-lg border-t-2 border-l-2 border-emerald-400" />
                <span className="four-corner-node pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 rounded-tr-lg border-t-2 border-r-2 border-[#F42A41]" />
                <span className="four-corner-node pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 rounded-bl-lg border-b-2 border-l-2 border-[#F42A41]" />
                <span className="four-corner-node pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-emerald-400" />

                <div className="relative z-10 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                  {/* Left: Orbiting Emblem + Waving Bangladesh Flag */}
                  <div className="flex items-center justify-center gap-3 sm:col-span-5 sm:justify-start">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                      <span className="bd-orbit-ring pointer-events-none absolute inset-0 rounded-full border border-dashed border-emerald-300/60" />
                      <div className="flex items-end gap-1">
                        <span className="h-11 w-1 rounded-full bg-amber-300" />
                        <div
                          aria-label="Flag of Bangladesh"
                          className="bd-top-flag-wave relative h-7 w-11 overflow-hidden rounded-xs border border-white/25 bg-[#006A4E] shadow-md"
                        >
                          <span className="absolute top-1/2 left-[44%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F42A41]" />
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-widest text-emerald-300 uppercase">
                        বাংলাদেশ • BD
                      </p>
                      <p className="text-xs font-semibold text-white">
                        জাতীয় পতাকা ও শহিদ মিনার
                      </p>
                      <p className="text-[10px] text-slate-300">
                        Heritage &amp; Pride
                      </p>
                    </div>
                  </div>

                  {/* Right: Animated Shaheed Minar Stage */}
                  <div className="flex items-center justify-center sm:col-span-7 sm:justify-end">
                    <div
                      aria-label="Shaheed Minar Monument"
                      className="bd-minar-breathe flex items-end gap-1.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-xs"
                    >
                      <span className="h-6 w-2 rounded-t-xs bg-slate-200/90" />
                      <span className="h-8 w-2 rounded-t-xs bg-white" />
                      <div className="flex h-11 w-9 flex-col items-center justify-start rounded-t-md border-t-2 border-[#F42A41] bg-white pt-1.5 shadow-xs">
                        <span className="h-6 w-0.5 bg-slate-800" />
                      </div>
                      <span className="h-8 w-2 rounded-t-xs bg-white" />
                      <span className="h-6 w-2 rounded-t-xs bg-slate-200/90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1.5 text-[11px] font-semibold text-blue-800 shadow-2xs sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
                </span>
                <span className="truncate">
                  Available for Projects - Ideas. Creativity. Technology.
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Hello, I&apos;m{" "}
                <span className="rakib-multicolor-text inline-block">
                  RAKIB.
                </span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-lg">
                I create digital experiences through creativity, design and
                technology.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
                <a
                  href="#portfolio"
                  className="group relative overflow-hidden rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/20 active:translate-y-0 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>Explore My Work</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      -&gt;
                    </span>
                  </span>
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-full" />
                </a>

                <Link
                  href="/hire-me"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 shadow-2xs transition duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-800 active:translate-y-0 sm:px-5 sm:py-3 sm:text-sm"
                >
                  Hire Me
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    "Hello Rakib! I visited your portfolio and would like to discuss a project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-2xs transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 active:translate-y-0 sm:px-5 sm:py-3 sm:text-sm"
                >
                  WhatsApp Message
                </a>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1 text-left sm:max-w-md sm:grid-cols-3 sm:gap-3">
                <div className="group rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                  <p className="text-xs font-bold text-slate-900 transition group-hover:text-blue-700 sm:text-sm">
                    Web &amp; App
                  </p>
                  <p className="text-[11px] text-slate-500">Modern Builds</p>
                </div>
                <div className="group rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                  <p className="text-xs font-bold text-slate-900 transition group-hover:text-blue-700 sm:text-sm">
                    Brand &amp; UI
                  </p>
                  <p className="text-[11px] text-slate-500">Clean Visuals</p>
                </div>
                <div className="group rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                  <p className="text-xs font-bold text-slate-900 transition group-hover:text-blue-700 sm:text-sm">
                    AI Creative
                  </p>
                  <p className="text-[11px] text-slate-500">Smart Workflow</p>
                </div>
              </div>
            </div>

            <div className="animate-fade-up-delay min-w-0 md:col-span-6">
              <div
                onClick={handleProfileClickRomanticVoice}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleProfileClickRomanticVoice();
                  }
                }}
                aria-label="Click profile image to play romantic English and Bangla welcome voice"
                className="animate-float-slow mx-auto w-full max-w-lg cursor-pointer rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-lg ring-1 ring-slate-900/5 transition duration-500 hover:border-rose-300 hover:shadow-2xl hover:shadow-rose-900/10 sm:p-3"
              >
                <div className="group relative w-full overflow-hidden rounded-xl">
                  <img
                    src="/Profile.png"
                    alt="Rakib - Ideas. Creativity. Technology."
                    className="block h-auto w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition duration-1000 group-hover:translate-x-full" />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <span className="rakib-multicolor-text truncate font-extrabold">
                    {isSpeaking
                      ? "Playing Romantic Voice (EN + BN)..."
                      : "Click Photo for Romantic Voice (EN + BN)"}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-emerald-700">
                    <span className="animate-soft-dot h-2 w-2 rounded-full bg-emerald-500" />
                    {isSpeaking ? "Speaking" : "Active"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section with Category Icons, PNG Profile Displays, Order & WhatsApp Buttons */}
        <section
          id="portfolio"
          className="mx-auto max-w-6xl border-b border-slate-200 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Portfolio
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Categories, PNG Displays &amp; Direct Order
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Click any card for details, or order directly / message on
              WhatsApp from any portfolio item.
            </p>
          </div>

          {/* Category Filter Tabs with Icons */}
          <div className="mb-8 flex flex-wrap gap-2.5">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition duration-200 ${
                    active
                      ? "bg-blue-700 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {category !== "All" && (
                    <CategoryIcon category={category} className="h-3.5 w-3.5" />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filteredPortfolio.map((project) => {
              const theme = categoryTheme[project.category];
              const orderHref = `/hire-me?project=${encodeURIComponent(
                project.title
              )}&category=${encodeURIComponent(project.category)}`;
              const waHref = buildWhatsAppUrl(
                `Hello Rakib! I want to order/discuss "${project.title}" (${project.category}).`
              );

              return (
                <article
                  key={project.id}
                  onClick={() => setActivePortfolio(project)}
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 ease-out hover:-translate-y-2 hover:shadow-xl sm:p-6 ${theme.cardBorder}`}
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100 ${theme.topBar}`}
                  />

                  <div className="space-y-3.5">
                    {/* Category Icon Badge + Status */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold ${theme.badgeBg}`}
                      >
                        <CategoryIcon
                          category={project.category}
                          className="h-3.5 w-3.5"
                        />
                        <span>{project.category}</span>
                      </span>
                      <span className={`font-semibold ${theme.accentText}`}>
                        {project.status}
                      </span>
                    </div>

                    {/* PNG Profile Display Frame */}
                    <div
                      className={`rounded-xl bg-gradient-to-br p-3 text-white ${theme.previewBg}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-slate-800">
                          <img
                            src="/Profile.png"
                            alt={project.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">
                            {project.previewLabel}
                          </p>
                          <p className="truncate text-[11px] text-slate-300">
                            {project.previewSub}
                          </p>
                          {project.previewScreens && (
                            <p className="mt-1 text-[10px] font-semibold text-emerald-300">
                              {project.previewScreens.length} App Screens Ready
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 transition duration-300 group-hover:text-blue-700">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>

                    <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
                      {project.simpleSample}
                    </p>
                  </div>

                  {/* Action Buttons inside each Portfolio Card */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mt-5 space-y-2.5 border-t border-slate-100 pt-4"
                  >
                    <div className="flex items-center gap-2">
                      <Link
                        href={orderHref}
                        className="flex-1 rounded-lg bg-blue-700 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-blue-800"
                      >
                        Order Now
                      </Link>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-emerald-700"
                      >
                        WhatsApp
                      </a>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{project.type}</span>
                      <button
                        type="button"
                        onClick={() => setActivePortfolio(project)}
                        className={`inline-flex cursor-pointer items-center gap-1 font-semibold transition hover:underline ${theme.accentText}`}
                      >
                        <span>View Details</span>
                        <span>-&gt;</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Interactive Services Section with Category Icons & PNG Previews */}
        <section
          id="services"
          className="border-b border-slate-200 bg-slate-50/70 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Services
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Click Any Service to Explore Details &amp; Work Sample
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Select any service card below to view deliverables, order or
                message on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {servicesList.map((service, index) => {
                const isSelected = activeService.id === service.id;
                const theme = categoryTheme[service.category];
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveService(service)}
                    className={`group cursor-pointer rounded-xl border p-5 text-left transition duration-300 ease-out hover:-translate-y-1 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/70 shadow-md ring-1 ring-blue-600/20"
                        : "border-slate-200 bg-white shadow-sm hover:border-blue-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold ${theme.badgeBg}`}
                      >
                        <CategoryIcon
                          category={service.category}
                          className="h-3.5 w-3.5"
                        />
                        <span>0{index + 1}</span>
                      </span>
                      <span className="text-xs font-medium text-slate-400 group-hover:text-blue-700">
                        {isSelected ? "Viewing" : "Click ->"}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-900 transition group-hover:text-blue-700">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {service.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Service Detail Panel with PNG Display */}
            <div className="mt-8 rounded-2xl border border-blue-200 bg-white p-5 shadow-sm sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/Profile.png"
                    alt={activeService.title}
                    className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-cover"
                  />
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                        categoryTheme[activeService.category].badgeBg
                      }`}
                    >
                      <CategoryIcon
                        category={activeService.category}
                        className="h-3 w-3"
                      />
                      <span>{activeService.category}</span>
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                      {activeService.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {activeService.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/hire-me?service=${encodeURIComponent(
                      activeService.title
                    )}&category=${encodeURIComponent(activeService.category)}`}
                    className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                  >
                    Order This Service -&gt;
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Rakib! I need "${activeService.title}" (${activeService.category}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="rounded-xl bg-blue-50/60 p-4 md:col-span-5">
                  <p className="text-xs font-bold tracking-wide text-blue-800 uppercase">
                    Simple Work Sample
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {activeService.sampleWork}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <p className="text-xs font-bold tracking-wide text-slate-700 uppercase">
                    What You Get
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {activeService.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Overview Section with Category Icons & PNG Displays */}
        <section
          id="skills"
          className="mx-auto max-w-6xl border-b border-slate-200 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Skills
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Category Skills, PNG Previews &amp; Work Samples
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Each skill category shows its icon, PNG preview, tools and simple
              work example.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {skillGroups.map((group) => {
              const theme = categoryTheme[group.category];
              return (
                <div
                  key={group.category}
                  className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg sm:p-6 ${theme.cardBorder}`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${theme.badgeBg}`}
                      >
                        <CategoryIcon
                          category={group.category}
                          className="h-4 w-4"
                        />
                      </span>
                      <h3 className="text-base font-bold text-slate-900 transition group-hover:text-blue-700">
                        {group.category}
                      </h3>
                    </div>

                    {/* PNG Display Strip inside Skill Card */}
                    <div className="mt-3.5 flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                      <img
                        src="/Profile.png"
                        alt={group.category}
                        className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-800">
                          {group.previewTag}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {group.category}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 transition duration-200 group-hover:translate-x-0.5"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700 transition duration-300 group-hover:scale-125" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                    {group.simpleExample}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* About & Experience Section */}
        <section
          id="about"
          className="border-b border-slate-200 bg-slate-50/70 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 md:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  About Me &amp; Experience
                </p>
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  Rakibul Hasan - Ideas. Creativity. Technology.
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  I am Rakibul Hasan, building modern web pages, Android apps,
                  visual designs and AI-assisted creative work. I focus on clean
                  structure, clear communication and practical solutions that
                  clients can easily use and grow with.
                </p>

                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                    Practical Experience
                  </p>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      Android App Development:
                    </span>{" "}
                    Building native Android screens, utility tools and interactive
                    mobile experiences.
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      Web &amp; Storefront Builds:
                    </span>{" "}
                    Designing and developing responsive pages, brand showcases
                    and structured layouts.
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      Graphic Design, Video &amp; AI Workflows:
                    </span>{" "}
                    Creating thumbnails, promotional visuals, paced video edits
                    and AI-supported creative assets.
                  </div>
                </div>
              </div>

              {/* Contact & Info Card */}
              <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 lg:col-span-5">
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900">
                    Personal &amp; Contact Information
                  </h3>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl bg-white p-3.5 shadow-2xs">
                      <p className="text-xs font-medium text-slate-500">Name</p>
                      <p className="mt-0.5 font-semibold text-slate-900">
                        Rakibul Hasan (রাকিবুল হাসান)
                      </p>
                    </div>

                    <div className="rounded-xl bg-white p-3.5 shadow-2xs">
                      <p className="text-xs font-medium text-slate-500">
                        Phone Number
                      </p>
                      <a
                        href="tel:+8801835053834"
                        className="mt-0.5 block font-semibold text-blue-700 hover:underline"
                      >
                        +8801835053834
                      </a>
                    </div>

                    <div className="rounded-xl bg-white p-3.5 shadow-2xs">
                      <p className="text-xs font-medium text-slate-500">Email</p>
                      <a
                        href="mailto:rakibkhancox8@gmail.com"
                        className="mt-0.5 block break-all font-semibold text-blue-700 hover:underline"
                      >
                        rakibkhancox8@gmail.com
                      </a>
                    </div>

                    <div className="rounded-xl bg-white p-3.5 shadow-2xs">
                      <p className="text-xs font-medium text-slate-500">
                        Address
                      </p>
                      <p className="mt-0.5 font-semibold text-slate-900">
                        Cox&apos;s Bazar, Bangladesh
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/hire-me"
                    className="flex-1 rounded-lg bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-blue-800"
                  >
                    Work With Me -&gt;
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Rakib! I want to contact you regarding a project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-lg bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-700"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Genuine Client Testimonials Section */}
        <section
          id="testimonials"
          className="mx-auto max-w-6xl border-b border-slate-200 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Testimonials
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Client Reviews
            </h2>
          </div>

          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center transition duration-300 hover:border-blue-300 hover:bg-blue-50/20 sm:p-8">
            <p className="text-sm font-medium text-slate-700">
              Verified client reviews published from the Admin Dashboard will
              appear here.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Only genuine, approved client feedback is displayed.
            </p>
          </div>
        </section>

        {/* Contact & Hire Me CTA Section */}
        <section id="contact" className="px-4 py-12 sm:px-6 sm:py-16">
          <div
            id="hire-me"
            className="group relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-slate-900 px-5 py-10 text-white shadow-lg transition duration-300 hover:shadow-2xl sm:px-12 sm:py-12"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl transition duration-500 group-hover:scale-125 group-hover:bg-blue-500/30" />

            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-8">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Start a Project
                </p>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Ready to Build Something Great Together?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Have a website, mobile app, design or creative technology
                  project in mind? Order directly or send a WhatsApp message to
                  Rakibul Hasan.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/hire-me"
                  className="group/btn relative overflow-hidden rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500"
                >
                  <span className="relative z-10">Send Project Inquiry</span>
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover/btn:translate-x-full" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Rakib! I want to start a project with you."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-500"
                >
                  Message on WhatsApp
                </a>
                <a
                  href="#portfolio"
                  className="rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800"
                >
                  Review Work
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Portfolio Detail Modal with PNG Screen Cards, Direct Order & WhatsApp */}
      {activePortfolio && (
        <div
          onClick={() => setActivePortfolio(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold ${
                      categoryTheme[activePortfolio.category].badgeBg
                    }`}
                  >
                    <CategoryIcon
                      category={activePortfolio.category}
                      className="h-3.5 w-3.5"
                    />
                    <span>{activePortfolio.category}</span>
                  </span>
                  <span className="font-medium text-slate-500">
                    {activePortfolio.type} - {activePortfolio.status}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {activePortfolio.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePortfolio(null)}
                className="shrink-0 cursor-pointer rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close X
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {/* PNG Preview Banner */}
              <div className="flex items-center gap-4 rounded-xl bg-slate-900 p-3.5 text-white">
                <img
                  src="/Profile.png"
                  alt={activePortfolio.title}
                  className="h-16 w-16 shrink-0 rounded-xl border border-white/20 object-cover"
                />
                <div>
                  <p className="text-sm font-bold">
                    {activePortfolio.previewLabel}
                  </p>
                  <p className="text-xs text-slate-300">
                    {activePortfolio.previewSub}
                  </p>
                </div>
              </div>

              {/* Multiple App Screens (for App Development items) */}
              {activePortfolio.previewScreens && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activePortfolio.previewScreens.map((scr) => (
                    <div
                      key={scr.screenTitle}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src="/Profile.png"
                          alt={scr.screenTitle}
                          className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {scr.screenTitle}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                            {scr.screenNote}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-sm leading-relaxed text-slate-600">
                {activePortfolio.summary}
              </p>

              <div className="rounded-xl bg-blue-50/70 p-3.5 text-xs font-medium text-blue-950">
                {activePortfolio.simpleSample}
              </div>

              <div>
                <p className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                  Key Highlights
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                  {activePortfolio.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {activePortfolio.stackOrTools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setActivePortfolio(null)}
                className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello Rakib! I want to message you about "${activePortfolio.title}" (${activePortfolio.category}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                WhatsApp Message
              </a>
              <Link
                href={`/hire-me?project=${encodeURIComponent(
                  activePortfolio.title
                )}&category=${encodeURIComponent(activePortfolio.category)}`}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Order Similar Project -&gt;
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-600 sm:flex-row sm:text-left">
          <div>
            <span className="rakib-multicolor-text font-extrabold">RAKIB</span>{" "}
            - Ideas. Creativity. Technology.
          </div>

          <p className="text-xs text-slate-500">
            © 2026 Rakibul Hasan. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}