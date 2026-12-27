
import { useMemo, useState } from "react";
import { Plus, Download } from "lucide-react";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";

export default function Expenses({ expenses, setExpenses, search }) {
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Technology");
  const [amount, setAmount] = useState("");

  const filtered = useMemo(() => expenses.filter(e => `${e.title} ${e.category}`.toLowerCase().includes(search.toLowerCase())), [expenses, search]);
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  function addExpense() {
    if (!title.trim() || Number(amount) <= 0) return;
    setExpenses([{ id: `EXP-${Date.now().toString().slice(-5)}`, title, category, date: new Date().toISOString().slice(0, 10), amount: Number(amount) }, ...expenses]);
    setTitle(""); setAmount(""); setModal(false);
  }

  function exportCSV() {
    const csv = ["ID,Title,Category,Date,Amount", ...filtered.map(e => `${e.id},"${e.title}",${e.category},${e.date},${e.amount}`)].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "opspilot-expenses.csv"; a.click(); URL.revokeObjectURL(url);
  }

  const columns = [
    { key: "id", label: "REFERENCE" }, { key: "title", label: "EXPENSE" },
    { key: "category", label: "CATEGORY" }, { key: "date", label: "DATE" },
    { key: "amount", label: "AMOUNT", render: v => `₹${Number(v).toLocaleString("en-IN")}` }
  ];

  return <>
    <div className="welcome-row"><div><span className="eyebrow">COST MANAGEMENT</span><h1>Expenses</h1><p>Monitor spending and keep costs organized.</p></div><div className="button-row"><button className="secondary-btn" onClick={exportCSV}><Download size={16} /> Export CSV</button><button className="primary-btn" onClick={() => setModal(true)}><Plus size={16} /> Add expense</button></div></div>
    <div className="stat-grid compact-stats"><div className="mini-stat"><span>Total expenses</span><b>₹{total.toLocaleString("en-IN")}</b></div><div className="mini-stat"><span>Expense entries</span><b>{expenses.length}</b></div><div className="mini-stat"><span>Categories used</span><b>{new Set(expenses.map(e => e.category)).size}</b></div></div>
    <section className="panel table-panel"><div className="panel-heading"><div><h3>Expense ledger</h3><p>All recorded expenses</p></div></div><DataTable columns={columns} rows={filtered} /></section>
    {modal && <Modal title="Add expense" onClose={() => setModal(false)}><div className="form-stack"><label>Expense name<input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Hosting subscription" /></label><label>Category<select value={category} onChange={e => setCategory(e.target.value)}><option>Technology</option><option>Marketing</option><option>Operations</option><option>People</option><option>Other</option></select></label><label>Amount (₹)<input type="number" min="1" value={amount} onChange={e => setAmount(e.target.value)} placeholder="1000" /></label><button className="primary-btn full-btn" onClick={addExpense}>Save expense</button></div></Modal>}
  </>;
}
