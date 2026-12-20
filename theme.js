/* AI MicroKits - theme toggle (dark / light) */
(function () {
    var KEY = "theme";
    var root = document.documentElement;

    function getSaved() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function save(value) {
        try { localStorage.setItem(KEY, value); } catch (e) {}
    }

    function apply(theme) {
        root.setAttribute("data-theme", theme);
    }

    function createButton() {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "theme-toggle";

        function refresh() {
            var isLight = root.getAttribute("data-theme") === "light";
            button.textContent = isLight ? "🌙" : "☀️";
            var label = isLight ? "Switch to dark theme" : "Switch to light theme";
            button.setAttribute("aria-label", label);
            button.title = label;
        }

        button.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
            apply(next);
            save(next);
            refresh();
        });

        refresh();
        document.body.appendChild(button);
    }

    apply(getSaved() === "light" ? "light" : "dark");
    createButton();
})();
