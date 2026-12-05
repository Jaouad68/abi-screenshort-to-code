/* Jalon : moteur de la checklist « Pack retraite ».
   Fonctions pures, sans DOM : testées par outils/tester-regles.mjs.
   Contenu : informations générales tirées des services publics, pas un conseil personnalisé. */

export const LIENS = {
  infoRetraite: { libelle: "info-retraite.fr", url: "https://www.info-retraite.fr" },
  servicePublicRetraite: { libelle: "service-public.fr : retraite", url: "https://www.service-public.fr/particuliers/vosdroits/N381" },
  impots: { libelle: "impots.gouv.fr", url: "https://www.impots.gouv.fr" },
  caf: { libelle: "caf.fr", url: "https://www.caf.fr" },
  franceTravail: { libelle: "francetravail.fr", url: "https://www.francetravail.fr" },
  guichetUnique: { libelle: "formalites.entreprises.gouv.fr", url: "https://formalites.entreprises.gouv.fr" },
  msa: { libelle: "msa.fr", url: "https://www.msa.fr" },
  ameli: { libelle: "ameli.fr", url: "https://www.ameli.fr" },
  cleiss: { libelle: "cleiss.fr", url: "https://www.cleiss.fr" },
};

export const STATUTS = {
  salarie: "Salarié du privé",
  fonctionnaire: "Fonctionnaire ou contractuel du public",
  independant: "Artisan, commerçant ou micro-entrepreneur",
  liberal: "Profession libérale",
  agricole: "Exploitant ou salarié agricole",
  chomage: "Demandeur d'emploi",
};

export const PHASES = [
  { id: "maintenant", titre: "Le plus tôt possible", sousTitre: "deux ans avant ou plus" },
  { id: "un-an", titre: "Un an avant", sousTitre: "de 18 à 7 mois avant" },
  { id: "six-mois", titre: "Six mois avant", sousTitre: "de 6 à 2 mois avant" },
  { id: "depart", titre: "Autour du départ", sousTitre: "le dernier mois et le premier" },
  { id: "apres", titre: "Après le départ", sousTitre: "les mois suivants" },
];

/* ---------- Dates (au jour près, sans fuseau) ---------- */

/** "2027-09" -> Date du 1er du mois : une retraite prend effet le 1er d'un mois. */
export function dateDepuisMois(valeur) {
  const m = /^(\d{4})-(\d{2})$/.exec(String(valeur ?? ""));
  if (!m) return null;
  const mois = Number(m[2]);
  if (mois < 1 || mois > 12) return null;
  return new Date(Number(m[1]), mois - 1, 1);
}

export function ajouterMois(date, n) {
  return new Date(date.getFullYear(), date.getMonth() + n, 1);
}

export function moisEntre(debut, fin) {
  return (fin.getFullYear() - debut.getFullYear()) * 12 + (fin.getMonth() - debut.getMonth());
}

function phaseDe(ecartMois) {
  // ecartMois : position de l'échéance par rapport au départ (négatif = avant)
  if (ecartMois <= -19) return "maintenant";
  if (ecartMois <= -7) return "un-an";
  if (ecartMois <= -2) return "six-mois";
  if (ecartMois <= 1) return "depart";
  return "apres";
}

/* ---------- Catalogue des démarches ---------- */
/* Chaque règle : quand elle s'applique (si), quand la faire (mois, relatif au départ,
   ou echeance(depart) pour une date fixe), et ce qu'il faut savoir. */

