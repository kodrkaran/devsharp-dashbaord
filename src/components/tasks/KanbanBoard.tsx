import { useState } from "react";
import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CalendarDays, CheckSquare, MessageCircle, Paperclip, Plus } from "lucide-react";
import { format } from "date-fns";
import { getTaskDate } from "../../lib/taskDates";
import type { Task, TaskStatus } from "../../types/task";
import StatusBadge from "../ui/StatusBadge";

export const kanbanColumns: { status: TaskStatus; label: string; legacy?: TaskStatus[] }[] = [
  { status: "Backlog", label: "Backlog", legacy: ["Pending"] },
  { status: "To Do", label: "To Do" },
  { status: "In Progress", label: "In Progress" },
  { status: "On Hold", label: "On Hold" },
  { status: "In Review", label: "In Review", legacy: ["Awaiting Review"] },
  { status: "Revision Required", label: "Revision Required" },
  { status: "Completed", label: "Completed" },
];

function isInColumn(task: Task, status: TaskStatus) {
  const column = kanbanColumns.find((item) => item.status === status);
  return task.status === status || Boolean(column?.legacy?.includes(task.status));
}

function KanbanColumn({
  column,
  tasks,
  onAddTask,
  onTaskOpen,
}: {
  column: (typeof kanbanColumns)[number];
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onTaskOpen: (task: Task) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: `column:${column.status}` });
  const workload = tasks.reduce((sum, task) => sum + (task.checklistTotal ?? 0), 0);

  return (
    <section
      ref={setNodeRef}
      className={`kanban-column ${isOver ? "drop-target" : ""}`}
      aria-label={`${column.label}, ${tasks.length} tasks`}
    >
      <header className="kanban-column-head">
        <div><h2>{column.label}</h2><span className="kanban-count">{tasks.length}</span></div>
        <button type="button" className="kanban-add" aria-label={`Add task to ${column.label}`} onClick={() => onAddTask(column.status)}>
          <Plus size={16} />
        </button>
      </header>
      {workload > 0 && <div className="kanban-workload">{workload} checklist items</div>}
      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
        <div className="kanban-column-body">
          {tasks.length === 0 ? (
            <div className="kanban-empty">Drop a task here</div>
          ) : tasks.map((task) => (
            <SortableTaskCard key={task.id} task={task} onOpen={() => onTaskOpen(task)} />
          ))}
        </div>
      </SortableContext>
    </section>
  );
}

function TaskCardContent({ task }: { task: Task }) {
  const date = getTaskDate(task);
  return (
    <>
      <div className="kanban-card-meta"><span className="mono">{task.id}</span><span className={`priority ${task.priority.toLowerCase()}`}><i />{task.priority}</span></div>
      <strong className="kanban-task-title">{task.name}</strong>
      <span className="kanban-project-label">{task.project ?? "Workspace project"}</span>
      <div className="kanban-card-members"><span className="avatar">{task.member.slice(0, 2).toUpperCase()}</span><span>{task.member}</span></div>
      <div className="kanban-card-footer">
        <span><CalendarDays size={13} />{date ? format(date, "MMM d") : "No date"}</span>
        <span><CheckSquare size={13} />{task.checklistDone ?? 0}/{task.checklistTotal ?? 0}</span>
        <span><MessageCircle size={13} />{task.comments ?? 0}</span>
        <span><Paperclip size={13} />{task.attachments ?? 0}</span>
      </div>
    </>
  );
}

function SortableTaskCard({ task, onOpen }: { task: Task; onOpen: () => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={`kanban-card ${isDragging ? "dragging" : ""}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      onClick={onOpen}
      {...attributes}
      {...listeners}
    >
      <TaskCardContent task={task} />
    </button>
  );
}

export default function KanbanBoard({
  tasks,
  onMoveTask,
  onAddTask,
  onTaskOpen,
}: {
  tasks: Task[];
  onMoveTask: (taskId: string, status: TaskStatus, overTaskId?: string) => void;
  onAddTask: (status: TaskStatus) => void;
  onTaskOpen: (task: Task) => void;
}) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveTask(tasks.find((task) => task.id === String(active.id)) ?? null);
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveTask(null);
    if (!over) return;

    const task = tasks.find((item) => item.id === String(active.id));
    if (!task) return;
    const overId = String(over.id);
    const overTask = tasks.find((item) => item.id === overId);
    const columnId = overId.startsWith("column:") ? overId.slice(7) : undefined;
    const destination = kanbanColumns.find((item) =>
      item.status === (overTask?.status ?? columnId) ||
      Boolean(item.legacy?.includes(overTask?.status as TaskStatus)),
    );

    if (!destination) return;
    const targetStatus = destination.status;
    if (isInColumn(task, targetStatus) && !overTask) return;

    onMoveTask(task.id, targetStatus, overTask?.id);
    setAnnouncement(`${task.name} moved to ${destination.label}`);
    window.setTimeout(() => setAnnouncement(""), 3000);
  };

  return (
    <div className="kanban-board-wrap">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveTask(null)}
      >
        <div className="kanban-board">
          {kanbanColumns.map((column) => (
            <KanbanColumn
              key={column.status}
              column={column}
              tasks={tasks.filter((task) => isInColumn(task, column.status))}
              onAddTask={onAddTask}
              onTaskOpen={onTaskOpen}
            />
          ))}
        </div>
        <DragOverlay>
          {activeTask && <div className="kanban-card drag-overlay"><TaskCardContent task={activeTask} /></div>}
        </DragOverlay>
      </DndContext>
      <div className="sr-only" aria-live="polite">{announcement}</div>
    </div>
  );
}
