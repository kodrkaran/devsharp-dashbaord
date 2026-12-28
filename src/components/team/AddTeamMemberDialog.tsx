import { useState, type FormEvent } from "react";
import CustomDialog from "../ui/CustomDialog";
import CustomRadio from "../ui/CustomRadio";
import CustomSelect from "../ui/CustomSelect";
import CustomTextInput from "../ui/CustomTextInput";
import type { TeamMember } from "../../types/team";

const roles = [
  "Product Designer",
  "Frontend Engineer",
  "QA Engineer",
  "Project Lead",
  "Product Analyst",
];

export default function AddTeamMemberDialog({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (member: TeamMember) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [availability, setAvailability] = useState("Available");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onAdd({
      id: `USR-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role,
      availability,
      tasks: 0,
      completion: 0,
    });
    setName("");
    setEmail("");
  };

  return (
    <CustomDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title="Add team member"
      description="Invite a teammate to collaborate in this workspace."
    >
      <form className="modal-form" onSubmit={submit}>
        <label>
          Full name
          <CustomTextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex Morgan" required />
        </label>
        <label>
          Email address
          <CustomTextInput type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="alex@company.com" required />
        </label>
        <label>
          Role
          <CustomSelect value={role} onValueChange={setRole} options={roles.map((value) => ({ value, label: value }))} />
        </label>
        <div className="form-field">
          <span>Availability</span>
          <CustomRadio
            value={availability}
            onValueChange={setAvailability}
            options={[
              { value: "Available", label: "Available" },
              { value: "Focus time", label: "Focus time" },
            ]}
          />
        </div>
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button primary">Add member</button>
        </div>
      </form>
    </CustomDialog>
  );
}
