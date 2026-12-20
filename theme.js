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


/* AI MicroKits - "Back to Resources" returns to the same scroll position */
(function () {
    var links = document.querySelectorAll("a");

    for (var i = 0; i < links.length; i++) {
        if (links[i].textContent.indexOf("Back to Resources") === -1) continue;

        links[i].addEventListener("click", function (event) {
            if (!document.referrer || window.history.length < 2) return;

            var from;
            try { from = new URL(document.referrer); } catch (e) { return; }

            var cameFromHome =
                from.origin === window.location.origin &&
                (/\/$/.test(from.pathname) || /\/index\.html$/.test(from.pathname));

            if (cameFromHome) {
                event.preventDefault();
                window.history.back();
            }
        });
    }
})();

/* AI MicroKits - home page remembers where you were in the list */
(function () {
    var KEY = "mk-home-scroll";
    var path = window.location.pathname;
    var isHome = /\/$/.test(path) || /\/index\.html$/.test(path);

    if (!isHome) return;

    document.addEventListener("click", function (event) {
        var link = event.target.closest ? event.target.closest("a") : null;
        var href = link ? (link.getAttribute("href") || "") : "";

        if (href.indexOf("resources/") === 0) {
            try { sessionStorage.setItem(KEY, String(window.scrollY)); } catch (e) {}
        }
    });

    var saved = null;
    try { saved = sessionStorage.getItem(KEY); } catch (e) {}

    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    var cameBack = nav && nav.type === "back_forward";

    if (saved === null || !cameBack) return;

    var top = parseInt(saved, 10);
    if (isNaN(top)) return;

    if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
    }

    function restore() {
        window.scrollTo({ top: top, behavior: "instant" });
    }

    window.addEventListener("load", function () {
        restore();
        setTimeout(function () {
            restore();
            if ("scrollRestoration" in window.history) {
                window.history.scrollRestoration = "auto";
            }
        }, 800);
    });
})();
