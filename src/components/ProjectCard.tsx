import { Link } from "react-router-dom";
import type { ProjectRecord } from "../types/project";

interface ProjectCardProps {
    project: ProjectRecord,
    onDelete: (id: number) => void
}

export default function ProjectCard({project, onDelete} : ProjectCardProps) {
    return (
        <div className="border p-3 flex flex-col gap-2">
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
            <Link to={`/projects/${project.slug}`} className="border px-3 py-1 text-sm">
            Відкрити картку
            </Link>
            <button
            type="button"
            onClick={() => onDelete(project.id)}
            className="border px-3 py-1 text-sm"
            >
            Видалити
            </button>
        </div>
    </div>
    )
}