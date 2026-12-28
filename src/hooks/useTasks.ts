import { useEffect, useState } from "react";
import { loadTasks, saveTasks } from "../services/taskStorage";
import {
  addTaskToStore,
  moveTaskInStore,
  updateTaskInStore,
} from "../store/taskStore";
import type { NewTask, Task } from "../types/task";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (task: NewTask) => {
    setTasks((current) => addTaskToStore(current, task));
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks((current) => updateTaskInStore(current, taskId, updates));
  };

  const moveTask = (taskId: string, status: Task["status"], overTaskId?: string) => {
    setTasks((current) => moveTaskInStore(current, taskId, status, overTaskId));
  };

  return { tasks, addTask, updateTask, moveTask };
}
