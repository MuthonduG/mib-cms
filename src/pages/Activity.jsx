import { useState } from "react";
import { useApp } from "../context";
import Pager from "../components/Pager";

export default function Activity() {
  const { log } = useApp();
  const [page, setPage] = useState(1), [size, setSize] = useState(5);
  return (
    <div>
      <h1>Activity</h1>
      <div className="card">
        {log.length
          ? log.slice((page - 1) * size, page * size).map((l, i) => <div key={i}><span className="mu">{l.t}</span> {l.m}</div>)
          : <p className="mu">No activity yet. Edit a task or move a card to see it here.</p>}
      </div>
      <Pager n={log.length} page={page} size={size} set={setPage} setSize={setSize} />
    </div>
  );
}
