import { Link } from "react-router-dom";
import type { ProjectRecord } from "../types/project";

interface ProjectCardProps {
    project: ProjectRecord,
    onDelete: (id: number) => void
}

export default function ProjectCard({project, onDelete} : ProjectCardProps) {
    return (
        <div className="border p-3 flex flex-col gap-2 border px-3 py-2 bg-slate-300/20 border-slate-400/80 rounded-xl">
        <div className="flex items-start justify-between gap-2">
             <Link to={`/projects/${project.slug}`} className="font-bold underline">
             {project.title}
            </Link>
        </div>

        <p className="text-sm">{project.summary}</p>

        <div className="text-sm flex flex-wrap gap-4">
            <span>Оновлено: {project.updatedAt}</span>
            {/* <span>Файлів: {project.items.length}</span> */}
        </div>

        <div className="flex gap-2 pt-1">
            <Link to={`/projects/${project.slug}`} className="border px-3 py-1 col-span-2 border-blue-300/80 bg-blue-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600">
            Відкрити картку
            </Link>
            <button
            type="button"
            onClick={() => onDelete(project.id)}
            className="border px-3 py-1 col-span-2 border-red-300/80 bg-red-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-red-500 focus:border-red-600"
            >
            Видалити
            </button>
        </div>
    </div>
    )
}