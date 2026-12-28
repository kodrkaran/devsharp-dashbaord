import type { TaskStatus } from "../../types/task";

const statusClass: Record<TaskStatus, string> = {
  Backlog: "pending",
  "To Do": "pending",
  Completed: "completed",
  "In Review": "review",
  "On Hold": "progress",
  "Revision Required": "review",
  "Awaiting Review": "review",
  "In Progress": "progress",
  Pending: "pending",
};

export default function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span className={`status ${statusClass[status]}`}>
      <i />
      {status}
    </span>
  );
}
