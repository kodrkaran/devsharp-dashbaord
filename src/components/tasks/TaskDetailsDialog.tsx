import { useEffect, useState, type FormEvent } from "react";
import { format } from "date-fns";
import CustomDialog from "../ui/CustomDialog";
import CustomSelect from "../ui/CustomSelect";
import DatePicker from "../ui/DatePicker";
import SearchableSelect from "../ui/SearchableSelect";
import CustomTextInput from "../ui/CustomTextInput";
import type { Task, TaskPriority, TaskStatus } from "../../types/task";
import { getTaskDate } from "../../lib/taskDates";

const members = [
  { value: "Priya", label: "Priya Kapoor", avatar: "PK", role: "Product Designer" },
  { value: "Rahul", label: "Rahul Shah", avatar: "RS", role: "Frontend Engineer" },
  { value: "Aman", label: "Aman Mehta", avatar: "AM", role: "QA Engineer" },
  { value: "Arjun", label: "Arjun Mehta", avatar: "AM", role: "Project Lead" },
  { value: "Neha", label: "Neha Rao", avatar: "NR", role: "Product Analyst" },
];

const statuses: TaskStatus[] = [
  "Backlog", "To Do", "In Progress", "On Hold", "In Review",
  "Revision Required", "Completed",
];

export default function TaskDetailsDialog({
  task,
  open,
  onClose,
  onSave,
}: {
  task: Task | null;
  open: boolean;
  onClose: () => void;
  onSave: (updates: Partial<Task>) => void;
}) {
  const [name, setName] = useState("");
  const [member, setMember] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [status, setStatus] = useState<TaskStatus>("To Do");
  const [dueDate, setDueDate] = useState<Date | undefined>();

  useEffect(() => {
    if (!task) return;
    setName(task.name);
    setMember(task.member);
    setPriority(task.priority);
    setStatus(task.status);
    setDueDate(getTaskDate(task));
  }, [task]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      member,
      priority,
      status,
      date: dueDate ? format(dueDate, "dd MMM, yyyy") : "No due date",
    });
    onClose();
  };

  return (
    <CustomDialog
      open={open && task !== null}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title="Task details"
      description={task ? `${task.id} · ${task.project ?? "Workspace task"}` : undefined}
    >
      {task && (
        <form className="modal-form" onSubmit={submit}>
          <label>
            Task name
            <CustomTextInput value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
          <div className="form-grid">
            <label>
              Assigned member
              <SearchableSelect options={members} value={member} onValueChange={setMember} />
            </label>
            <label>
              Priority
              <CustomSelect
                value={priority}
                onValueChange={(value) => setPriority(value as TaskPriority)}
                options={["Low", "Medium", "High"].map((value) => ({ value, label: value }))}
              />
            </label>
          </div>
          <label>
            Status
            <CustomSelect
              value={status}
              onValueChange={(value) => setStatus(value as TaskStatus)}
              options={statuses.map((value) => ({ value, label: value }))}
            />
          </label>
          <div className="form-field">
            <span>Due date</span>
            <DatePicker value={dueDate} onValueChange={setDueDate} />
          </div>
          <div className="modal-actions">
            <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="button primary">Save changes</button>
          </div>
        </form>
      )}
    </CustomDialog>
  );
}
