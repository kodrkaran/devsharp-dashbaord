import { CalendarDays, FolderKanban, MoreHorizontal } from "lucide-react";
import type { Project } from "../../types/project";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card project-card">
      <div className="project-top">
        <span className={`project-icon ${project.tone}`}><FolderKanban size={20} /></span>
        <button className="row-action" aria-label={`More options for ${project.name}`}>
          <MoreHorizontal size={16} />
        </button>
      </div>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <div className="progress project-progress">
        <span style={{ width: `${project.progress}%` }} />
      </div>
      <div className="project-meta">
        <span><strong>{project.progress}%</strong> complete</span>
        <span>{project.tasks} tasks</span>
      </div>
      <div className="project-footer">
        <div className="avatar-stack">
          {project.members.slice(0, 3).map((member) => (
            <span key={member} title={member}>{member.slice(0, 2).toUpperCase()}</span>
          ))}
        </div>
        <span className="deadline-label"><CalendarDays size={14} /> {project.deadline}</span>
      </div>
    </article>
  );
}
