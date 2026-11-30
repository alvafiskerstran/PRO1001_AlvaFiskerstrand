// Elements for the mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("main-nav");
const menuLabel = menuToggle.querySelector(".visually-hidden");

// Open or close the menu when the hamburger is clicked
menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");

    // Tell screen readers whether the menu is open or closed
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuLabel.textContent = isOpen ? "Close menu" : "Open menu";
});

// Close the mobile menu
function closeMenu() {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", false);
    menuLabel.textContent = "Open menu";
}

// Close the mobile menu when clicking outside the menu and the hamburger
document.addEventListener("click", (event) => {
    const clickedInside = event.target.closest(".main-nav, .menu-toggle");

    if (!clickedInside && mainNav.classList.contains("is-open")) {
        closeMenu();
    }
});

// Close the menu with the Escape key (keyboard users)
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", false);
        menuLabel.textContent = "Open menu";
        menuToggle.focus();
    }
});

/// Dropdowns: Shop, Our story and the desktop search
const submenuToggles = document.querySelectorAll(".submenu-toggle");
const searchButton = document.querySelector(".search-button");
const headerSearch = document.getElementById("header-search");
const searchInput = document.getElementById("search-desktop");

// Close all dropdowns, so only one can be open at a time
function closeDropdowns() {
    submenuToggles.forEach((button) => {
        button.parentElement.classList.remove("is-open");
        button.setAttribute("aria-expanded", false);
    });

    headerSearch.classList.remove("is-open");
    searchButton.setAttribute("aria-expanded", false);
}

// Shop and Our story
submenuToggles.forEach((button) => {
    button.addEventListener("click", () => {
        const menuItem = button.parentElement;
        const wasOpen = menuItem.classList.contains("is-open");

        closeDropdowns();

        // Open it again only if it was closed before the click
        if (!wasOpen) {
            menuItem.classList.add("is-open");
            button.setAttribute("aria-expanded", true);
        }
    });
});

// Desktop search
searchButton.addEventListener("click", () => {
    const wasOpen = headerSearch.classList.contains("is-open");

    closeDropdowns();

    if (!wasOpen) {
        headerSearch.classList.add("is-open");
        searchButton.setAttribute("aria-expanded", true);
        searchInput.focus();
    }
});

// Close dropdowns when clicking somewhere else on the page
document.addEventListener("click", (event) => {
    const clickedInside = event.target.closest(".has-submenu, .header-search, .search-button");

    if (!clickedInside) {
        closeDropdowns();
    }
});

// Close dropdowns with the Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeDropdowns();
    }
});