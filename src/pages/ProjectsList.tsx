import { useMemo, useState } from "react";
import type { ProjectCategory, ProjectRecord } from "../types/project";
import ProjectCard from "../components/ProjectCard";

interface ProjectListProps {
    projects: ProjectRecord[],
    onAddProject: (project: Omit<ProjectRecord, "id">) => void,
    onDeleteProject: (id: number) => void,
}

const CATEGORIES: ProjectCategory[] = ["Specs", "Design", "Reports", "Other"];

export default function ProjectsList({projects, onAddProject, onDeleteProject} : ProjectListProps) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<"all" | ProjectCategory>("all");
    const [sortBy, setSortBy] = useState<"date" | "name">("date");
    const [order, setOrder] = useState<"asc" | "desc">("desc");

    const [title, setTitle] = useState("");
    const [newCategory, setNewCategory] = useState<ProjectCategory>("Specs");
    const [summary, setSummary] = useState("");
    const [owner, setOwner] = useState("Team");

    const filteredProjects = useMemo(() => {
        const q = search.trim().toLowerCase();

        const list = projects.filter((p) => {
            const matchesCat = category === "all" || p.category === category;
            const matchesName = !q || p.title.toLowerCase().includes(q);
            return matchesCat && matchesName;
        });

        return [...list].sort((a, b) => {
            const cmp = sortBy === 'name' 
                ? a.title.localeCompare(b.title)
                : a.updatedAt.localeCompare(b.updatedAt);
            return order === 'asc' ? cmp : -cmp;
        });
    }, [projects, search, category, sortBy, order]);

    function handleCreate(e: React.FormEvent) {
        e.preventDefault();
        const cleanTitle = title.trim();
        if (!cleanTitle) return;

        const baseSlug = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        const slug = `${baseSlug || "project"}-${Date.now().toString().slice(-4)}`;

        const newProject: Omit<ProjectRecord, "id"> = {
            slug,
            title: cleanTitle,
            category: newCategory,
            updatedAt: new Date().toISOString().slice(0, 10),
            summary: summary,
            owner: owner,
            // items: []
        };

        onAddProject(newProject);
        setTitle('');
        setSummary('');
    };

    return(
        <div className="space-y-5">
            <form onSubmit={handleCreate} className="border p-3 grid grid-cols-2 gap-2 border-slate-400/80 rounded-xl bg-white/90 px-5 py-4">
                <input className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600" placeholder="Назва" value={title} onChange={(e) => setTitle(e.target.value)}/>
                <select className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600" onChange={(e) => setNewCategory(e.target.value as ProjectCategory)}>
                    {CATEGORIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <input
                    className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600"
                    placeholder="Короткий опис"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}/>
                <input
                    className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600"
                    placeholder="Відповідальний"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}/>
                <button type="submit" className="border px-3 py-1 col-span-2 border-green-300/80 bg-green-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-green-500 focus:border-green-600">
                    Додати проєкт
                </button>
            </form>
            <div className="flex flex-wrap gap-2">
                <input className="border px-2 py-1 border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600" placeholder="Пошук" value={search} onChange={(e) => setSearch(e.target.value)}/>
                <select className="border px-2 py-1 border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600" onChange={(e) => setCategory(e.target.value as ProjectCategory)}>
                    <option value="all">Всі</option>
                    {CATEGORIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <select className="border px-2 py-1 border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600" onChange={(e) => setSortBy(e.target.value as "date" | "name")}>
                    <option value="date">Дата</option>
                    <option value="name">Ім'я</option>
                </select>
                <select className="border px-2 py-1 border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600" onChange={(e) => setOrder(e.target.value as "asc" | "desc")}>
                    <option value="asc">За зростанням</option>
                    <option value="desc">За спаданням</option>
                </select>
            </div>

            {filteredProjects.map(p => (
                <ProjectCard key={p.slug} project={p} onDelete={onDeleteProject}/>
            ))}
            {filteredProjects.length === 0 && (
                <p className="border p-3 border px-2 py-1 border-red-400/80 bg-red-200/40 rounded-xl">Нічого не знайдено.</p>
            )}
        </div>
    )
}