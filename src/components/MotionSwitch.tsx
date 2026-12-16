import { useEffect, useState } from "react";

export function motionEnabled() {
  return document.documentElement.dataset.motion === "on";
}

export function initMotion() {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  function update() {
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
    let state = local || !preference.matches ? "on" : "off";
    try { state = localStorage.getItem("esggei.motion") || state; } catch {}
    document.documentElement.dataset.motion = state;
    window.dispatchEvent(new Event("motionchange"));
  }
  preference.addEventListener("change", update);
  update();
}

export default function MotionSwitch() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const sync = () => setEnabled(motionEnabled());
    sync();
    window.addEventListener("motionchange", sync);
    return () => window.removeEventListener("motionchange", sync);
  }, []);
  function toggle() {
    const value = enabled ? "off" : "on";
    try { localStorage.setItem("esggei.motion", value); } catch {}
    document.documentElement.dataset.motion = value;
    window.dispatchEvent(new Event("motionchange"));
  }
  return <button type="button" className="motion-switch" onClick={toggle}
    aria-pressed={enabled} aria-label="Site animations" title={enabled ? "Pause animations" : "Play animations"}>
    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      {enabled ? <path d="M5 3h3v14H5zm7 0h3v14h-3z"/> : <path d="M5 2v16l13-8z"/>}
    </svg>
  </button>;
}
