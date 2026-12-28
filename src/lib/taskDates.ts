import { isValid, parse, parseISO } from "date-fns";
import type { Task } from "../types/task";

export function getTaskDate(task: Task): Date | undefined {
  const isoDate = parseISO(task.date);
  if (isValid(isoDate)) return isoDate;

  const referenceDate = new Date(2026, 0, 1);
  for (const pattern of ["dd MMM, yyyy", "d MMM, yyyy", "d MMM, hh:mm a"]) {
    const parsedDate = parse(task.date, pattern, referenceDate);
    if (isValid(parsedDate)) return parsedDate;
  }

  return undefined;
}
