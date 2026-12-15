import Navbar from "@/components/Navbar";

const services = [
  {
    title: "Website Design",
    description:
      "Clean, modern and mobile-first website layouts focused on visual clarity and user experience.",
  },
  {
    title: "Website Development",
    description:
      "Responsive, fast-loading web pages and storefronts built with structured front-end tools.",
  },
  {
    title: "Graphic Design",
    description:
      "Social visuals, promotional graphics, thumbnails and clean digital design assets.",
  },
  {
    title: "Branding",
    description:
      "Cohesive brand identity elements including color systems, typography and visual consistency.",
  },
  {
    title: "AI Video Production",
    description:
      "Creative AI-assisted video concepts and visual content tailored for modern digital media.",
  },
  {
    title: "Video Editing",
    description:
      "Engaging cuts, clean pacing, captions and visual polish for short and long videos.",
  },
  {
    title: "Android App Development",
    description:
      "Practical Android applications built with clean interfaces and structured functionality.",
  },
  {
    title: "Digital Technology Solutions",
    description:
      "Helpful digital setup, workflow organization and practical tech support for growing projects.",
  },
];

const skillCategories = [
  {
    category: "Web Development",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WordPress & Elementor"],
  },
  {
    category: "Graphic Design",
    skills: ["Brand Visuals", "Layout Design", "Social Media Assets", "Product Retouching"],
  },
  {
    category: "Video Editing",
    skills: ["Timeline Editing", "Story Pacing", "Captions & Titles", "Visual Polish"],
  },
  {
    category: "AI Tools",
    skills: ["Prompt Workflows", "AI Video & Visual Tools", "Research & Idea Drafting"],
  },
  {
    category: "App Development",
    skills: ["Android Studio", "Java & XML", "Firebase", "SQLite"],
  },
  {
    category: "Technology",
    skills: ["Responsive Web", "Basic Networking", "Digital Workflows", "Problem Solving"],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Services Header */}
        <section className="border-b border-slate-200 pb-14">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Services
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Services I Offer
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Focused creative and technical services designed to help you
              launch, present and grow your digital work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300"
              >
                <div>
                  <span className="text-xs font-bold text-blue-700">
                    0{index + 1}
                  </span>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <a
                    href="/hire-me"
                    className="text-xs font-semibold text-blue-700 hover:underline"
                  >
                    Request Service →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="pt-14">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Skills
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Skills by Category
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Tools, languages and creative skills practiced across real
              projects and ongoing learning.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <h3 className="text-base font-bold text-slate-900">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}