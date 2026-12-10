// Rubrique « Bien rédiger » : méthodes pas à pas avec exemples à éviter / à faire.
// Schéma : { titre, intro, etapes: [{ t, html, bad?, good? }], modele: { titre, html }, erreurs: [..], check: [..] }
(() => {
  const cmp = (bad, good) => ({ bad, good });

  P1.rediger = {
    parents: `<ul>
      <li><b>Peu mais souvent</b> : un exercice rédigé en entier chaque jour vaut mieux que trois heures la veille.</li>
      <li><b>Faire relire avec la liste</b> : à la fin de chaque méthode, une liste de vérification permet à votre enfant (ou à vous) de contrôler sa copie point par point, sans être spécialiste.</li>
      <li><b>Comparer avec le modèle</b> : demandez-lui de rédiger l'exercice d'exemple seul, puis de comparer avec la copie modèle.</li>
      <li><b>Valoriser la phrase de conclusion</b> : c'est la partie la plus souvent oubliée et la plus simple à corriger.</li>
      <li><b>Le jour de l'épreuve</b> : on commence par l'exercice qu'on maîtrise le mieux, et on n'abandonne jamais une question entière.</li>
    </ul>`,

    /* ============================ MATHÉMATIQUES ============================ */
    maths: {
      titre: "Rédiger un exercice de mathématiques",
      intro: "Le correcteur ne note pas seulement le bon résultat : il note le raisonnement. Une réponse juste sans justification rapporte peu de points, une démarche claire avec une petite erreur de calcul en rapporte beaucoup. Voici les 7 étapes à suivre pour chaque question.",
      etapes: [
        { t: "Lire tout l'exercice avant de commencer", html: `<p>Lis l'énoncé en entier une première fois. Souligne les <b>données</b> (les nombres, les fonctions, les hypothèses) et entoure <b>ce qui est demandé</b>. Les questions sont souvent liées : la question 2 aide à faire la question 3.</p>`,
          ...cmp(`<p>L'élève lit seulement la question 1, se lance dans les calculs, et ne voit pas que la question 2 lui donnait la forme factorisée dont il avait besoin.</p>`,
            `<p>Énoncé : « Soit f(x) = x² − 4x + 3. 1) Calculer f(0). 2) Montrer que f(x) = (x − 1)(x − 3). 3) En déduire les solutions de f(x) = 0. »</p><p>L'élève remarque tout de suite que la question 3 s'appuie sur la question 2 : il n'aura pas besoin du discriminant.</p>`) },
        { t: "Comprendre le verbe de la consigne", html: `<p>Chaque verbe attend un type de réponse précis :</p>
          <table><tr><th>Verbe</th><th>Ce qu'on attend</th></tr>
          <tr><td><b>Calculer</b></td><td>Les étapes du calcul et le résultat.</td></tr>
          <tr><td><b>Déterminer</b>, <b>trouver</b></td><td>Le résultat avec la méthode utilisée.</td></tr>
          <tr><td><b>Justifier</b>, <b>expliquer</b></td><td>Une phrase qui cite une propriété, une règle ou un calcul.</td></tr>
          <tr><td><b>Montrer que</b>, <b>démontrer</b></td><td>Le résultat est donné : il faut prouver qu'il est vrai, en partant de l'énoncé et en arrivant exactement au résultat écrit.</td></tr>
          <tr><td><b>En déduire</b></td><td>Utiliser obligatoirement le résultat de la question précédente.</td></tr>
          <tr><td><b>Interpréter</b></td><td>Traduire le résultat dans la situation concrète (euros, adhérents, mètres…).</td></tr>
          <tr><td><b>Conjecturer</b></td><td>Proposer ce qui semble vrai d'après un graphique ou un tableau, sans preuve.</td></tr></table>` },
        { t: "Annoncer ce que l'on fait", html: `<p>Commence par une courte phrase qui dit au correcteur quelle méthode tu utilises. Cela montre que tu as compris et guide la lecture.</p>`,
          ...cmp(`<p>Δ = 25<br>x = 2 et x = −1/2</p>`,
            `<p><i>On cherche les solutions de 2x² − 3x − 2 = 0. C'est un trinôme du second degré, on calcule son discriminant.</i></p><p>Δ = b² − 4ac = (−3)² − 4 × 2 × (−2) = 9 + 16 = 25.</p>`) },
        { t: "Écrire la formule avant de remplacer", html: `<p>Écris d'abord la formule ou la propriété du cours, <b>puis</b> remplace par les valeurs. Si tu te trompes dans le calcul, le correcteur voit que la méthode était bonne et te donne une partie des points.</p>`,
          ...cmp(`<p>u₁₀ = 3 + 20 = 23</p>`,
            `<p>(uₙ) est arithmétique de premier terme u₀ = 3 et de raison r = 2, donc pour tout n : uₙ = u₀ + n × r.</p><p>Ainsi u₁₀ = 3 + 10 × 2 = 23.</p>`) },
        { t: "Calculer étape par étape, une ligne à la fois", html: `<p>Une égalité par ligne, alignée. Pas de flèches ni de calculs « au milieu du texte ». Garde les valeurs exactes (fractions, racines) : à l'épreuve anticipée, la calculatrice est interdite.</p>`,
          ...cmp(`<p>x1 = (3−5)/4 = −0,5 → x2 = 2 → S = −0,5 et 2</p>`,
            `<p>Δ &gt; 0, donc l'équation a deux solutions :</p><p>x₁ = (−b − √Δ) / (2a) = (3 − 5) / 4 = −1/2<br>x₂ = (−b + √Δ) / (2a) = (3 + 5) / 4 = 2</p>`) },
        { t: "Vérifier son résultat", html: `<p>Prends 20 secondes pour contrôler : remplace la solution dans l'équation, vérifie l'ordre de grandeur, le signe, l'unité. Une probabilité est entre 0 et 1, une longueur est positive, un prix en hausse est plus grand qu'avant.</p>`,
          ...cmp(`<p>« La probabilité est 1,4. » (impossible, une probabilité ne dépasse jamais 1)</p>`,
            `<p>Vérification au brouillon : 2 × 2² − 3 × 2 − 2 = 8 − 6 − 2 = 0. La solution x = 2 est correcte.</p>`) },
        { t: "Conclure par une phrase", html: `<p>Chaque question se termine par une phrase qui répond <b>exactement</b> à ce qui était demandé, avec l'unité si besoin. C'est la phrase que le correcteur cherche en premier.</p>`,
          ...cmp(`<p>= 220,5</p>`,
            `<p>Au bout de 2 ans, le capital vaut <b>220,50 €</b>.</p><p>L'ensemble des solutions de l'équation est <b>S = { −1/2 ; 2 }</b>.</p>`) },
        { t: "Si tu bloques : admettre et continuer", html: `<p>Ne laisse jamais la suite de l'exercice vide. Si tu n'arrives pas à démontrer un résultat donné dans l'énoncé (« Montrer que… »), écris « J'admets ce résultat » et utilise-le dans les questions suivantes. Elles rapportent leurs points normalement.</p>`,
          ...cmp(`<p>Question 2 non faite, donc questions 3 et 4 laissées vides.</p>`,
            `<p>« En admettant que f(x) = (x − 1)(x − 3) (question 2), on a f(x) = 0 si et seulement si x − 1 = 0 ou x − 3 = 0… »</p>`) },
      ],
      exemple: { titre: "Exemple « Montrer que » : la rédaction qui rapporte tous les points", html: `<p><b>Énoncé</b> : on pose u₀ = 1, uₙ₊₁ = 2uₙ + 3 et vₙ = uₙ + 3. Montrer que (vₙ) est une suite géométrique.</p>
        <div class="cmp"><div class="bad"><b>À éviter</b><p>vₙ₊₁ = 2vₙ donc c'est géométrique.</p><p class="small">Le résultat est affirmé sans être prouvé : 0 point ou presque.</p></div>
        <div class="good"><b>À faire</b><p>Pour tout entier n :<br>vₙ₊₁ = uₙ₊₁ + 3 <span class="note">définition de v</span><br>vₙ₊₁ = 2uₙ + 3 + 3 <span class="note">on remplace uₙ₊₁</span><br>vₙ₊₁ = 2uₙ + 6<br>vₙ₊₁ = 2(uₙ + 3) <span class="note">on factorise</span><br>vₙ₊₁ = 2vₙ</p><p>Donc (vₙ) est une suite géométrique de raison q = 2 et de premier terme v₀ = u₀ + 3 = 4.</p></div></div>` },
      modele: { titre: "Copie modèle commentée", html: `<p class="enonce"><b>Énoncé</b> : soit f(x) = x² − 4x + 3 définie sur ℝ.<br>1) Calculer f(0). 2) Montrer que f(x) = (x − 1)(x − 3). 3) En déduire les solutions de f(x) = 0. 4) Dresser le tableau de signes de f.</p>
        <div class="copie">
          <p><b>1)</b> f(0) = 0² − 4 × 0 + 3 = 3. <span class="note">calcul visible</span><br>Donc <b>f(0) = 3</b>. <span class="note">phrase de conclusion</span></p>
          <p><b>2)</b> On développe le membre de droite : <span class="note">on annonce la méthode</span><br>(x − 1)(x − 3) = x² − 3x − x + 3 = x² − 4x + 3 = f(x).<br>Donc pour tout réel x, <b>f(x) = (x − 1)(x − 3)</b>. <span class="note">on retombe exactement sur le résultat demandé</span></p>
          <p><b>3)</b> D'après la question 2, <span class="note">« en déduire » : on cite la question</span> f(x) = 0 ⇔ (x − 1)(x − 3) = 0.<br>Un produit est nul si et seulement si l'un de ses facteurs est nul : <span class="note">propriété du cours</span><br>x − 1 = 0 ou x − 3 = 0, soit x = 1 ou x = 3.<br>Les solutions sont <b>S = { 1 ; 3 }</b>.</p>
          <p><b>4)</b> f est un trinôme avec a = 1 &gt; 0 : il est positif à l'extérieur des racines et négatif entre elles. <span class="note">justification</span></p>
          <table><tr><th>x</th><td>−∞</td><td></td><td>1</td><td></td><td>3</td><td></td><td>+∞</td></tr><tr><th>x − 1</th><td></td><td>−</td><td>0</td><td>+</td><td></td><td>+</td><td></td></tr><tr><th>x − 3</th><td></td><td>−</td><td></td><td>−</td><td>0</td><td>+</td><td></td></tr><tr><th>f(x)</th><td></td><td>+</td><td>0</td><td>−</td><td>0</td><td>+</td><td></td></tr></table>
        </div>` },
      erreurs: ["Donner un résultat sans calcul ni justification.", "Oublier la phrase de conclusion ou l'unité.", "Écrire « = » entre deux choses qui ne sont pas égales (par exemple entre une équation et sa solution).", "Arrondir trop tôt au lieu de garder la valeur exacte.", "Laisser vide la fin d'un exercice parce qu'une question intermédiaire a bloqué.", "Dans le QCM d'automatismes : ne pas répondre. Une réponse fausse ne fait pas perdre de points, sauf consigne contraire."],
      check: ["J'ai répondu à toutes les questions, même partiellement.", "Chaque question commence par la méthode utilisée.", "J'ai écrit les formules avant de remplacer.", "Chaque question se termine par une phrase de conclusion.", "Les unités sont présentes.", "J'ai vérifié au moins un résultat (remplacement, ordre de grandeur).", "Les numéros des questions sont bien indiqués dans la marge."],
    },

    /* ============================ FRANÇAIS ============================ */
    francais: {
      titre: "Rédiger un commentaire et une dissertation",
      intro: "En français, on ne raconte pas le texte : on explique comment il produit du sens. La méthode est toujours la même : comprendre, relever, problématiser, organiser, rédiger. Les exemples ci-dessous portent sur le poème de Victor Hugo « Demain, dès l'aube… » et sur la pièce de Musset au programme.",
      etapes: [
        { t: "Lire le texte trois fois, crayon en main", html: `<ol><li>Première lecture : de quoi parle le texte ? Quelle impression ?</li><li>Deuxième lecture : qui parle, à qui, quand, où ?</li><li>Troisième lecture : surligne les mots forts, les répétitions, les images, les changements de ton.</li></ol><p>Note aussi le paratexte (titre, auteur, date, chapeau introductif) : il donne souvent la clé.</p>`,
          ...cmp(`<p>« C'est un poème où Hugo va se promener dans la campagne. » (lecture trop rapide)</p>`,
            `<p>« Le poète s'adresse à un “tu” qui l'attend. Au dernier vers, le mot “tombe” révèle que ce “tu” est mort : c'est sa fille Léopoldine. Le poème se relit autrement. »</p>`) },
        { t: "Identifier le texte", html: `<p>Avant toute analyse, réponds à cinq questions : <b>auteur</b>, <b>date</b>, <b>genre</b> (poésie, roman, théâtre, essai), <b>mouvement</b> ou contexte, <b>thème</b> principal. Elles serviront pour l'introduction.</p>`,
          ...cmp(`<p>« C'est un texte de Victor Hugo. »</p>`,
            `<p>Victor Hugo · <i>Les Contemplations</i> (1856) · poème en alexandrins, trois quatrains · romantisme, poésie lyrique · le deuil d'un père.</p>`) },
        { t: "Relever les procédés dans un tableau", html: `<p>Au brouillon, fais un tableau à trois colonnes. C'est le cœur du travail : chaque ligne deviendra une phrase de ta copie.</p>
          <table><tr><th>Citation</th><th>Procédé</th><th>Effet (ce que ça montre)</th></tr>
          <tr><td>« J'irai par la forêt, j'irai par la montagne »</td><td>Parallélisme, futur</td><td>Détermination : rien n'arrêtera le poète.</td></tr>
          <tr><td>« Sans rien voir au dehors, sans entendre aucun bruit »</td><td>Négations, parallélisme</td><td>Il est coupé du monde, enfermé dans sa douleur.</td></tr>
          <tr><td>« le jour pour moi sera comme la nuit »</td><td>Antithèse, comparaison</td><td>Le deuil éteint toute lumière.</td></tr>
          <tr><td>« tombe » à la rime</td><td>Chute, mot mis en valeur</td><td>Révélation : le rendez-vous est une visite au cimetière.</td></tr></table>`,
          ...cmp(`<p>« Il y a une anaphore. » (le procédé est nommé, mais on ne dit ni où, ni à quoi il sert)</p>`,
            `<p>« La répétition de “J'irai” (v. 3) traduit la détermination du poète. »</p>`) },
        { t: "Formuler une problématique", html: `<p>La problématique est <b>la question à laquelle tout ton devoir répond</b>. Elle porte sur ce qui rend le texte original, et commence souvent par « Comment… » ou « En quoi… ».</p>`,
          ...cmp(`<p>« Que raconte ce poème ? »<br>« Quelles sont les figures de style de ce texte ? »</p><p class="small">La première demande un résumé, la seconde un catalogue.</p>`,
            `<p>« Comment ce poème, qui ressemble d'abord à un rendez-vous amoureux, se révèle-t-il un hommage bouleversant à une enfant disparue ? »</p>`) },
        { t: "Construire un plan en deux ou trois parties", html: `<p>Regroupe les lignes de ton tableau par idées. Chaque partie répond à un aspect de la problématique et contient 2 ou 3 sous-parties. Donne un titre clair à chaque partie (au brouillon seulement).</p>`,
          ...cmp(`<p>I. Première strophe<br>II. Deuxième strophe<br>III. Troisième strophe</p><p class="small">Un plan qui suit le texte dans l'ordre mène à la paraphrase. (Ce plan linéaire est réservé à l'explication de l'oral.)</p>`,
            `<p>I. Un départ qui ressemble à un rendez-vous<br>II. Une marche douloureuse, coupée du monde<br>III. La révélation finale : un hommage au-delà de la mort</p>`) },
        { t: "Rédiger l'introduction en quatre temps", html: `<ol><li><b>Amorce</b> : le contexte (auteur, époque, œuvre).</li><li><b>Présentation</b> du texte et de son thème.</li><li><b>Problématique</b>.</li><li><b>Annonce du plan</b>.</li></ol>`,
          ...cmp(`<p>« Dans ce poème, nous allons voir les figures de style. »</p>`,
            `<p>« En 1843, Victor Hugo perd sa fille Léopoldine, noyée dans la Seine à Villequier. Treize ans plus tard, il publie <i>Les Contemplations</i>, recueil marqué par ce deuil. Dans le poème “Demain, dès l'aube…”, le poète annonce un départ vers une personne qui l'attend. Comment ce poème, qui ressemble d'abord à un rendez-vous amoureux, se révèle-t-il un hommage bouleversant à une enfant disparue ? Nous verrons d'abord que le texte se présente comme un rendez-vous, puis qu'il décrit une marche douloureuse, avant d'étudier la révélation finale. »</p>`) },
        { t: "Rédiger un paragraphe : la méthode I-C-P-I", html: `<p>Chaque paragraphe suit le même ordre :</p><ol><li><b>I</b>dée : la phrase qui annonce ce que tu vas montrer.</li><li><b>C</b>itation : courte, entre guillemets, avec le numéro du vers ou de la ligne.</li><li><b>P</b>rocédé : le nom de l'outil d'analyse.</li><li><b>I</b>nterprétation : l'effet produit, ce que cela révèle.</li></ol>`,
          ...cmp(`<p>« Au vers 7, Hugo dit qu'il ne voit rien et qu'il n'entend rien. Ensuite il dit qu'il est seul et qu'il a le dos courbé. Puis il dit que le jour sera comme la nuit. »</p><p class="small">C'est de la paraphrase : on répète le texte avec d'autres mots, sans rien analyser.</p>`,
            `<p>« <span class="tag">Idée</span> Le poète avance sans rien percevoir du monde qui l'entoure. <span class="tag">Citation + procédé</span> Le vers 7 repose sur un parallélisme de deux négations : “Sans rien voir au dehors, sans entendre aucun bruit”. <span class="tag">Interprétation</span> Les sens du poète sont comme éteints : la douleur l'enferme dans ses pensées, et la marche devient un trajet intérieur plus qu'une promenade. »</p>`) },
        { t: "Soigner transitions et conclusion", html: `<p>Une <b>transition</b> (une ou deux phrases) résume la partie finie et annonce la suivante. La <b>conclusion</b> répond à la problématique puis propose une <b>ouverture</b> vers une autre œuvre.</p>`,
          ...cmp(`<p>« Pour conclure, ce poème est beau et triste. »</p>`,
            `<p>« Ainsi, sous l'apparence d'un rendez-vous, Hugo compose un véritable tombeau poétique : la marche, le refus du paysage et le bouquet final font du poème une offrande à Léopoldine. On retrouve cette méditation sur le temps et la perte dans “Le Lac” de Lamartine. »</p>`) },
        { t: "Garder 20 minutes pour se relire", html: `<p>Relis en traquant une seule catégorie d'erreur à la fois : d'abord les accords (sujet-verbe, participes passés), puis les homophones (a/à, et/est, ces/ses), enfin la présentation (titres d'œuvres soulignés à la main, citations entre guillemets).</p>` },
      ],
      exemple: { titre: "Et pour la dissertation ?", html: `<p><b>Sujet</b> : « Dans <i>On ne badine pas avec l'amour</i>, la parole sert-elle davantage à cacher les sentiments qu'à les exprimer ? »</p>
        <ol><li><b>Analyser les mots-clés</b> : « parole » (dialogues, tirades, lettres), « cacher » (mentir, se protéger, manipuler), « exprimer » (avouer, être sincère), « davantage » (le sujet demande de comparer, donc de nuancer).</li>
        <li><b>Problématique</b> : « La parole, chez Musset, est-elle un masque ou un moyen de vérité ? »</li>
        <li><b>Plan dialectique</b> : I. La parole cache (orgueil, manipulation de Rosette). II. Mais elle finit par révéler (aveux, tirade de Perdican). III. Une parole qui engage et qui peut tuer (mort de Rosette).</li>
        <li><b>Paragraphe rédigé</b> :</li></ol>
        <div class="cmp"><div class="bad"><b>À éviter</b><p>« Dans la pièce, les personnages se mentent beaucoup, par exemple Perdican, mais parfois ils disent la vérité. »</p><p class="small">Aucun exemple précis, aucune analyse.</p></div>
        <div class="good"><b>À faire</b><p>« <span class="tag">Argument</span> Pourtant, la parole finit aussi par révéler les sentiments. <span class="tag">Exemple</span> À la fin de l'acte II, Perdican, blessé par Camille, prononce une longue tirade : “tous les hommes sont menteurs, inconstants, faux, bavards, hypocrites, orgueilleux et lâches”, mais il conclut qu'il faut aimer malgré tout. <span class="tag">Analyse</span> L'accumulation d'adjectifs dresse un portrait sévère de l'humanité, mais la chute renverse ce pessimisme : la parole, ici, n'est plus un jeu mais l'expression sincère d'une conviction. <span class="tag">Lien au sujet</span> La parole ne sert donc pas seulement à cacher : elle peut dire le plus vrai. »</p></div></div>` },
      modele: { titre: "Le paragraphe parfait en un coup d'œil", html: `<div class="copie"><p><span class="tag">1. Idée</span> une phrase qui annonce ce que tu montres.</p><p><span class="tag">2. Citation</span> courte, entre guillemets, avec le vers ou la ligne.</p><p><span class="tag">3. Procédé</span> le nom précis : métaphore, anaphore, antithèse, focalisation interne, didascalie…</p><p><span class="tag">4. Interprétation</span> l'effet sur le lecteur et le sens du texte : « cela montre que… », « le poète souligne ainsi… ».</p><p><span class="tag">5. Lien</span> une phrase qui rattache le paragraphe à la problématique.</p></div>` },
      erreurs: ["Paraphraser (raconter le texte) au lieu d'analyser.", "Nommer une figure de style sans expliquer son effet.", "Citer de longs passages : 5 à 10 mots suffisent.", "Oublier la problématique ou ne jamais y répondre.", "Dans la dissertation : des exemples vagues (« dans la pièce, les personnages… ») au lieu d'une scène précise.", "Écrire « je pense que » partout : on argumente sans dire « je »."],
      check: ["Mon introduction contient amorce, présentation, problématique et annonce du plan.", "Chaque paragraphe a une idée, une citation, un procédé et une interprétation.", "Mes citations sont courtes, entre guillemets, avec le numéro de vers ou de ligne.", "Il y a une transition entre chaque partie.", "Ma conclusion répond à la problématique et propose une ouverture.", "J'ai relu les accords, les homophones (a/à, et/est, ces/ses).", "Les titres d'œuvres sont soulignés."],
    },

    /* ============================ PHYSIQUE-CHIMIE ============================ */
    pc: {
      titre: "Rédiger un exercice de physique-chimie",
      intro: "En physique-chimie, une bonne réponse suit toujours le même chemin : on écrit la relation avec des lettres, on l'adapte à la question, puis seulement on remplace par les nombres. Le résultat doit avoir une unité et un nombre raisonnable de chiffres. Voici les étapes, avec des exemples tirés du programme de Première.",
      etapes: [
        { t: "Lire l'énoncé et relever les données", html: `<p>Note à part chaque donnée avec son <b>symbole</b>, sa <b>valeur</b> et son <b>unité</b>. Convertis tout de suite dans les unités du Système international (kg, m, s, mol, L ou m³…).</p>`,
          ...cmp(`<p>« m = 50, h = 2 » (sans unités, la masse est en grammes et le calcul sera faux)</p>`,
            `<p>Données : m = 50 g = 0,050 kg ; h = 2,0 m ; g = 9,8 N/kg.</p>`) },
        { t: "Faire un schéma si la situation s'y prête", html: `<p>Un schéma rapide (objet, forces, trajectoire, montage) aide à comprendre et peut rapporter des points. Représente les vecteurs avec une flèche et un nom.</p>` },
        { t: "Écrire la relation littérale", html: `<p>Écris d'abord la loi ou la formule <b>avec des lettres</b>, en nommant la loi si elle a un nom. C'est souvent la partie la plus valorisée.</p>`,
          ...cmp(`<p>v = √(2 × 9,8 × 2) = 6,3</p>`,
            `<p>Sans frottements, l'énergie mécanique se conserve : E<sub>m</sub>(haut) = E<sub>m</sub>(sol).<br>m g h + 0 = 0 + ½ m v²</p>`) },
        { t: "Isoler la grandeur cherchée", html: `<p>Transforme la relation pour obtenir la grandeur demandée seule d'un côté, <b>toujours avec des lettres</b>. On ne remplace par les nombres qu'à la toute fin.</p>`,
          ...cmp(`<p>On remplace tout de suite : 0,050 × 9,8 × 2 = ½ × 0,050 × v², puis on se perd dans les calculs.</p>`,
            `<p>On simplifie par m : g h = ½ v², donc <b>v = √(2 g h)</b>.</p>`) },
        { t: "Faire l'application numérique", html: `<p>Remplace chaque lettre par sa valeur dans l'unité du SI, puis calcule.</p>`,
          ...cmp(`<p>v = 6,26099</p>`,
            `<p>v = √(2 × 9,8 × 2,0) ≈ 6,3 m/s.</p>`) },
        { t: "Donner l'unité et les bons chiffres significatifs", html: `<p>Un résultat sans unité est faux. Garde autant de chiffres significatifs que la donnée qui en a le moins (en général 2 ou 3).</p>
          <table><tr><th>Écriture</th><th>Chiffres significatifs</th></tr><tr><td>2,0 m</td><td>2</td></tr><tr><td>0,050 kg</td><td>2 (les zéros à gauche ne comptent pas)</td></tr><tr><td>1,50 × 10³ g</td><td>3</td></tr></table>`,
          ...cmp(`<p>c = 0,0833333</p>`,
            `<p>c = 8,3 × 10⁻² mol/L (2 chiffres significatifs, comme les données).</p>`) },
        { t: "Vérifier que le résultat est cohérent", html: `<p>L'ordre de grandeur est-il réaliste ? Une bille lâchée de 2 m n'atteint pas 300 m/s. Une concentration après dilution est plus petite qu'avant. Un rendement est inférieur à 1. Contrôle aussi l'unité avec les unités des données.</p>` },
        { t: "Conclure et, si on le demande, interpréter", html: `<p>Termine par une phrase qui répond à la question. Pour « expliquer » ou « justifier », utilise le vocabulaire du cours (réactif limitant, équivalence, transfert d'énergie…).</p>`,
          ...cmp(`<p>« Le dioxygène. »</p>`,
            `<p>« x<sub>max</sub> = 1,5 mol est obtenu pour le dihydrogène : <b>le dihydrogène est le réactif limitant</b>, il est entièrement consommé en fin de réaction. »</p>`) },
      ],
      exemple: { titre: "Exemple complet : préparer une solution par dilution", html: `<p><b>Énoncé</b> : on dispose d'une solution mère de glucose à C₀ = 0,50 mol/L. On veut préparer V₁ = 100,0 mL de solution fille à C₁ = 0,020 mol/L. Quel volume V₀ de solution mère faut-il prélever ? Décrire le protocole.</p>
        <div class="copie">
          <p><span class="tag">Données</span> C₀ = 0,50 mol/L ; C₁ = 0,020 mol/L ; V₁ = 100,0 mL.</p>
          <p><span class="tag">Loi</span> Au cours d'une dilution, la quantité de matière de soluté se conserve : n₀ = n₁, soit C₀ × V₀ = C₁ × V₁.</p>
          <p><span class="tag">Expression littérale</span> V₀ = C₁ × V₁ / C₀.</p>
          <p><span class="tag">Application numérique</span> V₀ = 0,020 × 100,0 / 0,50 = 4,0 mL.</p>
          <p><span class="tag">Cohérence</span> La solution est diluée 25 fois (0,50 / 0,020 = 25) et 100 / 25 = 4 : le résultat est cohérent.</p>
          <p><span class="tag">Conclusion</span> Il faut prélever <b>4,0 mL</b> de solution mère.</p>
          <p><span class="tag">Protocole</span> Prélever 4,0 mL de solution mère avec une pipette jaugée, les verser dans une fiole jaugée de 100,0 mL, compléter avec de l'eau distillée jusqu'au trait de jauge, boucher et agiter.</p>
        </div>` },
      modele: { titre: "Le schéma de réponse à retenir", html: `<div class="copie"><p><span class="tag">1</span> Données converties en unités SI.</p><p><span class="tag">2</span> Loi nommée et relation littérale.</p><p><span class="tag">3</span> Grandeur isolée, toujours en lettres.</p><p><span class="tag">4</span> Application numérique.</p><p><span class="tag">5</span> Résultat avec unité et chiffres significatifs adaptés.</p><p><span class="tag">6</span> Phrase de conclusion, et vérification de la cohérence.</p></div>` },
      erreurs: ["Oublier l'unité du résultat ou la mettre fausse.", "Remplacer par les nombres avant d'avoir isolé la grandeur.", "Ne pas convertir (grammes au lieu de kilogrammes, mL au lieu de L).", "Recopier tous les chiffres de la calculatrice.", "Répondre « oui » ou « non » à une question « justifier » sans argument.", "Confondre masse et quantité de matière, ou masse et poids."],
      check: ["Toutes les données sont écrites avec leur unité SI.", "J'ai écrit la relation avec des lettres avant de calculer.", "La grandeur cherchée est isolée avant l'application numérique.", "Le résultat a une unité et un nombre raisonnable de chiffres significatifs.", "J'ai vérifié que l'ordre de grandeur est réaliste.", "Chaque question se termine par une phrase de conclusion."],
    },
  };
})();
