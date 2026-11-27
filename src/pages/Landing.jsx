import Icon, { Logo } from "../components/Icon";
import ThemeToggle from "../components/ThemeToggle";
import { go } from "../router";

const F = [
  ["board", "t-g", "Three views, one source of truth", "Switch between list, kanban board and calendar. Every change shows up everywhere instantly."],
  ["bell", "t-a", "Reminders that respect attention", "Choose the email, the minimum priority and the lead time. Get a digest, not noise."],
  ["shield", "t-b", "Roles and permissions", "Admins, managers, members and read-only viewers, so people only change what they own."],
  ["users", "t-v", "Workload at a glance", "See who is overloaded before deadlines slip, and rebalance in a click."],
  ["activity", "t-r", "A full activity trail", "Know who changed what and when, with comments kept next to the work."],
  ["bolt", "t-g", "Built for speed", "Quick-add, global search and keyboard shortcuts keep capture under five seconds."],
];

export default function Landing() {
  return (
    <div className="land">
      <header className="l-nav"><Logo />
        <nav><a href="#features">Features</a><a href="#how">How it works</a></nav>
        <div className="l-act"><ThemeToggle /><button className="ghost" onClick={() => go("/login")}>Sign in</button><button className="p" onClick={() => go("/signup")}>Get started free</button></div>
      </header>
      <section className="hero">
        <span className="pill">Task management for content and delivery teams</span>
        <h1>Plan the work. <em>Ship it on time.</em></h1>
        <p>MIB CMS brings tasks, boards, calendars and reminders into one calm workspace, so nothing important slips through.</p>
        <div className="l-act c"><button className="p lg" onClick={() => go("/signup")}>Create your workspace <Icon n="arrow" s={16} /></button><button className="lg" onClick={() => go("/login")}>View live demo</button></div>
        <div className="mock" aria-hidden="true">
          <div className="m-side">{["home", "list", "board", "calendar", "users"].map(i => <i key={i}><Icon n={i} s={16} /></i>)}</div>
          <div className="m-main"><b>Needs attention</b>
            {[["alert", "t-r", "Fix login redirect", "2d overdue"], ["clock", "t-a", "Set up M-Pesa callback", "Tomorrow"], ["check", "t-ok", "Approve blog post", "Done"]].map(([i, t, a, b]) => (
              <div className="m-row" key={a}><span className={"tile " + t}><Icon n={i} s={16} /></span><span>{a}</span><small>{b}</small></div>))}
          </div>
        </div>
      </section>
      <section id="features" className="sec"><h2>Everything a team needs, nothing it does not</h2>
        <div className="fgrid">{F.map(([i, t, h, p]) => <div className="card feat" key={h}><span className={"tile " + t}><Icon n={i} /></span><h3>{h}</h3><p className="mu">{p}</p></div>)}</div>
      </section>
      <section id="how" className="sec alt"><h2>Up and running in three steps</h2>
        <div className="fgrid three">{[["1", "Sign in", "Use email or continue with Google or GitHub."], ["2", "Capture tasks", "Quick-add a title, then fill in owner, priority and due date."], ["3", "Stay on track", "Track progress on the board and get reminders by email."]].map(([n, h, p]) => (
          <div className="step" key={n}><span className="num">{n}</span><h3>{h}</h3><p className="mu">{p}</p></div>))}</div>
      </section>
      <section className="cta"><h2>Ready to bring order to your team?</h2><button className="p lg" onClick={() => go("/signup")}>Get started free</button></section>
      <footer className="l-foot"><Logo size={24} /><span className="mu">© 2026 MIB CMS. Demo build with mock data.</span></footer>
    </div>
  );
}
