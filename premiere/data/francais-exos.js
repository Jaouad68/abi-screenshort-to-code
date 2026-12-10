// Français : exercices corrigés et questions de quiz supplémentaires, liés aux œuvres au programme 2026-2027.
(function () {
  const fr = P1.get("francais");
  if (!fr) return;
  const P = (...l) => l.map((x) => `<p>${x}</p>`).join("");
  const Q = (t, src) => `<div class="enonce"><i>${t}</i>${src ? `<br><span class="muted small">${src}</span>` : ""}</div>`;
  const plan = (items) => `<ol>${items.map((x) => `<li>${x}</li>`).join("")}</ol>`;

  const more = {
    /* ---------------- Poésie ---------------- */
    poesie: {
      exo: [
        [`Combien de syllabes compte ce vers ? Comment s'appelle ce type de vers ? ${Q("Je fais souvent ce rêve étrange et pénétrant", "Verlaine, « Mon rêve familier »")}`,
          P("Je / fais / sou / vent / ce / rê / v(e) é / tran / g(e) et / pé / né / trant : <b>12 syllabes</b>, c'est un <b>alexandrin</b>.",
            "Le « e » muet de « rêve » et de « étrange » ne se prononce pas devant une voyelle : c'est l'<b>élision</b>. En fin de vers, le « e » muet ne compte jamais."), 1],
        [`Observe la strophe : nombre de vers, longueur des vers, disposition des rimes. Quel effet produit-elle ? ${Q("Les sanglots longs<br>Des violons<br>De l'automne<br>Blessent mon cœur<br>D'une langueur<br>Monotone.", "Verlaine, « Chanson d'automne »")}`,
          P("Un <b>sizain</b> (6 vers) de vers très courts, de 4 et 3 syllabes : des vers <b>impairs</b>, que Verlaine aime pour leur musique.",
            "Rimes : longs / violons (A A), automne (B), cœur / langueur (C C), monotone (B) : disposition <b>AABCCB</b>.",
            "Effet : les sons nasals [on] et [an] et les vers courts imitent la plainte lente du violon. La forme traduit la mélancolie."), 1],
        [`Identifie la figure de style dans chaque vers. ${Q("a) Le Poète est semblable au prince des nuées<br>b) La Nature est un temple où de vivants piliers<br>c) Ô temps ! suspends ton vol", "a) Baudelaire, « L'Albatros » ; b) Baudelaire, « Correspondances » ; c) Lamartine, « Le Lac »")}`,
          P("a) <b>Comparaison</b> : un outil de comparaison (« semblable à ») rapproche le poète de l'albatros, « prince des nuées ».",
            "b) <b>Métaphore</b> : la nature est assimilée à un temple sans outil de comparaison ; les arbres deviennent des « piliers » vivants.",
            "c) <b>Apostrophe</b> (« Ô temps ! ») et <b>personnification</b> : le temps a un « vol » et le poète lui donne un ordre."), 2],
        [`Dans « Ma Bohème » (<i>Cahier de Douai</i>), Rimbaud écrit : ${Q("Je m'en allais, les poings dans mes poches crevées ;<br>Mon paletot aussi devenait idéal ;<br>[…] Mon auberge était à la Grande-Ourse.")} Quelle image le poète donne-t-il de lui-même ? Quel lien avec le parcours « émancipations créatrices » ?`,
          P("Le poète se peint en <b>vagabond libre</b> : il part à pied, pauvre (« poches crevées »), et dort à la belle étoile (« Mon auberge était à la Grande-Ourse », métaphore).",
            "Il y a de l'<b>humour</b> : « idéal » signifie à la fois parfait et usé jusqu'à n'être plus qu'une idée de manteau.",
            "Lien avec le parcours : le jeune Rimbaud s'émancipe de la famille et de la société, et en même temps de la poésie sage : ton familier, détails concrets, sonnet traité avec liberté."), 2],
        [`<i>La rage de l'expression</i> de Francis Ponge publie des notes, des brouillons et plusieurs versions d'un même texte (« La guêpe », « Le mimosa », « Le carnet du bois de pins »). Pourquoi ce choix correspond-il au parcours « dans l'atelier du poète » ?`,
          P("Ponge ne montre pas seulement le poème fini : il montre le <b>travail d'écriture</b>, ses essais, ses ratures, ses recommencements.",
            "Il cherche le mot <b>exact</b> pour dire une chose simple (une guêpe, une fleur, un bois) sans tomber dans les clichés poétiques.",
            "Le lecteur entre donc dans l'atelier : la poésie apparaît comme une recherche, un combat avec la langue, d'où le mot « rage » du titre."), 2],
        [`Dissertation. Sujet : « Dans le <i>Cahier de Douai</i>, la poésie de Rimbaud est-elle seulement une révolte ? » Propose une problématique et un plan en trois parties.`,
          P("<b>Problématique</b> : la révolte de Rimbaud est-elle seulement un refus, ou devient-elle une manière d'inventer une poésie libre ?",
            plan(["<b>Une poésie de la révolte</b> : contre la guerre (« Le Dormeur du val », « Le Mal »), contre la bourgeoisie (« À la musique »).",
              "<b>Mais aussi une poésie de la liberté joyeuse</b> : la marche et la nature (« Sensation », « Ma Bohème »), l'amour adolescent (« Roman »).",
              "<b>Une émancipation créatrice</b> : le poète invente sa voix, en bousculant le sonnet (enjambements, mots familiers, chutes inattendues)."]),
            "Conseil : dans chaque partie, appuie chaque argument sur un poème précis et une citation courte."), 3],
      ],
      qcm: [
        ["Un vers de 10 syllabes s'appelle :", ["un décasyllabe", "un alexandrin", "un octosyllabe", "un hexasyllabe"], 0, "Déca = dix."],
        ["« Il pleure dans mon cœur / Comme il pleut sur la ville » (Verlaine) : le rapprochement de « pleure » et « pleut » est :", ["un jeu sur des mots aux sons proches (paronomase)", "une anaphore", "une antithèse", "une hyperbole"], 0, "Deux mots de sens différents mais de sonorités proches : le cœur pleure comme le ciel."],
      ],
    },

    /* ---------------- Littérature d'idées ---------------- */
    idees: {
      exo: [
        [`Identifie le type d'argument utilisé dans chaque phrase. ${Q("a) Comme le dit Montaigne, chacun appelle barbarie ce qui n'est pas de son usage.<br>b) Prenons le cas d'une jeune fille privée d'école : elle restera dépendante toute sa vie.<br>c) Certes, la loi a progressé ; mais l'égalité réelle reste à conquérir.")}`,
          P("a) <b>Argument d'autorité</b> : on s'appuie sur un auteur reconnu.", "b) <b>Exemple</b> (cas particulier) qui illustre l'idée.", "c) <b>Concession</b> (« certes ») suivie d'une <b>réfutation</b> (« mais ») : on admet une idée adverse pour mieux la dépasser."), 1],
        [`Dans <i>Les Caractères</i> (livre VI, « Des biens de fortune »), La Bruyère oppose deux portraits : Giton le riche et Phédon le pauvre. Qu'est-ce qu'un « caractère » et que montre cette opposition ?`,
          P("Un <b>caractère</b> est un portrait bref d'un <b>type humain</b> (le riche, le distrait, le courtisan), souvent sous un nom inventé, qui se termine fréquemment par une chute.",
            "Giton est sûr de lui, parle fort, occupe toute la place ; Phédon se fait petit, s'excuse d'exister. La seule différence entre eux est l'<b>argent</b>.",
            "L'<b>antithèse</b> entre les deux portraits dénonce une société où la fortune décide de la valeur et même du comportement des personnes."), 1],
        [`Dans <i>Gargantua</i>, l'abbaye de Thélème a pour seule règle : « Fais ce que voudras ». Explique cette devise et son lien avec le parcours « rire et savoir ».`,
          P("Thélème est une <b>anti-abbaye</b> : pas de murs, pas d'horaires, hommes et femmes vivent ensemble. Rabelais renverse le monastère de son temps.",
            "La devise ne veut pas dire « fais n'importe quoi » : les Thélémites sont libres, bien nés et <b>bien instruits</b>, donc naturellement portés au bien.",
            "Lien avec le parcours : Rabelais fait rire (exagération, parodie des moines) pour transmettre un idéal humaniste : l'éducation rend l'homme libre."), 2],
        [`Compare ces deux articles. Quel procédé Olympe de Gouges utilise-t-elle et dans quel but ? ${Q("Article 1 (1789) : Les hommes naissent et demeurent libres et égaux en droits.<br>Article 1 (1791) : La femme naît libre et demeure égale à l'homme en droits.")}`,
          P("Olympe de Gouges <b>réécrit</b> la Déclaration de 1789 en gardant sa structure et ses mots : c'est une forme de <b>pastiche</b> ou de détournement.",
            "Elle remplace « les hommes » par « la femme » et ajoute « égale à l'homme » : elle montre que le mot « hommes » de 1789 excluait en fait les femmes.",
            "Le but : réclamer l'égalité réelle des droits, en utilisant le texte le plus solennel de la Révolution contre ses propres oublis. C'est « écrire et combattre pour l'égalité »."), 2],
        [`Repère la thèse et les deux arguments de ce court texte, puis reformule-les en une phrase. ${Q("On croit souvent que lire est une perte de temps pour les jeunes. C'est une erreur. La lecture enrichit le vocabulaire et donne des mots pour penser. Elle permet aussi de vivre d'autres vies et de comprendre ceux qui ne nous ressemblent pas.")}`,
          P("<b>Thèse réfutée</b> : lire serait une perte de temps. <b>Thèse défendue</b> : la lecture est utile aux jeunes.",
            "<b>Argument 1</b> : elle enrichit le vocabulaire et la pensée. <b>Argument 2</b> : elle développe l'ouverture aux autres.",
            "Reformulation : <i>Loin d'être une perte de temps, la lecture aide les jeunes à mieux penser et à mieux comprendre les autres.</i>"), 2],
        [`Dissertation. Sujet : « <i>Les Caractères</i> de La Bruyère ne font-ils que faire rire de la société ? » Propose une problématique et un plan.`,
          P("<b>Problématique</b> : le rire de La Bruyère est-il une fin en soi, ou un moyen de dénoncer et de faire réfléchir le lecteur ?",
            plan(["<b>Une comédie sociale qui amuse</b> : portraits caricaturaux, noms inventés, chutes ironiques.",
              "<b>Un rire qui dénonce</b> : le pouvoir de l'argent (livre VI), l'hypocrisie de la cour (livre VIII), l'orgueil des grands (livre IX).",
              "<b>Un moraliste qui instruit</b> : derrière les types sociaux, il peint la nature humaine et invite le lecteur à se reconnaître."])), 3],
      ],
      qcm: [
        ["Un apologue est :", ["un court récit qui transmet une leçon", "un long essai philosophique", "un poème lyrique", "une lettre officielle"], 0, "Fable, conte philosophique, utopie…"],
        ["« Certes… mais… » introduit :", ["une concession suivie d'une réfutation", "une cause", "une conséquence", "un exemple"], 0, "On admet puis on s'oppose."],
      ],
    },

    /* ---------------- Roman ---------------- */
    roman: {
      exo: [
        [`Quelle est la focalisation dans chacun de ces passages ? ${Q("a) Paul ouvrit la porte. Il avait peur : et si elle ne l'attendait plus ?<br>b) Un homme entra, posa son chapeau et s'assit sans dire un mot.<br>c) Paul ignorait que Marie, à l'autre bout de la ville, venait de prendre sa décision.")}`,
          P("a) <b>Interne</b> : on accède aux pensées de Paul.", "b) <b>Externe</b> : on voit seulement les gestes, comme une caméra, sans connaître les pensées.", "c) <b>Zéro</b> (narrateur omniscient) : le narrateur sait ce que Paul ignore et ce qui se passe ailleurs."), 1],
        [`Explique l'emploi des temps : ${Q("Il pleuvait depuis le matin. Les rues étaient désertes. Soudain, la porte s'ouvrit.")}`,
          P("<b>Imparfait</b> (pleuvait, étaient) : arrière-plan, description, action qui dure.", "<b>Passé simple</b> (s'ouvrit) : premier plan, action soudaine et ponctuelle qui fait avancer le récit, renforcée par « Soudain »."), 1],
        [`Transforme au discours indirect : ${Q("« Je partirai demain et je t'écrirai », dit-il à sa sœur.")}`,
          P("<i>Il dit à sa sœur qu'il partirait le lendemain et qu'il lui écrirait.</i>",
            "Changements : guillemets supprimés, subordonnée introduite par « que », pronoms (je → il, te → lui), temps (futur → conditionnel, car le verbe introducteur est au passé), repères (demain → le lendemain)."), 2],
        [`Dans <i>Pot-Bouille</i>, Zola situe presque toute l'action dans un immeuble bourgeois de la rue de Choiseul, où arrive le jeune Octave Mouret. Pourquoi ce lieu sert-il le parcours « dévoiler les rouages de la société » ?`,
          P("L'immeuble a une <b>façade</b> respectable : escalier solennel, silence, apparences de vertu. Mais derrière les portes : adultères, mariages arrangés pour l'argent (les Josserand cherchent à marier leurs filles), mensonges.",
            "Chaque étage montre une famille : l'immeuble devient une <b>coupe</b> de la bourgeoisie, comme dans une expérience naturaliste.",
            "Zola « dévoile » donc les rouages cachés : l'argent, le désir et l'hypocrisie qui font fonctionner cette société."), 2],
        [`Dans <i>Pluie et vent sur Télumée Miracle</i> de Simone Schwarz-Bart, Télumée est élevée par sa grand-mère, Reine Sans Nom. Que lui transmet-elle ? Pourquoi est-ce important dans le roman ?`,
          P("Reine Sans Nom transmet à Télumée la <b>force de rester debout</b> malgré la misère, les malheurs et la violence, dans la Guadeloupe d'après l'esclavage.",
            "Le roman suit une <b>lignée de femmes</b> : chacune hérite du courage et de la dignité de la précédente.",
            "C'est un roman de la transmission et de la résistance : la parole, les histoires et les gestes des anciennes aident à survivre. Vérifie avec ton professeur le parcours associé dans ton descriptif."), 2],
        [`Commentaire. Rédige l'introduction d'un commentaire sur la scène où Lancelot hésite avant de monter dans la charrette (<i>Le Chevalier de la charrette</i>, Chrétien de Troyes).`,
          `<div class="copie">${P("<b>Amorce</b> : Au XIIe siècle, Chrétien de Troyes invente avec les romans de la Table ronde un nouveau modèle d'amour, l'amour courtois.",
            "<b>Présentation</b> : Dans <i>Le Chevalier de la charrette</i>, Lancelot, parti délivrer la reine Guenièvre, doit monter dans une charrette réservée aux criminels pour suivre sa trace.",
            "<b>Problématique</b> : Comment cette courte hésitation révèle-t-elle la valeur de l'amour courtois ?",
            "<b>Annonce du plan</b> : Nous verrons d'abord le conflit entre l'honneur du chevalier et l'amour, puis comment l'humiliation devient une preuve d'amour.")}</div>`, 3],
      ],
      qcm: [
        ["Dans un récit au passé, l'imparfait sert surtout à :", ["décrire et poser l'arrière-plan", "raconter les actions soudaines", "exprimer un ordre", "parler du futur"], 0, "Le passé simple sert au premier plan."],
        ["Le réalisme au XIXe siècle cherche à :", ["représenter fidèlement la société", "exprimer les rêves du poète", "imiter les Anciens", "raconter des exploits merveilleux"], 0, "Balzac, Flaubert, puis Zola."],
      ],
    },

    /* ---------------- Théâtre ---------------- */
    theatre: {
      exo: [
        [`Relie chaque mot à sa définition : monologue, aparté, tirade, stichomythie, didascalie. <br>1. Réplique dite à part, que les autres personnages ne sont pas censés entendre. <br>2. Longue réplique sans interruption. <br>3. Indication de l'auteur sur le jeu, le décor, les gestes. <br>4. Échange rapide de répliques courtes, souvent d'un vers. <br>5. Personnage seul en scène qui parle.`,
          P("Monologue : 5 ; aparté : 1 ; tirade : 2 ; stichomythie : 4 ; didascalie : 3."), 1],
        [`Dans <i>Le Menteur</i> de Corneille, Dorante invente sans cesse : il se prétend revenu de la guerre, s'invente un mariage, se trompe sur le nom de la jeune fille qu'il aime. Quels types de comique trouve-t-on ?`,
          P("<b>Comique de caractère</b> : Dorante est un menteur compulsif, son défaut le rend ridicule.",
            "<b>Comique de situation</b> : ses mensonges s'enchaînent et se contredisent ; la confusion entre Clarice et Lucrèce crée des quiproquos.",
            "<b>Comique de mots</b> : les répliques de son valet Cliton, qui commente ses inventions avec ironie.",
            "Lien avec le parcours « mensonge et comédie » : le mensonge est le moteur de l'intrigue et le plaisir du spectateur, qui sait la vérité."), 1],
        [`Qu'est-ce que la double énonciation ? Montre-la avec un aparté.`,
          P("Au théâtre, chaque réplique s'adresse à deux destinataires : un <b>personnage</b> sur scène et le <b>spectateur</b> dans la salle.",
            "L'aparté le montre bien : le personnage dit à part ce qu'il pense vraiment. Les autres personnages ne l'entendent pas, mais le public, lui, est mis dans la confidence. Il en sait alors plus que les personnages : c'est l'ironie dramatique."), 2],
        [`Dans <i>On ne badine pas avec l'amour</i>, Perdican dit à Camille : ${Q("Tous les hommes sont menteurs, inconstants, faux, bavards, hypocrites, orgueilleux et lâches […] ; mais il y a au monde une chose sainte et sublime, c'est l'union de deux de ces êtres si imparfaits et si affreux. […] J'ai souffert souvent, je me suis trompé quelquefois, mais j'ai aimé.", "Musset, acte II, scène 5")} Quelle est la thèse de Perdican ? Par quels procédés l'exprime-t-il ?`,
          P("Thèse : malgré les défauts humains et les souffrances, <b>l'amour vaut d'être vécu</b>.",
            "Procédés : une <b>énumération</b> péjorative des défauts humains, puis une forte <b>opposition</b> introduite par « mais » ; le vocabulaire sacré (« chose sainte et sublime ») ; la dernière phrase, au discours direct, qui se termine sur « mais j'ai aimé ».",
            "Il répond ainsi à Camille, qui refuse l'amour par peur d'être trahie : c'est un des « jeux du cœur et de la parole »."), 2],
        [`Dans <i>Pour un oui ou pour un non</i> de Nathalie Sarraute, deux amis, H1 et H2, se brouillent parce que l'un a dit à l'autre « C'est bien… ça », avec une certaine intonation. Pourquoi un si petit détail provoque-t-il une dispute ?`,
          P("Sarraute s'intéresse à ce qui se passe <b>sous les mots</b> : les mouvements intérieurs à peine perceptibles qu'elle appelle les <b>tropismes</b>.",
            "Le « ça », dit avec un ton condescendant, a blessé H2 : il y a entendu du mépris. La dispute porte sur la manière de parler, plus que sur le sens des mots.",
            "Lien avec le parcours « théâtre et dispute » : le langage, qui devrait rapprocher, devient une arme ; la pièce montre la fragilité de l'amitié."), 2],
        [`Dissertation. Sujet : « Dans <i>On ne badine pas avec l'amour</i>, la parole sert-elle à aimer ou à blesser ? » Problématique et plan.`,
          P("<b>Problématique</b> : comment, chez Musset, la parole amoureuse se transforme-t-elle en arme, au point de causer la mort ?",
            plan(["<b>La parole pour aimer</b> : déclarations de Perdican, souvenirs d'enfance, lyrisme de la tirade « mais j'ai aimé ».",
              "<b>La parole pour blesser</b> : l'orgueil de Camille et Perdican, le jeu cruel avec Rosette, utilisée pour rendre Camille jalouse.",
              "<b>Une parole tragique</b> : on ne badine pas impunément ; le jeu verbal mène à la mort de Rosette, la comédie bascule en drame."])), 3],
      ],
      qcm: [
        ["L'exposition d'une pièce sert à :", ["présenter les personnages et la situation", "dénouer l'intrigue", "faire rire uniquement", "conclure l'action"], 0, "Elle se trouve au début, souvent la première scène."],
        ["Un quiproquo est :", ["un malentendu : on prend une personne ou une chose pour une autre", "une longue réplique", "un personnage seul en scène", "une indication scénique"], 0, "Ressort fréquent du comique de situation."],
      ],
    },

    /* ---------------- Grammaire ---------------- */
    grammaire: {
      exo: [
        [`Donne la nature et la fonction de la proposition soulignée : ${Q("Le livre <u>que tu m'as prêté</u> est passionnant.")}`,
          P("Nature : <b>proposition subordonnée relative</b>, introduite par le pronom relatif « que ».", "Fonction : <b>complément de l'antécédent</b> « livre » (elle précise de quel livre il s'agit)."), 1],
        [`Classe ces interrogations : totale ou partielle ? directe ou indirecte ? ${Q("a) Viendras-tu ce soir ?<br>b) Où as-tu rangé mes clés ?<br>c) Je me demande pourquoi il est parti.")}`,
          P("a) <b>Totale directe</b> : on répond par oui ou non ; inversion du sujet.", "b) <b>Partielle directe</b> : elle porte sur un élément (le lieu), avec le mot interrogatif « où ».", "c) <b>Partielle indirecte</b> : subordonnée interrogative après « je me demande », sans point d'interrogation."), 1],
        [`Relative ou complétive ? ${Q("a) Je crois que tu as raison.<br>b) L'idée que tu défends me plaît.<br>c) L'idée que la Terre tourne fut longtemps refusée.")}`,
          P("a) <b>Complétive</b> : « que » est une conjonction, la proposition est COD de « crois ».",
            "b) <b>Relative</b> : « que » est un pronom relatif, il reprend « l'idée » et il est COD de « défends » (tu défends l'idée).",
            "c) <b>Complétive</b> : « que » ne reprend rien, il n'a pas de fonction dans la subordonnée ; elle développe le contenu du nom « idée » (complément du nom). Astuce : si « que » peut être remplacé par « lequel », c'est un relatif."), 2],
        [`Identifie le type de négation : ${Q("a) Il ne vient pas.<br>b) Il ne vient jamais.<br>c) Personne n'est venu.<br>d) Il n'aime que la musique.")}`,
          P("a) <b>Négation totale</b> (ne… pas).", "b) <b>Négation partielle</b> portant sur le temps (ne… jamais).", "c) <b>Négation partielle</b> portant sur la personne, ici sujet (personne… ne).", "d) <b>Tournure restrictive</b> (ne… que = seulement) : ce n'est pas vraiment une négation, la phrase est affirmative."), 2],
        [`Quelle relation logique exprime chaque subordonnée ? ${Q("a) Bien qu'il soit fatigué, il continue.<br>b) Il fait si froid que le lac a gelé.<br>c) Puisque tu insistes, je viendrai.<br>d) Si tu travailles, tu réussiras.")}`,
          P("a) <b>Concession</b> (bien que + subjonctif).", "b) <b>Conséquence</b> (si… que).", "c) <b>Cause</b> (puisque : cause connue de l'interlocuteur).", "d) <b>Condition</b> / hypothèse (si)."), 2],
        [`Mets ces questions au discours indirect après « Il demande… ». ${Q("a) « Viendras-tu ? »<br>b) « Que veux-tu ? »<br>c) « Qu'est-ce qui te fait peur ? »")}`,
          P("a) <i>Il demande si tu viendras.</i> (interrogation totale → « si »)", "b) <i>Il demande ce que tu veux.</i>", "c) <i>Il demande ce qui te fait peur.</i>", "Dans l'interrogation indirecte : pas d'inversion du sujet, pas de point d'interrogation, « que » et « qu'est-ce que » deviennent « ce que »."), 2],
        [`Analyse la phrase : combien de propositions ? Nature et fonction de chacune. ${Q("Quand la nuit tombe, les enfants qui jouaient dans la rue rentrent chez eux.")}`,
          P("Trois verbes conjugués (tombe, jouaient, rentrent) donc <b>trois propositions</b> :",
            "1. <b>Principale</b> : « les enfants rentrent chez eux ».",
            "2. « Quand la nuit tombe » : <b>subordonnée circonstancielle de temps</b>, complément circonstanciel de temps de « rentrent ».",
            "3. « qui jouaient dans la rue » : <b>subordonnée relative</b>, complément de l'antécédent « enfants »."), 3],
        [`À l'oral, l'examinateur te demande : « Analysez la négation dans la phrase : <i>Je ne suis jamais allé à Paris.</i> » Rédige une réponse de deux minutes.`,
          `<div class="copie">${P("« Cette phrase contient une <b>négation partielle</b>, construite avec deux éléments : l'adverbe « ne », placé devant l'auxiliaire, et l'adverbe « jamais », placé après.",
            "Contrairement à la négation totale « ne… pas », qui nie toute la phrase, « jamais » porte sur le <b>temps</b> : le locuteur dit qu'à aucun moment de sa vie il n'est allé à Paris.",
            "On pourrait l'opposer à la phrase affirmative « Je suis déjà allé à Paris » : « jamais » s'oppose à « déjà ».",
            "Dans le texte, cette négation exprime… (relier au sens du passage étudié). »")}</div>`
            + P("Méthode : identifier, nommer précisément, décrire la construction, puis donner l'<b>effet de sens</b>. C'est ce dernier point qui fait la différence."), 3],
      ],
      qcm: [
        ["Dans « Je sais qu'il viendra », « qu'il viendra » est :", ["une subordonnée complétive COD", "une subordonnée relative", "une subordonnée circonstancielle", "une proposition principale"], 0, "Elle complète le verbe « sais »."],
        ["« Bien que » est suivi :", ["du subjonctif", "de l'indicatif", "de l'infinitif", "du conditionnel"], 0, "Bien qu'il soit…"],
        ["« Je me demande si elle viendra » contient :", ["une interrogation indirecte totale", "une interrogation directe", "une hypothèse", "une négation"], 0, "« si » introduit une question à réponse oui ou non."],
      ],
    },
  };

  fr.chapters.forEach((c) => {
    const x = more[c.id];
    if (!x) return;
    // Exercices rangés du plus facile au plus difficile.
    c.exo = [...(c.exo || []), ...(x.exo || [])].sort((a, b) => (a[2] || 0) - (b[2] || 0));
    c.qcm = [...(c.qcm || []), ...(x.qcm || [])];
  });
})();
