/* Inscription à la liste d'attente, via l'API REST de Supabase (PostgREST). */

export const EMAIL_VALIDE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Renvoie "ok" (inscrit, ou déjà inscrit : on ne révèle pas si l'adresse existait),
 * ou lève une erreur. fetchFn est injecté pour les tests.
 */
export async function inscrire({ email, source }, { url, cle, fetchFn = fetch }) {
  const adresse = String(email ?? "").trim();
  if (!EMAIL_VALIDE.test(adresse) || adresse.length > 254) throw new Error("email-invalide");
  const headers = { apikey: cle, "Content-Type": "application/json", Prefer: "return=minimal" };
  // Ancienne clé « anon » (un JWT) : elle va aussi dans Authorization.
  // Les nouvelles clés sb_publishable_… ne doivent PAS y être.
  if (cle.startsWith("eyJ")) headers.Authorization = `Bearer ${cle}`;
  const rep = await fetchFn(`${url.replace(/\/+$/, "")}/rest/v1/liste_attente`, {
    method: "POST",
    headers,
    body: JSON.stringify({ email: adresse, source: source === "apres-plan" ? "apres-plan" : "direct" }),
  });
  if (rep.ok || rep.status === 409) return "ok"; // 409 : adresse déjà sur la liste
  throw new Error(`http-${rep.status}`);
}
