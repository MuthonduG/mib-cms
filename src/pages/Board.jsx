import { ST, pc, nm } from "../data";
import { useApp } from "../context";

export default function Board() {
  const { tasks, can, move, setEdit } = useApp();
  return (
    <div>
      <h1>Board</h1>
      <div className="cols">
        {ST.map((s, si) => {
          const col = tasks.filter(t => t.status === s);
          return (
            <div className="card" key={s}>
              <h3>{s} <span className="mu">{col.length}</span></h3>
              {col.slice(0, 8).map(t => (
                <div className="tk" key={t.id}>
                  <a href="#board" onClick={e => { e.preventDefault(); setEdit(t); }}>{t.title}</a>
                  <div className="mu">{nm(t.assignee)} · due {t.due}</div>
                  <span className={"b " + pc[t.priority]}>{t.priority}</span>
                  <div className="bar" style={{ margin: ".4rem 0 0" }}>
                    <button disabled={!can || si === 0} aria-label="Move back" onClick={() => move(t.id, ST[si - 1])}>◀</button>
                    <button disabled={!can || si === 3} aria-label="Move forward" onClick={() => move(t.id, ST[si + 1])}>▶</button>
                  </div>
                </div>
              ))}
              {col.length > 8 && <p className="mu">+{col.length - 8} more in Tasks</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
