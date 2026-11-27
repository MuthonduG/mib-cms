import { U } from "../data";
import { useApp } from "../context";

export default function Team() {
  const { tasks } = useApp();
  return (
    <div>
      <h1>Team workload</h1>
      <div className="grid">
        {U.map(u => {
          const o = tasks.filter(t => t.assignee === u.id && t.status !== "Done").length;
          return (
            <div className="card" key={u.id}>
              <b>{u.n}</b><div className="mu">{u.r}</div>
              <div className="big">{o}</div><div className="mu">open tasks</div>
              <div className="meter"><i style={{ width: Math.min(100, o * 10) + "%", background: o > 7 ? "var(--wn)" : "var(--ac)" }} /></div>
              {o > 7 && <div className="err">Overloaded: consider reassigning.</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
