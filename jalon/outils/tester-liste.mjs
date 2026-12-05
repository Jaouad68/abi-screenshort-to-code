// Tests de l'inscription à la liste d'attente. Lancer : node --test outils/
import assert from "node:assert/strict";
import { test } from "node:test";
import { inscrire } from "../liste.js";

function faux(status) {
  const appels = [];
  const fetchFn = async (url, options) => { appels.push({ url, options }); return { ok: status < 300, status }; };
  return { appels, fetchFn };
}
const conf = (fetchFn, cle = "sb_publishable_test") => ({ url: "https://abc.supabase.co/", cle, fetchFn });

test("envoie l'adresse nettoyée vers la table, sans demander de retour", async () => {
  const { appels, fetchFn } = faux(201);
  assert.equal(await inscrire({ email: "  a@b.fr ", source: "apres-plan" }, conf(fetchFn)), "ok");
  assert.equal(appels[0].url, "https://abc.supabase.co/rest/v1/liste_attente");
  assert.equal(appels[0].options.method, "POST");
  assert.equal(appels[0].options.headers.Prefer, "return=minimal");
  assert.equal(appels[0].options.headers.apikey, "sb_publishable_test");
  assert.equal(appels[0].options.headers.Authorization, undefined);
  assert.deepEqual(JSON.parse(appels[0].options.body), { email: "a@b.fr", source: "apres-plan" });
});

test("une ancienne clé anon (JWT) part aussi en Authorization", async () => {
  const { appels, fetchFn } = faux(201);
  await inscrire({ email: "a@b.fr" }, conf(fetchFn, "eyJhbGciOi.x.y"));
  assert.equal(appels[0].options.headers.Authorization, "Bearer eyJhbGciOi.x.y");
});

test("une source inconnue devient « direct »", async () => {
  const { appels, fetchFn } = faux(201);
  await inscrire({ email: "a@b.fr", source: "<script>" }, conf(fetchFn));
  assert.equal(JSON.parse(appels[0].options.body).source, "direct");
});

test("déjà inscrit (409) : succès silencieux", async () => {
  assert.equal(await inscrire({ email: "a@b.fr" }, conf(faux(409).fetchFn)), "ok");
});

test("erreur serveur : on le signale", async () => {
  await assert.rejects(inscrire({ email: "a@b.fr" }, conf(faux(500).fetchFn)), /http-500/);
});

test("adresse invalide : aucun appel réseau", async () => {
  const { appels, fetchFn } = faux(201);
  await assert.rejects(inscrire({ email: "pas-une-adresse" }, conf(fetchFn)), /email-invalide/);
  assert.equal(appels.length, 0);
});
