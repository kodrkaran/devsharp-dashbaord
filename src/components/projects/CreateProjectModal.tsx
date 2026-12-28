import { useState, type FormEvent } from "react";
import { format } from "date-fns";
import CustomDialog from "../ui/CustomDialog";
import CustomFileUpload from "../ui/CustomFileUpload";
import DatePicker from "../ui/DatePicker";
import MultiSelect from "../ui/MultiSelect";
import CustomTextInput from "../ui/CustomTextInput";
import CustomTextarea from "../ui/CustomTextarea";
import type { NewProject } from "../../types/project";

const members = [
  { value: "Karan", label: "Karan Rao", avatar: "KR", role: "Workspace Owner" },
  { value: "Priya", label: "Priya Kapoor", avatar: "PK", role: "Product Designer" },
  { value: "Rahul", label: "Rahul Shah", avatar: "RS", role: "Frontend Engineer" },
  { value: "Aman", label: "Aman Mehta", avatar: "AM", role: "QA Engineer" },
  { value: "Neha", label: "Neha Rao", avatar: "NR", role: "Product Analyst" },
  { value: "Arjun", label: "Arjun Mehta", avatar: "AM", role: "Project Lead" },
];

type CreateProjectModalProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (project: NewProject) => void;
};

export default function CreateProjectModal({
  open,
  onClose,
  onCreate,
}: CreateProjectModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [teamMembers, setTeamMembers] = useState<string[]>([]);
  const [deadline, setDeadline] = useState<Date | undefined>(new Date(2026, 11, 28));
  const [files, setFiles] = useState<File[]>([]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const projectName = name.trim();
    if (!projectName) return;

    onCreate({
      name: projectName,
      description: description.trim(),
      progress: 0,
      deadline: deadline ? format(deadline, "MMM d") : "No deadline",
      tasks: 0,
      tone: "coral",
      members: teamMembers,
    });
    setName("");
    setDescription("");
    setTeamMembers([]);
    setFiles([]);
  };

  return (
    <CustomDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title="Create Project"
      description="Set up a project and invite the right people."
    >
      <form className="modal-form" onSubmit={submit}>
        <label>
          Project name
          <CustomTextInput
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Mobile app refresh"
            autoFocus
            required
          />
        </label>
        <label>
          Description
          <CustomTextarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What is this project about?"
            rows={3}
          />
        </label>
        <div className="form-field">
          <span>Project members</span>
          <MultiSelect
            options={members}
            value={teamMembers}
            onValueChange={setTeamMembers}
            placeholder="Choose team members"
          />
        </div>
        <div className="form-field">
          <span>Deadline</span>
          <DatePicker value={deadline} onValueChange={setDeadline} />
        </div>
        <div className="form-field">
          <span>Project files</span>
          <CustomFileUpload multiple onFilesChange={setFiles} />
          {files.length > 0 && <small className="form-helper">{files.length} file(s) selected for this session</small>}
        </div>
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button primary">Create Project</button>
        </div>
      </form>
    </CustomDialog>
  );
}
