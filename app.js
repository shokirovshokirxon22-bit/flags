const regionFilter = document.querySelector(".region-filter");
const regionButton = document.querySelector(".region-filter__button");
const regionLabel = document.querySelector(".region-filter__label");
const regionOptions = document.querySelectorAll(".region-filter__menu li");
const darkModeButton = document.querySelector(".dark-light");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode-active");
    if (darkModeButton) {
        darkModeButton.textContent = "Light Mode";
        darkModeButton.setAttribute("aria-pressed", "true");
    }
}

if (darkModeButton) {
    darkModeButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode-active");
        darkModeButton.textContent = isDark ? "Light Mode" : "Dark Mode";
        darkModeButton.setAttribute("aria-pressed", String(isDark));
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

if (regionFilter && regionButton) {
    regionFilter.classList.add("is-open");

    regionButton.addEventListener("click", () => {
        const isOpen = regionFilter.classList.toggle("is-open");
        regionButton.setAttribute("aria-expanded", String(isOpen));
    });

    regionOptions.forEach((option) => {
        option.addEventListener("click", () => selectRegion(option));
        option.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectRegion(option);
            }
        });
    });

    document.addEventListener("click", (event) => {
        if (!regionFilter.contains(event.target)) {
            regionFilter.classList.remove("is-open");
            regionButton.setAttribute("aria-expanded", "false");
        }
    });
}

function selectRegion(option) {
    regionLabel.textContent = option.dataset.region;
    regionOptions.forEach((item) => item.setAttribute("aria-selected", "false"));
    option.setAttribute("aria-selected", "true");
    regionFilter.classList.remove("is-open");
    regionButton.setAttribute("aria-expanded", "false");
    regionButton.focus();
}