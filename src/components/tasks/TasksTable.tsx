import { useState } from "react";
import { MoreHorizontal, SlidersHorizontal } from "lucide-react";
import type { Task } from "../../types/task";
import StatusBadge from "../ui/StatusBadge";
import CustomCheckbox from "../ui/CustomCheckbox";
import CustomSearchInput from "../ui/CustomSearchInput";

export default function TasksTable({
  tasks,
  compact = false,
  selectedIds,
  onSelectionChange,
  onTaskOpen,
}: {
  tasks: Task[];
  compact?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onTaskOpen?: (task: Task) => void;
}) {
  const [internalSelection, setInternalSelection] = useState<string[]>([]);
  const selected = selectedIds ?? internalSelection;
  const allSelected = tasks.length > 0 && tasks.every((task) => selected.includes(task.id));
  const someSelected = tasks.some((task) => selected.includes(task.id)) && !allSelected;
  const updateSelection = (next: string[]) => {
    setInternalSelection(next);
    onSelectionChange?.(next);
  };

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {!compact && (
              <th>
                <CustomCheckbox
                  aria-label="Select all tasks"
                  checked={allSelected ? true : someSelected ? "indeterminate" : false}
                  onCheckedChange={(checked) =>
                    updateSelection(checked ? tasks.map((task) => task.id) : [])
                  }
                />
              </th>
            )}
            <th>Task ID</th>
            <th>{compact ? "Activity" : "Task"}</th>
            {!compact && <th>Project</th>}
            <th>Member</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Date</th>
            {!compact && <th>Progress</th>}
            <th />
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              {!compact && (
                <td>
                  <CustomCheckbox
                    aria-label={`Select ${task.name}`}
                    checked={selected.includes(task.id)}
                    onCheckedChange={(checked) =>
                      updateSelection(
                        checked
                          ? [...selected, task.id]
                          : selected.filter((id) => id !== task.id),
                      )
                    }
                  />
                </td>
              )}
              <td className="mono">{task.id}</td>
              <td>
                {onTaskOpen ? (
                  <button type="button" className="task-title-button" onClick={() => onTaskOpen(task)}>{task.name}</button>
                ) : task.name}
              </td>
              {!compact && <td>{task.project ?? "Workspace project"}</td>}
              <td>{task.member}</td>
              <td>
                <span className={`priority ${task.priority.toLowerCase()}`}>
                  <i />
                  {task.priority}
                </span>
              </td>
              <td><StatusBadge status={task.status} /></td>
              <td className="muted">{task.date}</td>
              {!compact && (
                <td>
                  {task.checklistTotal
                    ? `${task.checklistDone ?? 0}/${task.checklistTotal}`
                    : "—"}
                </td>
              )}
              <td>
                <button className="row-action" aria-label="More options">
                  <MoreHorizontal size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TableTools() {
  return (
    <div className="table-tools">
      <CustomSearchInput aria-label="Search tasks" placeholder="Search" />
      <button><SlidersHorizontal size={14} /> Filter</button>
    </div>
  );
}
