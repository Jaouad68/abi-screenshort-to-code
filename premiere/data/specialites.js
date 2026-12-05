// Autres spécialités de la voie générale.
P1.add({
  id: "nsi", name: "Numérique et sciences informatiques", short: "NSI", group: "spe", color: ["#1d1d1f", "#5e5ce6"], glyph: "</>", horaire: "4 h / semaine",
  desc: "Représentation des données, traitement de données en tables, interactions homme-machine sur le Web, architectures matérielles et systèmes d'exploitation, langages et programmation (Python), algorithmique.",
  chapters: [
    { id: "binaire", t: "Représentation des données : types de base", d: "Binaire, hexadécimal, entiers relatifs, flottants, booléens, texte.",
      cours: [
        ["Bases de numération", `<p>${F("(1011)₂ = 8 + 2 + 1 = 11")}. Hexadécimal : chiffres 0-9 puis A-F ; ${F("(FF)₁₆ = 255")}. Un octet = 8 bits = 256 valeurs.</p>${MET("Décimal vers binaire", `<p>Divisions successives par 2 en notant les restes, lus de bas en haut : 13 → 1101.</p>`)}`],
        ["Entiers relatifs et flottants", `<p><b>Complément à 2</b> sur n bits : pour coder −x, on inverse les bits de x et on ajoute 1. Sur 8 bits : −1 = 11111111, on code de −128 à 127.</p><p>Flottants (norme IEEE 754) : signe, exposant, mantisse. Les calculs sont approchés : <code>0.1 + 0.2 == 0.3</code> renvoie <code>False</code>.</p>`],
        ["Booléens et texte", `<p>Opérateurs <code>and</code>, <code>or</code>, <code>not</code>, tables de vérité, évaluation paresseuse. Texte : ASCII (7 bits), ISO-8859-1, <b>Unicode / UTF-8</b> (1 à 4 octets par caractère).</p>`],
      ],
      exo: [[`Convertir 45 en binaire et en hexadécimal.`, `<p>45 = 32 + 8 + 4 + 1 = (101101)₂ = (2D)₁₆.</p>`, 1], [`Coder −5 en complément à 2 sur 8 bits.`, `<p>5 = 00000101 → inversion 11111010 → +1 → <b>11111011</b>.</p>`, 2]],
      qcm: [["(1111)₂ vaut :", ["15", "16", "11", "4"], 0, "8 + 4 + 2 + 1."], ["(A)₁₆ vaut :", ["10", "11", "16", "1"], 0, "A = 10."], ["Sur 8 bits en complément à 2, le plus petit entier est :", ["−128", "−127", "−256", "0"], 0, "−2⁷."], ["True and False vaut :", ["False", "True", "None", "erreur"], 0, "Le « et » exige les deux vrais."]] },
    { id: "types-construits", t: "Types construits", d: "Tuples, listes (tableaux), dictionnaires.",
      cours: [["En Python", `<pre><code>p = (3, 4)                    # tuple, non modifiable
t = [5, 2, 9]                 # liste, modifiable
t[0] = 1                      # t vaut [1, 2, 9]
carres = [x*x for x in range(5)]
grille = [[0]*3 for _ in range(3)]   # matrice 3x3
d = {"nom": "Ada", "age": 36}   # dictionnaire
for cle, val in d.items():
    print(cle, val)</code></pre>${REM("Piège", `<p><code>[[0]*3]*3</code> crée trois fois la même ligne (alias) : modifier une case modifie toute la colonne.</p>`)}`]],
      exo: [[`Écrire une fonction qui compte les occurrences de chaque lettre d'un mot.`, `<pre><code>def occurrences(mot):
    d = {}
    for c in mot:
        d[c] = d.get(c, 0) + 1
    return d</code></pre>`, 2]],
      qcm: [["Un tuple est :", ["non modifiable", "modifiable", "un dictionnaire", "toujours de taille 2"], 0, "Immuable."], ["len({'a': 1, 'b': 2}) vaut :", ["2", "4", "1", "3"], 0, "Deux clés."]] },
    { id: "tables", t: "Traitement de données en tables", d: "Fichiers CSV, recherche, tri, fusion.",
      cours: [["Données en tables", `<pre><code>import csv
with open("eleves.csv", encoding="utf-8") as f:
    table = list(csv.DictReader(f))
premieres = [e for e in table if e["classe"] == "1G2"]
tries = sorted(table, key=lambda e: int(e["note"]), reverse=True)</code></pre><p>Opérations : sélection de lignes, projection de colonnes, tri selon une clé, fusion de tables sur un attribut commun, détection de doublons.</p>`]],
      qcm: [["sorted(L, reverse=True) trie :", ["par ordre décroissant", "par ordre croissant", "aléatoirement", "sans modifier l'ordre"], 0, "reverse inverse l'ordre."]] },
    { id: "web", t: "Interactions homme-machine sur le Web", d: "HTML, CSS, JavaScript, HTTP, formulaires GET / POST.",
      cours: [["L'essentiel", `<ul><li>HTML structure, CSS met en forme, JavaScript gère les événements côté client (<code>onclick</code>).</li><li>Protocole HTTP : requête / réponse, codes (200, 404, 500). HTTPS chiffre les échanges.</li><li>Formulaires : <b>GET</b> envoie les données dans l'URL, <b>POST</b> dans le corps de la requête (mots de passe).</li><li>Distinction client / serveur ; le serveur peut générer des pages dynamiques (PHP, Python).</li></ul>`]],
      qcm: [["Le code HTTP 404 signifie :", ["ressource introuvable", "succès", "erreur serveur", "redirection"], 0, "Not Found."], ["Pour envoyer un mot de passe, on préfère :", ["POST", "GET", "FTP", "DNS"], 0, "Il n'apparaît pas dans l'URL."]] },
    { id: "architecture", t: "Architectures matérielles et systèmes d'exploitation", d: "Von Neumann, portes logiques, réseau, Linux.",
      cours: [["L'essentiel", `<ul><li>Modèle de <b>von Neumann</b> : unité de commande, UAL, mémoire (programme et données), entrées-sorties, bus.</li><li>Portes logiques ET, OU, NON, XOR ; additionneur.</li><li>Réseaux : modèle en couches, adresses IP, paquets, protocole du bit alterné, routeurs.</li><li>Système d'exploitation : gestion des processus, fichiers, droits. Commandes Linux : <code>ls</code>, <code>cd</code>, <code>mkdir</code>, <code>chmod</code>, <code>cp</code>, <code>rm</code>.</li></ul>`]],
      qcm: [["La commande Linux pour lister un répertoire est :", ["ls", "cd", "rm", "pwd"], 0, "list."], ["Dans le modèle de von Neumann, programme et données sont :", ["dans la même mémoire", "dans des mémoires séparées", "sur disque uniquement", "dans l'UAL"], 0, "C'est sa caractéristique."]] },
    { id: "algorithmique", t: "Algorithmique", d: "Parcours, tris, dichotomie, gloutons, k plus proches voisins.",
      cours: [
        ["Tris", `<pre><code>def tri_selection(t):
    n = len(t)
    for i in range(n - 1):
        m = i
        for j in range(i + 1, n):
            if t[j] &lt; t[m]:
                m = j
        t[i], t[m] = t[m], t[i]

def tri_insertion(t):
    for i in range(1, len(t)):
        x, j = t[i], i
        while j &gt; 0 and t[j-1] &gt; x:
            t[j] = t[j-1]
            j -= 1
        t[j] = x</code></pre><p>Coût quadratique ${F("O(n²)")} dans le pire des cas. Notion d'invariant de boucle et de terminaison (variant).</p>`],
        ["Dichotomie", `<pre><code>def dichotomie(t, x):     # t trié
    g, d = 0, len(t) - 1
    while g &lt;= d:
        m = (g + d) // 2
        if t[m] == x: return m
        if t[m] &lt; x: g = m + 1
        else: d = m - 1
    return -1</code></pre><p>Coût logarithmique ${F("O(log n)")} : pour un million d'éléments, une vingtaine d'étapes.</p>`],
        ["Gloutons et kNN", `<p><b>Algorithme glouton</b> : choix localement optimal à chaque étape (rendu de monnaie : prendre la plus grande pièce possible ; optimal pour le système euro, pas toujours en général).</p><p><b>k plus proches voisins</b> : pour classer un nouvel élément, on cherche les k éléments les plus proches (distance) et on prend la classe majoritaire.</p>`],
      ],
      exo: [[`Rendu de monnaie glouton pour 8 € avec pièces [5, 2, 1].`, `<p>5 (reste 3), 2 (reste 1), 1 : trois pièces [5, 2, 1].</p>`, 1], [`Le glouton est-il optimal avec les pièces [4, 3, 1] pour rendre 6 ?`, `<p>Glouton : 4 + 1 + 1 (3 pièces). Optimal : 3 + 3 (2 pièces). Non, le glouton n'est pas toujours optimal.</p>`, 2]],
      qcm: [["La recherche dichotomique exige un tableau :", ["trié", "de taille paire", "de nombres positifs", "sans doublons"], 0, "Condition indispensable."], ["Le tri par sélection a un coût :", ["quadratique", "linéaire", "logarithmique", "constant"], 0, "Deux boucles imbriquées."]] },
  ],
});

