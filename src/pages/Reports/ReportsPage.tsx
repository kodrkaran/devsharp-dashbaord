import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import PageHeading from "../../components/ui/PageHeading";

const reportData = [
  { month: "Jan", completed: 38, pending: 22 },
  { month: "Feb", completed: 44, pending: 26 },
  { month: "Mar", completed: 41, pending: 20 },
  { month: "Apr", completed: 57, pending: 31 },
];

export default function ReportsPage() {
  return (
    <>
      <PageHeading
        title="Reports"
        subtitle="Track delivery velocity, capacity, and team performance."
      />
      <section className="report-grid">
        <article className="card report-stat featured">
          <span>Delivery velocity</span><strong>94.2%</strong><small>+5.4% this month</small>
        </article>
        <article className="card report-stat">
          <span>On-time completion</span><strong>87%</strong><small className="positive">+3% this month</small>
        </article>
        <article className="card report-stat">
          <span>Team utilization</span><strong>78%</strong><small>142h assigned</small>
        </article>
        <article className="card report-chart">
          <div className="card-head">
            <div><h2>Task performance</h2><p>Monthly completion trend</p></div>
            <span className="tag">Monthly</span>
          </div>
          <div className="chart-wrap report-chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData}>
                <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "var(--text-muted)" }} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="pending" fill="var(--accent)" radius={[5, 5, 2, 2]} />
                <Bar dataKey="completed" fill="var(--chart-secondary)" radius={[5, 5, 2, 2]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>
    </>
  );
}
