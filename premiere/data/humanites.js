// Histoire-géographie, EMC, langues vivantes, EPS (tronc commun) ; SES, HGGSP, HLP (spécialités).
P1.add({
  id: "histoire", name: "Histoire", short: "Histoire", group: "commun", color: ["#bf5af2", "#5e5ce6"], glyph: "⌛", horaire: "1 h 30 / semaine",
  desc: "« Nations, empires, nationalités (de 1789 aux lendemains de la Première Guerre mondiale) ». En voie technologique, le programme est organisé en questions obligatoires et sujets d'étude sur la même période.",
  chapters: [
    { id: "revolution", t: "L'Europe face à la Révolution française et à l'Empire", d: "1789-1815 : fin de l'Ancien Régime, monarchie constitutionnelle, République, Napoléon.",
      cours: [["Repères", `<ul><li><b>1789</b> : États généraux (5 mai), serment du Jeu de paume (20 juin), prise de la Bastille (14 juillet), abolition des privilèges (4 août), Déclaration des droits de l'homme et du citoyen (26 août).</li><li><b>1791</b> : monarchie constitutionnelle ; fuite à Varennes. <b>1792</b> : guerre, chute de la monarchie (10 août), Première République (22 septembre). <b>1793</b> : exécution de Louis XVI, Terreur.</li><li><b>1799</b> : coup d'État de Bonaparte. <b>1804</b> : Code civil, sacre de Napoléon Ier. <b>1815</b> : Waterloo, congrès de Vienne.</li></ul><p>La Révolution diffuse en Europe des idées (souveraineté nationale, égalité civile) mais l'occupation française suscite aussi des résistances nationales (Espagne 1808).</p>`]],
      qcm: [["La Déclaration des droits de l'homme et du citoyen date de :", ["1789", "1792", "1804", "1848"], 0, "26 août 1789."], ["Le Code civil est promulgué en :", ["1804", "1789", "1815", "1799"], 0, "Code Napoléon."]] },
    { id: "xixe-france", t: "La France dans l'Europe des nationalités (1815-1870)", d: "Restauration, révolutions de 1830 et 1848, Second Empire, unités italienne et allemande.",
      cours: [["Repères", `<ul><li>1815-1830 Restauration ; 1830 Trois Glorieuses, monarchie de Juillet.</li><li><b>1848</b> : printemps des peuples, IIe République, suffrage universel masculin, abolition de l'esclavage (Schœlcher).</li><li>1852-1870 : Second Empire, industrialisation, haussmannisation.</li><li>Unités italienne (Cavour, Garibaldi, 1861) et allemande (Bismarck, 1871).</li></ul>`]],
      qcm: [["L'esclavage est aboli dans les colonies françaises en :", ["1848", "1794 définitivement", "1815", "1870"], 0, "Décret du 27 avril 1848."]] },
    { id: "iiie-republique", t: "La IIIe République et la société française", d: "Enracinement républicain, industrialisation, colonisation.",
      cours: [["Repères", `<ul><li>1870 proclamation de la République ; 1871 Commune de Paris.</li><li>Lois Ferry (1881-1882) : école gratuite, laïque, obligatoire. Liberté de la presse (1881), syndicats (1884), associations (1901).</li><li>Affaire Dreyfus (1894-1906), <b>loi de séparation des Églises et de l'État (1905)</b>.</li><li>Expansion coloniale : Afrique, Indochine ; « mission civilisatrice » et domination.</li></ul>`]],
      qcm: [["La loi de séparation des Églises et de l'État date de :", ["1905", "1881", "1789", "1958"], 0, "9 décembre 1905."]] },
    { id: "grande-guerre", t: "La Première Guerre mondiale", d: "Guerre totale, fin des empires, traités de paix.",
      cours: [["Repères", `<ul><li>1914 : attentat de Sarajevo, système d'alliances, guerre de mouvement puis de tranchées.</li><li>1916 : Verdun et la Somme. <b>Guerre totale</b> : mobilisation économique, civile, propagande. Génocide des Arméniens (1915).</li><li>1917 : entrée en guerre des États-Unis, révolutions russes. 11 novembre 1918 : armistice.</li><li>1919 : traité de Versailles ; disparition des empires (austro-hongrois, ottoman, russe, allemand) ; principe des nationalités ; SDN.</li></ul>`]],
      qcm: [["L'armistice est signé le :", ["11 novembre 1918", "28 juin 1919", "1er août 1914", "8 mai 1945"], 0, "Fin des combats."]] },
  ],
});

