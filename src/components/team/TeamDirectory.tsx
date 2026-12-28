import type { TeamMember } from "../../types/team";

export default function TeamDirectory({ team }: { team: TeamMember[] }) {
  return (
    <section className="team-grid">
      {team.map((member) => (
        <article className="card team-card" key={member.name}>
          <div className="team-person">
            <span className="avatar large">
              {member.name.split(" ").map((part) => part[0]).join("")}
            </span>
            <div><h2>{member.name}</h2><p>{member.role}</p></div>
            <span className={`availability ${member.availability === "Available" ? "available" : ""}`} title={member.availability} />
          </div>
          <div className="team-stats">
            <div><span>Assigned</span><strong>{member.tasks}</strong></div>
            <div><span>Completion</span><strong>{member.completion}%</strong></div>
          </div>
          <div className="progress"><span style={{ width: `${member.completion}%` }} /></div>
        </article>
      ))}
    </section>
  );
}
