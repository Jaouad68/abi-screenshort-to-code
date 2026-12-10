// LLCER anglais : exercices corrigés et questions de quiz supplémentaires.
// Les consignes sont en français ou en anglais, comme en classe ; les corrigés donnent des modèles de réponse en anglais.
(function () {
  const ll = P1.get("llcer");
  if (!ll) return;
  const P = (...l) => l.map((x) => `<p>${x}</p>`).join("");
  const Q = (t, src) => `<div class="enonce"><i>${t}</i>${src ? `<br><span class="muted small">${src}</span>` : ""}</div>`;
  const M = (t) => `<div class="copie" lang="en">${t}</div>`;
  const plan = (items) => `<ol>${items.map((x) => `<li>${x}</li>`).join("")}</ol>`;

  const more = {
    /* ---------------- Imaginaires ---------------- */
    imaginaires: {
      exo: [
        [`Match each word with its definition. <br><b>dystopia · cautionary tale · uncanny · to foreshadow · surveillance</b> <br>1. strangely familiar and frightening at the same time <br>2. a story that warns readers about a danger <br>3. close observation of people by an authority <br>4. an imaginary society that is oppressive and frightening <br>5. to give a hint of what will happen later`,
          P("dystopia : 4 · cautionary tale : 2 · uncanny : 1 · to foreshadow : 5 · surveillance : 3.",
            "Astuce : réutilise ces mots dans tes essais, ils font gagner des points de « richesse de la langue »."), 1],
        [`Read the first stanza of « The Tyger ». What does the speaker wonder about? Find one sound effect. ${Q("Tyger Tyger, burning bright,<br>In the forests of the night;<br>What immortal hand or eye,<br>Could frame thy fearful symmetry?", "William Blake, Songs of Experience, 1794")}`,
          M(P("The speaker wonders <b>who could have created</b> such a beautiful but frightening creature. The question remains unanswered: the poem is a series of questions about the Creator.",
            "Sound effects: the <b>alliteration</b> in « burning bright » and « fearful symmetry », and the repetition « Tyger Tyger », which sounds like a chant or a drumbeat.",
            "The tiger becomes a symbol: Blake uses his imagination to ask whether the same God made the gentle lamb (<i>Songs of Innocence</i>) and the fierce tiger.")), 1],
        [`The Party's slogans in <i>Nineteen Eighty-Four</i> are: ${Q("War is peace. Freedom is slavery. Ignorance is strength.", "George Orwell, 1949")} What figure of speech do they use? Why are they frightening?`,
          M(P("Each slogan joins two opposite ideas: it is a <b>paradox</b> (close to an oxymoron).",
            "They illustrate <b>doublethink</b>: the ability to accept two contradictory beliefs at the same time. The Party controls language and thought, so citizens can no longer think logically or rebel.",
            "That is why the novel is a <b>cautionary tale</b>: Orwell warns us that totalitarian regimes manipulate words to manipulate minds.")), 2],
        [`In <i>Strange Case of Dr Jekyll and Mr Hyde</i>, Jekyll writes that ${Q("man is not truly one, but truly two.", "R. L. Stevenson, 1886")} Explain this idea and its link with Victorian society.`,
          M(P("Jekyll means that every human being has <b>two sides</b>: a respectable, moral side and a dark, violent one. His potion separates them, and Hyde is his evil <b>double</b>.",
            "Victorian society valued respectability and self-control in public, but hid vice and violence in private. Jekyll's double life reflects this <b>hypocrisy</b>.",
            "The story is frightening because the monster is not outside: he is inside us.")), 2],
        [`In <i>Frankenstein</i>, the creature tells Victor: ${Q("I was benevolent and good; misery made me a fiend.", "Mary Shelley, 1818")} What does this sentence suggest about the creature and about society?`,
          M(P("The creature says he was <b>born good</b> (« benevolent ») and that he became evil (« a fiend ») because of suffering. The <b>antithesis</b> good / fiend shows his transformation.",
            "His misery comes from <b>rejection</b>: his creator abandoned him and people were terrified by his appearance.",
            "So Mary Shelley suggests that monsters are made, not born: Victor and society are responsible. This links to the theme of the scientist who does not take responsibility for his creation.")), 2],
        [`Essay (150 to 200 words): <b>« Can dystopian fiction help us understand our own world? »</b> Prépare un plan, puis lis le paragraphe modèle.`,
          P("<b>Plan</b> :", plan(["Introduction: hook + definition of dystopia + question.", "Dystopias exaggerate real dangers: surveillance (<i>1984</i>), censorship (<i>Fahrenheit 451</i>).", "They make readers think and act: warnings, debates, vocabulary (« Big Brother », « Orwellian »).", "Limit: they are fiction and can be pessimistic. Conclusion + personal opinion."]),
            "<b>Paragraphe modèle</b> :" + M("<p>Firstly, dystopian novels exaggerate dangers which already exist in our societies. For example, in <i>Nineteen Eighty-Four</i>, Big Brother watches citizens through telescreens. Today, with cameras and social networks, this image of constant surveillance seems surprisingly realistic. Therefore, reading Orwell helps us become aware of how much information we share and who controls it.</p>"),
            "Structure du paragraphe : idée (topic sentence) → exemple précis → explication → lien avec la question."), 3],
      ],
      qcm: [
        ["« Uncanny » means:", ["strangely disturbing", "very funny", "impossible to open", "unknown to everyone"], 0, "Freud's « the uncanny »: familiar and frightening."],
        ["Who wrote <i>Brave New World</i>?", ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Margaret Atwood"], 0, "Published in 1932."],
      ],
    },

    /* ---------------- Rencontres ---------------- */
    rencontres: {
      exo: [
        [`Traduis en anglais en utilisant le vocabulaire du chapitre. <br>a) Ce sont des amants maudits. <br>b) Il a défendu ses amis. <br>c) Elle a surmonté ses préjugés.`,
          M(P("a) They are star-crossed lovers.", "b) He stood up for his friends.", "c) She overcame her prejudices.")) + P("Attention aux verbes irréguliers : stand / stood / stood ; overcome / overcame / overcome."), 1],
        [`Read the first sentence of <i>Pride and Prejudice</i>. Why is it ironic? ${Q("It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.", "Jane Austen, 1813")}`,
          M(P("The sentence sounds like a <b>general, serious truth</b> (« universally acknowledged »), but it is not one at all.",
            "In reality, it is the families with daughters who want a rich husband for them: the sentence <b>reverses</b> the situation. This is Austen's <b>irony</b>.",
            "From the first line, she makes fun of a society where marriage is a question of money and social rank.")), 1],
        [`Read the beginning of Shakespeare's Sonnet 18. What is compared? Why does the poet say the person is « more lovely »? ${Q("Shall I compare thee to a summer's day?<br>Thou art more lovely and more temperate:", "Shakespeare, Sonnet 18")}`,
          M(P("The poet compares the person he loves to <b>a summer's day</b>, but concludes that the person is better: more beautiful and more gentle (« temperate »).",
            "Summer does not last and can be too hot or windy; the beloved's beauty is more balanced.",
            "At the end of the sonnet, the poet says his poem will make this beauty <b>eternal</b>: « So long lives this, and this gives life to thee. » Love and poetry defeat time.")), 2],
        [`The Prologue of <i>Romeo and Juliet</i> calls them « a pair of star-cross'd lovers ». What does this expression mean? What is its effect on the audience?`,
          M(P("« Star-crossed » means that the stars, that is to say <b>fate</b>, are against them: their love is doomed from the start.",
            "The Prologue tells the audience at the beginning that the lovers will die. This is <b>foreshadowing</b>, and it creates <b>dramatic irony</b>: we know the tragic end, the characters do not.",
            "So we watch the play not to discover what happens, but to understand how hatred between the families destroys love.")), 2],
        [`In <i>To Kill a Mockingbird</i>, Atticus tells his daughter Scout that you never really understand a person « until you climb into his skin and walk around in it ». Explain this lesson and its link with the theme « confrontation à la différence ».`,
          M(P("Atticus teaches Scout <b>empathy</b>: to understand someone, you must imagine their life and their point of view.",
            "In the racist Alabama of the 1930s, many white people judge Tom Robinson and Boo Radley without knowing them. Prejudice comes from the refusal to see the world through someone else's eyes.",
            "The novel invites the reader to do the same: to meet the other instead of fearing difference.")), 2],
        [`Essay: <b>« Is love stronger than social barriers? »</b> Write an introduction and a plan, using two works from the course.`,
          P("<b>Introduction modèle</b> :" + M("<p>From Shakespeare to Jane Austen, literature is full of lovers separated by family, money or rank. In <i>Romeo and Juliet</i>, two young people fall in love despite the hatred between their families; in <i>Pride and Prejudice</i>, Elizabeth and Darcy must overcome pride and social differences. But is love really stronger than social barriers?</p>"),
            "<b>Plan</b> :", plan(["Love can overcome barriers: Elizabeth and Darcy change and get married.", "But barriers can also destroy love: Romeo and Juliet die because of their families' feud.", "Literature shows that love changes people and challenges society."])), 3],
      ],
      qcm: [
        ["« Prejudice » means:", ["a negative opinion formed without knowledge", "a legal decision", "a strong friendship", "a kind of love poem"], 0, "Pré-jugé : jugement avant de connaître."],
        ["Who is Elizabeth Bennet's love interest in <i>Pride and Prejudice</i>?", ["Mr Darcy", "Heathcliff", "Mr Rochester", "Romeo"], 0, "Heathcliff : Wuthering Heights ; Rochester : Jane Eyre."],
      ],
    },

    /* ---------------- Méthodologie ---------------- */
    methodo: {
      exo: [
        [`Faux amis : traduis ces mots en français. <br><b>actually · eventually · sensible · library · to pretend · a novel</b>`,
          P("actually : en fait · eventually : finalement · sensible : raisonnable · library : bibliothèque · to pretend : faire semblant · a novel : un roman.",
            "Et l'inverse : « actuellement » se dit <i>currently</i> ; « éventuellement », <i>possibly</i> ; « sensible », <i>sensitive</i> ; une librairie, <i>a bookshop</i>."), 1],
        [`Complete with <b>however, therefore, moreover</b> or <b>for instance</b>. <br>a) Dystopias are pessimistic. ___, they can encourage readers to act. <br>b) Social networks collect our data. ___, they influence what we read. <br>c) Gothic novels are full of doubles. ___, Jekyll and Hyde are two sides of one man. <br>d) Hyde is violent and uncontrolled. ___, he represents Jekyll's dark side.`,
          P("a) However (opposition) · b) Moreover (addition) · c) For instance (exemple) · d) Therefore (conséquence).",
            "Varie les connecteurs dans ta copie : <i>furthermore, nevertheless, as a result, on the other hand, to conclude</i>."), 1],
        [`Traduis en français sans faire de mot à mot : <br>a) She swam across the river. <br>b) The door creaked open. <br>c) He tiptoed out of the room.`,
          P("a) Elle traversa la rivière à la nage.", "b) La porte s'ouvrit en grinçant.", "c) Il sortit de la pièce sur la pointe des pieds.",
            "Principe : en anglais, le verbe dit la <b>manière</b> et la particule dit la <b>direction</b> (across, open, out). En français, c'est l'inverse : le verbe dit la direction (traverser, s'ouvrir, sortir) et un complément dit la manière (à la nage, en grinçant)."), 2],
        [`Traduis ce passage de récit : ${Q("It was raining when she arrived at the station. She took off her wet coat, sat down near the fire and closed her eyes.")}`,
          P("<i>Il pleuvait quand elle arriva à la gare. Elle ôta son manteau mouillé, s'assit près du feu et ferma les yeux.</i>",
            "Le prétérit se traduit par l'<b>imparfait</b> pour le décor (it was raining → il pleuvait) et par le <b>passé simple</b> pour les actions successives (arriva, ôta, s'assit, ferma) : c'est le registre attendu dans un récit littéraire."), 2],
        [`Commentaire : rédige en anglais la présentation d'un extrait du chapitre 1 de <i>Pride and Prejudice</i> (Mr and Mrs Bennet discuss the arrival of a rich young man, Mr Bingley).`,
          M(P("This passage is taken from the first chapter of <i>Pride and Prejudice</i>, a novel written by Jane Austen and published in 1813. In this dialogue, Mrs Bennet tells her husband that a rich young man, Mr Bingley, has just moved into the neighbourhood, and she hopes he will marry one of their five daughters.",
            "What is at stake in this passage is the importance of marriage and money for women in early nineteenth-century England, and the way Austen uses irony to criticise it.",
            "We will first study the contrast between the two characters, then the author's ironic tone.")), 2],
        [`Rédige en anglais un paragraphe argumenté (structure PEEL : Point, Example, Explanation, Link) pour répondre à la question : « Is Victor Frankenstein a hero or a villain? »`,
          M(P("<b>Point</b>: Victor Frankenstein is not a true hero, because he refuses to take responsibility for his creation.",
            "<b>Example</b>: As soon as the creature opens its eyes, Victor runs away in horror and abandons it.",
            "<b>Explanation</b>: Like a parent who leaves a newborn child, he lets the creature face the world alone, and its loneliness turns into violence.",
            "<b>Link</b>: Therefore, even if Victor is brilliant and ambitious, his selfishness makes him partly responsible for the tragedy, which is why he looks more like a villain than a hero.")), 3],
      ],
      qcm: [
        ["« Eventually » means:", ["finalement", "éventuellement", "évidemment", "actuellement"], 0, "Faux ami classique."],
        ["In an essay, a « topic sentence » is:", ["the sentence that gives the main idea of a paragraph", "the title of the essay", "the last sentence of the conclusion", "a quotation"], 0, "Elle ouvre le paragraphe."],
      ],
    },

    /* ---------------- Grammaire ---------------- */
    grammar: {
      ex: [
        [`Present perfect ou prétérit ? « I ___ (see) this film last week. » / « I ___ (never / see) this film. »`,
          P("« I <b>saw</b> this film last week » : prétérit, car l'action est terminée et datée (last week).", "« I <b>have never seen</b> this film » : present perfect, bilan de ma vie jusqu'à maintenant, sans date.")],
      ],
      exo: [
        [`Complete with the present perfect or the preterite. <br>a) I ___ (live) in Lyon since 2020. <br>b) Shakespeare ___ (write) <i>Romeo and Juliet</i> around 1595. <br>c) She ___ (just / finish) her essay. <br>d) When ___ you ___ (start) learning English?`,
          P("a) I <b>have lived</b> (ou have been living) in Lyon since 2020 : action commencée dans le passé et qui dure encore.", "b) Shakespeare <b>wrote</b> : action terminée, datée.", "c) She <b>has just finished</b> : passé tout récent (« just »).", "d) When <b>did</b> you <b>start</b> : question sur un moment précis (when) → prétérit."), 1],
        [`Transforme avec un modal de probabilité (must, may/might, can't). <br>a) I'm sure she is at home. <br>b) Perhaps it will rain tonight. <br>c) I'm sure he isn't lying.`,
          P("a) She <b>must</b> be at home. (quasi-certitude)", "b) It <b>may / might</b> rain tonight. (possibilité)", "c) He <b>can't</b> be lying. (quasi-certitude négative)", "Attention : « must not » ne veut pas dire « ne peut pas être » mais « ne doit pas » (interdiction)."), 1],
        [`Mets au passif. <br>a) Orwell wrote <i>Nineteen Eighty-Four</i> in 1948. <br>b) They are building a new library. <br>c) Someone has stolen my bike.`,
          P("a) <i>Nineteen Eighty-Four</i> <b>was written</b> by Orwell in 1948.", "b) A new library <b>is being built</b>.", "c) My bike <b>has been stolen</b>.", "Méthode : be au temps du verbe actif + participe passé. On garde « by… » seulement si l'agent est important."), 2],
        [`Passe au discours indirect. <br>a) She said: « I am afraid. » <br>b) He asked me: « Where do you live? » <br>c) They said: « We will come tomorrow. »`,
          P("a) She said (that) she <b>was</b> afraid.", "b) He asked me where I <b>lived</b>. (plus d'inversion ni d'auxiliaire do)", "c) They said (that) they <b>would come the next day</b>.", "Concordance : présent → prétérit, will → would ; repères de temps : tomorrow → the next day."), 2],
        [`Complete these conditional sentences. <br>a) If I ___ (be) rich, I would travel around the world. <br>b) If she ___ (know) the truth, she would have helped him. <br>c) If you heat ice, it ___ (melt).`,
          P("a) If I <b>were</b> rich… : hypothèse irréelle dans le présent (prétérit modal, « were » à toutes les personnes).", "b) If she <b>had known</b>… : regret sur le passé (past perfect + would have + participe).", "c) …it <b>melts</b> : vérité générale (présent + présent)."), 2],
        [`Complete with <b>who, which, whose</b> or <b>where</b>. <br>a) Mary Shelley is the writer ___ created Frankenstein. <br>b) This is the castle ___ Dracula lived. <br>c) Scout is a girl ___ father is a lawyer. <br>d) <i>1984</i> is a novel ___ describes a totalitarian state.`,
          P("a) who (personne) · b) where (lieu) · c) whose (possession : dont le père) · d) which (chose ; « that » est aussi possible)."), 2],
        [`Corrige les erreurs. <br>a) I am living in Paris since three years. <br>b) He said me that he was tired. <br>c) If I would have time, I would come. <br>d) Despite of the rain, they went out. <br>e) She is agree with me.`,
          P("a) I <b>have been living</b> in Paris <b>for</b> three years. (since + point de départ, for + durée)", "b) He <b>told</b> me that… (say something / tell someone)", "c) If I <b>had</b> time, I would come. (jamais de would après if)", "d) <b>Despite</b> the rain… (ou in spite of)", "e) She <b>agrees</b> with me. (agree est un verbe)"), 3],
        [`Traduis en anglais. <br>a) Je viens d'arriver. <br>b) J'apprends l'anglais depuis deux ans. <br>c) Plus on lit, plus on apprend. <br>d) Il faut que tu partes.`,
          P("a) I <b>have just arrived</b>.", "b) I <b>have been learning</b> English <b>for</b> two years.", "c) <b>The more</b> you read, <b>the more</b> you learn.", "d) You <b>must</b> leave. / You <b>have to</b> leave.", "Ces quatre tournures reviennent très souvent en traduction : apprends-les par cœur."), 3],
      ],
      qcm: [
        ["« I have lived here ___ 2019. »", ["since", "for", "during", "ago"], 0, "Since + date, for + durée."],
        ["« If I ___ you, I would accept. »", ["were", "am", "will be", "would be"], 0, "Prétérit modal : were."],
        ["« He can't be at school » means:", ["Je suis sûr qu'il n'est pas à l'école", "Il n'a pas le droit d'aller à l'école", "Il ne sait pas aller à l'école", "Il ne veut pas aller à l'école"], 0, "Can't : quasi-certitude négative."],
      ],
    },
  };

  ll.chapters.forEach((c) => {
    const x = more[c.id];
    if (!x) return;
    c.ex = [...(c.ex || []), ...(x.ex || [])];
    // Exercices rangés du plus facile au plus difficile.
    c.exo = [...(c.exo || []), ...(x.exo || [])].sort((a, b) => (a[2] || 0) - (b[2] || 0));
    c.qcm = [...(c.qcm || []), ...(x.qcm || [])];
  });
})();
