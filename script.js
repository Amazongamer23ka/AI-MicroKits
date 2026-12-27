
/* =========================
   AI MICROKITS - JAVASCRIPT
========================= */

// Resource database

const resources = [
    {
        title: "Viral Hooks Generator",
        category: "video",
        description: "Ready-to-use hooks for engaging short videos.",
        format: "TXT",
        size: "15 KB",
        status: "Coming soon"
    },
    {
        title: "Shorts Caption Kit",
        category: "video",
        description: "Subtitle templates for short-form content.",
        format: "ZIP",
        size: "100 KB",
        status: "Coming soon"
    },
    {
        title: "Multilingual Caption Kit",
        category: "language",
        description: "Organize captions for international audiences.",
        format: "ZIP",
        size: "100 KB",
        status: "Coming soon"
    }
];

// Search resources

function searchResources() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    const query = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".resource-card");

    cards.forEach(card => {
        const content = card.textContent.toLowerCase();

        card.style.display = content.includes(query)
            ? ""
            : "none";
    });

    showEmptyMessage();
}

// Filter resources by category

function filterCategory(category) {
    const cards = document.querySelectorAll(".resource-card");

    cards.forEach(card => {
        const cardCategory = card.dataset.category;

        const matches =
            category === "all" ||
            cardCategory === category;

        card.style.display = matches ? "" : "none";
    });

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.value = "";
    }

    showEmptyMessage();
}

// Empty search message

function showEmptyMessage() {
    const cards = document.querySelectorAll(".resource-card");
    const emptyMessage = document.getElementById("emptyMessage");

    if (!emptyMessage) return;

    const visibleCards = Array.from(cards).filter(
        card => card.style.display !== "none"
    );

    emptyMessage.style.display =
        visibleCards.length === 0 ? "block" : "none";
}

// Initialize website

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", searchResources);
    }

    console.log("AI MicroKits successfully loaded.");

});
// Category view

function showCategory() {
    const grid = document.getElementById("categoryGrid");
    const view = document.getElementById("categoryView");
    if (!grid || !view) return;

    const names = { video: "Video Kits", language: "Language Kits", visual: "Visual Kits", workflow: "Workflow Kits" };
    const key = location.hash.slice(1);
    const valid = Object.hasOwn(names, key);

    grid.hidden = valid;
    view.hidden = !valid;
    if (!valid) return;

    document.getElementById("categoryTitle").textContent = names[key];
    let count = 0;
    view.querySelectorAll(".resource-card").forEach(card => {
        card.hidden = card.dataset.category !== key;
        if (!card.hidden) count++;
    });
    document.getElementById("categoryEmpty").hidden = count > 0;
}

// Download history

const HISTORY_KEY = "microkitsDownloads";

function readHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

function saveDownload(title, page) {
    const list = readHistory().filter(item => item.title !== title);
    list.unshift({ title, page, date: new Date().toISOString() });
    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
    } catch {}
}

function renderHistory() {
    const ul = document.getElementById("historyList");
    if (!ul) return;

    const list = readHistory();
    ul.replaceChildren(...list.map(item => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "resources/" + item.page;
        a.textContent = item.title;
        li.append(a, " · " + new Date(item.date).toLocaleString());
        return li;
    }));
    document.getElementById("historyEmpty").hidden = list.length > 0;
    document.getElementById("clearHistory").hidden = list.length === 0;
}

window.addEventListener("hashchange", showCategory);
window.addEventListener("pageshow", renderHistory);

document.addEventListener("click", event => {
    if (event.target.closest("#clearHistory")) {
        try { localStorage.removeItem(HISTORY_KEY); } catch {}
        renderHistory();
        return;
    }

    const link = event.target.closest("a.btn");
    if (link && /myupload\.us|downloads\//.test(link.getAttribute("href"))) {
        saveDownload(
            document.querySelector("h1").textContent.trim(),
            location.pathname.split("/").pop()
        );
    }
});

showCategory();

// Deslizar devagar até os recursos
const browseButton = document.querySelector('.hero-buttons a[href="#resources"]');

browseButton?.addEventListener("click", event => {

    event.preventDefault();

    const DURATION = 1400; // maior = mais lento
    const header = document.querySelector(".header");
    const fixed = ["fixed", "sticky"].includes(getComputedStyle(header).position);
    const start = window.scrollY;
    const distance = document.getElementById("resources").getBoundingClientRect().top
        - (fixed ? header.offsetHeight : 0);
    const began = performance.now();

    let cancelled = false;
    const cancel = () => { cancelled = true; };
    ["wheel", "touchstart", "keydown"].forEach(type =>
        addEventListener(type, cancel, { once: true, passive: true }));

    function step(now) {
        if (cancelled) return;
        const t = Math.min((now - began) / DURATION, 1);
        const ease = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
        window.scrollTo({ top: start + distance * ease, behavior: "instant" });
        if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
});

// Contador de recursos
const resourceCount = document.getElementById("resourceCount");

if (resourceCount) {
    resourceCount.textContent =
        document.querySelectorAll("#resources article.resource-card").length;
}
