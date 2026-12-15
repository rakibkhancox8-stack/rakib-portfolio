"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <style>{`
        @keyframes bdFlagWave {
          0%, 100% {
            transform: perspective(240px) rotateY(-10deg) rotateZ(-1.5deg) skewY(-2deg);
          }
          25% {
            transform: perspective(240px) rotateY(8deg) rotateZ(1.2deg) skewY(2deg);
          }
          50% {
            transform: perspective(240px) rotateY(-8deg) rotateZ(-1deg) skewY(-1.5deg);
          }
          75% {
            transform: perspective(240px) rotateY(10deg) rotateZ(1.5deg) skewY(2deg);
          }
        }
        @keyframes bdFlagSheen {
          0% {
            transform: translateX(-140%) skewX(-22deg);
          }
          60%, 100% {
            transform: translateX(240%) skewX(-22deg);
          }
        }
        @keyframes rakibSubtleGlow {
          0%, 100% {
            text-shadow: 0 0 0 rgba(0, 106, 78, 0);
          }
          50% {
            text-shadow: 0 0 12px rgba(0, 106, 78, 0.16);
          }
        }
        .bd-flag-wave {
          transform-origin: left center;
          animation: bdFlagWave 2.8s ease-in-out infinite;
        }
        .bd-flag-sheen {
          animation: bdFlagSheen 3.2s ease-in-out infinite;
        }
        .rakib-flag-title {
          animation: rakibSubtleGlow 3.2s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Brand Logo + Waving Bangladesh Flag */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 select-none"
        >
          {/* Waving Bangladesh Flag */}
          <span
            aria-label="Flag of Bangladesh"
            className="bd-flag-wave relative inline-flex h-5 w-8 overflow-hidden rounded-[3px] border border-emerald-900/20 bg-[#006A4E] shadow-sm ring-1 ring-black/5"
          >
            {/* Red Circle slightly shifted towards hoist */}
            <span className="absolute top-1/2 left-[44%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F42A41] shadow-[0_0_6px_rgba(244,42,65,0.35)]" />
            {/* Wind / Fabric Ripples */}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-white/15" />
            <span className="bd-flag-sheen pointer-events-none absolute inset-y-0 w-4 bg-white/30 blur-[1px]" />
          </span>

          {/* RAKIB Brand Text */}
          <span className="rakib-flag-title text-xl font-extrabold tracking-tight text-slate-900 transition group-hover:text-[#006A4E]">
            RAKIB
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "font-semibold text-blue-700"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/hire-me"
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Hire Me
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 md:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-medium ${
                    isActive ? "font-semibold text-blue-700" : "text-slate-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/hire-me"
              onClick={() => setMobileOpen(false)}
              className="w-fit rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white"
            >
              Hire Me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}