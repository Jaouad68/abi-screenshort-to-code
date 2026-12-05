// Mathématiques (spécialité) : exercices corrigés et questions de quiz supplémentaires.
// Corrigés rédigés selon la rubrique « Bien rédiger » : on justifie chaque étape et on conclut par une phrase.
(function () {
  const m = P1.get("maths");
  if (!m) return;
  const P = (...l) => l.map((x) => `<p>${x}</p>`).join("");
  const C = (x) => `<b>Conclusion</b> : ${x}`;
  const code = (s) => `<pre><code>${s}</code></pre>`;

  const more = {
    /* ---------------- Second degré ---------------- */
    "second-degre": {
      exo: [
        [`Mettre f(x) = x² − 6x + 5 sous forme canonique et donner les coordonnées du sommet de la parabole.`,
          P(`On reconnaît le début de ${F("(x − 3)² = x² − 6x + 9")}, donc ${F("x² − 6x = (x − 3)² − 9")}.`, FB("f(x) = (x − 3)² − 9 + 5 = (x − 3)² − 4"),
            C("le sommet est S(3 ; −4) ; comme a = 1 > 0, c'est un minimum.")), 1],
        [`Résoudre dans ℝ : 2x² + 3x − 2 = 0.`,
          P(`a = 2, b = 3, c = −2. ${F("Δ = b² − 4ac = 9 + 16 = 25")} > 0 : deux solutions.`, F("x₁ = (−3 − 5) / 4 = −2") + " et " + F("x₂ = (−3 + 5) / 4 = 1/2"),
            C("S = {−2 ; 1/2}.")), 1],
        [`Résoudre l'inéquation −x² + x + 6 > 0.`,
          P(`Racines de ${F("−x² + x + 6")} : ${F("Δ = 1 + 24 = 25")}, ${F("x₁ = (−1 − 5)/(−2) = 3")}, ${F("x₂ = (−1 + 5)/(−2) = −2")}.`,
            "Un trinôme est du signe de a à l'extérieur des racines et du signe opposé entre elles. Ici a = −1 < 0 : il est <b>positif entre les racines</b>.",
            C("S = ]−2 ; 3[.")), 2],
        [`Déterminer le trinôme f dont la parabole a pour sommet S(1 ; 2) et passe par A(0 ; 5).`,
          P(`Forme canonique avec le sommet : ${F("f(x) = a(x − 1)² + 2")}.`, `A appartient à la courbe : ${F("f(0) = a + 2 = 5")}, donc a = 3.`,
            C(`${F("f(x) = 3(x − 1)² + 2 = 3x² − 6x + 5")}.`)), 2],
        [`Vérifier que 2 est racine de 3x² − 7x + 2, puis trouver l'autre racine sans calculer Δ.`,
          P(`${F("3 × 4 − 7 × 2 + 2 = 0")} : 2 est bien racine.`, `Le produit des racines vaut ${F("c / a = 2/3")}, donc ${F("2 × x₂ = 2/3")}.`,
            C("l'autre racine est 1/3 (on peut vérifier avec la somme : 2 + 1/3 = 7/3 = −b/a).")), 2],
        [`Un ballon est lancé ; sa hauteur (en m) après t secondes est h(t) = −5t² + 20t + 1,5. <br>1. Quelle hauteur maximale atteint-il, et quand ? <br>2. Au bout de combien de temps touche-t-il le sol (au centième) ?`,
          P(`1. Le maximum est atteint en ${F("t = −b / (2a) = −20 / (−10) = 2 s")} ; ${F("h(2) = −20 + 40 + 1,5 = 21,5 m")}.`,
            `2. On résout ${F("−5t² + 20t + 1,5 = 0")} : ${F("Δ = 400 + 30 = 430")}. Les racines sont ${F("(−20 ± √430) / (−10)")}, soit environ −0,07 et 4,07.`,
            "Le temps est positif : on garde t ≈ 4,07.",
            C("hauteur maximale 21,5 m au bout de 2 s ; le ballon touche le sol après environ 4,07 s.")), 3],
      ],
      qcm: [
        ["Si Δ < 0, le trinôme ax² + bx + c :", ["est toujours du signe de a", "change de signe", "s'annule une fois", "est toujours positif"], 0, "Pas de racine : signe constant, celui de a."],
        ["La parabole de f(x) = −2(x + 1)² + 3 a pour sommet :", ["(−1 ; 3)", "(1 ; 3)", "(−1 ; −3)", "(3 ; −1)"], 0, "Forme a(x − α)² + β avec α = −1."],
      ],
    },

    /* ---------------- Suites ---------------- */
    suites: {
      exo: [
        [`(uₙ) est arithmétique de premier terme u₀ = 7 et de raison −3. Calculer u₁₀ puis la somme u₀ + u₁ + … + u₁₀.`,
          P(F("uₙ = u₀ + n r  ⇒  u₁₀ = 7 − 30 = −23"), `Somme de termes consécutifs : ${F("nombre de termes × (premier + dernier) / 2")}`, F("S = 11 × (7 − 23) / 2 = −88"), C("u₁₀ = −23 et S = −88.")), 1],
        [`On définit u₀ = 2 et uₙ₊₁ = uₙ² − 1. Calculer u₁, u₂ et u₃.`,
          P(F("u₁ = 2² − 1 = 3"), F("u₂ = 3² − 1 = 8"), F("u₃ = 8² − 1 = 63"), "Chaque terme se calcule à partir du précédent : c'est une suite définie par récurrence."), 1],
        [`Étudier le sens de variation de la suite définie par uₙ = n² − 10n.`,
          P(F("uₙ₊₁ − uₙ = (n + 1)² − 10(n + 1) − n² + 10n = 2n − 9"),
            "2n − 9 < 0 pour n ≤ 4 et 2n − 9 > 0 pour n ≥ 5.",
            C("la suite décroît de u₀ à u₅, puis croît à partir de u₅. Son plus petit terme est u₅ = −25.")), 2],
        [`On place 2 000 € à intérêts composés de 3 % par an. On note uₙ le capital après n années. <br>1. Exprimer uₙ en fonction de n. <br>2. Calculer le capital après 10 ans. <br>3. Comparer avec un placement à intérêts simples (60 € par an).`,
          P("1. Augmenter de 3 %, c'est multiplier par 1,03 : (uₙ) est géométrique de raison 1,03 et " + F("uₙ = 2000 × 1,03ⁿ"),
            "2. " + F("u₁₀ = 2000 × 1,03¹⁰ ≈ 2 687,83 €"),
            "3. Intérêts simples : suite arithmétique " + F("vₙ = 2000 + 60n") + ", " + F("v₁₀ = 2 600 €"),
            C("les intérêts composés rapportent environ 88 € de plus en 10 ans.")), 2],
        [`Une salle de spectacle a 25 rangées. La première compte 20 places et chaque rangée compte 2 places de plus que la précédente. Combien y a-t-il de places au total ?`,
          P("Le nombre de places forme une suite arithmétique de premier terme 20 et de raison 2.", F("dernière rangée : 20 + 24 × 2 = 68"), F("total = 25 × (20 + 68) / 2 = 1 100"),
            C("la salle compte 1 100 places.")), 2],
        [`On pose u₀ = 20 et uₙ₊₁ = 0,8uₙ + 10. On définit vₙ = uₙ − 50. <br>1. Montrer que (vₙ) est géométrique. <br>2. En déduire uₙ en fonction de n. <br>3. Conjecturer la limite de (uₙ).`,
          P("1. " + F("vₙ₊₁ = uₙ₊₁ − 50 = 0,8uₙ + 10 − 50 = 0,8uₙ − 40 = 0,8(uₙ − 50) = 0,8 vₙ") + ". (vₙ) est géométrique de raison 0,8 et de premier terme " + F("v₀ = 20 − 50 = −30") + ".",
            "2. " + F("vₙ = −30 × 0,8ⁿ") + " donc " + FB("uₙ = 50 − 30 × 0,8ⁿ"),
            "3. Comme 0 < 0,8 < 1, " + F("0,8ⁿ") + " se rapproche de 0 quand n devient grand.",
            C("(uₙ) semble tendre vers 50.")), 3],
      ],
      qcm: [
        ["Une baisse de 20 % par an se modélise par une suite géométrique de raison :", ["0,8", "0,2", "−0,2", "1,2"], 0, "1 − 0,20 = 0,8."],
        ["Si uₙ₊₁ − uₙ = 5 pour tout n, la suite est :", ["arithmétique et croissante", "géométrique", "décroissante", "constante"], 0, "Écart constant positif."],
      ],
    },

    /* ---------------- Dérivation ---------------- */
    derivation: {
      exo: [
        [`Calculer le nombre dérivé de f(x) = x² en a = 3, à l'aide du taux de variation.`,
          P(F("(f(3 + h) − f(3)) / h = (9 + 6h + h² − 9) / h = 6 + h") + " pour h ≠ 0.", "Quand h tend vers 0, ce taux tend vers 6.", C("f′(3) = 6.")), 1],
        [`Déterminer l'équation de la tangente à la courbe de f(x) = x² − 3x au point d'abscisse 1.`,
          P(F("f(1) = 1 − 3 = −2") + " ; " + F("f′(x) = 2x − 3") + " donc " + F("f′(1) = −1"), "Tangente : " + F("y = f′(1)(x − 1) + f(1) = −(x − 1) − 2"),
            C("la tangente a pour équation y = −x − 1.")), 1],
        [`Dériver f(x) = (2x + 1) / (x − 1) sur ]1 ; +∞[.`,
          P("Forme u/v avec u = 2x + 1, u′ = 2, v = x − 1, v′ = 1.", F("f′(x) = (u′v − uv′) / v² = (2(x − 1) − (2x + 1)) / (x − 1)²"),
            C(F("f′(x) = −3 / (x − 1)²") + " : f est décroissante sur ]1 ; +∞[.")), 2],
        [`Étudier les variations de f(x) = x³ − 3x + 1 sur ℝ.`,
          P(F("f′(x) = 3x² − 3 = 3(x − 1)(x + 1)"), "f′(x) est positif à l'extérieur des racines −1 et 1, négatif entre elles.",
            F("f(−1) = −1 + 3 + 1 = 3") + " ; " + F("f(1) = 1 − 3 + 1 = −1"),
            C("f est croissante sur ]−∞ ; −1], décroissante sur [−1 ; 1], croissante sur [1 ; +∞[. Maximum local 3 en −1, minimum local −1 en 1.")), 2],
        [`Dériver g(x) = (3x − 2)² et h(x) = √(2x + 5).`,
          P("On utilise la dérivée de x ↦ f(ax + b), qui est x ↦ a f′(ax + b).", F("g′(x) = 3 × 2(3x − 2) = 6(3x − 2) = 18x − 12"),
            F("h′(x) = 2 × 1 / (2√(2x + 5)) = 1 / √(2x + 5)") + ", pour x > −5/2."), 2],
        [`Avec une feuille carrée de 12 cm de côté, on fabrique une boîte sans couvercle en découpant un carré de côté x à chaque coin. <br>1. Montrer que le volume est V(x) = x(12 − 2x)², pour 0 < x < 6. <br>2. Pour quelle valeur de x le volume est-il maximal ?`,
          P("1. Le fond est un carré de côté 12 − 2x et la hauteur vaut x.",
            "2. " + F("V′(x) = (12 − 2x)² + x × 2(12 − 2x) × (−2) = (12 − 2x)(12 − 2x − 4x) = (12 − 2x)(12 − 6x)"),
            "Sur ]0 ; 6[, 12 − 2x > 0 ; donc V′(x) a le signe de 12 − 6x : positif avant 2, négatif après.",
            F("V(2) = 2 × 8² = 128"),
            C("le volume est maximal pour x = 2 cm ; il vaut 128 cm³.")), 3],
      ],
      qcm: [
        ["La dérivée de x ↦ 1/x est :", ["−1/x²", "1/x²", "ln x", "−1/x"], 0, "Formule de cours."],
        ["Si f′(a) = 0 et f′ change de signe en a, alors f admet en a :", ["un extremum local", "une valeur nulle", "une asymptote", "un point d'inflexion forcément"], 0, "Changement de signe de la dérivée."],
      ],
    },

    /* ---------------- Exponentielle ---------------- */
    exponentielle: {
      exo: [
        [`Simplifier A = (eˣ)² × e^(−x + 1).`,
          P(F("(eˣ)² = e^(2x)"), F("A = e^(2x − x + 1) = e^(x + 1)")), 1],
        [`Dériver f(x) = (2x + 1)eˣ.`,
          P("Produit uv avec u = 2x + 1, u′ = 2, v = v′ = eˣ.", F("f′(x) = 2eˣ + (2x + 1)eˣ = (2x + 3)eˣ")), 1],
        [`Résoudre dans ℝ : a) e^(3x − 1) = e^(x + 5) ; b) e^(2x) < 1.`,
          P("a) La fonction exponentielle est strictement croissante : " + F("e^a = e^b ⇔ a = b") + ". " + F("3x − 1 = x + 5 ⇔ x = 3") + ". S = {3}.",
            "b) " + F("1 = e⁰") + " donc " + F("e^(2x) < e⁰ ⇔ 2x < 0 ⇔ x < 0") + ". S = ]−∞ ; 0[."), 2],
        [`Étudier les variations de f(x) = x eˣ sur ℝ.`,
          P(F("f′(x) = eˣ + x eˣ = (x + 1)eˣ"), "Comme eˣ > 0, f′(x) a le signe de x + 1.",
            C("f est décroissante sur ]−∞ ; −1] et croissante sur [−1 ; +∞[. Son minimum est f(−1) = −1/e ≈ −0,37.")), 2],
        [`Dériver g(x) = e^(−2x + 3) et en déduire son sens de variation.`,
          P(F("g′(x) = −2 e^(−2x + 3)"), C("g′(x) < 0 car une exponentielle est toujours positive : g est strictement décroissante sur ℝ.")), 2],
        [`Un café refroidit : sa température (en °C) après t minutes est T(t) = 20 + 70e^(−0,1t). <br>1. Température initiale ? Après 10 min (au dixième) ? <br>2. Étudier le sens de variation de T. <br>3. Écrire une fonction Python qui renvoie la première minute où le café est sous 40 °C.`,
          P("1. " + F("T(0) = 20 + 70 = 90 °C") + " ; " + F("T(10) = 20 + 70e⁻¹ ≈ 45,8 °C"),
            "2. " + F("T′(t) = 70 × (−0,1) e^(−0,1t) = −7e^(−0,1t) < 0") + " : T est décroissante (le café refroidit et tend vers 20 °C, la température de la pièce).",
            "3. " + code(`from math import exp

def refroidissement():
    t = 0
    while 20 + 70 * exp(-0.1 * t) >= 40:
        t = t + 1
    return t      # renvoie 13`),
            C("le café passe sous 40 °C au bout de 13 minutes.")), 3],
      ],
      qcm: [
        ["La dérivée de x ↦ e^(5x) est :", ["5e^(5x)", "e^(5x)", "5x e^(5x−1)", "e^5"], 0, "(e^(ax+b))′ = a e^(ax+b)."],
        ["Pour tout réel x, eˣ est :", ["strictement positif", "positif ou nul", "supérieur à 1", "de signe variable"], 0, "L'exponentielle ne s'annule jamais."],
      ],
    },

    /* ---------------- Trigonométrie ---------------- */
    trigo: {
      exo: [
        [`Donner les valeurs exactes de cos(5π/6), sin(5π/6), cos(−π/4) et sin(4π/3).`,
          P(F("cos(5π/6) = −√3/2") + " ; " + F("sin(5π/6) = 1/2") + " (symétrique de π/6 par rapport à l'axe des ordonnées).",
            F("cos(−π/4) = √2/2") + " (cosinus pair) ; " + F("sin(4π/3) = −√3/2") + " (π/3 + π, point diamétralement opposé)."), 1],
        [`Sur le cercle trigonométrique, quel point est associé au réel 17π/6 ?`,
          P(F("17π/6 = 12π/6 + 5π/6 = 2π + 5π/6"), C("on fait un tour complet puis 5π/6 : c'est le même point que 5π/6.")), 1],
        [`Simplifier A = cos(π − x) + cos(π + x) + sin(π/2 − x).`,
          P(F("cos(π − x) = −cos x") + " ; " + F("cos(π + x) = −cos x") + " ; " + F("sin(π/2 − x) = cos x"), C(F("A = −cos x − cos x + cos x = −cos x") + ".")), 2],
        [`Résoudre cos x = 1/2 sur ]−π ; π].`,
          P(F("cos(π/3) = 1/2") + ". Sur le cercle, deux points ont pour abscisse 1/2 : ceux associés à π/3 et −π/3.", C("S = {−π/3 ; π/3}.")), 2],
        [`Montrer que f(x) = cos(2x) est paire et périodique de période π.`,
          P("Parité : " + F("f(−x) = cos(−2x) = cos(2x) = f(x)") + " (cosinus pair).",
            "Période : " + F("f(x + π) = cos(2x + 2π) = cos(2x) = f(x)") + ".",
            C("la courbe est symétrique par rapport à l'axe des ordonnées et se répète tous les π.")), 2],
        [`Résoudre 2cos²x − cos x − 1 = 0 sur [0 ; 2π[.`,
          P("On pose X = cos x : " + F("2X² − X − 1 = 0") + ", " + F("Δ = 1 + 8 = 9") + ", " + F("X = 1") + " ou " + F("X = −1/2") + ".",
            F("cos x = 1 ⇔ x = 0") + " ; " + F("cos x = −1/2 ⇔ x = 2π/3 ou 4π/3"),
            C("S = {0 ; 2π/3 ; 4π/3}.")), 3],
      ],
      qcm: [
        ["sin(π − x) est égal à :", ["sin x", "−sin x", "cos x", "−cos x"], 0, "Symétrie par rapport à l'axe des ordonnées."],
        ["Pour tout réel x, cos²x + sin²x vaut :", ["1", "0", "2", "cos 2x"], 0, "Relation fondamentale."],
      ],
    },

    /* ---------------- Produit scalaire ---------------- */
    "produit-scalaire": {
      exo: [
        [`Dans un repère orthonormé, u(2 ; −3), v(4 ; 1) et w(3 ; 2). Calculer u · v et u · w. Que dire de u et w ?`,
          P(F("u · v = 2 × 4 + (−3) × 1 = 5"), F("u · w = 2 × 3 + (−3) × 2 = 0"), C("u · w = 0 : les vecteurs u et w sont orthogonaux.")), 1],
        [`ABCD est un carré de côté 4. Calculer AB · AC.`,
          P("Le projeté orthogonal de C sur (AB) est B.", F("AB · AC = AB · AB = AB² = 16")), 1],
        [`Dans le triangle ABC : AB = 5, AC = 7 et l'angle BAC mesure 60°. Calculer BC.`,
          P("Formule d'Al-Kashi : " + F("BC² = AB² + AC² − 2 × AB × AC × cos(BAC)"), F("BC² = 25 + 49 − 2 × 5 × 7 × 0,5 = 39"),
            C("BC = √39 ≈ 6,24.")), 2],
        [`Déterminer le réel m tel que u(m ; 2) et v(3 ; m − 1) soient orthogonaux.`,
          P(F("u · v = 3m + 2(m − 1) = 5m − 2"), F("u · v = 0 ⇔ m = 2/5"), C("les vecteurs sont orthogonaux pour m = 2/5.")), 2],
        [`On sait que ‖u‖ = 2, ‖v‖ = 3 et ‖u + v‖ = 4. Calculer u · v.`,
          P("Identité de polarisation : " + F("u · v = (‖u + v‖² − ‖u‖² − ‖v‖²) / 2"), F("u · v = (16 − 4 − 9) / 2 = 3/2")), 2],
        [`A(1 ; 0) et B(5 ; 4). Déterminer l'ensemble des points M(x ; y) tels que MA · MB = 0.`,
          P(F("MA(1 − x ; −y)") + " et " + F("MB(5 − x ; 4 − y)"), F("MA · MB = (1 − x)(5 − x) + (−y)(4 − y) = x² − 6x + 5 + y² − 4y"),
            F("MA · MB = 0 ⇔ (x − 3)² − 9 + (y − 2)² − 4 + 5 = 0 ⇔ (x − 3)² + (y − 2)² = 8"),
            C("c'est le cercle de centre (3 ; 2), milieu de [AB], et de rayon √8 = 2√2 : le cercle de diamètre [AB].")), 3],
      ],
      qcm: [
        ["Si u · v = 0 avec u et v non nuls, alors :", ["u et v sont orthogonaux", "u et v sont colinéaires", "u = v", "‖u‖ = ‖v‖"], 0, "Définition de l'orthogonalité."],
        ["u · u est égal à :", ["‖u‖²", "‖u‖", "0", "2‖u‖"], 0, "Carré scalaire."],
      ],
    },

    /* ---------------- Géométrie repérée ---------------- */
    "geometrie-reperee": {
      exo: [
        [`Donner un vecteur normal et un vecteur directeur de la droite d : 2x − 3y + 5 = 0.`,
          P("Pour ax + by + c = 0 : vecteur normal " + F("n(a ; b)") + ", vecteur directeur " + F("u(−b ; a)") + ".", C("n(2 ; −3) et u(3 ; 2) (on vérifie n · u = 6 − 6 = 0).")), 1],
        [`Écrire l'équation du cercle de centre Ω(2 ; −1) et de rayon 3.`,
          P(F("(x − 2)² + (y + 1)² = 9"), "Développée : " + F("x² + y² − 4x + 2y − 4 = 0")), 1],
        [`Déterminer une équation de la droite passant par A(1 ; 2) et de vecteur normal n(3 ; −1).`,
          P("La droite a une équation " + F("3x − y + c = 0") + ".", "A est sur la droite : " + F("3 − 2 + c = 0 ⇔ c = −1"), C("d : 3x − y − 1 = 0.")), 2],
        [`Déterminer le projeté orthogonal H de A(5 ; 1) sur la droite d : x + y − 2 = 0, puis la distance de A à d.`,
          P("n(1 ; 1) est normal à d. La perpendiculaire à d passant par A est dirigée par n : ses points s'écrivent " + F("(5 + t ; 1 + t)") + ".",
            "On cherche t tel que ce point soit sur d : " + F("5 + t + 1 + t − 2 = 0 ⇔ t = −2") + ", donc H(3 ; −1).",
            F("AH = √((3 − 5)² + (−1 − 1)²) = √8 = 2√2"),
            C("la distance de A à d est 2√2 ≈ 2,83.")), 2],
        [`Étudier la parabole d'équation y = x² − 4x + 3 : sommet, axe de symétrie, points d'intersection avec les axes.`,
          P("Forme canonique : " + F("y = (x − 2)² − 1") + " ; sommet S(2 ; −1), axe x = 2.",
            "Axe des ordonnées : x = 0 donne y = 3, point (0 ; 3).", "Axe des abscisses : " + F("x² − 4x + 3 = (x − 1)(x − 3) = 0") + ", points (1 ; 0) et (3 ; 0)."), 2],
        [`Le cercle C a pour centre O(0 ; 0) et pour rayon √5. <br>1. Vérifier que A(1 ; 2) appartient à C. <br>2. Déterminer une équation de la tangente à C en A.`,
          P("1. " + F("OA² = 1 + 4 = 5") + " donc OA = √5 : A est sur C.",
            "2. La tangente en A est perpendiculaire au rayon [OA] : " + F("OA(1 ; 2)") + " est un vecteur normal, d'où " + F("x + 2y + c = 0") + ".",
            F("1 + 4 + c = 0 ⇔ c = −5"),
            C("la tangente a pour équation x + 2y − 5 = 0.")), 3],
      ],
      qcm: [
        ["Le cercle (x + 1)² + (y − 4)² = 16 a pour centre et rayon :", ["(−1 ; 4) et 4", "(1 ; −4) et 16", "(−1 ; 4) et 16", "(1 ; 4) et 4"], 0, "(x − a)² + (y − b)² = r²."],
        ["Un vecteur normal à la droite y = 2x + 1 est :", ["(2 ; −1)", "(1 ; 2)", "(2 ; 1)", "(1 ; 1)"], 0, "2x − y + 1 = 0, donc n(2 ; −1)."],
      ],
    },

    /* ---------------- Probabilités conditionnelles ---------------- */
    probabilites: {
      exo: [
        [`Dans un lycée de 200 élèves, 120 sont demi-pensionnaires, dont 70 filles. On choisit un élève au hasard. On note D « demi-pensionnaire » et F « fille ». Calculer P(D ∩ F) et P<sub>D</sub>(F).`,
          P(F("P(D ∩ F) = 70 / 200 = 0,35"), F("P_D(F) = P(D ∩ F) / P(D) = 70 / 120 ≈ 0,58"),
            C("parmi les demi-pensionnaires, environ 58 % sont des filles.")), 1],
        [`60 % des élèves d'une classe sont des filles. 30 % des filles et 20 % des garçons pratiquent un club de théâtre. On choisit un élève au hasard. <br>1. Construire l'arbre. <br>2. Calculer la probabilité que l'élève fasse du théâtre.`,
          P("1. Premier niveau : F (0,6) et G (0,4). Second niveau : T sachant F (0,3), T sachant G (0,2).",
            "2. Formule des probabilités totales : " + F("P(T) = P(F) × P_F(T) + P(G) × P_G(T) = 0,6 × 0,3 + 0,4 × 0,2"),
            C("P(T) = 0,18 + 0,08 = 0,26.")), 1],
        [`Suite de l'exercice précédent : un élève fait du théâtre. Quelle est la probabilité que ce soit une fille ?`,
          P(F("P_T(F) = P(F ∩ T) / P(T) = 0,18 / 0,26 ≈ 0,69"), C("environ 69 % des élèves du club sont des filles.")), 2],
        [`On lance un dé équilibré. A : « obtenir un nombre pair » ; B : « obtenir 1 ou 2 ». A et B sont-ils indépendants ?`,
          P(F("P(A) = 1/2") + " ; " + F("P(B) = 1/3") + " ; A ∩ B = {2} donc " + F("P(A ∩ B) = 1/6"), F("P(A) × P(B) = 1/2 × 1/3 = 1/6 = P(A ∩ B)"),
            C("A et B sont indépendants.")), 2],
        [`Une maladie touche 2 % d'une population. Un test est positif chez 95 % des malades, et chez 3 % des personnes saines. <br>1. Probabilité qu'un test soit positif ? <br>2. Si le test est positif, probabilité d'être malade ? Commenter.`,
          P("1. " + F("P(T) = 0,02 × 0,95 + 0,98 × 0,03 = 0,019 + 0,0294 = 0,0484"),
            "2. " + F("P_T(M) = 0,019 / 0,0484 ≈ 0,39"),
            C("seulement 39 % des tests positifs correspondent à des malades : la maladie est rare, donc les faux positifs sont nombreux. On confirme par un second test.")), 2],
        [`Une urne contient 3 boules rouges et 2 bleues. On tire successivement deux boules <b>sans remise</b>. <br>1. Probabilité d'obtenir deux rouges ? <br>2. Deux boules de même couleur ? <br>3. Une rouge au second tirage ?`,
          P("1. " + F("P(R₁ ∩ R₂) = 3/5 × 2/4 = 3/10"),
            "2. " + F("P(B₁ ∩ B₂) = 2/5 × 1/4 = 1/10") + " ; " + F("P(même couleur) = 3/10 + 1/10 = 2/5"),
            "3. " + F("P(R₂) = 3/5 × 2/4 + 2/5 × 3/4 = 6/20 + 6/20 = 3/5"),
            C("au second tirage, la probabilité d'avoir une rouge reste 3/5, comme au premier.")), 3],
      ],
      qcm: [
        ["P_A(B) se calcule par :", ["P(A ∩ B) / P(A)", "P(A ∩ B) / P(B)", "P(A) × P(B)", "P(A) + P(B)"], 0, "Définition de la probabilité conditionnelle."],
        ["Sur un arbre, la somme des probabilités des branches issues d'un même nœud vaut :", ["1", "0", "0,5", "elle dépend de l'arbre"], 0, "Règle des nœuds."],
      ],
    },

    /* ---------------- Variables aléatoires ---------------- */
    "variables-aleatoires": {
      exo: [
        [`Une variable aléatoire X prend les valeurs 1, 2 et 3 avec les probabilités 0,2 ; 0,5 et a. Déterminer a puis E(X).`,
          P(F("0,2 + 0,5 + a = 1 ⇔ a = 0,3"), F("E(X) = 1 × 0,2 + 2 × 0,5 + 3 × 0,3 = 2,1")), 1],
        [`On lance un dé équilibré : on gagne 5 € si l'on obtient 6, sinon on perd 1 €. X est le gain. Donner la loi de X et E(X). Le jeu est-il équitable ?`,
          P("X prend les valeurs 5 (probabilité 1/6) et −1 (probabilité 5/6).", F("E(X) = 5 × 1/6 + (−1) × 5/6 = 0"), C("l'espérance est nulle : le jeu est équitable.")), 1],
        [`On lance deux pièces équilibrées. X est le nombre de « pile ». Donner la loi de X, puis E(X) et V(X).`,
          P("Issues équiprobables : PP, PF, FP, FF. " + F("P(X = 0) = 1/4") + ", " + F("P(X = 1) = 1/2") + ", " + F("P(X = 2) = 1/4"),
            F("E(X) = 0 + 1/2 + 2 × 1/4 = 1"), F("V(X) = E(X²) − E(X)² = (0 + 1/2 + 4 × 1/4) − 1 = 0,5")), 2],
        [`La production journalière X d'un atelier a pour espérance 20 objets et pour écart-type 4. Le coût est C = 3X + 50 (en euros). Calculer E(C) et σ(C).`,
          P(F("E(aX + b) = a E(X) + b") + " : " + F("E(C) = 3 × 20 + 50 = 110 €"), F("σ(aX + b) = |a| σ(X)") + " : " + F("σ(C) = 3 × 4 = 12 €")), 2],
        [`Un jeu coûte 2 €. On perd la mise avec une probabilité 0,7, on gagne 3 € net avec une probabilité 0,25 et 18 € net avec une probabilité 0,05. X est le gain net. Calculer E(X) et σ(X).`,
          P(F("E(X) = −2 × 0,7 + 3 × 0,25 + 18 × 0,05 = −1,4 + 0,75 + 0,9 = 0,25"),
            F("E(X²) = 4 × 0,7 + 9 × 0,25 + 324 × 0,05 = 21,25") + " ; " + F("V(X) = 21,25 − 0,25² ≈ 21,19") + " ; " + F("σ(X) ≈ 4,60"),
            C("en moyenne le joueur gagne 0,25 € par partie, mais l'écart-type élevé montre que les gains sont très dispersés.")), 2],
        [`On lance un dé équilibré : on gagne m euros si l'on obtient 6, sinon on perd 2 €. Pour quelle valeur de m le jeu est-il équitable ?`,
          P(F("E(X) = m × 1/6 − 2 × 5/6 = (m − 10) / 6"), F("E(X) = 0 ⇔ m = 10"), C("le jeu est équitable si l'on gagne 10 € en obtenant 6.")), 3],
      ],
      qcm: [
        ["Si E(X) = 3, alors E(2X + 1) vaut :", ["7", "6", "3", "4"], 0, "2 × 3 + 1."],
        ["Si V(X) = 4, alors V(−3X) vaut :", ["36", "−12", "12", "4"], 0, "V(aX) = a² V(X)."],
      ],
    },

    /* ---------------- Python ---------------- */
    python: {
      exo: [
        [`Que renvoie f(3) ? ${code(`def f(n):
    s = 0
    for k in range(1, n + 1):
        s = s + k * k
    return s`)}`,
          P("k prend les valeurs 1, 2, 3 : " + F("s = 1 + 4 + 9 = 14"), C("f(3) = 14 ; f(n) calcule la somme des carrés de 1 à n.")), 1],
        [`Quelle liste produit l'instruction [n**2 for n in range(10) if n % 2 == 0] ?`,
          P("n parcourt 0 à 9 ; on garde les n pairs (reste 0 dans la division par 2) et on prend leur carré.", C("[0, 4, 16, 36, 64].")), 1],
        [`Écrire une fonction nb_solutions(a, b, c) qui renvoie le nombre de solutions réelles de ax² + bx + c = 0 (a ≠ 0).`,
          code(`def nb_solutions(a, b, c):
    delta = b**2 - 4*a*c
    if delta > 0:
        return 2
    elif delta == 0:
        return 1
    else:
        return 0`), 2],
        [`Écrire une fonction moyenne(L) qui renvoie la moyenne d'une liste de nombres.`,
          P(code(`def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)`), "Exemple : moyenne([12, 15, 9]) renvoie 12.0. On peut aussi écrire sum(L) / len(L)."), 2],
        [`Simuler 1 000 lancers d'un dé et renvoyer la fréquence d'apparition du 6. Vers quelle valeur doit-elle tendre ?`,
          P(code(`from random import randint

def frequence_six(n):
    compteur = 0
    for i in range(n):
        if randint(1, 6) == 6:
            compteur = compteur + 1
    return compteur / n

print(frequence_six(1000))`), C("pour un grand nombre de lancers, la fréquence se rapproche de la probabilité 1/6 ≈ 0,167.")), 2],
        [`Un capital de 100 € augmente de 5 % par an. Écrire une fonction qui renvoie le nombre d'années nécessaires pour qu'il double, et donner le résultat.`,
          P(code(`def doublement():
    u = 100
    n = 0
    while u <= 200:
        u = u * 1.05
        n = n + 1
    return n      # renvoie 15`),
            "Vérification : " + F("100 × 1,05¹⁴ ≈ 197,99") + " et " + F("100 × 1,05¹⁵ ≈ 207,89") + ".", C("le capital double au bout de 15 ans.")), 3],
      ],
      qcm: [
        ["Que vaut len([3, 5, 8, 1]) ?", ["4", "17", "3", "8"], 0, "Nombre d'éléments de la liste."],
        ["range(2, 6) produit les entiers :", ["2, 3, 4, 5", "2, 3, 4, 5, 6", "3, 4, 5, 6", "2, 6"], 0, "La borne de fin est exclue."],
      ],
    },
  };

  m.chapters.forEach((c) => {
    const x = more[c.id];
    if (!x) return;
    // Exercices rangés du plus facile au plus difficile.
    c.exo = [...(c.exo || []), ...(x.exo || [])].sort((a, b) => (a[2] || 0) - (b[2] || 0));
    c.qcm = [...(c.qcm || []), ...(x.qcm || [])];
  });
})();
