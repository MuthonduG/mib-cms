import { useState } from "react";
import { AuthShell } from "./Auth";
import Icon from "../components/Icon";
import { go } from "../router";

const PROV = {
  google: { label: "Google", cls: "g", mark: "G", name: "Demo User", email: "demo.user@gmail.com" },
  github: { label: "GitHub", cls: "h", mark: "GH", name: "Demo User", email: "demo-user@users.noreply.github.com" },
};
const SCOPES = ["See your name and profile picture", "See your email address", "Keep you signed in to MIB CMS"];

export default function OAuth({ provider, onAuth }) {
  const p = PROV[provider] || PROV.google;
  const [step, setStep] = useState("consent");
  const allow = () => { setStep("working"); setTimeout(() => onAuth({ name: p.name, email: p.email, provider }), 1400); };
  return (
    <AuthShell>
      <div className="auth-card">
        {step === "consent" ? (
          <>
            <div className="oa-head"><span className={"brand lg " + p.cls}>{p.mark}</span><Icon n="arrow" s={16} /><span className="mark">M</span></div>
            <h1>Sign in with {p.label}</h1><p className="mu"><b>MIB CMS</b> is requesting access to your {p.label} account.</p>
            <div className="acct"><span className="avatar">DU</span><div><b>{p.name}</b><div className="mu">{p.email}</div></div></div>
            <ul className="scopes">{SCOPES.map(s => <li key={s}><Icon n="check" s={16} /> {s}</li>)}</ul>
            <div className="bar"><button className="full" onClick={() => go("/login")}>Cancel</button><button className="p full" onClick={allow}>Allow</button></div>
            <p className="note">Simulated {p.label} screen. No request is sent to {p.label}; wire a real OAuth 2.0 (Authorization Code + PKCE) flow in <code>src/pages/OAuth.jsx</code>.</p>
          </>
        ) : (
          <div className="working"><div className="spin" /><h1>Signing you in…</h1><p className="mu">Completing the {p.label} handshake and creating your session.</p></div>
        )}
      </div>
    </AuthShell>
  );
}
