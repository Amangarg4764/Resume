window.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    var root = document.documentElement;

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
    });
});