P1.add({
  id: "si", name: "Sciences de l'ingénieur", short: "SI", group: "spe", color: ["#8e8e93", "#0a84ff"], glyph: "⚙", horaire: "4 h / semaine",
  desc: "Créer des produits innovants, analyser les produits existants, modéliser et simuler, expérimenter, communiquer. Une partie de l'horaire est consacrée à un projet.",
  chapters: [
    { id: "systemes", t: "Analyser un système", d: "Besoin, fonctions, chaîne de puissance et chaîne d'information.",
      cours: [["L'essentiel", `<ul><li>Diagrammes SysML : cas d'utilisation, exigences, définition de blocs, blocs internes, états.</li><li><b>Chaîne d'information</b> : acquérir (capteurs), traiter (microcontrôleur), communiquer.</li><li><b>Chaîne de puissance</b> : alimenter, distribuer (variateur), convertir (moteur), transmettre (réducteur), agir.</li><li>Écarts entre performances attendues, mesurées et simulées.</li></ul>`]],
      qcm: [["Un moteur électrique dans la chaîne de puissance :", ["convertit", "acquiert", "distribue", "communique"], 0, "Énergie électrique → mécanique."]] },
    { id: "mecanique", t: "Mécanique et énergie", d: "Statique, cinématique, puissance, rendement.",
      cours: [["L'essentiel", `<p>Principe fondamental de la statique (somme des forces et des moments nulle). Puissance mécanique ${F("P = C × ω")} (rotation) ou ${F("P = F × v")} (translation). Rendement d'une chaîne = produit des rendements. Électricité : ${F("P = U × I")}, loi d'Ohm ${F("U = R I")}.</p>`]],
      qcm: [["Le rendement global de deux éléments de rendement 0,9 et 0,8 est :", ["0,72", "1,7", "0,85", "0,1"], 0, "On multiplie."]] },
    { id: "programmation-si", t: "Information et programmation", d: "Codage, capteurs, microcontrôleurs.",
      cours: [["L'essentiel", `<p>Numérisation d'un signal (CAN, résolution ${F("q = plage / 2ⁿ")}), protocoles de communication (I2C, UART), programmation d'un microcontrôleur (Arduino, micro:bit) en Python ou C : lecture capteur, logique, commande d'actionneur.</p>`]],
      qcm: [["Un CAN 10 bits sur 0-5 V a une résolution d'environ :", ["4,9 mV", "0,5 V", "10 mV", "50 mV"], 0, "5 / 1024."]] },
  ],
});

