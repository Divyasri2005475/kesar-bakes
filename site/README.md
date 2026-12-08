# Kesar Bakes landing page

A responsive landing page for a fictional home bakery: menu, why us, reviews and an enquiry form.
Kesar Bakes is fictional and made for an EdVyro practice project.

**Live page:** (paste your Netlify or GitHub Pages link here)

## Screenshots
| Phone (360 px) | Laptop (1280 px) |
|---|---|
| ![Phone](screenshots/phone-360.png) | ![Laptop](screenshots/laptop-1280.png) |

## What I built
- Plain HTML, CSS and a small JavaScript file (no frameworks), built mobile first.
- Sections: hero, 8 menu cards, why us, sample reviews, enquiry form, footer.
- Menu cards use CSS Grid: 1 column on phone, 2 on tablet, 3 on laptop, 4 on wide screens.
- Colours from the brief. Text is cocoa on cream, white or saffron (4.5:1 or better). Saffron is used only for backgrounds, borders and badges. Small green text uses the darker leaf #3E6B34.
- Form: visible labels, required fields marked in words, radio group in a fieldset with legend, exact error messages from the spec, delivery address shown only for delivery, custom cakes need a date of tomorrow or later.
- Form is sent with **Netlify Forms** (`data-netlify="true"`). It does not ask for payment details.
- Extra features: menu category filter tabs; "Enquire about this" buttons that fill the form; live price estimate with the FIRSTBITE code (10% off); "Open now" badge using Indore time; FAQ built with details/summary; back-to-top button; facts strip and offer sticker.
- Optional upgrade: light scroll reveal on reviews and why-us items, switched off when the visitor has reduced motion turned on.

## Image compression
| File | Before (KB) | After (KB) | Size (px) | Format |
|---|---|---|---|---|
| hero | 370 | 20 (1600) / 8 (800) | 1600 x 900, 800 x 450 | WebP q72 |
| cakes | 250 | 10 | 800 x 600 | WebP q72 |
| cookies | 225 | 6 | 800 x 600 | WebP q72 |
| brownies-cupcakes | 213 | 4 | 800 x 600 | WebP q72 |
| banana-bread | 213 | 4 | 800 x 600 | WebP q72 |

## How I checked it
- No sideways scrolling at 360 px: yes
- Every link works: (say how you checked, for example clicked every nav link and button)
- Lighthouse (mobile): Performance __, Accessibility __, Best practices __, SEO __

## What I would improve next
- Render the menu from `menu.json` with JavaScript (Task 3).
- Add a WhatsApp order button.
