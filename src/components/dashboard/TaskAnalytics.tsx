import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const chartData = [
  { month: "Jan", completed: 42, pending: 28 },
  { month: "Feb", completed: 48, pending: 31 },
  { month: "Mar", completed: 38, pending: 34 },
  { month: "Apr", completed: 52, pending: 29 },
  { month: "May", completed: 45, pending: 38 },
  { month: "Jun", completed: 58, pending: 36 },
  { month: "Jul", completed: 62, pending: 41 },
  { month: "Aug", completed: 54, pending: 32 },
];

export default function TaskAnalytics() {
  return (
    <article className="card analytics-card">
      <div className="card-head analytics-head">
        <div>
          <h2>Monthly Task Analytics</h2>
          <p>Completed vs assigned tasks</p>
        </div>
      </div>
      <div className="chart-legend">
        <span><i className="coral-dot" />Assigned</span>
        <span><i className="dark-dot" />Done</span>
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={3} barCategoryGap={20}>
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "var(--text-muted)" }}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: "#F8F8F7" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid var(--border)",
                fontSize: 12,
                background: "var(--surface-elevated)",
                color: "var(--text-primary)",
              }}
            />
            <Bar dataKey="pending" fill="var(--accent)" radius={[5, 5, 2, 2]} />
            <Bar dataKey="completed" fill="var(--chart-secondary)" radius={[5, 5, 2, 2]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
