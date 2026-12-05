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

## Liste d'attente (Supabase)

L'inscription passe par l'API REST de Supabase (`liste.js`), avec la clé **publique** du projet.
La base n'autorise avec cette clé que l'ajout d'une adresse : ni lecture, ni modification, ni suppression
(RLS + droits limités aux colonnes `email` et `source`). Une adresse déjà inscrite répond comme un succès,
pour ne pas révéler qui est sur la liste. Un champ piège invisible écarte les robots simples.

Mise en route :

1. Créer un projet Supabase (région Paris, `eu-west-3`, cohérent avec la politique de confidentialité).
2. Appliquer `supabase/migrations/20261205000000_liste_attente.sql` (éditeur SQL ou `supabase db push`).
3. Copier l'URL du projet et la clé `sb_publishable_…` dans `config.js`. **Jamais** la clé secrète.

Tant que `config.js` est vide, l'inscription reste dans le navigateur (mode démo).
La colonne `source` (`apres-plan` ou `direct`) donne le taux de conversion plan → réservation :

```sql
select source, count(*) from liste_attente where desinscrit_le is null group by source;
```

## Avant de collecter de vrais e-mails

- Compléter les champs **surlignés en jaune** dans `mentions-legales.html` et `confidentialite.html`
  (nom, adresse, SIREN, e-mail de contact).
- Vérifier le nom « Jalon » (marque INPI, domaine) : c'est un nom de travail.
- Les polices sont hébergées sur le site (`polices/`) : aucun visiteur n'est envoyé chez Google.

## Lancer en local

```bash
cd jalon
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 (les modules JS ne se chargent pas depuis `file://`).
Mise en ligne : n'importe quel hébergement statique (Vercel avec `vercel.json`).

Contenu revu en décembre 2026 à partir de service-public.fr, info-retraite.fr, impots.gouv.fr et caf.fr.
À relire au moins une fois par an.
