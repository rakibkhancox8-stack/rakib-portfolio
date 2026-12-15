import Navbar from "@/components/Navbar";

const workingSteps = [
  {
    step: "01",
    title: "Understand & Clarify",
    description:
      "We start by listening carefully to your goals, target audience, timeline and practical requirements.",
  },
  {
    step: "02",
    title: "Plan & Design",
    description:
      "I structure a clear layout, visual style and step-by-step plan so you can review direction early.",
  },
  {
    step: "03",
    title: "Build & Refine",
    description:
      "I create the solution with clean code or visual craft, testing responsiveness and fixing details along the way.",
  },
  {
    step: "04",
    title: "Deliver & Support",
    description:
      "Once everything is verified and approved, I hand over or launch cleanly with clear guidance.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Introduction */}
        <section className="border-b border-slate-200 pb-12">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            About Me
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Ideas. Creativity. Technology.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            I am Rakib—a creator and developer focused on building practical,
            modern and mobile-friendly digital experiences. My work brings
            together clean visual design, web and mobile development, creative
            media and everyday technology tools.
          </p>
        </section>

        {/* Journey, Mission & Vision */}
        <section className="grid grid-cols-1 gap-6 border-b border-slate-200 py-12 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              My Journey
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Learning by Building
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              My journey has grown through hands-on practice—building web
              storefronts, Android apps, visual brand assets and digital
              workflows while steadily learning new tools and solving real
              problems.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              My Mission
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Clear &amp; Useful Work
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              My mission is to help individuals, brands and businesses present
              themselves clearly online with reliable design and technology that
              works smoothly on every screen.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              My Vision
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Growing into a Creative Tech Studio
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              I aim to expand this portfolio ecosystem into a dependable creative
              technology brand offering web platforms, apps, design and digital
              solutions at an international standard.
            </p>
          </div>
        </section>

        {/* Working Process */}
        <section className="pt-12">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              My Working Process
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              How I Approach Every Project
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              A structured, transparent workflow designed to keep communication
              simple and results consistent.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workingSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-sm font-bold text-blue-700">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/portfolio"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Explore Portfolio
            </a>
            <a
              href="/hire-me"
              className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Hire Me
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}