import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Calculator,
  CalendarCheck,
  ChevronDown,
  CloudSun,
  Globe,
  Landmark,
  Mail,
  MapPinned,
  MessageSquareText,
  MonitorSmartphone,
  Server,
  Sheet,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Fragment, useState } from "react";

import { PatternBackdrop } from "@/components/site/PatternBackdrop";
import { Reveal } from "@/components/site/Reveal";
import { useAskAtlas } from "@/hooks/use-chat";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: "The tools behind Atlas | QAU Atlas Campus AI" },
      {
        name: "description",
        content:
          "See the nine tools Atlas uses to answer questions about Quaid-i-Azam University, from its knowledge base to maps and weather.",
      },
      { property: "og:title", content: "The tools behind Atlas | QAU Atlas Campus AI" },
      {
        property: "og:description",
        content:
          "See the nine tools Atlas uses to answer questions about Quaid-i-Azam University, from its knowledge base to maps and weather.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ToolsPage,
});

type Tool = {
  icon: LucideIcon;
  name: string;
  tech: string;
  description: string;
  usedFor: string;
  example: string;
};

const tools: Tool[] = [
  {
    icon: BookOpen,
    name: "Knowledge Base",
    tech: "Vector Store / RAG",
    description:
      "Answers from QAU's own documents: history, departments, fee structure, hostels, recognitions.",
    usedFor: "Questions about the university itself, such as hostels, fees or departments.",
    example: "What are the hostel services?",
  },
  {
    icon: Globe,
    name: "Web Search",
    tech: "Tavily",
    description:
      "Finds fresh information on the internet when the knowledge base has no answer.",
    usedFor: "Recent news, dates and announcements that change over time.",
    example: "What are the latest admission announcements at QAU?",
  },
  {
    icon: Landmark,
    name: "Wikipedia",
    tech: "Reference",
    description: "Quick background facts and general references.",
    usedFor: "General background on the university, the city or a subject.",
    example: "Give me a short background on Quaid-i-Azam University.",
  },
  {
    icon: Calculator,
    name: "Calculator",
    tech: "Exact maths",
    description: "Does fee, credit-hour and cost calculations exactly.",
    usedFor: "Adding up semester costs or working out totals without mistakes.",
    example: "If a course is 18 credit hours at 5,000 rupees per credit hour, what is the total?",
  },
  {
    icon: MapPinned,
    name: "Google Maps Routes",
    tech: "Directions",
    description: "Gives travel routes and distance to the QAU campus.",
    usedFor: "Planning the trip to campus from an airport, station or another city.",
    example: "How do I get from Islamabad airport to QAU?",
  },
  {
    icon: CloudSun,
    name: "Weather",
    tech: "OpenWeatherMap",
    description:
      "Gives the current weather for Islamabad or any city, handy when planning a visit.",
    usedFor: "Checking conditions before a campus visit.",
    example: "What's the weather in Islamabad today?",
  },
  {
    icon: Sheet,
    name: "Google Sheets",
    tech: "Applicant register",
    description:
      "Saves applicant details (name, email, department, semester, campus) once the visitor shares them.",
    usedFor: "Registering your interest so the university team can follow up.",
    example: "I'd like to register my interest in applying to QAU.",
  },
  {
    icon: Mail,
    name: "Gmail",
    tech: "Follow-up email",
    description: "Can send a follow-up email, only after the visitor confirms.",
    usedFor: "Getting a summary of the conversation in your inbox.",
    example: "Can you email me a summary of the admission steps?",
  },
  {
    icon: CalendarCheck,
    name: "Google Calendar",
    tech: "Visits and calls",
    description: "Can book a campus visit or call, only after the visitor confirms.",
    usedFor: "Setting up a time to visit the campus or speak to someone.",
    example: "Can I book a campus visit?",
  },
];

