
import {
  LayoutDashboard, FileText, ChartNoAxesCombined, ShoppingCart,
  Wallet, Target, Workflow, Plug, Settings, ChevronLeft,
  ChevronRight, Activity
} from "lucide-react";

const groups = [
  {
    label: "WORKSPACE",
    items: [
      ["Dashboard", LayoutDashboard],
      ["Reports", FileText],
      ["Analytics", ChartNoAxesCombined]
    ]
  },
  {
    label: "MANAGEMENT",
    items: [
      ["Sales", ShoppingCart],
      ["Expenses", Wallet],
      ["KPI Monitor", Target]
    ]
  },
  {
    label: "AUTOMATION",
    items: [
      ["Automations", Workflow],
      ["Integrations", Plug]
    ]
  }
];

export default function Sidebar({ page, setPage, collapsed, setCollapsed }) {
  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="brand">
        <div className="brand-mark"><Activity size={21} /></div>
        {!collapsed && <div><strong>OpsPilot</strong><span>BUSINESS SUITE</span></div>}
      </div>

      <div className="workspace-switch">
        <div className="workspace-avatar">O</div>
        {!collapsed && <div><strong>Operations HQ</strong><small>Demo workspace</small></div>}
      </div>

      <nav>
        {groups.map(group => (
          <div className="nav-group" key={group.label}>
            {!collapsed && <p className="nav-label">{group.label}</p>}
            {group.items.map(([name, Icon]) => (
              <button
                key={name}
                className={`nav-item ${page === name ? "active" : ""}`}
                onClick={() => setPage(name)}
                title={collapsed ? name : ""}
              >
                <Icon size={18} />
                {!collapsed && <span>{name}</span>}
                {!collapsed && name === "Automations" && <i className="nav-count">3</i>}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        {!collapsed && (
          <div className="upgrade-card">
            <div className="upgrade-icon">✦</div>
            <strong>Business insights</strong>
            <p>Your demo workspace is ready to explore.</p>
          </div>
        )}
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          {!collapsed && "Collapse sidebar"}
        </button>
        <div className="profile-mini">
          <div className="profile-avatar">AD</div>
          {!collapsed && <div><strong>Admin Demo</strong><small>Workspace owner</small></div>}
        </div>
      </div>
    </aside>
  );
}
