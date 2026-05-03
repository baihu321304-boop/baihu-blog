const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const posts = document.querySelectorAll(".post-card");
const emptyState = document.getElementById("emptyState");

const savedTheme = localStorage.getItem("theme") || "light";
root.setAttribute("data-theme", savedTheme);
updateThemeToggle(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentTheme = root.getAttribute("data-theme") || "light";
        const nextTheme = currentTheme === "light" ? "dark" : "light";

        root.setAttribute("data-theme", nextTheme);
        localStorage.setItem("theme", nextTheme);
        updateThemeToggle(nextTheme);
    });
}

if (searchInput) {
    searchInput.addEventListener("input", applyPostFilters);
}

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        categoryButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        applyPostFilters();
    });
});

function updateThemeToggle(theme) {
    if (!themeToggle) {
        return;
    }

    themeToggle.textContent = theme === "dark" ? "☀" : "☾";
}

function applyPostFilters() {
    if (!posts.length) {
        return;
    }

    const query = (searchInput?.value || "").trim().toLowerCase();
    const activeCategory = document.querySelector(".category-btn.active")?.dataset.filter || "all";
    let visibleCount = 0;

    posts.forEach((post) => {
        const title = post.querySelector("h2")?.textContent.toLowerCase() || "";
        const excerpt = post.querySelector("p")?.textContent.toLowerCase() || "";
        const category = post.dataset.category;
        const matchesQuery = !query || title.includes(query) || excerpt.includes(query);
        const matchesCategory = activeCategory === "all" || category === activeCategory;
        const shouldShow = matchesQuery && matchesCategory;

        post.hidden = !shouldShow;

        if (shouldShow) {
            visibleCount += 1;
        }
    });

    if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
    }
}