const flow = [
  {
    icon: User,
    label: "Visitor",
    detail: "A prospective student types a question in plain words.",
  },
  {
    icon: MonitorSmartphone,
    label: "Web app",
    detail: "This site sends the question, with a session so Atlas remembers the conversation.",
  },
  {
    icon: Bot,
    label: "n8n AI Agent",
    detail: "The agent, powered by Google Gemini, reads the question and decides what it needs.",
  },
  {
    icon: Server,
    label: "MCP server",
    detail: "The Model Context Protocol server offers the agent its tools in one standard way.",
  },
  {
    icon: Wrench,
    label: "Tools",
    detail: "The chosen tool does the work: search the documents, the web, maps, weather and more.",
  },
  {
    icon: MessageSquareText,
    label: "Answer",
    detail: "Atlas writes a clear reply and sends it back to the chat.",
  },
];

function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const [open, setOpen] = useState(false);
  const ask = useAskAtlas();
  const panelId = `tool-panel-${index}`;

  return (
    <div
      className="glass flex h-full flex-col rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1.5"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-4 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-gold">
          <tool.icon className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium tracking-[0.14em] text-gold uppercase">
            {String(index + 1).padStart(2, "0")} · {tool.tech}
          </span>
          <span className="mt-1 block font-display text-xl font-semibold">{tool.name}</span>
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} className="mt-1 shrink-0 text-muted-foreground">
          <ChevronDown className="size-4" />
        </motion.span>
      </button>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-xl border border-gold/30 bg-gold/8 p-4 text-sm">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
                What it's used for
              </p>
              <p className="mt-1.5 leading-relaxed">{tool.usedFor}</p>
              <p className="mt-3 text-muted-foreground italic">“{tool.example}”</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-auto pt-5">
        <button
          type="button"
          onClick={() => ask(tool.example)}
          aria-label={`Try it: ${tool.name}`}
          className="btn-gold px-5 py-2.5 text-sm"
        >
          Try it
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

function FlowDiagram() {
  const [active, setActive] = useState(0);
  const current = flow[active] ?? flow[0];

  return (
    <div className="glass rounded-3xl p-6 sm:p-10">
      <div className="flex flex-col items-center gap-2 lg:flex-row lg:items-stretch lg:gap-0">
        {flow.map((node, i) => (
          <Fragment key={node.label}>
            <button
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-pressed={active === i}
              className={`flex w-full max-w-xs flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:w-auto lg:max-w-none lg:flex-1 ${
                active === i
                  ? "-translate-y-1 border-gold bg-primary text-primary-foreground shadow-[var(--shadow-gold)]"
                  : "border-border bg-card/70 hover:border-gold/60"
              }`}
            >
              <node.icon className={`size-5 ${active === i ? "text-gold" : "text-gold"}`} />
              <span className="text-sm font-semibold">{node.label}</span>
            </button>
            {i < flow.length - 1 && (
              <div
                aria-hidden="true"
                className="flex h-8 w-8 rotate-90 items-center lg:h-auto lg:w-10 lg:shrink-0 lg:rotate-0 lg:px-1"
              >
                <div className="flow-track" style={{ animationDelay: `${i * 0.2}s` }} />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {current && (
          <motion.p
            key={current.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-muted-foreground"
          >
            <span className="font-display text-lg font-semibold text-foreground">
              {current.label}.
            </span>{" "}
            {current.detail}
          </motion.p>
        )}
      </AnimatePresence>

      <p className="mt-8 border-t border-border/70 pt-6 text-center text-sm text-muted-foreground">
        Built with n8n, Google Gemini and the Model Context Protocol (MCP).
      </p>
    </div>
  );
}

function ToolsPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="hero-glow opacity-60" />
      <PatternBackdrop className="h-[36rem]" />

      <section className="relative mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-6 md:pt-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 max-w-2xl duration-700">
          <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">Under the hood</p>
          <h1 className="mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
            The tools behind Atlas
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Atlas is an AI agent that picks the right tool for each question.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, i) => (
            <Reveal key={tool.name} delay={(i % 3) * 0.07} className="h-full">
              <ToolCard tool={tool} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold sm:text-4xl">How a question travels</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Select a step to see what happens there.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8">
          <FlowDiagram />
        </Reveal>
      </section>
    </div>
  );
}
