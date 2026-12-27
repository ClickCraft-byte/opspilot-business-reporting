
import { useState } from "react";
import { User, Bell, Shield, Palette } from "lucide-react";

export default function Settings({ dark, setDark }) {
  const [name, setName] = useState("Admin Demo");
  const [email, setEmail] = useState("admin@example.com");
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return <>
    <div className="welcome-row"><div><span className="eyebrow">WORKSPACE PREFERENCES</span><h1>Settings</h1><p>Manage your demo workspace preferences.</p></div></div>
    <div className="settings-layout">
      <section className="panel settings-panel"><div className="settings-heading"><User /><div><h3>Profile information</h3><p>Example profile settings for this demo</p></div></div><div className="form-stack"><label>Display name<input value={name} onChange={e => setName(e.target.value)} /></label><label>Email address<input value={email} onChange={e => setEmail(e.target.value)} /></label><button className="primary-btn" onClick={() => setSaved(true)}>Save preferences</button>{saved && <p className="success-text">Demo preferences updated in this page.</p>}</div></section>
      <section className="panel settings-panel"><div className="settings-heading"><Palette /><div><h3>Appearance</h3><p>Customize your dashboard display</p></div></div><div className="setting-row"><div><b>Dark appearance</b><small>Switch between light and dark mode</small></div><input type="checkbox" checked={dark} onChange={e => setDark(e.target.checked)} /></div></section>
      <section className="panel settings-panel"><div className="settings-heading"><Bell /><div><h3>Notifications</h3><p>Demo notification preferences</p></div></div><div className="setting-row"><div><b>Workspace notifications</b><small>Show notification indicators in the demo</small></div><input type="checkbox" checked={notifications} onChange={e => setNotifications(e.target.checked)} /></div></section>
      <section className="panel settings-panel"><div className="settings-heading"><Shield /><div><h3>Security & access</h3><p>Demo environment information</p></div></div><div className="setting-row"><div><b>Authentication</b><small>No login or account security is configured</small></div><span className="status pending">Not configured</span></div><div className="setting-row"><div><b>Data storage</b><small>Temporary in-memory demo state</small></div><span className="status pending">Demo only</span></div></section>
    </div>
  </>;
}
