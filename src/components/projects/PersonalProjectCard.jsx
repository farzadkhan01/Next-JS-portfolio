import Image from "next/image";

import ProjectJourney from "@/components/projects/ProjectJourney";
import ProjectLinks from "@/components/projects/ProjectLinks";
import Badge from "@/components/ui/Badge";

// Understated card for "Personal & Experimental Work": a flat surface (no
// lift or shadow), screenshot, label, description, a quiet then → now stack
// strip, and links to the short case study and the live site.
export default function PersonalProjectCard({ project, headingLevel = "h4" }) {
  const Heading = headingLevel;

  return (
    <article
      data-reveal
      className="group grid gap-6 rounded-2xl border border-border bg-surface-secondary/60 p-3 sm:p-4 lg:grid-cols-12 lg:items-center lg:gap-10"
    >
      {project.thumbnail && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface lg:col-span-5">
          <Image
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-col gap-4 px-2 pb-3 sm:px-3 lg:col-span-7 lg:px-0 lg:py-4 lg:pr-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-caption text-muted uppercase">{project.category}</p>
          {project.label && <Badge variant="accent">{project.label}</Badge>}
        </div>
        <Heading className="text-h3">{project.title}</Heading>
        <p className="text-pretty text-muted">{project.shortDescription}</p>
        <ProjectJourney journey={project.journey} />
        <div className="pt-1">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
