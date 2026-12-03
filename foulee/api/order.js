import { getStripe, getAdmin, must, send, fail, allow, HttpError, SESSION_ID } from '../lib/server.js';
import { settleSession } from '../lib/orders.js';

// GET /api/order?session_id=cs_test_...
// Résumé de la commande pour la page de remerciement : articles et montants, sans e-mail ni adresse.
// Si le webhook n'est pas encore passé, interroge Stripe et règle la commande (idempotent).
export default async function handler(req, res) {
  try {
    allow(req, res, 'GET');
    const sessionId = new URL(req.url, 'http://x').searchParams.get('session_id') || '';
    if (!SESSION_ID.test(sessionId)) throw new HttpError(400, 'Lien de commande invalide.');

    const db = getAdmin();
    const load = async () => must(
      await db.from('orders')
        .select('id, status, subtotal_cents, shipping_cents, total_cents, created_at, order_items(name, size, quantity, unit_price_cents)')
        .eq('stripe_session_id', sessionId).maybeSingle(),
      'lecture de la commande',
    );

    let order = await load();
    if (!order) throw new HttpError(404, 'Commande introuvable.');
    if (order.status === 'pending') {
      const session = await getStripe().checkout.sessions.retrieve(sessionId);
      if (await settleSession(session)) order = await load();
    }

    send(res, 200, {
      reference: order.id.slice(0, 8).toUpperCase(),
      status: order.status,
      items: order.order_items,
      subtotal_cents: order.subtotal_cents,
      shipping_cents: order.shipping_cents,
      total_cents: order.total_cents ?? order.subtotal_cents,
      created_at: order.created_at,
    });
  } catch (err) {
    fail(res, err);
  }
}
