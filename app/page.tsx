import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Tell us about your situation",
    description:
      "Answer a few simple questions about your loved one, their current situation, and what matters most to your family.",
  },
  {
    number: "02",
    title: "Understand your options",
    description:
      "Get a personalized starting point that helps you understand which types of senior living may be worth exploring.",
  },
  {
    number: "03",
    title: "Know what to ask next",
    description:
      "Walk into your next conversation with better questions and a clearer understanding of what to look for.",
  },
];

const considerations = [
  "Level of independence",
  "Safety and daily support",
  "Medication management",
  "Memory and cognitive concerns",
  "Social connection",
  "Location and family proximity",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#24312D]">
      {/* Navigation */}
      <header className="border-b border-[#24312D]/10">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link
            href="/"
            className="text-lg font-semibold tracking-[-0.02em]"
          >
            Senior Living Advisor
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#24312D]/70 md:flex">
            <a href="#how-it-works" className="transition hover:text-[#24312D]">
              How it works
            </a>

            <a
              href="#what-we-consider"
              className="transition hover:text-[#24312D]"
            >
              What we consider
            </a>

            <a href="#about" className="transition hover:text-[#24312D]">
              About
            </a>
          </nav>

          <Link
            href="/assessment"
            className="rounded-full bg-[#24312D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#35453F]"
          >
            Start Assessment
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#24312D]/10 bg-white/70 px-4 py-2 text-sm text-[#24312D]/70">
              <span className="h-2 w-2 rounded-full bg-[#81968B]" />
              A simpler place to start
            </div>

            <h1 className="max-w-xl text-5xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              A clearer way to explore senior living.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#24312D]/65 sm:text-xl">
              When you’re helping a parent or loved one plan their next
              chapter, knowing where to start can be difficult.
            </p>

            <p className="mt-4 max-w-xl text-lg leading-8 text-[#24312D]/65 sm:text-xl">
              Our Senior Living Advisor helps you understand your options
              based on your family’s situation.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/assessment"
                className="inline-flex items-center justify-center rounded-full bg-[#24312D] px-7 py-4 text-base font-medium text-white transition hover:bg-[#35453F]"
              >
                Start Your Assessment
                <span className="ml-3">→</span>
              </Link>

              <span className="text-sm text-[#24312D]/50">
                Takes about 3 minutes · No obligation
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#DCE5DF] blur-3xl" />

            <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[#E9DED0] blur-3xl" />

            <div className="relative rounded-[2rem] border border-[#24312D]/10 bg-white p-5 shadow-[0_30px_80px_rgba(36,49,45,0.08)]">
              <div className="rounded-[1.5rem] bg-[#F2F4F0] p-7">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    Your starting point
                  </span>

                  <span className="rounded-full bg-white px-3 py-1 text-xs text-[#24312D]/50">
                    Example
                  </span>
                </div>

                <div className="mt-10">
                  <p className="text-sm text-[#24312D]/50">
                    Based on what you shared
                  </p>

                  <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em]">
                    Assisted Living
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-[#24312D]/65">
                    May be worth exploring based on the need for some daily
                    support while maintaining independence.
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  {[
                    "Medication support",
                    "Safety and daily assistance",
                    "Social engagement",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DCE5DF] text-xs">
                        ✓
                      </span>

                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#24312D]/10 pt-6">
                  <p className="text-xs leading-5 text-[#24312D]/45">
                    This is an informational starting point, not a medical
                    diagnosis or care determination.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-[#24312D]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-7 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-10 lg:px-8">
          <span className="text-sm text-[#24312D]/55">
            Personalized to your situation
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-[#24312D]/30 sm:block" />

          <span className="text-sm text-[#24312D]/55">
            Simple and easy to understand
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-[#24312D]/30 sm:block" />

          <span className="text-sm text-[#24312D]/55">
            No obligation
          </span>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#24312D]/45">
            How it works
          </p>

          <h2 className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
            From uncertainty to a clearer next step.
          </h2>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-[#24312D]/10 bg-[#24312D]/10 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.number} className="bg-white p-8 lg:p-10">
              <span className="text-sm text-[#24312D]/35">
                {benefit.number}
              </span>

              <h3 className="mt-12 text-xl font-medium tracking-[-0.02em]">
                {benefit.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#24312D]/60">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What we consider */}
      <section
        id="what-we-consider"
        className="bg-[#24312D] text-white"
      >
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/45">
              A more thoughtful starting point
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">
              Senior living is personal. Your starting point should be too.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/60">
              We look at the things that actually matter when families begin
              exploring their options—not just age or a checklist of services.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {considerations.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm">
                  ✓
                </span>

                <span className="text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#E8E3D9] px-7 py-16 text-center sm:px-12 lg:px-20">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#24312D]/45">
            Start with what you know
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
            You don’t need to have all the answers yet.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#24312D]/60">
            Start with a few questions about your loved one. We’ll help you
            organize the situation and understand what may be worth exploring.
          </p>

          <Link
            href="/assessment"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#24312D] px-7 py-4 text-base font-medium text-white transition hover:bg-[#35453F]"
          >
            Start Your Assessment
            <span className="ml-3">→</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#24312D]/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-[#24312D]/45 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© 2026 Senior Living Advisor</span>

          <div className="flex gap-6">
            <a href="#" className="hover:text-[#24312D]">
              Privacy
            </a>

            <a href="#" className="hover:text-[#24312D]">
              Disclaimer
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}