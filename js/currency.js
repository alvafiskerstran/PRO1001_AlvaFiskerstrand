// Currency: convert all prices on the page with exchange rates
// from the Frankfurter API (https://frankfurter.dev, no API key needed)
const currencySelect = document.getElementById("currency-select");
const currencyStatus = document.getElementById("currency-status");
const API_URL = "https://api.frankfurter.dev/v2/rate";

// Show a message to the user (only on pages that have a status element)
function setStatus(message) {
    if (currencyStatus) {
        currencyStatus.textContent = message;
    }
}

// Get the exchange rate from NOK to the chosen currency
async function getRate(currency) {
    // NOK to NOK is always 1, no need to ask the API
    if (currency === "NOK") {
        return 1;
    }

    const response = await fetch(`${API_URL}/nok/${currency.toLowerCase()}`);

    // fetch does not fail on errors like 404, so check the status ourselves
    if (!response.ok) {
        throw new Error(`The API answered with status ${response.status}`);
    }

    const data = await response.json();
    return data.rate;
}

// Format a price: "799 kr" for NOK, for example "€67.50" for other currencies
function formatPrice(amount, currency) {
    if (currency === "NOK") {
        return `${Math.round(amount)} kr`;
    }

    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: currency
    }).format(amount);
}

// Change all prices that have a data-nok value
function updatePrices(rate, currency) {
    const prices = document.querySelectorAll("[data-nok]");

    prices.forEach((price) => {
        const amountInNok = Number(price.dataset.nok);
        const label = price.dataset.label || "";
        price.textContent = label + formatPrice(amountInNok * rate, currency);
    });
}

// Remember the chosen currency, so it stays the same on all pages
function saveCurrency(currency) {
    try {
        localStorage.setItem("currency", currency);
    } catch (error) {
        // Storage may be blocked (private browsing). The page still works.
    }
}

function loadCurrency() {
    try {
        return localStorage.getItem("currency");
    } catch (error) {
        return null;
    }
}

// Get the rate and update the prices, with loading and error messages
async function changeCurrency(currency) {
    setStatus("Loading exchange rates...");

    try {
        const rate = await getRate(currency);
        updatePrices(rate, currency);
        saveCurrency(currency);

        if (currency === "NOK") {
            setStatus("");
        } else {
            setStatus(`Prices shown in ${currency} (approximate). Exchange rates: Frankfurter.`);
        }
    } catch (error) {
        // Something went wrong: tell the user and go back to NOK
        console.error(error);
        currencySelect.value = "NOK";
        updatePrices(1, "NOK");
        setStatus("Could not load exchange rates right now. Prices are shown in NOK.");
    }
}

// When the user picks a currency
currencySelect.addEventListener("change", () => {
    changeCurrency(currencySelect.value);
});

// When the page loads: use the currency chosen on another page
const savedCurrency = loadCurrency();

if (savedCurrency && savedCurrency !== "NOK") {
    currencySelect.value = savedCurrency;
    changeCurrency(savedCurrency);
}