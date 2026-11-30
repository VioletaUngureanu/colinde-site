# colinde-site

A small static website for a carol (colinde) concert: browse and search song
lyrics, and make a one-time donation via Stripe.

Built with [Astro](https://astro.build/). The lyrics pages are fully static;
a single serverless endpoint (`/api/create-checkout`) creates the Stripe
Checkout session so card data never touches this site.

## Features

- **Colinde** — list, search (by title or lyrics), and per-song pages with
  prev/next navigation.
- **Donations** — suggested amounts **and** a custom amount, in RON (lei),
  paid on Stripe's hosted checkout page.

## Project structure

```
src/
  data/colinde.js            # the carols — add/edit songs here
  layouts/Layout.astro       # shared page shell + styles
  pages/
    index.astro              # home: song list + search
    colinde/[slug].astro     # one page per carol
    doneaza.astro            # donation form
    multumim.astro           # thank-you page (Stripe success redirect)
    api/create-checkout.js   # serverless: creates the Stripe session
```

## Adding or editing carols

Edit `src/data/colinde.js`. Copy an existing block and change `slug` (must be
unique), `title`, and `lyrics`. Separate stanzas with a blank line.

## Run locally

```bash
npm install
cp .env.example .env     # then paste your Stripe TEST secret key into .env
npm run dev
```

Open http://localhost:4321. Use a Stripe
[test card](https://stripe.com/docs/testing) such as `4242 4242 4242 4242`
with any future expiry and any CVC.

## Configure Stripe

1. Create a Stripe account and get your API keys from the
   [dashboard](https://dashboard.stripe.com/apikeys).
2. Put the **test** secret key (`sk_test_...`) in `.env` as `STRIPE_SECRET_KEY`.
3. Test the full flow locally before switching to your live key.

The currency is set to RON in `src/pages/api/create-checkout.js` — change
`currency: "ron"` there (and the labels in `doneaza.astro`) if needed.

## Deploy (free tiers)

This uses one serverless function, so deploy to a host that supports them:

- **Netlify** — `npm i @astrojs/netlify`, add the adapter to `astro.config.mjs`.
- **Vercel** — `npm i @astrojs/vercel`, add the adapter.
- **Cloudflare Pages** — `npm i @astrojs/cloudflare`, add the adapter.

On any of them, set `STRIPE_SECRET_KEY` as an environment variable in the
host's dashboard (do **not** commit it). See the
[Astro deploy docs](https://docs.astro.build/en/guides/deploy/) for the exact
adapter snippet.

## Going live

Replace the test key with your live key (`sk_live_...`) only after you have
tested donations, including a declined card, end to end.
