
import { useState } from "react";
import { Workflow, Plus, Play, Pause, Clock3 } from "lucide-react";

const initial = [
  { id: 1, name: "Weekly revenue summary", detail: "Prepare a weekly revenue overview", frequency: "Every Monday", active: true },
  { id: 2, name: "Expense threshold alert", detail: "Flag expenses above a chosen limit", frequency: "When triggered", active: true },
  { id: 3, name: "Monthly KPI snapshot", detail: "Prepare a monthly KPI summary", frequency: "1st of every month", active: false }
];

export default function Automations() {
  const [flows, setFlows] = useState(initial);
  const [notice, setNotice] = useState("");

  function toggle(id) {
    setFlows(flows.map(f => f.id === id ? { ...f, active: !f.active } : f));
    setNotice("Demo workflow setting updated. No automation was executed.");
  }

  return <>
    <div className="welcome-row"><div><span className="eyebrow">WORKFLOW STUDIO</span><h1>Automations</h1><p>Explore example workflows for routine reporting tasks.</p></div><button className="primary-btn" onClick={() => setNotice("Workflow builder is a demo preview. Real execution can be added later.")}><Plus size={16} /> New workflow</button></div>
    {notice && <div className="notice-bar">{notice}<button onClick={() => setNotice("")}>×</button></div>}
    <div className="stat-grid compact-stats"><div className="mini-stat"><span>Workflows</span><b>{flows.length}</b></div><div className="mini-stat"><span>Enabled in demo</span><b>{flows.filter(f => f.active).length}</b></div><div className="mini-stat"><span>Executions</span><b>—</b><small>Not connected</small></div></div>
    <section className="panel table-panel"><div className="panel-heading"><div><h3>Workflow library</h3><p>Toggle the example workflow states</p></div><span className="live-tag">DEMO MODE</span></div>
      {flows.map(f => <div className="workflow-row" key={f.id}><div className="workflow-icon"><Workflow /></div><div className="workflow-info"><b>{f.name}</b><p>{f.detail}</p><small><Clock3 size={13} /> {f.frequency}</small></div><span className={`status ${f.active ? "paid" : "pending"}`}>{f.active ? "Enabled" : "Paused"}</span><button className="secondary-btn small-btn" onClick={() => toggle(f.id)}>{f.active ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Enable</>}</button></div>)}
    </section>
    <p className="bottom-note">Workflow toggles only change the demo interface. No emails, scheduled tasks or background processes are running.</p>
  </>;
}
