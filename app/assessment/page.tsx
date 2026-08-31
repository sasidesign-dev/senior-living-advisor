"use client";

import { useState } from "react";

const questions = [
  {
    question: "Who are you looking for senior living for?",
    description:
      "There are no right or wrong answers. We’ll use what you share to help you understand where to start.",
    options: [
      "My mother",
      "My father",
      "My spouse or partner",
      "Myself",
      "Someone else",
    ],
  },
  {
    question: "What is their current living situation?",
    description:
      "Tell us a little about where they are living today.",
    options: [
      "Living independently",
      "Living with family",
      "Living with a caregiver",
      "Already in a senior living community",
      "Hospital or rehabilitation",
    ],
  },
  {
    question: "How much help do they need with everyday activities?",
    description:
      "Think about things like getting dressed, bathing, preparing meals, or taking medications.",
    options: [
      "Mostly independent",
      "Occasional help",
      "Regular help throughout the day",
      "A lot of hands-on help",
      "Not sure",
    ],
  },
  {
    question: "Are there any concerns about memory or cognition?",
    description:
      "This helps us understand whether memory support may be something worth exploring.",
    options: [
      "No significant concerns",
      "Some memory concerns",
      "A diagnosed memory condition",
      "Significant cognitive challenges",
      "Not sure",
    ],
  },
  {
    question: "How would you describe their ongoing medical needs?",
    description:
      "Consider regular medications, medical appointments, or ongoing health conditions.",
    options: [
      "Minimal ongoing medical needs",
      "Some ongoing medical needs",
      "Several ongoing health needs",
      "Significant medical support is needed",
      "Not sure",
    ],
  },
  {
    question: "What matters most to your family right now?",
    description:
      "Choose the priority that feels most important when thinking about the next step.",
    options: [
      "Maintaining independence",
      "Safety and peace of mind",
      "Social connection and activities",
      "More consistent care and support",
      "A combination of these",
    ],
  },
  {
    question: "What matters most when it comes to location?",
    description:
      "Location can have a big impact on both the resident and the family.",
    options: [
      "Stay close to family",
      "Stay in their current area",
      "Move closer to family",
      "Open to different locations",
      "Not sure yet",
    ],
  },
  {
    question: "When are you thinking about making a change?",
    description:
      "This helps us understand where you are in the process.",
    options: [
      "Just researching",
      "Within the next 6–12 months",
      "Within the next 3–6 months",
      "Within the next few weeks",
      "We need to make a decision soon",
    ],
  },
];

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = questions[currentStep];
  const selected = answers[currentStep];
  const isLastQuestion = currentStep === questions.length - 1;

  const handleSelect = (option: string) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentStep]: option,
    }));
  };

  const handleContinue = () => {
    if (!selected) return;

    if (!isLastQuestion) {
      setCurrentStep((previousStep) => previousStep + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleBack = () => {
    if (showSummary) {
      setShowSummary(false);
      return;
    }
    if (currentStep > 0) {
      setCurrentStep((previousStep) => previousStep - 1);
    }
  };

  const handleConfirmAndProceed = () => {
    localStorage.setItem(
      "seniorLivingAssessment",
      JSON.stringify(answers)
    );
    window.location.href = "/assessment/result";
  };

  const progress = showSummary
    ? 100
    : ((currentStep + 1) / questions.length) * 100;

  // Render narrative summary
  const renderSummaryText = () => {
    const subject = answers[0]
      ? answers[0] === "Myself"
        ? "You are"
        : `${answers[0].replace(/^My\s+/, "Your ")} is`
      : "Your loved one is";

    const living = answers[1]
      ? `currently ${answers[1].toLowerCase()}`
      : "in their current situation";

    const help = answers[2]
      ? `needs ${answers[2].toLowerCase()} with everyday activities`
      : "has daily care considerations";

    const memory = answers[3] && answers[3] !== "No significant concerns"
      ? `with ${answers[3].toLowerCase()}`
      : "";

    const priority = answers[5]
      ? `Your main priority is ${answers[5].toLowerCase()}`
      : "";

    const timeline = answers[7]
      ? `looking to make a transition ${answers[7].toLowerCase()}`
      : "";

    return (
      <p className="mt-6 text-lg leading-relaxed text-[#24312D]/75">
        {subject} {living}, {help}
        {memory ? `, alongside ${memory}` : ""}. {priority}, and you are {timeline}.
      </p>
    );
  };

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#24312D]">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <a
            href="/"
            className="text-sm font-medium transition hover:opacity-60"
          >
            ← Senior Living Advisor
          </a>

          <span className="text-sm text-[#24312D]/45">
            {showSummary
              ? "Review & Confirm"
              : `Step ${currentStep + 1} of ${questions.length}`}
          </span>
        </div>

        {/* Progress */}
        <div className="mt-6 h-1 overflow-hidden rounded-full bg-[#24312D]/10">
          <div
            className="h-full rounded-full bg-[#24312D] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Confirmation Screen */}
        {showSummary ? (
          <div className="flex flex-1 flex-col justify-center py-16">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#24312D]/40">
              Review before results
            </p>

            <h1 className="mt-4 max-w-2xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
              Here’s what we heard from you.
            </h1>

            <div className="mt-8 rounded-3xl border border-[#24312D]/10 bg-white p-8">
              <span className="inline-block rounded-full bg-[#EAEFE9] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#24312D]/70">
                Care Context Summary
              </span>
              {renderSummaryText()}
            </div>

            <p className="mt-6 text-center text-sm text-[#24312D]/55">
              Did we get that right?
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  setCurrentStep(0);
                }}
                className="rounded-full border border-[#24312D]/20 bg-transparent px-6 py-3.5 text-sm font-medium text-[#24312D] transition hover:bg-[#24312D]/5"
              >
                I’d like to change something
              </button>

              <button
                type="button"
                onClick={handleConfirmAndProceed}
                className="rounded-full bg-[#24312D] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[#35453F]"
              >
                Yes, that’s right →
              </button>
            </div>
          </div>
        ) : (
          /* Question Screen */
          <div className="flex flex-1 flex-col justify-center py-16">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#24312D]/40">
              Let’s get started
            </p>

            <h1 className="mt-4 max-w-2xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
              {currentQuestion.question}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#24312D]/55">
              {currentQuestion.description}
            </p>

            {/* Options */}
            <div className="mt-10 grid gap-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selected === option;

                return (
                  <button
                    type="button"
                    onClick={() => handleSelect(option)}
                    className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition ${
                      isSelected
                        ? "border-[#24312D] bg-[#24312D] text-white"
                        : "border-[#24312D]/10 bg-white hover:border-[#24312D]/30"
                    }`}
                  >
                    <span className="font-medium">{option}</span>

                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border text-sm ${
                        isSelected
                          ? "border-white/30 bg-white/10"
                          : "border-[#24312D]/10"
                      }`}
                    >
                      {isSelected ? "✓" : ""}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="rounded-full px-5 py-3.5 text-sm font-medium text-[#24312D]/50 transition hover:text-[#24312D] disabled:invisible"
              >
                ← Back
              </button>

              <button
                type="button"
                onClick={handleContinue}
                disabled={!selected}
                className="rounded-full bg-[#24312D] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#35453F] disabled:cursor-not-allowed disabled:opacity-30"
              >
                {isLastQuestion ? "Review Summary →" : "Continue →"}
              </button>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <p className="pb-6 text-center text-xs leading-5 text-[#24312D]/35">
          This assessment provides general information and is not a medical
          diagnosis or professional care recommendation.
        </p>

      </div>
    </main>
  );
}