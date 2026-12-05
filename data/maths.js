// Mathématiques : spécialité (voie générale), enseignement spécifique (tronc commun) et maths de la voie technologique.
P1.add({
  id: "maths", name: "Mathématiques", short: "Maths", group: "spe", color: ["#5e5ce6", "#0a84ff"], glyph: "∑", horaire: "4 h / semaine",
  desc: "Programme de spécialité de Première générale : algèbre (suites, second degré), analyse (dérivation, exponentielle, trigonométrie), géométrie (produit scalaire, géométrie repérée), probabilités et algorithmique en Python.",
  chapters: [
    {
      id: "second-degre", t: "Second degré", d: "Forme canonique, discriminant, racines, signe et factorisation.",
      cours: [
        ["Fonction polynôme du second degré", `${DEF("Définition", `<p>Une fonction polynôme de degré 2 s'écrit ${F("f(x) = ax² + bx + c")} avec ${F("a ≠ 0")}. Sa courbe est une <b>parabole</b>, tournée vers le haut si ${F("a > 0")}, vers le bas si ${F("a < 0")}.</p>`)}
          ${THM("Forme canonique", `<p>Pour tout réel ${F("x")} : ${FB("f(x) = a(x − α)² + β")} avec ${F("α = −b / (2a)")} et ${F("β = f(α)")}. Le sommet de la parabole est ${F("S(α ; β)")} et l'axe de symétrie est la droite ${F("x = α")}.</p>`)}`],
        ["Discriminant et racines", `${DEF("Discriminant", `<p>${F("Δ = b² − 4ac")}.</p>`)}
          <table><tr><th>Signe de Δ</th><th>Solutions de ax²+bx+c = 0</th><th>Factorisation</th></tr>
          <tr><td>Δ &gt; 0</td><td>${F("x₁ = (−b − √Δ) / (2a)")} et ${F("x₂ = (−b + √Δ) / (2a)")}</td><td>${F("a(x − x₁)(x − x₂)")}</td></tr>
          <tr><td>Δ = 0</td><td>${F("x₀ = −b / (2a)")}</td><td>${F("a(x − x₀)²")}</td></tr>
          <tr><td>Δ &lt; 0</td><td>Aucune solution réelle</td><td>Pas de factorisation</td></tr></table>
          ${REM("Somme et produit", `<p>Si les racines existent : ${F("x₁ + x₂ = −b/a")} et ${F("x₁ × x₂ = c/a")}. Pratique pour trouver une racine évidente.</p>`)}`],
        ["Signe du trinôme", `${THM("Règle", `<p>Le trinôme est <b>du signe de a</b> partout, <b>sauf entre les racines</b> (quand elles existent) où il est du signe contraire de a.</p>`)}
          ${MET("Résoudre une inéquation", `<ol><li>Tout passer d'un côté : ${F("ax² + bx + c > 0")}.</li><li>Calculer Δ, puis les racines.</li><li>Dresser le tableau de signes.</li><li>Lire l'ensemble des solutions (attention aux crochets).</li></ol>`)}`],
      ],
      ex: [
        [`Résoudre ${F("2x² − 3x − 2 = 0")}.`, `<p>${F("Δ = (−3)² − 4×2×(−2) = 9 + 16 = 25 > 0")}. Deux racines : ${F("x₁ = (3 − 5)/4 = −1/2")} et ${F("x₂ = (3 + 5)/4 = 2")}.</p><p>${F("S = { −1/2 ; 2 }")}, et ${F("2x² − 3x − 2 = 2(x + 1/2)(x − 2) = (2x + 1)(x − 2)")}.</p>`],
        [`Donner la forme canonique de ${F("f(x) = x² − 6x + 11")} et son sommet.`, `<p>${F("α = 6/2 = 3")}, ${F("β = f(3) = 9 − 18 + 11 = 2")}. Donc ${F("f(x) = (x − 3)² + 2")}. Sommet ${F("S(3 ; 2)")} : c'est un minimum car ${F("a = 1 > 0")}. f ne s'annule jamais.</p>`],
        [`Résoudre ${F("−x² + x + 6 ≥ 0")}.`, `<p>Racines de ${F("−x² + x + 6")} : ${F("Δ = 1 + 24 = 25")}, ${F("x₁ = (−1 − 5)/(−2) = 3")}, ${F("x₂ = (−1 + 5)/(−2) = −2")}.</p><p>a = −1 &lt; 0 : le trinôme est positif entre les racines. ${F("S = [−2 ; 3]")}.</p>`],
      ],
      exo: [
        [`Factoriser ${F("x² − 5x + 6")}.`, `<p>Racines évidentes : 2 et 3 (somme 5, produit 6). Donc ${F("x² − 5x + 6 = (x − 2)(x − 3)")}.</p>`, 1],
        [`Pour quelles valeurs de m l'équation ${F("x² + mx + 4 = 0")} a-t-elle une unique solution ?`, `<p>${F("Δ = m² − 16 = 0")} ⇔ ${F("m = 4")} ou ${F("m = −4")}.</p>`, 2],
        [`Un rectangle a un périmètre de 20 cm et une aire de 21 cm². Trouver ses dimensions.`, `<p>Si x et y sont les côtés : ${F("x + y = 10")} et ${F("xy = 21")}. Donc x et y sont racines de ${F("X² − 10X + 21 = 0")}. ${F("Δ = 100 − 84 = 16")}, racines 3 et 7. Le rectangle mesure 3 cm × 7 cm.</p>`, 2],
        [`Résoudre ${F("x⁴ − 5x² + 4 = 0")} (poser ${F("X = x²")}).`, `<p>${F("X² − 5X + 4 = 0")} : X = 1 ou X = 4. Donc ${F("x² = 1")} ou ${F("x² = 4")} : ${F("S = { −2 ; −1 ; 1 ; 2 }")}.</p>`, 3],
      ],
      qcm: [
        [`Le discriminant de ${F("x² + 2x + 5")} vaut :`, ["−16", "24", "16", "−24"], 0, "Δ = 2² − 4×1×5 = 4 − 20 = −16."],
        [`La parabole d'équation ${F("y = −2(x − 1)² + 3")} a pour sommet :`, ["(1 ; 3)", "(−1 ; 3)", "(1 ; −3)", "(3 ; 1)"], 0, "Forme canonique a(x − α)² + β avec α = 1 et β = 3."],
        [`Si Δ < 0 et a > 0, alors ax² + bx + c est :`, ["toujours strictement positif", "toujours négatif", "nul en un point", "de signe variable"], 0, "Pas de racine : le trinôme garde le signe de a."],
        [`Les racines de ${F("(x − 2)(3x + 1)")} sont :`, ["2 et −1/3", "−2 et 1/3", "2 et 3", "2 et −3"], 0, "Produit nul : x = 2 ou 3x + 1 = 0, soit x = −1/3."],
        [`${F("x² − 9 < 0")} a pour ensemble de solutions :`, ["]−3 ; 3[", "]−∞ ; −3[ ∪ ]3 ; +∞[", "]−9 ; 9[", "∅"], 0, "Le trinôme est négatif entre ses racines −3 et 3."],
      ],
    },
    {
      id: "suites", t: "Suites numériques", d: "Modes de génération, suites arithmétiques et géométriques, sommes, variations.",
      cours: [
        ["Générer une suite", `<p>Une suite ${F("(uₙ)")} associe à chaque entier n un réel ${F("uₙ")}.</p><ul><li><b>Forme explicite</b> : ${F("uₙ = f(n)")}, par exemple ${F("uₙ = n² + 1")}.</li><li><b>Récurrence</b> : ${F("u₀")} donné et ${F("uₙ₊₁ = f(uₙ)")}, par exemple ${F("uₙ₊₁ = 2uₙ − 1")}.</li></ul>`],
        ["Suites arithmétiques", `${DEF("Définition", `<p>${F("uₙ₊₁ = uₙ + r")} pour tout n (r est la raison).</p>`)}${THM("Formules", `<p>${F("uₙ = u₀ + nr = uₚ + (n − p)r")}.</p><p>${F("1 + 2 + … + n = n(n + 1)/2")}.</p><p>Somme de termes consécutifs : ${F("S = (nombre de termes) × (premier + dernier) / 2")}.</p>`)}<p>Croissante si r &gt; 0, décroissante si r &lt; 0. Représentation : points alignés.</p>`],
        ["Suites géométriques", `${DEF("Définition", `<p>${F("uₙ₊₁ = q × uₙ")} pour tout n (q est la raison).</p>`)}${THM("Formules", `<p>${F("uₙ = u₀ × qⁿ = uₚ × qⁿ⁻ᵖ")}.</p><p>Pour ${F("q ≠ 1")} : ${F("1 + q + q² + … + qⁿ = (1 − qⁿ⁺¹)/(1 − q)")}.</p>`)}${REM("Évolutions en pourcentage", `<p>Augmenter de t % revient à multiplier par ${F("1 + t/100")} : une évolution régulière en % donne une suite géométrique.</p>`)}`],
        ["Sens de variation", `${MET("Méthodes", `<ul><li>Étudier le signe de ${F("uₙ₊₁ − uₙ")}.</li><li>Si tous les termes sont positifs, comparer ${F("uₙ₊₁ / uₙ")} à 1.</li><li>Si ${F("uₙ = f(n)")}, utiliser les variations de f sur [0 ; +∞[.</li></ul>`)}<p>Notion intuitive de limite : par exemple ${F("qⁿ")} tend vers 0 si ${F("0 < q < 1")} et vers +∞ si ${F("q > 1")}.</p>`],
      ],
      ex: [
        [`(uₙ) est arithmétique, ${F("u₃ = 7")} et ${F("u₁₀ = 28")}. Trouver r et ${F("u₀")}.`, `<p>${F("u₁₀ = u₃ + 7r")} ⇒ ${F("28 = 7 + 7r")} ⇒ ${F("r = 3")}. ${F("u₀ = u₃ − 3r = 7 − 9 = −2")}.</p>`],
        [`Un capital de 1 000 € placé à 3 % par an. Exprimer ${F("Cₙ")} et calculer la somme des capitaux sur 5 ans.`, `<p>${F("Cₙ = 1000 × 1,03ⁿ")}, suite géométrique de raison 1,03.</p><p>${F("C₀ + … + C₄ = 1000 × (1 − 1,03⁵)/(1 − 1,03) ≈ 5 309,14 €")}.</p>`],
        [`Étudier les variations de ${F("uₙ = n² − 4n")}.`, `<p>${F("uₙ₊₁ − uₙ = (n+1)² − 4(n+1) − n² + 4n = 2n − 3")}. Négatif pour n = 0 et n = 1, positif dès n ≥ 2 : la suite décroît jusqu'à ${F("u₂")} puis croît.</p>`],
      ],
      exo: [
        [`Calculer ${F("S = 1 + 2 + … + 100")}.`, `<p>${F("S = 100 × 101 / 2 = 5050")}.</p>`, 1],
        [`(vₙ) géométrique de raison 2 avec ${F("v₀ = 3")}. Calculer ${F("v₅")} et ${F("v₀ + v₁ + … + v₅")}.`, `<p>${F("v₅ = 3 × 2⁵ = 96")}. Somme : ${F("3 × (1 − 2⁶)/(1 − 2) = 3 × 63 = 189")}.</p>`, 1],
        [`On pose ${F("u₀ = 1")} et ${F("uₙ₊₁ = 2uₙ + 3")}. On définit ${F("vₙ = uₙ + 3")}. Montrer que (vₙ) est géométrique et en déduire ${F("uₙ")}.`, `<p>${F("vₙ₊₁ = uₙ₊₁ + 3 = 2uₙ + 6 = 2(uₙ + 3) = 2vₙ")} : géométrique de raison 2, ${F("v₀ = 4")}.</p><p>${F("vₙ = 4 × 2ⁿ")}, donc ${F("uₙ = 4 × 2ⁿ − 3")}.</p>`, 3],
        [`Écrire une fonction Python qui renvoie le premier rang n tel que ${F("1000 × 0,9ⁿ < 1")}.`, `<pre><code>def seuil():
    u, n = 1000, 0
    while u &gt;= 1:
        u = u * 0.9
        n = n + 1
    return n   # renvoie 66</code></pre>`, 2],
      ],
      qcm: [
        [`(uₙ) arithmétique, ${F("u₀ = 5")}, r = −2. Alors ${F("u₁₀")} vaut :`, ["−15", "−25", "15", "25"], 0, "u₁₀ = 5 + 10 × (−2) = −15."],
        [`(uₙ) géométrique, ${F("u₀ = 2")}, q = 3. Alors ${F("u₄")} vaut :`, ["162", "54", "24", "486"], 0, "u₄ = 2 × 3⁴ = 2 × 81 = 162."],
        [`Une baisse de 20 % correspond à une multiplication par :`, ["0,8", "0,2", "1,2", "−0,2"], 0, "1 − 20/100 = 0,8."],
        [`La somme ${F("1 + 2 + 4 + … + 2¹⁰")} vaut :`, ["2047", "2048", "1023", "1024"], 0, "(1 − 2¹¹)/(1 − 2) = 2¹¹ − 1 = 2047."],
        [`Si ${F("uₙ₊₁ − uₙ = −n² − 1")} pour tout n, la suite est :`, ["strictement décroissante", "croissante", "constante", "non monotone"], 0, "La différence est toujours strictement négative."],
      ],
    },
    {
      id: "derivation", t: "Dérivation", d: "Nombre dérivé, tangente, fonctions dérivées, variations et extremums.",
      cours: [
        ["Nombre dérivé et tangente", `${DEF("Taux d'accroissement", `<p>${F("τ(h) = (f(a + h) − f(a)) / h")}. Si ce taux tend vers un réel L quand h tend vers 0, f est dérivable en a et ${F("f′(a) = L")}.</p>`)}${THM("Tangente", `<p>La tangente à la courbe au point d'abscisse a a pour coefficient directeur ${F("f′(a)")} et pour équation ${FB("y = f′(a)(x − a) + f(a)")}</p>`)}`],
        ["Dérivées usuelles", `<table><tr><th>f(x)</th><th>f′(x)</th><th>Validité</th></tr><tr><td>k (constante)</td><td>0</td><td>ℝ</td></tr><tr><td>x</td><td>1</td><td>ℝ</td></tr><tr><td>xⁿ (n entier ≥ 1)</td><td>n xⁿ⁻¹</td><td>ℝ</td></tr><tr><td>1/x</td><td>−1/x²</td><td>ℝ*</td></tr><tr><td>√x</td><td>1/(2√x)</td><td>]0 ; +∞[</td></tr><tr><td>eˣ</td><td>eˣ</td><td>ℝ</td></tr><tr><td>cos x</td><td>−sin x</td><td>ℝ</td></tr><tr><td>sin x</td><td>cos x</td><td>ℝ</td></tr></table>`],
        ["Opérations", `<table><tr><th>Fonction</th><th>Dérivée</th></tr><tr><td>u + v</td><td>u′ + v′</td></tr><tr><td>k u</td><td>k u′</td></tr><tr><td>u v</td><td>u′v + uv′</td></tr><tr><td>1/v</td><td>−v′/v²</td></tr><tr><td>u/v</td><td>(u′v − uv′)/v²</td></tr><tr><td>g(ax + b)</td><td>a g′(ax + b)</td></tr></table>`],
        ["Variations et extremums", `${THM("Lien signe / variations", `<p>Sur un intervalle I : si ${F("f′ ≥ 0")} alors f est croissante ; si ${F("f′ ≤ 0")} alors f est décroissante ; si ${F("f′ = 0")} alors f est constante.</p>`)}${THM("Extremum local", `<p>Si f′ s'annule <b>en changeant de signe</b> en a, f admet un extremum local en a.</p>`)}${MET("Étudier une fonction", `<ol><li>Calculer f′(x).</li><li>Étudier son signe (factoriser, trinôme…).</li><li>Dresser le tableau de variations avec les valeurs aux bornes et aux extremums.</li></ol>`)}`],
      ],
      ex: [
        [`f(x) = x³ − 3x + 1. Étudier ses variations sur ℝ.`, `<p>${F("f′(x) = 3x² − 3 = 3(x − 1)(x + 1)")}. Positive sur ]−∞ ; −1] et [1 ; +∞[, négative sur [−1 ; 1].</p><p>f croît jusqu'au maximum local ${F("f(−1) = 3")}, décroît jusqu'au minimum local ${F("f(1) = −1")}, puis croît.</p>`],
        [`Équation de la tangente à ${F("f(x) = x²")} en a = 3.`, `<p>${F("f(3) = 9")}, ${F("f′(x) = 2x")} donc ${F("f′(3) = 6")}. ${F("y = 6(x − 3) + 9 = 6x − 9")}.</p>`],
        [`Dériver ${F("g(x) = (2x + 1)/(x − 3)")} sur ℝ∖{3}.`, `<p>u = 2x + 1, v = x − 3. ${F("g′(x) = (2(x − 3) − (2x + 1))/(x − 3)² = −7/(x − 3)²")}. g est décroissante sur chaque intervalle.</p>`],
      ],
      exo: [
        [`Dériver ${F("f(x) = 4x³ − 5x² + 7x − 2")}.`, `<p>${F("f′(x) = 12x² − 10x + 7")}.</p>`, 1],
        [`Dériver ${F("h(x) = x√x")} sur ]0 ; +∞[.`, `<p>${F("h′(x) = √x + x × 1/(2√x) = √x + √x/2 = (3/2)√x")}.</p>`, 2],
        [`Un fabricant produit x objets (0 ≤ x ≤ 60) avec un bénéfice ${F("B(x) = −x² + 80x − 700")}. Quelle production maximise le bénéfice ?`, `<p>${F("B′(x) = −2x + 80")}, nulle pour x = 40, positive avant, négative après. Maximum en x = 40 : ${F("B(40) = −1600 + 3200 − 700 = 900")}.</p>`, 2],
        [`Montrer que pour tout x &gt; 0, ${F("x + 1/x ≥ 2")}.`, `<p>Soit ${F("f(x) = x + 1/x")}. ${F("f′(x) = 1 − 1/x² = (x² − 1)/x²")}, négative sur ]0 ; 1], positive sur [1 ; +∞[. Minimum ${F("f(1) = 2")}, donc f(x) ≥ 2.</p>`, 3],
      ],
      qcm: [
        [`La dérivée de ${F("x ↦ 5x⁴")} est :`, ["20x³", "5x³", "20x⁴", "4x³"], 0, "(xⁿ)′ = n xⁿ⁻¹, puis ×5."],
        [`Si f′(2) = 3 et f(2) = 1, la tangente en 2 a pour équation :`, ["y = 3x − 5", "y = 3x + 1", "y = x + 3", "y = 3x − 2"], 0, "y = 3(x − 2) + 1 = 3x − 5."],
        [`La dérivée de ${F("1/x")} est :`, ["−1/x²", "1/x²", "ln x", "−1/x"], 0, "Formule usuelle sur ℝ*."],
        [`Si f′ est strictement positive sur I, alors f est sur I :`, ["strictement croissante", "positive", "décroissante", "constante"], 0, "Le signe de la dérivée donne le sens de variation, pas le signe de f."],
        [`La dérivée de ${F("(3x − 1)²")} est :`, ["6(3x − 1)", "2(3x − 1)", "3(3x − 1)²", "18x"], 0, "u² a pour dérivée 2u′u = 2 × 3 × (3x − 1)."],
        [`La dérivée de ${F("x ↦ x eˣ")} est :`, ["(x + 1)eˣ", "eˣ", "x eˣ", "x eˣ⁻¹"], 0, "Produit : 1 × eˣ + x × eˣ."],
      ],
    },
    {
      id: "exponentielle", t: "Fonction exponentielle", d: "Définition par f′ = f, propriétés algébriques, études de fonctions.",
      cours: [
        ["Définition", `${THM("Théorème-définition", `<p>Il existe une unique fonction f dérivable sur ℝ telle que ${F("f′ = f")} et ${F("f(0) = 1")}. C'est la fonction exponentielle, notée exp ou ${F("x ↦ eˣ")}, avec ${F("e = exp(1) ≈ 2,718")}.</p>`)}`],
        ["Propriétés algébriques", `<ul><li>${F("eˣ > 0")} pour tout réel x.</li><li>${F("eᵃ⁺ᵇ = eᵃ × eᵇ")}, ${F("e⁻ᵃ = 1/eᵃ")}, ${F("eᵃ⁻ᵇ = eᵃ/eᵇ")}, ${F("(eᵃ)ⁿ = eⁿᵃ")}.</li><li>${F("eᵃ = eᵇ ⇔ a = b")} et ${F("eᵃ < eᵇ ⇔ a < b")}.</li></ul>${REM("Lien avec les suites", `<p>Pour tout réel a, la suite ${F("uₙ = eⁿᵃ")} est géométrique de raison ${F("eᵃ")}.</p>`)}`],
        ["Étude de la fonction", `<p>exp est strictement croissante sur ℝ (sa dérivée est elle-même, strictement positive). Sa courbe passe par (0 ; 1), la tangente en 0 est ${F("y = x + 1")}, et la courbe est au-dessus de cette tangente.</p>${THM("Dérivée composée", `<p>${F("(e^(ax+b))′ = a e^(ax+b)")}. Ainsi ${F("t ↦ e^(−kt)")} (k &gt; 0) est décroissante : modèle de décroissance radioactive, refroidissement…</p>`)}`],
      ],
      ex: [
        [`Résoudre ${F("e^(2x − 1) = e^(x + 3)")}.`, `<p>Équivaut à ${F("2x − 1 = x + 3")}, soit ${F("x = 4")}.</p>`],
        [`Étudier les variations de ${F("f(x) = (x − 1)eˣ")}.`, `<p>${F("f′(x) = eˣ + (x − 1)eˣ = x eˣ")}, du signe de x. f décroît sur ]−∞ ; 0], croît sur [0 ; +∞[, minimum ${F("f(0) = −1")}.</p>`],
      ],
      exo: [
        [`Simplifier ${F("A = e³ × e⁻⁵ / e⁻⁴")}.`, `<p>${F("A = e^(3 − 5 + 4) = e²")}.</p>`, 1],
        [`Résoudre ${F("e^(x²) ≥ e^(4)")}.`, `<p>${F("x² ≥ 4")} ⇔ ${F("x ≤ −2")} ou ${F("x ≥ 2")}.</p>`, 2],
        [`Résoudre ${F("e^(2x) − 3eˣ + 2 = 0")} (poser X = eˣ).`, `<p>${F("X² − 3X + 2 = 0")} : X = 1 ou X = 2. ${F("eˣ = 1")} donne x = 0 ; ${F("eˣ = 2")} donne x = ln 2 (notion vue en Terminale ; ici on peut répondre « l'unique réel tel que eˣ = 2 »).</p>`, 3],
      ],
      qcm: [
        [`${F("e⁰")} vaut :`, ["1", "0", "e", "non défini"], 0, "Par définition exp(0) = 1."],
        [`La dérivée de ${F("x ↦ e^(3x)")} est :`, ["3e^(3x)", "e^(3x)", "3x e^(3x)", "e³"], 0, "(e^(ax+b))′ = a e^(ax+b)."],
        [`${F("e⁵ × e⁻²")} vaut :`, ["e³", "e⁻¹⁰", "e⁷", "e^(5/2)"], 0, "On additionne les exposants."],
        [`Pour tout réel x, ${F("eˣ")} est :`, ["strictement positif", "positif ou nul", "parfois négatif", "supérieur à 1"], 0, "L'exponentielle ne s'annule jamais et reste positive."],
      ],
    },
    {
      id: "trigo", t: "Fonctions trigonométriques", d: "Cercle trigonométrique, radian, cos et sin, valeurs remarquables, parité et périodicité.",
      cours: [
        ["Cercle trigonométrique et radian", `<p>Le cercle trigonométrique a pour rayon 1 et est orienté dans le sens direct (inverse des aiguilles d'une montre). Un tour complet mesure ${F("2π")} radians, donc ${F("π rad = 180°")}.</p><p>À tout réel x on associe un point M du cercle : ${F("M(cos x ; sin x)")}. On a toujours ${F("cos² x + sin² x = 1")}.</p>`],
        ["Valeurs remarquables", `<table><tr><th>x</th><th>0</th><th>π/6</th><th>π/4</th><th>π/3</th><th>π/2</th><th>π</th></tr><tr><td>cos x</td><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td><td>−1</td></tr><tr><td>sin x</td><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td><td>0</td></tr></table>`],
        ["Propriétés", `<ul><li>${F("cos(−x) = cos x")} : cos est <b>paire</b> ; ${F("sin(−x) = −sin x")} : sin est <b>impaire</b>.</li><li>Périodicité : ${F("cos(x + 2π) = cos x")}, ${F("sin(x + 2π) = sin x")}.</li><li>${F("cos(π − x) = −cos x")}, ${F("sin(π − x) = sin x")}, ${F("cos(π/2 − x) = sin x")}.</li></ul><p>Les courbes sont des sinusoïdes. Sur [0 ; π], cos est décroissante de 1 à −1.</p>`],
      ],
      ex: [
        [`Donner cos(2π/3) et sin(2π/3).`, `<p>${F("2π/3 = π − π/3")}. ${F("cos(2π/3) = −cos(π/3) = −1/2")} et ${F("sin(2π/3) = sin(π/3) = √3/2")}.</p>`],
        [`Résoudre ${F("cos x = 1/2")} sur ]−π ; π].`, `<p>Deux points du cercle ont pour abscisse 1/2 : ${F("x = π/3")} et ${F("x = −π/3")}.</p>`],
      ],
      exo: [
        [`Convertir 135° en radians.`, `<p>${F("135 × π/180 = 3π/4")}.</p>`, 1],
        [`Sachant ${F("sin x = 3/5")} et ${F("x ∈ [π/2 ; π]")}, calculer cos x.`, `<p>${F("cos² x = 1 − 9/25 = 16/25")}. Sur [π/2 ; π], cos x ≤ 0 donc ${F("cos x = −4/5")}.</p>`, 2],
        [`Résoudre ${F("sin x = −√2/2")} sur [0 ; 2π[.`, `<p>${F("x = 5π/4")} ou ${F("x = 7π/4")}.</p>`, 2],
      ],
      qcm: [
        [`cos(π/3) vaut :`, ["1/2", "√3/2", "√2/2", "0"], 0, "Valeur remarquable."],
        [`π/6 radians correspond à :`, ["30°", "60°", "45°", "15°"], 0, "180/6 = 30."],
        [`sin(−π/2) vaut :`, ["−1", "1", "0", "−1/2"], 0, "sin est impaire et sin(π/2) = 1."],
        [`La fonction cosinus est :`, ["paire et 2π-périodique", "impaire", "π-périodique", "croissante sur ℝ"], 0, "cos(−x) = cos x et cos(x + 2π) = cos x."],
      ],
    },
    {
      id: "produit-scalaire", t: "Produit scalaire", d: "Définitions, propriétés, Al-Kashi, orthogonalité.",
      cours: [
        ["Définitions", `${DEF("Avec la norme et l'angle", `<p>${F("u · v = ‖u‖ × ‖v‖ × cos(u, v)")}.</p>`)}${DEF("Avec le projeté orthogonal", `<p>Si H est le projeté orthogonal de C sur (AB) : ${F("AB · AC = AB × AH")} si H est sur la demi-droite [AB), et ${F("−AB × AH")} sinon.</p>`)}${DEF("Dans un repère orthonormé", `<p>${F("u(x ; y) · v(x′ ; y′) = xx′ + yy′")}.</p>`)}`],
        ["Propriétés", `<ul><li>Symétrie et bilinéarité : ${F("u · (v + w) = u · v + u · w")}, ${F("(ku) · v = k(u · v)")}.</li><li>${F("u · u = ‖u‖²")}.</li><li><b>Orthogonalité</b> : ${F("u ⊥ v ⇔ u · v = 0")}.</li><li>Identités : ${F("‖u + v‖² = ‖u‖² + 2u · v + ‖v‖²")}, donc ${F("u · v = ½(‖u + v‖² − ‖u‖² − ‖v‖²)")}.</li></ul>`],
        ["Al-Kashi", `${THM("Théorème d'Al-Kashi", `<p>Dans un triangle ABC avec a = BC, b = AC, c = AB : ${FB("a² = b² + c² − 2bc cos Â")}</p><p>Il généralise le théorème de Pythagore (cas Â = 90°).</p>`)}`],
      ],
      ex: [
        [`u(2 ; −3), v(6 ; 4). Sont-ils orthogonaux ?`, `<p>${F("u · v = 12 − 12 = 0")} : oui.</p>`],
        [`Triangle ABC : AB = 5, AC = 7, Â = 60°. Calculer BC.`, `<p>${F("BC² = 49 + 25 − 2 × 7 × 5 × ½ = 39")}, donc ${F("BC = √39 ≈ 6,24")}.</p>`],
      ],
      exo: [
        [`‖u‖ = 3, ‖v‖ = 4, angle π/3. Calculer u · v.`, `<p>${F("3 × 4 × ½ = 6")}.</p>`, 1],
        [`A(1 ; 2), B(4 ; 3), C(2 ; 5). Calculer ${F("AB · AC")} et en déduire une mesure de l'angle BAC.`, `<p>AB(3 ; 1), AC(1 ; 3). ${F("AB · AC = 3 + 3 = 6")}. ${F("AB = AC = √10")}, donc ${F("cos Â = 6/10 = 0,6")} et ${F("Â ≈ 53,1°")}.</p>`, 2],
        [`Montrer que dans un parallélogramme, ${F("AC² + BD² = 2(AB² + AD²)")}.`, `<p>${F("AC = AB + AD")} et ${F("BD = AD − AB")} (vecteurs). En développant les carrés scalaires, les termes croisés ${F("±2 AB · AD")} s'annulent : ${F("AC² + BD² = 2AB² + 2AD²")}.</p>`, 3],
      ],
      qcm: [
        [`u(1 ; 2) · v(3 ; −1) vaut :`, ["1", "5", "−1", "7"], 0, "1×3 + 2×(−1) = 1."],
        [`Si u · v = 0 avec u et v non nuls, alors :`, ["u et v sont orthogonaux", "u et v sont colinéaires", "u = v", "‖u‖ = ‖v‖"], 0, "Caractérisation de l'orthogonalité."],
        [`u · u est égal à :`, ["‖u‖²", "‖u‖", "0", "2‖u‖"], 0, "Le carré scalaire est le carré de la norme."],
      ],
    },
    {
      id: "geometrie-reperee", t: "Géométrie repérée", d: "Vecteur normal, équations de droites et de cercles, parabole.",
      cours: [
        ["Vecteur normal et droite", `${THM("Équation cartésienne", `<p>Une droite de vecteur normal ${F("n(a ; b)")} a une équation de la forme ${F("ax + by + c = 0")}. Un vecteur directeur est alors ${F("u(−b ; a)")}.</p>`)}${MET("Trouver l'équation", `<p>M(x ; y) appartient à la droite passant par A et de normal n ⇔ ${F("AM · n = 0")}.</p>`)}`],
        ["Cercle", `${THM("Équation d'un cercle", `<p>Le cercle de centre ${F("Ω(a ; b)")} et de rayon r a pour équation ${FB("(x − a)² + (y − b)² = r²")}</p>`)}<p>Le cercle de diamètre [AB] est l'ensemble des M tels que ${F("MA · MB = 0")}.</p>${MET("Reconnaître un cercle", `<p>Partir de ${F("x² + y² − 4x + 6y − 3 = 0")} : on complète les carrés, ${F("(x − 2)² − 4 + (y + 3)² − 9 − 3 = 0")}, donc ${F("(x − 2)² + (y + 3)² = 16")} : centre (2 ; −3), rayon 4.</p>`)}`],
        ["Projeté orthogonal et distance", `<p>Le projeté orthogonal H d'un point A sur une droite d est le point de d tel que (AH) ⊥ d. La distance de A à d est AH, c'est la plus courte distance entre A et un point de d.</p>`],
      ],
      ex: [[`Équation de la droite passant par A(2 ; 1) de vecteur normal n(3 ; −1).`, `<p>${F("3x − y + c = 0")} et A appartient à la droite : ${F("6 − 1 + c = 0")} ⇒ c = −5. ${F("3x − y − 5 = 0")}.</p>`]],
      exo: [
        [`Donner centre et rayon du cercle ${F("x² + y² + 2x − 8 = 0")}.`, `<p>${F("(x + 1)² + y² = 9")} : centre (−1 ; 0), rayon 3.</p>`, 2],
        [`La droite ${F("y = x + 1")} et le cercle ${F("x² + y² = 5")} : points d'intersection ?`, `<p>${F("x² + (x + 1)² = 5")} ⇔ ${F("2x² + 2x − 4 = 0")} ⇔ ${F("x² + x − 2 = 0")} : x = 1 ou x = −2. Points (1 ; 2) et (−2 ; −1).</p>`, 2],
      ],
      qcm: [
        [`Un vecteur normal à ${F("2x − 5y + 1 = 0")} est :`, ["(2 ; −5)", "(5 ; 2)", "(−5 ; 2)", "(1 ; 2)"], 0, "Les coefficients de x et y donnent un vecteur normal."],
        [`Le cercle ${F("(x − 1)² + (y + 2)² = 9")} a pour rayon :`, ["3", "9", "√3", "81"], 0, "r² = 9."],
      ],
    },
    {
      id: "probabilites", t: "Probabilités conditionnelles", d: "Probabilité conditionnelle, arbres pondérés, probabilités totales, indépendance.",
      cours: [
        ["Probabilité conditionnelle", `${DEF("Définition", `<p>Si ${F("P(A) ≠ 0")} : ${F("P<sub>A</sub>(B) = P(A ∩ B) / P(A)")}. On lit « probabilité de B sachant A ».</p>`)}<p>Donc ${F("P(A ∩ B) = P(A) × P<sub>A</sub>(B)")}.</p>`],
        ["Arbres pondérés", `<ul><li>La somme des probabilités issues d'un même nœud vaut 1.</li><li>La probabilité d'un chemin est le produit des probabilités de ses branches.</li><li>La probabilité d'un événement est la somme des probabilités des chemins qui y mènent.</li></ul>${THM("Formule des probabilités totales", `<p>Si ${F("A₁, …, Aₙ")} forment une partition de l'univers : ${F("P(B) = P(A₁ ∩ B) + … + P(Aₙ ∩ B)")}.</p>`)}`],
        ["Indépendance", `${DEF("Événements indépendants", `<p>A et B sont indépendants si ${F("P(A ∩ B) = P(A) × P(B)")}, c'est-à-dire ${F("P<sub>A</sub>(B) = P(B)")}.</p>`)}<p>Succession de deux épreuves indépendantes : on multiplie les probabilités (arbre de produit).</p>`],
      ],
      ex: [[`Un test détecte une maladie touchant 2 % de la population. Il est positif chez 95 % des malades et chez 3 % des non-malades. Probabilité qu'une personne testée positive soit malade ?`, `<p>M : malade, T : test positif. ${F("P(T) = 0,02 × 0,95 + 0,98 × 0,03 = 0,019 + 0,0294 = 0,0484")}.</p><p>${F("P<sub>T</sub>(M) = 0,019 / 0,0484 ≈ 0,393")}. Moins de 40 % : c'est le paradoxe des faux positifs.</p>`]],
      exo: [
        [`P(A) = 0,4, P<sub>A</sub>(B) = 0,5, P<sub>Ā</sub>(B) = 0,2. Calculer P(B).`, `<p>${F("P(B) = 0,4 × 0,5 + 0,6 × 0,2 = 0,2 + 0,12 = 0,32")}.</p>`, 1],
        [`Avec les données précédentes, calculer ${F("P<sub>B</sub>(A)")}.`, `<p>${F("P<sub>B</sub>(A) = 0,2 / 0,32 = 0,625")}.</p>`, 2],
        [`P(A) = 0,3, P(B) = 0,5, P(A ∪ B) = 0,65. A et B sont-ils indépendants ?`, `<p>${F("P(A ∩ B) = 0,3 + 0,5 − 0,65 = 0,15 = 0,3 × 0,5")} : oui.</p>`, 2],
      ],
      qcm: [
        [`P(A ∩ B) = 0,12 et P(A) = 0,4. Alors ${F("P<sub>A</sub>(B)")} vaut :`, ["0,3", "0,048", "0,52", "0,28"], 0, "0,12 / 0,4 = 0,3."],
        [`Dans un arbre, la somme des probabilités issues d'un nœud vaut :`, ["1", "0", "la probabilité du nœud", "dépend de l'arbre"], 0, "C'est une règle de construction."],
        [`A et B indépendants, P(A) = 0,5, P(B) = 0,6. P(A ∩ B) = ?`, ["0,3", "1,1", "0,1", "0,6"], 0, "Produit des probabilités."],
      ],
    },
    {
      id: "variables-aleatoires", t: "Variables aléatoires", d: "Loi, espérance, variance, écart type.",
      cours: [
        ["Loi de probabilité", `<p>Une variable aléatoire X associe un réel à chaque issue. Sa loi est le tableau des valeurs ${F("xᵢ")} et des probabilités ${F("P(X = xᵢ)")}, de somme 1.</p>`],
        ["Espérance, variance, écart type", `${DEF("Formules", `<p>${F("E(X) = Σ xᵢ P(X = xᵢ)")}<br>${F("V(X) = Σ (xᵢ − E(X))² P(X = xᵢ) = E(X²) − E(X)²")}<br>${F("σ(X) = √V(X)")}</p>`)}${THM("Linéarité", `<p>${F("E(aX + b) = aE(X) + b")} et ${F("V(aX + b) = a²V(X)")}.</p>`)}<p>L'espérance est la moyenne des valeurs sur un grand nombre de répétitions : un jeu est <b>équitable</b> si l'espérance du gain est nulle.</p>`],
      ],
      ex: [[`On lance un dé : on gagne 5 € sur un 6, 1 € sur un 4 ou un 5, on perd 2 € sinon. Le jeu est-il favorable ?`, `<p>${F("E(G) = 5 × 1/6 + 1 × 2/6 − 2 × 3/6 = (5 + 2 − 6)/6 = 1/6 ≈ 0,17 €")}. Légèrement favorable au joueur.</p>`]],
      exo: [
        [`X prend les valeurs 0, 1, 2 avec probabilités 0,5 ; 0,3 ; 0,2. Calculer E(X) et V(X).`, `<p>${F("E(X) = 0,3 + 0,4 = 0,7")}. ${F("E(X²) = 0,3 + 0,8 = 1,1")}. ${F("V(X) = 1,1 − 0,49 = 0,61")}.</p>`, 2],
        [`E(X) = 4 et V(X) = 9. Donner E(2X − 3) et σ(2X − 3).`, `<p>${F("E = 2 × 4 − 3 = 5")}. ${F("V = 4 × 9 = 36")}, donc ${F("σ = 6")}.</p>`, 2],
      ],
      qcm: [
        [`E(3X + 2) si E(X) = 5 :`, ["17", "15", "7", "45"], 0, "3 × 5 + 2 = 17."],
        [`V(−2X) si V(X) = 3 :`, ["12", "−6", "6", "−12"], 0, "V(aX) = a² V(X) = 4 × 3."],
      ],
    },
    {
      id: "python", t: "Algorithmique et Python", d: "Variables, fonctions, boucles, listes, algorithmes du programme.",
      cours: [
        ["Les bases", `<pre><code>def f(x):
    return x**2 - 3*x + 1      # fonction

for i in range(5):             # i = 0, 1, 2, 3, 4
    print(i, f(i))

n = 0
while 2**n &lt; 1000:             # boucle non bornée
    n += 1</code></pre>`],
        ["Listes", `<pre><code>L = [k**2 for k in range(10)]  # liste en compréhension
L.append(100)                   # ajoute un élément
somme = sum(L); taille = len(L)
for x in L:
    print(x)</code></pre>`],
        ["Algorithmes au programme", `<ul><li>Calcul des termes d'une suite, d'une somme, recherche de seuil.</li><li>Méthode de Newton ou dichotomie pour approcher une racine.</li><li>Simulation d'une expérience aléatoire (<code>random()</code>), fréquence d'un événement.</li><li>Méthode d'Euler pour approcher l'exponentielle.</li></ul><pre><code>from random import random
def simulation(N):
    succes = 0
    for _ in range(N):
        if random() &lt; 0.3:
            succes += 1
    return succes / N</code></pre>`],
      ],
      exo: [
        [`Écrire une fonction qui renvoie la liste des n premiers termes de ${F("uₙ₊₁ = 0,5uₙ + 2")}, ${F("u₀ = 10")}.`, `<pre><code>def termes(n):
    u, L = 10, []
    for _ in range(n):
        L.append(u)
        u = 0.5*u + 2
    return L</code></pre>`, 2],
        [`Écrire l'algorithme de Euler pour approcher exp sur [0 ; 1] avec un pas h.`, `<pre><code>def euler(h):
    x, y = 0, 1
    while x &lt; 1:
        y = y + h*y    # car y' = y
        x = x + h
    return y          # proche de e pour h petit</code></pre>`, 3],
      ],
      qcm: [
        [`<code>range(2, 6)</code> produit :`, ["2, 3, 4, 5", "2, 3, 4, 5, 6", "3, 4, 5, 6", "2, 6"], 0, "La borne de fin est exclue."],
        [`Après <code>L = [1, 2]; L.append(3)</code>, <code>len(L)</code> vaut :`, ["3", "2", "6", "4"], 0, "La liste contient 1, 2, 3."],
      ],
    },
  ],
});

P1.add({
  id: "maths-tc", name: "Mathématiques (tronc commun)", short: "Maths TC", group: "commun", voie: "generale", color: ["#64d2ff", "#0a84ff"], glyph: "π", horaire: "1 h 30 / semaine",
  desc: "Enseignement de mathématiques spécifique pour les élèves qui n'ont pas pris la spécialité. Il prépare l'épreuve anticipée de mathématiques : automatismes, proportions et pourcentages, fonctions, statistiques et probabilités.",
  chapters: [
    { id: "pourcentages", t: "Proportions et évolutions", d: "Taux, coefficient multiplicateur, évolutions successives et réciproques.",
      cours: [["L'essentiel", `<ul><li>Proportion : ${F("p = partie / total")}. Proportion de proportion : on multiplie.</li><li>Évolution de t % : coefficient ${F("CM = 1 + t/100")}. Taux : ${F("t = (V<sub>A</sub> − V<sub>D</sub>) / V<sub>D</sub>")}.</li><li>Évolutions successives : on <b>multiplie</b> les coefficients (on n'ajoute pas les taux).</li><li>Évolution réciproque : coefficient ${F("1/CM")}.</li></ul>`]],
      ex: [[`Un prix augmente de 20 % puis baisse de 20 %. Évolution globale ?`, `<p>${F("1,2 × 0,8 = 0,96")} : baisse de 4 %.</p>`]],
      exo: [[`Quelle baisse compense une hausse de 25 % ?`, `<p>${F("1/1,25 = 0,8")} : une baisse de 20 %.</p>`, 2], [`30 % des élèves sont internes et 40 % des internes sont en Première. Proportion d'internes de Première parmi tous les élèves ?`, `<p>${F("0,3 × 0,4 = 0,12")}, soit 12 %.</p>`, 1]],
      qcm: [[`Passer de 80 à 100 correspond à une hausse de :`, ["25 %", "20 %", "80 %", "125 %"], 0, "(100 − 80)/80 = 0,25."], [`Deux hausses de 10 % successives font :`, ["+21 %", "+20 %", "+11 %", "+100 %"], 0, "1,1² = 1,21."]] },
    { id: "fonctions-tc", t: "Fonctions et représentations", d: "Lecture graphique, fonctions affines, carré, inverse, second degré simple.",
      cours: [["Notions clés", `<ul><li>Image : ${F("f(a)")} se lit en ordonnée. Antécédent : on part de l'ordonnée.</li><li>Fonction affine ${F("f(x) = mx + p")} : droite de coefficient directeur m et d'ordonnée à l'origine p. ${F("m = (y<sub>B</sub> − y<sub>A</sub>)/(x<sub>B</sub> − x<sub>A</sub>)")}.</li><li>Fonctions de référence : carré (parabole, décroissante puis croissante), inverse (hyperbole), racine carrée, cube.</li><li>Tableau de signes d'un produit de facteurs affines.</li></ul>`]],
      exo: [[`Déterminer la fonction affine f telle que f(1) = 3 et f(4) = 9.`, `<p>${F("m = (9 − 3)/(4 − 1) = 2")}, ${F("p = 3 − 2 = 1")} : ${F("f(x) = 2x + 1")}.</p>`, 1]],
      qcm: [[`La droite y = −3x + 2 est :`, ["décroissante", "croissante", "horizontale", "passe par l'origine"], 0, "Coefficient directeur négatif."]] },
    { id: "stats-proba-tc", t: "Statistiques et probabilités", d: "Indicateurs, tableaux croisés, probabilités conditionnelles en fréquences.",
      cours: [["L'essentiel", `<ul><li>Moyenne, médiane, quartiles, écart interquartile.</li><li>Tableau croisé d'effectifs : fréquences marginales et conditionnelles.</li><li>Probabilité conditionnelle ${F("P<sub>A</sub>(B)")} lue dans un tableau ou un arbre.</li><li>Simulation et fluctuation d'échantillonnage.</li></ul>`]],
      exo: [[`Sur 200 élèves, 120 font du sport dont 45 en club. Probabilité qu'un sportif soit en club ?`, `<p>${F("45/120 = 0,375")}.</p>`, 1]],
      qcm: [[`La médiane de 3, 7, 8, 10, 15 est :`, ["8", "7", "8,6", "10"], 0, "Valeur centrale de la série ordonnée."]] },
  ],
});

P1.add({
  id: "maths-techno", name: "Mathématiques (voie techno)", short: "Maths techno", group: "commun", voie: "techno", color: ["#5ac8fa", "#5e5ce6"], glyph: "∫", horaire: "3 h / semaine",
  desc: "Enseignement commun de mathématiques de Première technologique, évalué à l'épreuve anticipée : automatismes, suites, fonctions polynômes, dérivation, probabilités et statistiques à deux variables.",
  chapters: [
    { id: "suites-techno", t: "Suites arithmétiques et géométriques", d: "Croissance linéaire et exponentielle.",
      cours: [["Résumé", `<p>Arithmétique : ${F("uₙ = u₀ + nr")} (même écart chaque étape). Géométrique : ${F("uₙ = u₀ × qⁿ")} (même pourcentage d'évolution). Représentation graphique : points alignés pour l'arithmétique, courbe « exponentielle » pour la géométrique.</p>`]],
      exo: [[`Une ville de 20 000 habitants gagne 500 habitants par an. Population dans 8 ans ?`, `<p>${F("20000 + 8 × 500 = 24 000")}.</p>`, 1]],
      qcm: [[`Une hausse de 5 % par an donne une suite :`, ["géométrique de raison 1,05", "arithmétique de raison 5", "géométrique de raison 0,05", "arithmétique de raison 1,05"], 0, "Multiplication par 1,05 chaque année."]] },
    { id: "derivation-techno", t: "Fonctions polynômes et dérivation", d: "Degré 2 et 3, nombre dérivé, tangente, variations.",
      cours: [["Résumé", `<p>${F("(x²)′ = 2x")}, ${F("(x³)′ = 3x²")}. Le signe de la dérivée donne les variations. Une fonction ${F("a(x − x₁)(x − x₂)")} s'annule en x₁ et x₂, et est du signe de a à l'extérieur des racines.</p>`]],
      exo: [[`f(x) = x³ − 12x. Variations ?`, `<p>${F("f′(x) = 3x² − 12 = 3(x − 2)(x + 2)")} : croissante, décroissante sur [−2 ; 2], puis croissante.</p>`, 2]],
      qcm: [[`La dérivée de ${F("2x³")} est :`, ["6x²", "2x²", "6x³", "3x²"], 0, "3 × 2 x²."]] },
    { id: "stats2-techno", t: "Statistiques à deux variables et probabilités", d: "Nuage de points, ajustement affine, tableaux croisés, arbres.",
      cours: [["Résumé", `<p>Nuage de points, point moyen ${F("G(x̄ ; ȳ)")}, droite d'ajustement obtenue à la calculatrice ou au tableur. Probabilités conditionnelles avec tableaux croisés et arbres, variable aléatoire et espérance.</p>`]],
      qcm: [[`Le point moyen d'un nuage a pour coordonnées :`, ["les moyennes des x et des y", "les médianes", "le premier point", "le maximum"], 0, "G(x̄ ; ȳ)."]] },
  ],
});
