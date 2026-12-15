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
        @keyframes rakibMaskFlow {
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
        @keyframes rakibLogoMotion {
          0%, 100% {
            transform: translateY(0px) scale(1);
            filter: drop-shadow(0 0 8px rgba(37, 99, 235, 0.25));
          }
          50% {
            transform: translateY(-1.5px) scale(1.03);
            filter: drop-shadow(0 0 14px rgba(168, 85, 247, 0.35));
          }
        }
        .rakib-logo-mask {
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
          animation: rakibMaskFlow 4s ease-in-out infinite,
            rakibLogoMotion 3s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Brand Logo with Continuous Multi-Color Text Mask Animation */}
        <Link
          href="/"
          className="rakib-logo-mask inline-block text-xl font-extrabold tracking-tight select-none"
        >
          RAKIB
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