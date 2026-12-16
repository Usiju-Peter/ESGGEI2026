import { useEffect } from "react";
import { motionEnabled } from "./MotionSwitch";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const targets = [
  "[data-reveal]", ".p-involve-links > a", ".programme-detail",
  ".team-card", ".principle-row", ".gallery-tile", ".editorial-article figure",
  ".objective-item", ".support-section .card", ".section-heading", ".project-feature",
  ".about-documentary", ".contact-form", ".faq-list details", ".footer-layout > div",
].join(",");

export default function SiteMotion() {
  useEffect(() => {
    const desktop = matchMedia("(hover:hover) and (pointer:fine)");
    let scroll: Lenis | undefined;
    function configure() {
      scroll?.destroy();
      if (!motionEnabled()) document.getAnimations().filter(a => a instanceof Animation && a.id === "esggei-entry").forEach(a => a.cancel());
      scroll = undefined;
      if (desktop.matches && motionEnabled()) {
        scroll = new Lenis({
          autoRaf: true, lerp: .112, wheelMultiplier: 1.04,
          smoothWheel: true, syncTouch: false, anchors: false,
          prevent: el => document.body.style.overflow === "hidden" ||
            el.matches('textarea,select,[role="dialog"],.mobile-navigation'),
        });
      }
    }
    configure();
    desktop.addEventListener("change", configure);
    window.addEventListener("motionchange", configure);

    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!motionEnabled()) continue;
        const stagger = Math.min(index++, 3) * 72;
        target.animate([
          { opacity: .06, translate: "0 44px", scale: ".982" },
          { opacity: 1, translate: "0 0", scale: "1" }
        ], {id: "esggei-entry", duration: 900, delay: stagger, fill: "backwards", easing: "cubic-bezier(.18,.78,.2,1)"});
      }
    }, {rootMargin: "0px 0px -4% 0px"});
    function observe() {
      document.querySelectorAll(targets).forEach(el => {
        if (seen.has(el)) return;
        seen.add(el);
        observer.observe(el);
      });
    }
    observe();
    const updates = new MutationObserver(observe);
    updates.observe(document.querySelector("main")!, {childList: true, subtree: true});

    function highlight(event: PointerEvent) {
      if (!motionEnabled() || event.pointerType !== "mouse") return;
      const card = (event.target as Element).closest<HTMLElement>(".p-programme,.team-card,.p-involve-links>a,.date-print,.support-section .card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", (event.clientX-box.left)+"px");
      card.style.setProperty("--my", (event.clientY-box.top)+"px");
    }
    document.addEventListener("pointermove", highlight, {passive:true});
    return () => {
      document.removeEventListener("pointermove", highlight);
      updates.disconnect();
      observer.disconnect();
      scroll?.destroy();
      desktop.removeEventListener("change", configure);
      window.removeEventListener("motionchange", configure);
    };
  }, []);
  return null;
}
