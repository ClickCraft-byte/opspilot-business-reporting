
import { Target, TrendingUp } from "lucide-react";
import { kpis } from "../data/demoData";

export default function KPI() {
  return <>
    <div className="welcome-row"><div><span className="eyebrow">PERFORMANCE MANAGEMENT</span><h1>KPI Monitor</h1><p>Monitor targets and track business performance.</p></div><span className="live-tag">SAMPLE SCORECARD</span></div>
    <div className="stat-grid compact-stats"><div className="mini-stat"><span>KPIs tracked</span><b>04</b></div><div className="mini-stat"><span>Targets on track</span><b>03</b></div><div className="mini-stat"><span>Overall performance</span><b>86%</b></div></div>
    <div className="kpi-grid">{kpis.map((k, i) => <section className="panel kpi-card" key={k.name}><div className="kpi-top"><div className="stat-icon"><Target size={18} /></div><span className="trend-positive"><TrendingUp size={14} /> {k.trend}</span></div><p>{k.name}</p><div className="kpi-value">{k.value}</div><div className="kpi-target">Target: {k.target}</div><div className="progress-track large"><i style={{ width: `${k.progress}%` }} /></div><div className="kpi-footer"><span>Target completion</span><b>{k.progress}%</b></div></section>)}</div>
    <section className="panel insight-panel"><span className="insight-spark">✦</span><div><h3>How to read this scorecard</h3><p>These sample KPIs illustrate how a business can track revenue, customer acquisition, retention and profitability. Values are illustrative demo data, not actual business measurements.</p></div></section>
  </>;
}
