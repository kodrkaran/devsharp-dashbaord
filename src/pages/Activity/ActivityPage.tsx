import { Activity as ActivityIcon } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import StatusBadge from "../../components/ui/StatusBadge";
import type { TaskStatus } from "../../types/task";

const activityItems: {
  id: string;
  text: string;
  person: string;
  time: string;
  status: TaskStatus;
}[] = [
  {
    id: "TSK-0148",
    text: "Mobile navigation audit completed",
    person: "Priya Kapoor",
    time: "10:45 AM",
    status: "Completed",
  },
  {
    id: "TSK-0147",
    text: "Website hero refresh submitted for review",
    person: "Aman Shah",
    time: "09:30 AM",
    status: "Awaiting Review",
  },
  {
    id: "PRJ-002",
    text: "Project deadline changed to Dec 28",
    person: "Karan Rao",
    time: "Yesterday",
    status: "In Progress",
  },
  {
    id: "TSK-0144",
    text: "Brand deck revisions assigned",
    person: "Arjun Mehta",
    time: "Yesterday",
    status: "Pending",
  },
];

export default function ActivityPage() {
  return (
    <>
      <PageHeading
        title="Activity"
        subtitle="A chronological record of workspace updates and task movement."
      />
      <section className="timeline">
        {activityItems.map((item) => (
          <article className="card timeline-item" key={item.id}>
            <span className="timeline-icon">
              <ActivityIcon size={17} />
            </span>
            <div>
              <small className="mono">{item.id}</small>
              <h2>{item.text}</h2>
              <p>{item.person} · {item.time}</p>
            </div>
            <StatusBadge status={item.status} />
          </article>
        ))}
      </section>
    </>
  );
}
