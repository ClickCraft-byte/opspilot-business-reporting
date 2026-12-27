
import { Search, Bell, CalendarDays, Sun, Moon, ChevronDown } from "lucide-react";

export default function Topbar({ dark, setDark, search, setSearch, page }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span><b>/</b><strong>{page}</strong>
      </div>
      <div className="topbar-actions">
        <label className="global-search">
          <Search size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </label>
        <button className="icon-btn" title="Demo notifications"><Bell size={18} /><i /></button>
        <button className="icon-btn" onClick={() => setDark(!dark)} title="Toggle theme">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="date-button"><CalendarDays size={16} /> <span>Last 30 days</span> <ChevronDown size={14} /></button>
      </div>
    </header>
  );
}
