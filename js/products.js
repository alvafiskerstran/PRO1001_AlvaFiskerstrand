// Buy it / Make it: switch the information shown on the product cards
const typeButtons = document.querySelectorAll(".hero-buttons button");
const productGrid = document.getElementById("product-grid");

// Show either "buy" or "make" information on all cards
function showType(type) {
    // Mark the clicked button as selected, and the other as not selected
    typeButtons.forEach((button) => {
        const isSelected = button.dataset.type === type;
        button.setAttribute("aria-pressed", isSelected);
    });

    // CSS shows the "Make it" information when the grid has this class
    productGrid.classList.toggle("show-make", type === "make");
    updateCards();

    // Add the chosen type to the links on the cards,
    // so the product page opens with the same choice
    document.querySelectorAll(".card-title a").forEach((link) => {
        const url = new URL(link.href);
        url.searchParams.set("type", type);
        link.href = url.href;
    });
}

// Run showType when one of the buttons is clicked
typeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        showType(button.dataset.type);
    });
});

// Category and sort dropdowns
const categorySelect = document.getElementById("category-select");
const sortSelect = document.getElementById("sort-select");

// All cards, in the order they have in the HTML ("Recommended" order)
const cards = Array.from(productGrid.querySelectorAll(".card"));

// The whole card is clickable: go to the product page.
// The title link is kept, so keyboard and screen reader users can still use it
cards.forEach((card) => {
    const link = card.querySelector(".card-title a");

    card.addEventListener("click", (event) => {
        // If the title link itself was clicked, let it work as normal
        if (event.target.closest("a")) {
            return;
        }

        window.location.href = link.href;
    });
});

// Show the right cards, in the right order
function updateCards() {
    const category = categorySelect.value;
    const sort = sortSelect.value;

    // Sort by the price that is shown: product price or pattern price
    const priceKey = productGrid.classList.contains("show-make") ? "patternPrice" : "price";

    // 1. Filter: hide cards that are not in the chosen category
    cards.forEach((card) => {
        card.hidden = category !== "all" && card.dataset.category !== category;
    });

    // 2. Sort: make a copy, so the original order is kept for "Recommended"
    const sortedCards = [...cards];

    if (sort === "price-low") {
        sortedCards.sort((a, b) => Number(a.dataset[priceKey]) - Number(b.dataset[priceKey]));
    }

    if (sort === "price-high") {
        sortedCards.sort((a, b) => Number(b.dataset[priceKey]) - Number(a.dataset[priceKey]));
    }

    // 3. Put the cards back in the grid in the new order
    sortedCards.forEach((card) => {
        productGrid.appendChild(card);
    });
}

// Update the cards when a dropdown changes
categorySelect.addEventListener("change", updateCards);
sortSelect.addEventListener("change", updateCards);

// The menu links to index.html?type=buy or ?type=make.
// Read the type from the address and show the right information
const params = new URLSearchParams(window.location.search);
const typeFromUrl = params.get("type");

if (typeFromUrl === "buy" || typeFromUrl === "make") {
    showType(typeFromUrl);
}