
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function StatCard({ title, value, change, detail, icon: Icon, negative = false }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">{Icon && <Icon size={18} />}</div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-bottom">
        <span className={`stat-change ${negative ? "negative" : ""}`}>
          {negative ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
          {change}
        </span>
        <span className="stat-detail">{detail}</span>
      </div>
    </div>
  );
}
