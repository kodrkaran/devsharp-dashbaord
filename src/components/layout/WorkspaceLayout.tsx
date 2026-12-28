import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Bell,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Info,
  LogOut,
  Search,
} from "lucide-react";
import CreateTaskModal from "../ui/CreateTaskModal";
import { railNavigation, topNavigation } from "../../lib/navigation";
import { useTasks } from "../../hooks/useTasks";
import type { WorkspaceContext } from "../../types/workspace";
import CustomTooltip from "../ui/CustomTooltip";
import type { TaskStatus } from "../../types/task";

export default function WorkspaceLayout() {
  const [createTaskOpen, setCreateTaskOpen] = useState(false);
  const [createTaskStatus, setCreateTaskStatus] = useState<TaskStatus>("Pending");
  const { tasks, addTask, updateTask, moveTask } = useTasks();
  const location = useLocation();

  const context: WorkspaceContext = {
    tasks,
    openCreateTask: (status = "Pending") => {
      setCreateTaskStatus(status);
      setCreateTaskOpen(true);
    },
    updateTask,
    moveTask,
  };

  return (
    <div className="app">
      <div className="workspace-shell">
        <header className="top-nav">
          <Link className="brand" to="/overview">
            <span className="brand-mark">
              <CheckCircle2 size={18} />
            </span>
            <span className="brand-copy">
              <strong>DEVHSARP</strong>
              <small>Workspace</small>
            </span>
          </Link>
          <nav className="top-pill" aria-label="Primary navigation">
            {topNavigation.map(([path, label]) => (
              <Link
                key={path}
                className={
                  location.pathname === `/${path}`
                    ? "nav-link active"
                    : "nav-link"
                }
                to={`/${path}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="top-actions">
            <Link className="icon-button" to="/search" aria-label="Search">
              <Search size={18} />
            </Link>
            <Link
              className="icon-button has-alert"
              to="/notifications"
              aria-label="Notifications"
            >
              <Bell size={18} />
            </Link>
            <Link
              className="icon-button desktop-help"
              to="/help"
              aria-label="Help"
            >
              <Info size={18} />
            </Link>
            <Link className="profile-pill" to="/account">
              <span className="avatar">KR</span>
              <span className="profile-copy">
                <strong>Karan</strong>
                <small>Owner</small>
              </span>
              <ChevronDown size={15} />
            </Link>
          </div>
        </header>

        <div className="workspace-body">
          <aside className="vertical-rail">
            <nav className="rail-group" aria-label="Workspace navigation">
              {railNavigation.map(([path, Icon, label]) => (
                <CustomTooltip key={path} content={label}>
                  <Link
                    className={
                      location.pathname === `/${path}`
                        ? "rail-button active"
                        : "rail-button"
                    }
                    to={`/${path}`}
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </Link>
                </CustomTooltip>
              ))}
            </nav>
            <div className="rail-group rail-bottom">
              <Link
                className="rail-button"
                to="/help"
                title="Help & Support"
                aria-label="Help & Support"
              >
                <HelpCircle size={18} />
              </Link>
              <Link
                className="rail-button"
                to="/logout"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut size={18} />
              </Link>
            </div>
          </aside>
          <main className="content">
            <Outlet context={context} />
          </main>
        </div>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {railNavigation.slice(0, 5).map(([path, Icon, label]) => (
          <Link
            key={path}
            to={`/${path}`}
            className={
              location.pathname === `/${path}`
                ? "mobile-link active"
                : "mobile-link"
            }
            aria-label={label}
          >
            <Icon size={19} />
            <span>{label === "Dashboard" ? "Home" : label}</span>
          </Link>
        ))}
      </nav>
      <CreateTaskModal
        open={createTaskOpen}
        defaultStatus={createTaskStatus}
        onClose={() => setCreateTaskOpen(false)}
        onCreate={(task) => {
          addTask(task);
          setCreateTaskOpen(false);
        }}
      />
    </div>
  );
}
