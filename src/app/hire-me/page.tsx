"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

const serviceOptions = [
  "Website Design",
  "Website Development",
  "Graphic Design",
  "Branding",
  "AI Video Production",
  "Video Editing",
  "Android App Development",
  "Digital Technology Solutions",
];

export default function HireMePage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [service, setService] = useState(serviceOptions[0]);
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [fileName, setFileName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Basic spam bot check
    if (honeypot.trim() !== "") {
      return;
    }

    if (
      !fullName.trim() ||
      !email.trim() ||
      !whatsapp.trim() ||
      !description.trim()
    ) {
      setErrorMessage(
        "Please fill in your name, email, WhatsApp number, and project description."
      );
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanWhatsapp = whatsapp.trim();
    const cleanBudget = budget.trim() || "Not specified";
    const cleanDeadline = deadline.trim() || "Flexible";
    const cleanDescription = description.trim();
    const cleanAttachment = fileName.trim() || "None";

    const formattedDetails = `${cleanDescription}\n\nWhatsApp: ${cleanWhatsapp}\nBudget: ${cleanBudget}\nDeadline: ${cleanDeadline}\nAttachment: ${cleanAttachment}`;

    const { error } = await supabase.from("inquiries").insert([
      {
        full_name: cleanName,
        name: cleanName,
        email: cleanEmail,
        subject: `Hire Me - ${service}`,
        message: formattedDetails,
        requested_service: service,
        project_description: formattedDetails,
        source: "hire-me",
      },
    ]);

    setLoading(false);

    if (error) {
      setErrorMessage(`Error (${error.code || "unknown"}): ${error.message}`);
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="mb-8 space-y-2">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Hire Me
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Start a Project Inquiry
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Share your project requirements below. I will review your details
            and get back to you via email or WhatsApp.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-8 shadow-sm">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Inquiry Received
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Thank you, {fullName}!
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Your project inquiry for <strong>{service}</strong> has been saved
              securely. I will contact you soon at <strong>{email}</strong> or
              WhatsApp (<strong>{whatsapp}</strong>).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName("");
                  setEmail("");
                  setWhatsapp("");
                  setBudget("");
                  setDeadline("");
                  setDescription("");
                  setFileName("");
                }}
                className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Send Another Inquiry
              </button>
              <a
                href="/"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                Back to Home
              </a>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm sm:p-8"
          >
            {errorMessage && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            {/* Hidden spam-trap field */}
            <input
              type="text"
              name="company_website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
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
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Requested Service *
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {serviceOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Estimated Budget
                </label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. $200 - $500 or BDT 15,000"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Expected Deadline
                </label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800">
                Project Description *
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your project goals, features and any references..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800">
                Optional Attachment (PDF, PNG, JPG, ZIP)
              </label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.zip"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setFileName(file ? file.name : "");
                }}
                className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
              />
              {fileName && (
                <p className="mt-1 text-xs text-slate-500">
                  Selected file: {fileName}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60 sm:w-auto"
              >
                {loading ? "Submitting..." : "Submit Project Inquiry"}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}