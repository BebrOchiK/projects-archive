import { Link, useNavigate, useParams } from "react-router-dom";
import type { ProjectCategory, ProjectRecord } from "../types/project";
import { useState } from "react";
// import { useState } from "react";

interface ProjectDetailsProps {
    projects: ProjectRecord[],
    // onAddFile: (slug: string, filename: string, sizeKb: number) => void,
    // onRemoveFile: (slug: string, fileId: string) => void;
    onUpdateProject: (id: number, updated: Omit<ProjectRecord, 'id' | 'slug' | 'updatedAt'>) => void,
    onDeleteProject: (id: number) => void,
}

const CATEGORIES: ProjectCategory[] = ["Specs", "Design", "Reports", "Other"];

export default function ProjectDetails({projects, /*onAddFile, onRemoveFile,*/ onDeleteProject, onUpdateProject} : ProjectDetailsProps) {
    const {slug} = useParams();
    const navigate = useNavigate();

    // const [filename, setFilename] = useState('');
    // const [sizeKb, setSizeKb] = useState("12");

    const project = projects.find(p => p.slug === slug);

    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState<ProjectCategory>("Specs");
    const [summary, setSummary] = useState("");
    const [owner, setOwner] = useState("");

    if (!project) {
        return (
      <div className="border p-4 space-y-3 border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600">
        <p>Картку проєкту не знайдено.</p>
        <Link to="/" className="border px-3 py-1 col-span-2 border-green-300/80 bg-green-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-green-500 focus:border-green-600">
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

    function startEdit() {
      if (!project) return;
      setTitle(project.title);
      setCategory(project.category);
      setSummary(project.summary);
      setOwner(project.owner);
      setIsEditing(true);
    }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!project || !title.trim()) return;

    onUpdateProject(project.id, {title, category, summary, owner});
    setIsEditing(false);
  }

    return (
        <div className="space-y-5">
      <div>
        <Link to="/" className="border px-3 py-1 col-span-2 border-blue-300/80 bg-blue-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600">
          ← Назад до списку
        </Link>
      </div>

      <div className="border p-3 space-y-2 border-slate-400/80 rounded-xl bg-white/90 px-5 py-4">
        {!isEditing ? (
          <>
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-xl font-bold">{project.title}</h2>
              <span className="border px-2 col-span-2 border-blue-300/80 bg-blue-200/20 rounded-xl">{project.category}</span>
            </div>
            <p>{project.summary}</p>
            <p className="text-sm">
              <strong>Відповідальний:</strong> {project.owner} | <strong>Оновлено:</strong>{" "}
              {project.updatedAt} | <strong>Slug:</strong> {project.slug}
            </p>
            <button
              type="button"
              onClick={startEdit}
              className="border px-3 py-1 col-span-2 border-yellow-300/80 bg-yellow-200/20 rounded-xl outline-none transition-colors duration-200 hover:yellow-red-500 focus:border-yellow-600 mr-3"
            >
              Редагувати проєкт
            </button>
            <button
              type="button"
              onClick={handleRemoveProject}
              className="border px-3 py-1 col-span-2 border-red-300/80 bg-red-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-red-500 focus:border-red-600"
            >
              Видалити проєкт
            </button>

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
          </>
          
        ) :
        (
          <form onSubmit={handleSave} className="space-y-3">
            <div className="space-y-1">
              <label className="block text-sm font-medium">Назва</label>
              <input value={title} className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600 w-full" onChange={(e) => setTitle(e.target.value)}/>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">Категорія</label>
              <select className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600 w-full" value={category} onChange={(e) => setCategory(e.target.value as ProjectCategory)}>
                {CATEGORIES.map(c => (<option id={c} value={c}>{c}</option>))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">опис</label>
              <input value={summary} className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600 w-full" onChange={(e) => setSummary(e.target.value)}/>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">Відповідальний</label>
              <input value={owner} className="border px-2 py-1 border-slate-400/80 rounded-xl outline-none transition-colors duration-200 hover:border-blue-500 focus:border-blue-600 w-full" onChange={(e) => setOwner(e.target.value)}/>
            </div>
            <div className="flex gap-2 pt-1">
              <button className="border px-3 py-1 col-span-2 border-green-300/80 bg-green-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-green-500 focus:border-green-600" type="submit">Зберегти</button>
              <button className="border px-3 py-1 col-span-2 border-red-300/80 bg-red-200/20 rounded-xl outline-none transition-colors duration-200 hover:border-red-500 focus:border-red-600" type="button" onClick={() => setIsEditing(false)}>Скасувати</button>
            </div>
          </form>
        )}
        
      </div>
    </div>
    )
}