// Voie technologique : les spécialités de Première de chaque série.
(() => {
  const T = (serie, id, name, short, glyph, color, horaire, desc, chapters) =>
    P1.add({ id, name, short, group: "techno", serie, color, glyph, horaire, desc, chapters });
  const ch = (id, t, d, html, qcm = [], exo = []) => ({ id, t, d, cours: [["L'essentiel", html]], qcm, exo });

  /* ---------------- STMG ---------------- */
  const stmg = "STMG · Sciences et technologies du management et de la gestion";
  T(stmg, "stmg-sgn", "Sciences de gestion et numérique", "Gestion & numérique", "◩", ["#0a84ff", "#64d2ff"], "7 h / semaine",
    "Comprendre les organisations à travers trois thèmes : de l'individu à l'acteur, numérique et intelligence collective, création de valeur et performance.", [
      ch("acteur", "De l'individu à l'acteur", "Motivation, relations au travail, communication.", `<ul><li>L'individu dans l'organisation : compétences, motivation (Maslow, Herzberg), rémunération.</li><li>Communication interne et externe, canaux, feedback, conflits.</li><li>Gestion des ressources humaines : recrutement, formation, entretien annuel.</li></ul>`,
        [["La pyramide des besoins est de :", ["Maslow", "Taylor", "Fayol", "Mintzberg"], 0, "Cinq niveaux de besoins."]]),
      ch("numerique", "Numérique et intelligence collective", "Système d'information, données, travail collaboratif.", `<ul><li>Système d'information : collecte, stockage, traitement, diffusion. Bases de données relationnelles (tables, clés primaire et étrangère, requêtes SQL simples).</li><li>Outils collaboratifs, cloud, sécurité et RGPD.</li></ul>`,
        [["Une clé primaire :", ["identifie de façon unique chaque ligne", "relie deux tables", "trie la table", "est toujours un nom"], 0, "Unicité."]],
        [["Écrire une requête SQL qui liste les clients de Lyon.", "<pre><code>SELECT nom, prenom FROM client WHERE ville = 'Lyon';</code></pre>", 1]]),
      ch("valeur", "Création de valeur et performance", "Coûts, marge, seuil de rentabilité.", `<ul><li>Chiffre d'affaires, coûts fixes et variables, marge sur coût variable.</li><li>Seuil de rentabilité ${F("SR = coûts fixes / taux de marge sur coût variable")}.</li><li>Performance financière, sociale, environnementale (RSE).</li></ul>`,
        [["Le seuil de rentabilité est le chiffre d'affaires pour lequel :", ["le résultat est nul", "les ventes sont maximales", "les coûts fixes sont nuls", "la marge est maximale"], 0, "Ni bénéfice ni perte."]],
        [["CA = 200 000 €, coûts variables = 120 000 €, coûts fixes = 50 000 €. Seuil de rentabilité ?", `<p>Taux de MCV = 80 000 / 200 000 = 0,4. SR = 50 000 / 0,4 = 125 000 €.</p>`, 2]]),
    ]);
  T(stmg, "stmg-management", "Management", "Management", "◈", ["#5e5ce6", "#0a84ff"], "4 h / semaine",
    "Découvrir les organisations (entreprises, associations, organisations publiques), leurs finalités, leur environnement et leurs choix stratégiques.", [
      ch("organisations", "À la rencontre du management des organisations", "Typologie, finalités, ressources.", `<p>Entreprises (finalité lucrative), organisations publiques (intérêt général), associations (non lucratif). Ressources : humaines, financières, matérielles, immatérielles. Parties prenantes et gouvernance.</p>`,
        [["Une association a une finalité :", ["non lucrative", "lucrative", "toujours publique", "commerciale"], 0, "Loi de 1901."]]),
      ch("strategie", "Le management stratégique", "Diagnostic, décisions, structures.", `<p>Diagnostic interne / externe (SWOT : forces, faiblesses, opportunités, menaces ; PESTEL). Décisions stratégiques, tactiques, opérationnelles. Structures : simple, fonctionnelle, divisionnelle, matricielle.</p>`,
        [["Le diagnostic SWOT croise :", ["environnement interne et externe", "coûts et prix", "salariés et clients", "court et long terme"], 0, "Forces/faiblesses internes, opportunités/menaces externes."]]),
    ]);
  T(stmg, "stmg-droit-eco", "Droit et économie", "Droit-économie", "§", ["#ff9f0a", "#a2845e"], "4 h / semaine",
    "Le droit (sources, personnes, contrats, responsabilité) et l'économie (création de richesse, marché, rôle de l'État).", [
      ch("droit", "Droit : notions fondamentales", "Sources, personnes juridiques, contrat.", `<ul><li>Hiérarchie des normes : Constitution, traités, lois, règlements, jurisprudence.</li><li>Personnes physiques et morales, capacité juridique, droits patrimoniaux et extrapatrimoniaux.</li><li>Contrat : consentement, capacité, contenu licite et certain ; force obligatoire ; responsabilité contractuelle.</li></ul>`,
        [["Au sommet de la hiérarchie des normes en France :", ["la Constitution", "la loi", "le décret", "la jurisprudence"], 0, "Bloc de constitutionnalité."]]),
      ch("economie", "Économie : création de richesse et marché", "PIB, agents, prix.", `<p>Agents économiques et circuit économique, PIB et croissance, valeur ajoutée, marché et formation du prix, rôle de l'État (régulation, redistribution).</p>`,
        [["La valeur ajoutée est :", ["production − consommations intermédiaires", "chiffre d'affaires − salaires", "bénéfice + impôts", "exportations − importations"], 0, "Richesse réellement créée."]]),
    ]);

  /* ---------------- STI2D ---------------- */
  const sti = "STI2D · Sciences et technologies de l'industrie et du développement durable";
  T(sti, "sti-it", "Innovation technologique", "Innovation techno", "✷", ["#0a84ff", "#30d158"], "3 h / semaine",
    "Démarche de conception et d'innovation : besoin, créativité, prototypage, écoconception.", [
      ch("innovation", "Démarche d'innovation", "Du besoin au prototype.", `<p>Analyse du besoin (bête à cornes), cahier des charges fonctionnel, recherche de solutions (brainstorming, TRIZ), maquettage, prototypage rapide (impression 3D, découpe laser), écoconception (analyse du cycle de vie).</p>`,
        [["L'analyse du cycle de vie évalue :", ["les impacts environnementaux d'un produit", "son prix de vente", "sa durée de garantie", "le nombre de pièces"], 0, "De l'extraction à la fin de vie."]]),
    ]);
  T(sti, "sti-i2d", "Ingénierie et développement durable", "I2D", "⚙", ["#30d158", "#0a84ff"], "9 h / semaine",
    "Approche matière, énergie, information des systèmes : analyse, modélisation, expérimentation, enjeux du développement durable.", [
      ch("mei", "Matière, énergie, information", "Chaînes de puissance et d'information.", `<ul><li>Matériaux : familles, propriétés mécaniques, recyclage.</li><li>Énergie : sources, conversion, stockage, rendement ${F("η = P<sub>utile</sub> / P<sub>absorbée</sub>")}.</li><li>Information : capteurs, codage, réseaux, programmation.</li></ul>`,
        [["Un rendement de 0,85 signifie :", ["85 % de l'énergie reçue est utile", "15 % est utile", "le système produit de l'énergie", "aucune perte"], 0, "Le reste est dissipé."]]),
    ]);
  T(sti, "sti-pcm", "Physique-chimie et mathématiques (STI2D)", "PC-maths STI2D", "∿", ["#ff9f0a", "#5e5ce6"], "6 h / semaine",
    "Mathématiques (nombres complexes, fonctions, trigonométrie, vecteurs) et physique-chimie (énergie, matériaux, ondes) appliquées à l'industrie.", [
      ch("complexes", "Nombres complexes et trigonométrie", "Calculs, forme algébrique, applications.", `<p>${F("i² = −1")}, forme algébrique ${F("z = a + ib")}, module ${F("|z| = √(a² + b²)")}, conjugué. Fonctions cos et sin, signaux sinusoïdaux ${F("u(t) = U<sub>max</sub> sin(ωt + φ)")}.</p>`,
        [["(1 + i)² vaut :", ["2i", "2", "0", "1 + 2i"], 0, "1 + 2i + i² = 2i."]]),
      ch("energie-sti", "Énergie et matériaux", "Puissance, transferts thermiques.", `<p>Énergie électrique, mécanique, thermique ; transferts thermiques (conduction, convection, rayonnement) ; isolation, résistance thermique.</p>`,
        [["Un isolant thermique a une résistance thermique :", ["élevée", "faible", "nulle", "négative"], 0, "Il freine le transfert."]]),
    ]);

  /* ---------------- STL ---------------- */
  const stl = "STL · Sciences et technologies de laboratoire";
  T(stl, "stl-pcm", "Physique-chimie et mathématiques (STL)", "PC-maths STL", "⚗", ["#ff9f0a", "#30d158"], "5 h / semaine",
    "Bases de physique-chimie et outils mathématiques au service des activités de laboratoire.", [
      ch("labo", "Mesure et incertitudes", "Grandeurs, solutions, précision.", `<p>Unités SI, chiffres significatifs, incertitude-type, résultat d'une mesure ${F("x = x<sub>mes</sub> ± u(x)")}. Préparation de solutions, dosages.</p>`,
        [["Le résultat 12,30 g a :", ["4 chiffres significatifs", "2 chiffres significatifs", "3 chiffres significatifs", "5 chiffres significatifs"], 0, "Le zéro final compte."]]),
    ]);
  T(stl, "stl-biochimie", "Biochimie-biologie", "Biochimie-biologie", "⌬", ["#30d158", "#64d2ff"], "4 h / semaine",
    "Molécules du vivant, métabolisme, organisation cellulaire, au service de la santé et des bio-industries.", [
      ch("molecules", "Molécules du vivant", "Glucides, lipides, protéines, acides nucléiques.", `<p>Glucides (glucose, amidon), lipides (triglycérides), protéines (acides aminés, liaison peptidique), acides nucléiques. Enzymes : site actif, spécificité, influence de la température et du pH.</p>`,
        [["Une enzyme est :", ["une protéine catalyseur", "un glucide", "un lipide", "une vitamine"], 0, "Elle accélère une réaction."]]),
    ]);
  T(stl, "stl-biotech", "Biotechnologies ou Sciences physiques et chimiques en laboratoire", "Biotech / SPCL", "⚲", ["#64d2ff", "#5e5ce6"], "9 h / semaine",
    "Selon l'option : biotechnologies (microbiologie, culture, sécurité biologique) ou SPCL (chimie et physique expérimentales, image, instrumentation).", [
      ch("micro", "Microbiologie et sécurité", "Cultures, asepsie, risques.", `<p>Travail en asepsie (bec Bunsen, PSM), milieux de culture, dénombrement des micro-organismes (UFC/mL), coloration de Gram, prévention des risques biologiques et chimiques (pictogrammes).</p>`,
        [["Une coloration de Gram permet de :", ["classer les bactéries selon leur paroi", "compter les virus", "mesurer le pH", "doser le glucose"], 0, "Gram + violet, Gram − rose."]]),
    ]);

  /* ---------------- ST2S ---------------- */
  const st2s = "ST2S · Sciences et technologies de la santé et du social";
  T(st2s, "st2s-pc", "Physique-chimie pour la santé", "PC santé", "✚", ["#ff375f", "#ff9f0a"], "3 h / semaine",
    "Prévenir et sécuriser, analyser et diagnostiquer, investiguer et traiter : la physique-chimie appliquée à la santé.", [
      ch("sante", "Physique-chimie et santé", "Solutions, pH, imagerie.", `<p>Concentrations et dilutions (sérums), pH et acides/bases, ondes et imagerie médicale (échographie, radiographie), sécurité électrique et rayonnements.</p>`,
        [["Une solution de pH 3 est :", ["acide", "basique", "neutre", "salée"], 0, "pH < 7."]]),
    ]);
  T(st2s, "st2s-bph", "Biologie et physiopathologie humaines", "BPH", "♡", ["#ff375f", "#bf5af2"], "5 h / semaine",
    "Organisation du corps humain et principales pathologies : appareils, fonctions, dysfonctionnements.", [
      ch("organisation", "Organisation du corps humain", "Cellules, tissus, organes, appareils.", `<p>Niveaux d'organisation, appareil locomoteur, cardiovasculaire (circulations pulmonaire et systémique, pression artérielle), respiratoire, digestif. Pathologies : hypertension, athérosclérose, asthme.</p>`,
        [["La circulation pulmonaire va :", ["du ventricule droit aux poumons", "du ventricule gauche au corps", "des poumons au cerveau", "du foie au cœur"], 0, "Petite circulation."]]),
    ]);
  T(st2s, "st2s-stss", "Sciences et techniques sanitaires et sociales", "STSS", "☍", ["#bf5af2", "#0a84ff"], "7 h / semaine",
    "Santé, bien-être et cohésion sociale : déterminants de santé, protection sociale, politiques publiques, méthodologies d'enquête.", [
      ch("sante-social", "Santé et cohésion sociale", "Déterminants, indicateurs, protection sociale.", `<p>Définition de la santé (OMS, 1946 : « état de complet bien-être physique, mental et social »), déterminants de santé, indicateurs (espérance de vie, mortalité infantile), protection sociale (Sécurité sociale, CAF), démarche d'étude.</p>`,
        [["La définition de la santé de l'OMS date de :", ["1946", "1789", "1990", "2005"], 0, "Préambule de la Constitution de l'OMS."]]),
    ]);

  /* ---------------- STD2A ---------------- */
  const std = "STD2A · Sciences et technologies du design et des arts appliqués";
  T(std, "std-dma", "Design et métiers d'art", "Design & métiers d'art", "◐", ["#ff2d55", "#5e5ce6"], "14 h / semaine",
    "Analyse et pratique du design (graphique, objet, espace, mode) et des métiers d'art : démarche créative, culture du design.", [
      ch("design", "Culture et pratique du design", "Démarche de projet.", `<p>Domaines : design graphique, d'objet, d'espace, de mode, métiers d'art. Démarche : questionnement, recherches, esquisses, maquettes, communication. Repères : Bauhaus, Art nouveau, design scandinave, éco-design.</p>`,
        [["Le Bauhaus a été fondé par :", ["Walter Gropius", "Le Corbusier", "Philippe Starck", "Eileen Gray"], 0, "Weimar, 1919."]]),
    ]);
  T(std, "std-oln", "Outils et langages numériques", "Outils numériques", "▦", ["#0a84ff", "#ff2d55"], "2 h / semaine",
    "Image numérique, modélisation 3D, mise en page, prototypage.", [
      ch("image", "Image numérique", "Pixel, vectoriel, couleurs.", `<p>Image matricielle (pixels, résolution, définition) et vectorielle (formes mathématiques, redimensionnable sans perte). Modes colorimétriques RVB (écran) et CMJN (impression).</p>`,
        [["Pour l'impression, on utilise le mode :", ["CMJN", "RVB", "HTML", "TSL"], 0, "Cyan, magenta, jaune, noir."]]),
    ]);
  T(std, "std-pc", "Physique-chimie (STD2A)", "PC STD2A", "◑", ["#ff9f0a", "#ff2d55"], "2 h / semaine",
    "Matériaux, couleurs et lumière au service du design.", [
      ch("couleur", "Couleurs et matériaux", "Lumière, pigments, matériaux.", `<p>Synthèses additive et soustractive, pigments et colorants, matériaux (métaux, polymères, céramiques, textiles) et leurs propriétés.</p>`,
        [["Cyan + magenta + jaune (synthèse soustractive) donne :", ["noir", "blanc", "gris clair", "rouge"], 0, "Tout est absorbé."]]),
    ]);

  /* ---------------- STHR ---------------- */
  const sthr = "STHR · Sciences et technologies de l'hôtellerie et de la restauration";
  T(sthr, "sthr-sciali", "Enseignement scientifique alimentation-environnement", "Sciences aliment.", "❀", ["#30d158", "#ff9f0a"], "3 h / semaine",
    "Aliments, nutrition, hygiène et sécurité alimentaire, environnement.", [
      ch("hygiene", "Hygiène et sécurité alimentaire", "Microbiologie et nutrition.", `<p>Micro-organismes et altération des aliments, méthode HACCP, chaîne du froid, toxi-infections alimentaires. Nutriments (glucides, lipides, protides) et besoins.</p>`,
        [["La méthode HACCP vise à :", ["maîtriser les dangers alimentaires", "fixer les prix", "décorer les plats", "recruter du personnel"], 0, "Analyse des dangers et points critiques."]]),
    ]);
  T(sthr, "sthr-stc", "Sciences et technologies culinaires et des services", "STC & services", "♨", ["#ff9f0a", "#ff375f"], "10 h / semaine",
    "Production culinaire, service, hébergement, accueil : pratique professionnelle et analyse.", [
      ch("culinaire", "Production et service", "Techniques, organisation, clientèle.", `<p>Techniques culinaires de base, fiches techniques, organisation de la brigade, service en salle, accueil et relation client, hébergement.</p>`,
        [["La fiche technique précise :", ["ingrédients, quantités et étapes", "le salaire du chef", "la carte des vins seulement", "les horaires du restaurant"], 0, "Outil de standardisation."]]),
    ]);
  T(sthr, "sthr-egh", "Économie-gestion hôtelière", "Éco-gestion hôtelière", "◫", ["#a2845e", "#0a84ff"], "5 h / semaine",
    "Environnement économique et gestion des entreprises hôtelières et de restauration.", [
      ch("gestion", "Gestion hôtelière", "Indicateurs, coûts.", `<p>Taux d'occupation, prix moyen, RevPAR, coût matière, ratio, marketing et e-réputation.</p>`,
        [["Le taux d'occupation =", ["chambres occupées / chambres disponibles", "CA / clients", "prix / coût", "nuits / mois"], 0, "Indicateur clé de l'hôtellerie."]]),
    ]);

  /* ---------------- S2TMD ---------------- */
  const s2 = "S2TMD · Sciences et techniques du théâtre, de la musique et de la danse";
  T(s2, "s2-edesv", "Économie, droit et environnement du spectacle vivant", "Éco-droit spectacle", "♪", ["#bf5af2", "#ff2d55"], "3 h / semaine",
    "Organisation et financement du spectacle vivant, statuts des artistes, droit d'auteur.", [
      ch("spectacle", "Le spectacle vivant", "Acteurs, financement, droit.", `<p>Structures (théâtres nationaux, compagnies, festivals), financement public et privé, intermittence, droit d'auteur et droits voisins (SACEM, SACD).</p>`,
        [["La SACEM gère les droits :", ["des auteurs et compositeurs de musique", "des danseurs", "des comédiens", "des techniciens"], 0, "Société des auteurs, compositeurs et éditeurs de musique."]]),
    ]);
  T(s2, "s2-culture", "Culture et sciences chorégraphiques, musicales ou théâtrales", "Culture & sciences", "♫", ["#ff2d55", "#5e5ce6"], "5 h / semaine",
    "Histoire, analyse et esthétique de la discipline choisie.", [
      ch("culture-s2", "Culture de la discipline", "Repères et analyse.", `<p>Histoire des formes, analyse d'œuvres et de spectacles, vocabulaire spécifique, rencontre avec des artistes.</p>`)]);
  T(s2, "s2-pratique", "Pratique chorégraphique, musicale ou théâtrale", "Pratique artistique", "♬", ["#5e5ce6", "#ff2d55"], "5 h / semaine",
    "Pratique intensive de la discipline, en lien avec un conservatoire.", [
      ch("pratique-s2", "Pratique", "Interprétation et création.", `<p>Travail technique, interprétation, improvisation, création collective, présentation publique.</p>`)]);

  /* ---------------- STAV ---------------- */
  const stav = "STAV · Sciences et technologies de l'agronomie et du vivant";
  T(stav, "stav-gra", "Gestion des ressources et de l'alimentation", "Ressources & alimentation", "❧", ["#34c759", "#a2845e"], "5 h / semaine",
    "Biologie, agronomie, physique-chimie et mathématiques appliquées aux ressources et à l'alimentation (lycées agricoles).", [
      ch("ressources", "Ressources et alimentation", "Sols, eau, production.", `<p>Fonctionnement des sols, cycle de l'eau, production végétale et animale, transformation alimentaire, gestion durable des ressources.</p>`,
        [["L'humus est :", ["la matière organique décomposée du sol", "une roche", "un engrais chimique", "un insecte"], 0, "Il fertilise le sol."]]),
    ]);
  T(stav, "stav-territoires", "Territoires et sociétés", "Territoires", "⌖", ["#a2845e", "#30d158"], "2 h 30 / semaine",
    "Approche sociale, économique et culturelle des territoires ruraux.", [
      ch("territoires", "Territoires ruraux", "Acteurs et dynamiques.", `<p>Acteurs du territoire (collectivités, agriculteurs, associations), dynamiques démographiques, projets de développement local.</p>`)]);
  T(stav, "stav-techno", "Technologie (STAV)", "Technologie STAV", "⚘", ["#30d158", "#0a84ff"], "3 h / semaine",
    "Un domaine au choix : agronomie, aménagement, production, transformation, services en milieu rural.", [
      ch("techno-stav", "Domaine technologique", "Pratiques professionnelles.", `<p>Études de terrain et pratiques professionnelles selon l'option choisie par l'établissement.</p>`)]);
})();
