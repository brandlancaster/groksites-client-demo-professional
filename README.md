# Vellumcroft Accounting — Grok Sites demo

This is a **fictional** portfolio demo for [Grok Sites](https://gs-groksites.pages.dev). Vellumcroft Accounting is not a real business, Birchmead is not a real town, and nothing on the site is an offer of professional services.

Live URL: https://gs-demo-professional.pages.dev

## The business (fictional)

A small-business accounting, bookkeeping, and tax practice. The site describes accounting and tax services only. Credentials are labeled **Sample credential**. Prices, hours, and the tax-deadline list are sample or illustrative.

- Phone: (555) 555-0163 (`tel:+15555550163`)
- Email: hello@vellumcroft.example.com
- Address: 14 Quill Court, Birchmead (fictional)

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services (bookkeeping, tax prep, payroll, advisory) |
| `packages.html` | Packages (sample monthly tiers and add-ons) |
| `resources.html` | Resources (sample article cards and an illustrative deadline list) |
| `book.html` | Book a consultation (placeholder calendar and form) |
| `about.html` | About |
| `404.html` | Not found |

The form and calendar show a sample confirmation only. They do not send, store, or book anything.

## How to edit

- **Colors, fonts, and spacing** live in the `:root` block at the top of `styles.css`.
- **Shared behavior** (mobile nav, sample form, calendar placeholder) is in `script.js`.
- **Copy** is in each HTML page. Keep the demo bar and the “fictional business” line on every page.
- **Images** sit in `images/` as optimized WebP. Originals, if you need to recrop them, belong in `images/src/` (that folder is gitignored).
- **Contact details and prices** can be changed in the HTML. Sample prices also appear on the Home and Packages pages, so update both.

## Local preview

From this directory:

```bash
python3 -m http.server 8998
```

Then open http://localhost:8998

`_preview/` screenshots are gitignored and are not deployed.

## Deploy

Static HTML, CSS, and JS. The Cloudflare Pages project is `gs-demo-professional`. The site is served with `noindex`.
