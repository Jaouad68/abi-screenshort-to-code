# Jalon : Pack retraite

Landing page + questionnaire qui produit un **plan de départ à la retraite personnalisé et daté** :
chaque démarche (caisses, employeur, impôts, mutuelle, CAF, épargne salariale…) reçoit une échéance
calculée à partir de la date de départ, les pièces à préparer et le lien vers le site officiel.

Objectif : **tester l'intérêt avant de construire plus**. Le plan est gratuit ; l'offre payante
(« Pack retraite », 29 € une fois) est une liste d'attente sans paiement.

## Ce que fait la page

- Questionnaire en 4 ou 5 écrans (l'ancienneté n'est demandée qu'aux salariés)
- Plan groupé par phase (2 ans avant, 1 an, 6 mois, départ, après), démarches en retard signalées
- Cases à cocher et réponses gardées dans le navigateur (`localStorage`), rien n'est envoyé
- Export agenda `.ics` (un événement par échéance), impression du plan seul
- Liste d'attente du Pack avec consentement explicite

## Positionnement juridique (à garder)

- **Information et organisation uniquement** : pas de démarche faite à la place de l'utilisateur
  (la carte grise ou les mandats exigent une habilitation), pas de conseil juridique ou fiscal
  personnalisé (réservé aux avocats et experts-comptables).
- Les dates d'âge légal ne sont **jamais** calculées : le plan renvoie au simulateur officiel,
  car les règles ont changé plusieurs fois.
- Aucun identifiant ni numéro (fiscal, sécu, CAF) n'est demandé.

## Structure

| Fichier | Rôle |
| --- | --- |
| `regles.js` | Moteur pur : catalogue des démarches, calcul du plan, export `.ics` |
| `app.js` | Questionnaire, affichage, liste d'attente |
| `outils/tester-regles.mjs` | Tests du moteur (`npm test`, Node 20+) |

Ajouter une démarche = ajouter une entrée dans `REGLES` (condition `si`, échéance `mois` relative
au départ, texte, pièces, lien) puis un test.

## Brancher la liste d'attente

Dans `app.js`, renseigner `ENDPOINT_LISTE` avec une URL qui accepte un POST JSON `{ email, source }`
(formulaire Formspree, liste Brevo via un petit webhook, ou une table Supabase). Tant qu'elle est vide,
l'inscription reste dans le navigateur (mode démo). `source` vaut `apres-plan` ou `direct`, ce qui
permet de mesurer le taux de conversion plan → réservation.

Avant de collecter de vrais e-mails : mentions légales, politique de confidentialité, et vérifier
le nom « Jalon » (marque INPI, domaine), qui n'est qu'un nom de travail.

## Lancer en local

```bash
cd jalon
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 (les modules JS ne se chargent pas depuis `file://`).
Mise en ligne : n'importe quel hébergement statique (Vercel avec `vercel.json`).

Contenu revu en décembre 2026 à partir de service-public.fr, info-retraite.fr, impots.gouv.fr et caf.fr.
À relire au moins une fois par an.
