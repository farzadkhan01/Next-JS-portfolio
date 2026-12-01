import { ArrowRight } from "lucide-react";

import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

function Stack({ items, muted }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((tech) => (
        <li key={tech}>
          <Badge variant={muted ? "outline" : "neutral"}>{tech}</Badge>
        </li>
      ))}
    </ul>
  );
}

// "Then → now" comparison for a project's `journey` data.
// compact: a quiet two-row stack strip for cards.
// full: two side-by-side columns with stacks and approach notes (case study).
export default function ProjectJourney({ journey, variant = "compact", className }) {
  if (!journey?.then || !journey?.now) return null;
  const { then, now } = journey;

  if (variant === "compact") {
    return (
      <dl className={cn("grid gap-3 rounded-xl border border-border bg-surface-secondary p-4 text-small", className)}>
        <div className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:items-center">
          <dt className="text-caption text-muted uppercase">{then.title}</dt>
          <dd>
            <Stack items={then.stack} muted />
          </dd>
        </div>
        <div className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:items-center">
          <dt className="flex items-center gap-1.5 text-caption text-accent uppercase">
            <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={2} />
            {now.title}
          </dt>
          <dd>
            <Stack items={now.stack} />
          </dd>
        </div>
      </dl>
    );
  }

  return (
    <div className={cn("flex flex-col gap-8", className)}>
      {journey.intro && <p className="max-w-prose text-body-lg text-pretty text-muted">{journey.intro}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {[then, now].map((stage, i) => (
          <section
            key={stage.title}
            aria-label={stage.title}
            className={cn(
              "flex flex-col gap-5 rounded-2xl border border-border p-6",
              i === 0 ? "bg-surface-secondary" : "bg-surface shadow-soft",
            )}
          >
            <h3 className={cn("text-caption uppercase", i === 0 ? "text-muted" : "text-accent")}>{stage.title}</h3>
            <Stack items={stage.stack} muted={i === 0} />
            {stage.points?.length > 0 && (
              <ul className="flex flex-col gap-2.5 border-t border-border pt-5 text-small text-pretty">
                {stage.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span aria-hidden="true" className={cn("mt-2 size-1.5 shrink-0 rounded-full", i === 0 ? "bg-muted" : "bg-accent")} />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
