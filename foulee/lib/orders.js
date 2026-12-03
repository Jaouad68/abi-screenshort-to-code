import { getAdmin, must } from './server.js';

// Marque payée la commande d'une session Stripe Checkout réglée et décompte le stock.
// Idempotent : appelé par le webhook et par la page de remerciement, seul le premier appel compte.
export async function settleSession(session) {
  const orderId = session.metadata?.order_id;
  if (!orderId || session.payment_status !== 'paid') return false;
  const pi = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id ?? null;
  return must(
    await getAdmin().rpc('mark_order_paid', {
      p_order_id: orderId,
      p_session_id: session.id,
      p_payment_intent: pi,
      p_email: session.customer_details?.email ?? null,
      p_shipping_cents: session.total_details?.amount_shipping ?? null,
      p_total_cents: session.amount_total ?? null,
    }),
    'paiement de la commande',
  );
}

export async function expireSession(session) {
  must(
    await getAdmin().from('orders').update({ status: 'expired' }).eq('stripe_session_id', session.id).eq('status', 'pending'),
    'expiration de la commande',
  );
}
