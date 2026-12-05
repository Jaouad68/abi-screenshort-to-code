# Lumen · Première

Application web (PWA) qui couvre le programme de la classe de Première, en voie générale comme en voie technologique.

## Contenu

- **Tronc commun** : français, histoire, géographie, EMC, langues vivantes, EPS, enseignement scientifique, mathématiques (enseignement spécifique et maths de la voie technologique).
- **Les 13 spécialités de la voie générale** : mathématiques, physique-chimie, SVT, SES, HGGSP, HLP, NSI, sciences de l'ingénieur, LLCER, LLCA, arts, biologie-écologie, EPPCS.
- **Voie technologique** : les spécialités de Première des 8 séries (STMG, STI2D, STL, ST2S, STD2A, STHR, S2TMD, STAV).
- Chaque chapitre propose un cours, des exemples résolus, des exercices corrigés (avec un niveau de difficulté), un quiz et des fiches mémo.
- **Épreuves anticipées** :
  - Français : format, 6 fiches méthode, œuvres au programme 2026-2027, préparation de l'oral, 5 sujets d'écrit corrigés.
  - Mathématiques : format, une banque de 42 automatismes avec un QCM chronométré (12 questions, 20 min, note sur 6), 4 sujets complets corrigés (avec et sans spécialité, voie technologique).
- Recherche plein texte, suivi de progression, série de jours, thème clair et sombre, impression, mode hors ligne.

## Lancer

Aucune dépendance, aucune compilation :

```bash
cd premiere
python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

Le dossier se déploie tel quel sur un hébergement statique (un `vercel.json` est fourni).

## Ajouter du contenu

Tout le contenu se trouve dans `data/*.js`. Une matière s'ajoute avec `P1.add({...})` (le schéma est décrit dans `data/core.js`), un sujet d'épreuve avec `P1.sujets.push({...})`. Pensez à ajouter tout nouveau fichier à `index.html` et à la liste `SHELL` de `sw.js`.

## Sources

Les contenus suivent les programmes officiels de Première publiés au Bulletin officiel. La liste des œuvres de français vient du BO n° 30 du 24 juillet 2025. Le format de l'épreuve anticipée de mathématiques vient d'education.gouv.fr et d'Eduscol. Vérifiez chaque année les modalités de votre session.
