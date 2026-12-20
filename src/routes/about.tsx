import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, TriangleAlert, X } from "lucide-react";

import { PatternBackdrop } from "@/components/site/PatternBackdrop";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Atlas | QAU Atlas Campus AI" },
      {
        name: "description",
        content:
          "What Atlas is, what it can and cannot do, how your details are used, and why to verify official information with QAU.",
      },
      { property: "og:title", content: "About Atlas | QAU Atlas Campus AI" },
      {
        property: "og:description",
        content:
          "What Atlas is, what it can and cannot do, how your details are used, and why to verify official information with QAU.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const can = [
  "Answer questions about departments, fees, hostels and admissions",
  "Search the web when the university documents have no answer",
  "Give directions and distance to the campus",
  "Tell you the current weather in Islamabad or another city",
  "Do fee and credit-hour calculations",
  "Note your details so the university team can follow up",
  "Send a follow-up email or book a visit, once you confirm",
];

const cannot = [
  "Make admission decisions or guarantee a place",
  "Replace official notices, deadlines or fee schedules",
  "Accept applications, documents or payments",
  "Promise that every answer is complete or up to date",
];

function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="hero-glow opacity-60" />
      <PatternBackdrop className="h-[32rem]" />

      <div className="relative mx-auto max-w-4xl px-4 pt-16 pb-24 sm:px-6 md:pt-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">About</p>
          <h1 className="mt-3 text-4xl leading-tight font-semibold sm:text-5xl">What Atlas is</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Atlas is an AI campus guide for prospective students of Quaid-i-Azam University,
            Islamabad. Ask it a question at any hour and it finds an answer from the university's
            documents, the web, maps or the weather.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <section className="glass h-full rounded-2xl p-6">
              <h2 className="text-2xl font-semibold">What it can do</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed">
                {can.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <section className="glass h-full rounded-2xl p-6">
              <h2 className="text-2xl font-semibold">What it cannot do</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed">
                {cannot.map((item) => (
                  <li key={item} className="flex gap-3">
                    <X className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        <Reveal className="mt-5">
          <section className="rounded-2xl bg-[image:var(--gradient-emerald)] p-6 text-primary-foreground sm:p-8">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 size-6 shrink-0 text-gold" />
              <div>
                <h2 className="text-2xl font-semibold">Privacy</h2>
                <p className="mt-2 leading-relaxed text-primary-foreground/85">
                  Details you share in chat are saved so the university team can follow up. Share
                  only what you are comfortable with, such as your name, email, department,
                  semester and campus.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal className="mt-5">
          <section className="rounded-2xl border border-gold/40 bg-gold/8 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <TriangleAlert className="mt-1 size-6 shrink-0 text-gold" />
              <div>
                <h2 className="text-2xl font-semibold">Verify official information</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Atlas is an AI assistant and can make mistakes. Always confirm fees, deadlines
                  and admission requirements on the{" "}
                  <a
                    href="https://qau.edu.pk"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-foreground underline decoration-gold underline-offset-4"
                  >
                    official QAU website
                  </a>{" "}
                  before you act on them.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <div className="mt-10">
          <Link to="/chat" className="btn-gold px-7 py-3.5 text-base">
            Start chatting
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
