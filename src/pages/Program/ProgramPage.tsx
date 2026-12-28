import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import ProjectCard from "../../components/projects/ProjectCard";
import CreateProjectModal from "../../components/projects/CreateProjectModal";
import { loadProjects, saveProjects } from "../../services/projectStorage";
import type { Project } from "../../types/project";

export default function ProgramPage() {
  const [projects, setProjects] = useState<Project[]>(loadProjects);
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => saveProjects(projects), [projects]);

  return (
    <>
      <PageHeading
        title="Projects"
        subtitle="5 workspace initiatives led by Arjun and Karan."
        action={<button className="button primary" onClick={() => setCreateOpen(true)}><Plus size={16} /> Create Project</button>}
      />
      <section className="project-grid">
        {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </section>
      <CreateProjectModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={(project) => {
          setProjects((current) => [
            { ...project, id: `PRJ-${String(current.length + 1).padStart(3, "0")}` },
            ...current,
          ]);
          setCreateOpen(false);
        }}
      />
    </>
  );
}
