import { useEffect, useState } from 'react'
import './App.css'
import { type ProjectRecord } from './types/project'
// import { INITIAL_PROJECTS } from './data/projectMock'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ProjectDetails from './pages/ProgectDetails';
import ProjectsList from './pages/ProjectsList';

function App() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);

  async function loadProjects() {
    const res = await fetch('/api/projects');
    if (!res.ok) return;
    const data: ProjectRecord[] = await res.json();
    setProjects(data);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProjects();
  }, []);

  async function handleAddProject(newProject: Omit<ProjectRecord, 'id'>) {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProject),
    });
    if (res.ok) {
      await loadProjects();
    }
  }

  async function handleUpdateProject(id: number, updated: Omit<ProjectRecord, 'id' | 'slug' | 'updatedAt'>) {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    })
    if (res.ok) await loadProjects();
  }

  async function handleDeleteProject(id: number) {
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadProjects();
    }
  }

  // function handleAddFile(slug: string, fileName: string, sizeKb: number) {
  //   const today = new Date().toISOString().slice(0, 10);
  //   setProjects((prev) => 
  //     prev.map(p => { 
  //       if (p.slug !== slug) return p;
  //       return {
  //         ...p,
  //         updatedAt: today,
  //         items: [
  //           ...p.items,
  //           {
  //             id: `f-${Date.now()}`,
  //             name: fileName,
  //             sizeKb,
  //             updatedAt: today,
  //           }
  //         ]
  //       }
  //     })
  //   )
  // }

  // function handleRemoveFile(slug: string, fileId: string) {
  //   setProjects((prev) =>
  //     prev.map((p) => {
  //       if (p.slug !== slug) return p;
  //       return {
  //         ...p,
  //         items: p.items.filter((item) => item.id !== fileId),
  //       };
  //     })
  //   );
  // }

  return (
    <BrowserRouter>
      <div className="max-w-3xl mx-auto my-8 font-sans space-y-5 ">
        <header className="rounded-xl border border-slate-400/80 bg-white/90 px-5 py-4 flex items-center justify-between gap-4 ">
            <div>
              <Link
                to="/"
                className="text-2xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
              >
                PROJECT ARCHIVE
              </Link>
            </div>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 px-3.5 py-1 text-sm font-medium">
              Проєктів: {projects.length}
            </span>
          </header>

        <Routes>
          <Route
            path="/"
            element={
              <ProjectsList
                projects={projects}
                onAddProject={handleAddProject}
                onDeleteProject={handleDeleteProject}
              />
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <ProjectDetails
                projects={projects}
                // onAddFile={handleAddFile}
                // onRemoveFile={handleRemoveFile}
                onUpdateProject={handleUpdateProject}
                onDeleteProject={handleDeleteProject}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
