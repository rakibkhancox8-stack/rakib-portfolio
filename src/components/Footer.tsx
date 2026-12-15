import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/70 text-slate-700">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-extrabold tracking-tight text-slate-900">
              RAKIB
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Ideas. Creativity. Technology.
            </p>
          </div>

          <p className="text-xs text-slate-500">
            Built with clarity, precision and modern web craft.
          </p>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>© 2026 RAKIB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}