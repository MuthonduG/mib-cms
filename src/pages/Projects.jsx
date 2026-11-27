import { P } from "../data";
import { useApp } from "../context";

export default function Projects() {
  const { tasks } = useApp();
  return (
    <div>
      <h1>Projects</h1>
      <div className="grid">
        {P.map(p => {
          const ts = tasks.filter(t => t.project === p.id), done = ts.filter(t => t.status === "Done").length;
          return (
            <div className="card" key={p.id}>
              <h3>{p.n}</h3>
              <div className="mu">{ts.length} tasks · {done} done</div>
              <div className="meter"><i style={{ width: 100 * done / ts.length + "%" }} /></div>
              <div className="mu">{ts.filter(t => t.blockedBy).length} blocked</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