const REGLES = [
  {
    id: "releve-carriere",
    si: () => true,
    mois: -24,
    titre: "Vérifier votre relevé de carrière",
    detail:
      "Connectez-vous à votre compte retraite (FranceConnect) et relisez chaque année : employeurs, trimestres, salaires. Une année manquante se corrige bien plus facilement des années avant le départ qu'au moment de la demande. Signalez les erreurs depuis votre espace en ligne.",
    pieces: ["Bulletins de salaire de décembre de chaque année", "Attestations de chômage, maladie ou maternité", "Certificats de travail"],
    lien: LIENS.infoRetraite,
  },
  {
    id: "carriere-longue",
    si: (r) => r.debutJeune,
    mois: -24,
    titre: "Vérifier vos droits à un départ anticipé pour carrière longue",
    detail:
      "Vous avez commencé à travailler jeune : vous pourriez partir avant l'âge légal. Les conditions d'âge de début et de trimestres dépendent de votre année de naissance. Le simulateur officiel vous dit si vous êtes concerné ; demandez ensuite une attestation de carrière longue à votre caisse.",
    pieces: ["Justificatifs de vos premiers emplois (contrats, bulletins, apprentissage)"],
    lien: LIENS.infoRetraite,
  },
  {
    id: "etranger-periodes",
    si: (r) => r.etranger,
    mois: -24,
    titre: "Rassembler les preuves de vos périodes travaillées à l'étranger",
    detail:
      "Dans l'Union européenne, en Suisse et dans les pays liés à la France par une convention, ces périodes comptent dans votre retraite, mais chaque pays verse sa part. Notez les dates, les employeurs et les numéros d'assurés étrangers : ils vous seront demandés.",
    pieces: ["Contrats ou attestations des employeurs étrangers", "Numéros d'assurés sociaux étrangers"],
    lien: LIENS.cleiss,
  },
  {
    id: "estimation",
    si: () => true,
    mois: -18,
    titre: "Estimer votre âge de départ et votre montant",
    detail:
      "Les règles d'âge et de durée ont changé plusieurs fois ces dernières années. Fiez-vous au simulateur officiel de votre compte retraite, qui est à jour et tient compte de tous vos régimes, plutôt qu'à un article ou à un calcul fait à la main.",
    pieces: [],
    lien: LIENS.infoRetraite,
  },
  {
    id: "entretien",
    si: () => true,
    mois: -18,
    titre: "Demander un entretien information retraite (gratuit)",
    detail:
      "Dès 45 ans, vous pouvez demander un entretien gratuit avec un conseiller de votre caisse, par téléphone ou en rendez-vous. Venez avec votre relevé de carrière et vos questions : date de départ, rachat de trimestres, cumul.",
    pieces: ["Votre relevé de carrière", "La liste de vos questions"],
    lien: LIENS.infoRetraite,
  },
  {
    id: "progressive-cumul",
    si: (r) => r.continuerActivite,
    mois: -12,
    titre: "Étudier la retraite progressive ou le cumul emploi-retraite",
    detail:
      "La retraite progressive permet de toucher une partie de sa pension en travaillant à temps partiel, dans les années qui précèdent l'âge légal, avec l'accord de l'employeur. Le cumul emploi-retraite permet de reprendre une activité après le départ. Les conditions diffèrent : comparez-les avec votre caisse avant de fixer votre date.",
    pieces: [],
    lien: LIENS.servicePublicRetraite,
  },
  {
    id: "rh-fonction-publique",
    si: (r) => r.statut === "fonctionnaire",
    mois: -12,
    titre: "Prévenir votre service des ressources humaines",
    detail:
      "Votre administration doit préparer la fin de vos fonctions (radiation des cadres). Beaucoup demandent d'être prévenues 6 à 12 mois avant : renseignez-vous sur le délai de la vôtre et confirmez votre date par écrit.",
    pieces: ["Courrier de demande de mise à la retraite"],
    lien: LIENS.infoRetraite,
  },
  {
    id: "activite-independante",
    si: (r) => r.statut === "independant" || r.statut === "liberal",
    mois: -6,
    titre: "Organiser la fin ou la poursuite de votre activité",
    detail:
      "Demandez à votre caisse s'il faut cesser votre activité pour toucher votre retraite ou si vous pouvez la poursuivre en cumul. Si vous arrêtez, la cessation se déclare sur le guichet unique des entreprises. Pensez aussi à vos contrats en cours, à vos locaux et à votre clientèle.",
    pieces: ["Numéro SIREN", "Derniers bilans ou déclarations de chiffre d'affaires"],
    lien: LIENS.guichetUnique,
  },
  {
    id: "msa",
    si: (r) => r.statut === "agricole",
    mois: -6,
    titre: "Contacter la MSA pour votre départ",
    detail:
      "Votre caisse est la MSA. La demande unique en ligne la couvre, mais un échange avec votre conseiller MSA est utile pour la cession de l'exploitation et le calendrier.",
    pieces: [],
    lien: LIENS.msa,
  },
  {
    id: "polypensionne",
    si: (r) => r.plusieursRegimes,
    mois: -6,
    titre: "Vérifier que tous vos régimes figurent dans votre dossier",
    detail:
      "Vous avez cotisé à plusieurs régimes : la demande unique en ligne les prévient tous, mais vérifiez avant d'envoyer que chacun apparaît dans votre relevé, y compris les complémentaires.",
    pieces: [],
    lien: LIENS.infoRetraite,
  },
  {
    id: "demande-unique",
    si: () => true,
    mois: -6,
    titre: "Déposer votre demande de retraite en ligne",
    detail:
      "Une seule demande en ligne couvre la retraite de base et les complémentaires de tous vos régimes. Déposez-la environ six mois avant la date choisie : c'est le délai recommandé pour que le premier versement arrive à temps.",
    pieces: ["Pièce d'identité", "RIB", "Dernier avis d'imposition"],
    lien: LIENS.infoRetraite,
  },
  {
    id: "enfants",
    si: (r) => r.enfants,
    mois: -6,
    titre: "Joindre les justificatifs pour vos enfants",
    detail:
      "Les enfants peuvent donner des trimestres en plus, et à partir de trois enfants une majoration de la pension dans de nombreux régimes. Ces droits ne sont accordés que sur justificatif : ne les oubliez pas dans la demande.",
    pieces: ["Livret de famille ou actes de naissance des enfants", "Jugement d'adoption le cas échéant"],
    lien: LIENS.infoRetraite,
  },
  {
    id: "reversion",
    si: (r) => r.veuf,
    mois: -6,
    titre: "Demander votre pension de réversion",
    detail:
      "La réversion n'est jamais versée automatiquement : elle se demande, en ligne, en une seule fois pour tous les régimes de votre conjoint décédé. Si vous ne l'avez pas encore fait, faites-le maintenant, indépendamment de votre propre départ.",
    pieces: ["Acte de décès", "Acte de mariage", "Justificatifs de vos ressources"],
    lien: LIENS.infoRetraite,
  },
  {
    id: "employeur",
    si: (r) => r.statut === "salarie",
    mois: -3,
    titre: "Informer votre employeur par écrit",
    detail:
      "Un départ volontaire se notifie par écrit (lettre remise en main propre ou recommandée). Le préavis est en général d'un mois entre 6 mois et 2 ans d'ancienneté, et de deux mois au-delà, sauf convention collective plus favorable.",
    pieces: ["Lettre de départ volontaire à la retraite"],
    lien: LIENS.servicePublicRetraite,
  },
  {
    id: "indemnite",
    si: (r) => r.statut === "salarie" && r.anciennete === "10+",
    mois: -3,
    titre: "Vérifier votre indemnité de départ à la retraite",
    detail:
      "Avec au moins 10 ans d'ancienneté, un départ volontaire ouvre droit à une indemnité. Le montant minimum dépend de la loi ou de votre convention collective si elle est plus favorable : demandez le calcul à votre service paie.",
    pieces: ["Votre convention collective", "Vos 12 derniers bulletins de salaire"],
    lien: LIENS.servicePublicRetraite,
  },
  {
    id: "suivi-dossier",
    si: () => true,
    mois: -3,
    titre: "Suivre votre dossier et répondre aux demandes",
    detail:
      "Consultez régulièrement l'avancement dans votre espace en ligne. Une pièce manquante non fournie est la première cause de retard du premier paiement.",
    pieces: [],
    lien: LIENS.infoRetraite,
  },
  {
    id: "france-travail",
    si: (r) => r.statut === "chomage",
    mois: -1,
    titre: "Prévenir France Travail de votre date de départ",
    detail:
      "Vos allocations s'arrêtent quand votre retraite commence. Déclarez la date dès qu'elle est connue pour éviter un trop-perçu à rembourser.",
    pieces: [],
    lien: LIENS.franceTravail,
  },
  {
    id: "tresorerie",
    si: () => true,
    mois: -1,
    titre: "Prévoir de la trésorerie pour le premier mois",
    detail:
      "La pension est versée à terme échu : le premier versement arrive après votre premier mois de retraite, parfois plus tard si le dossier n'est pas complet. Gardez de quoi couvrir un à deux mois de dépenses.",
    pieces: [],
    lien: LIENS.servicePublicRetraite,
  },
  {
    id: "fin-contrat",
    si: (r) => r.statut === "salarie",
    mois: 0,
    titre: "Récupérer vos documents de fin de contrat",
    detail:
      "À votre départ, votre employeur vous remet le certificat de travail, le solde de tout compte et l'attestation pour France Travail. Gardez-les sans limite de durée.",
    pieces: ["Certificat de travail", "Solde de tout compte", "Dernier bulletin de salaire"],
    lien: LIENS.servicePublicRetraite,
  },
  {
    id: "epargne-salariale",
    si: (r) => r.epargneSalariale,
    mois: 0,
    titre: "Décider quoi faire de votre épargne salariale",
    detail:
      "La fin du contrat de travail permet de débloquer un plan d'épargne entreprise. Un plan d'épargne retraite collectif devient disponible au moment de la liquidation de la retraite, en capital ou en rente selon le contrat. Rien n'oblige à tout retirer : demandez les options à votre teneur de compte.",
    pieces: ["Vos derniers relevés d'épargne salariale"],
    lien: LIENS.servicePublicRetraite,
  },
  {
    id: "prelevement-source",
    si: () => true,
    mois: 1,
    titre: "Adapter votre taux de prélèvement à la source",
    detail:
      "Vos revenus baissent en général au départ. Vous pouvez actualiser votre taux dans votre espace impots.gouv.fr (rubrique « Gérer mon prélèvement à la source ») pour ne pas payer trop d'impôt pendant des mois.",
    pieces: [],
    lien: LIENS.impots,
  },
  {
    id: "caf",
    si: (r) => r.aidesCaf,
    mois: 1,
    titre: "Signaler le changement de ressources à la CAF",
    detail:
      "La prime d'activité s'arrête sans revenus d'activité et le montant des aides au logement peut changer. Déclarez le changement de situation dans votre espace caf.fr pour éviter un rappel d'indus.",
    pieces: ["Notification de votre pension"],
    lien: LIENS.caf,
  },
  {
    id: "mutuelle",
    si: (r) => r.mutuelleEntreprise,
    mois: 5,
    titre: "Demander le maintien de votre mutuelle d'entreprise",
    detail:
      "La loi Évin vous permet de garder la complémentaire santé de votre entreprise à la retraite, sans questionnaire médical, si vous le demandez dans les six mois qui suivent la fin du contrat. Les tarifs augmentent : comparez avec d'autres offres avant de choisir.",
    pieces: ["Attestation de fin de contrat", "Notification de votre pension"],
    lien: LIENS.servicePublicRetraite,
  },
  {
    id: "vivre-etranger",
    si: (r) => r.partirEtranger,
    mois: 1,
    titre: "Préparer votre installation à l'étranger",
    detail:
      "Chaque année, vos caisses vous demanderont un certificat d'existence pour continuer à payer : vous pouvez le transmettre depuis votre espace en ligne. Dans l'Union européenne, le formulaire S1 vous donne une couverture maladie dans votre pays de résidence. Vérifiez aussi l'imposition de vos pensions avec la convention fiscale du pays.",
    pieces: ["Formulaire S1 (UE, EEE, Suisse)", "Justificatif de nouvelle adresse"],
    lien: LIENS.cleiss,
  },
  {
    id: "declaration-revenus",
    si: () => true,
    // Les revenus de l'année du départ se déclarent au printemps suivant.
    echeance: (depart) => new Date(depart.getFullYear() + 1, 3, 1),
    titre: "Déclarer vos revenus de l'année de votre départ",
    detail:
      "Au printemps suivant, vérifiez que la déclaration préremplie contient bien vos salaires et vos pensions de l'année. Les pensions bénéficient d'un abattement spécifique, appliqué automatiquement.",
    pieces: ["Attestations fiscales de vos caisses de retraite"],
    lien: LIENS.impots,
  },
];

