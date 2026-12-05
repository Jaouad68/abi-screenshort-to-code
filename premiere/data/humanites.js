// Histoire-géographie, EMC, langues vivantes, EPS (tronc commun).
P1.add({
  id: "histoire", name: "Histoire", short: "Histoire", group: "commun", color: ["#bf5af2", "#5e5ce6"], glyph: "⌛", horaire: "1 h 30 / semaine",
  desc: "« Nations, empires, nationalités (de 1789 aux lendemains de la Première Guerre mondiale) ».",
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



