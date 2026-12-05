-- Jalon : liste d'attente du Pack retraite.
-- Le site (clé publique « anon ») peut seulement AJOUTER une adresse.
-- Il ne peut ni lire, ni modifier, ni supprimer : la liste ne se consulte
-- que depuis le tableau de bord Supabase ou avec la clé secrète.

create table if not exists public.liste_attente (
  id bigint generated always as identity primary key,
  email text not null
    check (char_length(email) <= 254 and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  source text not null default 'direct'
    check (source in ('direct', 'apres-plan')),
  -- Preuve du consentement (RGPD) : la case est obligatoire côté formulaire,
  -- l'insertion vaut consentement à cette date, pour ce texte.
  consentement_le timestamptz not null default now(),
  consentement_texte text not null default 'J''accepte d''être prévenu par e-mail à l''ouverture du Pack. Désinscription en un clic.'
    check (char_length(consentement_texte) <= 500),
  desinscrit_le timestamptz
);

comment on table public.liste_attente is
  'Inscriptions à la liste d''attente du Pack retraite. Conservation : jusqu''au lancement puis 12 mois au plus sans ouverture de compte (voir confidentialite.html).';

-- Une adresse = une inscription, quelle que soit la casse.
create unique index if not exists liste_attente_email_unique
  on public.liste_attente (lower(email));

alter table public.liste_attente enable row level security;

-- Droits minimaux : aucun accès par défaut, puis insertion de deux colonnes seulement.
revoke all on table public.liste_attente from anon, authenticated;
grant insert (email, source) on table public.liste_attente to anon;

drop policy if exists "Inscription publique" on public.liste_attente;
create policy "Inscription publique"
  on public.liste_attente
  for insert
  to anon
  with check (desinscrit_le is null);
