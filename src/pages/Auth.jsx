import { useState } from "react";
import Icon, { Logo } from "../components/Icon";
import ThemeToggle from "../components/ThemeToggle";
import { go } from "../router";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COPY = { login: ["Welcome back", "Sign in to continue to your workspace."], signup: ["Create your account", "Start organising your team in minutes."], forgot: ["Reset your password", "Enter your email and we will send a reset link."] };

export function AuthShell({ children }) {
  return (
    <div className="auth">
      <div className="auth-main"><div className="auth-top"><a href="#/" className="back"><Logo /></a><ThemeToggle /></div>{children}</div>
      <aside className="auth-side"><div><h2>Every task, one calm workspace.</h2>
        <ul>{["Board, list and calendar views", "Email reminders for priority work", "Roles for admins, members and viewers"].map(t => <li key={t}><Icon n="check" s={16} /> {t}</li>)}</ul></div>
        <p className="mu">Demo build: accounts and data are mock and stay in your browser.</p></aside>
    </div>
  );
}

export function SocialButtons() {
  return (
    <>
      <div className="social">
        <button type="button" onClick={() => go("/oauth/google")}><span className="brand g">G</span> Continue with Google</button>
        <button type="button" onClick={() => go("/oauth/github")}><span className="brand h">GH</span> Continue with GitHub</button>
      </div>
      <div className="or"><span>or use email</span></div>
    </>
  );
}

const Field = ({ id, label, icon, err: e, children }) => (
  <label className="fld" htmlFor={id}><span>{label}</span><div className={"inp" + (e ? " bad" : "")}><Icon n={icon} s={16} />{children}</div>{e && <small className="err" role="alert">{e}</small>}</label>
);

export default function Auth({ mode, onAuth }) {
  const [name, setName] = useState(""), [email, setEmail] = useState(""), [pw, setPw] = useState("");
  const [show, setShow] = useState(false), [err, setErr] = useState({}), [busy, setBusy] = useState(false), [sent, setSent] = useState(false);
  const submit = e => {
    e.preventDefault();
    const er = {};
    if (mode === "signup" && !name.trim()) er.name = "Enter your full name.";
    if (!EMAIL.test(email)) er.email = "Enter a valid email address.";
    if (mode !== "forgot" && pw.length < 8) er.pw = "Use at least 8 characters.";
    setErr(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      if (mode === "forgot") return setSent(true);
      const nice = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      onAuth({ name: mode === "signup" ? name.trim() : nice, email, provider: "email" });
    }, 700);
  };
  return (
    <AuthShell>
      <div className="auth-card">
        <h1>{COPY[mode][0]}</h1><p className="mu">{COPY[mode][1]}</p>
        {mode !== "forgot" && <SocialButtons />}
        {sent ? (
          <div className="note ok-note"><b>Check your inbox</b><p>If an account exists for {email}, a reset link is on its way. (Simulated in this demo.)</p><a href="#/login">Back to sign in</a></div>
        ) : (
          <form onSubmit={submit} noValidate>
            {mode === "signup" && <Field id="name" label="Full name" icon="users" err={err.name}><input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Wanjiru" autoComplete="name" /></Field>}
            <Field id="email" label="Email" icon="mail" err={err.email}><input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" /></Field>
            {mode !== "forgot" && <Field id="pw" label="Password" icon="lock" err={err.pw}>
              <input id="pw" type={show ? "text" : "password"} value={pw} onChange={e => setPw(e.target.value)} placeholder="At least 8 characters" autoComplete={mode === "login" ? "current-password" : "new-password"} />
              <button type="button" className="icon-btn" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}><Icon n="eye" s={16} /></button></Field>}
            {mode === "login" && <a className="small" href="#/forgot">Forgot password?</a>}
            <button className="p lg full" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}</button>
            {mode === "login" && <button type="button" className="ghost full" onClick={() => { setEmail("demo@mib.co"); setPw("demo1234"); setErr({}); }}>Fill demo credentials</button>}
          </form>
        )}
        <p className="swap mu">{mode === "login" ? <>New here? <a href="#/signup">Create an account</a></> : <>Already have an account? <a href="#/login">Sign in</a></>}</p>
      </div>
    </AuthShell>
  );
}
