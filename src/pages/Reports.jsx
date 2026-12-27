
import { useState } from "react";
import { FileText, Plus, Download, Trash2 } from "lucide-react";
import Modal from "../components/Modal";

const templates = [
  ["Revenue Summary", "Financial", "Revenue, growth and income trends"],
  ["Sales Performance", "Sales", "Sales volume and customer performance"],
  ["Expense Analysis", "Financial", "Operating costs and expense categories"],
  ["Customer Overview", "Customers", "Customer activity and retention"]
];

export default function Reports({ reports, setReports }) {
  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState("Financial");

  function createReport() {
    if (!name.trim()) return;
    setReports([{ id: Date.now(), name, type, date: new Date().toLocaleDateString(), format: "CSV" }, ...reports]);
    setName("");
    setModal(false);
  }

  function download(report) {
    const content = `Report,${report.name}\nType,${report.type}\nCreated,${report.date}\nData,Demo data only`;
    const blob = new Blob([content], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.name.replaceAll(" ", "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return <>
    <div className="welcome-row"><div><span className="eyebrow">REPORT CENTER</span><h1>Reports</h1><p>Create, manage and export business reports.</p></div><button className="primary-btn" onClick={() => setModal(true)}><Plus size={16} /> Create report</button></div>
    <div className="template-grid">{templates.map(([title, category, desc]) => <div className="template-card" key={title}><div className="template-icon"><FileText /></div><span className="eyebrow">{category}</span><h3>{title}</h3><p>{desc}</p><button className="text-btn" onClick={() => { setName(title); setType(category); setModal(true); }}>Use template →</button></div>)}</div>
    <section className="panel table-panel"><div className="panel-heading"><div><h3>Report library</h3><p>{reports.length} saved reports</p></div></div>
      {reports.map(r => <div className="report-row" key={r.id}><div className="report-file"><FileText size={19} /></div><div className="report-info"><b>{r.name}</b><small>{r.type} · {r.date} · {r.format}</small></div><button className="icon-btn" title="Download CSV" onClick={() => download(r)}><Download size={17} /></button><button className="icon-btn danger" title="Delete report" onClick={() => setReports(reports.filter(x => x.id !== r.id))}><Trash2 size={17} /></button></div>)}
      {!reports.length && <p className="empty-cell">No reports yet. Create your first report.</p>}
    </section>
    {modal && <Modal title="Create a report" onClose={() => setModal(false)}><div className="form-stack"><label>Report name<input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Monthly revenue" /></label><label>Report category<select value={type} onChange={e => setType(e.target.value)}><option>Financial</option><option>Sales</option><option>Customers</option><option>Operations</option></select></label><p className="form-hint">This creates a demo report entry. Exported CSV files contain sample information.</p><button className="primary-btn full-btn" onClick={createReport}>Create report</button></div></Modal>}
  </>;
}
