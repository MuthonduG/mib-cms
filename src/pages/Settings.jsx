import { useState } from "react";
import { PR, pc, diff } from "../data";
import { useApp } from "../context";
import Pager from "../components/Pager";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Settings() {
  const { settings, setSettings, tasks, note } = useApp();
  const [s, setS] = useState(settings), [msg, setMsg] = useState(""), [pg, setPg] = useState(1), [sz, setSz] = useState(5);
  const set = (k, v) => setS({ ...s, [k]: v });
  const okMail = EMAIL.test(s.email);
  const queue = tasks.filter(t => t.status !== "Done" && PR.indexOf(t.priority) >= PR.indexOf(s.minPriority) && diff(t.due) <= +s.leadDays)
    .sort((a, b) => a.due.localeCompare(b.due));
  const save = () => {
    if (s.enabled && !okMail) return setMsg("err:Enter a valid email address to receive reminders.");
    setSettings(s);
    try { localStorage.setItem("mib-settings", JSON.stringify(s)); } catch (e) {}
    setMsg("ok:Settings saved."); note("Notification settings saved");
  };
  const test = () => {
    if (!okMail) return setMsg("err:Enter a valid email address first.");
    setMsg(`ok:Test email queued for ${s.email} (simulated, nothing is sent).`); note("Test reminder queued for " + s.email);
  };
  return (
    <div>
      <h1>Settings</h1>
      <div className="card">
        <h3>Priority task reminders</h3>
        <div className="f">
          <label className="w">Email for reminders<input type="email" placeholder="you@example.com" value={s.email} onChange={e => set("email", e.target.value)} /></label>
          <label>Remind me about<select value={s.minPriority} onChange={e => set("minPriority", e.target.value)}>{PR.map(p => <option key={p} value={p}>{p} and above</option>)}</select></label>
          <label>Lead time (days before due)<input type="number" min="0" max="14" value={s.leadDays} onChange={e => set("leadDays", e.target.value)} /></label>
          <label>Send at<input type="time" value={s.digestTime} onChange={e => set("digestTime", e.target.value)} /></label>
          <label>Frequency<select value={s.frequency} onChange={e => set("frequency", e.target.value)}>{["Instant", "Daily digest", "Weekly digest"].map(x => <option key={x}>{x}</option>)}</select></label>
          <label><span><input type="checkbox" checked={s.enabled} onChange={e => set("enabled", e.target.checked)} /> Email reminders on</span></label>
          <label><span><input type="checkbox" checked={s.inapp} onChange={e => set("inapp", e.target.checked)} /> In-app alerts on</span></label>
        </div>
        {msg && <p className={msg.startsWith("ok") ? "ok" : "err"}>{msg.slice(msg.indexOf(":") + 1)}</p>}
        <div className="bar"><button className="p" onClick={save}>Save settings</button><button onClick={test}>Send test email</button></div>
      </div>
      <div className="card" style={{ marginTop: "1rem" }}>
        <h3>Reminder preview</h3>
        <p className="mu">{queue.length} task(s) would trigger an email with these settings.{s.frequency !== "Instant" && ` Sent ${s.frequency.toLowerCase()} at ${s.digestTime}.`}</p>
        <div className="tw"><table><tbody>
          {queue.slice((pg - 1) * sz, pg * sz).map(t => (
            <tr key={t.id}><td>{t.title}</td><td><span className={"b " + pc[t.priority]}>{t.priority}</span></td>
              <td>{diff(t.due) < 0 ? `${-diff(t.due)}d overdue` : `due in ${diff(t.due)}d`}</td></tr>))}
        </tbody></table></div>
        <Pager n={queue.length} page={pg} size={sz} set={setPg} setSize={setSz} />
      </div>
    </div>
  );
}
