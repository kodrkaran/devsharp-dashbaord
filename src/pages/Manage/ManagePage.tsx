import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import PageHeading from "../../components/ui/PageHeading";
import CustomSelect from "../../components/ui/CustomSelect";
import CustomSearchInput from "../../components/ui/CustomSearchInput";
import TasksTable from "../../components/tasks/TasksTable";
import KanbanBoard from "../../components/tasks/KanbanBoard";
import TaskCalendar from "../../components/tasks/TaskCalendar";
import TaskDetailsDialog from "../../components/tasks/TaskDetailsDialog";
import type { Task, TaskStatus } from "../../types/task";
import type { WorkspaceContext } from "../../types/workspace";

type TaskView = "List" | "Kanban" | "Calendar";

const viewOptions: TaskView[] = ["List", "Kanban", "Calendar"];

function getTaskColumnStatus(status: TaskStatus) {
  if (status === "Pending") return "Backlog";
  if (status === "Awaiting Review") return "In Review";
  return status;
}

export default function ManagePage() {
  const { tasks, openCreateTask, updateTask, moveTask } =
    useOutletContext<WorkspaceContext>();
  const [view, setViewState] = useState<TaskView>(() => {
    const saved = localStorage.getItem("devhsarp_task_view");
    return viewOptions.find((option) => option === saved) ?? "List";
  });
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All tasks");
  const [sort, setSort] = useState("Recently updated");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const reduceMotion = useReducedMotion();
  const pageSize = 8;

  const setView = (nextView: TaskView) => {
    setViewState(nextView);
    localStorage.setItem("devhsarp_task_view", nextView);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesText = `${task.name} ${task.member} ${task.id} ${task.project ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesStatus =
      filter === "All tasks" ||
      getTaskColumnStatus(task.status) === filter;
    return matchesText && matchesStatus;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sort === "Task name") return a.name.localeCompare(b.name);
    if (sort === "Priority") {
      const rank = { High: 0, Medium: 1, Low: 2 };
      return rank[a.priority] - rank[b.priority];
    }
    return tasks.indexOf(a) - tasks.indexOf(b);
  });

  const pageCount = Math.max(1, Math.ceil(sortedTasks.length / pageSize));
  const pageTasks = sortedTasks.slice(page * pageSize, (page + 1) * pageSize);
  const selectedVisible = pageTasks.filter((task) => selectedIds.includes(task.id));

  const markSelectedComplete = () => {
    selectedVisible.forEach((task) => updateTask(task.id, { status: "Completed" }));
    setSelectedIds([]);
  };

  const openTask = (task: Task) => setSelectedTask(task);

  return (
    <>
      <PageHeading
        title="Tasks"
        subtitle="Track, filter, and review deliverables across all projects."
        action={
          <button className="button primary" onClick={() => openCreateTask()}>
            <Plus size={16} /> Create Task
          </button>
        }
      />
      <section className="status-cards">
        {[
          { label: "In Progress", value: tasks.filter((task) => task.status === "In Progress").length, detail: "Active work" },
          { label: "Awaiting Review", value: tasks.filter((task) => ["In Review", "Awaiting Review"].includes(task.status)).length, detail: "Needs attention" },
          { label: "Completed", value: tasks.filter((task) => task.status === "Completed").length, detail: "Verified" },
          { label: "Backlog", value: tasks.filter((task) => ["Backlog", "Pending", "To Do"].includes(task.status)).length, detail: "Ready to start" },
        ].map((item) => (
          <article className="card status-card" key={item.label}>
            <span>{item.label}</span><strong>{item.value}</strong><small>{item.detail}</small>
          </article>
        ))}
      </section>
      <article className="card list-card">
        <div className="task-workspace-toolbar">
          <div className="segmented task-view-switch" role="tablist" aria-label="Task view">
            {viewOptions.map((item) => (
              <button
                type="button"
                role="tab"
                aria-selected={view === item}
                key={item}
                className={view === item ? "active" : ""}
                onClick={() => setView(item)}
              >
                {view === item && (
                  <motion.span
                    className="segmented-indicator"
                    layoutId="task-view-indicator"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", duration: 0.5, bounce: 0.2 }
                    }
                  />
                )}
                <span className="segmented-label">{item}</span>
              </button>
            ))}
          </div>
          <div className="task-filter-tools">
            <CustomSearchInput
              aria-label="Search tasks"
              placeholder="Search tasks"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(0);
              }}
            />
            <CustomSelect
              value={filter}
              onValueChange={(next) => {
                setFilter(next);
                setPage(0);
              }}
              ariaLabel="Filter by status"
              options={[
                { value: "All tasks", label: "All tasks" },
                { value: "Backlog", label: "Backlog" },
                { value: "To Do", label: "To Do" },
                { value: "In Progress", label: "In Progress" },
                { value: "On Hold", label: "On Hold" },
                { value: "In Review", label: "In Review" },
                { value: "Revision Required", label: "Revision Required" },
                { value: "Completed", label: "Completed" },
              ]}
            />
            <CustomSelect
              value={sort}
              onValueChange={setSort}
              ariaLabel="Sort tasks"
              options={[
                { value: "Recently updated", label: "Recently updated" },
                { value: "Task name", label: "Task name" },
                { value: "Priority", label: "Priority" },
              ]}
            />
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            className="task-view-panel"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.2, ease: "easeOut" }}
          >
            {view === "List" && (
              <>
                {selectedVisible.length > 0 && (
                  <div className="bulk-actions">
                    <span>{selectedVisible.length} selected</span>
                    <button className="button secondary" onClick={markSelectedComplete}>
                      <Check size={15} /> Mark complete
                    </button>
                    <button className="bulk-clear" onClick={() => setSelectedIds([])}>Clear</button>
                  </div>
                )}
                {pageTasks.length ? (
                  <TasksTable
                    tasks={pageTasks}
                    selectedIds={selectedIds}
                    onSelectionChange={setSelectedIds}
                    onTaskOpen={openTask}
                  />
                ) : (
                  <div className="table-empty-state">
                    <h2>No tasks found</h2>
                    <p>Try changing your search or filters, or create a new task.</p>
                    <button className="button primary" onClick={() => openCreateTask()}><Plus size={15} /> Create Task</button>
                  </div>
                )}
                <footer className="table-pagination">
                  <span>{sortedTasks.length ? `Showing ${page * pageSize + 1}–${Math.min((page + 1) * pageSize, sortedTasks.length)} of ${sortedTasks.length}` : "No results"}</span>
                  <div>
                    <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => setPage((current) => Math.max(0, current - 1))}><ChevronLeft size={16} /></button>
                    <button type="button" aria-label="Next page" disabled={page + 1 >= pageCount} onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}><ChevronRight size={16} /></button>
                  </div>
                </footer>
              </>
            )}
            {view === "Kanban" && (
              <KanbanBoard
                tasks={sortedTasks}
                onMoveTask={moveTask}
                onAddTask={openCreateTask}
                onTaskOpen={openTask}
              />
            )}
            {view === "Calendar" && (
              <TaskCalendar tasks={sortedTasks} onTaskOpen={openTask} />
            )}
          </motion.div>
        </AnimatePresence>
      </article>
      <TaskDetailsDialog
        task={selectedTask}
        open={selectedTask !== null}
        onClose={() => setSelectedTask(null)}
        onSave={(updates) => {
          if (selectedTask) updateTask(selectedTask.id, updates);
        }}
      />
    </>
  );
}
