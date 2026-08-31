"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import {
  getRecommendation,
  type Recommendation,
} from "../../lib/recommendation";

export default function ResultPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    recommendation: Recommendation;
    scores: Record<Recommendation, number>;
    reasons: string[];
  } | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    preferredContact: "email",
  });

  useEffect(() => {
    const savedAnswers = localStorage.getItem("seniorLivingAssessment");

    if (savedAnswers) {
      const parsedAnswers = JSON.parse(savedAnswers);
      setAnswers(parsedAnswers);
      setResult(getRecommendation(parsedAnswers));
    }
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateIntent = (timeline?: string) => {
    if (!timeline) return "MEDIUM";
    if (
      timeline.includes("decision soon") ||
      timeline.includes("few weeks")
    ) {
      return "HIGH";
    }
    if (timeline.includes("3–6 months")) {
      return "MEDIUM";
    }
    return "LOW";
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const intent = calculateIntent(answers["7"]);

      // Insert data langsung ke tabel leads di Supabase
      const { error } = await supabase.from("leads").insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          location: formData.location,
          preferred_contact: formData.preferredContact,
          recommendation: result?.recommendation || "Assisted Living",
          intent_level: intent,
          assessment_answers: answers,
          reasons: result?.reasons || [],
          ai_summary: null,
        },
      ]);

      if (error) {
        console.error("Supabase insert error:", error);
        setErrorMessage("Failed to submit. Please try again.");
        return;
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      setErrorMessage("Something went wrong. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#24312D]">
      <div className="mx-auto max-w-5xl px-6 py-8 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#24312D]/10 pb-6">
          <Link
            href="/"
            className="text-sm font-medium transition hover:opacity-60"
          >
            Senior Living Advisor
          </Link>

          <span className="text-sm text-[#24312D]/45">
            Your results
          </span>
        </div>

        {/* Intro */}
        <section className="py-20 text-center lg:py-28">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#24312D]/40">
            Your starting point
          </p>

          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-6xl">
            {result
              ? `${result.recommendation} may be worth exploring.`
              : "Reviewing your answers..."}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#24312D]/60">
            {result
              ? `Based on what you shared${
                  answers["0"]
                    ? answers["0"] === "Myself"
                      ? " for yourself"
                      : ` for ${answers["0"].toLowerCase().replace(/^my\s+/, "your ")}`
                    : ""
                }, ${result.recommendation.toLowerCase()} may be a useful starting point for your search.`
              : "We’re reviewing your answers to help you find a useful starting point."}
          </p>
        </section>

        {/* Main result */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-[#24312D] p-8 text-white lg:col-span-2 lg:p-10">
            <p className="text-sm uppercase tracking-[0.16em] text-white/40">
              Recommended starting point
            </p>

            <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em]">
              {result?.recommendation ?? "Reviewing..."}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-white/65">
              {result?.recommendation === "Memory Care" &&
                "Memory care communities provide structured support, specialized environments, and trained staff for individuals experiencing cognitive changes."}
              {result?.recommendation === "Assisted Living" &&
                "Assisted living communities provide support with everyday activities while allowing residents to maintain a meaningful level of independence."}
              {result?.recommendation === "Independent Living" &&
                "Independent living is ideal for seniors who are largely self-sufficient and looking for convenience, social engagement, and a maintenance-free lifestyle."}
              {result?.recommendation === "In-Home Care" &&
                "In-home care provides personalized professional support and assistance directly in the comfort of home."}
              {!result && "Reviewing your assessment responses..."}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-[#24312D] transition hover:bg-white/90"
              >
                Connect with an Advisor →
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-[#24312D]/10 bg-white p-8">
            <p className="text-sm text-[#24312D]/40">
              Assessment status
            </p>

            <div className="mt-8">
              <div className="text-4xl font-medium tracking-[-0.04em]">
                Good fit
              </div>

              <p className="mt-3 text-sm leading-6 text-[#24312D]/55">
                Your answers suggest this is a useful option to explore
                further.
              </p>
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="mt-6 rounded-3xl border border-[#24312D]/10 bg-white p-8 lg:p-10">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#24312D]/40">
            Why this may be worth exploring
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {result?.reasons.length ? (
              result.reasons.slice(0, 3).map((reason, index) => (
                <div
                  key={reason}
                  className="rounded-2xl bg-[#F2F4F0] p-6"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCE5DF] text-sm">
                    0{index + 1}
                  </div>

                  <p className="mt-6 text-sm leading-6 text-[#24312D]/55">
                    {reason}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-[#F2F4F0] p-6 md:col-span-3">
                <p className="text-sm leading-6 text-[#24312D]/55">
                  Your answers give us a starting point for exploring your senior
                  living options.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Questions */}
        <section className="mt-6 rounded-3xl bg-[#E8E3D9] p-8 lg:p-12">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#24312D]/40">
            Before you visit
          </p>

          <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-[-0.03em]">
            Questions worth asking {result?.recommendation ? `${result.recommendation.toLowerCase()} providers` : "communities"}
          </h2>

          <div className="mt-8 space-y-3">
            {(result?.recommendation === "Memory Care"
              ? [
                  "What specialized training does the staff receive for cognitive and dementia care?",
                  "How is the community secured to prevent wandering while keeping residents comfortable?",
                  "What daily routines and cognitive therapies are built into the schedule?",
                  "How does the team handle behavioral changes or increased care needs?",
                  "What is the staff-to-resident ratio during the day and overnight?",
                ]
              : [
                  "How is the initial care assessment conducted to determine monthly support fees?",
                  "How are medications managed and administered throughout the day?",
                  "What happens if my loved one's physical assistance needs increase over time?",
                  "What daily social activities and transportation options are provided?",
                  "What additional or tiered care fees should we expect beyond base rent?",
                ]
            ).map((question, index) => (
              <div
                key={question}
                className="flex gap-4 rounded-2xl bg-white/70 p-5"
              >
                <span className="text-sm text-[#24312D]/35">
                  0{index + 1}
                </span>

                <span className="text-sm font-medium">
                  {question}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Advisor CTA */}
        <section className="py-24 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#24312D]/40">
            Need help with the next step?
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
            You don't have to figure this out alone.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#24312D]/55">
            A senior living advisor can help you understand local options,
            pricing, and guide you through community tours at no cost to your family.
          </p>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-8 rounded-full bg-[#24312D] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#35453F]"
          >
            Talk to an Advisor (Free) →
          </button>
        </section>

        {/* Disclaimer */}
        <footer className="border-t border-[#24312D]/10 py-8 text-center">
          <p className="mx-auto max-w-2xl text-xs leading-5 text-[#24312D]/35">
            This assessment provides general information to help families
            explore senior living options. It is not a medical diagnosis,
            clinical assessment, or professional care recommendation.
          </p>
        </footer>

      </div>

      {/* LEAD CAPTURE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
            
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setIsSubmitted(false);
              }}
              className="absolute right-6 top-6 text-[#24312D]/40 transition hover:text-[#24312D]"
            >
              ✕
            </button>

            {!isSubmitted ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#24312D]/40">
                  Free Senior Living Consultation
                </p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">
                  Connect with a Local Advisor
                </h3>
                <p className="mt-2 text-sm text-[#24312D]/60">
                  Get personalized guidance, local pricing, and availability based on your assessment results.
                </p>

                {errorMessage && (
                  <div className="mt-4 rounded-xl bg-rose-50 p-3 text-xs text-rose-700">
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleLeadSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-medium uppercase text-[#24312D]/60">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sarah Miller"
                      className="mt-1.5 w-full rounded-xl border border-[#24312D]/15 px-4 py-3 text-sm outline-none focus:border-[#24312D]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium uppercase text-[#24312D]/60">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="sarah@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#24312D]/15 px-4 py-3 text-sm outline-none focus:border-[#24312D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase text-[#24312D]/60">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(555) 000-0000"
                        className="mt-1.5 w-full rounded-xl border border-[#24312D]/15 px-4 py-3 text-sm outline-none focus:border-[#24312D]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium uppercase text-[#24312D]/60">
                        Preferred City or Zip
                      </label>
                      <input
                        required
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g. Austin, TX"
                        className="mt-1.5 w-full rounded-xl border border-[#24312D]/15 px-4 py-3 text-sm outline-none focus:border-[#24312D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase text-[#24312D]/60">
                        Preferred Contact
                      </label>
                      <select
                        name="preferredContact"
                        value={formData.preferredContact}
                        onChange={handleInputChange}
                        className="mt-1.5 w-full rounded-xl border border-[#24312D]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#24312D]"
                      >
                        <option value="email">Email</option>
                        <option value="phone">Phone Call</option>
                        <option value="text">Text Message</option>
                      </select>
                    </div>
                  </div>

                  <p className="pt-2 text-xs text-[#24312D]/40">
                    🔒 We respect your privacy. No spam or unsolicited third-party sales calls.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-[#24312D] py-3.5 text-sm font-medium text-white transition hover:bg-[#35453F] disabled:opacity-50"
                  >
                    {isSubmitting ? "Connecting..." : "Request Free Consultation →"}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAEFE9] text-xl text-[#24312D]">
                  ✓
                </div>
                <h3 className="mt-4 text-2xl font-medium">
                  Care Profile Received
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#24312D]/60">
                  Thank you, <strong>{formData.name}</strong>. An advisor specializing in {formData.location || "your area"} will review your care assessment and reach out via {formData.preferredContact}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setIsSubmitted(false);
                  }}
                  className="mt-6 rounded-full bg-[#24312D] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#35453F]"
                >
                  Close
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </main>
  );
}