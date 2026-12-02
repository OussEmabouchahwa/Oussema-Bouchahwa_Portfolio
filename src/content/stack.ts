import type { StackCategory } from "./types";

export const stackCategories: StackCategory[] = [
  { group: { fr: "Front-end", en: "Frontend" }, items: ["JavaScript", "TypeScript", "React", "Angular", "Tailwind CSS", "HTML", "CSS"] },
  { group: { fr: "Back-end", en: "Backend" }, items: ["Node.js", "Express", "Python", "Symfony (PHP)", "Spring Boot (Java)", "REST APIs"] },
  { group: { fr: "Données", en: "Data" }, items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "MariaDB", "SQL Server"] },
  { group: { fr: "Mobile", en: "Mobile" }, items: ["Flutter", "Ionic"] },
  { group: { fr: "IA et automatisation", en: "AI & automation" }, items: ["n8n", { fr: "Développement assisté par IA", en: "AI-assisted development" }, "Prompt engineering", "Postman"] },
  { group: { fr: "Qualité", en: "Quality" }, items: ["Playwright", { fr: "Tests d'API automatisés", en: "Automated API tests" }, "OWASP Top 10", "WCAG", "Git", "GitHub Actions"] },
  { group: { fr: "Image", en: "Film & design" }, items: ["Premiere Pro", "After Effects", "Photoshop", { fr: "Photographie", en: "Photography" }] },
];
