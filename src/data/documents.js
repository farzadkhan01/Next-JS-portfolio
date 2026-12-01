// Downloadable documents — CONTENT.md §12.
// Add an entry only after the owner has approved the actual PDF and placed it
// in public/documents/. Never link placeholder documents.
//
// Entry shape:
// { id, label, description, href: "/documents/<file>.pdf", fileType: "PDF" }
//
// Planned:
// - "Download CV" — "Explore my professional background, technical skills, and experience."
// - "Experience Certificate" — "View my professional employment documentation."

export const documents = [
  {
    id: 1,
    label: "Download Resume",
    description:
      "Explore my professional background, technical skills, and experience.",
    href: "/documents/Farzad CV.pdf",
    fileType: "PDF",
  },
];
