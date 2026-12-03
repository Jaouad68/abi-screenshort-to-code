import { getStripe, getAdmin, must, siteUrl, readJson, send, fail, allow, HttpError } from '../lib/server.js';
import { parseItems, priceItems } from '../lib/cart.js';

// POST /api/checkout  { items: [{ id, size, qty }] }
// En-tête facultatif : Authorization: Bearer <jeton Supabase> pour rattacher la commande au compte.
// Vérifie stock et prix en base, enregistre la commande « pending », puis ouvre Stripe Checkout.
export default async function handler(req, res) {
  let orderId = null;
  try {
    allow(req, res, 'POST');
    const { items: raw } = await readJson(req);
    const items = parseItems(raw);
    const db = getAdmin();

    // Compte client (facultatif) : le jeton est vérifié par Supabase, jamais cru sur parole.
    let user = null;
    const auth = req.headers.authorization || '';
    if (auth.startsWith('Bearer ')) {
      const { data, error } = await db.auth.getUser(auth.slice(7));
      if (error || !data?.user) throw new HttpError(401, 'Session expirée, reconnecte-toi.');
      user = data.user;
    }

    const products = must(
      await db.from('products').select('id, name, price_cents, active, variants(size, stock)').in('id', [...new Set(items.map((i) => i.id))]),
      'lecture du catalogue',
    );
    const { lines, subtotal, shipping } = priceItems(items, products);

    const order = must(
      await db.from('orders').insert({ user_id: user?.id ?? null, email: user?.email ?? null, subtotal_cents: subtotal }).select('id').single(),
      'création de la commande',
    );
    orderId = order.id;
    must(await db.from('order_items').insert(lines.map((l) => ({ ...l, order_id: orderId }))), 'lignes de commande');

    const base = siteUrl(req);
    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      locale: 'fr',
      client_reference_id: orderId,
      metadata: { order_id: orderId },
      payment_intent_data: { metadata: { order_id: orderId } },
      ...(user?.email ? { customer_email: user.email } : {}),
      line_items: lines.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency: 'eur',
          unit_amount: l.unit_price_cents,
          tax_behavior: 'inclusive',
          product_data: { name: `${l.name}, taille ${l.size}`, metadata: { product_id: l.product_id, size: l.size } },
        },
      })),
      shipping_address_collection: { allowed_countries: ['FR', 'BE', 'LU', 'CH', 'MC'] },
      shipping_options: [{
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: shipping ? 'Livraison standard' : 'Livraison offerte',
          fixed_amount: { amount: shipping, currency: 'eur' },
          tax_behavior: 'inclusive',
          delivery_estimate: { minimum: { unit: 'business_day', value: 2 }, maximum: { unit: 'business_day', value: 4 } },
        },
      }],
      phone_number_collection: { enabled: false },
      success_url: `${base}/merci.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/?panier=1`,
    });

    must(await db.from('orders').update({ stripe_session_id: session.id }).eq('id', orderId), 'liaison Stripe');
    send(res, 200, { url: session.url });
  } catch (err) {
    // Commande créée mais Stripe a échoué : on la retire pour ne pas laisser de commande orpheline.
    if (orderId) {
      try { await getAdmin().from('orders').delete().eq('id', orderId).is('stripe_session_id', null); } catch {}
    }
    fail(res, err);
  }
}
