// Read-side helpers for project data. Components never filter or sort
// src/data/projects.js themselves.

import { projects } from "@/data/projects";
import { withRequiredFields } from "@/lib/content";

const REQUIRED_FIELDS = ["slug", "title", "category", "shortDescription"];
const GALLERY_FIELDS = ["src", "alt", "width", "height"];

// Showcase groups in homepage order. Main and personal projects have
// /projects/[slug] pages; additional projects do not.
const SHOWCASE_RANK = { main: 0, additional: 1, personal: 2 };
const WITH_CASE_STUDY = new Set(["main", "personal"]);

// Visible, valid projects, grouped by showcase (main → additional →
// personal), then by `order`. `hasCaseStudy` is derived from the showcase.
export function getProjects() {
  const rank = (project) => SHOWCASE_RANK[project.showcase] ?? 9;
  return withRequiredFields(projects, REQUIRED_FIELDS)
    .filter((project) => project.visible)
    .map((project) => ({ ...project, hasCaseStudy: WITH_CASE_STUDY.has(project.showcase) }))
    .sort((a, b) => rank(a) - rank(b) || a.order - b.order);
}

// Selected Projects (homepage) — the main showcase.
export function getFeaturedProjects() {
  return getProjects().filter((project) => project.showcase === "main");
}

// Additional Projects (homepage, secondary) — no case-study pages.
export function getAdditionalProjects() {
  return getProjects().filter((project) => project.showcase === "additional");
}

// Personal & Experimental Work (homepage, after Additional Projects).
export function getPersonalProjects() {
  return getProjects().filter((project) => project.showcase === "personal");
}

// Projects that have a /projects/[slug] page.
export function getCaseStudyProjects() {
  return getProjects().filter((project) => project.hasCaseStudy);
}

export function getCaseStudyBySlug(slug) {
  return getCaseStudyProjects().find((project) => project.slug === slug) ?? null;
}

// Position in the overall project order (used for numbered covers).
export function getProjectIndex(slug) {
  return getProjects().findIndex((project) => project.slug === slug);
}

// Previous/next stay within one showcase, so personal work never appears in
// the main projects' sequence (and vice versa).
export function getAdjacentCaseStudies(slug) {
  const current = getCaseStudyBySlug(slug);
  const list = getCaseStudyProjects().filter((project) => project.showcase === current?.showcase);
  const index = list.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? list[index - 1] : null,
    next: index >= 0 && index < list.length - 1 ? list[index + 1] : null,
  };
}

// Other case studies, preferring the same category, then display order.
// Only main-showcase projects are suggested as related work.
export function getRelatedCaseStudies(slug, limit = 2) {
  const current = getCaseStudyBySlug(slug);
  if (!current) return [];
  const others = getFeaturedProjects().filter((project) => project.slug !== slug);
  const sameCategory = others.filter((project) => project.category === current.category);
  const rest = others.filter((project) => project.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

// Only screenshots with dimensions (prevents layout shift) and alt text.
export function getGallery(project) {
  return withRequiredFields(project.gallery ?? [], GALLERY_FIELDS);
}

// Case-study content still missing — listed in the development placeholder.
// Personal projects use a shorter checklist (they are intentionally simpler).
export function getMissingCaseStudyContent(project) {
  const common = [
    ["Screenshots", project.thumbnail || getGallery(project).length > 0],
    ["Live URL", project.liveUrl],
    ["Technologies", project.technologies.length > 0],
  ];
  const checks =
    project.showcase === "personal"
      ? [...common, ["Overview", project.overview], ["Purpose", project.purpose]]
      : [
          ...common,
          ["Repository URL (if public)", project.repositoryUrl],
          ["Role", project.role],
          ["Contributions", project.contributions.length > 0],
          ["Problem / purpose", project.problem],
          ["Solution", project.solution],
          ["Confirmed features", project.features.length > 0],
          ["Implementation decisions", project.decisions.length > 0],
          ["Challenges", project.challenges.length > 0],
          ["Learnings", project.learnings.length > 0],
          ["Completion status", project.status],
        ];
  return checks.filter(([, present]) => !present).map(([label]) => label);
}
