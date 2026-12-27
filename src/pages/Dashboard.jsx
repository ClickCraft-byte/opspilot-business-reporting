
import { Wallet, TrendingUp, ShoppingBag, Users, ArrowUpRight, Clock3 } from "lucide-react";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import DataTable from "../components/DataTable";
import { revenueData } from "../data/demoData";

export default function Dashboard({ sales }) {
  const recent = sales.slice(0, 5);
  const columns = [
    { key: "id", label: "INVOICE" },
    { key: "customer", label: "CUSTOMER" },
    { key: "date", label: "DATE" },
    { key: "amount", label: "AMOUNT", render: v => `₹${Number(v).toLocaleString("en-IN")}` },
    { key: "status", label: "STATUS", render: v => <span className={`status ${v.toLowerCase()}`}>{v}</span> }
  ];

  return (
    <>
      <div className="welcome-row">
        <div><span className="eyebrow">OVERVIEW</span><h1>Good morning, Admin <span>✦</span></h1><p>Here's what's happening with your business today.</p></div>
        <button className="primary-btn" onClick={() => window.print()}>Export overview <ArrowUpRight size={16} /></button>
      </div>
      <div className="stat-grid">
        <StatCard title="Total Revenue" value="₹4,68,000" change="+12.8%" detail="vs. previous period" icon={Wallet} />
        <StatCard title="Net Profit" value="₹2,76,400" change="+8.2%" detail="vs. previous period" icon={TrendingUp} />
        <StatCard title="Total Sales" value={sales.length + 124} change="+16.4%" detail="vs. previous period" icon={ShoppingBag} />
        <StatCard title="Active Customers" value="1,284" change="+6.7%" detail="vs. previous period" icon={Users} />
      </div>
      <div className="dashboard-grid">
        <ChartCard title="Revenue overview" subtitle="Revenue and expenses over the year" data={revenueData} />
        <section className="panel performance-panel">
          <div className="panel-heading"><div><h3>Performance snapshot</h3><p>Key business indicators</p></div><span className="live-tag">DEMO</span></div>
          <div className="performance-score"><div><strong>86</strong><span>/100</span></div><span className="score-label">Overall health score</span></div>
          {[
            ["Revenue growth", 82, "+12.8%"],
            ["Customer retention", 92, "92.4%"],
            ["Profit margin", 68, "58.9%"]
          ].map(([name, n, value]) => <div className="progress-row" key={name}><div><span>{name}</span><b>{value}</b></div><div className="progress-track"><i style={{ width: `${n}%` }} /></div></div>)}
          <div className="insight-note"><span>✦</span><p><b>Business insight</b><br />Revenue is trending upward. Keep monitoring operating costs.</p></div>
        </section>
      </div>
      <section className="panel table-panel">
        <div className="panel-heading"><div><h3>Recent transactions</h3><p>Your latest sales activity</p></div><span className="muted-link">View all in Sales →</span></div>
        <DataTable columns={columns} rows={recent} />
      </section>
      <div className="bottom-note"><Clock3 size={14} /> Demo workspace · Sample business data · Updated just now</div>
    </>
  );
}
