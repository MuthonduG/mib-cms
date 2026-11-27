import { useState } from "react";
import { U, P, ST, PR, LB, day, nm } from "../data";
import { useApp } from "../context";

const blank = () => ({ title: "", desc: "", assignee: 3, project: 1, status: "To do", priority: "Medium", due: day(7), label: "backend", blockedBy: "", comments: [] });

const Sel = ({ d, set, ro, k, label, children }) => (
  <label>{label}<select disabled={ro} value={d[k]} onChange={e => set(k, e.target.value)}>{children}</select></label>
);

export default function TaskModal({ task, close }) {
  const { me, can, tasks, save } = useApp();
  const [d, setD] = useState(task.id ? task : blank());
  const [c, setC] = useState(""), [err, setErr] = useState("");
  const set = (k, v) => setD({ ...d, [k]: v });
  const ro = !can;
  const submit = () => {
    if (!d.title.trim()) return setErr("Enter a task title.");
    save({ ...d, assignee: +d.assignee, project: +d.project, blockedBy: d.blockedBy ? +d.blockedBy : "" });
    close();
  };
  const comment = () => {
    if (!c.trim()) return;
    const nd = { ...d, comments: [...d.comments, { u: me, x: c }] };
    setD(nd); setC("");
    if (d.id) save(nd, true);
  };
  return (
    <div className="ov" onClick={close}>
      <div className="md" role="dialog" aria-label="Task" onClick={e => e.stopPropagation()}>
        <h2>{d.id ? `Task #${d.id}` : "New task"}</h2>
        <div className="f">
          <label className="w">Title<input disabled={ro} value={d.title} onChange={e => set("title", e.target.value)} /></label>
          <label className="w">Description<textarea rows="3" disabled={ro} value={d.desc} onChange={e => set("desc", e.target.value)} /></label>
          <Sel d={d} set={set} ro={ro} k="assignee" label="Owner">{U.filter(u => u.r !== "Viewer").map(u => <option key={u.id} value={u.id}>{u.n}</option>)}</Sel>
          <Sel d={d} set={set} ro={ro} k="project" label="Project">{P.map(p => <option key={p.id} value={p.id}>{p.n}</option>)}</Sel>
          <Sel d={d} set={set} ro={ro} k="status" label="Status">{ST.map(s => <option key={s}>{s}</option>)}</Sel>
          <Sel d={d} set={set} ro={ro} k="priority" label="Priority">{PR.map(s => <option key={s}>{s}</option>)}</Sel>
          <label>Due date<input type="date" disabled={ro} value={d.due} onChange={e => set("due", e.target.value)} /></label>
          <Sel d={d} set={set} ro={ro} k="label" label="Label">{LB.map(s => <option key={s}>{s}</option>)}</Sel>
          <label className="w">Blocked by
            <select disabled={ro} value={d.blockedBy} onChange={e => set("blockedBy", e.target.value)}>
              <option value="">Nothing</option>
              {tasks.filter(x => x.id !== d.id).slice(0, 40).map(x => <option key={x.id} value={x.id}>#{x.id} {x.title}</option>)}
            </select>
          </label>
        </div>
        {err && <p className="err">{err}</p>}
        <h3 style={{ marginTop: "1rem" }}>Comments</h3>
        {d.comments.length ? d.comments.map((m, i) => <div key={i} className="tk"><b>{nm(m.u)}</b>: {m.x}</div>) : <p className="mu">No comments yet.</p>}
        <div className="bar" style={{ marginTop: ".5rem" }}>
          <input style={{ flex: 1 }} placeholder="Add a comment" disabled={ro} value={c} onChange={e => setC(e.target.value)} />
          <button disabled={ro} onClick={comment}>Comment</button>
        </div>
        <div className="bar" style={{ justifyContent: "flex-end" }}>
          <button onClick={close}>Close</button>
          <button className="p" disabled={ro} onClick={submit}>Save task</button>
        </div>
      </div>
    </div>
  );
}
