import { P, PR, U, ST, pc, diff, nm } from "../data";
import { useApp } from "../context";
import Icon from "../components/Icon";
import { go } from "../router";

const rel = d => (d < 0 ? `${-d}d overdue` : d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d} days`);
const TILE = { Urgent: ["t-r", "alert"], High: ["t-a", "clock"], Medium: ["t-b", "clock"], Low: ["t-ok", "check"] };

export default function Dashboard() {
  const { tasks, setEdit, user, can } = useApp();
  const open = tasks.filter(t => t.status !== "Done");
  const overdue = open.filter(t => diff(t.due) < 0);
  const week = open.filter(t => { const x = diff(t.due); return x >= 0 && x <= 7; });
  const rate = Math.round(100 * (tasks.length - open.length) / tasks.length);
  const hr = new Date().getHours(), hello = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  const attention = open.filter(t => diff(t.due) <= 3).sort((a, b) => PR.indexOf(b.priority) - PR.indexOf(a.priority) || a.due.localeCompare(b.due)).slice(0, 5);
  const stats = [["Open tasks", open.length, "t-b", "list"], ["Overdue", overdue.length, "t-r", "alert"], ["Due this week", week.length, "t-a", "calendar"], ["Completed", rate + "%", "t-ok", "check"]];
  return (
    <div>
      <div className="page-head"><div><h1>{hello}, {user.name.split(" ")[0]} 👋</h1><p className="mu">{new Date().toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long" })} · here is what is going on today</p></div>
        {can && <button className="p" onClick={() => setEdit({})}><Icon n="plus" s={16} /> New task</button>}</div>
      <div className="grid">{stats.map(([l, v, t, i]) => <div className="card stat" key={l}><span className={"tile " + t}><Icon n={i} /></span><div><div className="mu">{l}</div><div className="big">{v}</div></div></div>)}</div>
      <div className="split">
        <section className="card flush"><div className="card-h"><h3>Needs attention</h3><a href="#/app/tasks" onClick={() => go("/app/tasks")}>View all</a></div>
          {attention.length ? attention.map(t => { const [c, ic] = TILE[t.priority]; const d = diff(t.due); return (
            <button className="li" key={t.id} onClick={() => setEdit(t)}><span className={"tile " + c}><Icon n={ic} /></span>
              <span className="li-t"><b>{t.title}</b><small className="mu">{nm(t.assignee)} · {P.find(p => p.id === t.project).n}</small></span>
              <span className={"when" + (d < 0 ? " late" : "")}>{rel(d)}</span></button>); })
            : <p className="empty">Nothing urgent. Enjoy the calm. ✨</p>}
        </section>
        <div className="stack">
          <section className="card"><h3>By status</h3>{ST.map(s => { const n = tasks.filter(t => t.status === s).length; return (
            <div className="row-m" key={s}><span>{s}</span><span className="mu">{n}</span><div className="meter"><i style={{ width: 100 * n / tasks.length + "%" }} /></div></div>); })}</section>
          <section className="card"><h3>Project progress</h3>{P.map(p => { const ts = tasks.filter(t => t.project === p.id), dn = ts.filter(t => t.status === "Done").length; return (
            <div className="row-m" key={p.id}><span>{p.n}</span><span className="mu">{Math.round(100 * dn / ts.length)}%</span><div className="meter"><i style={{ width: 100 * dn / ts.length + "%" }} /></div></div>); })}</section>
        </div>
      </div>
    </div>
  );
}
