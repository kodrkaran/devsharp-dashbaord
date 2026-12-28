import { useState, type FormEvent } from "react";
import { format } from "date-fns";
import CustomDialog from "./CustomDialog";
import CustomSelect from "./CustomSelect";
import DatePicker from "./DatePicker";
import CustomTextInput from "./CustomTextInput";
import SearchableSelect from "./SearchableSelect";
import type { NewTask, TaskStatus } from "../../types/task";

type CreateTaskModalProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (task: NewTask) => void;
  defaultStatus?: TaskStatus;
};

export default function CreateTaskModal({
  open,
  onClose,
  onCreate,
  defaultStatus = "Pending",
}: CreateTaskModalProps) {
  const [name, setName] = useState("");
  const [member, setMember] = useState("Priya");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState<Date | undefined>(new Date(2026, 11, 28));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    onCreate({
      name: trimmedName,
      member,
      priority: priority as NewTask["priority"],
      status: defaultStatus,
      date: dueDate ? format(dueDate, "dd MMM, yyyy") : "No due date",
    });
    setName("");
  };

  return (
    <CustomDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title="Create Task"
      description="Add a new deliverable to the workspace."
    >
      <form className="modal-form" onSubmit={handleSubmit}>
            <label>
              Task name
              <CustomTextInput
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Review landing page"
                autoFocus
              />
            </label>
            <div className="form-grid">
              <label>
                Assigned member
                <SearchableSelect
                  value={member}
                  onValueChange={setMember}
                  options={[
                    { value: "Priya", label: "Priya Kapoor", avatar: "PK", role: "Product Designer" },
                    { value: "Rahul", label: "Rahul Shah", avatar: "RS", role: "Frontend Engineer" },
                    { value: "Aman", label: "Aman Mehta", avatar: "AM", role: "QA Engineer" },
                    { value: "Arjun", label: "Arjun Mehta", avatar: "AM", role: "Project Lead" },
                    { value: "Neha", label: "Neha Rao", avatar: "NR", role: "Product Analyst" },
                  ]}
                  searchPlaceholder="Search team members"
                  placeholder="Choose a member"
                />
              </label>
              <label>
                Priority
                <CustomSelect
                  value={priority}
                  onValueChange={setPriority}
                  options={[
                    { value: "Low", label: "Low" },
                    { value: "Medium", label: "Medium" },
                    { value: "High", label: "High" },
                  ]}
                  ariaLabel="Priority"
                />
              </label>
            </div>
            <div className="form-field">
              <span>Due date</span>
              <DatePicker value={dueDate} onValueChange={setDueDate} />
            </div>
            <div className="modal-actions">
              <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="button primary">
                Create Task
              </button>
            </div>
      </form>
    </CustomDialog>
  );
}
