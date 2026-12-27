
import { useState } from "react";
import { Search } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Analytics from "./pages/Analytics";
import Sales from "./pages/Sales";
import Expenses from "./pages/Expenses";
import KPI from "./pages/KPI";
import Automations from "./pages/Automations";
import Integrations from "./pages/Integrations";
import Settings from "./pages/Settings";
import { initialSales, initialExpenses, initialReports } from "./data/demoData";

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(true);
  const [search, setSearch] = useState("");
  const [sales, setSales] = useState(initialSales);
  const [expenses, setExpenses] = useState(initialExpenses);
  const [reports, setReports] = useState(initialReports);

  const pages = {
    Dashboard: <Dashboard sales={sales} />,
    Reports: <Reports reports={reports} setReports={setReports} />,
    Analytics: <Analytics />,
    Sales: <Sales sales={sales} setSales={setSales} search={search} />,
    Expenses: <Expenses expenses={expenses} setExpenses={setExpenses} search={search} />,
    "KPI Monitor": <KPI />,
    Automations: <Automations />,
    Integrations: <Integrations />,
    Settings: <Settings dark={dark} setDark={setDark} />
  };

  return (
    <div className={`app-shell ${dark ? "dark" : "light"}`}>
      <Sidebar page={page} setPage={p => { setPage(p); setSearch(""); }} collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`main-area ${collapsed ? "expanded" : ""}`}>
        <Topbar dark={dark} setDark={setDark} search={search} setSearch={setSearch} page={page} />
        <div className="page-content">
          {page !== "Dashboard" && search && (
            <div className="search-hint"><Search size={14} /> Filtering {page} using: <b>{search}</b></div>
          )}
          {pages[page]}
          <footer className="app-footer"><span>© 2026 OpsPilot Business Reporting</span><span><i /> Demo environment · Sample data only</span></footer>
        </div>
      </main>
    </div>
  );
}