P1.add({
  id: "llcer", name: "Langues, littératures et cultures étrangères et régionales", short: "LLCER anglais", group: "spe", color: ["#ff375f", "#bf5af2"], glyph: "En", horaire: "4 h / semaine",
  desc: "Contenu centré sur l'anglais (LLCER anglais) : les deux thématiques de Première, « Imaginaires » et « Rencontres », la méthodologie (commentaire, essai, traduction, médiation) et la boîte à outils grammaticale. Si la spécialité est abandonnée en fin de Première, elle est évaluée en contrôle continu ; si elle est gardée, elle donne lieu à une épreuve écrite et orale en Terminale.",
  chapters: [
    { id: "imaginaires", t: "Imaginaires", d: "Imagination créatrice, utopies et dystopies, imaginaires effrayants.",
      cours: [
        ["Imagination créatrice et visionnaire", `<p>Les poètes romantiques anglais placent l'imagination au cœur de la création : <b>William Blake</b> (<i>Songs of Innocence and of Experience</i>, 1789-1794, « The Tyger »), <b>Samuel Taylor Coleridge</b> (« Kubla Khan », <i>The Rime of the Ancient Mariner</i>), <b>William Wordsworth</b> et <b>John Keats</b>. Prolongements : Lewis Carroll (<i>Alice's Adventures in Wonderland</i>, 1865), le surréalisme, la fantasy (Tolkien).</p>`],
        ["Utopies et dystopies", `<p><b>Utopia</b> (Thomas More, 1516) invente le mot : « ou-topos », le lieu de nulle part, et aussi « eu-topos », le lieu du bonheur. La <b>dystopie</b> imagine une société cauchemardesque pour alerter sur le présent :</p><ul><li><b>Aldous Huxley</b>, <i>Brave New World</i> (1932) : bonheur artificiel, conditionnement, « soma ».</li><li><b>George Orwell</b>, <i>Nineteen Eighty-Four</i> (1949) : totalitarisme, Big Brother, novlangue (« Newspeak »), « doublethink ».</li><li><b>Ray Bradbury</b>, <i>Fahrenheit 451</i> (1953) : livres brûlés, écrans omniprésents.</li><li><b>Margaret Atwood</b>, <i>The Handmaid's Tale</i> (1985) : théocratie et contrôle du corps des femmes.</li><li>Séries et films : <i>Black Mirror</i>, <i>The Hunger Games</i>.</li></ul>`],
        ["Imaginaires effrayants", `<p>Le <b>roman gothique</b> naît au XVIIIe siècle (Horace Walpole, <i>The Castle of Otranto</i>, 1764) : châteaux, secrets, surnaturel. Œuvres clés : <b>Mary Shelley</b>, <i>Frankenstein</i> (1818), le créateur dépassé par sa créature ; <b>R. L. Stevenson</b>, <i>Strange Case of Dr Jekyll and Mr Hyde</i> (1886), le double ; <b>Bram Stoker</b>, <i>Dracula</i> (1897) ; <b>Edgar Allan Poe</b>, « The Tell-Tale Heart » (1843). La peur révèle les angoisses d'une époque (science, sexualité, étranger).</p>`],
        ["Vocabulaire utile", `<table><tr><th>Anglais</th><th>Français</th></tr><tr><td>a dystopian society</td><td>une société dystopique</td></tr><tr><td>surveillance, to monitor</td><td>surveillance, surveiller</td></tr><tr><td>a cautionary tale</td><td>un récit d'avertissement</td></tr><tr><td>uncanny, eerie</td><td>inquiétant, étrange</td></tr><tr><td>the double, the alter ego</td><td>le double</td></tr><tr><td>to foreshadow</td><td>annoncer, préfigurer</td></tr></table>`],
      ],
      ex: [[`Why can <i>Nineteen Eighty-Four</i> be called a « cautionary tale »?`, `<p>Because Orwell does not describe a world he wishes for: he exaggerates the totalitarian tendencies of his time (Stalinism, propaganda, surveillance) to <b>warn</b> readers. The novel is a warning about what could happen if freedom of thought disappears.</p>`]],
      exo: [[`Explain in English the difference between a utopia and a dystopia, with one example of each.`, `<p>A utopia is an imaginary ideal society, such as Thomas More's <i>Utopia</i> (1516). A dystopia is an imaginary society where things have gone terribly wrong, such as Orwell's <i>Nineteen Eighty-Four</i>, where the State controls everything people do and think.</p>`, 1], [`In <i>Frankenstein</i>, who is the real monster? Write 5 to 6 sentences.`, `<p>Piste de corrigé : the creature is not born evil; it becomes violent because it is rejected by its creator and by society. Victor Frankenstein abandons the being he has created and refuses to take responsibility. The novel therefore suggests that the real monstrosity lies in Victor's pride and lack of compassion, and it raises questions about the limits of science.</p>`, 2]],
      qcm: [["Who wrote <i>Brave New World</i>?", ["Aldous Huxley", "George Orwell", "H. G. Wells", "Ray Bradbury"], 0, "Published in 1932."], ["« Big Brother is watching you » comes from:", ["Nineteen Eighty-Four", "Fahrenheit 451", "The Handmaid's Tale", "Utopia"], 0, "Orwell, 1949."], ["The Gothic novel typically features:", ["castles, secrets and the supernatural", "space travel", "realistic city life", "comedy of manners"], 0, "Walpole, Shelley, Stoker."], ["« Uncanny » means:", ["étrangement inquiétant", "incroyable", "impossible", "inconnu"], 0, "Freud's « das Unheimliche »."]] },
    { id: "rencontres", t: "Rencontres", d: "L'amour et l'amitié, la relation à l'autre, la confrontation à la différence.",
      cours: [
        ["L'amour et l'amitié", `<p><b>Shakespeare</b> : <i>Romeo and Juliet</i> (vers 1595), amour contrarié par la haine des familles ; ses <i>Sonnets</i> (« Shall I compare thee to a summer's day? », sonnet 18). <b>Jane Austen</b>, <i>Pride and Prejudice</i> (1813) : Elizabeth Bennet et Mr Darcy, mariage et rang social. <b>Emily Brontë</b>, <i>Wuthering Heights</i> (1847) : passion destructrice.</p>`],
        ["La relation à l'autre", `<p>Rencontre de cultures et regard sur l'autre : <b>Daniel Defoe</b>, <i>Robinson Crusoe</i> (1719) et Friday ; <b>Joseph Conrad</b>, <i>Heart of Darkness</i> (1899), critique ambiguë du colonialisme ; <b>E. M. Forster</b>, <i>A Passage to India</i> (1924).</p>`],
        ["La confrontation à la différence", `<p><b>Harper Lee</b>, <i>To Kill a Mockingbird</i> (1960) : racisme dans l'Alabama des années 1930, vu par la jeune Scout ; <b>Chinua Achebe</b>, <i>Things Fall Apart</i> (1958), la colonisation vue par les colonisés ; <b>Toni Morrison</b>, <i>Beloved</i> (1987), mémoire de l'esclavage ; <b>Kazuo Ishiguro</b>, <i>Never Let Me Go</i> (2005).</p>`],
        ["Vocabulaire utile", `<table><tr><th>Anglais</th><th>Français</th></tr><tr><td>to fall in love with</td><td>tomber amoureux de</td></tr><tr><td>star-crossed lovers</td><td>amants maudits</td></tr><tr><td>prejudice, bias</td><td>préjugé</td></tr><tr><td>to stand up for</td><td>défendre</td></tr><tr><td>otherness</td><td>l'altérité</td></tr><tr><td>to overcome differences</td><td>surmonter les différences</td></tr></table>`],
      ],
      exo: [[`What does the title <i>Pride and Prejudice</i> refer to?`, `<p>It refers to the two main flaws of the protagonists: Darcy's <b>pride</b> (he looks down on people of lower rank) and Elizabeth's <b>prejudice</b> (she judges him too quickly). Both must overcome their flaw before they can love each other.</p>`, 1]],
      qcm: [["« Star-crossed lovers » describes:", ["Romeo and Juliet", "Elizabeth and Darcy", "Jekyll and Hyde", "Robinson and Friday"], 0, "Prologue of the play."], ["<i>To Kill a Mockingbird</i> deals mainly with:", ["racism and justice", "space exploration", "royal power", "the Gothic"], 0, "Atticus Finch defends Tom Robinson."], ["Who wrote <i>Things Fall Apart</i>?", ["Chinua Achebe", "Joseph Conrad", "Toni Morrison", "V. S. Naipaul"], 0, "Nigerian author, 1958."]] },
    { id: "methodo", t: "Méthodologie : commenter, argumenter, traduire", d: "Les exercices écrits et oraux de la spécialité.",
      cours: [
        ["Commenter un texte en anglais", `${MET("Les étapes", `<ol><li>Present the document: title, author, date, genre, theme.</li><li>Summarise it briefly (who, what, where, when).</li><li>State the issue: « What is at stake in this passage is… ».</li><li>Analyse with quotations: « The author uses… in order to… », « This shows that… ».</li><li>Conclude and give a personal opinion.</li></ol>`)}`],
        ["Rédiger un essai argumenté", `<p>Structure : introduction (hook + question), deux ou trois paragraphes (topic sentence + example + explanation), conclusion. Connecteurs indispensables : <i>firstly, moreover, furthermore, however, on the other hand, nevertheless, therefore, as a result, to conclude</i>.</p>`],
        ["Traduire", `<ul><li>Lire tout le passage avant de traduire.</li><li>Repérer les temps (le prétérit se traduit souvent par le passé simple dans un récit littéraire).</li><li>Ne pas traduire mot à mot : « He ran out of the room » devient « Il sortit de la pièce en courant ».</li><li>Se méfier des faux amis : <i>actually</i> = en fait, <i>eventually</i> = finalement, <i>sensible</i> = raisonnable.</li></ul>`],
      ],
      ex: [[`Traduire : « She had been waiting for hours when the letter finally arrived. »`, `<p>« Elle attendait depuis des heures lorsque la lettre arriva enfin. » Le past perfect continu (had been waiting) se rend par l'imparfait avec « depuis ».</p>`]],
      exo: [[`Traduire : « He tiptoed into the kitchen. »`, `<p>« Il entra dans la cuisine sur la pointe des pieds. » Le verbe anglais exprime la manière, le français exprime le déplacement (« entrer ») et rejette la manière en complément.</p>`, 2]],
      qcm: [["« Eventually » means:", ["finalement", "éventuellement", "évidemment", "actuellement"], 0, "Faux ami classique."], ["« However » introduces:", ["an opposition", "a consequence", "an example", "a conclusion"], 0, "= cependant."]] },
    { id: "grammar", t: "Boîte à outils grammaticale", d: "Les structures à maîtriser pour bien écrire en anglais.",
      cours: [["L'essentiel", `<table><tr><th>Point</th><th>Exemple</th></tr><tr><td>Present perfect (lien passé-présent)</td><td>She <b>has lived</b> in London for ten years.</td></tr><tr><td>Preterite (action terminée, datée)</td><td>Orwell <b>wrote</b> the novel in 1948.</td></tr><tr><td>Modaux de probabilité</td><td>He <b>must</b> be tired / It <b>might</b> rain.</td></tr><tr><td>Passif</td><td>The book <b>was banned</b> in many countries.</td></tr><tr><td>Discours indirect</td><td>She said that she <b>was</b> afraid.</td></tr><tr><td>Conditionnels</td><td>If I <b>were</b> rich, I <b>would</b> travel.</td></tr><tr><td>Relatives</td><td>The man <b>who</b> created the monster…</td></tr></table>`]],
      qcm: [["« I ___ here since 2020. »", ["have lived", "lived", "am living", "live"], 0, "Since + present perfect."], ["« If I ___ you, I would read it. »", ["were", "am", "will be", "had"], 0, "Second conditional."], ["« The novel ___ in 1949. »", ["was published", "has published", "published", "is publishing"], 0, "Passif au prétérit."]] },
    { id: "llcer-autres", t: "Les autres langues de la spécialité LLCER", d: "Espagnol, allemand, italien, langues régionales…",
      cours: [["Organisation", `<p>La spécialité existe aussi en allemand, espagnol, italien, portugais, chinois, arabe, hébreu, russe et en langues régionales, avec leurs propres thématiques (pour l'espagnol : « Circulations et conflits », « Représentations » ; pour l'allemand : « Le Je et le Nous », « Imaginaires »). Il existe enfin une spécialité distincte, « Anglais, monde contemporain » (AMC), centrée sur l'actualité et la société.</p>`]] },
  ],
});

