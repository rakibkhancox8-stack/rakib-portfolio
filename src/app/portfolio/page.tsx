"use client";

import React, { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";

type ProjectKind = "Personal Project" | "Experimental Project" | "Client Project";

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  kind: ProjectKind;
  status: "Completed" | "In Progress";
  date: string;
  role: string;
  tools: string[];
  featured: boolean;
  summary: string;
  problem: string;
  solution: string;
}

const categories = [
  "All",
  "Website Design",
  "Web Development",
  "Graphic Design",
  "Branding",
  "Video Production",
  "AI Projects",
  "App Development",
  "Technology",
  "Other Projects",
];

const initialProjects: PortfolioItem[] = [
  {
    id: "ecommerce-storefront",
    title: "E-Commerce Brand Storefront",
    category: "Web Development",
    kind: "Client Project",
    status: "Completed",
    date: "2026",
    role: "UI & Storefront Builder",
    tools: ["WordPress", "Elementor", "Responsive Layout"],
    featured: true,
    summary:
      "Clean mobile-first online storefront designed for smooth browsing and clear product presentation.",
    problem:
      "Mobile visitors needed a faster, structured way to explore products and contact for orders.",
    solution:
      "Built a responsive layout with clear visual hierarchy, organized sections and easy navigation.",
  },
  {
    id: "smartlookai-concept",
    title: "SmartLookAI Android Concept",
    category: "App Development",
    kind: "Personal Project",
    status: "In Progress",
    date: "2026",
    role: "Android Developer",
    tools: ["Android Studio", "Java", "XML", "Gemini API"],
    featured: true,
    summary:
      "Native Android virtual makeover and AI assistant application concept with modern mobile UI.",
    problem:
      "Combining AI-assisted features with a simple, approachable interface on Android devices.",
    solution:
      "Designed modular screens and clean user flows focused on clarity and everyday usability.",
  },
  {
    id: "rakib-brand-system",
    title: "RAKIB Visual & Brand System",
    category: "Branding",
    kind: "Personal Project",
    status: "Completed",
    date: "2026",
    role: "Brand & UI Designer",
    tools: ["Design System", "Typography", "Color Palette"],
    featured: true,
    summary:
      "Cohesive white, navy blue, professional blue and light gray design system for RAKIB.",
    problem:
      "Needed a consistent, trustworthy visual identity that scales across web and admin interfaces.",
    solution:
      "Defined clear color roles, readable typography and mobile-first component patterns.",
  },
  {
    id: "local-llm-experiment",
    title: "On-Device Small Language Model Notes",
    category: "AI Projects",
    kind: "Experimental Project",
    status: "In Progress",
    date: "2026",
    role: "AI Explorer",
    tools: ["PocketPal AI", "Small Models", "Prompt Testing"],
    featured: false,
    summary:
      "Hands-on experiments testing lightweight language models on mobile hardware.",
    problem:
      "Understanding speed, memory limits and practical response quality of compact models.",
    solution:
      "Documented test observations and practical prompt structures for lightweight workflows.",
  },
  {
    id: "promo-video-edit",
    title: "Short-Form Product & Promo Edit",
    category: "Video Production",
    kind: "Personal Project",
    status: "Completed",
    date: "2026",
    role: "Video Editor",
    tools: ["Timeline Editing", "Pacing", "Captions"],
    featured: false,
    summary:
      "Crisp short-form visual storytelling tailored for social and digital showcases.",
    problem:
      "Holding viewer attention in the first few seconds without visual clutter.",
    solution:
      "Structured tight cuts, clean transitions and clear focal points across each scene.",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(
    initialProjects[0]
  );

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tools.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Portfolio Gallery
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Selected Projects &amp; Experiments
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Browse projects by category or search by keyword. Personal,
              experimental and client items are clearly labeled.
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              id="project-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, tool or topic..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-sm font-semibold text-slate-800">
              No matching projects found.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try another category or clear your search keyword.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                      {project.category}
                    </span>
                    <span className="font-semibold text-blue-700">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-medium text-white">
                      {project.kind}
                    </span>
                    {project.featured && (
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-800">
                        Featured
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">
                    {project.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="text-slate-500">{project.date}</span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="font-semibold text-blue-700 hover:underline"
                  >
                    View Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Selected Project Details Preview */}
        {activeProject && (
          <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  Project Details • {activeProject.kind}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  {activeProject.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Category: {activeProject.category} • Role: {activeProject.role} •
                  Status: {activeProject.status} • Date: {activeProject.date}
                </p>
              </div>
              <a
                href="/hire-me"
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Inquire About Similar Work
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Problem &amp; Approach
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  <strong>Problem:</strong> {activeProject.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  <strong>Solution:</strong> {activeProject.solution}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Tools &amp; Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}