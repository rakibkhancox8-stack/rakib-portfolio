import Navbar from "@/components/Navbar";

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  context: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: "review-1",
    quote:
      "Clear communication, organized planning and a clean mobile-friendly layout delivered on schedule.",
    author: "Sample Client Feedback",
    role: "Store Owner",
    context: "Storefront & Layout Work",
  },
  {
    id: "review-2",
    quote:
      "Helpful attention to visual detail and practical problem solving throughout the build process.",
    author: "Sample Collaborator Note",
    role: "Project Partner",
    context: "UI & Creative Support",
  },
  {
    id: "review-3",
    quote:
      "Easy to work with, responsive to feedback and focused on keeping the final result simple and usable.",
    author: "Sample Reviewer Note",
    role: "Digital Creator",
    context: "Web & Media Assistance",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Testimonials
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Feedback &amp; Collaborations
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Selected notes from clients and collaborators. Placeholder entries
              can be replaced with verified feedback as projects are published.
            </p>
          </div>

          <a
            href="/hire-me"
            className="w-fit rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Start a Project
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  {item.context}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-slate-900">{item.author}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}