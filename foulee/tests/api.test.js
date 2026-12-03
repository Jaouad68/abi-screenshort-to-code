import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { parseItems, priceItems } from '../lib/cart.js';
import checkout from '../api/checkout.js';
import order from '../api/order.js';
import webhook from '../api/webhook.js';

const CATALOGUE = [
  { id: 'k1', name: 'Pluie Runner 3', price_cents: 13999, active: true, variants: [{ size: '42', stock: 5 }, { size: '43', stock: 0 }] },
  { id: 'b1', name: 'Bonnet', price_cents: 2499, active: true, variants: [{ size: 'Unique', stock: 20 }] },
  { id: 'old', name: 'Ancien', price_cents: 1000, active: false, variants: [{ size: 'M', stock: 9 }] },
];

test('parseItems fusionne les doublons et refuse les entrées invalides', () => {
  assert.deepEqual(parseItems([{ id: 'k1', size: '42', qty: 1 }, { id: 'k1', size: '42', qty: 2 }]), [{ id: 'k1', size: '42', qty: 3 }]);
  for (const bad of [[], 'x', [{ id: 'k1', size: '42', qty: 0 }], [{ id: 'k1', size: '42', qty: 1.5 }], [{ id: '../x', size: '42', qty: 1 }], [{ id: 'k1', size: '', qty: 1 }]]) {
    assert.throws(() => parseItems(bad), { status: 400 });
  }
  assert.throws(() => parseItems([{ id: 'k1', size: '42', qty: 6 }, { id: 'k1', size: '42', qty: 5 }]), /10 exemplaires/);
});

test('priceItems prend les prix en base et applique la livraison', () => {
  const big = priceItems([{ id: 'k1', size: '42', qty: 2 }], CATALOGUE);
  assert.equal(big.subtotal, 27998);
  assert.equal(big.shipping, 0);
  const small = priceItems([{ id: 'b1', size: 'Unique', qty: 1 }], CATALOGUE);
  assert.equal(small.shipping, 499);
  assert.equal(small.total, 2998);
});

test('priceItems refuse stock insuffisant, taille inconnue, produit retiré', () => {
  assert.throws(() => priceItems([{ id: 'k1', size: '42', qty: 6 }], CATALOGUE), /Il ne reste que 5/);
  assert.throws(() => priceItems([{ id: 'k1', size: '43', qty: 1 }], CATALOGUE), /épuisé/);
  assert.throws(() => priceItems([{ id: 'k1', size: '50', qty: 1 }], CATALOGUE), { status: 409 });
  assert.throws(() => priceItems([{ id: 'old', size: 'M', qty: 1 }], CATALOGUE), { status: 409 });
  assert.throws(() => priceItems([{ id: 'zz', size: 'M', qty: 1 }], CATALOGUE), { status: 409 });
});

function call(handler, { method = 'POST', url = '/', body = '', headers = {} } = {}) {
  const req = Readable.from([Buffer.from(body)]);
  Object.assign(req, { method, url, headers });
  return new Promise((resolve) => {
    const res = {
      statusCode: 0, headers: {},
      setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
      end(s) { resolve({ status: this.statusCode, body: JSON.parse(s), headers: this.headers }); },
    };
    handler(req, res);
  });
}

test('API : méthodes, corps et identifiants invalides refusés sans toucher à la base', async () => {
  assert.equal((await call(checkout, { method: 'GET' })).status, 405);
  assert.equal((await call(checkout, { body: '{oops' })).status, 400);
  assert.equal((await call(checkout, { body: '{"items":[]}' })).status, 400);
  assert.equal((await call(order, { method: 'GET', url: '/api/order?session_id=abc' })).status, 400);
  assert.equal((await call(order, { method: 'POST' })).status, 405);
});

test('API : configuration manquante → message générique, détail seulement dans les journaux', async () => {
  delete process.env.SUPABASE_SECRET_KEY;
  const orig = console.error; console.error = () => {};
  const r = await call(checkout, { body: JSON.stringify({ items: [{ id: 'k1', size: '42', qty: 1 }] }) });
  console.error = orig;
  assert.equal(r.status, 500);
  assert.doesNotMatch(r.body.error, /SUPABASE|KEY/);
});

test('webhook : signature absente ou fausse refusée', async () => {
  process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';
  process.env.STRIPE_SECRET_KEY = 'sk_test_x';
  assert.equal((await call(webhook, { body: '{}' })).status, 400);
  const r = await call(webhook, { body: '{}', headers: { 'stripe-signature': 't=1,v1=faux' } });
  assert.equal(r.status, 400);
  assert.equal(r.body.error, 'Signature invalide.');
});

test('webhook : clé Stripe live refusée en mode test', async () => {
  process.env.STRIPE_SECRET_KEY = 'sk_live_x';
  const orig = console.error; console.error = () => {};
  const r = await call(webhook, { body: '{}', headers: { 'stripe-signature': 't=1,v1=x' } });
  console.error = orig;
  assert.equal(r.status, 500);
  process.env.STRIPE_SECRET_KEY = 'sk_test_x';
});