P1.add({
  id: "geographie", name: "Géographie", short: "Géographie", group: "commun", color: ["#34c759", "#32ade6"], glyph: "◍", horaire: "1 h 30 / semaine",
  desc: "« Les dynamiques d'un monde en recomposition » : métropolisation, espaces productifs, espaces ruraux, et la Chine comme étude de cas conclusive.",
  chapters: [
    { id: "metropolisation", t: "La métropolisation", d: "Un processus mondial différencié.",
      cours: [["L'essentiel", `<p>La métropolisation concentre population, activités de commandement et richesses dans les grandes villes (Londres, New York, Tokyo, Paris). Elle s'accompagne d'étalement urbain, de gentrification, de fragmentation socio-spatiale. En France : Paris domine, les métropoles régionales (Lyon, Toulouse, Bordeaux…) s'affirment.</p>`]],
      qcm: [["La gentrification désigne :", ["l'embourgeoisement d'un quartier populaire", "l'étalement urbain", "le déclin d'une ville", "la construction de gratte-ciel"], 0, "Arrivée de catégories aisées."]] },
    { id: "productifs", t: "Une diversification des espaces et des acteurs de la production", d: "Chaînes de valeur, FTN, mers et océans, espaces productifs français.",
      cours: [["L'essentiel", `<p>La production se mondialise : chaînes de valeur fragmentées, firmes transnationales, flux maritimes (90 % du commerce en volume), zones industrialo-portuaires. En France : métropoles, technopôles, espaces agricoles, tourisme, économie maritime (deuxième ZEE du monde).</p>`]],
      qcm: [["La France possède :", ["la deuxième ZEE du monde", "la première", "la dixième", "aucune ZEE"], 0, "Grâce aux outre-mer."]] },
    { id: "rural", t: "Les espaces ruraux : multifonctionnalité ou fragmentation ?", d: "Agriculture, résidences, conflits d'usage.",
      cours: [["L'essentiel", `<p>Les espaces ruraux combinent fonctions agricoles, résidentielles, récréatives et environnementales. Certains sont attractifs (périurbain, littoraux), d'autres en déprise. Conflits d'usage (néo-ruraux, agriculteurs, éoliennes). En France : PAC, AOP, circuits courts.</p>`]] },
    { id: "chine", t: "La Chine : des recompositions spatiales multiples", d: "Étude de cas conclusive.",
      cours: [["L'essentiel", `<p>Urbanisation spectaculaire (plus de 60 % d'urbains), littoral moteur (Shanghai, Shenzhen), « nouvelles routes de la soie », contrastes est / ouest, ville / campagne, grandes métropoles et fortes inégalités, enjeux environnementaux.</p>`]] },
  ],
});

P1.add({
  id: "emc", name: "Enseignement moral et civique", short: "EMC", group: "commun", color: ["#0a84ff", "#ff375f"], glyph: "⚖", horaire: "18 h / an",
  desc: "Thème de Première : « Les fondements et les expériences de la démocratie » et la société, les sociétés et le lien social.",
  chapters: [
    { id: "lien-social", t: "Fondements et fragilités du lien social", d: "Solidarités, engagement, recomposition du lien social.",
      cours: [["L'essentiel", `<p>Le lien social repose sur la solidarité (mécanique et organique selon Durkheim), les institutions (famille, école, travail), la protection sociale (Sécurité sociale, 1945). Il est fragilisé par l'exclusion, les discriminations, l'isolement. L'engagement (associations, service civique, réserves) le renforce. Principes républicains : liberté, égalité, fraternité, laïcité.</p>`]],
      qcm: [["La Sécurité sociale est créée en :", ["1945", "1905", "1968", "1981"], 0, "Ordonnances de 1945."]] },
  ],
});

