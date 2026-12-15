'use client';

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

type PortfolioItem = {
  id: string;
  title: string;
  category:
    | "Web Development"
    | "App Development"
    | "Graphic & Video"
    | "AI & Branding";
  type: string;
  status: string;
  summary: string;
  simpleSample: string;
  highlights: string[];
  stackOrTools: string[];
};

type ServiceItem = {
  id: string;
  title: string;
  shortDesc: string;
  sampleWork: string;
  deliverables: string[];
};

const portfolioItems: PortfolioItem[] = [
  {
    id: "web-storefront",
    title: "PoshakGhor Storefront UI",
    category: "Web Development",
    type: "Brand Project",
    status: "Completed",
    summary:
      "Clean mobile-first shopping layout with clear sections, product spotlight and fast page flow.",
    simpleSample:
      "Simple Sample: Homepage Hero + Product Grid + Quick Order CTA with fast loading layout.",
    highlights: [
      "Responsive layout for mobile and desktop screens",
      "Clear product presentation and easy navigation",
      "Structured sections built for quick visitor action",
    ],
    stackOrTools: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "web-landing",
    title: "Agency & Service Landing Page",
    category: "Web Development",
    type: "Concept Build",
    status: "Completed",
    summary:
      "Modern service showcase page structured to explain offers clearly and collect client inquiries.",
    simpleSample:
      "Simple Sample: Headline + 3-Step Process + Inquiry Form section for service businesses.",
    highlights: [
      "Clean visual hierarchy with readable typography",
      "Direct call-to-action flow toward project inquiry",
      "Smooth hover and scroll transitions",
    ],
    stackOrTools: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "app-smartlook",
    title: "SmartLookAI Android App",
    category: "App Development",
    type: "Personal Project",
    status: "In Progress",
    summary:
      "Android virtual makeover and smart chat assistant app designed with modern mobile UI.",
    simpleSample:
      "Simple Sample: Style Preview Screen + Prompt Input Card + Result View layout.",
    highlights: [
      "Clean Android screens built for smooth mobile usability",
      "Organized feature flow for visual & chat interactions",
      "Practical structure ready for ongoing feature expansion",
    ],
    stackOrTools: ["Android Studio", "Java & XML", "AI API"],
  },
  {
    id: "app-erp-notes",
    title: "Business & Utility Mobile Tools",
    category: "App Development",
    type: "Personal Project",
    status: "Completed",
    summary:
      "Practical Android tools focused on everyday tracking, quick notes and organized records.",
    simpleSample:
      "Simple Sample: Entry Form + Summary Card + Search/Filter list view.",
    highlights: [
      "Simple entry screens for fast daily tracking",
      "Structured local & cloud data handling",
      "Focus on clarity rather than cluttered menus",
    ],
    stackOrTools: ["Java & XML", "Firebase", "SQLite"],
  },
  {
    id: "gv-thumbnail",
    title: "High-Impact Thumbnail & Poster Pack",
    category: "Graphic & Video",
    type: "Creative Work",
    status: "Completed",
    summary:
      "Bold contrast thumbnails, promotional banners and social visuals made to grab attention fast.",
    simpleSample:
      "Simple Sample: Focal Subject + Short 2–3 Word Hook + Clean Contrast Frame.",
    highlights: [
      "Strong focal point and readable text sizing",
      "Balanced colors tailored for social feeds",
      "Consistent visual style across multiple posts",
    ],
    stackOrTools: ["Visual Design", "Layout Framing", "Color Balance"],
  },
  {
    id: "gv-short-edit",
    title: "Short Video Cut & AI Reel Flow",
    category: "Graphic & Video",
    type: "Creative Work",
    status: "Completed",
    summary:
      "Paced short-form edits and AI-assisted visuals with clean transitions and clear storytelling.",
    simpleSample:
      "Simple Sample: 3s Hook Cut + Rhythm Pacing + Clean Captions & Ending Frame.",
    highlights: [
      "Tight pacing to keep viewers engaged early",
      "Clean scene transitions and visual rhythm",
      "Formatted for social and promotional sharing",
    ],
    stackOrTools: ["Video Editing", "AI Video", "Pacing & Cuts"],
  },
  {
    id: "ai-brand-system",
    title: "RAKIB Brand & Visual Identity",
    category: "AI & Branding",
    type: "Personal Brand",
    status: "Active",
    summary:
      "Cohesive digital identity uniting clean typography, modern UI and smart AI workflows.",
    simpleSample:
      "Simple Sample: Brand Tagline + Palette & Card System + Interactive Portfolio.",
    highlights: [
      "Unified look across hero, cards and sections",
      "Practical AI workflow to speed up creative drafts",
      "Clear positioning: Ideas. Creativity. Technology.",
    ],
    stackOrTools: ["Brand Identity", "AI Workflows", "UI Direction"],
  },
];

