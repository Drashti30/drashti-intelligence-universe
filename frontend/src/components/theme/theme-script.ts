/* =========================================================
   DM INTELLIGENCE UNIVERSE
   Theme Initialization Engine
   ========================================================= */

export const THEME_STORAGE_KEY = "dm-theme";

export const themeScript = `
(function () {
  var preference = "system";

  try {
    preference =
      localStorage.getItem("dm-theme") || "system";
  } catch (error) {}

  var isDark =
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  var theme =
    preference === "dark"
      ? "dark"
      : preference === "light"
        ? "light"
        : isDark
          ? "dark"
          : "light";

  document.documentElement.setAttribute(
    "data-theme",
    theme
  );
})();
`;