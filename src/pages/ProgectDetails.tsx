import { Link, useNavigate, useParams } from "react-router-dom";
import type { ProjectRecord } from "../types/project";
// import { useState } from "react";

interface ProjectDetailsProps {
    projects: ProjectRecord[],
    // onAddFile: (slug: string, filename: string, sizeKb: number) => void,
    // onRemoveFile: (slug: string, fileId: string) => void;
    onDeleteProject: (id: number) => void;
}

export default function ProjectDetails({projects, /*onAddFile, onRemoveFile,*/ onDeleteProject} : ProjectDetailsProps) {
    const {slug} = useParams();
    const navigate = useNavigate();

    // const [filename, setFilename] = useState('');
    // const [sizeKb, setSizeKb] = useState("12");

    const project = projects.find(p => p.slug === slug);
    if (!project) {
        return (
      <div className="border p-4 space-y-3">
        <p>Картку проєкту не знайдено.</p>
        <Link to="/" className="border px-3 py-1 inline-block">
          Назад до списку
        </Link>
      </div>
     );
    }

    // function handleAdd(e: React.FormEvent) {
    //     e.preventDefault();
    //     const clean = filename.trim();
    //     if (!clean || !project) return;

    //     const parsedSize = Math.max(1, Number(sizeKb) || 1);
    //     onAddFile(project.slug, clean, parsedSize);
    //     setFilename("");
    //     setSizeKb("12");
    // }

    function handleRemoveProject() {
        if (!project) return;
        onDeleteProject(project.id);
        navigate("/");
    }

    return (
        <div className="space-y-5">
      <div>
        <Link to="/" className="border px-3 py-1 inline-block text-sm">
          ← Назад до списку
        </Link>
      </div>

      <div className="border p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xl font-bold">{project.title}</h2>
          <span className="border px-2 py-0.5 text-sm">{project.category}</span>
        </div>
        <p>{project.summary}</p>
        <p className="text-sm">
          <strong>Відповідальний:</strong> {project.owner} | <strong>Оновлено:</strong>{" "}
          {project.updatedAt} | <strong>Slug:</strong> {project.slug}
        </p>
        <button
          type="button"
          onClick={handleRemoveProject}
          className="border px-3 py-1 text-sm mt-2"
        >
          Видалити проєкт
        </button>
      </div>

      {/* <div className="border p-4 space-y-3">
        <h3 className="font-bold">Файли у картці проєкту</h3>

        <form onSubmit={handleAdd} className="flex flex-wrap gap-2">
          <input
            className="border px-2 py-1"
            placeholder="Назва файлу (напр. notes.md)"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
          />
          <input
            type="number"
            min={1}
            className="border px-2 py-1 w-24"
            value={sizeKb}
            onChange={(e) => setSizeKb(e.target.value)}
          />
          <button type="submit" className="border px-3 py-1">
            Додати файл
          </button>
        </form>

        <table className="w-full border-collapse border text-sm">
          <thead>
            <tr>
              <th className="border p-2 text-left">Файл</th>
              <th className="border p-2 text-left">Розмір (КБ)</th>
              <th className="border p-2 text-left">Дата</th>
              <th className="border p-2 text-left">Дія</th>
            </tr>
          </thead>
          <tbody>
            {project.items.map((item) => (
              <tr key={item.id}>
                <td className="border p-2">{item.name}</td>
                <td className="border p-2">{item.sizeKb}</td>
                <td className="border p-2">{item.updatedAt}</td>
                <td className="border p-2">
                  <button
                    type="button"
                    onClick={() => onRemoveFile(project.slug, item.id)}
                    className="border px-2 py-0.5"
                  >
                    Видалити
                  </button>
                </td>
              </tr>
            ))}
            {project.items.length === 0 && (
              <tr>
                <td className="border p-2" colSpan={4}>
                  Файлів поки немає
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div> */}
    </div>
    )
}