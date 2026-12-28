import { initialTasks } from "../data/tasks";
import type { Task, TaskStatus } from "../types/task";

const STORAGE_KEY = "devhsarp_tasks";

export function loadTasks(): Task[] {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return initialTasks;
  }

  try {
    const parsed: unknown = JSON.parse(savedTasks);
    if (Array.isArray(parsed) && parsed.every(isTask)) {
      return parsed;
    }

    console.error("Saved task data has an unexpected shape. Using demo tasks.");
    return initialTasks;
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error;
    }

    console.error("Saved task data is invalid JSON. Using demo tasks.", error);
    return initialTasks;
  }
}

export function saveTasks(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const task = value as Record<string, unknown>;
  return (
    typeof task.id === "string" &&
    typeof task.name === "string" &&
    typeof task.member === "string" &&
    typeof task.date === "string" &&
    (task.priority === "High" ||
      task.priority === "Medium" ||
      task.priority === "Low") &&
    isTaskStatus(task.status)
  );
}

function isTaskStatus(value: unknown): value is TaskStatus {
  return [
    "Backlog",
    "To Do",
    "In Progress",
    "On Hold",
    "In Review",
    "Revision Required",
    "Completed",
    "Awaiting Review",
    "Pending",
  ].some((status) => status === value);
}