P1.add({
  id: "lv", name: "Langues vivantes A et B", short: "Langues vivantes", group: "commun", color: ["#ff9f0a", "#ffd60a"], glyph: "文", horaire: "4 h 30 / semaine (LVA + LVB)",
  desc: "Programme commun à toutes les langues, organisé en huit axes culturels sur deux ans. Niveau visé en fin de Terminale : B2 en LVA, B1 en LVB.",
  chapters: [
    { id: "axes", t: "Les huit axes culturels", d: "« Gestes fondateurs et mondes en mouvement ».",
      cours: [["Axes", `<ol><li>Identités et échanges</li><li>Espace privé et espace public</li><li>Art et pouvoir</li><li>Citoyenneté et mondes virtuels</li><li>Fictions et réalités</li><li>Innovations scientifiques et responsabilité</li><li>Diversité et inclusion</li><li>Territoire et mémoire</li></ol><p>Les compétences travaillées : compréhension de l'écrit et de l'oral, expression écrite et orale, interaction, médiation.</p>`], ["Méthode de l'expression orale", `${MET("Présenter un document", `<ol><li>Nature, source, date, thème.</li><li>Idées principales.</li><li>Lien avec l'axe et problématique.</li><li>Réaction personnelle argumentée.</li></ol>`)}`]],
      qcm: [["Le niveau attendu en LVA en fin de Terminale est :", ["B2", "A2", "C2", "B1"], 0, "Cadre européen de référence."]] },
  ],
});

P1.add({
  id: "eps", name: "Éducation physique et sportive", short: "EPS", group: "commun", color: ["#ff453a", "#ff9f0a"], glyph: "◎", horaire: "2 h / semaine",
  desc: "Cinq champs d'apprentissage et un contrôle continu en Terminale. En Première, on consolide les compétences sur des activités variées.",
  chapters: [
    { id: "champs", t: "Les champs d'apprentissage", d: "Ce que l'on évalue en EPS.",
      cours: [["Les 5 champs", `<ol><li>Réaliser une performance motrice maximale mesurable (athlétisme, natation de vitesse).</li><li>Adapter ses déplacements à des environnements variés (escalade, course d'orientation).</li><li>Réaliser une prestation corporelle destinée à être vue et appréciée (danse, gymnastique, acrosport).</li><li>Conduire et maîtriser un affrontement collectif ou interindividuel (sports collectifs, badminton, judo).</li><li>Réaliser et orienter son activité physique pour le développement de soi (musculation, step, course en durée).</li></ol>`]],
      qcm: [["L'escalade appartient au champ :", ["2", "1", "3", "4"], 0, "Adapter ses déplacements à des environnements variés."]] },
  ],
});

P1.add({
  id: "ses", name: "Sciences économiques et sociales", short: "SES", group: "spe", color: ["#ff9f0a", "#ff6b00"], glyph: "€", horaire: "4 h / semaine",
  desc: "Science économique, sociologie et science politique, regards croisés. Raisonner sur des données (taux de variation, coefficients multiplicateurs, indices, élasticités) et argumenter.",
  chapters: [
    { id: "marche", t: "Comment un marché concurrentiel fonctionne-t-il ?", d: "Offre, demande, prix d'équilibre, surplus.",
      cours: [["Offre et demande", `<p>La <b>demande</b> diminue quand le prix augmente, l'<b>offre</b> augmente avec le prix. Le prix d'équilibre égalise les quantités offertes et demandées. Un choc (hausse des revenus, coût des matières premières) déplace les courbes.</p>${DEF("Élasticité-prix de la demande", `<p>${F("e = (variation en % de la quantité) / (variation en % du prix)")}. Si |e| &gt; 1, demande élastique.</p>`)}<p>Le marché concurrentiel suppose atomicité, homogénéité des produits, transparence, libre entrée. Les gains à l'échange se mesurent par les surplus du consommateur et du producteur.</p>`]],
      exo: [[`Le prix augmente de 10 % et la quantité demandée baisse de 20 %. Élasticité ?`, `<p>${F("e = −20 / 10 = −2")} : demande élastique, les consommateurs réagissent fortement au prix.</p>`, 1]],
      qcm: [["Si le prix du pétrole augmente, la courbe d'offre de carburant :", ["se déplace vers la gauche", "se déplace vers la droite", "ne bouge pas", "devient verticale"], 0, "Hausse des coûts de production."], ["Un taux de variation de +25 % correspond à un coefficient multiplicateur de :", ["1,25", "0,25", "25", "0,75"], 0, "1 + 25/100."]] },
    { id: "defaillances", t: "Quelles sont les principales défaillances du marché ?", d: "Pouvoir de marché, externalités, biens communs, asymétries d'information.",
      cours: [["L'essentiel", `<ul><li><b>Pouvoir de marché</b> : monopole, oligopole, ententes ; rôle de l'Autorité de la concurrence.</li><li><b>Externalités</b> : positives (éducation) ou négatives (pollution). Réponses : taxe pigouvienne, normes, marchés de quotas.</li><li><b>Biens collectifs</b> (non rivaux, non excluables) et passager clandestin ; <b>biens communs</b> et tragédie des communs.</li><li><b>Asymétries d'information</b> : sélection adverse (marché des voitures d'occasion d'Akerlof), aléa moral.</li></ul>`]],
      qcm: [["Un phare est un exemple de :", ["bien collectif", "bien privé", "bien commun", "bien de club"], 0, "Non rival et non excluable."]] },
    { id: "monnaie", t: "Comment les agents économiques se financent-ils ?", d: "Financement interne, externe, monnaie, création monétaire.",
      cours: [["L'essentiel", `<p>Autofinancement, financement externe intermédié (crédit bancaire) ou direct (marchés financiers : actions, obligations). Taux d'intérêt = prix du crédit. La monnaie a trois fonctions : unité de compte, intermédiaire des échanges, réserve de valeur. Les <b>banques commerciales créent la monnaie</b> en accordant des crédits (« les crédits font les dépôts »), sous le contrôle de la banque centrale (BCE).</p>`]],
      qcm: [["Quand une banque accorde un crédit :", ["elle crée de la monnaie", "elle détruit de la monnaie", "elle imprime des billets", "elle prête l'épargne de ses clients uniquement"], 0, "Création monétaire scripturale."]] },
    { id: "socialisation", t: "Comment la socialisation contribue-t-elle à expliquer les différences de comportement ?", d: "Instances, socialisation primaire et secondaire, genre, milieu social.",
      cours: [["L'essentiel", `<p>La socialisation est le processus d'apprentissage des normes et valeurs. <b>Primaire</b> (enfance : famille, école, pairs, médias) et <b>secondaire</b> (adulte : travail, couple, associations). Elle est différenciée selon le milieu social et le genre, ce qui explique en partie la diversité des goûts et des pratiques (Bourdieu, habitus).</p>`]],
      qcm: [["La socialisation secondaire concerne surtout :", ["l'âge adulte", "la petite enfance", "uniquement l'école", "les animaux"], 0, "Elle prolonge ou transforme la socialisation primaire."]] },
    { id: "liens", t: "Liens sociaux, déviance et opinion publique", d: "Sociologie et science politique.",
      cours: [["L'essentiel", `<ul><li>Liens sociaux : familiaux, électifs, de participation, de citoyenneté (Paugam) ; individualisation, numérique.</li><li>Déviance : transgression d'une norme ; délinquance = déviance à la loi. Approche interactionniste, étiquetage (Becker, <i>Outsiders</i>).</li><li>Opinion publique : sondages (échantillon représentatif, marge d'erreur), débats sur leur fiabilité.</li><li>Vote : participation, abstention, déterminants sociaux, vote sur enjeux, volatilité.</li></ul>`]],
      qcm: [["Howard Becker est associé à la théorie de :", ["l'étiquetage", "la main invisible", "la lutte des classes", "la destruction créatrice"], 0, "La déviance comme construction sociale."]] },
  ],
});

P1.add({
  id: "hggsp", name: "Histoire-géographie, géopolitique et sciences politiques", short: "HGGSP", group: "spe", color: ["#5e5ce6", "#bf5af2"], glyph: "🌐", horaire: "4 h / semaine",
  desc: "Cinq thèmes en Première : démocratie, puissances internationales, frontières, information, relations entre États et religions. Chaque thème : introduction, deux axes, un objet de travail conclusif.",
  chapters: [
    { id: "democratie", t: "Comprendre un régime politique : la démocratie", d: "Démocratie antique et moderne, avancées et reculs.",
      cours: [["L'essentiel", `<ul><li>Athènes (Ve siècle av. J.-C.) : démocratie directe, citoyenneté restreinte, tirage au sort.</li><li>Démocraties libérales modernes : représentation, séparation des pouvoirs (Montesquieu), libertés.</li><li>Avancées et reculs : transitions (Espagne, Portugal), crises, régimes illibéraux.</li><li>Objet conclusif : la construction européenne, entre démocratie et déficit démocratique.</li></ul>`]],
      qcm: [["À Athènes, étaient exclus de la citoyenneté :", ["femmes, esclaves et métèques", "les paysans", "les marins", "les soldats"], 0, "Citoyenneté restreinte."]] },
    { id: "puissances", t: "Analyser les dynamiques des puissances internationales", d: "Hard power, soft power, Chine, Russie, États-Unis, Inde.",
      cours: [["L'essentiel", `<p>La puissance combine <b>hard power</b> (militaire, économique) et <b>soft power</b> (influence culturelle, Joseph Nye). Formes d'affirmation : la Russie (puissance militaire et énergétique), la Chine (puissance économique, nouvelles routes de la soie), l'Inde, les États-Unis. Objet conclusif : la Chine, à la conquête de la puissance.</p>`]],
      qcm: [["Le concept de soft power est de :", ["Joseph Nye", "Clausewitz", "Raymond Aron", "Huntington"], 0, "Années 1990."]] },
    { id: "frontieres", t: "Étudier les divisions politiques du monde : les frontières", d: "Tracés, fonctions, frontières ouvertes et fermées.",
      cours: [["L'essentiel", `<p>Une frontière délimite une souveraineté ; elle peut être naturelle ou artificielle, ouverte (espace Schengen) ou fermée (murs : Mexique / États-Unis). Frontières maritimes (ZEE), frontières en conflit (Cachemire). Objet conclusif : les frontières internes et externes de l'Union européenne.</p>`]] },
    { id: "information", t: "S'informer : un regard critique sur les sources et modes de communication", d: "Médias, révolutions de l'information, réseaux sociaux.",
      cours: [["L'essentiel", `<p>Révolutions de l'imprimerie, de la presse, de la radio-télévision, d'Internet. Liberté de la presse (1881), propagande, fake news, bulles de filtres, vérification des faits. Objet conclusif : l'information à l'heure d'Internet.</p>`]] },
    { id: "religions", t: "Analyser les relations entre États et religions", d: "Pouvoirs politiques et religieux, laïcité, États-Unis.",
      cours: [["L'essentiel", `<p>États théocratiques, religion d'État, séparation (laïcité française de 1905), États-Unis (« One Nation under God », liberté religieuse). Objet conclusif : religion et politique aux États-Unis.</p>`]] },
  ],
});

P1.add({
  id: "hlp", name: "Humanités, littérature et philosophie", short: "HLP", group: "spe", color: ["#a2845e", "#ff9f0a"], glyph: "✒", horaire: "4 h / semaine",
  desc: "Deux semestres : « Les pouvoirs de la parole » (de l'Antiquité à l'âge classique) et « Les représentations du monde » (Renaissance, âge classique, Lumières). Approche croisée littérature et philosophie.",
  chapters: [
    { id: "parole", t: "Les pouvoirs de la parole", d: "L'art de la parole, l'autorité de la parole, les séductions de la parole.",
      cours: [["L'essentiel", `<ul><li><b>Art de la parole</b> : rhétorique antique (Aristote : ethos, pathos, logos ; Cicéron, Quintilien).</li><li><b>Autorité de la parole</b> : Platon contre les sophistes (<i>Gorgias</i>), parole politique et religieuse, éloquence de la chaire (Bossuet).</li><li><b>Séductions de la parole</b> : la parole amoureuse, la flatterie (La Fontaine, « Le Corbeau et le Renard »), la manipulation.</li></ul>`]],
      qcm: [["Pour Aristote, l'ethos désigne :", ["l'image que l'orateur donne de lui", "l'émotion du public", "la logique de l'argument", "le style"], 0, "Les trois preuves : ethos, pathos, logos."]] },
    { id: "monde", t: "Les représentations du monde", d: "Découverte du monde et pluralité des cultures, décrire et figurer, l'homme et l'animal.",
      cours: [["L'essentiel", `<ul><li>Découverte du Nouveau Monde : Montaigne, « Des cannibales » (« chacun appelle barbarie ce qui n'est pas de son usage »), Las Casas, Léry.</li><li>Décrire, figurer, imaginer : la science nouvelle (Galilée, Descartes), l'utopie (More).</li><li>L'homme et l'animal : animal-machine de Descartes, critique de La Fontaine et Montaigne, Rousseau.</li></ul>`]],
      qcm: [["« Des cannibales » est un chapitre des Essais de :", ["Montaigne", "Descartes", "Pascal", "Voltaire"], 0, "Livre I, chapitre 31."]] },
  ],
});
