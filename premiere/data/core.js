// Registre du contenu. Chaque fichier de données appelle P1.add({...}).
// Schéma d'une matière :
//   { id, name, short, group: "commun" | "spe" | "techno", serie?, voie?, color: [c1, c2], glyph, desc, horaire,
//     chapters: [{ id, t, d, cours: [[titre, html]], ex: [[énoncé, solution]], exo: [[énoncé, corrigé, niveau 1-3]],
//                  qcm: [[question, [choix], indexBonneRéponse, explication]], cartes?: [[recto, verso]] }] }
window.P1 = {
  subjects: [],
  sujets: [],
  epreuves: {},
  add(s) { this.subjects.push(s); },
  get(id) { return this.subjects.find((s) => s.id === id); },
};

// Petits utilitaires d'écriture mathématique (HTML pur, fonctionne hors ligne).
window.fr = (a, b) => '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>';
window.F = (s) => '<span class="f">' + s + '</span>';
window.FB = (s) => '<span class="fb">' + s + '</span>';
window.box = (kind, title, html) => '<div class="' + kind + '"><b>' + title + '</b>' + html + '</div>';
window.DEF = (t, h) => box("def", t, h);
window.THM = (t, h) => box("thm", t, h);
window.REM = (t, h) => box("rem", t, h);
window.MET = (t, h) => box("met", t, h);
