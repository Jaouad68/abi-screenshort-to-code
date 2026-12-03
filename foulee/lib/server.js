import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Client Stripe. Refuse une clé live tant que ALLOW_LIVE_STRIPE ne vaut pas 1 : la boutique tourne en mode test.
export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new HttpError(500, 'STRIPE_SECRET_KEY manquante.');
  if (key.startsWith('sk_live_') && process.env.ALLOW_LIVE_STRIPE !== '1') {
    throw new HttpError(500, 'Clé Stripe live refusée : la boutique tourne en mode test.');
  }
  return new Stripe(key);
}

// Client Supabase côté serveur, avec la clé secrète : contourne la RLS, ne doit jamais sortir du serveur.
let admin;
export function getAdmin() {
  if (admin) return admin;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new HttpError(500, 'SUPABASE_URL ou SUPABASE_SECRET_KEY manquante.');
  admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return admin;
}

// Lève une erreur 500 si Supabase a répondu une erreur.
export function must({ data, error }, what) {
  if (error) throw Object.assign(new Error(`${what} : ${error.message}`), { cause: error });
  return data;
}

export function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || 'https';
  return `${proto}://${host}`;
}

export async function readRaw(req, limit = 1_000_000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new HttpError(413, 'Requête trop volumineuse.');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export async function readJson(req, limit = 20_000) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  const raw = await readRaw(req, limit);
  try {
    return raw.length ? JSON.parse(raw.toString('utf8')) : {};
  } catch {
    throw new HttpError(400, 'Corps de requête JSON invalide.');
  }
}

export function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

// Les erreurs 5xx restent dans les journaux : le visiteur reçoit un message générique.
export function fail(res, err) {
  const status = err instanceof HttpError ? err.status : 500;
  if (status >= 500) console.error(err);
  send(res, status, { error: status >= 500 ? 'Service indisponible pour le moment, réessaie dans un instant.' : err.message });
}

export function allow(req, res, method) {
  if (req.method !== method) {
    res.setHeader('Allow', method);
    throw new HttpError(405, 'Méthode non autorisée.');
  }
}

export const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]+$/;
