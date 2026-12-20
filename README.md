# ORVEXIA Showcase

Screenshots and small, real pieces of code from the products I build at **ORVEXIA Technologies LLC**.
The full products live in private repositories; what is here is safe to share and runs on its own.

**Author:** Ernys Nápoles Favier · Software Developer + AI Builder · [orvexia.dev](https://orvexia.dev) · [LinkedIn](https://www.linkedin.com/in/ernysnapoles)

## Live products

| | |
|---|---|
| ![orvexiatech.com](screenshots/orvexiatech.png) | ![Services](screenshots/orvexiatech-services.png) |
| **orvexiatech.com**: company site, catalog with the real status of each product | **/services**: websites, mini apps, mobile apps and AI for WhatsApp, with published prices |
| ![ORVEXIA Store](screenshots/orvexia-store.png) | ![bcbazone.com](screenshots/bcbazone.png) |
| **orvexia.store**: online store built from scratch | **bcbazone.com**: study platform for ABA professionals (login, payments, bot protection) |
| ![Portfolio](screenshots/portfolio.png) | ![Mobile](screenshots/orvexiatech-mobile.png) |
| **orvexia.dev**: my portfolio | Every site is mobile-first |

## New: ORVEXIA Notes and two demos (December 2026)

| | |
|---|---|
| ![ORVEXIA Notes](screenshots/orvexia-notes.png) | ![ORVEXIA Notes list view](screenshots/orvexia-notes-list.png) |
| **ORVEXIA Notes 1.0**: quick-notes app for Windows (Electron). Floating sticky notes always on top, global hotkeys, folders and #tags, “/” blocks, reminders, a PIN vault with AES-256-GCM encryption, hourly backups and optional AI with your own key. [Product page](https://orvexia.dev/notes/) · [request it on WhatsApp](https://wa.me/13465014869) | List view with the editor, colors, folders and reminders |
| ![CargoLink RD](screenshots/cargolink-rd.png) | ![Studio Aurora](screenshots/studio-aurora.png) |
| **CargoLink RD** (demo): freight and moving app with monthly memberships, fixed price before booking, live map tracking and a business panel. [Open the demo](https://orvexia.dev/demos/cargolink-rd/) | **Studio Aurora** (demo): website for an architecture and interior design studio with a scroll-built hero, galleries, estimator, booking and an AI assistant in 7 languages. [Open the demo](https://orvexia.dev/demos/studio-aurora/) |

CargoLink RD and Studio Aurora are fictional brands with sample data, built by ORVEXIA to show what we make.

## Code samples (`snippets/`)

| File | From | What it shows |
|---|---|---|
| [`safe-link.js`](snippets/safe-link.js) | ORVEXIA Business NFC | Basic anti-phishing check for links people put on an NFC card |
| [`activation-code.js`](snippets/activation-code.js) | ORVEXIA Business NFC | One-time activation codes: random, shown once, only the SHA-256 hash is stored |
| [`vcard.js`](snippets/vcard.js) | ORVEXIA Business NFC | "Save contact" button: builds a vCard in the browser |
| [`security-headers.toml`](snippets/security-headers.toml) | My Netlify sites | The security headers I put on every site |

Run the JavaScript samples with Node 18+:

```bash
node snippets/safe-link.js
node snippets/activation-code.js
node snippets/vcard.js
```

## Stack
JavaScript · TypeScript · React · Node.js · Electron · Supabase/PostgreSQL · Cloudflare · Netlify · Stripe · Playwright · Claude API

© 2026 ORVEXIA Technologies LLC. Code samples under the MIT License.
