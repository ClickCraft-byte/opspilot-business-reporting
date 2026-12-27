
import { useState } from "react";
import ChartCard from "../components/ChartCard";
import { revenueData, expenseBreakdown } from "../data/demoData";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function Analytics() {
  const [period, setPeriod] = useState("12 months");
  const colors = ["#8172f4", "#39c6a5", "#e8a65a", "#5c9ee8"];
  return <>
    <div className="welcome-row"><div><span className="eyebrow">BUSINESS INTELLIGENCE</span><h1>Analytics</h1><p>Explore trends and understand business performance.</p></div><select className="period-select" value={period} onChange={e => setPeriod(e.target.value)}><option>12 months</option><option>6 months</option><option>3 months</option></select></div>
    <div className="stat-grid compact-stats"><div className="mini-stat"><span>Average monthly revenue</span><b>₹32,600</b><small>↑ 12.8% growth</small></div><div className="mini-stat"><span>Average expenses</span><b>₹14,100</b><small>↓ 3.2% cost ratio</small></div><div className="mini-stat"><span>Revenue per customer</span><b>₹3,645</b><small>↑ 6.4% growth</small></div></div>
    <div className="dashboard-grid"><ChartCard title="Revenue vs expenses" subtitle={`Monthly comparison · ${period}`} data={revenueData.slice(period === "3 months" ? -3 : period === "6 months" ? -6 : 0)} type="bar" />
      <section className="panel"><div className="panel-heading"><div><h3>Expense distribution</h3><p>Share by category</p></div></div><div className="pie-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={expenseBreakdown} dataKey="value" nameKey="name" innerRadius={62} outerRadius={90} paddingAngle={4}>{expenseBreakdown.map((x, i) => <Cell key={x.name} fill={colors[i]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div><div className="pie-legend">{expenseBreakdown.map((x, i) => <div key={x.name}><span><i style={{ background: colors[i] }} />{x.name}</span><b>{x.value}%</b></div>)}</div></section>
    </div>
    <section className="panel insight-panel"><span className="insight-spark">✦</span><div><h3>Business insights</h3><p>Sample analysis: revenue shows an upward trend in the selected period. Technology and marketing represent 60% of the sample expense mix. Consider reviewing these categories regularly.</p></div></section>
  </>;
}
