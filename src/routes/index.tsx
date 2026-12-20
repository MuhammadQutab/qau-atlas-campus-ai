import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  CloudSun,
  Compass,
  Globe,
  MapPinned,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { PatternBackdrop } from "@/components/site/PatternBackdrop";
import { Reveal } from "@/components/site/Reveal";
import { useAskAtlas } from "@/hooks/use-chat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QAU Atlas Campus AI: your guide to Quaid-i-Azam University" },
      {
        name: "description",
        content:
          "Ask Atlas about departments, fees, hostels, admissions, weather and getting to Quaid-i-Azam University, Islamabad, anytime.",
      },
      { property: "og:title", content: "QAU Atlas Campus AI: your guide to Quaid-i-Azam University" },
      {
        property: "og:description",
        content:
          "Ask Atlas about departments, fees, hostels, admissions, weather and getting to Quaid-i-Azam University, Islamabad, anytime.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: BookOpen,
    title: "Knowledge base",
    text: "Answers drawn from QAU's own documents on departments, fees and hostels.",
  },
  {
    icon: Globe,
    title: "Live web search",
    text: "Looks up fresh information when the documents don't cover it.",
  },
  {
    icon: MapPinned,
    title: "Campus directions",
    text: "Routes and distance to the campus from wherever you are.",
  },
  {
    icon: CloudSun,
    title: "Weather",
    text: "Current conditions in Islamabad before you plan a visit.",
  },
  {
    icon: ClipboardCheck,
    title: "Smart applicant registration",
    text: "Share your details in chat and the university team can follow up.",
  },
];

const questions = [
  "What departments does QAU offer?",
  "What is the fee structure?",
  "What are the hostel services?",
  "How do I apply for admission?",
  "How do I get from Islamabad airport to QAU?",
  "What's the weather in Islamabad today?",
];

const steps = [
  {
    icon: MessageCircle,
    title: "Ask",
    text: "Type your question in plain words, the way you'd ask a person at the front desk.",
  },
  {
    icon: Sparkles,
    title: "Atlas finds the answer",
    text: "Atlas picks the right source: university documents, the web, maps or weather.",
  },
  {
    icon: Compass,
    title: "Get guidance",
    text: "You get a clear answer and the next step, and can keep the conversation going.",
  },
];

function Index() {
  const ask = useAskAtlas();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-glow" />
        <PatternBackdrop />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card/60 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase backdrop-blur">
              <span className="size-1.5 rounded-full bg-gold" />
              Campus AI concierge
            </p>
            <h1 className="mt-6 text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl">
              Your guide to <span className="text-gold-gradient italic">Quaid-i-Azam</span>{" "}
              University
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Ask about departments, fees, hostels, admissions, weather and getting here, anytime.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/chat" className="btn-gold px-7 py-3.5 text-base">
                Start chatting
                <ArrowRight className="size-4" />
              </Link>
              <Link to="/tools" className="btn-line px-7 py-3.5 text-base">
                See how it works
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="glass animate-in fade-in slide-in-from-bottom-6 hidden rounded-3xl p-6 delay-150 duration-1000 fill-mode-both lg:block"
          >
            <div className="flex items-center gap-3 border-b border-border/70 pb-4">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm font-semibold text-gold">
                A
              </span>
              <div>
                <p className="font-display text-base font-semibold">Atlas</p>
                <p className="text-xs text-muted-foreground">QAU campus guide</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm border border-border/60 bg-bubble px-4 py-2.5 text-bubble-foreground">
                Welcome to QAU! How can I help you today?
              </p>
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-primary-foreground">
                What are the hostel services?
              </p>
              <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-sm border border-border/60 bg-bubble px-4 py-3.5">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">What Atlas can do</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">One guide, five ways to help</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.07} className="h-full">
              <div className="glass h-full rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-gold">
                  <feature.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-emerald)] px-6 py-12 text-primary-foreground sm:px-12">
              <PatternBackdrop className="opacity-25" />
              <div className="relative">
                <h2 className="text-3xl font-semibold sm:text-4xl">Try asking</h2>
                <p className="mt-3 max-w-lg text-primary-foreground/75">
                  Pick a question and Atlas will open the chat and answer it.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {questions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => ask(question)}
                      className="rounded-full border border-gold/50 bg-primary-foreground/8 px-5 py-2.5 text-left text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-gold-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-8 pb-24 sm:px-6">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Three steps to an answer</h2>
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1} className="h-full">
                <div className="relative h-full rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="font-display text-5xl font-semibold text-gold/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <step.icon className="absolute top-6 right-6 size-5 text-gold" />
                  <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
