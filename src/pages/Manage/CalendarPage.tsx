import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import PageHeading from "../../components/ui/PageHeading";
import TaskCalendar from "../../components/tasks/TaskCalendar";
import TaskDetailsDialog from "../../components/tasks/TaskDetailsDialog";
import type { Task } from "../../types/task";
import type { WorkspaceContext } from "../../types/workspace";

export default function CalendarPage() {
  const { tasks, updateTask } = useOutletContext<WorkspaceContext>();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  return (
    <>
      <PageHeading
        title="Calendar"
        subtitle="Plan around task deadlines and project milestones."
      />
      <TaskCalendar tasks={tasks} onTaskOpen={setSelectedTask} />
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
