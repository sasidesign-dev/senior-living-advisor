"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";

interface LeadRow {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  location: string;
  preferred_contact: string;
  recommendation: string;
  intent_level: string;
  assessment_answers: Record<string, string>;
  reasons: string[];
  ai_summary: string | null;
  status: string;
  advisor_notes: string | null;
}

const STATUS_OPTIONS = [
  { label: "New Lead", value: "New", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { label: "Contacted", value: "Contacted", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { label: "Tour Scheduled", value: "Tour Scheduled", color: "bg-purple-50 text-purple-700 border-purple-200" },
  { label: "Closed / Placed", value: "Closed", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
];

export default function DashboardPage() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [selectedLead, setSelectedLead] = useState<LeadRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [notesInput, setNotesInput] = useState("");
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const fetchLeads = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching leads:", error);
    } else if (data) {
      setLeads(data);
      if (data.length > 0) {
        setSelectedLead((prev) => {
          if (!prev) return data[0];
          const updated = data.find((d) => d.id === prev.id);
          return updated || data[0];
        });
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    if (selectedLead) {
      setNotesInput(selectedLead.advisor_notes || "");
    }
  }, [selectedLead]);

  // Update status in Supabase
  const handleStatusChange = async (newStatus: string) => {
    if (!selectedLead) return;
    setIsUpdatingStatus(true);

    const { error } = await supabase
      .from("leads")
      .update({ status: newStatus })
      .eq("id", selectedLead.id);

    if (!error) {
      setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
      setLeads((prev) =>
        prev.map((item) =>
          item.id === selectedLead.id ? { ...item, status: newStatus } : item
        )
      );
    } else {
      console.error("Failed to update status:", error);
    }
    setIsUpdatingStatus(false);
  };

  // Save advisor notes to Supabase
  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setIsSavingNotes(true);

    const { error } = await supabase
      .from("leads")
      .update({ advisor_notes: notesInput })
      .eq("id", selectedLead.id);

    if (!error) {
      setSelectedLead((prev) => (prev ? { ...prev, advisor_notes: notesInput } : null));
      setLeads((prev) =>
        prev.map((item) =>
          item.id === selectedLead.id ? { ...item, advisor_notes: notesInput } : item
        )
      );
    } else {
      console.error("Failed to save notes:", error);
    }
    setIsSavingNotes(false);
  };

  // Filter leads based on status tab
  const filteredLeads = leads.filter((item) => {
    if (statusFilter === "ALL") return true;
    return (item.status || "New") === statusFilter;
  });

  return (
    <main className="min-h-screen bg-[#F4F4F0] text-[#24312D]">
      {/* Top Header */}
      <header className="border-b border-[#24312D]/10 bg-white px-8 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-emerald-600 animate-pulse" />
            <h1 className="text-base font-semibold tracking-tight">
              Advisor Portal
            </h1>
            <span className="rounded-md bg-[#24312D]/5 px-2 py-0.5 text-xs text-[#24312D]/60">
              Live Pipeline
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={fetchLeads}
              className="text-xs font-medium text-[#24312D]/60 hover:text-[#24312D]"
            >
              ↻ Refresh Leads
            </button>
            <Link
              href="/assessment"
              className="text-xs font-medium text-[#24312D]/60 hover:text-[#24312D]"
            >
              + New Assessment Test
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6">
          <div>
            <h2 className="text-2xl font-medium tracking-tight">
              Lead Pipeline
            </h2>
            <p className="text-sm text-[#24312D]/55">
              Review prospect assessments, manage pipeline stage, and log consultation notes.
            </p>
          </div>

          {/* Filter Status Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 border border-[#24312D]/10 shadow-sm text-xs">
            {["ALL", "New", "Contacted", "Tour Scheduled", "Closed"].map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`rounded-xl px-3 py-1.5 font-medium transition ${
                  statusFilter === tab
                    ? "bg-[#24312D] text-white"
                    : "text-[#24312D]/60 hover:text-[#24312D]"
                }`}
              >
                {tab === "ALL" ? "All Leads" : tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-[#24312D]/40">
            Loading pipeline data...
          </div>
        ) : leads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#24312D]/20 bg-white/50 p-12 text-center">
            <p className="text-sm text-[#24312D]/50">
              No qualified leads found in the database.
            </p>
            <Link
              href="/assessment"
              className="mt-4 inline-block rounded-full bg-[#24312D] px-5 py-2 text-xs font-medium text-white"
            >
              Complete Assessment & Submit Lead
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            
            {/* Leads List (Left Column) */}
            <div className="space-y-3 lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#24312D]/40">
                Submissions ({filteredLeads.length})
              </p>
              
              <div className="space-y-2">
                {filteredLeads.length === 0 ? (
                  <div className="rounded-2xl border border-[#24312D]/10 bg-white/40 p-6 text-center text-xs text-[#24312D]/40">
                    No leads matching "{statusFilter}" status.
                  </div>
                ) : (
                  filteredLeads.map((item) => {
                    const isSelected = selectedLead?.id === item.id;
                    const statusObj =
                      STATUS_OPTIONS.find((s) => s.value === item.status) ||
                      STATUS_OPTIONS[0];

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedLead(item)}
                        className={`w-full rounded-2xl border p-4 text-left transition ${
                          isSelected
                            ? "border-[#24312D] bg-white shadow-sm ring-1 ring-[#24312D]"
                            : "border-[#24312D]/10 bg-white/60 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-medium">{item.name}</p>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                              item.intent_level === "HIGH"
                                ? "bg-rose-100 text-rose-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {item.intent_level}
                          </span>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-xs">
                          <span className="text-[#24312D]/60">
                            {item.recommendation} • {item.location}
                          </span>
                          <span
                            className={`rounded-md border px-2 py-0.5 text-[10px] font-medium ${statusObj.color}`}
                          >
                            {statusObj.label}
                          </span>
                        </div>

                        <p className="mt-2 text-[11px] text-[#24312D]/40">
                          {new Date(item.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Selected Lead Details (Right Column) */}
            {selectedLead && (
              <div className="grid gap-6 lg:col-span-8 lg:grid-cols-3">
                {/* Lead Profile Main */}
                <div className="space-y-6 lg:col-span-2">
                  <div className="rounded-3xl border border-[#24312D]/10 bg-white p-8 shadow-sm">
                    
                    {/* Header Details */}
                    <div className="flex flex-col gap-4 border-b border-[#24312D]/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-medium tracking-tight">
                            {selectedLead.name}
                          </h3>
                          <span
                            className={`rounded-full px-3 py-0.5 text-xs font-semibold uppercase tracking-wider ${
                              selectedLead.intent_level === "HIGH"
                                ? "bg-rose-100 text-rose-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {selectedLead.intent_level} INTENT
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#24312D]/60">
                          Seeking care for:{" "}
                          <strong>
                            {selectedLead.assessment_answers["0"] || "Loved one"}
                          </strong>{" "}
                          • {selectedLead.location}
                        </p>
                      </div>

                      <div className="text-left sm:text-right text-xs text-[#24312D]/40">
                        {new Date(selectedLead.created_at).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}
                      </div>
                    </div>

                    {/* Care & Assessment Attributes */}
                    <div className="grid grid-cols-3 gap-4 py-6">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#24312D]/40">
                          Care Level
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {selectedLead.recommendation}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#24312D]/40">
                          Timeline
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {selectedLead.assessment_answers["7"] || "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#24312D]/40">
                          Living Today
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {selectedLead.assessment_answers["1"] || "N/A"}
                        </p>
                      </div>
                    </div>

                    {/* AI / Intake Narrative */}
                    <div className="rounded-2xl bg-[#F8F7F3] p-6">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#24312D]/60">
                        Intake Summary
                      </span>
                      <p className="mt-2 text-sm leading-6 text-[#24312D]/80">
                        Family is seeking{" "}
                        <strong>{selectedLead.recommendation}</strong> for{" "}
                        {selectedLead.assessment_answers["0"]?.toLowerCase() ||
                          "their loved one"}{" "}
                        in <strong>{selectedLead.location}</strong>. Current
                        profile indicates{" "}
                        {selectedLead.assessment_answers["2"]?.toLowerCase() ||
                          "care requirements"}{" "}
                        and{" "}
                        {selectedLead.assessment_answers["3"]?.toLowerCase() ||
                          "memory considerations"}
                        . Primary family priority is{" "}
                        {selectedLead.assessment_answers["5"]?.toLowerCase() ||
                          "safety and peace of mind"}
                        .
                      </p>
                    </div>

                    {/* Identified Needs */}
                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#24312D]/40">
                        Identified Needs
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedLead.reasons?.map((reason) => (
                          <span
                            key={reason}
                            className="rounded-lg bg-[#EAEFE9] px-3 py-1.5 text-xs text-[#24312D]"
                          >
                            • {reason}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Advisor Follow-up Notes Section */}
                    <div className="mt-8 border-t border-[#24312D]/10 pt-6">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold uppercase tracking-wider text-[#24312D]/60">
                          Advisor Consultation Notes
                        </label>
                        <button
                          type="button"
                          onClick={handleSaveNotes}
                          disabled={isSavingNotes}
                          className="rounded-full bg-[#24312D] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#35453F] disabled:opacity-50"
                        >
                          {isSavingNotes ? "Saving..." : "Save Note"}
                        </button>
                      </div>

                      <textarea
                        rows={3}
                        value={notesInput}
                        onChange={(e) => setNotesInput(e.target.value)}
                        placeholder="Log phone call notes, budget range, tour dates, or family preferences..."
                        className="mt-3 w-full rounded-2xl border border-[#24312D]/15 bg-[#FAF9F5] p-4 text-sm outline-none focus:border-[#24312D] focus:bg-white"
                      />
                    </div>

                  </div>
                </div>

                {/* Sidebar Actions & Contact Info */}
                <div className="space-y-6">
                  
                  {/* Pipeline Status Selector */}
                  <div className="rounded-3xl border border-[#24312D]/10 bg-white p-6 shadow-sm">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#24312D]/40">
                      Pipeline Stage
                    </h4>

                    <div className="mt-4 space-y-2">
                      {STATUS_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          disabled={isUpdatingStatus}
                          onClick={() => handleStatusChange(opt.value)}
                          className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-xs font-medium transition ${
                            (selectedLead.status || "New") === opt.value
                              ? "border-[#24312D] bg-[#24312D] text-white"
                              : "border-[#24312D]/10 bg-white text-[#24312D]/70 hover:bg-[#F8F7F3]"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {(selectedLead.status || "New") === opt.value && <span>✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Information Card */}
                  <div className="rounded-3xl border border-[#24312D]/10 bg-white p-6 shadow-sm">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#24312D]/40">
                      Contact Information
                    </h4>

                    <div className="mt-4 space-y-3 text-sm">
                      <div>
                        <span className="text-xs text-[#24312D]/50">Email</span>
                        <p className="font-medium">{selectedLead.email}</p>
                      </div>

                      <div>
                        <span className="text-xs text-[#24312D]/50">Phone</span>
                        <p className="font-medium">
                          {selectedLead.phone || "Not provided"}
                        </p>
                      </div>

                      <div>
                        <span className="text-xs text-[#24312D]/50">
                          Preferred Contact
                        </span>
                        <p className="font-medium capitalize">
                          {selectedLead.preferred_contact}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#24312D]/10 pt-4">
                      <a
                        href={`mailto:${selectedLead.email}?subject=Senior Living Guidance for ${selectedLead.assessment_answers["0"] || "Your Family"}`}
                        className="block w-full rounded-full bg-[#24312D] py-2.5 text-center text-xs font-medium text-white transition hover:bg-[#35453F]"
                      >
                        Email Prospect →
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}