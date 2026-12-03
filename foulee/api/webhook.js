import { getStripe, readRaw, send, fail, allow, HttpError } from '../lib/server.js';
import { settleSession, expireSession } from '../lib/orders.js';

// POST /api/webhook  (appelé par Stripe)
// Signature vérifiée, puis mise à jour de la commande en base.
export default async function handler(req, res) {
  try {
    allow(req, res, 'POST');
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret) throw new HttpError(500, 'STRIPE_WEBHOOK_SECRET manquante.');
    const signature = req.headers['stripe-signature'];
    if (!signature) throw new HttpError(400, 'Signature absente.');

    const stripe = getStripe(); // hors du try : une erreur de configuration ne doit pas passer pour une signature invalide
    const raw = await readRaw(req);
    let event;
    try {
      event = stripe.webhooks.constructEvent(raw, signature, secret);
    } catch {
      throw new HttpError(400, 'Signature invalide.');
    }

    const session = event.data.object;
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded':
        await settleSession(session);
        break;
      case 'checkout.session.expired':
      case 'checkout.session.async_payment_failed':
        await expireSession(session);
        break;
      default:
        break;
    }
    // Identifiants seulement, aucune donnée personnelle dans les journaux.
    console.log(JSON.stringify({ stripe_event: event.id, type: event.type, session: session?.id ?? null }));
    send(res, 200, { received: true });
  } catch (err) {
    fail(res, err);
  }
}
