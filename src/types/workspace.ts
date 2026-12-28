import type { Task, TaskStatus } from "./task";

export type WorkspaceContext = {
  tasks: Task[];
  openCreateTask: (status?: TaskStatus) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  moveTask: (taskId: string, status: TaskStatus, overTaskId?: string) => void;
};
