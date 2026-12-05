/* Connexion à Supabase pour la liste d'attente.
   La clé « publishable » (ou « anon ») est faite pour être publique : la base n'autorise
   avec elle que l'ajout d'une adresse (voir supabase/migrations). Ne mettez JAMAIS ici
   la clé secrète (service_role / sb_secret_…).
   Laissés vides : mode démo, l'inscription reste dans le navigateur. */
export const SUPABASE_URL = "";
export const SUPABASE_CLE_PUBLIQUE = "";
