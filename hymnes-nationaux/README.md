# Hymnes du monde

Atlas des hymnes nationaux de tous les pays, avec leur drapeau.

## Contenu

- **199 États** (les 193 membres de l'ONU + Vatican, Palestine, Kosovo, Taïwan, Îles Cook, Niue)
  et **19 territoires ou nations** (Écosse, pays de Galles, Catalogne, Groenland, Porto Rico…)
- **220 hymnes** (le Danemark et la Nouvelle-Zélande en ont deux)
- Pour chaque hymne : titre original, traduction française, auteur des paroles, compositeur,
  année d'adoption, langue(s), lien vers l'article Wikipédia (paroles complètes et histoire)
- **137 enregistrements** à écouter dans l'app, vérifiés sur Wikimedia Commons (presque tous
  dans le domaine public, interprétés par l'orchestre de l'US Navy). Pour les autres, un lien
  externe vers l'enregistrement de l'US Navy quand il existe.

## Fonctionnalités

- Recherche instantanée (pays, titre, traduction, auteur, compositeur, langue), sans accents
- Filtres par continent, « avec audio », inclusion des territoires ; tri par pays, titre ou année
- Vue grille ou liste, index alphabétique
- Fiche détaillée par pays (drapeau, capitale, nom local, plusieurs hymnes le cas échéant),
  navigation ← → entre pays, lien partageable `#/pays/FR`
- Lecteur audio persistant : lecture à la suite de la liste filtrée, précédent / suivant,
  barre de progression, contrôles système (Media Session)
- Hymne du jour et hymne au hasard
- Favoris (gardés dans le navigateur) écoutables comme une playlist
- Quiz en 3 modes : drapeau → pays, titre → pays, écoute → pays (score, série, record)
- Chronologie des adoptions par siècle
- Thème clair / sombre, responsive, raccourcis clavier (`/` recherche, espace lecture/pause)

## Lancer l'application

Application statique, sans build ni dépendance :

```bash
cd hymnes-nationaux
python3 -m http.server 8000   # ou : npx serve .
```

Puis ouvrir http://localhost:8000.

## Régénérer les données

`data/hymnes.js` est généré à partir de Wikipédia en français (liste des hymnes nationaux
puis infobox de chaque article) et de l'API de Wikimedia Commons. Les corrections manuelles
(champs vides ou erronés dans les infobox) sont dans `scripts/assemble.mjs`.

```bash
C=scripts/cache
python3 scripts/1-parse-list.py <dossier>      # attend <dossier>/raw/list.wiki, frnames.json
python3 scripts/2-fetch-articles.py <dossier>  # articles des hymnes (2b : reprise des manquants)
python3 scripts/3-extract.py <dossier>         # infobox → extracted.json
python3 scripts/3b-commons.py <dossier>        # vérifie chaque fichier audio sur Commons
cp <dossier>/raw/{extracted,commons,clist}.json $C/ && node scripts/assemble.mjs
```

## Licences

- Données textuelles : Wikipédia, CC BY-SA 4.0
- Enregistrements : Wikimedia Commons (domaine public pour l'essentiel ; licence affichée sur la page de chaque fichier)
- Drapeaux : [flag-icons](https://github.com/lipis/flag-icons), MIT (`flags/LICENSE`)