export const NB_REGLES = REGLES.length;

/* ---------- Plan ---------- */

/**
 * reponses : { depart: "AAAA-MM", statut, anciennete, debutJeune, plusieursRegimes, etranger,
 *              enfants, veuf, mutuelleEntreprise, epargneSalariale, aidesCaf, continuerActivite,
 *              partirEtranger }
 * aujourdHui : Date (injectée pour les tests)
 */
export function genererPlan(reponses, aujourdHui = new Date()) {
  const depart = dateDepuisMois(reponses?.depart);
  if (!depart) throw new Error("Date de départ invalide");
  if (!STATUTS[reponses.statut]) throw new Error("Statut inconnu");

  const debutMoisCourant = new Date(aujourdHui.getFullYear(), aujourdHui.getMonth(), 1);
  const items = REGLES.filter((r) => r.si(reponses)).map((r) => {
    const echeance = r.echeance ? r.echeance(depart) : ajouterMois(depart, r.mois);
    const ecart = moisEntre(depart, echeance);
    return {
      id: r.id,
      titre: r.titre,
      detail: r.detail,
      pieces: r.pieces,
      lien: r.lien,
      echeance,
      phase: phaseDe(ecart),
      enRetard: echeance < debutMoisCourant,
    };
  });
  items.sort((a, b) => a.echeance - b.echeance || a.titre.localeCompare(b.titre, "fr"));

  const moisRestants = moisEntre(debutMoisCourant, depart);
  const alertes = [];
  if (moisRestants < 0) alertes.push("La date de départ choisie est déjà passée : vérifiez-la.");
  else if (moisRestants < 6)
    alertes.push(
      "Votre départ est dans moins de six mois : déposez votre demande de retraite sans attendre, c'est l'étape qui conditionne le premier paiement."
    );

  const pieces = [...new Set(items.flatMap((i) => i.pieces))];
  return { depart, moisRestants, items, pieces, alertes };
}

