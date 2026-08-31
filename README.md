# PharmaShield AI — Demo Build

A fully working front-end prototype of the platform described in the brief:
landing page, auth flows, patient dashboard, medicine search, AI interaction
checker, fake-medicine verification, barcode/QR scan simulation, medicine
comparison, side-effect checker, reminders, allergy checker, fake-medicine
reporting, AI chatbot, and an admin panel with charts.

## Run it
No build step needed — it's static HTML/CSS/JS.
1. Open `index.html` directly in a browser, **or**
2. From this folder: `python3 -m http.server 8000` then visit `http://localhost:8000`

## What's real vs. simulated
- **UI, layout, animations, all page flows** — fully built and interactive.
- **Medicine database, interaction data, verification registry** — realistic
  sample data in `data.js` (8 medicines, a pairwise interaction matrix, 4
  verification records), not a live pharmacology database.
- **"AI" logic** — the interaction checker and chatbot use rule-based logic
  (lookup tables + keyword matching) that mimics what an AI service would
  return, so the UX is real even though there's no model behind it yet.
- **Auth, reminders, reports** — client-side only; nothing is persisted to a
  server or saved between page reloads.

## Wiring up a real backend
The code is deliberately structured so each mock function is a drop-in
replacement point:
- `data.js` → replace with `fetch()` calls to a FastAPI backend backed by
  MySQL (matches the schema implied by `MEDICINES`, `INTERACTIONS`,
  `VERIFICATION_RECORDS`).
- `chatbotReply()` → replace with a call to an LLM API.
- `lookupInteraction()` → replace with a real drug-interaction service query.
- Auth buttons in `app.js` (`loginBtn`, `registerBtn`, `otpBtn`) → wire to
  JWT-based endpoints.

## Files
- `index.html` — all pages/markup
- `styles.css` — design tokens + component styles
- `app.js` — routing + module logic
- `data.js` — mock database + rule-based "AI" behaviors

## Disclaimer
This is an educational prototype. It is not connected to real drug
databases and must not be used for actual medical decisions.
