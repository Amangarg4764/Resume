window.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".theme-toggle");
    var root = document.documentElement;

    // Light is the default resume theme.
    root.dataset.theme = "light";

    if (!toggle) return;

    toggle.setAttribute("aria-pressed", "true");
    toggle.setAttribute("aria-label", "Switch to dark theme");
    toggle.querySelector(".theme-toggle-icon").textContent = "☾";
    toggle.querySelector(".theme-toggle-label").textContent = "Dark";

    toggle.addEventListener("click", function () {
        var isLight = root.dataset.theme !== "light";

        if (isLight) {
            root.dataset.theme = "light";
        } else {
            delete root.dataset.theme;
        }

        toggle.setAttribute("aria-pressed", String(isLight));
        toggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
        toggle.querySelector(".theme-toggle-icon").textContent = isLight ? "☾" : "☀";
        toggle.querySelector(".theme-toggle-label").textContent = isLight ? "Dark" : "Light";

        document.querySelector('meta[name="theme-color"]').setAttribute("content", isLight ? "#f4f7fb" : "#0b1020");
    });
});
