# AGENTS.md

- Landing page lives in src/routes/index.tsx; the checkout link is the CHECKOUT_URL constant there — why: single place to swap the payment link.
- System screenshots are CDN assets referenced via src/assets/*.asset.json pointers — why: keeps media out of the repo.
