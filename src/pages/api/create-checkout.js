import Stripe from "stripe";

// This endpoint runs server-side (serverless function on deploy).
// It must never be prerendered, so it can read the secret key at runtime.
export const prerender = false;

export async function POST({ request }) {
  // On Netlify the env var is injected at runtime into process.env. Astro's
  // import.meta.env only carries build-time vars, so read process.env first
  // and fall back to import.meta.env for local `astro dev`.
  const secretKey =
    process.env.STRIPE_SECRET_KEY || import.meta.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return json({ error: "Stripe nu este configurat (lipsește cheia)." }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Cerere invalidă." }, 400);
  }

  // Validate the amount server-side — never trust the client.
  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || amount < 1 || amount > 100000) {
    return json({ error: "Sumă invalidă." }, 400);
  }

  const stripe = new Stripe(secretKey);
  const origin =
    request.headers.get("origin") ||
    process.env.SITE_URL ||
    import.meta.env.SITE_URL ||
    "";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "ron",
            product_data: { name: "Donație" },
            // Stripe expects the smallest currency unit (bani). 1 leu = 100 bani.
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/multumim`,
      cancel_url: `${origin}/doneaza`,
    });

    return json({ url: session.url }, 200);
  } catch (err) {
    console.error("Stripe error:", err);
    // TEMP DEBUG: surface the real Stripe reason to the client so we can
    // diagnose setup issues (key mode, permissions, currency, activation).
    // Revert to a generic message once payments work.
    return json(
      {
        error: "Nu am putut iniția plata.",
        debug: {
          type: err?.type,
          code: err?.code,
          message: err?.message,
          keyPrefix: secretKey ? secretKey.slice(0, 7) : null,
        },
      },
      500
    );
  }
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