/* ---------- Export calendrier (.ics) ---------- */

const pad = (n) => String(n).padStart(2, "0");
const jourIcs = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const echapperIcs = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Coupe les lignes à 75 octets environ, comme le demande la RFC 5545. */
function plierLigne(ligne) {
  const morceaux = [];
  let reste = ligne;
  while (reste.length > 73) {
    morceaux.push(reste.slice(0, 73));
    reste = " " + reste.slice(73);
  }
  morceaux.push(reste);
  return morceaux.join("\r\n");
}

export function versIcs(plan, horodatage = new Date()) {
  const stamp = `${jourIcs(horodatage)}T000000Z`;
  const lignes = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Jalon//Pack retraite//FR", "CALSCALE:GREGORIAN"];
  for (const item of plan.items) {
    const fin = new Date(item.echeance.getFullYear(), item.echeance.getMonth(), item.echeance.getDate() + 1);
    lignes.push(
      "BEGIN:VEVENT",
      `UID:${item.id}-${jourIcs(plan.depart)}@jalon`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${jourIcs(item.echeance)}`,
      `DTEND;VALUE=DATE:${jourIcs(fin)}`,
      plierLigne(`SUMMARY:${echapperIcs("Retraite : " + item.titre)}`),
      plierLigne(`DESCRIPTION:${echapperIcs(item.detail + "\n" + item.lien.url)}`),
      "END:VEVENT"
    );
  }
  lignes.push("END:VCALENDAR");
  return lignes.join("\r\n") + "\r\n";
}
