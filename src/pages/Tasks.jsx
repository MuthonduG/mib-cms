import { useMemo, useState } from "react";
import { U, P, ST, PR, LB, pc, day, diff, nm } from "../data";
import { useApp } from "../context";
import Pager from "../components/Pager";

const EMPTY = { q: "", status: "", assignee: "", project: "", priority: "", label: "" };

const Filter = ({ f, upd, k, label, children }) => (
  <select aria-label={label} value={f[k]} onChange={e => upd(k, e.target.value)}><option value="">{label}</option>{children}</select>
);

export default function Tasks() {
  const { tasks, can, me, save, move, setEdit, query } = useApp();
  const [f, setF] = useState({ ...EMPTY, q: query }), [page, setPage] = useState(1), [size, setSize] = useState(10), [qa, setQa] = useState("");
  const rows = useMemo(() => tasks.filter(t =>
    (!f.q || t.title.toLowerCase().includes(f.q.toLowerCase())) && (!f.status || t.status === f.status) &&
    (!f.assignee || t.assignee == f.assignee) && (!f.project || t.project == f.project) &&
    (!f.priority || t.priority === f.priority) && (!f.label || t.label === f.label)
  ).sort((a, b) => a.due.localeCompare(b.due)), [tasks, f]);
  const cur = Math.min(page, Math.max(1, Math.ceil(rows.length / size)));
  const view = rows.slice((cur - 1) * size, cur * size);
  const upd = (k, v) => { setF({ ...f, [k]: v }); setPage(1); };
  const quickAdd = e => {
    if (e.key !== "Enter" || !qa.trim()) return;
    save({ title: qa, desc: "", assignee: me === 6 ? 1 : me, project: 1, status: "To do", priority: "Medium", due: day(7), label: "backend", blockedBy: "", comments: [] });
    setQa("");
  };
  return (
    <div>
      <h1>Tasks</h1>
      <div className="bar">
        <input placeholder="Search tasks" value={f.q} onChange={e => upd("q", e.target.value)} />
        <Filter f={f} upd={upd} k="status" label="All statuses">{ST.map(s => <option key={s}>{s}</option>)}</Filter>
        <Filter f={f} upd={upd} k="assignee" label="All owners">{U.filter(u => u.r !== "Viewer").map(u => <option key={u.id} value={u.id}>{u.n}</option>)}</Filter>
        <Filter f={f} upd={upd} k="project" label="All projects">{P.map(p => <option key={p.id} value={p.id}>{p.n}</option>)}</Filter>
        <Filter f={f} upd={upd} k="priority" label="All priorities">{PR.map(s => <option key={s}>{s}</option>)}</Filter>
        <Filter f={f} upd={upd} k="label" label="All labels">{LB.map(s => <option key={s}>{s}</option>)}</Filter>
        <button onClick={() => { setF(EMPTY); setPage(1); }}>Clear filters</button>
      </div>
      <div className="bar">
        <input style={{ flex: 1, minWidth: 200 }} placeholder="Quick add: type a title and press Enter" disabled={!can} value={qa} onChange={e => setQa(e.target.value)} onKeyDown={quickAdd} />
        <button className="p" disabled={!can} onClick={() => setEdit({})}>New task</button>
      </div>
      <div className="card tw">
        <table>
          <thead><tr><th>#</th><th>Title</th><th>Owner</th><th>Project</th><th>Status</th><th>Priority</th><th>Due</th></tr></thead>
          <tbody>
            {view.map(t => (
              <tr key={t.id} className="row" onClick={() => setEdit(t)}>
                <td>{t.id}</td>
                <td>{t.title} {t.blockedBy ? <span className="b w">blocked</span> : null}</td>
                <td>{nm(t.assignee)}</td>
                <td>{P.find(p => p.id === t.project).n}</td>
                <td onClick={e => e.stopPropagation()}>
                  <select disabled={!can} aria-label="Status" value={t.status} onChange={e => move(t.id, e.target.value)}>{ST.map(s => <option key={s}>{s}</option>)}</select>
                </td>
                <td><span className={"b " + pc[t.priority]}>{t.priority}</span></td>
                <td>{t.due} {t.status !== "Done" && diff(t.due) < 0 ? <span className="b e">overdue</span> : null}</td>
              </tr>
            ))}
            {!view.length && <tr><td colSpan="7" className="mu">No tasks match these filters. Clear a filter or add a task.</td></tr>}
          </tbody>
        </table>
      </div>
      <Pager n={rows.length} page={cur} size={size} set={setPage} setSize={setSize} />
    </div>
  );
}
