import type { NewTask, Task } from "../types/task";

export function addTaskToStore(tasks: Task[], task: NewTask): Task[] {
  const highestId = tasks.reduce((highest, current) => {
    const number = Number(current.id.replace(/^TSK-/, ""));
    return Number.isFinite(number) ? Math.max(highest, number) : highest;
  }, 0);

  return [{ ...task, id: `TSK-${String(highestId + 1).padStart(4, "0")}` }, ...tasks];
}

export function updateTaskInStore(
  tasks: Task[],
  taskId: string,
  updates: Partial<Task>,
): Task[] {
  return tasks.map((task) =>
    task.id === taskId ? { ...task, ...updates } : task,
  );
}

export function moveTaskInStore(
  tasks: Task[],
  taskId: string,
  status: Task["status"],
  overTaskId?: string,
): Task[] {
  const activeTask = tasks.find((task) => task.id === taskId);
  if (!activeTask) return tasks;

  const remaining = tasks.filter((task) => task.id !== taskId);
  const movedTask = { ...activeTask, status };
  const targetIndex = overTaskId
    ? remaining.findIndex((task) => task.id === overTaskId)
    : -1;

  if (targetIndex < 0) {
    const lastTargetIndex = remaining.reduce(
      (last, task, index) => task.status === status ? index : last,
      -1,
    );
    remaining.splice(lastTargetIndex + 1, 0, movedTask);
  } else {
    remaining.splice(targetIndex, 0, movedTask);
  }

  return remaining;
}
