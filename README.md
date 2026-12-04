# PRO1001_AlvaFiskerstrand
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
- **Product images** are placeholders found online, used only for this school project
and not for commercial use. All rights belong to their owners.
They will be replaced with Arè Atelier's own photos.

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
| Ana Dress | [Pinterest] (https://no.pinterest.com/pin/799389002657588841/) |
| Emma Top | [Pinterest](https://no.pinterest.com/pin/810648001724021115/) |
| Mari Pants | [Pinterest](https://no.pinterest.com/pin/400046379424229607/) |
| Elsa Top | [Pinterest](https://no.pinterest.com/lens-search/) |
| Hedda Dress | [Pinterest](https://no.pinterest.com/pin/1083960204100963088/) |
| Sara Dress | [Pinterest](https://no.pinterest.com/pin/569986896611085450/) |
| Thea Pants | [Pinterest](https://no.pinterest.com/pin/1123085225880136579/) |

- Icons: drawn by me in Adobe Illustrator
- Exchange rates: [Frankfurter](https://frankfurter.dev)

---

## Author

Alva Fiskerstrand – Oslo Nye Fagskole, 2026