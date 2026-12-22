import { reducedMotion } from "../lib/motion";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeSwitch() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      setDark(next === "dark");
      try { localStorage.setItem("esggei.theme", next); } catch {}
    };
    if (document.startViewTransition && !reducedMotion()) {
      document.startViewTransition(apply);
    } else {
      root.classList.add("switching-theme");
      apply();
      window.setTimeout(() => root.classList.remove("switching-theme"), 500);
    }
  }

  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="theme-switch" onClick={toggle} aria-label={label} title={label}>
      <Sun className="sun" size={20} aria-hidden="true" />
      <Moon className="moon" size={19} aria-hidden="true" />
    </button>
  );
}
