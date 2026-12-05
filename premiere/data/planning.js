// Planning de révisions : de début décembre aux épreuves anticipées de juin.
// P1.buildPlan(profil) renvoie la liste des semaines avec leurs tâches, adaptées au profil.
// profil = { voie: "generale" | "techno" | null, specs: [...] }
(() => {
  const START = [2026, 11, 7]; // lundi 7 décembre 2026 (mois 0-indexé)
  const WEEKS = 27;            // jusqu'à la semaine du 7 juin 2027

  const PHASES = [
    { id: "depart", from: 0, to: 1, nom: "Démarrage", couleur: "#0a84ff", desc: "Faire le point, prendre le rythme de 30 minutes par jour." },
    { id: "noel", from: 2, to: 3, nom: "Vacances de Noël", couleur: "#30d158", desc: "Rythme allégé : on entretient les automatismes et on lit." },
    { id: "fondations", from: 4, to: 11, nom: "Fondations", couleur: "#5e5ce6", desc: "Revoir chaque chapitre de maths et chaque objet d'étude de français, maîtriser les méthodes." },
    { id: "entrainement", from: 12, to: 17, nom: "Entraînement", couleur: "#ff9f0a", desc: "Traiter des sujets type, rédiger des copies complètes, corriger ses erreurs." },
    { id: "blancs", from: 18, to: 22, nom: "Sujets blancs et oral", couleur: "#ff375f", desc: "Épreuves en conditions réelles, préparation de l'oral de français." },
    { id: "final", from: 23, to: 26, nom: "Dernière ligne droite", couleur: "#bf5af2", desc: "Réviser l'essentiel, rester en forme, arriver serein." },
  ];

  const FR_OBJETS = [["poesie", "la poésie"], ["idees", "la littérature d'idées"], ["roman", "le roman et le récit"], ["theatre", "le théâtre"]];
  const ETAPES_FR = ["la problématique (étape 4)", "le plan (étape 5)", "l'introduction (étape 6)", "le paragraphe I-C-P-I (étape 7)", "la conclusion (étape 8)"];
  const ETAPES_MA = ["les verbes de consigne (étape 2)", "écrire la formule avant de remplacer (étape 4)", "la phrase de conclusion (étape 7)", "« Montrer que » (exemple)", "admettre et continuer (étape 8)"];

  function mathsProfil(p) {
    if (p.voie === "techno") return { sid: "maths-techno", sujets: ["ma-techno"], label: "voie technologique" };
    if ((p.specs || []).includes("maths")) return { sid: "maths", sujets: ["ma-spe-a", "ma-spe-b"], label: "spécialité maths" };
    return { sid: "maths-tc", sujets: ["ma-tc"], label: "sans spécialité maths" };
  }

  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }

  P1.planPhases = PHASES;
  P1.buildPlan = (profil) => {
    const p = profil || {};
    const M = mathsProfil(p);
    const chap = (P1.get(M.sid) || { chapters: [] }).chapters;
    const frSujets = P1.sujets.filter((s) => s.exam === "francais");
    const t = (jour, titre, duree, href, type) => ({ jour, titre, duree, href, type });
    const ch = (i) => chap[i % chap.length] || { id: "", t: "" };
    // Autres spécialités (hors maths) : une tâche par semaine qui parcourt leurs chapitres.
    const autres = p.voie === "techno" ? [] : (p.specs || []).filter((id) => id !== "maths").map((id) => P1.get(id)).filter(Boolean);
    const speTask = (w, jour, offset = 0) => autres.map((sp) => {
      const list = sp.chapters.filter((c) => c.id !== "llcer-autres");
      const c = list[(w + offset) % list.length];
      return t(jour, `${sp.short} : cours puis quiz « ${c.t} »`, "30 min", `#/c/${sp.id}/${c.id}`, "sp");
    });
    const anglais = (p.specs || []).includes("llcer") && p.voie !== "techno";
    const weeks = [];
    const start = new Date(START[0], START[1], START[2]);

    for (let w = 0; w < WEEKS; w++) {
      const phase = PHASES.find((ph) => w >= ph.from && w <= ph.to);
      const tasks = [];
      const k = w - phase.from; // rang de la semaine dans la phase
      const obj = FR_OBJETS[w % 4];

      if (phase.id === "depart") {
        if (k === 0) {
          tasks.push(t("Lundi", "Diagnostic : une première série d'automatismes, sans pression", "20 min", "#/automatismes", "ma"));
          tasks.push(t("Mardi", "Lire la rubrique « Bien rédiger » en mathématiques", "25 min", "#/rediger", "me"));
          tasks.push(t("Mercredi", "Format des épreuves de français et de maths : savoir ce qui t'attend", "20 min", "#/epreuves", "fr"));
          tasks.push(t("Jeudi", "Lire la rubrique « Bien rédiger » en français", "25 min", "#/rediger", "me"));
          tasks.push(t("Vendredi", "Repérer avec ton professeur les 4 œuvres étudiées cette année", "15 min", "#/epreuve/francais", "fr"));
          tasks.push(t("Week-end", "Quiz mélangé de tes matières", "15 min", "#/quiz/tout", "qz"));
        } else {
          tasks.push(t("Lundi", "Série d'automatismes chronométrée", "20 min", "#/automatismes", "ma"));
          tasks.push(t("Mardi", `Maths : relire le cours « ${ch(0).t} »`, "30 min", `#/c/${M.sid}/${ch(0).id}`, "ma"));
          tasks.push(t("Mercredi", "Français : outils d'analyse de la poésie (versification, figures)", "30 min", "#/c/francais/poesie", "fr"));
          tasks.push(t("Jeudi", `Maths : exercices « ${ch(0).t} »`, "30 min", `#/c/${M.sid}/${ch(0).id}/exercices`, "ma"));
          tasks.push(t("Vendredi", "Grammaire pour l'oral : les subordonnées", "20 min", "#/c/francais/grammaire", "fr"));
          tasks.push(t("Week-end", "Commencer la lecture d'une œuvre au programme (30 pages)", "45 min", "#/epreuve/francais", "fr"));
        }
      }

      if (phase.id === "noel") {
        tasks.push(t("Au choix", "Deux séries d'automatismes dans la semaine", "2 × 20 min", "#/automatismes", "ma"));
        tasks.push(t("Au choix", k === 0 ? "Lire une œuvre au programme en entier" : "Terminer la lecture et noter 5 passages marquants", "lecture libre", "#/epreuve/francais", "fr"));
        tasks.push(t("Au choix", "Fiches mémo : un chapitre de maths", "20 min", `#/flash/${M.sid}/${ch(k).id}`, "ma"));
        if (k === 1) tasks.push(t("Au choix", "Quiz mélangé pour finir l'année", "15 min", "#/quiz/tout", "qz"));
      }

      if (phase.id === "fondations") {
        const c = ch(k + 1);
        tasks.push(t("Lundi", "Série d'automatismes chronométrée", "20 min", "#/automatismes", "ma"));
        tasks.push(t("Mardi", `Maths : cours et exemples « ${c.t} »`, "30 min", `#/c/${M.sid}/${c.id}`, "ma"));
        tasks.push(t("Mercredi", `Français : revoir ${obj[1]} et l'œuvre étudiée`, "30 min", `#/c/francais/${obj[0]}`, "fr"));
        tasks.push(t("Jeudi", `Maths : exercices puis quiz « ${c.t} »`, "30 min", `#/c/${M.sid}/${c.id}/exercices`, "ma"));
        tasks.push(t("Vendredi", `Méthode : ${k % 2 ? "maths, " + ETAPES_MA[k % ETAPES_MA.length] : "français, " + ETAPES_FR[k % ETAPES_FR.length]}`, "20 min", "#/rediger", "me"));
        tasks.push(t("Week-end", k % 2 ? "Français : rédiger deux paragraphes I-C-P-I sur un texte étudié en classe" : "Français : relever les procédés d'un texte dans un tableau citation / procédé / effet", "45 min", "#/rediger", "fr"));
        if (k === 7) tasks.push(t("Week-end", "Bilan : refaire le quiz des chapitres où tu as eu moins de 80 %", "30 min", `#/m/${M.sid}`, "qz"));
      }

      if (phase.id === "entrainement") {
        const s = frSujets[k % frSujets.length];
        const ms = M.sujets[k % M.sujets.length];
        tasks.push(t("Lundi", "Série d'automatismes chronométrée", "20 min", "#/automatismes", "ma"));
        tasks.push(t("Mardi", k % 2 ? "Maths : partie 2 d'un sujet, exercice 1, rédigé proprement" : "Maths : partie 2 d'un sujet, exercice 2, rédigé proprement", "40 min", `#/sujet/${ms}`, "ma"));
        tasks.push(t("Mercredi", `Français : analyser le sujet « ${s.title} » et faire le plan détaillé`, "45 min", `#/sujet/${s.id}`, "fr"));
        tasks.push(t("Jeudi", "Maths : comparer sa rédaction au corrigé et noter ses erreurs", "30 min", `#/sujet/${ms}`, "ma"));
        tasks.push(t("Vendredi", "Français : rédiger l'introduction et la conclusion du sujet de mercredi", "40 min", `#/sujet/${s.id}`, "fr"));
        tasks.push(t("Week-end", k % 2 ? "Rédiger une partie complète du devoir de français" : `Quiz : ${P1.get(M.sid)?.short || "maths"} puis français`, k % 2 ? "1 h" : "30 min", k % 2 ? `#/sujet/${s.id}` : `#/quiz/${M.sid}`, k % 2 ? "fr" : "qz"));
      }

      if (phase.id === "blancs") {
        const s = frSujets[(k + 2) % frSujets.length];
        const ms = M.sujets[k % M.sujets.length];
        tasks.push(t("Lundi", "Série d'automatismes chronométrée", "20 min", "#/automatismes", "ma"));
        if (k % 2 === 0) {
          tasks.push(t("Mercredi", "Sujet blanc de maths en 2 h, sans calculatrice (automatismes + exercices)", "2 h", `#/sujet/${ms}`, "ma"));
          tasks.push(t("Jeudi", "Corriger le sujet blanc de maths avec le corrigé", "30 min", `#/sujet/${ms}`, "ma"));
        } else {
          tasks.push(t("Samedi", `Sujet blanc de français en 4 h : « ${s.title} »`, "4 h", `#/sujet/${s.id}`, "fr"));
          tasks.push(t("Dimanche", "Comparer sa copie au corrigé avec la liste de vérification", "30 min", "#/rediger", "me"));
        }
        tasks.push(t("Mardi", "Oral : préparer l'explication linéaire de 2 textes du descriptif", "45 min", "#/epreuve/francais", "fr"));
        tasks.push(t("Vendredi", "Oral : questions de grammaire sur ces 2 textes", "20 min", "#/c/francais/grammaire", "fr"));
        if (k === 4) tasks.push(t("Week-end", "Oral : préparer la présentation de l'œuvre choisie (3 minutes)", "40 min", "#/epreuve/francais", "fr"));
      }

      if (phase.id === "final") {
        if (k < 3) {
          tasks.push(t("Chaque jour", "Une série d'automatismes", "20 min", "#/automatismes", "ma"));
          tasks.push(t("Lundi", "Fiches mémo : les chapitres de maths les moins sûrs", "30 min", `#/m/${M.sid}`, "ma"));
          tasks.push(t("Mardi", "Oral : 3 explications linéaires à voix haute, chronométrées (10 min chacune)", "45 min", "#/epreuve/francais", "fr"));
          tasks.push(t("Mercredi", "Relire les fiches méthode de français et la liste de vérification", "30 min", "#/rediger", "me"));
          tasks.push(t("Jeudi", k === 2 ? "Dernier sujet de maths en entier" : "Refaire un exercice de sujet raté auparavant", "45 min", `#/sujet/${M.sujets[0]}`, "ma"));
          tasks.push(t("Vendredi", "Oral : présentation de l'œuvre choisie devant un proche", "20 min", "#/epreuve/francais", "fr"));
        } else {
          tasks.push(t("Avant l'écrit", "Relire uniquement les fiches méthode, pas de nouveau contenu", "30 min", "#/rediger", "me"));
          tasks.push(t("Avant l'écrit", "Une dernière série d'automatismes pour se rassurer", "20 min", "#/automatismes", "ma"));
          tasks.push(t("La veille", "Préparer convocation, pièce d'identité, stylos, montre. Se coucher tôt.", "15 min", "#/epreuves", "me"));
        }
      }

      if (phase.id === "fondations" || phase.id === "entrainement" || (phase.id === "depart" && k === 1)) {
        tasks.push(...speTask(w, "Samedi"));
        if (anglais) tasks.push(t("Dimanche", w % 2 ? "Anglais : lire 10 pages d'une œuvre en VO et noter 10 mots nouveaux" : "Anglais : écouter un podcast ou regarder un épisode en VO, résumer en 5 phrases", "30 min", "#/m/llcer", "sp"));
      }
      if (phase.id === "blancs") tasks.push(...speTask(w, "Samedi"));
      if (phase.id === "noel" && k === 1 && autres.length) tasks.push(t("Au choix", "Une fiche mémo de chaque spécialité", "20 min", `#/flash/${autres[0].id}/${autres[0].chapters[0].id}`, "sp"));

      weeks.push({ i: w, debut: addDays(start, w * 7), fin: addDays(start, w * 7 + 6), phase, tasks, maths: M.label });
    }
    return weeks;
  };
})();
