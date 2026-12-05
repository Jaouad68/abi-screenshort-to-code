// Épreuves anticipées de fin de Première : français et mathématiques.
P1.epreuves.calendrier = [
  ["Écrit de français · 4 h", "Mi-juin. Commentaire ou dissertation, au choix. Coefficient 5."],
  ["Épreuve anticipée de mathématiques · 2 h", "Juin. Sans calculatrice. Automatismes (6 pts) puis exercices (14 pts). Coefficient 2."],
  ["Oral de français · 20 min (+ 30 min de préparation)", "Fin juin, début juillet. Explication linéaire, question de grammaire, puis présentation d'une œuvre et entretien. Coefficient 5."],
  ["Résultats", "Début juillet, en même temps que ceux du bac. Les dates exactes sont publiées chaque année au Bulletin officiel."],
];

/* ============================== FRANÇAIS ============================== */
P1.epreuves.francais = {
  format: `<h3>L'écrit · 4 heures · coefficient 5</h3>
    <p>Au choix :</p>
    <ul><li>un <b>commentaire</b> d'un texte littéraire (hors œuvres au programme, mais lié à un objet d'étude) ;</li><li>une <b>dissertation</b> portant sur une des œuvres au programme et son parcours (trois sujets proposés, un par œuvre étudiée dans l'objet d'étude tiré).</li></ul>
    <h3>L'oral · 20 minutes · coefficient 5</h3>
    <p>30 minutes de préparation. <b>Première partie (12 points, 12 minutes)</b> : lecture expressive, explication linéaire d'un extrait de ton descriptif, puis question de grammaire. <b>Seconde partie (8 points, 8 minutes)</b> : tu présentes l'œuvre que tu as choisie parmi celles étudiées ou lues, puis tu échanges avec l'examinateur.</p>
    ${REM("Important", `<p>Le descriptif (récapitulatif des textes étudiés) est remis à l'examinateur. Tous les textes doivent être maîtrisés. Vérifie toujours les modalités de ta session sur education.gouv.fr et auprès de ton professeur.</p>`)}`,
  methodes: [
    ["Le commentaire de texte", `${MET("Au brouillon (1 h 30)", `<ol><li>Lis le texte trois fois : sens littéral, impressions, procédés.</li><li>Situe-le : auteur, date, genre, mouvement, objet d'étude.</li><li>Repère les procédés au crayon de couleur (champs lexicaux, figures, rythme, énonciation, temps).</li><li>Formule une <b>problématique</b> : la question qui révèle l'originalité du texte (« En quoi ce sonnet transforme-t-il un paysage paisible en dénonciation de la guerre ? »).</li><li>Construis 2 ou 3 axes qui répondent à la problématique, chacun avec 2 ou 3 sous-parties.</li></ol>`)}
      <h3>L'introduction</h3><p>Amorce (contexte), présentation du texte, problématique, annonce du plan.</p>
      <h3>Le paragraphe argumenté</h3><p>Idée directrice → citation courte entre guillemets → analyse du procédé → interprétation (effet produit). On ne « paraphrase » pas : on explique <b>comment</b> le texte produit du sens.</p>
      <h3>La conclusion</h3><p>Bilan qui répond à la problématique, puis ouverture vers une autre œuvre.</p>`],
    ["La dissertation", `${MET("Analyser le sujet", `<ol><li>Souligne les mots-clés, définis-les, repère les présupposés.</li><li>Reformule la thèse du sujet et transforme-la en problématique.</li><li>Mobilise des exemples précis tirés de l'œuvre au programme, des textes du parcours et de lectures personnelles.</li></ol>`)}
      <h3>Choisir un plan</h3><ul><li><b>Dialectique</b> : I. Oui, la thèse se vérifie. II. Mais elle a des limites. III. Dépassement.</li><li><b>Thématique</b> : plusieurs aspects d'une même idée, pour les sujets ouverts (« Comment… ? »).</li></ul>
      <p>Chaque partie contient 2 ou 3 paragraphes ; chaque paragraphe : argument, exemple précis (scène, citation), analyse, lien au sujet. Une transition relie les parties.</p>`],
    ["L'explication linéaire (oral)", `<ol><li><b>Introduction</b> (1 min) : situe l'extrait, lis-le de façon expressive, annonce le projet de lecture et les mouvements du texte.</li><li><b>Explication</b> (8 min) : suis le texte dans l'ordre, mouvement par mouvement ; cite, nomme le procédé, interprète. Ne récite pas un cours.</li><li><b>Conclusion</b> (1 min) : réponds au projet de lecture, ouvre.</li><li><b>Grammaire</b> (2 min) : identifie, justifie, donne l'effet de sens si possible.</li></ol>`],
    ["L'entretien sur l'œuvre choisie", `<p>Prépare une présentation de 3 minutes : pourquoi cette œuvre, un passage marquant, ce qu'elle dit de son parcours, ton avis argumenté. Puis l'examinateur te pose des questions : sois sincère, précis, et montre ta culture (adaptations, autres œuvres, contexte).</p>`],
    ["Gérer ses 4 heures", `<table><tr><th>Temps</th><th>Commentaire</th><th>Dissertation</th></tr><tr><td>0 h - 0 h 15</td><td>Lecture, choix du sujet</td><td>Lecture, choix du sujet</td></tr><tr><td>0 h 15 - 1 h 45</td><td>Analyse, plan détaillé</td><td>Analyse, exemples, plan</td></tr><tr><td>1 h 45 - 3 h 40</td><td>Rédaction (introduction et conclusion soignées)</td><td>Rédaction</td></tr><tr><td>3 h 40 - 4 h</td><td>Relecture orthographe</td><td>Relecture orthographe</td></tr></table>`],
  ],
  oeuvresIntro: `<p>Programme fixé par le Bulletin officiel n° 30 du 24 juillet 2025 pour l'année 2026-2027 (épreuves de juin 2027). L'objet d'étude « roman et récit » est renouvelé ; les autres œuvres sont reconduites. Ton professeur choisit une œuvre par objet d'étude.</p>`,
  oeuvres: [
    { objet: "La poésie du XIXe au XXIe siècle", items: [["Arthur Rimbaud", "Cahier de Douai", "émancipations créatrices"], ["Francis Ponge", "La rage de l'expression", "dans l'atelier du poète"], ["Hélène Dorion", "Mes forêts", "la poésie, la nature, l'intime"]] },
    { objet: "La littérature d'idées du XVIe au XVIIIe siècle", items: [["François Rabelais", "Gargantua", "rire et savoir"], ["Jean de La Bruyère", "Les Caractères, livres V à XI", "la comédie sociale"], ["Olympe de Gouges", "Déclaration des droits de la femme et de la citoyenne", "écrire et combattre pour l'égalité"]] },
    { objet: "Le roman et le récit du Moyen Âge au XXIe siècle", items: [["Chrétien de Troyes", "Le Chevalier de la charrette (édition bilingue)", "le roman et l'invention de l'amour"], ["Émile Zola", "Pot-Bouille", "dévoiler les rouages de la société"], ["Simone Schwarz-Bart", "Pluie et vent sur Télumée Miracle", "à vérifier sur le BO et ton descriptif"]] },
    { objet: "Le théâtre du XVIIe au XXIe siècle", items: [["Pierre Corneille", "Le Menteur", "mensonge et comédie"], ["Alfred de Musset", "On ne badine pas avec l'amour", "les jeux du cœur et de la parole"], ["Nathalie Sarraute", "Pour un oui ou pour un non", "théâtre et dispute"]] },
  ],
  oral: `<h3>Préparer l'oral toute l'année</h3>
    <ul><li>Pour chaque texte du descriptif : une fiche avec le projet de lecture, les mouvements, 6 à 8 procédés clés avec citations, une ouverture.</li><li>Entraîne-toi à lire à voix haute : la lecture est notée.</li><li>Révise les quatre points de grammaire (subordonnées, négation, interrogation, relations dans la phrase complexe) sur tes propres textes.</li><li>Choisis tôt ton œuvre pour la seconde partie et prépare une présentation personnelle.</li></ul>
    <h3>Le jour J</h3>
    <ul><li>30 minutes de préparation : surligne, numérote les mouvements, prépare l'introduction et la grammaire au propre.</li><li>Regarde l'examinateur, articule, gère ton temps (montre).</li><li>Si une question te déstabilise, prends le temps de reformuler.</li></ul>
    ${MET("Exemple d'introduction d'explication", `<p>« Ce texte est le sonnet “Le Dormeur du val”, écrit par Rimbaud en octobre 1870 pendant la guerre franco-prussienne et recopié dans le <i>Cahier de Douai</i>. Le poète y décrit un soldat endormi dans une nature accueillante. Nous verrons comment le poème transforme un tableau bucolique en dénonciation de la guerre. Le texte se compose de trois mouvements : le cadre (v. 1-4), le soldat apparemment endormi (v. 5-11), la révélation finale (v. 12-14). »</p>`)}`,
};

/* ============================== MATHÉMATIQUES ============================== */
P1.epreuves.maths = {
  format: `<h3>Épreuve anticipée de mathématiques · 2 heures · coefficient 2</h3>
    <p>Elle concerne <b>tous les élèves de Première</b>, première session en juin 2026. <b>Calculatrice interdite</b>.</p>
    <ul><li><b>Partie 1 · automatismes (6 points)</b> : questionnaire à choix multiples sur le calcul numérique et algébrique, les proportions et pourcentages, les fonctions et représentations, les statistiques et probabilités.</li><li><b>Partie 2 · exercices (14 points)</b> : deux à trois exercices indépendants.</li></ul>
    <p>Avec la spécialité mathématiques, le sujet porte sur le programme de spécialité de Première.</p>
    ${REM("Sources", `<p>Les sujets zéro et la liste officielle des automatismes sont publiés sur eduscol.education.gouv.fr et education.gouv.fr. Vérifie les modalités de ta session.</p>`)}`,
  autoIntro: `<h3>Les automatismes à maîtriser</h3><ul><li>Calcul numérique : fractions, puissances, racines, priorités, ordres de grandeur, écriture scientifique.</li><li>Calcul littéral : développer, factoriser, identités remarquables, résoudre des équations et inéquations du premier degré.</li><li>Proportions et pourcentages : appliquer un taux, coefficient multiplicateur, évolutions successives et réciproques.</li><li>Fonctions : images, antécédents, lecture graphique, fonctions affines, coefficient directeur.</li><li>Statistiques et probabilités : moyenne, médiane, fréquences, probabilités simples.</li></ul>${MET("Conseil", `<p>Fais une série chaque jour : 10 minutes suffisent. L'automatisme se construit par la répétition.</p>`)}`,
  methodes: [
    ["Réussir le QCM d'automatismes", `<ul><li>Lis toutes les réponses avant de calculer : on peut souvent éliminer.</li><li>Teste une valeur simple (x = 0, x = 1) pour vérifier une égalité algébrique.</li><li>Estime l'ordre de grandeur avant de calculer précisément.</li><li>Ne reste pas bloqué : passe et reviens.</li></ul>`],
    ["Rédiger un exercice", `<ul><li>Annonce ce que tu fais (« Calculons le discriminant »).</li><li>Justifie avec une propriété du cours.</li><li>Conclus par une phrase qui répond à la question.</li><li>Sans calculatrice : simplifie les fractions, utilise les valeurs exactes.</li></ul>`],
    ["Calcul mental indispensable", `<ul><li>Carrés jusqu'à 15² = 225 ; puissances de 2 jusqu'à 2¹⁰ = 1024.</li><li>${F("1/4 = 0,25")}, ${F("1/8 = 0,125")}, ${F("1/5 = 0,2")}, ${F("1/3 ≈ 0,333")}.</li><li>Multiplier par 1,2 : ajouter 20 % ; par 0,75 : retirer un quart.</li><li>${F("(a + b)² = a² + 2ab + b²")}, ${F("(a − b)(a + b) = a² − b²")}.</li></ul>`],
  ],
  automatismes: [
    [`${F("2/3 + 1/6")} est égal à :`, ["5/6", "3/9", "1/2", "3/6"], 0, "4/6 + 1/6 = 5/6."],
    [`${F("(3/4) × (8/9)")} est égal à :`, ["2/3", "24/36", "11/13", "3/2"], 0, "24/36 = 2/3 après simplification."],
    [`${F("(2/5) ÷ (4/15)")} est égal à :`, ["3/2", "8/75", "2/3", "6/5"], 0, "2/5 × 15/4 = 30/20 = 3/2."],
    [`${F("10³ × 10⁻⁵")} est égal à :`, ["10⁻²", "10⁻¹⁵", "10⁸", "10²"], 0, "On additionne les exposants : 3 − 5 = −2."],
    [`${F("(2³)²")} est égal à :`, ["64", "32", "12", "36"], 0, "2⁶ = 64."],
    [`L'écriture scientifique de 0,000 52 est :`, ["5,2 × 10⁻⁴", "52 × 10⁻⁵", "5,2 × 10⁴", "0,52 × 10⁻³"], 0, "Un seul chiffre non nul avant la virgule."],
    [`${F("√50")} est égal à :`, ["5√2", "25√2", "10√5", "2√5"], 0, "√(25 × 2) = 5√2."],
    [`Augmenter un prix de 15 % revient à le multiplier par :`, ["1,15", "0,15", "1,015", "0,85"], 0, "1 + 15/100."],
    [`Un article passe de 50 € à 40 €. Le taux d'évolution est :`, ["−20 %", "−10 %", "−25 %", "+20 %"], 0, "(40 − 50)/50 = −0,2."],
    [`Une baisse de 10 % suivie d'une hausse de 10 % donne :`, ["une baisse de 1 %", "aucune évolution", "une hausse de 1 %", "une baisse de 10 %"], 0, "0,9 × 1,1 = 0,99."],
    [`25 % de 30 % d'une quantité représentent :`, ["7,5 %", "55 %", "5 %", "0,75 %"], 0, "0,25 × 0,3 = 0,075."],
    [`Dans une classe de 32 élèves, 12 sont des garçons. La proportion de filles est :`, ["62,5 %", "37,5 %", "60 %", "20 %"], 0, "20/32 = 0,625."],
    [`Quelle évolution annule une hausse de 25 % ?`, ["−20 %", "−25 %", "−75 %", "−30 %"], 0, "1/1,25 = 0,8."],
    [`Développer ${F("(x − 3)²")} :`, ["x² − 6x + 9", "x² − 9", "x² + 9", "x² − 3x + 9"], 0, "Identité (a − b)² = a² − 2ab + b²."],
    [`Factoriser ${F("x² − 16")} :`, ["(x − 4)(x + 4)", "(x − 4)²", "(x − 16)(x + 1)", "x(x − 16)"], 0, "a² − b² = (a − b)(a + b)."],
    [`Factoriser ${F("3x² − 6x")} :`, ["3x(x − 2)", "3(x² − 6x)", "x(3x − 2)", "3x(x − 6)"], 0, "Facteur commun 3x."],
    [`La solution de ${F("3x − 7 = 2x + 5")} est :`, ["12", "−12", "2", "−2"], 0, "x = 5 + 7 = 12."],
    [`L'ensemble des solutions de ${F("−2x + 4 > 0")} est :`, ["]−∞ ; 2[", "]2 ; +∞[", "]−∞ ; −2[", "]−2 ; +∞["], 0, "−2x > −4 ⇔ x < 2 (on change le sens en divisant par un négatif)."],
    [`${F("(x + 1)(x − 2) = 0")} a pour solutions :`, ["−1 et 2", "1 et −2", "1 et 2", "−1 et −2"], 0, "Produit nul."],
    [`Si ${F("f(x) = 2x² − 3")}, alors ${F("f(−2)")} vaut :`, ["5", "−11", "13", "−5"], 0, "2 × 4 − 3 = 5."],
    [`La droite passant par A(1 ; 2) et B(3 ; 8) a pour coefficient directeur :`, ["3", "6", "2", "1/3"], 0, "(8 − 2)/(3 − 1) = 3."],
    [`La droite d'équation ${F("y = −x + 4")} coupe l'axe des abscisses en :`, ["x = 4", "x = −4", "x = 1", "x = 0"], 0, "−x + 4 = 0."],
    [`Une fonction affine f vérifie f(0) = 3 et f(2) = 7. Alors :`, ["f(x) = 2x + 3", "f(x) = 3x + 2", "f(x) = 4x + 3", "f(x) = 2x + 7"], 0, "m = (7 − 3)/2 = 2, p = 3."],
    [`La fonction carré est décroissante sur :`, ["]−∞ ; 0]", "[0 ; +∞[", "ℝ", "nulle part"], 0, "Parabole de sommet l'origine."],
    [`Si ${F("1/x = 4")}, alors x vaut :`, ["0,25", "4", "−4", "0,4"], 0, "x = 1/4."],
    [`La moyenne de 8, 12, 15 et 5 est :`, ["10", "12", "9", "11"], 0, "40/4 = 10."],
    [`La médiane de 2, 9, 4, 7, 11, 5 est :`, ["6", "7", "5", "6,3"], 0, "Série ordonnée 2, 4, 5, 7, 9, 11 : (5 + 7)/2 = 6."],
    [`On lance un dé équilibré. La probabilité d'obtenir un nombre pair supérieur à 2 est :`, ["1/3", "1/2", "1/6", "2/3"], 0, "4 et 6 : 2 issues sur 6."],
    [`Si P(A) = 0,35, alors P(Ā) vaut :`, ["0,65", "0,35", "1,35", "0,5"], 0, "1 − 0,35."],
    [`Dans un sac de 5 boules rouges et 15 bleues, P(rouge) =`, ["0,25", "0,5", "1/3", "0,2"], 0, "5/20."],
    [`3,5 h correspondent à :`, ["3 h 30 min", "3 h 50 min", "3 h 05 min", "3 h 35 min"], 0, "0,5 h = 30 min."],
    [`1 m³ est égal à :`, ["1 000 L", "100 L", "10 L", "10 000 L"], 0, "1 dm³ = 1 L et 1 m³ = 1 000 dm³."],
    [`Une vitesse de 72 km/h correspond à :`, ["20 m/s", "7,2 m/s", "72 m/s", "2 m/s"], 0, "72 / 3,6 = 20."],
    [`${F("1 − 0,03")} vaut :`, ["0,97", "0,7", "0,997", "−0,03"], 0, "Calcul direct."],
    [`L'inverse de ${F("2/7")} est :`, ["7/2", "−2/7", "2/7", "−7/2"], 0, "On échange numérateur et dénominateur."],
    [`${F("(−3)² − 3²")} vaut :`, ["0", "18", "−18", "12"], 0, "9 − 9 = 0."],
    [`${F("5 − 2 × 3²")} vaut :`, ["−13", "27", "−31", "81"], 0, "Puissance, puis multiplication : 5 − 18."],
    [`Le double de ${F("x + 3")} s'écrit :`, ["2x + 6", "2x + 3", "x + 6", "(x + 3)²"], 0, "2(x + 3)."],
    [`Le nombre ${F("1,2 × 10⁵ + 3 × 10⁴")} est égal à :`, ["1,5 × 10⁵", "4,2 × 10⁹", "1,23 × 10⁵", "4,2 × 10⁵"], 0, "120 000 + 30 000 = 150 000."],
    [`Isoler r dans ${F("V = π r² h")} (r > 0) :`, ["r = √(V/(πh))", "r = V/(πh)", "r = √(Vπh)", "r = V² / (πh)"], 0, "r² = V/(πh)."],
    [`Un capital de 200 € augmente de 5 % par an pendant 2 ans. Il vaut :`, ["220,50 €", "220 €", "210 €", "221 €"], 0, "200 × 1,05² = 200 × 1,1025."],
    [`Dans un repère, le milieu de [AB] avec A(2 ; −1) et B(4 ; 5) est :`, ["(3 ; 2)", "(6 ; 4)", "(1 ; 3)", "(3 ; 3)"], 0, "Moyenne des coordonnées."],
  ],
};

/* ============================== SUJETS ============================== */
const ln = (lines) => { let n = 0; return '<div class="texte">' + lines.map((l) => l ? '<span class="ln">' + (++n) + '</span>' + l : "").join("<br>") + "</div>"; };

P1.sujets.push(
  { id: "fr-comm-rimbaud", exam: "francais", kind: "Commentaire · voie générale", duree: "4 heures", minutes: 240, title: "Rimbaud, « Le Dormeur du val » (1870)",
    html: `<div class="part"><p>Objet d'étude : la poésie du XIXe au XXIe siècle. Vous commenterez ce poème, extrait du <i>Cahier de Douai</i>, écrit en octobre 1870, pendant la guerre franco-prussienne.</p>
    ${ln(["C'est un trou de verdure où chante une rivière", "Accrochant follement aux herbes des haillons", "D'argent ; où le soleil, de la montagne fière,", "Luit : c'est un petit val qui mousse de rayons.", "", "Un soldat jeune, bouche ouverte, tête nue,", "Et la nuque baignant dans le frais cresson bleu,", "Dort ; il est étendu dans l'herbe, sous la nue,", "Pâle dans son lit vert où la lumière pleut.", "", "Les pieds dans les glaïeuls, il dort. Souriant comme", "Sourirait un enfant malade, il fait un somme :", "Nature, berce-le chaudement : il a froid.", "", "Les parfums ne font pas frissonner sa narine ;", "Il dort dans le soleil, la main sur sa poitrine,", "Tranquille. Il a deux trous rouges au côté droit."])}</div>`,
    corrige: `<p><b>Problématique possible</b> : comment Rimbaud transforme-t-il un tableau bucolique en une dénonciation saisissante de la guerre ?</p>
      <h3>I. Un tableau de nature lumineux et vivant</h3><ul><li>Une nature personnifiée et joyeuse : « chante une rivière », « follement », « montagne fière ».</li><li>Lumière et couleurs : « haillons / D'argent » (rejet qui met en valeur l'éclat), « mousse de rayons » (synesthésie), « cresson bleu », « lit vert ».</li><li>Un lieu protecteur, un « trou », un « petit val » : cadre intime de berceau.</li></ul>
      <h3>II. Un soldat présenté comme endormi</h3><ul><li>Anaphore du verbe « dort » (v. 8, 11, 16) : insistance suspecte.</li><li>Comparaison inquiétante : « Souriant comme / Sourirait un enfant malade » (enjambement, conditionnel).</li><li>Indices de mort disséminés : « Pâle », « bouche ouverte », « il a froid », « Les parfums ne font pas frissonner sa narine » (négation).</li><li>Apostrophe à la Nature, mère consolatrice : « berce-le chaudement ».</li></ul>
      <h3>III. Une chute qui dénonce la guerre</h3><ul><li>Rejet de « Tranquille. » puis phrase brève et clinique : « Il a deux trous rouges au côté droit ». Le rouge répond au vert et au bleu.</li><li>Le sonnet joue sur l'attente du lecteur : effet de surprise qui rend la dénonciation plus forte qu'un discours.</li><li>Jeunesse du soldat (« jeune », « enfant ») : l'absurdité d'une guerre qui tue la vie dans un monde qui la célèbre. Le contraste nature vivante / homme mort est l'arme du poète.</li></ul>
      <p><b>Ouverture</b> : Apollinaire, <i>Calligrammes</i>, ou Hugo, « Souvenir de la nuit du 4 », autre poème contre la violence qui tue l'innocence.</p>` },
  { id: "fr-comm-hugo", exam: "francais", kind: "Commentaire · voie générale", duree: "4 heures", minutes: 240, title: "Hugo, « Demain, dès l'aube… » (Les Contemplations, 1856)",
    html: `<div class="part"><p>Objet d'étude : la poésie du XIXe au XXIe siècle. Victor Hugo écrit ce poème en souvenir de sa fille Léopoldine, noyée en 1843 à Villequier. Vous ferez le commentaire de ce texte.</p>
    ${ln(["Demain, dès l'aube, à l'heure où blanchit la campagne,", "Je partirai. Vois-tu, je sais que tu m'attends.", "J'irai par la forêt, j'irai par la montagne.", "Je ne puis demeurer loin de toi plus longtemps.", "", "Je marcherai les yeux fixés sur mes pensées,", "Sans rien voir au dehors, sans entendre aucun bruit,", "Seul, inconnu, le dos courbé, les mains croisées,", "Triste, et le jour pour moi sera comme la nuit.", "", "Je ne regarderai ni l'or du soir qui tombe,", "Ni les voiles au loin descendant vers Harfleur,", "Et quand j'arriverai, je mettrai sur ta tombe", "Un bouquet de houx vert et de bruyère en fleur."])}</div>`,
    corrige: `<p><b>Problématique</b> : comment ce poème, qui semble d'abord celui d'un rendez-vous amoureux, devient-il un chant de deuil et d'hommage ?</p>
      <h3>I. Un départ qui ressemble à un rendez-vous</h3><ul><li>Futur de certitude (« je partirai », « j'irai ») et urgence (« dès l'aube »).</li><li>Dialogue avec un « tu » : apostrophe « Vois-tu », complicité, « je sais que tu m'attends ».</li><li>Parallélisme « J'irai par la forêt, j'irai par la montagne » : détermination, rien n'arrête le poète.</li></ul>
      <h3>II. Une marche intérieure et douloureuse</h3><ul><li>Le monde extérieur est effacé : « Sans rien voir au dehors, sans entendre aucun bruit ».</li><li>Accumulation d'adjectifs au v. 8 et rythme haché : portrait d'un homme brisé.</li><li>Antithèse « le jour pour moi sera comme la nuit » : le deuil abolit la lumière.</li><li>Refus de la beauté : « l'or du soir », « les voiles » sont niés (« ni… ni »).</li></ul>
      <h3>III. La révélation finale : un hommage au-delà de la mort</h3><ul><li>Le mot « tombe » à la rime du v. 11 révèle que le « tu » est mort : relecture de tout le poème.</li><li>Le bouquet : houx (persistant, éternel) et bruyère (humble fleur de lande), symbole de fidélité ; le poème lui-même est un « tombeau » littéraire.</li><li>Harfleur, lieu réel : le pèlerinage est concret, la douleur aussi.</li></ul>
      <p><b>Ouverture</b> : Lamartine, « Le Lac », autre méditation sur le temps et la perte de l'être aimé.</p>` },
  { id: "fr-diss-gouges", exam: "francais", kind: "Dissertation · voie générale", duree: "4 heures", minutes: 240, title: "Olympe de Gouges : écrire pour combattre ?",
    html: `<div class="part"><p>Œuvre : Olympe de Gouges, <i>Déclaration des droits de la femme et de la citoyenne</i>. Parcours : écrire et combattre pour l'égalité.</p><p><b>Sujet</b> : Selon vous, la <i>Déclaration des droits de la femme et de la citoyenne</i> est-elle seulement un texte de revendication ? Vous répondrez en vous appuyant sur l'œuvre, sur les textes étudiés dans le cadre du parcours et sur votre culture personnelle.</p></div>`,
    corrige: `<p><b>Analyse</b> : « seulement » invite à nuancer. Le texte revendique des droits, mais il est aussi une œuvre littéraire, polémique et une proposition politique.</p>
      <h3>I. Un texte de revendication</h3><ul><li>Réécriture article par article de la Déclaration de 1789 : la femme « naît libre et demeure égale à l'homme en droits » (art. I).</li><li>Revendication de droits politiques : « la femme a le droit de monter sur l'échafaud ; elle doit avoir également celui de monter à la tribune » (art. X).</li><li>Dédicace à la reine et préambule adressé aux législateurs.</li></ul>
      <h3>II. Un texte de combat qui interpelle et accuse</h3><ul><li>Apostrophe vigoureuse « Homme, es-tu capable d'être juste ? » : registre polémique.</li><li>Postambule : « Femme, réveille-toi » ; appel à l'action collective.</li><li>Ironie et argumentation par l'exemple de la nature (« Remonte aux animaux… »).</li></ul>
      <h3>III. Un texte qui construit une société nouvelle</h3><ul><li>« Forme du contrat social de l'homme et de la femme » : proposition juridique concrète (mariage, enfants naturels).</li><li>Un geste d'écrivaine qui risque sa vie (guillotinée en 1793) : l'écriture comme engagement total.</li><li>Résonance dans le parcours : Condorcet, Beauvoir, Gisèle Halimi, Chimamanda Ngozi Adichie.</li></ul>` },
  { id: "fr-diss-musset", exam: "francais", kind: "Dissertation · voie générale", duree: "4 heures", minutes: 240, title: "Musset : le jeu de la parole est-il dangereux ?",
    html: `<div class="part"><p>Œuvre : Musset, <i>On ne badine pas avec l'amour</i>. Parcours : les jeux du cœur et de la parole.</p><p><b>Sujet</b> : Dans la pièce de Musset, la parole sert-elle davantage à cacher les sentiments qu'à les exprimer ?</p></div>`,
    corrige: `<h3>I. Une parole qui cache et qui ment</h3><ul><li>Orgueil de Camille et Perdican : chacun refuse d'avouer son amour.</li><li>Stratégies de manipulation : Perdican courtise Rosette pour piquer Camille ; la lettre de Camille.</li><li>Les fantoches (Blazius, Bridaine, dame Pluche) : parole vide et comique.</li></ul>
      <h3>II. Une parole qui révèle malgré tout</h3><ul><li>La tirade de Perdican (« Tous les hommes sont menteurs… ») : sincérité lyrique sur l'amour.</li><li>Les scènes de la fontaine : la parole devient lieu de vérité et d'aveu.</li></ul>
      <h3>III. Une parole qui tue</h3><ul><li>Le « badinage » a des conséquences tragiques : la mort de Rosette.</li><li>Le titre-proverbe : la pièce montre la responsabilité de celui qui parle.</li><li>Ouverture : Marivaux, <i>Les Fausses Confidences</i> ; Sarraute, <i>Pour un oui ou pour un non</i>.</li></ul>` },
  { id: "fr-diss-zola", exam: "francais", kind: "Dissertation · voie générale", duree: "4 heures", minutes: 240, title: "Zola, Pot-Bouille : le roman peut-il dévoiler la société ?",
    html: `<div class="part"><p>Œuvre : Zola, <i>Pot-Bouille</i>. Parcours : dévoiler les rouages de la société.</p><p><b>Sujet</b> : Selon vous, <i>Pot-Bouille</i> se contente-t-il de peindre la bourgeoisie, ou cherche-t-il à la juger ?</p></div>`,
    corrige: `<h3>I. Une peinture minutieuse</h3><ul><li>L'immeuble de la rue de Choiseul, microcosme social : escalier, étages, cour de service.</li><li>Méthode naturaliste : documentation, description, personnages types (Octave Mouret, les Josserand, les Vabre).</li></ul>
      <h3>II. Un regard satirique qui juge</h3><ul><li>Contraste entre façade respectable et vices cachés : adultères, mariages d'argent, hypocrisie religieuse.</li><li>Ironie du narrateur, caricature, comique grinçant ; la cour des domestiques comme « égout » qui révèle les secrets des maîtres.</li></ul>
      <h3>III. Dévoiler pour faire comprendre</h3><ul><li>Le romancier « expérimentateur » montre les mécanismes (éducation des filles, argent, apparence) plus qu'il ne prêche.</li><li>Ouverture : Balzac, <i>Le Père Goriot</i> (pension Vauquer) ; Maupassant, <i>Bel-Ami</i>.</li></ul>` },
  { id: "ma-spe-a", exam: "maths", kind: "Sujet complet · voie générale, avec spécialité", duree: "2 heures · sans calculatrice", minutes: 120, title: "Sujet A : suites, second degré et probabilités",
    html: `<div class="part"><h3>Partie 1 · Automatismes (6 points)</h3><p>Traite une série de 12 questions dans le module <a href="#/automatismes">Automatismes</a> (20 minutes).</p></div>
      <div class="part"><h3>Exercice 1 (5 points)</h3><p>Une association compte 400 adhérents en 2026. Chaque année, elle perd 10 % de ses adhérents mais en accueille 60 nouveaux. On note ${F("uₙ")} le nombre d'adhérents l'année 2026 + n.</p><ol><li>Calculer ${F("u₁")} et ${F("u₂")}.</li><li>Justifier que ${F("uₙ₊₁ = 0,9 uₙ + 60")}.</li><li>On pose ${F("vₙ = uₙ − 600")}. Montrer que (vₙ) est géométrique.</li><li>En déduire ${F("uₙ")} en fonction de n. Comment évolue le nombre d'adhérents à long terme ?</li></ol></div>
      <div class="part"><h3>Exercice 2 (5 points)</h3><p>Soit ${F("f(x) = −x² + 6x − 5")} définie sur ℝ.</p><ol><li>Résoudre ${F("f(x) = 0")}.</li><li>Dresser le tableau de signes de f.</li><li>Calculer ${F("f′(x)")} et dresser le tableau de variations de f.</li><li>Déterminer l'équation de la tangente à la courbe au point d'abscisse 2.</li></ol></div>
      <div class="part"><h3>Exercice 3 (4 points)</h3><p>Dans un lycée, 60 % des élèves sont demi-pensionnaires (D). Parmi eux, 30 % pratiquent un sport en club (S). Parmi les autres, 50 % pratiquent un sport en club.</p><ol><li>Construire un arbre pondéré.</li><li>Calculer ${F("P(D ∩ S)")} puis ${F("P(S)")}.</li><li>Un élève pratique un sport en club. Quelle est la probabilité qu'il soit demi-pensionnaire ?</li></ol></div>`,
    corrige: `<h3>Exercice 1</h3><ol><li>${F("u₁ = 0,9 × 400 + 60 = 420")} ; ${F("u₂ = 0,9 × 420 + 60 = 438")}.</li><li>Perdre 10 % revient à multiplier par 0,9, puis on ajoute 60.</li><li>${F("vₙ₊₁ = uₙ₊₁ − 600 = 0,9uₙ − 540 = 0,9(uₙ − 600) = 0,9vₙ")} : géométrique de raison 0,9, ${F("v₀ = −200")}.</li><li>${F("vₙ = −200 × 0,9ⁿ")} donc ${F("uₙ = 600 − 200 × 0,9ⁿ")}. Comme ${F("0,9ⁿ")} tend vers 0, le nombre d'adhérents se rapproche de 600.</li></ol>
      <h3>Exercice 2</h3><ol><li>${F("Δ = 36 − 20 = 16")}, racines ${F("(−6 ± 4)/(−2)")} : x = 1 et x = 5.</li><li>a = −1 &lt; 0 : f est négative sur ]−∞ ; 1] et [5 ; +∞[, positive sur [1 ; 5].</li><li>${F("f′(x) = −2x + 6")}, positive pour x ≤ 3. f croissante sur ]−∞ ; 3], décroissante sur [3 ; +∞[, maximum ${F("f(3) = 4")}.</li><li>${F("f(2) = 3")}, ${F("f′(2) = 2")} : ${F("y = 2(x − 2) + 3 = 2x − 1")}.</li></ol>
      <h3>Exercice 3</h3><ol><li>Branches : D (0,6) puis S (0,3) / S̄ (0,7) ; D̄ (0,4) puis S (0,5) / S̄ (0,5).</li><li>${F("P(D ∩ S) = 0,6 × 0,3 = 0,18")}. ${F("P(S) = 0,18 + 0,4 × 0,5 = 0,38")}.</li><li>${F("P<sub>S</sub>(D) = 0,18 / 0,38 = 9/19 ≈ 0,47")}.</li></ol>` },
  { id: "ma-spe-b", exam: "maths", kind: "Sujet complet · voie générale, avec spécialité", duree: "2 heures · sans calculatrice", minutes: 120, title: "Sujet B : exponentielle, produit scalaire et algorithmique",
    html: `<div class="part"><h3>Partie 1 · Automatismes (6 points)</h3><p>Série de 12 questions dans le module <a href="#/automatismes">Automatismes</a>.</p></div>
      <div class="part"><h3>Exercice 1 (6 points)</h3><p>Soit ${F("g(x) = (2x − 1)eˣ")} définie sur ℝ.</p><ol><li>Calculer ${F("g(0)")} et résoudre ${F("g(x) = 0")}.</li><li>Montrer que ${F("g′(x) = (2x + 1)eˣ")}.</li><li>Dresser le tableau de variations de g.</li><li>Résoudre ${F("e^(2x+1) = e^(3 − x)")}.</li></ol></div>
      <div class="part"><h3>Exercice 2 (5 points)</h3><p>Dans un repère orthonormé, A(1 ; 1), B(5 ; 3) et C(2 ; 4).</p><ol><li>Calculer ${F("AB · AC")}.</li><li>Calculer AB et AC, puis donner une valeur de cos(BAC).</li><li>Déterminer une équation de la droite passant par C et perpendiculaire à (AB).</li></ol></div>
      <div class="part"><h3>Exercice 3 (3 points)</h3><p>On considère la fonction Python :</p><pre><code>def mystere(n):
    u = 2
    for k in range(n):
        u = 3*u - 2
    return u</code></pre><ol><li>Que renvoie <code>mystere(3)</code> ?</li><li>Quelle suite cette fonction calcule-t-elle ?</li></ol></div>`,
    corrige: `<h3>Exercice 1</h3><ol><li>${F("g(0) = −1")}. ${F("g(x) = 0 ⇔ 2x − 1 = 0")} (car ${F("eˣ > 0")}) ⇔ x = 1/2.</li><li>Produit : ${F("g′(x) = 2eˣ + (2x − 1)eˣ = (2x + 1)eˣ")}.</li><li>Signe de 2x + 1 : g décroissante sur ]−∞ ; −1/2], croissante sur [−1/2 ; +∞[, minimum ${F("g(−1/2) = −2e^(−1/2)")}.</li><li>${F("2x + 1 = 3 − x ⇔ x = 2/3")}.</li></ol>
      <h3>Exercice 2</h3><ol><li>AB(4 ; 2), AC(1 ; 3) : ${F("AB · AC = 4 + 6 = 10")}.</li><li>${F("AB = √20 = 2√5")}, ${F("AC = √10")}. ${F("cos Â = 10/(2√5 × √10) = 10/(2√50) = 10/(10√2) = √2/2")} : angle de 45°.</li><li>AB(4 ; 2) est normal : ${F("4x + 2y + c = 0")} avec C : ${F("8 + 8 + c = 0")}, c = −16. Soit ${F("2x + y − 8 = 0")}.</li></ol>
      <h3>Exercice 3</h3><ol><li>u : 2 → 4 → 10 → 28. Renvoie 28.</li><li>La suite ${F("u₀ = 2")}, ${F("uₙ₊₁ = 3uₙ − 2")}, et la fonction renvoie ${F("uₙ")}.</li></ol>` },
);
