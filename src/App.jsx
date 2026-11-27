import { useEffect, useRef, useState } from "react";
import { AppContext } from "./context";
import { U, DS, T0, PR, diff, nm } from "./data";
import { go, useHash } from "./router";
import Icon, { Logo } from "./components/Icon";
import ThemeToggle from "./components/ThemeToggle";
import TaskModal from "./components/TaskModal";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import OAuth from "./pages/OAuth";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Board from "./pages/Board";
import Calendar from "./pages/Calendar";
import Team from "./pages/Team";
import Projects from "./pages/Projects";
import Activity from "./pages/Activity";
import Settings from "./pages/Settings";

const NAV = [["Workspace", [["dashboard", "Dashboard", "home", Dashboard], ["tasks", "Tasks", "list", Tasks], ["board", "Board", "board", Board], ["calendar", "Calendar", "calendar", Calendar]]],
  ["Manage", [["projects", "Projects", "folder", Projects], ["team", "Team", "users", Team], ["activity", "Activity", "activity", Activity]]],
  ["Account", [["settings", "Settings", "settings", Settings]]]];
const PAGES = Object.fromEntries(NAV.flatMap(([, items]) => items.map(([k, , , C]) => [k, C])));
const ini = n => n.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };

export default function App() {
  const path = useHash();
  const [user, setUser] = useState(() => load("mib-auth", null));
  const [tasks, setTasks] = useState(T0), [me, setMe] = useState(1), [edit, setEdit] = useState(null), [log, setLog] = useState([]);
  const [settings, setSettings] = useState(() => load("mib-settings", DS));
  const [toasts, setToasts] = useState([]), [query, setQuery] = useState(""), [menu, setMenu] = useState(""), [side, setSide] = useState(false);
  const search = useRef(null);
  const can = U.find(u => u.id === me).r !== "Viewer";
  const toast = (m, type = "ok") => { const id = Math.random(); setToasts(t => [...t, { id, m, type }]); setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200); };
  const note = m => setLog(l => [{ t: new Date().toLocaleTimeString(), m: (user ? user.name : nm(me)) + ": " + m }, ...l].slice(0, 100));
  const save = (t, silent) => {
    if (t.id) { setTasks(a => a.map(x => (x.id === t.id ? t : x))); if (!silent) { note("updated task #" + t.id); toast("Task updated"); } }
    else { const id = Math.max(...tasks.map(x => x.id)) + 1; setTasks(a => [{ ...t, id }, ...a]); note(`created task #${id} ${t.title}`); toast("Task created"); }
  };
  const move = (id, s) => { setTasks(a => a.map(x => (x.id === id ? { ...x, status: s } : x))); note(`moved task #${id} to ${s}`); toast("Moved to " + s); };
  const onAuth = u => { try { localStorage.setItem("mib-auth", JSON.stringify(u)); } catch (e) {} setUser(u); toast("Signed in as " + u.email); go("/app/dashboard"); };
  const signOut = () => { try { localStorage.removeItem("mib-auth"); } catch (e) {} setUser(null); setMenu(""); go("/"); };
  const inApp = path.startsWith("/app");
  useEffect(() => { if (inApp && !user) go("/login"); else if (user && (path === "/login" || path === "/signup")) go("/app/dashboard"); }, [path, user]);
  useEffect(() => {
    const k = e => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); search.current && search.current.focus(); }
      else if (e.key === "n" && !typing && can && inApp) { e.preventDefault(); setEdit({}); }
      else if (e.key === "Escape") { setMenu(""); setSide(false); }
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [can, inApp]);

  if (!inApp) {
    const [, a, b] = path.split("/");
    if (a === "login" || a === "signup" || a === "forgot") return <Auth key={a} mode={a} onAuth={onAuth} />;
    if (a === "oauth") return <OAuth key={b} provider={b} onAuth={onAuth} />;
    return <Landing />;
  }
  if (!user) return null;
  const route = PAGES[path.split("/")[2]] ? path.split("/")[2] : "dashboard", Page = PAGES[route];
  const due = tasks.filter(t => t.status !== "Done" && PR.indexOf(t.priority) >= PR.indexOf(settings.minPriority) && diff(t.due) <= +settings.leadDays).sort((a, b) => a.due.localeCompare(b.due));
  const goto = p => { go("/app/" + p); setSide(false); setMenu(""); };
  const ctx = { me, can, tasks, save, move, setEdit, log, note, settings, setSettings, user, query, toast };
  return (
    <AppContext.Provider value={ctx}>
      <div className="shell">
        <aside className={"side" + (side ? " open" : "")}>
          <Logo />
          {NAV.map(([sec, items]) => <div key={sec}><div className="sec-l">{sec}</div>
            {items.map(([k, l, i]) => <button key={k} className={"nv" + (k === route ? " on" : "")} aria-current={k === route ? "page" : undefined} onClick={() => goto(k)}><Icon n={i} /> {l}{k === "tasks" && <span className="count">{tasks.filter(t => t.status !== "Done").length}</span>}</button>)}</div>)}
          <div className="side-foot"><span className="avatar">{ini(user.name)}</span><div><b>{user.name}</b><small className="mu">{U.find(u => u.id === me).r}</small></div></div>
        </aside>
        {side && <div className="scrim" onClick={() => setSide(false)} />}
        <div className="body">
          <header className="top">
            <button className="icon-btn only-m" aria-label="Open menu" onClick={() => setSide(true)}><Icon n="menu" /></button>
            <form className="gsearch" onSubmit={e => { e.preventDefault(); goto("tasks"); }}><Icon n="search" s={16} />
              <input ref={search} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tasks   ( / )" aria-label="Search tasks" /></form>
            <div className="top-r"><ThemeToggle />
              {can && <button className="p hide-m" onClick={() => setEdit({})}><Icon n="plus" s={16} /> New task <kbd>N</kbd></button>}
              <div className="pop-w"><button className="icon-btn" aria-label="Notifications" onClick={() => setMenu(menu === "n" ? "" : "n")}><Icon n="bell" />{due.length > 0 && <span className="dot">{Math.min(due.length, 9)}</span>}</button>
                {menu === "n" && <div className="pop"><b>Priority reminders</b><small className="mu">{settings.minPriority}+ due within {settings.leadDays} days</small>
                  {due.slice(0, 5).map(t => <button key={t.id} onClick={() => { setEdit(t); setMenu(""); }}><span>{t.title}</span><small className={diff(t.due) < 0 ? "err" : "mu"}>{diff(t.due) < 0 ? -diff(t.due) + "d late" : diff(t.due) === 0 ? "Today" : diff(t.due) + "d"}</small></button>)}
                  {!due.length && <p className="empty">You are all caught up.</p>}<button className="link" onClick={() => goto("settings")}>Reminder settings</button></div>}</div>
              <div className="pop-w"><button className="avatar btn" aria-label="Account menu" onClick={() => setMenu(menu === "u" ? "" : "u")}>{ini(user.name)}</button>
                {menu === "u" && <div className="pop right"><b>{user.name}</b><small className="mu">{user.email}</small>
                  <label className="fld"><span>View as role (testing)</span><select value={me} onChange={e => { setMe(+e.target.value); toast("Now viewing as " + U.find(u => u.id === +e.target.value).r); }}>{U.map(u => <option key={u.id} value={u.id}>{u.n} ({u.r})</option>)}</select></label>
                  <button className="link" onClick={signOut}><Icon n="logout" s={16} /> Sign out</button></div>}</div>
            </div>
          </header>
          <main className="content"><Page key={route === "tasks" ? query : route} /></main>
        </div>
        {edit && <TaskModal key={edit.id || "new"} task={edit} close={() => setEdit(null)} />}
        <div className="toasts" aria-live="polite">{toasts.map(t => <div key={t.id} className="toast"><Icon n="check" s={16} /> {t.m}</div>)}</div>
      </div>
    </AppContext.Provider>
  );
}
