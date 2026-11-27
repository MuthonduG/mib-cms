import { useEffect, useState } from "react";
export const go = p => { window.location.hash = p; };
export function useHash() {
  const read = () => window.location.hash.slice(1) || "/";
  const [h, setH] = useState(read);
  useEffect(() => { const f = () => { setH(read()); window.scrollTo(0, 0); }; window.addEventListener("hashchange", f); return () => window.removeEventListener("hashchange", f); }, []);
  return h;
}
