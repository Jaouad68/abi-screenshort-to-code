import { HttpError } from './server.js';

export const FREE_SHIPPING_FROM = 5000; // centimes
export const SHIPPING_CENTS = 499;
export const MAX_QTY = 10;
export const MAX_LINES = 20;

// Vérifie la forme du panier envoyé par le navigateur et fusionne les doublons.
// Le navigateur n'envoie que des identifiants et des quantités : les prix viennent toujours de la base.
export function parseItems(input) {
  if (!Array.isArray(input) || input.length === 0) throw new HttpError(400, 'Panier vide.');
  if (input.length > MAX_LINES) throw new HttpError(400, 'Trop d\'articles différents dans le panier.');
  const merged = new Map();
  for (const it of input) {
    const id = it?.id, size = it?.size, qty = it?.qty;
    if (typeof id !== 'string' || !/^[a-z0-9_-]{1,40}$/i.test(id)) throw new HttpError(400, 'Article invalide.');
    if (typeof size !== 'string' || size.length < 1 || size.length > 20) throw new HttpError(400, 'Taille invalide.');
    if (!Number.isInteger(qty) || qty < 1) throw new HttpError(400, 'Quantité invalide.');
    const key = `${id}\u0000${size}`;
    const prev = merged.get(key);
    const total = (prev?.qty ?? 0) + qty;
    if (total > MAX_QTY) throw new HttpError(400, `${MAX_QTY} exemplaires maximum par article.`);
    merged.set(key, { id, size, qty: total });
  }
  return [...merged.values()];
}

// Croise le panier avec le catalogue (produits actifs et leurs tailles) et calcule les montants.
export function priceItems(items, products) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const lines = items.map(({ id, size, qty }) => {
    const p = byId.get(id);
    if (!p || !p.active) throw new HttpError(409, 'Un article de ton panier n\'est plus disponible.');
    const v = p.variants.find((x) => x.size === size);
    if (!v) throw new HttpError(409, `La taille ${size} n'existe pas pour ${p.name}.`);
    if (v.stock < qty) {
      throw new HttpError(409, v.stock === 0
        ? `${p.name} en taille ${size} est épuisé.`
        : `Il ne reste que ${v.stock} ${p.name} en taille ${size}.`);
    }
    return { product_id: id, size, name: p.name, unit_price_cents: p.price_cents, quantity: qty };
  });
  const subtotal = lines.reduce((s, l) => s + l.unit_price_cents * l.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_CENTS;
  return { lines, subtotal, shipping, total: subtotal + shipping };
}
