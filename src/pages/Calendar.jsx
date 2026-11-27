import { useState } from "react";
import { useApp } from "../context";

export default function Calendar() {
  const { tasks, setEdit } = useApp();
  const [o, setO] = useState(0);
  const b = new Date(); b.setDate(1); b.setMonth(b.getMonth() + o);
  const y = b.getFullYear(), m = b.getMonth(), dim = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(b.getDay()).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)];
  const iso = d => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  return (
    <div>
      <h1>Calendar</h1>
      <div className="bar">
        <button onClick={() => setO(o - 1)}>Prev month</button>
        <b>{b.toLocaleString("en", { month: "long", year: "numeric" })}</b>
        <button onClick={() => setO(o + 1)}>Next month</button>
      </div>
      <div className="cal">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => <div className="h" key={d}>{d}</div>)}
        {cells.map((d, i) => {
          const ts = d ? tasks.filter(t => t.due === iso(d)) : [];
          return (
            <div key={i}>{d || ""}
              {ts.slice(0, 3).map(t => <a key={t.id} className="ch" onClick={() => setEdit(t)}>{t.title}</a>)}
              {ts.length > 3 && <span className="mu">+{ts.length - 3}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
