'use client';

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

const featuredProjects = [
  {
    title: "E-Commerce Brand Storefront",
    category: "Web Development",
    type: "Client Project",
    status: "Completed",
    summary:
      "Modern mobile-first storefront with product showcase, clear navigation and fast page performance.",
  },
  {
    title: "SmartLookAI Mobile Concept",
    category: "App Development",
    type: "Personal Project",
    status: "In Progress",
    summary:
      "Android virtual makeover and AI assistant experience designed with clean modern UI.",
  },
  {
    title: "Brand Identity & Visual System",
    category: "Branding",
    type: "Personal Project",
    status: "Completed",
    summary:
      "Cohesive color palette, typography hierarchy and digital presentation assets for a modern brand.",
  },
];

const servicesList = [
  "Website Design",
  "Website Development",
  "Graphic Design",
  "Branding",
  "AI Video Production",
  "Video Editing",
  "Android App Development",
  "Digital Technology Solutions",
];

const skillGroups = [
  {
    category: "Web Development",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "App Development",
    items: ["Android Studio", "Java & XML", "Firebase", "SQLite"],
  },
  {
    category: "Graphic Design & Video",
    items: ["Brand Visuals", "Product Retouching", "Video Editing", "AI Video"],
  },
  {
    category: "AI & Technology",
    items: ["AI Tools", "Modern Workflows", "Responsive UI", "Problem Solving"],
  },
];

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen scroll-smooth bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <style>{`
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-9px);
          }
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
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
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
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
        .animate-gradient-text {
          background-size: 200% auto;
          animation: gradientShift 4.5s ease infinite;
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

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-slate-50/70">
          <div className="animate-pulse-glow pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl" />
          <div className="animate-pulse-glow pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-indigo-200/45 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:py-20">
            <div className="animate-fade-up space-y-6 md:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1.5 text-xs font-semibold text-blue-800 shadow-2xs transition duration-300 hover:border-blue-300 hover:bg-blue-100/70">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
                </span>
                <span>Available for Projects • Ideas. Creativity. Technology.</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Hello, I&apos;m{" "}
                <span className="animate-gradient-text bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
                  Rakib.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                I create digital experiences through creativity, design and
                technology.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#portfolio"
                  className="group relative overflow-hidden rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/20 active:translate-y-0"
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
                  className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-2xs transition duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-800 active:translate-y-0"
                >
                  Hire Me
                </a>
              </div>

              <div className="grid max-w-md grid-cols-3 gap-3 pt-2 text-left">
                <div className="group rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                  <p className="text-sm font-bold text-slate-900 transition group-hover:text-blue-700">
                    Web &amp; App
                  </p>
                  <p className="text-[11px] text-slate-500">Modern Builds</p>
                </div>
                <div className="group rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                  <p className="text-sm font-bold text-slate-900 transition group-hover:text-blue-700">
                    Brand &amp; UI
                  </p>
                  <p className="text-[11px] text-slate-500">Clean Visuals</p>
                </div>
                <div className="group rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                  <p className="text-sm font-bold text-slate-900 transition group-hover:text-blue-700">
                    AI Creative
                  </p>
                  <p className="text-[11px] text-slate-500">Smart Workflow</p>
                </div>
              </div>
            </div>

            <div className="animate-fade-up-delay md:col-span-6">
              <div className="animate-float-slow mx-auto w-full max-w-lg rounded-2xl border border-slate-200/90 bg-white p-3 shadow-lg ring-1 ring-slate-900/5 transition duration-500 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10">
                <div className="group relative w-full overflow-hidden rounded-xl">
                  <img
                    src="/Profile.png"
                    alt="Rakib — Ideas. Creativity. Technology."
                    className="block h-auto w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition duration-1000 group-hover:translate-x-full" />
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">
                    RAKIB • Open for Collaborations
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                    <span className="animate-soft-dot h-2 w-2 rounded-full bg-emerald-500" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section
          id="portfolio"
          className="mx-auto max-w-6xl border-b border-slate-200 px-4 py-16 sm:px-6"
        >
          <div className="animate-fade-up mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Portfolio
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Featured Projects
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Selected work showcasing web platforms, mobile apps, visual
              design and practical digital solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 ease-out hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5"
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
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>{project.type}</span>
                  <a
                    href="/hire-me"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 transition duration-300 group-hover:translate-x-1 hover:underline"
                  >
                    <span>Request Details</span>
                    <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Services Overview Section */}
        <section
          id="services"
          className="border-b border-slate-200 bg-slate-50/70 px-4 py-16 sm:px-6"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Services
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                How I Can Help You
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Practical creative and technical services tailored for growing
                brands, businesses and digital products.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {servicesList.map((service, index) => (
                <div
                  key={service}
                  className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-300 hover:bg-blue-50/20 hover:shadow-lg"
                >
                  <p className="text-xs font-semibold text-blue-700 transition duration-300 group-hover:translate-x-1">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-slate-900 transition duration-300 group-hover:text-blue-700">
                    {service}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Overview Section */}
        <section
          id="skills"
          className="mx-auto max-w-6xl border-b border-slate-200 px-4 py-16 sm:px-6"
        >
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Skills
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Core Capabilities &amp; Tools
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              A balanced combination of design craft, development tools and
              modern digital workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-lg"
              >
                <h3 className="text-base font-bold text-slate-900 transition group-hover:text-blue-700">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 transition duration-200 group-hover:translate-x-0.5"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-700 transition duration-300 group-hover:scale-125" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* About Preview Section */}
        <section
          id="about"
          className="border-b border-slate-200 bg-slate-50/70 px-4 py-16 sm:px-6"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-md md:grid-cols-12 md:p-10">
            <div className="space-y-4 md:col-span-8">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                About Me
              </p>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Turning Ideas into Meaningful Digital Solutions
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                I am Rakib, building digital products, brand visuals and web
                experiences with a focus on clarity, usability and practical
                value. Every project is approached with structured planning and
                careful attention to detail.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <a
                href="/hire-me"
                className="group relative w-full overflow-hidden rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md md:w-auto"
              >
                <span className="relative z-10">Work With Me</span>
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-full" />
              </a>
            </div>
          </div>
        </section>

        {/* Genuine Client Testimonials Section */}
        <section
          id="testimonials"
          className="mx-auto max-w-6xl border-b border-slate-200 px-4 py-16 sm:px-6"
        >
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Testimonials
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Client Reviews
            </h2>
          </div>

          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center transition duration-300 hover:border-blue-300 hover:bg-blue-50/20">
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
        <section id="contact" className="px-4 py-16 sm:px-6">
          <div
            id="hire-me"
            className="group relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-slate-900 px-6 py-12 text-white shadow-lg transition duration-300 hover:shadow-2xl sm:px-12"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl transition duration-500 group-hover:scale-125 group-hover:bg-blue-500/30" />

            <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Start a Project
                </p>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Ready to Build Something Great Together?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Have a website, mobile app, design or creative technology
                  project in mind? Send your project details and let&apos;s
                  discuss the right solution.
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

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-600 sm:flex-row">
          <div>
            <span className="font-bold text-slate-900">RAKIB</span> — Ideas.
            Creativity. Technology.
          </div>

          <p className="text-xs text-slate-500">
            © 2026 RAKIB. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}