const servicesList: ServiceItem[] = [
  {
    id: "website-design",
    title: "Website Design",
    shortDesc: "Clean, modern layouts focused on clarity and user comfort.",
    sampleWork:
      "Simple Sample: Hero banner, feature cards, clean spacing and mobile-friendly grid layout.",
    deliverables: [
      "Responsive section layout & visual hierarchy",
      "Clean card, button and form styling",
      "Mobile & desktop layout polish",
    ],
  },
  {
    id: "website-development",
    title: "Website Development",
    shortDesc: "Fast, structured web pages built with modern web tools.",
    sampleWork:
      "Simple Sample: Interactive portfolio grid, smooth navigation and inquiry/contact flow.",
    deliverables: [
      "Component-based Next.js / React pages",
      "Smooth animations and interactive states",
      "Cloud deployment ready structure",
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    shortDesc: "Eye-catching banners, thumbnails, flyers and brand graphics.",
    sampleWork:
      "Simple Sample: Social promo banner with clear headline, balanced spacing and sharp focus.",
    deliverables: [
      "Social media graphics & promotional visuals",
      "Thumbnails & campaign visual assets",
      "Consistent brand color & type styling",
    ],
  },
  {
    id: "branding",
    title: "Branding",
    shortDesc: "Consistent visual identity that makes a brand memorable.",
    sampleWork:
      "Simple Sample: Tagline pairing, color direction and matching card/profile presentation.",
    deliverables: [
      "Brand visual direction & mood consistency",
      "Profile & presentation visual alignment",
      "Clean first-impression styling",
    ],
  },
  {
    id: "ai-video-production",
    title: "AI Video Production",
    shortDesc: "Modern AI-assisted video concepts and creative visuals.",
    sampleWork:
      "Simple Sample: Concept script + AI visual scenes + clean sequence assembly.",
    deliverables: [
      "Creative concept & scene planning",
      "AI-generated visual sequences",
      "Ready-to-share promotional or concept clips",
    ],
  },
  {
    id: "video-editing",
    title: "Video Editing",
    shortDesc: "Clean cuts, smooth flow and engaging presentation for videos.",
    sampleWork:
      "Simple Sample: Trimmed pauses, smooth cuts, clear pacing and clean closing frame.",
    deliverables: [
      "Rough cut & clean pacing edits",
      "Smooth transitions & visual polish",
      "Social & presentation ready exports",
    ],
  },
  {
    id: "android-app-development",
    title: "Android App Development",
    shortDesc: "Practical native Android apps with clear screens and features.",
    sampleWork:
      "Simple Sample: Dashboard screen, detail/form screen and database-backed list view.",
    deliverables: [
      "XML & Java Android screens and navigation",
      "Form inputs, lists and data integration",
      "Usable mobile-first workflows",
    ],
  },
  {
    id: "digital-tech-solutions",
    title: "Digital Technology Solutions",
    shortDesc: "Smart digital workflows combining web, app and AI tools.",
    sampleWork:
      "Simple Sample: Connecting web/app forms with structured tracking and faster workflows.",
    deliverables: [
      "Practical problem solving across web & mobile",
      "AI-assisted productivity & content workflows",
      "Clear, reliable digital setup",
    ],
  },
];

const skillGroups = [
  {
    category: "Web Development",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    simpleExample: "Simple Work: Responsive landing pages, cards & interactive UI.",
  },
  {
    category: "App Development",
    items: ["Android Studio", "Java & XML", "Firebase", "SQLite"],
    simpleExample: "Simple Work: Android screens, forms, lists & data storage.",
  },
  {
    category: "Graphic Design & Video",
    items: ["Brand Visuals", "Product Retouching", "Video Editing", "AI Video"],
    simpleExample: "Simple Work: Promo banners, thumbnails & short paced video cuts.",
  },
  {
    category: "AI & Technology",
    items: ["AI Tools", "Modern Workflows", "Responsive UI", "Problem Solving"],
    simpleExample: "Simple Work: Faster creative drafts & smart digital workflows.",
  },
];

const categories: Array<"All" | PortfolioItem["category"]> = [
  "All",
  "Web Development",
  "App Development",
  "Graphic & Video",
  "AI & Branding",
];

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PortfolioItem["category"]
  >("All");
  const [activePortfolio, setActivePortfolio] = useState<PortfolioItem | null>(
    null
  );
  const [activeService, setActiveService] = useState<ServiceItem>(
    servicesList[0]
  );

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
        @keyframes shaheedMinarFlagFlutter {
          0% {
            transform: perspective(500px) rotateY(-14deg) rotateZ(-2deg) skewY(-3deg);
          }
          25% {
            transform: perspective(500px) rotateY(10deg) rotateZ(1.6deg) skewY(2.8deg);
          }
          50% {
            transform: perspective(500px) rotateY(-10deg) rotateZ(-1.4deg) skewY(-2.4deg);
          }
          75% {
            transform: perspective(500px) rotateY(12deg) rotateZ(1.8deg) skewY(3deg);
          }
          100% {
            transform: perspective(500px) rotateY(-14deg) rotateZ(-2deg) skewY(-3deg);
          }
        }
        @keyframes flagFabricRipple {
          0% {
            transform: translateX(-125%) skewX(-18deg);
          }
          65%, 100% {
            transform: translateX(225%) skewX(-18deg);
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
        .bd-pole-flag {
          transform-origin: left center;
          animation: shaheedMinarFlagFlutter 2.7s ease-in-out infinite;
        }
        .bd-pole-flag-shine {
          animation: flagFabricRipple 2.9s ease-in-out infinite;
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
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-slate-50/70">
          <div className="animate-pulse-glow pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl sm:h-80 sm:w-80" />
          <div className="animate-pulse-glow pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-indigo-200/45 blur-3xl sm:h-80 sm:w-80" />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 md:grid-cols-12 md:py-16">
            <div className="animate-fade-up min-w-0 space-y-5 md:col-span-6">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1.5 text-[11px] font-semibold text-blue-800 shadow-2xs sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
                </span>
                <span className="truncate">
                  Available for Projects • Ideas. Creativity. Technology.
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Hello, I&apos;m{" "}
                <span className="rakib-multicolor-text inline-block">
                  RAKIB.
                </span>
              </h1>

              {/* Flying Bangladesh Flag on Pole placed directly under RAKIB Hero title */}
              <div className="flex items-end py-1">
                <div className="flex items-end">
                  {/* Flagpole */}
                  <div className="flex flex-col items-center">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400 ring-1 ring-amber-600/40" />
                    <span className="h-28 w-1.5 rounded-b-sm bg-gradient-to-b from-slate-400 via-slate-600 to-slate-800 shadow-xs sm:h-32" />
                    <span className="h-2 w-6 rounded-xs bg-slate-700" />
                  </div>

                  {/* Full Flying Flag of Bangladesh */}
                  <div
                    aria-label="Flying Flag of Bangladesh"
                    className="bd-pole-flag relative mb-10 ml-0.5 h-20 w-32 overflow-hidden rounded-r-md border border-emerald-950/20 bg-[#006A4E] shadow-lg sm:mb-12 sm:h-24 sm:w-40"
                  >
                    {/* Red Disc */}
                    <span className="absolute top-1/2 left-[44%] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F42A41] shadow-[0_0_12px_rgba(244,42,65,0.4)] sm:h-12 sm:w-12" />
                    {/* Shading & Wind Wave */}
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-white/15" />
                    <span className="bd-pole-flag-shine pointer-events-none absolute inset-y-0 w-10 bg-white/30 blur-[1px]" />
                  </div>
                </div>
              </div>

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
                      →
                    </span>
                  </span>
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-full" />
                </a>

                <a
                  href="/hire-me"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 shadow-2xs transition duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-800 active:translate-y-0 sm:px-5 sm:py-3 sm:text-sm"
                >
                  Hire Me
                </a>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1 text-left xs:grid-cols-3 sm:max-w-md sm:grid-cols-3 sm:gap-3">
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
              <div className="animate-float-slow mx-auto w-full max-w-lg rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-lg ring-1 ring-slate-900/5 transition duration-500 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10 sm:p-3">
                <div className="group relative w-full overflow-hidden rounded-xl">
                  <img
                    src="/Profile.png"
                    alt="Rakib — Ideas. Creativity. Technology."
                    className="block h-auto w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition duration-1000 group-hover:translate-x-full" />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <span className="rakib-multicolor-text truncate font-extrabold">
                    RAKIB • Open for Collaborations
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-emerald-700">
                    <span className="animate-soft-dot h-2 w-2 rounded-full bg-emerald-500" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section with Category Filter & Clickable Details */}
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
                Projects by Category
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Click any project card to view full details, highlights and a
              simple work sample.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition duration-200 sm:px-4 ${
                    active
                      ? "bg-blue-700 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filteredPortfolio.map((project) => (
              <article
                key={project.id}
                onClick={() => setActivePortfolio(project)}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 ease-out hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 sm:p-6"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-indigo-500 transition-transform duration-300 group-hover:scale-x-100" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700 transition duration-300 group-hover:bg-blue-50 group-hover:text-blue-700">
                      {project.category}
                    </span>
                    <span className="font-medium text-blue-700">
                      {project.status}
                    </span>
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

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>{project.type}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-700 transition duration-300 group-hover:translate-x-1">
                    <span>View Details</span>
                    <span>→</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Services Section */}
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
                Click Any Service to Explore Details &amp; Samples
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Select any service category below to see what you get and a
                simple work example.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {servicesList.map((service, index) => {
                const isSelected = activeService.id === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveService(service)}
                    className={`group rounded-xl border p-4 text-left transition duration-300 ease-out hover:-translate-y-1 sm:p-5 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/70 shadow-md ring-1 ring-blue-600/20"
                        : "border-slate-200 bg-white shadow-sm hover:border-blue-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-blue-700">
                        0{index + 1}
                      </p>
                      <span className="text-xs font-medium text-slate-400 group-hover:text-blue-700">
                        {isSelected ? "Viewing" : "Click →"}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-slate-900 transition group-hover:text-blue-700">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {service.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Service Detail Panel */}
            <div className="mt-8 rounded-2xl border border-blue-200 bg-white p-5 shadow-sm sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                    Selected Service Details
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                    {activeService.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {activeService.shortDesc}
                  </p>
                </div>
                <a
                  href="/hire-me"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
                >
                  Order This Service →
                </a>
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

        {/* Skills Overview Section with Simple Work Examples */}
        <section
          id="skills"
          className="mx-auto max-w-6xl border-b border-slate-200 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Skills
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Core Capabilities, Tools &amp; Simple Work
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Practical skills paired with simple everyday work examples.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-lg sm:p-6"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 transition group-hover:text-blue-700">
                    {group.category}
                  </h3>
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
            ))}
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
                  Rakibul Hasan — Ideas. Creativity. Technology.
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
                      Web &amp; Storefront Builds:
                    </span>{" "}
                    Designing and developing responsive pages, brand showcases
                    and structured layouts.
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      Android App Development:
                    </span>{" "}
                    Building native Android screens, utility tools and interactive
                    mobile experiences.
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

                <a
                  href="/hire-me"
                  className="mt-6 w-full rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-blue-800"
                >
                  Work With Me →
                </a>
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
                  project in mind? Send your project details or reach out directly
                  to Rakibul Hasan.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/hire-me"
                  className="group/btn relative overflow-hidden rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500"
                >
                  <span className="relative z-10">Send Project Inquiry</span>
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover/btn:translate-x-full" />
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

      {/* Portfolio Detail Modal */}
      {activePortfolio && (
        <div
          onClick={() => setActivePortfolio(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                    {activePortfolio.category}
                  </span>
                  <span className="font-medium text-slate-500">
                    {activePortfolio.type} • {activePortfolio.status}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {activePortfolio.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePortfolio(null)}
                className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-4 space-y-4">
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

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setActivePortfolio(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back
              </button>
              <a
                href="/hire-me"
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Start Similar Project →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-600 sm:flex-row sm:text-left">
          <div>
            <span className="rakib-multicolor-text font-extrabold">RAKIB</span>{" "}
            — Ideas. Creativity. Technology.
          </div>

          <p className="text-xs text-slate-500">
            © 2026 Rakibul Hasan. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}