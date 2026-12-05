// Français, tronc commun (voies générale et technologique).
P1.add({
  id: "francais", name: "Français", short: "Français", group: "commun", color: ["#ff375f", "#ff9f0a"], glyph: "Aa", horaire: "4 h / semaine",
  desc: "Quatre objets d'étude, chacun associé à une œuvre intégrale et à un parcours : la poésie, la littérature d'idées, le roman et le récit, le théâtre. S'y ajoutent la grammaire, évaluée à l'oral, et les outils d'analyse indispensables à l'écrit.",
  chapters: [
    {
      id: "poesie", t: "La poésie du XIXe au XXIe siècle", d: "Versification, images, mouvements poétiques et œuvres au programme.",
      cours: [
        ["Repères historiques", `<ul><li><b>Romantisme</b> (1820-1850) : lyrisme, moi, nature, mélancolie. Lamartine, Hugo, Musset, Vigny.</li><li><b>Parnasse</b> (vers 1860) : « l'art pour l'art », perfection formelle. Gautier, Leconte de Lisle, Heredia.</li><li><b>Baudelaire</b> (<i>Les Fleurs du mal</i>, 1857) : modernité, spleen et idéal, correspondances.</li><li><b>Symbolisme</b> (1880-1900) : suggestion, musicalité. Verlaine, Rimbaud, Mallarmé.</li><li><b>XXe siècle</b> : Apollinaire (vers libre, absence de ponctuation), surréalisme (Breton, Éluard, écriture automatique), poésie engagée (Aragon, Desnos), poésie de l'objet (Ponge).</li><li><b>XXIe siècle</b> : poésie de la nature et de l'intime (Hélène Dorion), poésie contemporaine et performée.</li></ul>`],
        ["Versification", `${DEF("Le vers", `<p>On compte les syllabes : alexandrin (12), décasyllabe (10), octosyllabe (8). Le <b>e muet</b> se prononce devant consonne, s'élide devant voyelle et en fin de vers. <b>Diérèse</b> : on prononce deux syllabes (« pass<b>i-on</b> ») ; <b>synérèse</b> : une seule.</p>`)}
          <ul><li><b>Rimes</b> : plates (AABB), croisées (ABAB), embrassées (ABBA). Pauvre (1 son), suffisante (2), riche (3 et plus). Alternance masculine / féminine.</li><li><b>Rythme</b> : césure à l'hémistiche (6/6), coupes, <b>enjambement</b> (la phrase déborde sur le vers suivant), <b>rejet</b> (un mot isolé au vers suivant), <b>contre-rejet</b>.</li><li><b>Formes fixes</b> : sonnet (2 quatrains + 2 tercets, volta finale), ballade, rondeau, pantoum. Formes libres : vers libre, poème en prose (Baudelaire, <i>Le Spleen de Paris</i>).</li><li><b>Sonorités</b> : allitération (consonnes), assonance (voyelles), harmonie imitative.</li></ul>`],
        ["Figures de style essentielles", `<table><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
          <tr><td>Comparaison</td><td>Rapprochement avec un outil</td><td>« La Terre est bleue comme une orange » (Éluard)</td></tr>
          <tr><td>Métaphore</td><td>Rapprochement sans outil</td><td>« Ô temps, suspends ton vol »</td></tr>
          <tr><td>Personnification</td><td>Attribuer des traits humains</td><td>« La Nature est un temple »</td></tr>
          <tr><td>Anaphore</td><td>Répétition en début de vers</td><td>« Rome, l'unique objet… Rome… »</td></tr>
          <tr><td>Antithèse / oxymore</td><td>Opposition / alliance de contraires</td><td>« Cette obscure clarté »</td></tr>
          <tr><td>Hyperbole / litote</td><td>Exagérer / dire moins pour suggérer plus</td><td>« Va, je ne te hais point »</td></tr>
          <tr><td>Chiasme</td><td>Structure ABBA</td><td>« Il faut manger pour vivre et non vivre pour manger »</td></tr>
          <tr><td>Synesthésie</td><td>Correspondance des sens</td><td>« Les parfums, les couleurs et les sons se répondent »</td></tr></table>`],
        ["Œuvres au programme 2026-2027", `<ul><li><b>Rimbaud</b>, <i>Cahier de Douai</i> · parcours « émancipations créatrices » : un poète de 16 ans qui se libère des codes, fugues, révolte, sensations.</li><li><b>Francis Ponge</b>, <i>La rage de l'expression</i> · parcours « dans l'atelier du poète » : l'écriture en train de se faire, brouillons, recherche du mot juste.</li><li><b>Hélène Dorion</b>, <i>Mes forêts</i> · parcours « la poésie, la nature, l'intime » : la forêt comme miroir de soi, fragilité du vivant.</li></ul>${REM("Attention", `<p>Ton professeur étudie une seule œuvre par objet d'étude. Vérifie laquelle figure sur ton descriptif.</p>`)}`],
      ],
      ex: [[`Scander : « Je suis venu, calme orphelin » (Verlaine).`, `<p>Je / suis / ve / nu / cal / me or / phe / lin : 8 syllabes (le e de « calme » s'élide devant « orphelin »). Octosyllabe.</p>`], [`Identifier les rimes : soleil / ciel / pareil / miel.`, `<p>soleil (A) / ciel (B) / pareil (A) / miel (B) : rimes croisées.</p>`]],
      exo: [[`Quelle est la forme d'un sonnet ?`, `<p>14 vers : deux quatrains puis deux tercets. Souvent en alexandrins, avec une chute (pointe) au dernier vers.</p>`, 1], [`Dans « Le Dormeur du val », Rimbaud écrit : « Il a deux trous rouges au côté droit ». Quel effet produit ce dernier vers ?`, `<p>C'est la <b>chute</b> du sonnet : le soldat que l'on croyait endormi est mort. Le contraste avec la nature paisible des vers précédents dénonce violemment la guerre.</p>`, 2]],
      qcm: [
        ["Un alexandrin compte :", ["12 syllabes", "10 syllabes", "8 syllabes", "14 syllabes"], 0, "Le vers noble de la poésie classique."],
        ["Des rimes ABBA sont :", ["embrassées", "croisées", "plates", "suivies"], 0, "Les B sont « embrassés » par les A."],
        ["« Cette obscure clarté qui tombe des étoiles » contient :", ["un oxymore", "une anaphore", "une litote", "un chiasme"], 0, "Alliance de deux termes contraires."],
        ["Qui a écrit Les Fleurs du mal ?", ["Baudelaire", "Rimbaud", "Verlaine", "Hugo"], 0, "Publié en 1857, procès pour immoralité."],
        ["Le rejet consiste à :", ["placer un mot bref au début du vers suivant", "répéter un mot", "couper l'alexandrin en 6/6", "rimer avec soi-même"], 0, "Le mot rejeté est mis en valeur."],
      ],
    },
    {
      id: "idees", t: "La littérature d'idées du XVIe au XVIIIe siècle", d: "Argumenter, convaincre, persuader, délibérer : humanisme, moralistes, Lumières.",
      cours: [
        ["Les grands mouvements", `<ul><li><b>Humanisme</b> (XVIe) : confiance en l'homme, retour aux textes antiques, éducation. Rabelais, Montaigne (<i>Essais</i>), Érasme, La Boétie.</li><li><b>Classicisme et moralistes</b> (XVIIe) : peindre la nature humaine, maximes et portraits. La Fontaine, La Rochefoucauld, La Bruyère, Pascal.</li><li><b>Lumières</b> (XVIIIe) : raison, tolérance, critique du pouvoir et de l'Église. Montesquieu, Voltaire, Diderot, Rousseau, Olympe de Gouges.</li></ul>`],
        ["Les formes de l'argumentation", `${DEF("Convaincre et persuader", `<p><b>Convaincre</b> s'adresse à la raison (arguments, exemples, logique). <b>Persuader</b> s'adresse aux sentiments (émotion, ironie, interpellation). <b>Délibérer</b>, c'est peser le pour et le contre.</p>`)}
          <ul><li><b>Argumentation directe</b> : essai, traité, discours, pamphlet, déclaration.</li><li><b>Argumentation indirecte</b> : apologue (fable, conte philosophique, utopie), dialogue, portrait satirique.</li><li><b>Types d'arguments</b> : d'autorité, par l'exemple, par analogie, ad hominem, concession / réfutation.</li><li><b>Ironie</b> : dire le contraire de ce qu'on pense pour dénoncer (Voltaire, Montesquieu).</li></ul>`],
        ["Œuvres au programme 2026-2027", `<ul><li><b>Rabelais</b>, <i>Gargantua</i> · parcours « rire et savoir » : géants, éducation humaniste, abbaye de Thélème, satire des théologiens.</li><li><b>La Bruyère</b>, <i>Les Caractères</i>, livres V à XI · parcours « la comédie sociale » : portraits de courtisans, critique de l'apparence et de la vanité.</li><li><b>Olympe de Gouges</b>, <i>Déclaration des droits de la femme et de la citoyenne</i> (1791) · parcours « écrire et combattre pour l'égalité » : réécriture de la Déclaration de 1789, postambule, contrat social.</li></ul>`],
      ],
      ex: [[`Identifier le registre : « Il faut cultiver notre jardin » (Voltaire, <i>Candide</i>).`, `<p>Formule morale finale du conte philosophique : plutôt que de spéculer (optimisme de Pangloss), il faut agir concrètement. Registre didactique, maxime.</p>`]],
      exo: [[`Quelle différence entre un apologue et un essai ?`, `<p>L'apologue argumente <b>indirectement</b> par un récit fictif dont on tire une morale (fable, conte). L'essai argumente <b>directement</b>, l'auteur exprime sa thèse en son nom.</p>`, 1], [`Pourquoi Olympe de Gouges réécrit-elle la Déclaration de 1789 ?`, `<p>Pour montrer que les « droits de l'homme » excluent les femmes : elle reprend la structure de 17 articles en féminisant chaque article (« La femme naît libre et demeure égale à l'homme en droits »), ce qui rend visible l'injustice et revendique l'égalité civile et politique.</p>`, 2]],
      qcm: [
        ["Persuader, c'est s'adresser :", ["aux émotions", "à la raison seule", "aux autorités", "aux spécialistes"], 0, "Convaincre vise la raison, persuader les sentiments."],
        ["Le conte philosophique est une forme :", ["d'argumentation indirecte", "de poésie lyrique", "de théâtre", "d'autobiographie"], 0, "Ex. Candide, Zadig."],
        ["Qui a écrit les Essais ?", ["Montaigne", "Rabelais", "Pascal", "Voltaire"], 0, "Montaigne, fin du XVIe siècle."],
        ["L'abbaye de Thélème a pour devise :", ["« Fais ce que voudras »", "« Connais-toi toi-même »", "« Sapere aude »", "« Carpe diem »"], 0, "Utopie humaniste de Gargantua."],
      ],
    },
    {
      id: "roman", t: "Le roman et le récit du Moyen Âge au XXIe siècle", d: "Narration, point de vue, personnage, grands courants. Programme renouvelé en 2026-2027.",
      cours: [
        ["Grandes étapes", `<ul><li><b>Moyen Âge</b> : roman de chevalerie, amour courtois (Chrétien de Troyes).</li><li><b>XVIIe</b> : roman précieux, roman d'analyse (<i>La Princesse de Clèves</i>).</li><li><b>XVIIIe</b> : roman-mémoires, épistolaire, libertin (Prévost, Laclos).</li><li><b>XIXe</b> : <b>réalisme</b> (Balzac, Stendhal, Flaubert) et <b>naturalisme</b> (Zola : roman expérimental, hérédité et milieu, Rougon-Macquart).</li><li><b>XXe-XXIe</b> : remise en cause du personnage, Nouveau Roman, récits de soi, littératures francophones (Simone Schwarz-Bart, Guadeloupe).</li></ul>`],
        ["Outils d'analyse du récit", `<ul><li><b>Narrateur</b> : interne (personnage), externe (témoin), ou extérieur.</li><li><b>Focalisation</b> : zéro (omniscient), interne (vision d'un personnage), externe (vision objective).</li><li><b>Temps</b> : passé simple (premier plan), imparfait (arrière-plan, description), présent de narration.</li><li><b>Rythme</b> : scène, sommaire, ellipse, pause descriptive.</li><li><b>Discours rapporté</b> : direct, indirect, indirect libre.</li><li><b>Incipit</b> (informer, intéresser) et <b>excipit</b> (clore).</li></ul>`],
        ["Œuvres au programme 2026-2027", `<ul><li><b>Chrétien de Troyes</b>, <i>Le Chevalier de la charrette</i> (édition bilingue) · parcours « le roman et l'invention de l'amour » : Lancelot, l'amour courtois, la fin'amor, l'humiliation de la charrette par amour pour Guenièvre.</li><li><b>Émile Zola</b>, <i>Pot-Bouille</i> · parcours « dévoiler les rouages de la société » (voie générale) : un immeuble bourgeois parisien, hypocrisie, adultères, façade respectable. En voie technologique : <i>Thérèse Raquin</i>, parcours « anatomie des passions ».</li><li><b>Simone Schwarz-Bart</b>, <i>Pluie et vent sur Télumée Miracle</i> : la vie d'une femme guadeloupéenne, lignée des femmes Lougandor, résilience après l'esclavage.</li></ul>${REM("À vérifier", `<p>Le parcours associé à Simone Schwarz-Bart est précisé dans le BO n° 30 du 24 juillet 2025 ; consulte ton descriptif.</p>`)}`],
      ],
      ex: [[`« Emma se sentait lasse ; ah ! si elle avait pu partir ! » Quel discours ?`, `<p>Discours <b>indirect libre</b> : les pensées d'Emma sont intégrées au récit sans verbe introducteur ni guillemets, avec l'exclamation qui garde la voix du personnage.</p>`]],
      exo: [[`Qu'est-ce que le naturalisme ?`, `<p>Mouvement mené par Zola, qui prolonge le réalisme en appliquant une méthode quasi scientifique : le romancier observe comment l'hérédité et le milieu déterminent les personnages (cycle des Rougon-Macquart).</p>`, 1], [`Pourquoi Lancelot hésite-t-il à monter dans la charrette ?`, `<p>La charrette est infamante (réservée aux criminels). Lancelot hésite deux pas avant d'y monter : la raison s'oppose à l'amour. Guenièvre lui reprochera cette hésitation, car l'amour courtois exige une soumission totale à la dame.</p>`, 2]],
      qcm: [
        ["La focalisation interne présente les faits :", ["à travers le regard d'un personnage", "de façon omnisciente", "de façon objective", "par le lecteur"], 0, "On voit ce que voit et pense un personnage."],
        ["Zola appartient au :", ["naturalisme", "romantisme", "surréalisme", "classicisme"], 0, "Chef de file du naturalisme."],
        ["Un résumé de plusieurs années en une phrase est :", ["un sommaire", "une scène", "une pause", "un retour en arrière"], 0, "Le temps du récit est plus court que celui de l'histoire."],
        ["Lancelot aime :", ["Guenièvre", "Iseut", "Laure", "Béatrice"], 0, "La reine, épouse du roi Arthur."],
      ],
    },
    {
      id: "theatre", t: "Le théâtre du XVIIe au XXIe siècle", d: "Genres, double énonciation, mise en scène, œuvres au programme.",
      cours: [
        ["Repères", `<ul><li><b>Classicisme</b> (XVIIe) : règle des trois unités (temps, lieu, action), vraisemblance, bienséance. Tragédie (Corneille, Racine), comédie (Molière : « corriger les mœurs par le rire »).</li><li><b>XVIIIe</b> : Marivaux (marivaudage), Beaumarchais (critique sociale).</li><li><b>Drame romantique</b> (XIXe) : mélange des genres, liberté (Hugo, <i>Hernani</i> ; Musset).</li><li><b>XXe</b> : théâtre de l'absurde (Ionesco, Beckett), théâtre engagé (Sartre, Camus), réécritures (Anouilh), théâtre de la parole (Sarraute).</li></ul>`],
        ["Outils d'analyse", `<ul><li><b>Double énonciation</b> : les personnages se parlent, mais l'auteur s'adresse au spectateur.</li><li><b>Didascalies</b> : indications scéniques.</li><li><b>Formes de parole</b> : réplique, tirade, monologue, stichomythie (répliques brèves), aparté.</li><li><b>Structure</b> : exposition, nœud, péripéties, dénouement.</li><li><b>Comique</b> : de mots, de geste, de situation, de caractère, de répétition.</li></ul>`],
        ["Œuvres au programme 2026-2027", `<ul><li><b>Corneille</b>, <i>Le Menteur</i> · parcours « mensonge et comédie » : Dorante invente des récits brillants ; le mensonge comme art et comme moteur comique.</li><li><b>Musset</b>, <i>On ne badine pas avec l'amour</i> · parcours « les jeux du cœur et de la parole » : Perdican et Camille, orgueil, dénouement tragique de Rosette.</li><li><b>Nathalie Sarraute</b>, <i>Pour un oui ou pour un non</i> · parcours « théâtre et dispute » : deux amis se brouillent pour une intonation (« C'est bien… ça »), sous-conversation.</li></ul>`],
      ],
      exo: [[`Qu'est-ce que la double énonciation ?`, `<p>Au théâtre, chaque réplique a deux destinataires : le personnage à qui elle s'adresse et le public, qui en sait parfois plus que les personnages (ironie dramatique).</p>`, 1], [`Pourquoi la pièce de Musset finit-elle mal alors qu'elle commence comme une comédie ?`, `<p>Le « badinage » de Perdican et Camille, par orgueil et par jeu, manipule Rosette qui en meurt : la pièce montre que l'on ne joue pas impunément avec les sentiments. Le mélange des registres est typique du drame romantique.</p>`, 2]],
      qcm: [
        ["La règle des trois unités concerne :", ["temps, lieu, action", "temps, lieu, personnage", "acte, scène, tirade", "rire, larmes, morale"], 0, "Règle du théâtre classique."],
        ["Une réplique que les autres personnages ne sont pas censés entendre est :", ["un aparté", "une tirade", "une stichomythie", "une didascalie"], 0, "Le personnage s'adresse au public."],
        ["Qui a écrit Pour un oui ou pour un non ?", ["Nathalie Sarraute", "Marguerite Duras", "Yasmina Reza", "Ionesco"], 0, "Pièce de 1982."],
      ],
    },
    {
      id: "grammaire", t: "Grammaire pour l'oral", d: "Les notions évaluées à la question de grammaire de l'oral.",
      cours: [
        ["Les points du programme de Première", `<ul><li><b>Les relations au sein de la phrase complexe</b> : juxtaposition, coordination, subordination.</li><li><b>Les subordonnées</b> : relatives (adjectives), conjonctives complétives, conjonctives circonstancielles (temps, cause, conséquence, but, concession, condition, comparaison), interrogatives indirectes, infinitives.</li><li><b>L'expression de la négation</b> : totale (ne… pas), partielle (ne… jamais, rien, personne, plus, guère), exceptive (ne… que), lexicale (in-, im-, sans).</li><li><b>L'interrogation</b> : totale / partielle, directe / indirecte, marques (intonation, inversion, « est-ce que »).</li><li>Rappels de Seconde : accord du verbe et du participe passé, valeurs des temps.</li></ul>`],
        ["Méthode de la question de grammaire", `${MET("En 2 minutes environ", `<ol><li>Reformule la question et cite le passage.</li><li>Identifie précisément (nature et fonction).</li><li>Justifie avec un critère (manipulation : remplacement, suppression, déplacement).</li><li>Termine par un effet de sens rapide si possible.</li></ol>`)}<p>Exemple : « que je vous ai dit » dans « Le secret que je vous ai dit » est une proposition subordonnée <b>relative</b>, introduite par le pronom relatif « que », COD de « ai dit », antécédent « secret ». Elle complète le nom (fonction : complément de l'antécédent).</p>`],
      ],
      ex: [[`Analyser : « Je ne sais si je dois rire ou pleurer. »`, `<p>« si je dois rire ou pleurer » : subordonnée <b>interrogative indirecte</b> (interrogation totale), introduite par « si », COD de « sais ». Négation partielle archaïsante : « ne » seul (sans « pas ») après « savoir ».</p>`]],
      exo: [[`Nature de « parce qu'il pleut » dans « Il reste chez lui parce qu'il pleut » ?`, `<p>Subordonnée conjonctive circonstancielle de <b>cause</b>, complément circonstanciel de cause du verbe « reste ».</p>`, 1], [`Identifier la négation : « Il n'aime que la poésie ».`, `<p>Tournure <b>exceptive</b> ou restrictive « ne… que » : elle n'est pas une vraie négation, elle signifie « seulement ».</p>`, 2]],
      qcm: [
        ["« Je sais qu'il viendra » : la subordonnée est :", ["complétive", "relative", "circonstancielle", "infinitive"], 0, "Introduite par « que », COD de « sais », sans antécédent."],
        ["« Il ne dit jamais rien » est une négation :", ["partielle", "totale", "exceptive", "lexicale"], 0, "Elle porte sur le temps et sur l'objet."],
        ["« Viendras-tu ? » est une interrogation :", ["totale directe", "partielle directe", "totale indirecte", "partielle indirecte"], 0, "Réponse par oui ou non, inversion du sujet."],
      ],
    },
  ],
});
