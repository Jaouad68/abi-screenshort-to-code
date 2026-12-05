// Physique-chimie : exercices corrigés et questions de quiz supplémentaires.
// Chaque corrigé suit la méthode de la rubrique « Bien rédiger » : données, formule littérale, calcul, conclusion.
(function () {
  const pc = P1.get("pc");
  if (!pc) return;
  const P = (...l) => l.map((x) => `<p>${x}</p>`).join("");
  const D = (x) => `<b>Données</b> : ${x}`;
  const L = (x) => `<b>Formule</b> : ${F(x)}`;
  const A = (x) => `<b>Calcul</b> : ${F(x)}`;
  const C = (x) => `<b>Conclusion</b> : ${x}`;

  const more = {
    /* ---------------- Quantité de matière et solutions ---------------- */
    "quantite-matiere": {
      exo: [
        [`Calculer la masse molaire du glucose C₆H₁₂O₆, puis la quantité de matière contenue dans 9,0 g de glucose. <br><i>M(C) = 12 g/mol, M(H) = 1,0 g/mol, M(O) = 16 g/mol.</i>`,
          P(A("M = 6 × 12 + 12 × 1,0 + 6 × 16 = 180 g/mol"), L("n = m / M"), A("n = 9,0 / 180 = 0,050 mol"), C("l'échantillon contient 5,0 × 10⁻² mol de glucose (2 chiffres significatifs, comme la masse).")), 1],
        [`Un gaz occupe un volume molaire V<sub>m</sub> = 24 L/mol à 20 °C. Quel volume occupent 0,88 g de dioxyde de carbone CO₂ (M = 44 g/mol) ?`,
          P(L("n = m / M  puis  V = n × V<sub>m</sub>"), A("n = 0,88 / 44 = 0,020 mol"), A("V = 0,020 × 24 = 0,48 L"), C("le gaz occupe 0,48 L, soit 480 mL.")), 1],
        [`On veut préparer 250,0 mL d'une solution de sulfate de cuivre à C = 0,10 mol/L à partir du solide CuSO₄,5H₂O (M = 249,7 g/mol). Quelle masse peser ? Décrire le protocole.`,
          P(L("n = C × V  puis  m = n × M"), A("n = 0,10 × 0,2500 = 0,025 mol"), A("m = 0,025 × 249,7 ≈ 6,2 g"),
            "<b>Protocole</b> : peser 6,2 g dans une coupelle, les introduire dans une fiole jaugée de 250,0 mL avec un entonnoir, rincer coupelle et entonnoir à l'eau distillée, remplir aux trois quarts, agiter pour dissoudre, compléter jusqu'au trait de jauge, boucher et homogénéiser.",
            C("il faut peser 6,2 g de solide (dissolution).")), 2],
        [`Quelle quantité de matière d'éthanol contient un volume V = 10,0 mL d'éthanol pur ? <br><i>Masse volumique ρ = 0,79 g/mL ; M(C₂H₆O) = 46 g/mol.</i>`,
          P(L("m = ρ × V  puis  n = m / M"), A("m = 0,79 × 10,0 = 7,9 g"), A("n = 7,9 / 46 ≈ 0,17 mol"), C("10,0 mL d'éthanol contiennent environ 0,17 mol.")), 2],
        [`Dosage par étalonnage. Pour des solutions de permanganate de potassium, on obtient une droite d'étalonnage A = 1,25 × C (C en mmol/L), mesurée à λ = 530 nm. Une solution inconnue a une absorbance A = 0,40. <br>1. Quelle loi est vérifiée ? <br>2. Déterminer C. <br>3. Pourquoi travaille-t-on à 530 nm ?`,
          P("1. L'absorbance est proportionnelle à la concentration : c'est la <b>loi de Beer-Lambert</b>, valable pour des solutions diluées.",
            "2. " + L("C = A / 1,25") + " ; " + A("C = 0,40 / 1,25 = 0,32 mmol/L"),
            "3. 530 nm correspond au maximum d'absorption de la solution (elle absorbe le vert et paraît magenta) : les mesures y sont les plus précises.",
            C("la solution inconnue a une concentration de 0,32 mmol/L.")), 2],
        [`Le sérum physiologique contient du chlorure de sodium à la concentration en masse C<sub>m</sub> = 9,0 g/L. <br>1. Calculer sa concentration en quantité de matière (M(NaCl) = 58,5 g/mol). <br>2. Quelle quantité de NaCl contient une dosette de 5,0 mL ? <br>3. On dilue une dosette dans de l'eau jusqu'à 50,0 mL : nouvelle concentration ?`,
          P("1. " + L("C = Cm / M") + " ; " + A("C = 9,0 / 58,5 ≈ 0,15 mol/L"),
            "2. " + L("n = C × V") + " ; " + A("n = 0,154 × 5,0 × 10⁻³ ≈ 7,7 × 10⁻⁴ mol"),
            "3. La quantité de soluté se conserve : " + F("C₁ = C₀ × V₀ / V₁ = 0,154 × 5,0 / 50,0 ≈ 1,5 × 10⁻² mol/L") + " (facteur de dilution 10).",
            C("dilution d'un facteur 10, la concentration est divisée par 10.")), 3],
      ],
      qcm: [
        ["Le volume molaire d'un gaz s'exprime en :", ["L/mol", "mol/L", "g/mol", "g/L"], 0, "C'est un volume par mole."],
        ["Selon la loi de Beer-Lambert, si la concentration double, l'absorbance :", ["double", "est divisée par 2", "ne change pas", "est multipliée par 4"], 0, "A = k × C : proportionnalité."],
        ["Pour un dosage par étalonnage, on règle le spectrophotomètre sur la longueur d'onde :", ["du maximum d'absorption", "du minimum d'absorption", "de la couleur de la solution", "de 800 nm"], 0, "La mesure est alors la plus sensible."],
      ],
    },

    /* ---------------- Transformations chimiques et avancement ---------------- */
    avancement: {
      exo: [
        [`Ajuster l'équation de la combustion du méthane : CH₄ + O₂ → CO₂ + H₂O.`,
          P("On conserve les éléments : 1 C, 4 H donc 2 H₂O, puis 2 + 2 = 4 O donc 2 O₂.", F("CH₄ + 2 O₂ → CO₂ + 2 H₂O"), "Vérification : 1 C, 4 H et 4 O de chaque côté."), 1],
        [`On fait réagir 0,30 mol d'aluminium avec du soufre selon 2 Al + 3 S → Al₂S₃. Quelle quantité de soufre faut-il pour un mélange stœchiométrique ?`,
          P("Mélange stœchiométrique : les réactifs sont dans les proportions des coefficients, " + F("n(Al)/2 = n(S)/3"), A("n(S) = 3 × 0,30 / 2 = 0,45 mol"), C("il faut 0,45 mol de soufre ; les deux réactifs sont alors entièrement consommés.")), 2],
        [`On brûle 0,10 mol de méthane avec 0,15 mol de dioxygène : CH₄ + 2 O₂ → CO₂ + 2 H₂O. <br>1. Dresser le tableau d'avancement. <br>2. Déterminer x<sub>max</sub> et le réactif limitant. <br>3. Donner la composition finale.`,
          P(`1. <table><tr><th></th><th>CH₄</th><th>O₂</th><th>CO₂</th><th>H₂O</th></tr><tr><td>État initial</td><td>0,10</td><td>0,15</td><td>0</td><td>0</td></tr><tr><td>En cours (x)</td><td>0,10 − x</td><td>0,15 − 2x</td><td>x</td><td>2x</td></tr></table>`,
            "2. Si CH₄ est limitant : " + F("0,10 − x = 0 ⇒ x = 0,10 mol") + ". Si O₂ est limitant : " + F("0,15 − 2x = 0 ⇒ x = 0,075 mol") + ". On garde la plus petite valeur : " + FB("xmax = 0,075 mol") + ", le dioxygène est limitant.",
            "3. État final : CH₄ : 0,025 mol ; O₂ : 0 mol ; CO₂ : 0,075 mol ; H₂O : 0,15 mol.",
            C("le méthane est en excès, il en reste 0,025 mol.")), 2],
        [`On plonge une lame de zinc dans une solution de sulfate de cuivre (couples Cu²⁺/Cu et Zn²⁺/Zn). Un dépôt rouge apparaît et la solution se décolore. <br>Écrire les demi-équations et l'équation de la réaction. Identifier l'oxydant et le réducteur.`,
          P("Réduction : " + F("Cu²⁺ + 2 e⁻ = Cu") + " (dépôt rouge de cuivre, disparition des ions bleus).", "Oxydation : " + F("Zn = Zn²⁺ + 2 e⁻"),
            "Bilan (les électrons s'éliminent) : " + FB("Zn + Cu²⁺ → Zn²⁺ + Cu"),
            C("l'oxydant est Cu²⁺ (il capte des électrons), le réducteur est Zn (il en cède).")), 2],
        [`Titrage du diiode. On titre V₁ = 10,0 mL d'une solution de diiode par une solution de thiosulfate de sodium à C₂ = 0,020 mol/L. L'équivalence est obtenue pour V<sub>E</sub> = 12,5 mL. <br>Équation : I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻. <br>1. Comment repère-t-on l'équivalence ? <br>2. Déterminer la concentration C₁ en diiode.`,
          P("1. Le diiode est la seule espèce colorée (jaune-brun). À l'équivalence, il est entièrement consommé : la solution devient incolore (avec de l'empois d'amidon, on passe du bleu foncé à l'incolore, plus net).",
            "2. À l'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques : " + F("n(I₂) = n(S₂O₃²⁻) / 2"),
            L("C₁ × V₁ = C₂ × V<sub>E</sub> / 2  ⇒  C₁ = C₂ × V<sub>E</sub> / (2 V₁)"), A("C₁ = 0,020 × 12,5 / (2 × 10,0) = 1,25 × 10⁻² mol/L"),
            C("la solution contient 1,3 × 10⁻² mol/L de diiode (2 chiffres significatifs).")), 3],
        [`Titrage des ions fer(II) par le permanganate. On titre V₁ = 20,0 mL d'une solution d'ions Fe²⁺ par une solution de permanganate à C₂ = 0,010 mol/L ; V<sub>E</sub> = 16,0 mL. <br>Équation : MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. <br>Déterminer [Fe²⁺] et expliquer le repérage de l'équivalence.`,
          P("Repérage : avant l'équivalence, le permanganate (violet) est consommé dès qu'il tombe. Juste après, il est en excès : <b>la teinte violette persiste</b>.",
            "À l'équivalence : " + F("n(Fe²⁺) / 5 = n(MnO₄⁻)  ⇒  C₁ V₁ = 5 C₂ V<sub>E</sub>"),
            A("n(MnO₄⁻) = 0,010 × 16,0 × 10⁻³ = 1,6 × 10⁻⁴ mol"), A("n(Fe²⁺) = 5 × 1,6 × 10⁻⁴ = 8,0 × 10⁻⁴ mol"), A("C₁ = 8,0 × 10⁻⁴ / 20,0 × 10⁻³ = 4,0 × 10⁻² mol/L"),
            C("[Fe²⁺] = 4,0 × 10⁻² mol/L.")), 3],
      ],
      qcm: [
        ["À l'équivalence d'un titrage :", ["les réactifs ont été introduits dans les proportions stœchiométriques", "le volume versé est égal au volume titré", "les concentrations sont égales", "la réaction s'arrête d'elle-même"], 0, "C'est la définition de l'équivalence."],
        ["Un oxydant est une espèce capable de :", ["capter des électrons", "céder des électrons", "capter des protons", "céder des protons"], 0, "Oxydant : capte ; réducteur : cède."],
        ["Le réactif limitant est celui qui :", ["donne la plus petite valeur de x", "a la plus petite quantité initiale", "a le plus petit coefficient", "est solide"], 0, "On compare les avancements, pas les quantités brutes."],
      ],
    },

    /* ---------------- Structure des entités et cohésion ---------------- */
    structure: {
      exo: [
        [`Établir le schéma de Lewis de l'ammoniac NH₃ (N : Z = 7 ; H : Z = 1) et en déduire sa géométrie.`,
          P("N a 5 électrons de valence : il forme 3 liaisons covalentes avec les 3 H et garde 1 doublet non liant (règle de l'octet). Chaque H a son duet.",
            "Autour de N : 4 doublets (3 liants, 1 non liant) qui se repoussent ; le doublet non liant n'apparaît pas dans la forme.",
            C("NH₃ est <b>pyramidale</b> (pyramide à base triangulaire, N au sommet).")), 1],
        [`Le dioxyde de carbone O=C=O possède des liaisons polarisées. Pourquoi la molécule est-elle apolaire ?`,
          P("O est plus électronégatif que C : chaque liaison C=O est polarisée (δ⁻ sur O, δ⁺ sur C).",
            "La molécule est <b>linéaire</b> : le centre des charges partielles positives (sur C) coïncide avec celui des charges négatives (au milieu des deux O).",
            C("les effets des deux liaisons se compensent, la molécule est apolaire.")), 1],
        [`Le chlorure de calcium est un solide ionique formé d'ions Ca²⁺ et Cl⁻. <br>1. Donner sa formule. <br>2. Écrire l'équation de sa dissolution dans l'eau. <br>3. On dissout 0,10 mol dans 1,0 L : concentrations des ions ?`,
          P("1. Électroneutralité : il faut 2 Cl⁻ pour un Ca²⁺ : " + FB("CaCl₂"), "2. " + F("CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq)"),
            "3. " + F("[Ca²⁺] = 0,10 mol/L") + " et " + F("[Cl⁻] = 2 × 0,10 = 0,20 mol/L"),
            C("une mole de solide libère deux moles d'ions chlorure.")), 2],
        [`L'eau bout à 100 °C alors que le sulfure d'hydrogène H₂S, de structure voisine, bout à −60 °C. Expliquer.`,
          P("Dans les deux liquides, il existe des interactions de Van der Waals.",
            "Mais O est très électronégatif et petit : un H lié à O peut former une <b>liaison hydrogène</b> avec le doublet non liant d'un O voisin. Ce n'est pas le cas avec S, moins électronégatif.",
            C("les liaisons hydrogène, plus fortes, rendent la séparation des molécules d'eau plus difficile : il faut plus d'énergie, donc une température d'ébullition plus élevée.")), 2],
        [`Extraction liquide-liquide. On veut extraire le diiode d'une solution aqueuse. <br>Données : diiode peu soluble dans l'eau, très soluble dans le cyclohexane ; cyclohexane non miscible à l'eau, densité 0,78. <br>1. Justifier le choix du cyclohexane. <br>2. Où se trouve la phase organique dans l'ampoule à décanter ?`,
          P("1. Deux conditions : le solvant n'est <b>pas miscible</b> à l'eau (deux phases séparables) et le diiode y est <b>plus soluble</b> que dans l'eau. Le diiode, apolaire, se dissout bien dans un solvant apolaire.",
            "2. La densité du cyclohexane (0,78) est inférieure à celle de l'eau (1,0) : la phase organique, colorée en violet par le diiode, est <b>au-dessus</b>.",
            C("on récupère la phase supérieure après avoir évacué la phase aqueuse par le robinet.")), 2],
        [`Expliquer comment un savon élimine une tache de graisse. Le savon contient des ions carboxylate R–COO⁻ à longue chaîne carbonée.`,
          P("L'ion est <b>amphiphile</b> : la tête –COO⁻ est chargée, donc <b>hydrophile</b> ; la longue chaîne carbonée est apolaire, donc <b>hydrophobe</b> et lipophile.",
            "Dans l'eau, les chaînes se tournent vers la graisse et s'y enfoncent, les têtes restent au contact de l'eau : il se forme des <b>micelles</b> qui emprisonnent la graisse.",
            C("les micelles, entourées de têtes chargées, se dispersent dans l'eau et sont emportées au rinçage.")), 3],
      ],
      qcm: [
        ["La molécule de méthane CH₄ est :", ["tétraédrique", "plane", "linéaire", "pyramidale"], 0, "4 doublets liants autour de C."],
        ["Dans le tableau périodique, l'électronégativité augmente :", ["vers la droite et vers le haut", "vers la gauche et vers le bas", "uniquement vers le bas", "elle est constante"], 0, "Le fluor est le plus électronégatif."],
        ["Une liaison hydrogène s'établit entre un H lié à :", ["O, N ou F et un atome électronégatif portant un doublet", "un C et un autre C", "un métal et un non-métal", "deux ions de même signe"], 0, "H doit être lié à un atome très électronégatif."],
      ],
    },

    /* ---------------- Chimie organique ---------------- */
    organique: {
      ex: [
        [`Nommer CH₃–CH₂–CH₂–OH et CH₃–CH(OH)–CH₃.`,
          P("Chaîne de 3 atomes de carbone : préfixe « propan ». Groupe hydroxyle –OH : famille des alcools, suffixe « -ol ».", "On numérote pour donner le plus petit numéro au carbone qui porte –OH : " + F("propan-1-ol") + " et " + F("propan-2-ol") + ".", "Ce sont deux <b>isomères</b> : même formule brute C₃H₈O, formules développées différentes.")],
      ],
      exo: [
        [`Donner la famille et le nom de chaque espèce : <br>a) CH₃–CH₂–OH ; b) CH₃–CO–CH₃ ; c) CH₃–COOH ; d) CH₃–CHO.`,
          P("a) Groupe hydroxyle : alcool, <b>éthanol</b>.", "b) Groupe carbonyle au milieu de la chaîne : cétone, <b>propanone</b> (acétone).", "c) Groupe carboxyle : acide carboxylique, <b>acide éthanoïque</b>.", "d) Groupe carbonyle en bout de chaîne : aldéhyde, <b>éthanal</b>."), 1],
        [`Écrire la formule semi-développée et la formule brute de la butan-2-one.`,
          P("« butan » : 4 carbones ; « -one » : cétone ; « 2 » : C=O sur le carbone 2.", F("CH₃–CO–CH₂–CH₃"), C("formule brute C₄H₈O.")), 1],
        [`Écrire l'équation de la combustion complète du propane C₃H₈ dans le dioxygène.`,
          P("Produits d'une combustion complète : CO₂ et H₂O. 3 C donnent 3 CO₂ ; 8 H donnent 4 H₂O ; il faut alors 6 + 4 = 10 O, soit 5 O₂.", FB("C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O")), 1],
        [`Spectroscopie infrarouge. Un spectre présente une bande forte et fine vers 1 710 cm⁻¹ et une bande très large entre 2 500 et 3 200 cm⁻¹. Une seconde espèce présente seulement une bande large vers 3 300 cm⁻¹. Identifier les familles.`,
          P("Bande fine vers 1 700 cm⁻¹ : liaison <b>C=O</b>. Bande très large et basse (2 500 à 3 200 cm⁻¹) : <b>O–H d'acide</b>. La première espèce est donc un <b>acide carboxylique</b>.",
            "Bande large vers 3 300 cm⁻¹ sans C=O : <b>O–H d'alcool</b> (liaisons hydrogène). La seconde espèce est un <b>alcool</b>."), 2],
        [`Les espèces C₂H₆O de formules CH₃–CH₂–OH et CH₃–O–CH₃ sont-elles identiques ? Justifier.`,
          P("Même formule brute C₂H₆O, mais les atomes ne sont pas enchaînés de la même façon : l'éthanol possède un groupe –OH, pas le méthoxyméthane.",
            C("ce sont deux <b>isomères</b>, aux propriétés différentes (l'éthanol bout à 78 °C, l'autre à −24 °C car il ne forme pas de liaisons hydrogène entre ses molécules).")), 2],
        [`Rendement d'une synthèse. On oxyde 0,20 mol d'éthanol en acide éthanoïque (1 mol d'éthanol donne 1 mol d'acide). On recueille 9,0 g d'acide (M = 60 g/mol). Calculer le rendement.`,
          P(L("η = n(obtenue) / n(maximale)"), A("n(obtenue) = 9,0 / 60 = 0,15 mol"), "Quantité maximale si l'éthanol, limitant, réagit totalement : " + F("n(max) = 0,20 mol"), A("η = 0,15 / 0,20 = 0,75"),
            C("le rendement est de 75 %. Les pertes viennent de la transformation incomplète et des étapes de séparation et de purification.")), 3],
      ],
      qcm: [
        ["Le groupe carboxyle s'écrit :", ["–COOH", "–OH", "–CHO", "–CO–"], 0, "Il caractérise les acides carboxyliques."],
        ["Deux isomères ont :", ["la même formule brute", "la même formule semi-développée", "les mêmes propriétés", "le même nom"], 0, "Seule la formule brute est commune."],
        ["En infrarouge, la liaison C=O donne une bande vers :", ["1 700 cm⁻¹", "3 300 cm⁻¹", "500 cm⁻¹", "2 900 nm"], 0, "Bande fine et intense vers 1 650 à 1 750 cm⁻¹."],
      ],
    },

    /* ---------------- Mouvement et interactions ---------------- */
    mouvement: {
      ex: [
        [`Un livre est posé sur une table. Faire le bilan des forces et conclure.`,
          P("Système : le livre ; référentiel terrestre.", "Forces : le poids " + F("P") + " (vertical, vers le bas) et la réaction de la table " + F("R") + " (verticale, vers le haut).", "Le livre est immobile : d'après le principe d'inertie, les forces se compensent : " + F("P + R = 0") + ", donc " + F("R = P = mg") + ".")],
      ],
      exo: [
        [`Calculer le poids d'un astronaute de 70 kg sur la Terre (g = 9,8 N/kg) puis sur la Lune (g = 1,6 N/kg). Sa masse change-t-elle ?`,
          P(L("P = m × g"), A("P(Terre) = 70 × 9,8 ≈ 6,9 × 10² N"), A("P(Lune) = 70 × 1,6 ≈ 1,1 × 10² N"), C("le poids est environ 6 fois plus faible sur la Lune ; la masse (70 kg) ne change pas.")), 1],
        [`Une voiture roule à vitesse constante sur une route droite et horizontale. Que peut-on dire des forces qui s'exercent sur elle ? Les citer.`,
          P("Mouvement rectiligne uniforme : d'après le <b>principe d'inertie</b>, les forces qui s'exercent sur la voiture se compensent.",
            "Forces : poids (vers le bas), réaction de la route (vers le haut), force motrice (vers l'avant), frottements de l'air et de la route (vers l'arrière).",
            C("la force motrice compense exactement les frottements ; la réaction compense le poids.")), 1],
        [`Calculer la force d'attraction gravitationnelle entre la Terre et la Lune. <br><i>G = 6,67 × 10⁻¹¹ N·m²/kg² ; M<sub>T</sub> = 5,97 × 10²⁴ kg ; M<sub>L</sub> = 7,35 × 10²² kg ; d = 3,84 × 10⁸ m.</i>`,
          P(L("F = G × MT × ML / d²"), A("F = 6,67 × 10⁻¹¹ × 5,97 × 10²⁴ × 7,35 × 10²² / (3,84 × 10⁸)² ≈ 1,98 × 10²⁰ N"), C("F ≈ 2,0 × 10²⁰ N, force attractive dirigée selon la droite qui joint les centres.")), 2],
        [`Dans l'atome d'hydrogène, l'électron et le proton sont distants de d = 5,3 × 10⁻¹¹ m. Calculer la force électrostatique qui les lie. <br><i>k = 9,0 × 10⁹ N·m²/C² ; e = 1,6 × 10⁻¹⁹ C.</i>`,
          P(L("F = k × |q₁ × q₂| / d²"), A("F = 9,0 × 10⁹ × (1,6 × 10⁻¹⁹)² / (5,3 × 10⁻¹¹)² ≈ 8,2 × 10⁻⁸ N"), C("force <b>attractive</b> (charges de signes opposés) de 8,2 × 10⁻⁸ N, énorme à l'échelle de l'atome.")), 2],
        [`Une chronophotographie d'un mobile en ligne droite (intervalle τ = 40 ms) montre des écarts de 4,0 cm puis, plus loin, de 6,0 cm entre deux positions. <br>Calculer les vitesses et en déduire le sens de la somme des forces.`,
          P(L("v = distance / τ"), A("v₁ = 4,0 × 10⁻² / 0,040 = 1,0 m/s"), A("v₂ = 6,0 × 10⁻² / 0,040 = 1,5 m/s"),
            "La vitesse augmente : le vecteur variation de vitesse " + F("Δv") + " est dans le sens du mouvement.",
            C("la somme des forces, de même direction et sens que Δv, est orientée dans le sens du mouvement.")), 2],
        [`Un palet de masse m = 0,16 kg glisse en ligne droite. Sa vitesse passe de 2,0 m/s à 1,5 m/s en Δt = 0,50 s. Déterminer la somme des forces (valeur, direction, sens).`,
          P(L("ΣF = m × Δv / Δt"), A("Δv = 1,5 − 2,0 = −0,50 m/s"), A("ΣF = 0,16 × 0,50 / 0,50 = 0,16 N"),
            C("ΣF vaut 0,16 N, a la direction du mouvement et est orientée <b>en sens inverse</b> (le palet ralentit) : ce sont les frottements.")), 3],
        [`Deux plaques parallèles distantes de d = 4,0 cm sont soumises à une tension U = 200 V. <br>1. Calculer la valeur du champ électrique E entre les plaques. <br>2. Calculer la force subie par un électron (e = 1,6 × 10⁻¹⁹ C) et préciser son sens.`,
          P("1. " + L("E = U / d") + " ; " + A("E = 200 / 0,040 = 5,0 × 10³ V/m") + " (champ uniforme, orienté de la plaque + vers la plaque −).",
            "2. " + L("F = |q| × E") + " ; " + A("F = 1,6 × 10⁻¹⁹ × 5,0 × 10³ = 8,0 × 10⁻¹⁶ N"),
            C("charge négative : la force est opposée au champ, l'électron est attiré vers la plaque positive.")), 3],
      ],
      qcm: [
        ["Si les forces qui s'exercent sur un système se compensent, il est :", ["immobile ou en mouvement rectiligne uniforme", "forcément immobile", "forcément en chute", "en mouvement circulaire"], 0, "Principe d'inertie."],
        ["Le vecteur Δv a toujours la même direction et le même sens que :", ["la somme des forces", "la vitesse", "le poids", "la position"], 0, "ΣF = m Δv / Δt."],
        ["Si la distance entre deux masses double, la force gravitationnelle est :", ["divisée par 4", "divisée par 2", "multipliée par 2", "inchangée"], 0, "F varie en 1/d²."],
      ],
    },

    /* ---------------- Énergie ---------------- */
    energie: {
      ex: [
        [`Calculer l'énergie potentielle de pesanteur d'un pot de fleurs de 2,0 kg posé sur un balcon à 6,0 m du sol (g = 9,8 N/kg, origine au sol).`,
          P(L("Epp = m × g × z"), A("Epp = 2,0 × 9,8 × 6,0 ≈ 1,2 × 10² J"), "Origine choisie au sol : Epp = 0 au niveau du sol.")],
      ],
      exo: [
        [`Calculer l'énergie cinétique d'une voiture de 1 200 kg roulant à 90 km/h. Que devient-elle si la vitesse double ?`,
          P("Conversion : " + F("90 km/h = 90 / 3,6 = 25 m/s"), L("Ec = ½ m v²"), A("Ec = 0,5 × 1 200 × 25² = 3,75 × 10⁵ J"),
            C("Ec ≈ 3,8 × 10⁵ J. Si v double, Ec est multipliée par 4 : c'est pourquoi la distance de freinage augmente si vite.")), 1],
        [`Une bouilloire de puissance 2 000 W fonctionne pendant 3,0 min sous 230 V. <br>1. Énergie consommée en joules et en kWh ? <br>2. Intensité du courant ?`,
          P("1. " + L("E = P × Δt") + " ; " + A("E = 2 000 × 180 = 3,6 × 10⁵ J") + " ; en kWh : " + F("2,0 kW × 0,050 h = 0,10 kWh"),
            "2. " + L("P = U × I  ⇒  I = P / U") + " ; " + A("I = 2 000 / 230 ≈ 8,7 A"),
            C("la bouilloire consomme 0,10 kWh avec un courant de 8,7 A.")), 1],
        [`Un skieur de 80 kg descend une piste avec un dénivelé de 150 m. Calculer le travail de son poids. Est-il moteur ou résistant ?`,
          P(L("W(P) = m × g × (z_départ − z_arrivée)"), A("W(P) = 80 × 9,8 × 150 ≈ 1,2 × 10⁵ J"), C("le travail est positif : le poids est <b>moteur</b> pendant la descente.")), 2],
        [`On lâche une bille sans vitesse initiale d'une hauteur h = 5,0 m. Les frottements sont négligés. Calculer sa vitesse en arrivant au sol (g = 9,8 N/kg).`,
          P("Sans frottements, l'énergie mécanique se conserve : " + F("Em(haut) = Em(sol)"), F("0 + m g h = ½ m v² + 0  ⇒  v = √(2 g h)"), A("v = √(2 × 9,8 × 5,0) ≈ 9,9 m/s"),
            C("la bille arrive à 9,9 m/s, quelle que soit sa masse.")), 2],
        [`Une voiture de 1 000 kg roulant à 20 m/s freine et s'arrête sur 40 m. Avec le théorème de l'énergie cinétique, calculer la force de freinage, supposée constante.`,
          P("Théorème de l'énergie cinétique : " + F("ΔEc = somme des travaux des forces"),
            "Le poids et la réaction, perpendiculaires au déplacement, ne travaillent pas. " + F("0 − ½ m v² = − f × d"),
            A("f = ½ × 1 000 × 20² / 40 = 5,0 × 10³ N"), C("la force de freinage vaut 5,0 × 10³ N.")), 2],
        [`Un moteur électrique reçoit une puissance de 500 W. Il soulève une charge de 20 kg de 3,0 m en 2,0 s à vitesse constante. Calculer son rendement et expliquer les pertes.`,
          P("Puissance utile : " + F("Pu = m g h / Δt = 20 × 9,8 × 3,0 / 2,0 ≈ 294 W"), L("η = Pu / Preçue"), A("η = 294 / 500 ≈ 0,59"),
            C("rendement d'environ 59 %. Le reste est dissipé sous forme de chaleur : effet Joule dans les bobinages et frottements mécaniques.")), 3],
        [`On lance verticalement une balle de 0,20 kg vers le haut à 8,0 m/s. <br>1. Sans frottements, quelle hauteur maximale atteindrait-elle ? <br>2. En réalité, elle monte de 2,9 m. Quelle énergie a été perdue ?`,
          P("1. Conservation de Em : " + F("½ m v₀² = m g h  ⇒  h = v₀² / (2g) = 64 / 19,6 ≈ 3,3 m"),
            "2. " + A("Em(départ) = 0,5 × 0,20 × 8,0² = 6,4 J") + " ; " + A("Em(sommet) = 0,20 × 9,8 × 2,9 ≈ 5,7 J"),
            C("environ 0,7 J ont été perdus par frottements de l'air (transférés sous forme thermique).")), 3],
      ],
      qcm: [
        ["Si la vitesse d'un objet double, son énergie cinétique :", ["est multipliée par 4", "double", "ne change pas", "est divisée par 2"], 0, "Ec est proportionnelle à v²."],
        ["1 kWh vaut :", ["3,6 × 10⁶ J", "1 000 J", "3 600 J", "3,6 × 10³ kJ/s"], 0, "1 000 W × 3 600 s."],
        ["Le travail d'une force perpendiculaire au déplacement est :", ["nul", "positif", "négatif", "maximal"], 0, "W = F × AB × cos 90° = 0."],
      ],
    },

    /* ---------------- Ondes et signaux ---------------- */
    ondes: {
      ex: [
        [`Un objet est placé très loin d'une lentille convergente. Où se forme son image ?`,
          P("Les rayons venant d'un objet à l'infini arrivent parallèles entre eux. Une lentille convergente les fait converger dans son <b>plan focal image</b>, à la distance f′ de la lentille.", "C'est le principe de l'appareil photo réglé sur l'infini.")],
      ],
      exo: [
        [`Pendant un orage, on entend le tonnerre 3,0 s après avoir vu l'éclair. À quelle distance est tombée la foudre ? (son : v = 340 m/s ; on néglige la durée de propagation de la lumière)`,
          P(L("d = v × Δt"), A("d = 340 × 3,0 ≈ 1,0 × 10³ m"), C("la foudre est tombée à environ 1 km.")), 1],
        [`Le « la » du diapason a une fréquence de 440 Hz. Calculer sa période et sa longueur d'onde dans l'air (v = 340 m/s).`,
          P(L("T = 1 / f  et  λ = v / f"), A("T = 1 / 440 ≈ 2,27 × 10⁻³ s"), A("λ = 340 / 440 ≈ 0,77 m"), C("période 2,3 ms, longueur d'onde 77 cm.")), 1],
        [`À la surface de l'eau, une crête parcourt 1,2 m en 4,0 s. La fréquence du vibreur est 2,0 Hz. Calculer la célérité puis la longueur d'onde.`,
          P(L("v = d / Δt  et  λ = v / f"), A("v = 1,2 / 4,0 = 0,30 m/s"), A("λ = 0,30 / 2,0 = 0,15 m"), C("deux crêtes successives sont distantes de 15 cm.")), 2],
        [`Une lentille convergente a une distance focale f′ = 5,0 cm. Un objet est placé 15 cm avant la lentille (OA = −15 cm). Déterminer la position et la taille relative de l'image.`,
          P("Relation de conjugaison : " + F("1/OA′ − 1/OA = 1/f′"), A("1/OA′ = 1/5,0 + 1/(−15) = 2/15  ⇒  OA′ = 7,5 cm"),
            "Grandissement : " + F("γ = OA′ / OA = 7,5 / (−15) = −0,50"),
            C("image réelle à 7,5 cm après la lentille, <b>renversée</b> (γ < 0) et deux fois plus petite que l'objet.")), 2],
        [`Calculer l'énergie d'un photon de longueur d'onde λ = 600 nm, en joules puis en électronvolts. <br><i>h = 6,63 × 10⁻³⁴ J·s ; c = 3,00 × 10⁸ m/s ; 1 eV = 1,60 × 10⁻¹⁹ J.</i>`,
          P(L("E = h × c / λ"), A("E = 6,63 × 10⁻³⁴ × 3,00 × 10⁸ / 600 × 10⁻⁹ ≈ 3,32 × 10⁻¹⁹ J"), A("E = 3,32 × 10⁻¹⁹ / 1,60 × 10⁻¹⁹ ≈ 2,07 eV"),
            C("le photon (lumière orangée) transporte environ 2,1 eV.")), 2],
        [`Un sonar émet un ultrason vers le fond de la mer et reçoit l'écho 0,40 s plus tard. Calculer la profondeur (v = 1 500 m/s dans l'eau).`,
          P("L'onde fait l'aller et le retour : elle parcourt " + F("2 × p") + ".", L("2p = v × Δt  ⇒  p = v × Δt / 2"), A("p = 1 500 × 0,40 / 2 = 3,0 × 10² m"), C("le fond est à 300 m.")), 3],
        [`L'atome d'hydrogène passe du niveau E₂ = −3,40 eV au niveau E₁ = −13,6 eV. <br>1. Émet-il ou absorbe-t-il un photon ? <br>2. Calculer la longueur d'onde et situer le rayonnement. (h c = 1,99 × 10⁻²⁵ J·m)`,
          P("1. L'atome passe à un niveau plus bas : il perd de l'énergie et <b>émet</b> un photon.",
            "2. " + A("ΔE = E₂ − E₁ = −3,40 − (−13,6) = 10,2 eV = 10,2 × 1,60 × 10⁻¹⁹ ≈ 1,63 × 10⁻¹⁸ J"),
            L("λ = h c / ΔE") + " ; " + A("λ = 1,99 × 10⁻²⁵ / 1,63 × 10⁻¹⁸ ≈ 1,22 × 10⁻⁷ m = 122 nm"),
            C("122 nm < 400 nm : le rayonnement est dans l'<b>ultraviolet</b>.")), 3],
      ],
      qcm: [
        ["La longueur d'onde, la célérité et la période sont liées par :", ["λ = v × T", "λ = v / T", "λ = T / v", "λ = v + T"], 0, "Distance parcourue pendant une période."],
        ["Plus la longueur d'onde d'un photon est petite, plus son énergie est :", ["grande", "petite", "nulle", "constante"], 0, "E = hc / λ."],
        ["Un grandissement γ = −2 signifie que l'image est :", ["renversée et deux fois plus grande", "droite et deux fois plus grande", "renversée et deux fois plus petite", "virtuelle"], 0, "Signe : sens ; valeur absolue : taille."],
      ],
    },
  };

  pc.chapters.forEach((c) => {
    const m = more[c.id];
    if (!m) return;
    c.ex = [...(c.ex || []), ...(m.ex || [])];
    // Exercices rangés du plus facile au plus difficile.
    c.exo = [...(c.exo || []), ...(m.exo || [])].sort((a, b) => (a[2] || 0) - (b[2] || 0));
    c.qcm = [...(c.qcm || []), ...(m.qcm || [])];
  });
})();
