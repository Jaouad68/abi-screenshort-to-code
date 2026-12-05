// Tests du moteur de checklist. Lancer : node jalon/outils/tester-regles.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { genererPlan, dateDepuisMois, moisEntre, versIcs, PHASES } from "../regles.js";

const aujourdHui = new Date(2026, 11, 5); // 5 décembre 2026
const base = { depart: "2028-09", statut: "salarie", anciennete: "2-10" };
const ids = (plan) => plan.items.map((i) => i.id);

test("dateDepuisMois accepte AAAA-MM et refuse le reste", () => {
  assert.deepEqual(dateDepuisMois("2028-09"), new Date(2028, 8, 1));
  assert.equal(dateDepuisMois("2028-13"), null);
  assert.equal(dateDepuisMois("sept 2028"), null);
  assert.equal(dateDepuisMois(undefined), null);
});

test("moisEntre compte les mois calendaires", () => {
  assert.equal(moisEntre(new Date(2026, 11, 1), new Date(2028, 8, 1)), 21);
});

test("un salarié a les démarches communes et celles de l'employeur, pas les autres", () => {
  const plan = genererPlan(base, aujourdHui);
  for (const id of ["releve-carriere", "estimation", "demande-unique", "employeur", "fin-contrat", "prelevement-source", "declaration-revenus"])
    assert.ok(ids(plan).includes(id), id);
  for (const id of ["indemnite", "france-travail", "rh-fonction-publique", "mutuelle", "reversion", "caf"])
    assert.ok(!ids(plan).includes(id), id);
});

test("l'indemnité n'apparaît qu'à partir de 10 ans d'ancienneté", () => {
  assert.ok(ids(genererPlan({ ...base, anciennete: "10+" }, aujourdHui)).includes("indemnite"));
});

test("les options ajoutent leurs démarches", () => {
  const plan = genererPlan(
    { ...base, debutJeune: true, plusieursRegimes: true, etranger: true, enfants: true, veuf: true, mutuelleEntreprise: true, epargneSalariale: true, aidesCaf: true, continuerActivite: true, partirEtranger: true },
    aujourdHui
  );
  for (const id of ["carriere-longue", "polypensionne", "etranger-periodes", "enfants", "reversion", "mutuelle", "epargne-salariale", "caf", "progressive-cumul", "vivre-etranger"])
    assert.ok(ids(plan).includes(id), id);
});

test("chaque statut a ses démarches propres", () => {
  assert.ok(ids(genererPlan({ ...base, statut: "fonctionnaire" }, aujourdHui)).includes("rh-fonction-publique"));
  assert.ok(ids(genererPlan({ ...base, statut: "independant" }, aujourdHui)).includes("activite-independante"));
  assert.ok(ids(genererPlan({ ...base, statut: "liberal" }, aujourdHui)).includes("activite-independante"));
  assert.ok(ids(genererPlan({ ...base, statut: "agricole" }, aujourdHui)).includes("msa"));
  const chomage = ids(genererPlan({ ...base, statut: "chomage" }, aujourdHui));
  assert.ok(chomage.includes("france-travail"));
  assert.ok(!chomage.includes("employeur"));
});

test("les échéances sont calculées depuis le départ et triées", () => {
  const plan = genererPlan(base, aujourdHui);
  const demande = plan.items.find((i) => i.id === "demande-unique");
  assert.deepEqual(demande.echeance, new Date(2028, 2, 1)); // 6 mois avant septembre 2028
  assert.equal(demande.phase, "six-mois");
  const decl = plan.items.find((i) => i.id === "declaration-revenus");
  assert.deepEqual(decl.echeance, new Date(2029, 3, 1));
  assert.equal(decl.phase, "apres");
  for (let i = 1; i < plan.items.length; i++) assert.ok(plan.items[i - 1].echeance <= plan.items[i].echeance);
  for (const item of plan.items) assert.ok(PHASES.some((p) => p.id === item.phase), item.id);
});

test("un départ proche marque les démarches en retard et alerte", () => {
  const plan = genererPlan({ ...base, depart: "2027-03" }, aujourdHui);
  assert.equal(plan.moisRestants, 3);
  assert.ok(plan.items.find((i) => i.id === "releve-carriere").enRetard);
  assert.ok(!plan.items.find((i) => i.id === "tresorerie").enRetard);
  assert.equal(plan.alertes.length, 1);
});

test("un départ lointain n'a ni retard ni alerte", () => {
  const plan = genererPlan({ ...base, depart: "2030-01" }, aujourdHui);
  assert.ok(plan.items.every((i) => !i.enRetard));
  assert.equal(plan.alertes.length, 0);
});

test("les pièces sont dédoublonnées", () => {
  const plan = genererPlan({ ...base, mutuelleEntreprise: true, aidesCaf: true }, aujourdHui);
  assert.equal(plan.pieces.length, new Set(plan.pieces).size);
});

test("entrées invalides refusées", () => {
  assert.throws(() => genererPlan({ ...base, depart: "" }, aujourdHui));
  assert.throws(() => genererPlan({ ...base, statut: "astronaute" }, aujourdHui));
});

test("l'export .ics est un calendrier valide, un événement par démarche", () => {
  const plan = genererPlan(base, aujourdHui);
  const ics = versIcs(plan, aujourdHui);
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, plan.items.length);
  assert.ok(ics.includes("DTSTART;VALUE=DATE:20280301"));
  for (const ligne of ics.split("\r\n")) assert.ok(ligne.length <= 75, ligne);
});
