import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

// Dark mode: opt-in, stored in localStorage only (no cookie). Light mode is never changed.
export function ThemeSwitch() {
  const [dark, setDark] = useState(false);
  const [location] = useLocation();
  const en = location.startsWith("/en");
  useEffect(() => { setDark(document.documentElement.classList.contains("cn-dark")); }, []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("cn-dark", next);
    try { localStorage.setItem("cn-dark", next ? "1" : "0"); } catch { /* storage unavailable */ }
    setDark(next);
  };
  const label = en ? (dark ? "Dark mode on" : "Dark mode off") : (dark ? "Mode sombre activé" : "Mode sombre désactivé");
  return <button type="button" onClick={toggle} aria-pressed={dark} aria-label={en ? "Dark mode" : "Mode sombre"} title={label}
    className="fixed bottom-4 left-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#cfe0da] bg-[#0d2b36] text-white shadow-lg hover:bg-[#143c41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b8372]">
    {dark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
  </button>;
}
