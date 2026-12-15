"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

type InquiryStatus = "New" | "In Progress" | "Completed";

interface Inquiry {
  id: string;
  created_at?: string;
  full_name?: string;
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  requested_service?: string;
  project_description?: string;
  source?: string;
  status?: InquiryStatus | string;
}

const statusOptions: InquiryStatus[] = ["New", "In Progress", "Completed"];

export default function AdminPage() {
  const [sessionLoading, setSessionLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Login form states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  // Inquiries states
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [dataError, setDataError] = useState("");
  const [filterSource, setFilterSource] = useState<
    "all" | "contact" | "hire-me"
  >("all");
  const [filterStatus, setFilterStatus] = useState<"all" | InquiryStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  const fetchInquiries = async () => {
    setLoadingInquiries(true);
    setDataError("");

    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    setLoadingInquiries(false);

    if (error) {
      setDataError(`Error (${error.code || "unknown"}): ${error.message}`);
      return;
    }

    setInquiries(data || []);
  };

  useEffect(() => {
    let mounted = true;

    const initSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;

      const currentEmail = data.session?.user?.email ?? null;
      setUserEmail(currentEmail);
      setSessionLoading(false);

      if (currentEmail) {
        fetchInquiries();
      }
    };

    initSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentEmail = session?.user?.email ?? null;
      setUserEmail(currentEmail);
      setSessionLoading(false);

      if (currentEmail) {
        fetchInquiries();
      } else {
        setInquiries([]);
        setSelectedInquiry(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setAuthError("Please enter both email and password.");
      return;
    }

    setSigningIn(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });

    setSigningIn(false);

    if (error) {
      setAuthError(error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleStatusChange = async (id: string, nextStatus: InquiryStatus) => {
    setDataError("");
    setUpdatingStatusId(id);

    const { error } = await supabase
      .from("inquiries")
      .update({ status: nextStatus })
      .eq("id", id);

    setUpdatingStatusId(null);

    if (error) {
      setDataError(`Error (${error.code || "unknown"}): ${error.message}`);
      return;
    }

    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );

    if (selectedInquiry?.id === id) {
      setSelectedInquiry((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  const handleDelete = async (id: string) => {
    setDataError("");
    setDeletingId(id);

    const { error } = await supabase.from("inquiries").delete().eq("id", id);

    setDeletingId(null);

    if (error) {
      setDataError(`Error (${error.code || "unknown"}): ${error.message}`);
      return;
    }

    setInquiries((prev) => prev.filter((item) => item.id !== id));
    if (selectedInquiry?.id === id) {
      setSelectedInquiry(null);
    }
  };

  const filteredInquiries = inquiries.filter((item) => {
    const matchesSource =
      filterSource === "all" ||
      (item.source || "").toLowerCase() === filterSource;

    const currentStatus = (item.status || "New") as InquiryStatus;
    const matchesStatus =
      filterStatus === "all" || currentStatus === filterStatus;

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (item.full_name || "").toLowerCase().includes(q) ||
      (item.name || "").toLowerCase().includes(q) ||
      (item.email || "").toLowerCase().includes(q) ||
      (item.subject || "").toLowerCase().includes(q) ||
      (item.requested_service || "").toLowerCase().includes(q) ||
      (item.message || "").toLowerCase().includes(q) ||
      (item.project_description || "").toLowerCase().includes(q);

    return matchesSource && matchesStatus && matchesSearch;
  });

  const getStatusBadgeStyle = (status?: string) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700";
      case "In Progress":
        return "bg-amber-50 text-amber-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {sessionLoading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Checking session...
          </div>
        ) : !userEmail ? (
          /* Admin Login Screen */
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
              RAKIB Admin
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Admin Sign In
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Sign in with your Supabase administrator account to view contact
              messages and project inquiries.
            </p>

            {authError && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 uppercase">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 uppercase">
                  Password
                </label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={signingIn}
                className="w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                {signingIn ? "Signing In..." : "Sign In"}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                  RAKIB • Ideas. Creativity. Technology.
                </p>
                <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Inquiries Dashboard
                </h1>
                <p className="mt-1 text-xs text-slate-600">
                  Signed in as <strong>{userEmail}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={fetchInquiries}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Sign Out
                </button>
              </div>
            </div>

            {/* Source & Status Filters + Search */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilterSource("all")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    filterSource === "all"
                      ? "bg-blue-700 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  All ({inquiries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterSource("contact")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    filterSource === "contact"
                      ? "bg-blue-700 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Contact
                </button>
                <button
                  type="button"
                  onClick={() => setFilterSource("hire-me")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    filterSource === "hire-me"
                      ? "bg-blue-700 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  Hire Me
                </button>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <select
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(e.target.value as "all" | InquiryStatus)
                  }
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  {statusOptions.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, subject..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none sm:w-56"
                />
              </div>
            </div>

            {dataError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {dataError}
              </div>
            )}

            {loadingInquiries ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
                Loading inquiries...
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
                No inquiries match your current filter or search.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* List */}
                <div className="space-y-3 lg:col-span-7">
                  {filteredInquiries.map((item) => {
                    const displayName = item.full_name || item.name || "Unknown";
                    const isSelected = selectedInquiry?.id === item.id;
                    const currentStatus = item.status || "New";

                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedInquiry(item)}
                        className={`cursor-pointer rounded-xl border p-4 transition ${
                          isSelected
                            ? "border-blue-600 bg-blue-50/40"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {displayName}
                            </p>
                            <p className="text-xs text-slate-600">
                              {item.email || "No email"}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span
                              className={`rounded-md px-2 py-1 text-[11px] font-semibold ${getStatusBadgeStyle(
                                currentStatus
                              )}`}
                            >
                              {currentStatus}
                            </span>
                            <span className="rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                              {item.source || "inquiry"}
                            </span>
                          </div>
                        </div>

                        <p className="mt-2 text-xs font-semibold text-slate-800">
                          {item.subject || item.requested_service || "No subject"}
                        </p>

                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                          {item.message || item.project_description || ""}
                        </p>

                        {item.created_at && (
                          <p className="mt-2 text-[11px] text-slate-400">
                            {new Date(item.created_at).toLocaleString()}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Details Panel */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
                  {selectedInquiry ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                          {selectedInquiry.source || "inquiry"}
                        </span>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            disabled={deletingId === selectedInquiry.id}
                            onClick={() => handleDelete(selectedInquiry.id)}
                            className="rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                          >
                            {deletingId === selectedInquiry.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedInquiry(null)}
                            className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                          >
                            Close
                          </button>
                        </div>
                      </div>

                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {selectedInquiry.full_name ||
                            selectedInquiry.name ||
                            "Unknown"}
                        </h2>
                        <p className="text-xs text-slate-600">
                          {selectedInquiry.email || "No email"}
                        </p>
                      </div>

                      <div className="rounded-lg bg-slate-50 p-3">
                        <label className="block text-[11px] font-semibold text-slate-500 uppercase">
                          Status
                        </label>
                        <select
                          disabled={updatingStatusId === selectedInquiry.id}
                          value={selectedInquiry.status || "New"}
                          onChange={(e) =>
                            handleStatusChange(
                              selectedInquiry.id,
                              e.target.value as InquiryStatus
                            )
                          }
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-blue-600 focus:outline-none disabled:opacity-60"
                        >
                          {statusOptions.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-[11px] font-semibold text-slate-500 uppercase">
                          Subject / Service
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-900">
                          {selectedInquiry.subject ||
                            selectedInquiry.requested_service ||
                            "-"}
                        </p>
                      </div>

                      <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-[11px] font-semibold text-slate-500 uppercase">
                          Details / Message
                        </p>
                        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-800">
                          {selectedInquiry.message ||
                            selectedInquiry.project_description ||
                            ""}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Select an inquiry from the list to view full details.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}