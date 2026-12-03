// Buy it / Make it: switch everything except the heading and the image
const typeButtons = document.querySelectorAll(".type-buttons button");
const productLayout = document.querySelector(".product-layout");

function showType(type) {
    typeButtons.forEach((button) => {
        button.setAttribute("aria-pressed", button.dataset.type === type);
    });

    // The back link opens the products page with the same choice
    const backLink = document.querySelector(".back-link");
    backLink.href = `index.html?type=${type}`;

    // CSS shows the "Make it" content when the layout has this class
    productLayout.classList.toggle("show-make", type === "make");
}

typeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        showType(button.dataset.type);
    });
});

// Add to cart: a size must be chosen first
const cartButtons = document.querySelectorAll(".add-to-cart");

cartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        // Find the Buy it or Make it part this button belongs to
        const option = button.closest(".product-option");
        const selectedSize = option.querySelector("input[type='radio']:checked");
        const message = option.querySelector(".cart-message");

        if (!selectedSize) {
            message.textContent = "Please choose a size first.";
            return;
        }

        message.textContent = `Size ${selectedSize.value} added to cart.`;
    });
});

// The products page links to product.html?id=1&type=make.
// Read the type from the address and show the right information
const params = new URLSearchParams(window.location.search);
const typeFromUrl = params.get("type");

if (typeFromUrl === "buy" || typeFromUrl === "make") {
    showType(typeFromUrl);
}