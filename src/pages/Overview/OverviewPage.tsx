import {
  Activity,
  CheckCircle2,
  Clock3,
  Folder,
  Plus,
} from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import { isBefore, startOfToday } from "date-fns";
import TaskAnalytics from "../../components/dashboard/TaskAnalytics";
import TasksTable, { TableTools } from "../../components/tasks/TasksTable";
import PageHeading from "../../components/ui/PageHeading";
import type { WorkspaceContext } from "../../types/workspace";
import { getTaskDate } from "../../lib/taskDates";

export default function OverviewPage() {
  const { tasks, openCreateTask } = useOutletContext<WorkspaceContext>();
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;
  const inProgressTasks = tasks.filter((task) => task.status === "In Progress").length;
  const reviewTasks = tasks.filter((task) =>
    task.status === "In Review" || task.status === "Awaiting Review",
  ).length;
  const overdueTasks = tasks.filter((task) => {
    const date = getTaskDate(task);
    return date ? isBefore(date, startOfToday()) && task.status !== "Completed" : false;
  }).length;

  return (
    <>
      <PageHeading
        title="Good morning, Karan"
        subtitle="Stay on top of your team's tasks, monitor progress, and review deliverables."
      />
      <section className="overview-grid">
        <article className="card total-card">
          <div className="card-head">
            <span>Total Tasks</span>
            <span className="tag">Q4 Sprint</span>
          </div>
          <div className="metric-row">
            <strong>{tasks.length}</strong>
            <span className="change positive">+12% vs last month</span>
          </div>
          <div className="action-row">
            <button className="button primary" onClick={() => openCreateTask()}>
              <Plus size={16} /> Create Task
            </button>
            <Link className="button secondary" to="/tasks">Assign Work</Link>
          </div>
          <div className="queue-section">
            <div className="subhead">
              <strong>Task queues</strong>
              <span>3 active queues</span>
            </div>
            <div className="queue-grid">
              <div><span>Active</span><strong>{inProgressTasks}</strong><small>On track</small></div>
              <div><span>Done</span><strong>{completedTasks}</strong><small>Verified</small></div>
              <div><span>Overdue</span><strong>{overdueTasks}</strong><small className="danger-text">Action</small></div>
            </div>
          </div>
        </article>

        <section className="kpi-grid">
          <article className="card kpi featured">
            <div className="kpi-head"><span>Awaiting Review</span><CheckCircle2 size={18} /></div>
            <strong>{reviewTasks}</strong><small>In review</small>
          </article>
          <article className="card kpi">
            <div className="kpi-head"><span>Overdue Tasks</span><Clock3 size={18} /></div>
            <strong>{overdueTasks}</strong><small className="danger-text">Needs attention</small>
          </article>
          <article className="card kpi">
            <div className="kpi-head"><span>Productivity</span><Activity size={18} /></div>
            <strong>94.2%</strong><small className="positive">+5.4% this month</small>
          </article>
          <article className="card kpi">
            <div className="kpi-head"><span>Active Projects</span><Folder size={18} /></div>
            <strong>5</strong><small className="positive">4 on schedule</small>
          </article>
        </section>

        <TaskAnalytics />

        <div className="lower-left">
          <article className="card workload-card">
            <div className="card-head"><h2>Team Workload</h2><span>78% allocated</span></div>
            <div className="progress"><span style={{ width: "78%" }} /></div>
            <div className="progress-caption"><span>142h assigned</span><span>182h capacity</span></div>
          </article>
          <article className="card deadlines-card">
            <div className="card-head">
              <h2>Upcoming Deadlines</h2>
              <button className="mini-button" onClick={() => openCreateTask()}><Plus size={14} /> Add</button>
            </div>
            <div className="deadline-grid">
              <div className="deadline dark"><span className="deadline-tag">Due Today</span><strong>Checkout API</strong><small>Rahul · 5:00 PM</small></div>
              <div className="deadline coral"><span className="deadline-tag">In Review</span><strong>Brand Deck</strong><small>Priya · Dec 22</small></div>
            </div>
          </article>
        </div>

        <article className="card activity-card">
          <div className="card-head">
            <h2>Recent Activity</h2>
            <TableTools />
          </div>
          <TasksTable tasks={tasks.slice(0, 5)} compact />
        </article>
      </section>
    </>
  );
}
