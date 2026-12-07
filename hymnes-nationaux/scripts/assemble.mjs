// Étape 4/4 : assemble data/hymnes.js à partir du cache (extracted.json, commons.json, clist.json)
// et des corrections manuelles ci-dessous. Usage : node scripts/assemble.mjs <dossier-cache>
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const cache = process.argv[2] || join(here, "cache");
const read = (f) => JSON.parse(readFileSync(join(cache, f), "utf8"));
const rows = read("extracted.json");
const commons = read("commons.json");
const clist = read("clist.json").countries;
const langFr = new Intl.DisplayNames(["fr"], { type: "language" });

// Territoires non reconnus sans drapeau dans flag-icons : écartés.
const ECARTES = new Set(["XA", "XO", "XT", "XC"]);
// Les noms français de la liste Wikipédia, raccourcis quand l'usage courant l'est.
const NOMS = { VC: "Saint-Vincent-et-les-Grenadines", CD: "RD Congo", CG: "Congo", CF: "Centrafrique", KY: "Îles Caïmans", FK: "Îles Malouines", TC: "Îles Turques-et-Caïques", SV: "Salvador", MH: "Îles Marshall", SH: "Sainte-Hélène", "GB-SCT": "Écosse", "GB-WLS": "Pays de Galles", "ES-CT": "Catalogne", "ES-GA": "Galice", "ES-PV": "Pays basque", PS: "Palestine", VN: "Viêt Nam" };
const CAPITALES = { "GB-SCT": "Édimbourg", "GB-WLS": "Cardiff", "ES-CT": "Barcelone", "ES-GA": "Saint-Jacques-de-Compostelle", "ES-PV": "Vitoria-Gasteiz" };
const CONTINENT_SUB = { "GB-SCT": "EU", "GB-WLS": "EU", "ES-CT": "EU", "ES-GA": "EU", "ES-PV": "EU" };

