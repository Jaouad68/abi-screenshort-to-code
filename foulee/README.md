# Foulée : boutique de course

Site statique (`index.html`, `app.js`, `style.css`) et fonctions serveur `api/*.js` au format Vercel.
Base de données et comptes : Supabase. Paiement : Stripe Checkout, **en mode test**.

## Architecture

| fichier | rôle |
| --- | --- |
| `config.js` | URL du projet Supabase et clé publiable (publiques par nature) |
| `app.js` | catalogue lu dans Supabase, panier (navigateur), comptes Supabase Auth, « Mes commandes » |
| `api/checkout.js` | `POST {items}` : vérifie stock et prix **en base**, crée la commande `pending`, ouvre Stripe Checkout |
| `api/webhook.js` | signature Stripe vérifiée ; `completed` → commande payée et stock décompté, `expired` → commande expirée |
| `api/order.js` | `GET ?session_id=` : résumé pour `merci.html` (sans e-mail ni adresse), règle la commande si le webhook a du retard |
| `lib/cart.js` | validation du panier et calcul des montants (livraison offerte dès 50 €, sinon 4,99 €) |
| `merci.html` | page de retour après paiement, vide le panier |
| `vendor/supabase.js` | client Supabase pour le navigateur (`npm run vendor` pour le mettre à jour) |

### Base Supabase (projet `foulee`, région Paris, déjà créée)

- `products`, `variants` (taille + stock), `orders`, `order_items`
- RLS : catalogue lisible par tous ; un client connecté ne lit que **ses** commandes ; aucune écriture possible depuis le navigateur
- `mark_order_paid()` : passe la commande en payée et décompte le stock **une seule fois**, même si Stripe renvoie l'événement. Exécutable uniquement avec la clé secrète.
- Pour changer un prix, un stock ou ajouter un produit : Supabase → Table Editor.

## À faire de ton côté

1. **Stripe** (mode test) : Développeurs → Clés API → copier la clé secrète `sk_test_…`.
2. **Supabase** : Project Settings → API Keys → copier la clé secrète `sb_secret_…`.
3. **Vercel** : nouveau projet sur ce dépôt, *Root Directory* = `foulee`, puis variables
   `STRIPE_SECRET_KEY`, `SUPABASE_URL` (`https://lycdcnfbqbqecmbefvin.supabase.co`), `SUPABASE_SECRET_KEY`
   (voir `.env.example`). Déployer.
4. **Webhook Stripe** : Développeurs → Webhooks → endpoint `https://<ton-site>/api/webhook`, événements
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `checkout.session.expired`, `checkout.session.async_payment_failed`.
   Copier le secret `whsec_…` dans `STRIPE_WEBHOOK_SECRET` sur Vercel, redéployer.
5. **Supabase Auth** : Authentication → URL Configuration → *Site URL* = l'adresse Vercel, pour que le lien
   de confirmation d'inscription ramène sur la boutique.
6. **Tester** : carte `4242 4242 4242 4242`, date future, n'importe quel code.

## Vérifié

- `npm test` : 7 tests (validation du panier, prix et stock, refus de l'API, signature du webhook, clé live refusée)
- en base : RLS (le visiteur anonyme voit 10 produits et 0 commande), paiement idempotent, stock décompté une fois
- navigateur (iPhone simulé, réseau simulé avec les vraies données du catalogue) : panne de base et bouton Réessayer,
  taille épuisée désactivée, plafond de stock dans le panier, refus du serveur affiché, corps envoyé à `/api/checkout`,
  retour d'annulation Stripe, page de remerciement, validation du formulaire de compte
- **non vérifié** : vraie session Stripe, vrai webhook, vraie inscription. Il faut les clés et le déploiement.

## Limites connues

- **Stock non réservé** pendant le paiement : deux clients peuvent payer la dernière pièce en même temps ; le stock
  reste alors à 0 (jamais négatif) et une commande est à rembourser à la main.
- **E-mails Supabase** : le serveur d'envoi par défaut est limité à quelques e-mails par heure. Pour un vrai lancement,
  brancher un SMTP (Brevo, Resend…) dans Authentication → SMTP.
- **Pas de mot de passe oublié** ni d'espace admin : la gestion se fait dans les tableaux de bord Supabase et Stripe.
- **TVA** : prix TTC (`tax_behavior: inclusive`), Stripe Tax non activé. Pas de CGV ni mentions légales pour l'instant.
- Clé Stripe live refusée tant que `ALLOW_LIVE_STRIPE=1` n'est pas posé.
