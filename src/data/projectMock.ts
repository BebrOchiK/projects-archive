import type { ProjectRecord } from "../types/project";

export const INITIAL_PROJECTS: ProjectRecord[] = [
  {
    id: 1,
    slug: "core-platform-spec",
    title: "Core Platform Architecture Spec",
    category: "Specs",
    updatedAt: "2026-11-20",
    summary: "Технічна специфікація модулів, контракти даних і вимоги до релізу.",
    owner: "Team Alpha",
    // items: [
    //   { id: "f-1", name: "architecture-v2.md", sizeKb: 48, updatedAt: "2026-11-18" },
    //   { id: "f-2", name: "storage-rules.txt", sizeKb: 19, updatedAt: "2026-11-20" },
    // ],
  },
  {
    id: 2,
    slug: "ui-wireframes-pack",
    title: "Archive UI Wireframes",
    category: "Design",
    updatedAt: "2026-11-22",
    summary: "Макетні схеми списку проєктів, фільтрів та картки перегляду матеріалів.",
    owner: "Design Guild",
    // items: [
    //   { id: "f-3", name: "list-view-notes.md", sizeKb: 27, updatedAt: "2026-11-21" },
    //   { id: "f-4", name: "card-layout-checklist.txt", sizeKb: 14, updatedAt: "2026-11-22" },
    // ],
  },
  {
    id: 3,
    slug: "q4-audit-report",
    title: "Q4 Team Archive Audit",
    category: "Reports",
    updatedAt: "2026-11-25",
    summary: "Звіт за підсумками перевірки структури папок, неймінгу та актуальності файлів.",
    owner: "Ops Lead",
    // items: [
    //   { id: "f-5", name: "audit-summary.md", sizeKb: 64, updatedAt: "2026-11-25" },
    // ],
  },
];