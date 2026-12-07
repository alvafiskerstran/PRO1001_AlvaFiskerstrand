# PRO1001_AlvaFiskerstrand
---

# Arè Atelier – Webshop

A responsive webshop for **Arè Atelier**, a small clothing brand with timeless, ethically made clothes.
Customers can choose to **buy** a finished piece,
or **make** it themselves with a sewing pattern.

This project was made as the final Project Assignment in *Frontend Essentials* at Oslo Nye Fagskole.
It is a student-defined solution, approved by the teacher.

---

## Pages

- **Products** (`index.html`): All products as cards. Switch between *Buy it* and *Make it*, filter by category and sort by price.
- **Product** (`product.html`): One product (Elvira Top) with sizes, add to cart and details. Switches between *Buy it* and *Make it*.
- **Contact** (`contact.html`): Contact form with validation in JavaScript.

All pages share the same header (with currency selector) and footer.

---

## Features

- **Buy it / Make it:** the same products are shown with either the product price, or the pattern price, level and time.
- **Category filter and price sorting** on the products page.
- **Currency converter:** prices can be shown in NOK, SEK, EUR or USD, using exchange rates from an API. The chosen currency is remembered on all pages.
- **Responsive design** for mobile, tablet and desktop.
- **Mobile menu** with hamburger button, submenus and search field.
- **Form validation** in JavaScript, with clear error messages and a success message.
- **Shopping cart** on the product page (counts the items added, see limitations).
- **Accessibility:** semantic HTML, keyboard navigation, visible focus, skip link, labels and ARIA where needed.

---

## Technologies

- HTML5 (semantic elements)
- CSS3 (Flexbox, Grid, custom properties, media queries)
- JavaScript (ES6+): `async`/`await`, `fetch`, classes, arrow functions, template literals, array methods
- [Frankfurter API](https://frankfurter.dev) for exchange rates

No frameworks or build tools are used.

---

## How to run the project locally

1. Clone the repository:
or download it as a ZIP from GitHub (*Code → Download ZIP*) and unzip it.
2. Open the project folder in Visual Studio Code.
3. Install the extension **Live Server** (by Ritwick Dey).
4. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser.
An internet connection is needed for the currency converter.

**No API key is needed.** The Frankfurter API is free and open, so there is nothing to configure.

---

## API: Frankfurter

The currency selector in the header uses the [Frankfurter API](https://frankfurter.dev) to get the exchange rate from NOK to the chosen currency.

- **Endpoint used:** `https://api.frankfurter.dev/v2/rate/nok/{currency}`
- **Code:** `js/currency.js`
- **How it works:** When a currency is chosen, the rate is fetched with `fetch` and `async`/`await`, and all prices are converted.
- **Loading state:** "Loading exchange rates..." is shown while waiting.
- **Error handling:** If the API does not answer, the user gets a message and the prices are shown in NOK.
- **Accessibility:** The messages are shown in an element with `aria-live="polite"`, so screen readers read them out.

### Limitations, ethical considerations and possible bias

- **Approximate prices:** The API gives mid-market reference rates, not the exact rate the customer pays at their bank, so converted prices are marked as approximate.
- **Not real-time:** The rates are updated a few times a day.
- **Dependency on an external service:** If the API is down, prices are shown in NOK only.
- **Privacy:** According to the documentation, the API does not collect personal data. Only currency codes are sent.
- **Bias:** The rates come from official sources (central banks). Currencies not covered by these sources are not available.

---

## Accessibility and performance

- Tested with keyboard only (Tab, Shift + Tab, Enter, Space, arrow keys, Esc).
- Tested with Google Lighthouse on mobile, tablet and desktop.
  Final scores: 100 in Accessibility, Best Practices and SEO on all pages,
  and 92–100 in Performance (lowest on mobile, see below).
- HTML checked with the W3C Markup Validation Service.

---

## Known limitations

- **Search:** The search fields send the search word to the products page (`index.html?q=...`), but the products are not filtered yet.
- **Log in and cart icon:** Only visual, they do not open anything.
- **Shopping cart:** The cart only keeps the items while the product page is open. It is not saved, and the cart icon does not show the number of items.
- **Product page:** Only the Elvira Top has its own product page, as an example. All product cards open this page.
- **Our story and some footer links:** These pages are not made yet, so the links do not lead anywhere.
- **Contact form:** The form is validated, but the message is not sent. Sending email needs a server, which is not part of this project.
- **Font:** The logo and headings use *Copperplate*, which is installed on Mac and iOS. Other devices show a fallback font.
- **Product images:** Lighthouse suggested smaller images. I tested this, but the images lost visible quality, so I kept the original quality. This is the main reason for the lower performance score on mobile.
- **Caching and security headers:** Lighthouse suggested longer cache lifetimes and security headers. These are set on the web server, not in the code, so they could not be changed when running the project locally.

---

## Future improvements

- Search that filters the products.
- A working shopping cart, saved with `localStorage`, and a counter on the cart icon.
- Product pages for all products, created with JavaScript from the product data (using `?id=` in the address).
- Responsive images with `srcset`, so mobile devices download smaller versions.
- Our story pages and the remaining footer pages.
- Send the contact form to `contact@areatelier.no` with a form service.
- A web font, so the logo looks the same on all devices.

---

## Resources

- Course modules in *PRO1001-Frontend Essentials* (Oslo Nye Fagskole)
- [MDN Web Docs](https://developer.mozilla.org/) – HTML, CSS and JavaScript reference
- [Frankfurter API documentation](https://frankfurter.dev)
- [W3C Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [W3C Markup Validation Service](https://validator.w3.org/)
- [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) – local development server
- [Squoosh](https://squoosh.app) – image compression
- Google Lighthouse (Chrome DevTools)
- Claude (Anthropic) – used for translations, explaining new methods, and code review

---

## Credits

**Product images** are placeholders found on Pinterest, used only for this school project
and not for commercial use. The original photographers are unknown, and all rights belong to their owners.
They will be replaced with Arè Atelier's own photos.

| Product | Pinterest |
|---|---|
| Elvira Top | [Pinterest](https://no.pinterest.com/pin/1123014857096811097/) |
| Ana Dress | [Pinterest](https://no.pinterest.com/pin/799389002657588841/) |
| Emma Top | [Pinterest](https://no.pinterest.com/pin/810648001724021115/) |
| Mari Pants | [Pinterest](https://no.pinterest.com/pin/400046379424229607/) |
| Elsa Top | [Pinterest](https://no.pinterest.com/pin/850195235941080264/) |
| Hedda Dress | [Pinterest](https://no.pinterest.com/pin/1083960204100963088/) |
| Sara Dress | [Pinterest](https://no.pinterest.com/pin/569986896611085450/) |
| Thea Pants | [Pinterest](https://no.pinterest.com/pin/1123085225880136579/) |

- Icons: drawn by me in Adobe Illustrator
- Exchange rates: [Frankfurter](https://frankfurter.dev)

---

## Author

Alva Fiskerstrand – Oslo Nye Fagskole, 2026