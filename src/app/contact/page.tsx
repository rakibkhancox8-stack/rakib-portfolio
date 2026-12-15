"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (honeypot.trim() !== "") {
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please enter your name, email address, and message.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim() || "General Inquiry";
    const cleanMessage = message.trim();

    const { error } = await supabase.from("inquiries").insert([
      {
        full_name: cleanName,
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
        requested_service: cleanSubject,
        project_description: cleanMessage,
        source: "contact",
      },
    ]);

    setLoading(false);

    if (error) {
      setErrorMsg(
        `Error (${error.code || "unknown"}): ${error.message}`
      );
      return;
    }

    setSent(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Contact
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Get in Touch with RAKIB
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Have a question, collaboration idea, or direct message? Reach out
            through the contact form or available channels.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Channels Card */}
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-lg font-bold text-slate-900">
              Direct Channels
            </h2>
            <p className="text-xs leading-relaxed text-slate-600">
              Official contact details and social profiles can be updated
              anytime from Website Settings.
            </p>

            <div className="space-y-4 text-sm">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Email
                </p>
                <p className="mt-1 font-medium text-slate-900">
                  Set in Website Settings
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  WhatsApp
                </p>
                <p className="mt-1 font-medium text-slate-900">
                  Set in Website Settings
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Social Profiles
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold text-blue-700">
                  <span className="rounded-md bg-blue-50 px-2.5 py-1">
                    Facebook
                  </span>
                  <span className="rounded-md bg-blue-50 px-2.5 py-1">
                    YouTube
                  </span>
                  <span className="rounded-md bg-blue-50 px-2.5 py-1">
                    LinkedIn
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="/hire-me"
                className="inline-block rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-800"
              >
                Looking to Hire? Open Hire Me Form →
              </a>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {sent ? (
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-6">
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  Message Sent
                </p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  Thank you, {name}!
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Your message has been saved securely. We will review it and get
                  back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                  }}
                  className="mt-5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-lg font-bold text-slate-900">
                  Send a Message
                </h2>

                {errorMsg && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMsg}
                  </div>
                )}

                <input
                  type="text"
                  name="website_check"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-slate-800">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What is this regarding?"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}