/// Theme bootstrap — runs synchronously in <head> so a dark-mode visitor never
/// sees a light flash before `common.js` loads.
///
/// This only decides the initial `data-theme-mode`. `common.js` owns the
/// toggle button and writes the stored preference back to the same key.

(function applyStoredTheme() {
  const STORAGE_KEY = "theme-mode";

  let stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* Storage blocked (private mode, disabled cookies) — fall through to the
     * OS preference rather than failing. */
  }

  const dark = stored
    ? stored === "Dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;

  document.documentElement.dataset.themeMode = dark ? "Dark" : "Light";
})();