P1.add({
  id: "llca", name: "Littérature, langues et cultures de l'Antiquité", short: "LLCA", group: "spe", color: ["#c69c6d", "#8e5b34"], glyph: "Ω", horaire: "4 h / semaine",
  desc: "Latin ou grec. Lecture de textes antiques, traduction, civilisation, réception de l'Antiquité dans les arts et la littérature.",
  chapters: [
    { id: "llca-themes", t: "Thèmes de Première", d: "Méditerranée, poésie, humain et divin.",
      cours: [["Les objets d'étude", `<ul><li><b>Méditerranée</b> : voyager, explorer, découvrir (Ulysse, Énée).</li><li><b>Méditerranée</b> : conflits, influences, échanges.</li><li><b>L'homme et l'animal</b>, <b>l'humain et le divin</b> : mythes, métamorphoses (Ovide).</li><li><b>Méditerranée</b> : orateur, rhéteur, sophiste (Cicéron, Démosthène).</li></ul><p>Lecture d'auteurs : Homère, Virgile, Ovide, Cicéron, Sénèque, Hérodote. Travail de traduction et d'étymologie.</p>`]],
      qcm: [["L'Énéide est l'œuvre de :", ["Virgile", "Homère", "Ovide", "Cicéron"], 0, "Épopée latine."]] },
  ],
});