// Corrections et compléments vérifiés (champs vides ou erronés dans les infobox).
const FIX = {
  "AF|Milli Tharana": { titre: "Dā də bātorāno kor", titreFr: "C'est la maison des braves", paroles: "", musique: "", audioFile: "", langCodes: ["ps"], note: "Chant a cappella utilisé par l'Émirat islamique depuis 2021, sans statut officiel publié. L'hymne précédent était Milli Tharana (2006-2021)." },
  "BE|La Brabançonne": { paroles: "Jenneval (paroles originales), Charles Rogier (paroles actuelles)", langCodes: ["fr", "nl", "de"] },
  "ZA|Nkosi Sikelel'iAfrika/Die Stem": { paroles: "Enoch Sontonga (1897), C. J. Langenhoven (1918)", musique: "Enoch Sontonga, Marthinus Lourens de Villiers", langCodes: ["xh", "zu", "st", "af", "en"] },
  "TZ|Mungu ibariki Afrika": { paroles: "Œuvre collective", musique: "Enoch Sontonga" },
  "ZM|Stand and Sing of Zambia, Proud and Free": { paroles: "Œuvre collective", musique: "Enoch Sontonga", langCodes: ["en"] },
  "GQ|Caminemos pisando las sendas de nuestra inmensa felicidad": { paroles: "Atanasio Ndongo Miyone", musique: "Ramírez Ros", langCodes: ["es"] },
  "GY|Dear Land of Guyana, of Rivers and Plains": { paroles: "Archibald Leonard Luker", musique: "Robert Cyril Gladstone Potter", langCodes: ["en"] },
  "MZ|Pátria Amada": { paroles: "Salomão J. Manhiça", musique: "Justino Sigaulane Chemane" },
  "NP|Sayaun Thunga Phool Ka": { paroles: "Byakul Maila", musique: "Amber Gurung" },
  "SO|Soomaaliyeey toosoo": { paroles: "Ali Mire Awale", musique: "Abdullahi Qarshe", langCodes: ["so"] },
  "SR|God zij met ons Suriname": { paroles: "Cornelis Atses Hoekstra, Henry de Ziel", musique: "Johannes Corstianus de Puy", langCodes: ["nl", "srn"] },
  "VC|Saint Vincent Land So Beautiful": { paroles: "Phyllis Joyce McClean Punnett", musique: "Joel Bertram Miguel", langCodes: ["en"] },
  "BS|March On, Bahamaland": { paroles: "Timothy Gibson" },
  "BG|Mila Rodino": { paroles: "Tsvetan Radoslavov" },
  "MW|Mlungu dalitsani malawi": { paroles: "Michael-Fredrick Paul Sauka" },
  "NG|Nigeria, We Hail Thee": { paroles: "Lillian Jean Williams", musique: "Frances Berda" },
  "TW|San Min Chu-i": { musique: "Cheng Mao-yun", langCodes: ["zh"] },
  "MA|Anachid el watani (النشيد الوطني)": { musique: "Léo Morgan", langCodes: ["ar"] },
  "QA|As Salam al Amiri": { musique: "Abdul Aziz Nasser Al-Obaidan" },
  // L'infobox Wikipédia de l'hymne palestinien n'a pas de fichier audio : enregistrement Commons (domaine public).
  "PS|Fida'i": { audioFile: "Fedai.ogg" },
  "XK|Europe": { paroles: "Sans paroles", langCodes: [] },
  "BA|Intermeco": { paroles: "Sans paroles officielles", langCodes: [] },
  "SM|Inno Nazionale della Repubblica": { paroles: "Sans paroles officielles", langCodes: [] },
  "ES|Marcha Real": { paroles: "Sans paroles officielles", langCodes: [] },
  "GB-SCT|Flower of Scotland": { paroles: "Roy Williamson", musique: "Roy Williamson", langCodes: ["en"] },
  "FO|Tú alfagra land mítt": { paroles: "Símun av Skarði", musique: "Peter Alberg", langCodes: ["fo"] },
  "IM|Arrane Ashoonagh dy Vannin": { paroles: "William Henry Gill", musique: "William Henry Gill", langCodes: ["en", "gv"] },
  "GG|Sarnia Chérie": { paroles: "George Deighton", musique: "Domenico Santangelo", langCodes: ["en"] },
  "GB-WLS|Hen Wlad fy Nhadau": { langCodes: ["cy"] },
  "PY|Paraguayos, República o muerte": { musique: "Francisco José Debali (attribuée), arrangement de Remberto Giménez" },
  "NL|Wilhelmus van Nassouwe": { musique: "Mélodie anonyme, arrangement d'Adrianus Valerius" },
  "MC|Hymne monégasque": { musique: "Théophile Bellando de Castro, version actuelle de Léon Jehin", langCodes: ["fr"] },
  "GT|Guatemala Feliz": { paroles: "José Joaquín Palma, révisées par José María Bonilla Ruano" },
};
const LANGS = { DZ: ["ar"], BR: ["pt"], BI: ["rn"], CM: ["fr", "en"], CA: ["fr", "en"], CV: ["pt"], DJ: ["so"], GN: ["fr"], CK: ["rar"], FR: ["fr"], LA: ["lo"], MD: ["ro"], MN: ["mn"], MR: ["ar"], NE: ["fr"], PA: ["es"], PE: ["es"], PH: ["fil"], GB: ["en"], CH: ["de", "fr", "it", "rm"], TR: ["tr"], ZW: ["en", "sn", "nd"], OM: ["ar"], PW: ["pau", "en"], GA: ["fr"], NZ: ["en"], AI: ["en"], BM: ["en"], KY: ["en"], GI: ["en"], FK: ["en"], SH: ["en"], TC: ["en"], CN: ["zh"], CY: ["el"], CO: ["es"], ES: [] };

