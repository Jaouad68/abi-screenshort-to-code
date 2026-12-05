/* Jalon : questionnaire, affichage du plan, liste d'attente.
   Les réponses restent dans le navigateur (localStorage). */
import { genererPlan, versIcs, PHASES, STATUTS } from "./regles.js";

/* Adresse qui reçoit les inscriptions à la liste d'attente (POST JSON { email, source }).
   Vide : l'inscription est seulement gardée dans ce navigateur (mode démo). Voir README. */
const ENDPOINT_LISTE = "";

const CLE_REPONSES = "jalon.reponses";
const CLE_FAIT = "jalon.fait";
const CLE_LISTE = "jalon.liste";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const moisAnnee = (d) => d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
const dateLongue = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }).replace(/^1 /, "1er ");

function lire(cle, defaut) {
  try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; } catch { return defaut; }
}
function ecrire(cle, valeur) {
  try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch { /* navigation privée : on continue sans mémoire */ }
}

/* ---------- Questionnaire ---------- */
const form = $("#formulaire");
const etapes = $$(".etape", form);
let index = 0;

// Choix du statut, construits depuis le moteur pour rester synchronisés
$('[data-choix="statut"]').innerHTML = Object.entries(STATUTS)
  .map(([v, l]) => `<label class="carte"><input type="radio" name="statut" value="${v}"><span>${esc(l)}</span></label>`)
  .join("");

// Pas de départ dans le passé
const maintenant = new Date();
form.depart.min = `${maintenant.getFullYear()}-${String(maintenant.getMonth() + 1).padStart(2, "0")}`;

function reponses() {
  const r = { depart: form.depart.value, statut: form.statut.value, anciennete: form.anciennete.value };
  for (const c of $$('input[type="checkbox"]', form)) r[c.name] = c.checked;
  return r;
}

function remplir(r) {
  if (!r) return;
  form.depart.value = r.depart ?? "";
  for (const champ of ["statut", "anciennete"]) {
    const radio = $(`input[name="${champ}"][value="${r[champ]}"]`, form);
    if (radio) radio.checked = true;
  }
  for (const c of $$('input[type="checkbox"]', form)) c.checked = Boolean(r[c.name]);
}

// L'étape « ancienneté » ne concerne que les salariés
const etapesActives = () => etapes.filter((e) => e.dataset.etape !== "3" || form.statut.value === "salarie");

function afficherEtape() {
  const actives = etapesActives();
  index = Math.min(index, actives.length - 1);
  etapes.forEach((e) => (e.hidden = e !== actives[index]));
  $(".progression__barre").style.width = `${((index + 1) / actives.length) * 100}%`;
  $(".progression__texte").textContent = `Question ${index + 1} sur ${actives.length}`;
  $('[data-action="precedent"]').hidden = index === 0;
  $('[data-action="suivant"]').textContent = index === actives.length - 1 ? "Voir mon plan" : "Continuer";
}

function valider(etape) {
  const n = etape.dataset.etape;
  const champ = { 1: "depart", 2: "statut", 3: "anciennete" }[n];
  if (!champ) return true;
  const ok = Boolean(form[champ].value);
  const msg = $(`[data-erreur="${champ}"]`, etape);
  msg.hidden = ok;
  if (!ok) (etape.querySelector("input") || etape).focus();
  return ok;
}

function focusEtape() {
  const e = etapesActives()[index];
  (e.querySelector("input:checked") || e.querySelector("input"))?.focus({ preventScroll: true });
}

form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const actives = etapesActives();
  if (!valider(actives[index])) return;
  if (index < actives.length - 1) {
    index++;
    afficherEtape();
    focusEtape();
    return;
  }
  const r = reponses();
  ecrire(CLE_REPONSES, r);
  afficherPlan(r, true);
});

$('[data-action="precedent"]').addEventListener("click", () => {
  index = Math.max(0, index - 1);
  afficherEtape();
  focusEtape();
});

// Un choix de statut change le nombre de questions : on met la progression à jour
form.addEventListener("change", (ev) => {
  if (ev.target.type === "radio") {
    $$(".erreur", form).forEach((e) => (e.hidden = true));
    afficherEtape();
  }
});

/* ---------- Plan ---------- */
let planCourant = null;

function afficherPlan(r, defiler) {
  let plan;
  try { plan = genererPlan(r); } catch { return; }
  planCourant = plan;
  const fait = new Set(lire(CLE_FAIT, []));
  const section = $("#plan");

  $("#plan-titre").textContent = `${plan.items.length} démarches d'ici votre départ`;
  $(".plan__resume").textContent =
    `Départ prévu le ${dateLongue(plan.depart)} · ${STATUTS[r.statut]}` +
    (plan.moisRestants > 0 ? ` · dans ${plan.moisRestants} mois` : "");

  $(".alertes").innerHTML = plan.alertes.map((a) => `<p class="alerte">${esc(a)}</p>`).join("");

  $(".frise").innerHTML = PHASES.map((phase) => {
    const items = plan.items.filter((i) => i.phase === phase.id);
    if (!items.length) return "";
    return `<section class="phase" aria-labelledby="phase-${phase.id}">
      <div class="phase__tete"><h3 id="phase-${phase.id}">${esc(phase.titre)}</h3><p>${esc(phase.sousTitre)}</p></div>
      ${items.map((i) => tache(i, fait.has(i.id))).join("")}
    </section>`;
  }).join("");

  $(".pieces ul").innerHTML = plan.pieces.map((p) => `<li>${esc(p)}</li>`).join("");
  majCompteur();

  section.hidden = false;
  if (defiler) {
    section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    section.focus({ preventScroll: true });
  }
}

