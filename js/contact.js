// Contact form: check the fields with JavaScript before "sending"
const form = document.getElementById("contact-form");
const successMessage = document.getElementById("form-success");

// Each field, the rule it must follow, and the message shown if it does not
const fields = [
    {
        input: document.getElementById("name"),
        isValid: (value) => value.length >= 2,
        message: "Please enter your name."
    },
    {
        input: document.getElementById("phone"),
        // Digits and spaces, 8–15 characters, may start with +
        isValid: (value) => /^\+?[0-9 ]{8,15}$/.test(value),
        message: "Please enter a valid phone number, for example 912 34 567."
    },
    {
        input: document.getElementById("email"),
        // Something, then @, then something, then a dot, then something
        isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: "Please enter a valid email address, for example name@example.com."
    },
    {
        input: document.getElementById("message"),
        isValid: (value) => value.length >= 10,
        message: "Please write a message of at least 10 characters."
    }
];

// Show an error under a field, and mark the field as invalid
function showError(input, message) {
    const errorElement = document.getElementById(input.id + "-error");
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", "true");
}

// Remove the error from a field
function clearError(input) {
    const errorElement = document.getElementById(input.id + "-error");
    errorElement.textContent = "";
    input.removeAttribute("aria-invalid");
}

// Check all fields when the form is sent
form.addEventListener("submit", (event) => {
    // Stop the page from reloading
    event.preventDefault();
    successMessage.textContent = "";

    let firstInvalidInput = null;

    fields.forEach((field) => {
        const value = field.input.value.trim();

        if (field.isValid(value)) {
            clearError(field.input);
        } else {
            showError(field.input, field.message);

            // Remember the first field with an error
            if (firstInvalidInput === null) {
                firstInvalidInput = field.input;
            }
        }
    });

    // If something is wrong: move focus to the first field with an error
    if (firstInvalidInput !== null) {
        firstInvalidInput.focus();
        return;
    }

    // Everything is correct: show a thank you message and empty the form
    successMessage.textContent = "Thank you! We'll get back to you within two working days.";
    form.reset();
});

// Remove the error as soon as the user starts correcting a field
fields.forEach((field) => {
    field.input.addEventListener("input", () => {
        clearError(field.input);
    });
});