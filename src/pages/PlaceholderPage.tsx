import { ArrowRight, Layers3, Sparkles, Workflow } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";
import { Progress } from "../components/ui/Progress";
import { Skeleton } from "../components/ui/Skeleton";
import { Tab, Tabs } from "../components/ui/Tabs";

type PlaceholderPageProps = {
  section: string;
  tone: string;
};

export function PlaceholderPage({ section, tone }: PlaceholderPageProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-lift sm:p-6 lg:p-8">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-safe to-warning" aria-hidden="true" />
        <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0">
            <Badge tone="accent">Phase 1 interface shell</Badge>
            <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-normal text-foreground sm:text-4xl lg:text-5xl">
              {section}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {tone}. This route is reserved for a future WeatherGPT product surface while Phase 1 establishes the premium frontend foundation.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button icon={<Sparkles className="h-4 w-4" />}>Primary action</Button>
              <Button variant="secondary" icon={<ArrowRight className="h-4 w-4" />}>
                Secondary action
              </Button>
            </div>
          </div>

          <Card className="bg-gradient-to-br from-surface via-surface to-accent/10">
            <CardHeader>
              <CardTitle>Design Tokens</CardTitle>
              <CardDescription>Reusable visual language preview without live data.</CardDescription>
            </CardHeader>
            <div className="space-y-4">
              <Progress label="Foundation readiness" value={72} />
              <div className="grid grid-cols-4 gap-2" aria-label="Status color samples">
                <span className="h-10 rounded-lg bg-accent" />
                <span className="h-10 rounded-lg bg-warning" />
                <span className="h-10 rounded-lg bg-severe" />
                <span className="h-10 rounded-lg bg-safe" />
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Responsive Layout</CardTitle>
            <CardDescription>Desktop sidebar, desktop header, compact mobile header, and touch navigation are available.</CardDescription>
          </CardHeader>
          <div className="space-y-3">
            <Skeleton className="h-3 w-2/3" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Theme System</CardTitle>
            <CardDescription>Light and dark modes use the same semantic color tokens and focus states.</CardDescription>
          </CardHeader>
          <Tabs label="Theme preview">
            <Tab active>Dark</Tab>
            <Tab>Light</Tab>
            <Tab>System</Tab>
          </Tabs>
        </Card>

        <Card className="md:col-span-2 xl:col-span-1">
          <CardHeader>
            <CardTitle>Component Library</CardTitle>
            <CardDescription>Cards, badges, inputs, toasts, modals, tabs, skeletons, and states are ready for later features.</CardDescription>
          </CardHeader>
          <div className="flex flex-wrap gap-2">
            <Badge>Neutral</Badge>
            <Badge tone="safe">Safe</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="severe">Severe</Badge>
          </div>
        </Card>
      </section>

      <EmptyState
        icon={section === "Settings" ? Workflow : Layers3}
        title={`${section} content is intentionally deferred`}
        description="This placeholder confirms routing, layout, hierarchy, spacing, and visual states without introducing feature logic or simulated weather content."
      />
    </div>
  );
}
