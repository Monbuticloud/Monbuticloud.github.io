/// Theme mode — isDarkMode property + data-theme-mode attribute
/// data-theme-mode="Dark" | "Light" — sets CSS custom props
///
/// The initial value comes from `theme.js`, which runs in <head> so there is no
/// flash of the wrong palette. This file owns the toggle and the stored
/// preference; both use the same localStorage key.

const THEME_STORAGE_KEY = "theme-mode";

(function initThemeMode() {
  Object.defineProperty(document.documentElement, "isDarkMode", {
    get() {
      return this.dataset.themeMode === "Dark";
    },
    set(enabled) {
      this.dataset.themeMode = enabled ? "Dark" : "Light";
    },
    configurable: true,
    enumerable: true,
  });
})();

/// Theme toggle — `[data-theme-toggle]` flips the mode and persists the choice.
/// The button shows the mode currently in effect and is labelled with the
/// action it performs, so the icon and the accessible name never disagree.

(function initThemeToggle() {
  const buttons = document.querySelectorAll("[data-theme-toggle]");
  if (buttons.length === 0) return;

  function sync() {
    const dark = document.documentElement.isDarkMode;

    buttons.forEach((button) => {
      const label = dark ? "Switch to light theme" : "Switch to dark theme";

      button.setAttribute("aria-label", label);
      button.title = label;

      const text = button.querySelector("[data-theme-text]");
      if (text) text.textContent = dark ? "Dark" : "Light";

      const icon = button.querySelector("use");
      if (icon) {
        icon.setAttribute(
          "href",
          `/static/assets/icons.svg#${dark ? "moon" : "sun"}`,
        );
      }
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const dark = !document.documentElement.isDarkMode;

      document.documentElement.isDarkMode = dark;

      try {
        localStorage.setItem(THEME_STORAGE_KEY, dark ? "Dark" : "Light");
      } catch {
        /* Storage blocked: the choice still applies for this page view. */
      }

      sync();
    });
  });

  sync();
})();

/// 3D Tilt — cursor-driven perspective tilt for .tilt elements

(function initTilt() {
  const TILT_MAX = 10;

  const elements = document.querySelectorAll(".tilt");

  elements.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((mouseY - centerY) / centerY) * -TILT_MAX;
      const rotateY = ((mouseX - centerX) / centerX) * TILT_MAX;

      el.style.setProperty("--tilt-x", `${rotateX}deg`);
      el.style.setProperty("--tilt-y", `${rotateY}deg`);
    });

    el.addEventListener("mouseleave", () => {
      el.style.removeProperty("--tilt-x");
      el.style.removeProperty("--tilt-y");
    });
  });
})();
