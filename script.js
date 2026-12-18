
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
