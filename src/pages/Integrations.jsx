
import { useState } from "react";
import { Plug, CheckCircle2, Plus } from "lucide-react";

const integrations = [
  ["Google Sheets", "Spreadsheets and business data", "Productivity", "GS"],
  ["QuickBooks", "Accounting and financial records", "Finance", "QB"],
  ["Slack", "Team updates and notifications", "Communication", "SL"],
  ["HubSpot", "CRM and customer information", "CRM", "HS"],
  ["Stripe", "Payments and revenue data", "Payments", "ST"],
  ["Notion", "Workspace and documentation", "Productivity", "N"]
];

export default function Integrations() {
  const [connected, setConnected] = useState([]);
  const [message, setMessage] = useState("");

  function toggle(name) {
    const exists = connected.includes(name);
    setConnected(exists ? connected.filter(x => x !== name) : [...connected, name]);
    setMessage(`${name}: demo connection state updated. No external account was connected.`);
  }

  return <>
    <div className="welcome-row"><div><span className="eyebrow">CONNECT YOUR TOOLS</span><h1>Integrations</h1><p>Explore services that could connect to your reporting workspace.</p></div><span className="live-tag">PREVIEW</span></div>
    {message && <div className="notice-bar">{message}<button onClick={() => setMessage("")}>×</button></div>}
    <div className="integration-banner"><div className="integration-banner-icon"><Plug size={25} /></div><div><h3>Bring your business data together</h3><p>These are illustrative integration cards. Account authorization and live syncing are not configured in this demo.</p></div></div>
    <div className="integration-grid">{integrations.map(([name, desc, category, initials]) => <div className="panel integration-card" key={name}><div className="integration-card-top"><div className="integration-logo">{initials}</div><span className="integration-category">{category}</span></div><h3>{name}</h3><p>{desc}</p><button className={connected.includes(name) ? "secondary-btn small-btn" : "primary-btn small-btn"} onClick={() => toggle(name)}>{connected.includes(name) ? <><CheckCircle2 size={15} /> Selected in demo</> : <><Plus size={15} /> Explore connection</>}</button></div>)}</div>
  </>;
}