function tache(i, estFait) {
  const date = i.enRetard
    ? `<span class="tache__date retard">À faire dès que possible (prévu ${esc(moisAnnee(i.echeance))})</span>`
    : `<span class="tache__date">Avant ${esc(moisAnnee(i.echeance))}</span>`;
  const pieces = i.pieces.length ? `<p><strong>À préparer :</strong></p><ul>${i.pieces.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : "";
  return `<article class="tache${estFait ? " fait" : ""}" data-id="${esc(i.id)}">
    <div class="tache__ligne">
      <input class="tache__case" type="checkbox" id="t-${esc(i.id)}" ${estFait ? "checked" : ""}>
      <div class="tache__corps">
        <label class="tache__titre" for="t-${esc(i.id)}">${esc(i.titre)}</label>
        ${date}
        <details>
          <summary>Comment faire</summary>
          <div class="tache__detail">
            <p>${esc(i.detail)}</p>
            ${pieces}
            <a class="tache__lien" href="${esc(i.lien.url)}" target="_blank" rel="noopener">Aller sur ${esc(i.lien.libelle)}</a>
          </div>
        </details>
      </div>
    </div>
  </article>`;
}

function majCompteur() {
  const total = $$(".tache").length;
  const faits = $$(".tache.fait").length;
  $(".compteur__barre span").style.width = total ? `${(faits / total) * 100}%` : "0";
  $(".compteur__texte").textContent = `${faits} sur ${total} démarches faites`;
}

$(".frise").addEventListener("change", (ev) => {
  if (!ev.target.matches(".tache__case")) return;
  const art = ev.target.closest(".tache");
  art.classList.toggle("fait", ev.target.checked);
  const fait = new Set(lire(CLE_FAIT, []));
  ev.target.checked ? fait.add(art.dataset.id) : fait.delete(art.dataset.id);
  ecrire(CLE_FAIT, [...fait]);
  majCompteur();
});

$('[data-action="modifier"]').addEventListener("click", () => {
  index = 0;
  afficherEtape();
  $("#questionnaire").scrollIntoView();
  focusEtape();
});

$('[data-action="imprimer"]').addEventListener("click", () => window.print());
// À l'impression, déplier toutes les explications
let ouvertsAvant = [];
addEventListener("beforeprint", () => {
  ouvertsAvant = $$(".tache details").map((d) => d.open);
  $$(".tache details").forEach((d) => (d.open = true));
});
addEventListener("afterprint", () => $$(".tache details").forEach((d, i) => (d.open = ouvertsAvant[i] ?? false)));

$('[data-action="ics"]').addEventListener("click", () => {
  if (!planCourant) return;
  const blob = new Blob([versIcs(planCourant)], { type: "text/calendar;charset=utf-8" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "jalon-plan-retraite.ics" });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

/* ---------- Liste d'attente ---------- */
const formListe = $("#liste-attente");
formListe.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const erreur = $('[data-erreur="liste"]');
  const email = formListe.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    erreur.textContent = "Vérifiez votre adresse e-mail.";
    erreur.hidden = false;
    formListe.email.focus();
    return;
  }
  if (!formListe.consentement.checked) {
    erreur.textContent = "Cochez la case pour qu'on puisse vous écrire.";
    erreur.hidden = false;
    return;
  }
  erreur.hidden = true;
  const bouton = formListe.querySelector("button");
  bouton.disabled = true;
  try {
    const source = planCourant ? "apres-plan" : "direct";
    if (ENDPOINT_LISTE) {
      const rep = await fetch(ENDPOINT_LISTE, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, source }),
      });
      if (!rep.ok) throw new Error(String(rep.status));
    } else {
      ecrire(CLE_LISTE, [...lire(CLE_LISTE, []), { email, source, date: new Date().toISOString() }]);
    }
    formListe.hidden = true;
    $(".tarif__merci").hidden = false;
  } catch {
    erreur.textContent = "L'inscription n'a pas abouti. Réessayez dans un instant.";
    erreur.hidden = false;
  } finally {
    bouton.disabled = false;
  }
});

/* ---------- Démarrage ---------- */
const precedentes = lire(CLE_REPONSES, null);
remplir(precedentes);
afficherEtape();
if (precedentes) afficherPlan(precedentes, false);
