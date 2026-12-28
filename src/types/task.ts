export type TaskPriority = "High" | "Medium" | "Low";

export type TaskStatus =
  | "Backlog"
  | "To Do"
  | "In Progress"
  | "On Hold"
  | "In Review"
  | "Revision Required"
  | "Completed"
  | "Awaiting Review"
  | "Pending";

export type Task = {
  id: string;
  name: string;
  member: string;
  priority: TaskPriority;
  status: TaskStatus;
  date: string;
  project?: string;
  checklistDone?: number;
  checklistTotal?: number;
  comments?: number;
  attachments?: number;
};

export type NewTask = Omit<Task, "id">;