P1.add({
  id: "arts", name: "Arts", short: "Arts", group: "spe", color: ["#ff2d55", "#ff9f0a"], glyph: "✺", horaire: "4 h / semaine",
  desc: "Une spécialité au choix parmi : arts plastiques, cinéma-audiovisuel, danse, histoire des arts, musique, théâtre, arts du cirque. Pratique, culture artistique et projet.",
  chapters: [
    { id: "arts-plastiques", t: "Arts plastiques", d: "La représentation, la figuration, l'œuvre.",
      cours: [["Questionnements", `<ul><li>La représentation et ses langages : dessin, image, figuration et abstraction.</li><li>La matérialité de l'œuvre : matériaux, support, geste.</li><li>La présentation de l'œuvre : espace, spectateur, exposition.</li><li>Repères : Renaissance, impressionnisme, cubisme (Picasso), ready-made (Duchamp), art contemporain.</li></ul>`]],
      qcm: [["La « Fontaine » de 1917 est un ready-made de :", ["Marcel Duchamp", "Picasso", "Matisse", "Warhol"], 0, "Urinoir signé R. Mutt."]] },
    { id: "musique", t: "Musique", d: "Écouter, pratiquer, analyser.",
      cours: [["Champs", `<p>Pratique (interprétation, création), culture (musique savante, populaire, du monde), analyse (forme sonate, thème et variations, rondo). Repères : baroque (Bach), classique (Mozart), romantique (Chopin), XXe (Debussy, jazz, rock, électro).</p>`]] },
    { id: "cinema-theatre-danse", t: "Cinéma, théâtre, danse, histoire des arts, cirque", d: "Les autres enseignements artistiques.",
      cours: [["Aperçu", `<ul><li><b>Cinéma-audiovisuel</b> : plan, cadrage, montage, point de vue ; réalisation de courts métrages.</li><li><b>Théâtre</b> : jeu, mise en scène, scénographie, spectateur.</li><li><b>Danse</b> : corps, espace, temps, énergie ; chorégraphes (Pina Bausch, Merce Cunningham).</li><li><b>Histoire des arts</b> : l'artiste, l'œuvre, le contexte ; architecture, patrimoine.</li><li><b>Arts du cirque</b> : disciplines (acrobatie, jonglerie, aérien), écriture du spectacle.</li></ul>`]],
      qcm: [["Un gros plan au cinéma montre :", ["un visage ou un détail", "un paysage entier", "la salle de cinéma", "le générique"], 0, "Échelle de plan."]] },
  ],
});

