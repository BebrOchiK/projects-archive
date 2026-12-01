export type ProjectCategory = "Specs" | "Design" | "Reports" | "Other";

// export interface ArchiveItem {
//     id: string,
//     name: string,
//     sizeKb: number,
//     updatedAt: string,
// }

export interface ProjectRecord {
    id: number,
    slug: string,
    title: string;
    category: ProjectCategory;
    updatedAt: string;
    summary: string;
    owner: string;
    // items: ArchiveItem[];
}