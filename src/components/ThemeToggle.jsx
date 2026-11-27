import { useState } from "react";
import Icon from "./Icon";

export default function ThemeToggle() {
  const [t, setT] = useState(document.documentElement.dataset.theme || "light");
  const flip = () => {
    const n = t === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = n; setT(n);
    try { localStorage.setItem("mib-theme", n); } catch (e) {}
  };
  return <button className="icon-btn" onClick={flip} aria-label={t === "dark" ? "Switch to light theme" : "Switch to dark theme"} title="Toggle theme"><Icon n={t === "dark" ? "sun" : "moon"} /></button>;
}
