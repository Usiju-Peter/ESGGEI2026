export const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export const scrollBehavior = (): ScrollBehavior =>
  reducedMotion() ? "auto" : "smooth";
