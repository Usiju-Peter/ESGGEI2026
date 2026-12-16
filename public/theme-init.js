// Restore the selected palette before the first paint, including on deep links.
try {
  document.documentElement.dataset.theme =
    localStorage.getItem("esggei.theme") === "dark" ? "dark" : "light";
} catch {
  document.documentElement.dataset.theme = "light";
}