const tidy = (s) => (s || "").replace(/,\s*\(/g, " (").replace(/\s+,/g, ",").replace(/,\s*,/g, ",").replace(/\(\s*/g, "(").replace(/\s*\)/g, ")").replace(/\s{2,}/g, " ").trim();
const langName = (c) => { try { const n = langFr.of(c); return n && n !== c ? n : null; } catch { return null; } };

function audioOf(file) {
  if (!file) return {};
  const c = commons[file.replace(/_/g, " ")];
  if (!c) return {};
  const url = c.url.split("?")[0];
  // Commons fournit une copie MP3 de chaque Ogg : lisible partout, Safari compris.
  const mp3 = c.mime === "application/ogg" ? url.replace("/commons/", "/commons/transcoded/") + "/" + url.split("/").pop() + ".mp3" : url;
  return { audio: mp3, audioAlt: url !== mp3 ? url : undefined, audioPage: c.page, licence: c.license };
}

const pays = new Map();
for (const r of rows) {
  if (ECARTES.has(r.code)) continue;
  const id = `${r.code}|${r.title}`;
  const fix = FIX[id] || {};
  if (pays.has(r.code) && pays.get(r.code).statut === "etat" && r.kind !== "etat") continue; // Kosovo, Taïwan en double
  const info = clist[r.code] || {};
  if (!pays.has(r.code)) {
    pays.set(r.code, {
      code: r.code,
      pays: NOMS[r.code] || r.countryFr.replace(/^./, (c) => c.toUpperCase()),
      nomLocal: info.native || undefined,
      continent: CONTINENT_SUB[r.code] || (info.continent === "AN" ? "OC" : info.continent),
      capitale: CAPITALES[r.code] || info.capital || undefined,
      statut: r.kind,
      hymnes: [],
    });
  }
  const langCodes = fix.langCodes ?? (r.langCodes.length ? r.langCodes : LANGS[r.code] || []);
  const titre = fix.titre || r.title.replace(/\s*\(\d[^)]*\)$/, "");
  const titreFr = fix.titreFr ?? (r.titleFr || r.titreFrIb || "");
  pays.get(r.code).hymnes.push({
    titre,
    titreFr: titreFr && titreFr.toLowerCase() !== titre.toLowerCase() ? titreFr : undefined,
    annee: r.year || r.adoptionIb || undefined,
    anneeNum: r.anneeNum || undefined,
    paroles: tidy(fix.paroles ?? r.paroles) || undefined,
    musique: tidy(fix.musique ?? r.musique) || undefined,
    langues: [...new Set(langCodes.map((c) => langName(c.split("-")[0])).filter(Boolean))].join(", ") || undefined,
    wiki: r.wiki || undefined,
    note: fix.note,
    ...audioOf(fix.audioFile ?? r.audioFile),
    navy: fix.audioFile === "" ? undefined : r.navy || undefined,
  });
}

// Danemark : « Der er et yndigt land » est l'hymne civil, mis en premier ; Nouvelle-Zélande : « God Defend New Zealand ».
for (const code of ["DK", "NZ"]) pays.get(code)?.hymnes.reverse();

const list = [...pays.values()].sort((a, b) => a.pays.localeCompare(b.pays, "fr"));
const missingCont = list.filter((p) => !p.continent).map((p) => p.code);
if (missingCont.length) throw new Error("Continent manquant : " + missingCont.join(", "));

const header = "// Fichier généré par scripts/assemble.mjs. Sources : Wikipédia en français (CC BY-SA 4.0),\n// Wikimedia Commons (enregistrements), countries-list (capitales). Ne pas modifier à la main.\n";
writeFileSync(join(here, "..", "data", "hymnes.js"), header + "window.HYMNES = " + JSON.stringify(list) + ";\n");
const etats = list.filter((p) => p.statut === "etat");
console.log(`${list.length} entrées, ${etats.length} États, ${list.flatMap((p) => p.hymnes).length} hymnes, ${list.filter((p) => p.hymnes.some((h) => h.audio)).length} avec audio Commons`);
console.log("codes :", list.map((p) => p.code).join(" "));
