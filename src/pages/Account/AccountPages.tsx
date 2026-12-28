import { useState } from "react";
import { FileText, ListChecks, LogOut, Users } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import PageHeading from "../../components/ui/PageHeading";
import StatusBadge from "../../components/ui/StatusBadge";
import CustomSelect from "../../components/ui/CustomSelect";
import CustomSwitch from "../../components/ui/CustomSwitch";
import CustomTextInput from "../../components/ui/CustomTextInput";
import CustomSearchInput from "../../components/ui/CustomSearchInput";
import type { Task } from "../../types/task";
import type { WorkspaceContext } from "../../types/workspace";

function PlaceholderPage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <PageHeading title={title} subtitle={subtitle} />
      <article className="card empty-card">
        <span><Users size={24} /></span>
        <h2>{title}</h2>
        <p>This workspace section follows the same DEVHSARP visual system.</p>
      </article>
    </>
  );
}

export default function AccountPage() {
  return (
    <>
      <PageHeading title="Account" subtitle="Manage your profile, role, and workspace preferences." />
      <section className="settings-grid">
        <article className="card settings-card">
          <h2>Workspace details</h2>
          <label>Workspace name<CustomTextInput defaultValue="DEVHSARP" /></label>
          <div className="settings-field">
            <span>Default timezone</span>
            <CustomSelect defaultValue="IST" ariaLabel="Default timezone" options={[{ value: "IST", label: "IST" }, { value: "UTC", label: "UTC" }, { value: "EST", label: "EST" }]} />
          </div>
          <button className="button primary">Save Changes</button>
        </article>
        <article className="card settings-card">
          <h2>Notifications</h2>
          {["Task assignments", "Deadline reminders", "Review requests"].map((item) => (
            <CustomSwitch className="toggle-row" key={item} defaultChecked label={item} />
          ))}
        </article>
      </section>
    </>
  );
}

export function MessagesPage() {
  const messages = [
    ["Priya Kapoor", "Updated the Mobile Application task", "09:42 AM"],
    ["Rahul Shah", "Checkout API is ready for review", "09:15 AM"],
    ["Aman Mehta", "QA notes were added to the website", "Yesterday"],
  ];

  return (
    <>
      <PageHeading title="Messages" subtitle="Project conversations and team updates." />
      <article className="card message-card">
        {messages.map(([name, message, time]) => (
          <div className="message-row" key={name}>
            <span className="avatar">{name.split(" ").map((part) => part[0]).join("")}</span>
            <div><strong>{name}</strong><p>{message}</p></div>
            <small>{time}</small>
          </div>
        ))}
      </article>
    </>
  );
}

export function ResourcesPage() {
  const resources = [
    ["Checkout API Spec v2.4.pdf", "Mobile Application", "Rahul", "Completed"],
    ["Brand Guidelines.fig", "Brand System", "Priya", "Awaiting Review"],
    ["Sprint Planning.xlsx", "Website Refresh", "Karan", "Pending"],
  ] as const;

  return (
    <>
      <PageHeading title="Resources" subtitle="Project documents, templates, and shared files." />
      <article className="card resources-card">
        {resources.map(([name, project, owner, status]) => (
          <div className="resource-row" key={name}>
            <span className="resource-icon"><FileText size={18} /></span>
            <div><strong>{name}</strong><p>{project}</p></div>
            <span>{owner}</span>
            <StatusBadge status={status} />
          </div>
        ))}
      </article>
    </>
  );
}

export function NotificationsPage() {
  const notifications = [
    ["Brand deck revisions", "Priya submitted a deliverable for review", "12 min"],
    ["Checkout API", "Rahul updated the task status", "38 min"],
    ["New team member", "Aman Mehta joined the workspace", "2 hr"],
  ];

  return (
    <>
      <PageHeading title="Notifications" subtitle="You have 3 updates that need your attention." />
      <section className="notification-list">
        {notifications.map(([title, detail, time]) => (
          <article className="card notification-item" key={title}>
            <span className="notification-dot" />
            <div><strong>{title}</strong><p>{detail}</p></div>
            <small>{time}</small>
          </article>
        ))}
      </section>
    </>
  );
}

export function SearchPage() {
  const { tasks } = useOutletContext<WorkspaceContext>();
  const [query, setQuery] = useState("");
  const matches = tasks.filter((task) =>
    `${task.name} ${task.member} ${task.id}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <PageHeading title="Search" subtitle="Find tasks, people, projects, and resources." />
      <article className="card search-card">
        <label className="global-search">
          <CustomSearchInput autoFocus aria-label="Search workspace" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search workspace..." />
        </label>
        <div className="search-results">
          {matches.map((task: Task) => (
            <Link className="search-result" to="/tasks" key={task.id}>
              <span className="resource-icon"><ListChecks size={18} /></span>
              <div><strong>{task.name}</strong><p>{task.id} · {task.member}</p></div>
            </Link>
          ))}
        </div>
      </article>
    </>
  );
}

export function SupportPage() {
  return <PlaceholderPage title="Help & Support" subtitle="Find workspace guides or contact the operations team." />;
}

export function LogoutPage() {
  return (
    <>
      <PageHeading title="Session" subtitle="Your local workspace session." />
      <article className="card logout-card">
        <span><LogOut size={24} /></span>
        <h2>Ready to leave?</h2>
        <p>Frontend demo data remains saved locally.</p>
        <Link className="button primary" to="/overview">Continue to workspace</Link>
      </article>
    </>
  );
}
