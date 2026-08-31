import {
  BellRing,
  Bot,
  Building2,
  CheckCircle2,
  CloudSun,
  DatabaseZap,
  Globe2,
  Leaf,
  LineChart,
  MessageSquareText,
  Microscope,
  RadioTower,
  Satellite,
  ShieldAlert,
  Sprout,
  SunMedium,
  Waves,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/layout/ThemeToggle";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { useTheme } from "../hooks/useTheme";
import { cn } from "../utils/cn";

const features = [
  {
    icon: CloudSun,
    title: "Real-Time Weather",
    description: "A premium interface foundation for live conditions, forecasts, and atmospheric signals.",
  },
  {
    icon: Bot,
    title: "AI Weather Assistant",
    description: "Designed for conversational weather questions, explainable summaries, and guided planning.",
  },
  {
    icon: ShieldAlert,
    title: "Early Warnings",
    description: "Prepared for high-priority warning workflows, advisory states, and severe-risk escalation.",
  },
  {
    icon: LineChart,
    title: "Climate Intelligence",
    description: "A scalable surface for trend exploration, historical context, and climate-aware decisions.",
  },
  {
    icon: Leaf,
    title: "Agriculture Advisory",
    description: "Built to support field-level advisories for crops, soil conditions, and operational timing.",
  },
  {
    icon: Globe2,
    title: "Multilingual Voice",
    description: "Structured for multilingual access and voice-first interaction across regions and devices.",
  },
];

const useCases = [
  {
    icon: Sprout,
    title: "Farmers",
    description: "Plan irrigation, spraying, harvest windows, and field work with weather-aware guidance.",
  },
  {
    icon: RadioTower,
    title: "Disaster Managers",
    description: "Coordinate early-warning communication and operational readiness around changing hazards.",
  },
  {
    icon: Microscope,
    title: "Researchers",
    description: "Explore climate and atmospheric datasets through an interface designed for interpretation.",
  },
  {
    icon: Building2,
    title: "Smart Cities",
    description: "Prepare urban mobility, energy, drainage, and public-service decisions around local conditions.",
  },
  {
    icon: SunMedium,
    title: "General Public",
    description: "Ask practical questions about weather, travel, outdoor plans, and everyday safety.",
  },
];

const integrations = [
  "Meteorological APIs",
  "Forecast models",
  "Satellite/radar data",
  "Historical datasets",
  "Warning systems",
];

const stats = ["Real-time ready", "Multilingual by design", "API-ready architecture"];

function LandingLink({
  to,
  children,
  variant = "primary",
}: {
  to: string;
  children: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link
      to={to}
      className={cn(
        "focus-ring inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-bold transition duration-200",
        variant === "primary"
          ? "bg-primary text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:brightness-105"
          : "border border-border bg-surface/80 text-foreground shadow-soft backdrop-blur hover:-translate-y-0.5 hover:bg-surface",
      )}
    >
      {children}
    </Link>
  );
}

function ProductPreview() {
  return (
    <section className="relative mx-auto w-full max-w-[31rem] rounded-2xl border border-white/18 bg-slate-950/72 p-3 shadow-[0_32px_120px_-48px_rgba(6,182,212,0.75)] backdrop-blur-xl dark:bg-slate-950/74">
      <div className="rounded-xl border border-white/12 bg-white/[0.07] p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Visual demo</p>
            <h2 className="mt-1 text-lg font-bold text-white">WeatherGPT Console</h2>
          </div>
          <Badge tone="accent" className="border-cyan-300/30 bg-cyan-300/12 text-cyan-100">
            Preview
          </Badge>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_0.9fr]">
          <div className="rounded-xl border border-white/12 bg-gradient-to-br from-cyan-400/18 to-white/[0.05] p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-300">Temperature</p>
                <p className="mt-2 text-5xl font-bold tracking-normal text-white">24 C</p>
              </div>
              <CloudSun className="h-8 w-8 text-cyan-200" />
            </div>
            <div className="mt-5 grid grid-cols-4 gap-2">
              {["Now", "12", "15", "18"].map((item, index) => (
                <div key={item} className="rounded-lg bg-white/[0.08] px-2 py-2 text-center">
                  <p className="text-[0.65rem] font-semibold text-slate-400">{item}</p>
                  <div className="mx-auto my-2 h-8 w-1.5 rounded-md bg-cyan-300/80" style={{ opacity: 1 - index * 0.14 }} />
                  <p className="text-xs font-bold text-white">{24 - index} C</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-white/12 bg-white/[0.07] p-3">
              <p className="text-xs font-semibold text-slate-400">Forecast</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-white">Cloud breaks expected later with lighter winds.</p>
            </div>
            <div className="rounded-xl border border-amber-300/30 bg-amber-300/12 p-3">
              <div className="flex gap-2">
                <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                <div>
                  <p className="text-xs font-bold text-amber-100">Weather alert</p>
                  <p className="mt-1 text-xs leading-5 text-amber-50/90">Moderate wind advisory preview.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-4">
          <div className="flex gap-3">
            <MessageSquareText className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" />
            <p className="text-sm leading-6 text-cyan-50">
              AI assistant message: Your afternoon window looks more comfortable for outdoor plans; keep an eye on wind updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingPage() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[118rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="focus-ring flex min-w-0 items-center gap-3 rounded-lg text-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-300 text-slate-950 shadow-glow">
              <CloudSun className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-black tracking-normal">WeatherGPT</span>
              <span className="hidden truncate text-xs font-semibold text-cyan-100/75 min-[380px]:block">Weather Intelligence</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 md:flex" aria-label="Landing navigation">
            <a className="transition hover:text-white" href="#features">Features</a>
            <a className="transition hover:text-white" href="#use-cases">Use Cases</a>
            <a className="transition hover:text-white" href="#trust">Architecture</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            <span className="hidden sm:inline-flex">
              <LandingLink to="/dashboard">Open WeatherGPT</LandingLink>
            </span>
          </div>
        </div>
      </header>

      <main>
        <section className="atmosphere-scene relative isolate min-h-[780px] overflow-hidden bg-slate-950 pb-20 pt-28 text-white sm:pt-32 lg:min-h-[860px]">
          <div className="atmosphere-grid" aria-hidden="true" />
          <div className="atmosphere-orbit atmosphere-orbit-one" aria-hidden="true" />
          <div className="atmosphere-orbit atmosphere-orbit-two" aria-hidden="true" />
          <div className="atmosphere-mist atmosphere-mist-one" aria-hidden="true" />
          <div className="atmosphere-mist atmosphere-mist-two" aria-hidden="true" />
          <div className="atmosphere-rain" aria-hidden="true" />

          <div className="relative z-10 mx-auto grid w-full max-w-[118rem] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,34rem)] lg:px-8">
            <div className="max-w-4xl">
              <Badge tone="accent" className="border-cyan-300/30 bg-cyan-300/12 text-cyan-100">
                AI-powered weather intelligence
              </Badge>
              <h1 className="mt-6 text-5xl font-black tracking-normal text-white sm:text-6xl lg:text-7xl">
                Weather intelligence, in conversation.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                Real-time weather insights, forecasts, early warnings and actionable advisories — powered by AI.
              </p>
              <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
                <LandingLink to="/dashboard">Explore WeatherGPT</LandingLink>
                <LandingLink to="/assistant" variant="secondary">Ask WeatherGPT</LandingLink>
              </div>
              <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat} className="rounded-xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur">
                    <CheckCircle2 className="mb-3 h-5 w-5 text-cyan-200" />
                    <p className="text-sm font-bold text-white">{stat}</p>
                  </div>
                ))}
              </div>
            </div>

            <ProductPreview />
          </div>
        </section>

        <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[118rem]">
            <div className="max-w-3xl">
              <Badge tone="accent">Premium capabilities</Badge>
              <h2 className="mt-4 text-3xl font-bold tracking-normal text-foreground sm:text-4xl">Built for weather decisions, not weather browsing.</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                WeatherGPT brings conversational intelligence, atmospheric context, and operational readiness into one polished product experience.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="group min-h-56 bg-surface/88 p-6 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-accent/25 bg-accent/12 text-accent transition group-hover:scale-105">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="border-y border-border bg-surface-raised/55 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid w-full max-w-[118rem] gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <Badge tone="safe">Use cases</Badge>
              <h2 className="mt-4 text-3xl font-bold tracking-normal text-foreground sm:text-4xl">Weather context for every decision layer.</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                From public safety to daily planning, the platform is structured around questions people actually need answered.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {useCases.map((useCase) => (
                <Card key={useCase.title} className="p-5">
                  <useCase.icon className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 font-bold text-foreground">{useCase.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{useCase.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="trust" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid w-full max-w-[118rem] items-center gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <Badge tone="accent">Integration-ready architecture</Badge>
              <h2 className="mt-4 text-3xl font-bold tracking-normal text-foreground sm:text-4xl">Designed to connect with serious weather infrastructure.</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                WeatherGPT is designed to integrate with trusted data systems as the product matures. These are planned integration surfaces, not active claims of live connectivity.
              </p>
            </div>
            <Card className="grid gap-3 p-4 sm:grid-cols-2">
              {integrations.map((item, index) => {
                const Icon = index % 2 === 0 ? Satellite : DatabaseZap;

                return (
                  <div key={item} className="rounded-lg border border-border bg-surface-raised p-4">
                    <Icon className="h-5 w-5 text-accent" />
                    <p className="mt-3 text-sm font-bold text-foreground">{item}</p>
                  </div>
                );
              })}
              <div className="rounded-lg border border-accent/30 bg-accent/12 p-4 sm:col-span-2">
                <Waves className="h-5 w-5 text-accent" />
                <p className="mt-3 text-sm font-bold text-foreground">Integration-ready architecture</p>
              </div>
            </Card>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[118rem] overflow-hidden rounded-2xl border border-border bg-primary p-8 text-primary-foreground shadow-lift sm:p-10 lg:p-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <Wind className="mb-5 h-8 w-8 text-cyan-200" />
                <h2 className="text-3xl font-black tracking-normal sm:text-5xl">Ask the weather a better question.</h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-primary-foreground/78">
                  Step into the WeatherGPT product shell and explore the foundation for conversational weather intelligence.
                </p>
              </div>
              <LandingLink to="/dashboard" variant="secondary">Open WeatherGPT</LandingLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[118rem] flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-bold text-foreground">WeatherGPT</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-muted-foreground" aria-label="Footer navigation">
            {["Product", "Features", "Use Cases", "About", "Privacy", "Terms"].map((item) => (
              <a key={item} href={item === "Features" ? "#features" : item === "Use Cases" ? "#use-cases" : "#"} className="transition hover:text-foreground">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
