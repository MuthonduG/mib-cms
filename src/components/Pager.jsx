export default function Pager({ n, page, size, set, setSize }) {
  const pages = Math.max(1, Math.ceil(n / size)), cur = Math.min(page, pages), nums = [];
  for (let i = Math.max(1, cur - 2); i <= Math.min(pages, cur + 2); i++) nums.push(i);
  return (
    <div className="pg">
      <span className="mu">{n ? (cur - 1) * size + 1 : 0}–{Math.min(cur * size, n)} of {n}</span>
      <div className="r">
        <button disabled={cur === 1} onClick={() => set(cur - 1)}>Prev</button>
        {nums.map(i => <button key={i} className={i === cur ? "on" : ""} onClick={() => set(i)}>{i}</button>)}
        <button disabled={cur === pages} onClick={() => set(cur + 1)}>Next</button>
        <select aria-label="Page size" value={size} onChange={e => { setSize(+e.target.value); set(1); }}>
          {[5, 10, 20].map(s => <option key={s} value={s}>{s} per page</option>)}
        </select>
      </div>
    </div>
  );
}