P1.add({
  id: "bio-eco", name: "Biologie-écologie", short: "Biologie-écologie", group: "spe", color: ["#34c759", "#a2845e"], glyph: "❦", horaire: "4 h / semaine",
  desc: "Spécialité proposée dans les lycées agricoles. Elle étudie la biodiversité, les écosystèmes, le vivant et les activités humaines, avec des activités de terrain.",
  chapters: [
    { id: "biodiversite", t: "Biodiversité et écosystèmes", d: "Observer, inventorier, comprendre.",
      cours: [["L'essentiel", `<p>Biodiversité génétique, spécifique et écosystémique. Inventaires de terrain (quadrats, transects), clés de détermination. Interactions trophiques, cycles de la matière (carbone, azote). Agroécosystèmes : sols vivants, haies, auxiliaires de culture, pratiques durables.</p>`]],
      qcm: [["Un quadrat sert à :", ["échantillonner une surface", "mesurer la température", "classer les animaux", "doser l'azote"], 0, "Méthode d'inventaire."]] },
    { id: "vivant", t: "Le fonctionnement du vivant", d: "Génétique, nutrition, santé.",
      cours: [["L'essentiel", `<p>Organisation cellulaire, expression des gènes, reproduction des végétaux et des animaux d'élevage, nutrition et santé humaine, relations entre alimentation, agriculture et environnement.</p>`]] },
  ],
});

P1.add({
  id: "eppcs", name: "Éducation physique, pratiques et culture sportives", short: "EPPCS", group: "spe", color: ["#ff453a", "#bf5af2"], glyph: "✪", horaire: "4 h / semaine",
  desc: "Spécialité créée en 2021 : pratique physique approfondie, connaissances scientifiques (physiologie, biomécanique), dimension sociale et culturelle du sport, métiers du sport.",
  chapters: [
    { id: "pratique", t: "Pratiques physiques et santé", d: "Physiologie de l'effort, entraînement.",
      cours: [["L'essentiel", `<ul><li>Filières énergétiques : anaérobie alactique, anaérobie lactique, aérobie.</li><li>Fréquence cardiaque maximale estimée ${F("FCmax ≈ 220 − âge")}, VMA, VO₂max.</li><li>Principes d'entraînement : progressivité, surcompensation, récupération.</li><li>Sport et société : olympisme, inclusion, égalité, éthique et dopage.</li></ul>`]],
      qcm: [["Un sprint de 10 secondes sollicite surtout la filière :", ["anaérobie alactique", "aérobie", "anaérobie lactique", "lipidique"], 0, "Effort très court et intense."]] },
  ],
});
