import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

/* ---------- Repère : 1 px du plan = 1 cm ---------- */
const S = 0.01, OX = 1000, OY = 560, H = 2.6, DOOR_H = 2.1;
const X = (px) => (px - OX) * S;
const Z = (py) => (py - OY) * S;

/* ---------- Scène ---------- */
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 200);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = 1.42;
controls.minDistance = 2;
controls.maxDistance = 30;

const root = new THREE.Group(); scene.add(root);
const arch = new THREE.Group(); root.add(arch);        // murs, fenêtres, portes
const floors = new THREE.Group(); root.add(floors);
const furniture = new THREE.Group(); root.add(furniture);

/* ---------- Lumières ---------- */
const hemi = new THREE.HemisphereLight(0xffffff, 0xcfc6b8, 1.25); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff3e2, 2.4);
sun.position.set(-5, 12, -6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
scene.add(sun);
const lamps = [];  // lumières allumées en mode nuit

/* ---------- Matériaux ---------- */
const mats = new Map();
function mat(color, rough = 0.85, metal = 0, extra = {}) {
  const k = color + '|' + rough + '|' + metal + '|' + JSON.stringify(extra);
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra }));
  return mats.get(k);
}
const M = {
  wall: mat(0xf6f4f0, 0.95), wallTop: mat(0x2b3230, 0.9),
  oak: mat(0xd2b48c, 0.7), oakDark: mat(0x8a6a4f, 0.7), walnut: mat(0x5e4331, 0.6),
  tile: mat(0xdfe3e2, 0.5), tileWarm: mat(0xd9d2c7, 0.6), stone: mat(0xbdb7ad, 0.8), deck: mat(0xa58262, 0.9),
  white: mat(0xf7f6f3, 0.6), offwhite: mat(0xe9e5dd, 0.8), linen: mat(0xe8dfcf, 0.95),
  grey: mat(0x8d949a, 0.95), charcoal: mat(0x3b4043, 0.9), black: mat(0x1d1f21, 0.5),
  sage: mat(0x8fa58b, 0.95), blue: mat(0x4d6a8a, 0.95), terra: mat(0xc4704f, 0.95), mustard: mat(0xd2a43c, 0.95),
  steel: mat(0xc3c7cb, 0.35, 0.7), chrome: mat(0xdde1e4, 0.2, 0.9),
  leaf: mat(0x4f7d4a, 0.9), leafLight: mat(0x6f9a5a, 0.9), pot: mat(0xc9b9a6, 0.9), soil: mat(0x4a3a2c, 1),
  porcelain: mat(0xffffff, 0.25), screen: mat(0x111417, 0.3, 0.2),
  rugA: mat(0xcbbfae, 1), rugB: mat(0x9aa7a5, 1), rugC: mat(0xb7826a, 1), rugD: mat(0x6d7f95, 1),
  frame: mat(0x30363a, 0.5, 0.3),
  shade: mat(0xf3e6cc, 0.9, 0, { emissive: 0xffd9a0, emissiveIntensity: 0 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xbfd9e8, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.35, metalness: 0 }),
  mirror: mat(0xdfe8ec, 0.06, 0.9),
};

/* ---------- Primitives ---------- */
function place(parent, cx, cy) {
  return parent.userData.local ? [cx * S, cy * S] : [X(cx), Z(cy)];
}
function box(parent, x1, y1, x2, y2, h0, h1, m, opts = {}) {
  const w = Math.abs(x2 - x1) * S, d = Math.abs(y2 - y1) * S;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h1 - h0, d), m);
  const [px, pz] = place(parent, (x1 + x2) / 2, (y1 + y2) / 2);
  mesh.position.set(px, (h0 + h1) / 2, pz);
  mesh.castShadow = opts.cast !== false; mesh.receiveShadow = true;
  parent.add(mesh); return mesh;
}
function cyl(parent, cx, cy, r, h0, h1, m, rTop = r, seg = 28) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop * S, r * S, h1 - h0, seg), m);
  const [px, pz] = place(parent, cx, cy);
  mesh.position.set(px, (h0 + h1) / 2, pz);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh); return mesh;
}
function ball(parent, cx, cy, r, h, m, sy = 1) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r * S, 20, 14), m);
  const [px, pz] = place(parent, cx, cy);
  mesh.position.set(px, h, pz); mesh.scale.y = sy;
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh); return mesh;
}
// meuble nommé (pour l'infobulle)
function item(name, room, cx, cy, angle) {
  const g = new THREE.Group();
  g.userData = { name, room };
  if (cx !== undefined) {
    g.userData.local = true;
    g.position.set(X(cx), 0, Z(cy));
    g.rotation.y = angle || 0;
  }
  furniture.add(g); return g;
}
// angle pour qu'un objet local "regarde" vers -y local en direction d'un point du plan
const face = (cx, cy, tx, ty) => Math.atan2(-(tx - cx), -(ty - cy));

/* ---------- Socle de maquette ---------- */
const slab = mat(0xfbfaf7, 0.9);
[[522, 128, 1110, 840], [1097, 240, 1478, 993], [935, 825, 1110, 993], [1093, 60, 1478, 240]]
  .forEach((r) => box(root, ...r, -0.32, -0.02, slab));
const catcher = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.12 }));
catcher.rotation.x = -Math.PI / 2; catcher.position.y = -0.32; catcher.receiveShadow = true; scene.add(catcher);

/* ---------- Sols ---------- */
const floorRects = [
  [M.oak, [538, 152, 828, 488], [740, 488, 828, 555]],          // chambre parentale
  [M.oakDark, [538, 488, 720, 670]],                            // dressing
  [M.oak, [842, 152, 1087, 555]],                               // 2e chambre
  [M.oak, [740, 555, 1097, 670], [1097, 265, 1463, 670]],       // couloir + séjour
  [M.tile, [538, 670, 830, 825]],                               // salle de bain
  [M.tileWarm, [830, 670, 1025, 825]],                          // buanderie
  [M.stone, [1025, 670, 1163, 978], [950, 825, 1025, 978], [1037, 978, 1125, 993]], // entrée
  [M.tileWarm, [1163, 670, 1463, 978]],                         // cuisine
  [M.deck, [1100, 68, 1470, 240], [1187, 240, 1385, 265]],      // balcon
];
floorRects.forEach(([m, ...rs]) => rs.forEach((r) => {
  const f = box(floors, ...r, -0.02, 0, m, { cast: false }); f.userData.floor = true;
}));
// lames de parquet suggérées par de fines rainures
const groove = mat(0xb89a74, 1);
for (let x = 1110; x < 1463; x += 28) box(floors, x, 268, x + 1, 668, 0, 0.002, groove, { cast: false });
for (let x = 548; x < 828; x += 28) box(floors, x, 155, x + 1, 486, 0, 0.002, groove, { cast: false });
for (let x = 850; x < 1087; x += 28) box(floors, x, 155, x + 1, 553, 0, 0.002, groove, { cast: false });
const plank = mat(0x8c6a4e, 1);
for (let y = 80; y < 240; y += 18) box(floors, 1100, y, 1470, y + 1, 0, 0.002, plank, { cast: false });

/* ---------- Murs ---------- */
function wall(x1, y1, x2, y2, h0 = 0, h1 = H) {
  box(arch, x1, y1, x2, y2, h0, h1, M.wall);
  if (h1 === H) box(arch, x1, y1, x2, y2, H, H + 0.01, M.wallTop, { cast: false });
}
const lintel = (x1, y1, x2, y2) => wall(x1, y1, x2, y2, DOOR_H, H);
function windowAt(x1, y1, x2, y2) {
  wall(x1, y1, x2, y2, 0, 0.9); wall(x1, y1, x2, y2, 2.2, H);
  const mid = (y1 + y2) / 2;
  const g = box(arch, x1, mid - 1, x2, mid + 1, 0.9, 2.2, M.glass, { cast: false });
  g.renderOrder = 2;
  box(arch, x1, mid - 2, x1 + 4, mid + 2, 0.9, 2.2, M.frame);
  box(arch, x2 - 4, mid - 2, x2, mid + 2, 0.9, 2.2, M.frame);
  box(arch, (x1 + x2) / 2 - 2, mid - 2, (x1 + x2) / 2 + 2, mid + 2, 0.9, 2.2, M.frame);
}
// extérieurs
wall(522, 128, 538, 840);
wall(522, 128, 620, 152); windowAt(620, 128, 748, 152);
wall(748, 128, 900, 152); windowAt(900, 128, 1030, 152);
wall(1030, 128, 1110, 152); wall(1087, 152, 1110, 265);
wall(1110, 240, 1187, 265); wall(1385, 240, 1478, 265); wall(1187, 240, 1385, 265, 2.2, H);
wall(1463, 265, 1478, 993);
wall(1125, 978, 1478, 993); lintel(1037, 978, 1125, 993); wall(935, 978, 1037, 993);
wall(935, 825, 950, 993); wall(522, 825, 950, 840);
// intérieurs
wall(1087, 265, 1100, 555);
wall(828, 152, 842, 555);
wall(818, 555, 852, 565); lintel(740, 555, 818, 565); lintel(852, 555, 930, 565); wall(930, 555, 1100, 565);
wall(720, 480, 740, 670);
wall(538, 480, 590, 488); wall(670, 480, 720, 488);
wall(538, 670, 745, 680); lintel(745, 670, 820, 680); wall(820, 670, 850, 680);
lintel(850, 670, 1010, 680); wall(1010, 670, 1025, 680);
wall(820, 680, 840, 825);
wall(1015, 680, 1025, 850); lintel(1015, 850, 1025, 968); wall(1015, 968, 1025, 978);
wall(1163, 885, 1172, 978);
// garde-corps du balcon (verre + main courante)
function rail(x1, y1, x2, y2) {
  box(arch, x1, y1, x2, y2, 0, 0.06, M.frame);
  const g = box(arch, x1 + 1, y1 + 1, x2 - 1, y2 - 1, 0.06, 1.0, M.glass, { cast: false }); g.renderOrder = 2;
  box(arch, x1, y1, x2, y2, 1.0, 1.06, M.frame);
}
rail(1093, 60, 1478, 68); rail(1470, 68, 1478, 240); rail(1093, 68, 1100, 128);

/* ---------- Portes (cliquables) ---------- */
const doors = [];
function door(name, hx, hy, len, closed, open, m = M.white) {
  const pivot = new THREE.Group();
  pivot.position.set(X(hx), 0, Z(hy));
  pivot.rotation.y = open;
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(len * S - 0.02, DOOR_H - 0.02, 0.04), m);
  leaf.position.set(len * S / 2, DOOR_H / 2, 0);
  leaf.castShadow = leaf.receiveShadow = true;
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), M.chrome);
  knob.position.set(len * S - 0.09, 1.0, 0); knob.scale.z = 2.6;
  pivot.add(leaf, knob); arch.add(pivot);
  const d = { name, pivot, closed, open, isOpen: true, kind: 'swing' };
  leaf.userData.door = knob.userData.door = d;
  doors.push(d);
}
door("Porte d'entrée", 1040, 985, 85, 0, Math.PI / 2, M.walnut);
door('Porte chambre parentale', 818, 560, 76, Math.PI, Math.PI / 2);
door('Porte deuxième chambre', 852, 560, 76, 0, Math.PI / 2);
door('Porte salle de bain', 820, 675, 73, Math.PI, Math.PI * 1.5);
door('Porte buanderie (gauche)', 852, 675, 78, 0, Math.PI / 2.6);
door('Porte buanderie (droite)', 1008, 675, 78, Math.PI, Math.PI - Math.PI / 2.6);
// baie coulissante du balcon
(function slider() {
  const fixed = new THREE.Group(); const move = new THREE.Group();
  const pane = (g, x1, x2, z) => {
    box(g, x1, z - 2, x2, z + 2, 0, 0.05, M.frame); box(g, x1, z - 2, x2, z + 2, 2.15, 2.2, M.frame);
    box(g, x1, z - 2, x1 + 4, z + 2, 0, 2.2, M.frame); box(g, x2 - 4, z - 2, x2, z + 2, 0, 2.2, M.frame);
    const gl = box(g, x1 + 4, z - 1, x2 - 4, z + 1, 0.05, 2.15, M.glass, { cast: false }); gl.renderOrder = 2;
    return gl;
  };
  pane(fixed, 1187, 1288, 248);
  const gl = pane(move, 1284, 1385, 256);
  arch.add(fixed, move);
  const d = { name: 'Baie vitrée du balcon', pivot: move, kind: 'slide', isOpen: true, closed: 0, open: -0.9 };
  move.position.x = d.open;
  move.children.forEach((c) => (c.userData.door = d));
  doors.push(d); void gl;
})();
// placard de l'entrée : portes coulissantes miroir
box(arch, 1017, 852, 1021, 912, 0, 2.08, M.mirror);
box(arch, 1020, 906, 1024, 966, 0, 2.08, M.mirror);

/* ---------- Mobilier ---------- */
const lampLight = (cx, cy, h, intensity = 3, dist = 4.5) => {
  const l = new THREE.PointLight(0xffc98a, 0, dist, 1.6);
  l.position.set(X(cx), h, Z(cy)); scene.add(l);
  lamps.push({ l, on: intensity });
};
function tableLamp(g, cx, cy, h) {
  cyl(g, cx, cy, 7, h, h + 0.04, M.charcoal);
  cyl(g, cx, cy, 1.5, h + 0.04, h + 0.3, M.charcoal);
  cyl(g, cx, cy, 14, h + 0.24, h + 0.46, M.shade, 10);
  if (!g.userData.local) lampLight(cx, cy, h + 0.35, 2.2, 3.5);
}
function floorLamp(name, room, cx, cy) {
  const g = item(name, room);
  cyl(g, cx, cy, 14, 0, 0.03, M.charcoal); cyl(g, cx, cy, 1.5, 0.03, 1.45, M.charcoal);
  cyl(g, cx, cy, 20, 1.35, 1.65, M.shade, 13);
  lampLight(cx, cy, 1.5, 3.5, 5);
}
function plant(name, room, cx, cy, size = 1, h0 = 0) {
  const g = item(name, room);
  cyl(g, cx, cy, 13 * size, h0, h0 + 0.38 * size, M.pot, 15 * size);
  cyl(g, cx, cy, 13 * size, h0 + 0.38 * size, h0 + 0.39 * size, M.soil);
  ball(g, cx, cy, 22 * size, h0 + 0.68 * size, M.leaf, 1.2);
  ball(g, cx + 10 * size, cy - 8 * size, 14 * size, h0 + 0.98 * size, M.leafLight);
  ball(g, cx - 10 * size, cy + 6 * size, 15 * size, h0 + 0.9 * size, M.leaf);
  return g;
}
function rug(name, room, x1, y1, x2, y2, m) {
  const g = item(name, room); box(g, x1, y1, x2, y2, 0, 0.012, m, { cast: false }); return g;
}
function chair(name, room, cx, cy, angle, m = M.walnut, seat = M.linen) {
  const g = item(name, room, cx, cy, angle);
  box(g, -20, -20, 20, 20, 0.42, 0.47, seat);
  box(g, -20, 15, 20, 20, 0.47, 0.88, m);
  [[-18, -18], [14, -18], [-18, 14], [14, 14]].forEach(([a, b]) => box(g, a, b, a + 4, b + 4, 0, 0.42, m));
  return g;
}
function armchair(name, room, cx, cy, angle, m) {
  const g = item(name, room, cx, cy, angle);
  box(g, -34, -30, 34, 30, 0.12, 0.42, m);
  box(g, -34, 18, 34, 30, 0.42, 0.85, m);
  box(g, -34, -30, -26, 18, 0.42, 0.6, m); box(g, 26, -30, 34, 18, 0.42, 0.6, m);
  box(g, -26, -28, 26, 18, 0.42, 0.5, M.linen);
  [[-32, -28], [28, -28], [-32, 25], [28, 25]].forEach(([a, b]) => box(g, a, b, a + 4, b + 4, 0, 0.12, M.walnut));
  return g;
}
function books(g, x1, y, x2, h, depthY = 20, axis = 'x') {
  const cols = [M.terra, M.blue, M.mustard, M.sage, M.offwhite, M.charcoal];
  let p = x1, i = 0;
  while (p < x2 - 3) {
    const w = 3 + ((i * 7) % 4), hh = 0.2 + ((i * 13) % 7) / 100;
    if (axis === 'x') box(g, p, y, p + w, y + depthY, h, h + hh, cols[i % cols.length]);
    else box(g, y, p, y + depthY, p + w, h, h + hh, cols[i % cols.length]);
    p += w + 0.6; i++;
  }
}
function shelfUnit(name, room, x1, y1, x2, y2, levels, axis = 'x') {
  const g = item(name, room);
  const top = levels * 0.38 + 0.05;
  if (axis === 'x') { box(g, x1, y1, x1 + 2, y2, 0, top, M.oak); box(g, x2 - 2, y1, x2, y2, 0, top, M.oak); }
  else { box(g, x1, y1, x2, y1 + 2, 0, top, M.oak); box(g, x1, y2 - 2, x2, y2, 0, top, M.oak); }
  for (let i = 0; i <= levels; i++) {
    const h = i * 0.38;
    box(g, x1, y1, x2, y2, h, h + 0.03, M.oak);
    if (i < levels) {
      if (axis === 'x') books(g, x1 + 3, y1 + 3, x2 - 3 - (i % 2) * 18, h + 0.03, (y2 - y1) - 6, 'x');
      else books(g, y1 + 3, x1 + 3, y2 - 3 - (i % 2) * 18, h + 0.03, (x2 - x1) - 6, 'y');
    }
  }
  return g;
}
function clothes(g, x1, y1, x2, y2, along, top = 1.7) {
  const cols = [M.blue, M.offwhite, M.charcoal, M.terra, M.sage, M.linen, M.grey, M.mustard];
  box(g, along === 'y' ? (x1 + x2) / 2 - 1 : x1, along === 'y' ? y1 : (y1 + y2) / 2 - 1,
    along === 'y' ? (x1 + x2) / 2 + 1 : x2, along === 'y' ? y2 : (y1 + y2) / 2 + 1, top, top + 0.02, M.chrome);
  let i = 0;
  for (let p = (along === 'y' ? y1 : x1) + 3; p < (along === 'y' ? y2 : x2) - 3; p += 5.5, i++) {
    const len = 0.6 + ((i * 37) % 45) / 100;
    if (along === 'y') box(g, x1 + 3, p, x2 - 3, p + 2.4, top - len, top - 0.04, cols[(i * 3) % cols.length]);
    else box(g, p, y1 + 3, p + 2.4, y2 - 3, top - len, top - 0.04, cols[(i * 3) % cols.length]);
  }
}

/* Chambre parentale */
{
  const R = 'Chambre parentale';
  rug('Tapis en laine', R, 595, 200, 790, 420, M.rugA);
  const bed = item('Lit double 160 × 200', R);
  box(bed, 543, 225, 723, 380, 0.06, 0.32, M.oak);
  box(bed, 548, 230, 718, 375, 0.32, 0.54, M.white);
  box(bed, 604, 227, 721, 378, 0.54, 0.6, M.blue);
  box(bed, 688, 227, 721, 378, 0.4, 0.54, M.blue);
  box(bed, 538, 218, 552, 387, 0.06, 1.1, M.linen);
  box(bed, 556, 238, 598, 297, 0.54, 0.66, M.offwhite);
  box(bed, 556, 308, 598, 367, 0.54, 0.66, M.offwhite);
  box(bed, 560, 260, 600, 345, 0.6, 0.68, M.terra);
  [[545, 228], [716, 228], [545, 372], [716, 372]].forEach(([a, b]) => box(bed, a, b, a + 5, b + 5, 0, 0.06, M.walnut));
  [[172, 214], [392, 432]].forEach(([y1, y2], i) => {
    const n = item('Table de chevet', R);
    box(n, 540, y1, 578, y2, 0, 0.5, M.oak); box(n, 541, y1 + 2, 577, y2 - 2, 0.25, 0.26, M.walnut);
    tableLamp(n, 559, (y1 + y2) / 2, 0.5); void i;
  });
  const dr = item('Commode 6 tiroirs', R);
  box(dr, 792, 250, 826, 400, 0, 0.85, M.offwhite);
  for (let k = 0; k < 3; k++) box(dr, 790, 255, 792, 395, 0.12 + k * 0.25, 0.14 + k * 0.25, M.walnut);
  box(dr, 795, 360, 822, 385, 0.85, 1.05, M.mirror);
  ball(dr, 808, 290, 8, 0.92, M.terra, 1.4);
  armchair('Fauteuil de lecture', R, 768, 196, face(768, 196, 700, 260), M.sage);
  floorLamp('Liseuse', R, 812, 168);
  plant('Plante (monstera)', R, 562, 452, 0.9);
}
/* Dressing */
{
  const R = 'Dressing';
  const g = item('Penderie en U', R);
  clothes(g, 542, 494, 582, 666, 'y');
  clothes(g, 678, 494, 716, 666, 'y');
  clothes(g, 582, 628, 678, 666, 'x', 1.75);
  box(g, 542, 494, 582, 666, 1.85, 1.88, M.oak);
  box(g, 678, 494, 716, 666, 1.85, 1.88, M.oak);
  box(g, 545, 600, 580, 660, 0, 0.3, M.oakDark);
  rug('Petit tapis rond', R, 600, 540, 660, 600, M.rugC);
  const pouf = item('Pouf', R); cyl(pouf, 630, 570, 18, 0, 0.42, M.mustard);
}
/* Deuxième chambre */
{
  const R = 'Deuxième chambre';
  const r = item('Tapis rond', R); cyl(r, 925, 420, 62, 0, 0.012, M.rugD);
  const bed = item('Lit simple 90 × 190', R);
  box(bed, 842, 155, 922, 330, 0.06, 0.3, M.walnut);
  box(bed, 846, 160, 918, 326, 0.3, 0.5, M.white);
  box(bed, 846, 200, 920, 328, 0.5, 0.56, M.sage);
  box(bed, 850, 164, 914, 195, 0.5, 0.62, M.offwhite);
  box(bed, 842, 152, 922, 158, 0.06, 0.95, M.walnut);
  const desk = item('Bureau', R);
  box(desk, 986, 155, 1085, 203, 0.72, 0.76, M.oak);
  [[988, 157], [1080, 157], [988, 198], [1080, 198]].forEach(([a, b]) => box(desk, a, b, a + 3, b + 3, 0, 0.72, M.charcoal));
  box(desk, 1000, 158, 1040, 160, 0.76, 1.08, M.screen); box(desk, 1018, 160, 1022, 170, 0.76, 0.9, M.charcoal);
  tableLamp(desk, 1068, 172, 0.76);
  chair('Chaise de bureau', R, 1036, 226, face(1036, 226, 1036, 170), M.charcoal, M.blue);
  const d2 = item('Coiffeuse / bureau', R);
  box(d2, 1035, 362, 1085, 462, 0.72, 0.76, M.oak);
  box(d2, 1037, 364, 1083, 460, 0, 0.72, M.offwhite);
  box(d2, 1080, 380, 1084, 445, 0.95, 1.55, M.mirror);
  box(d2, 1045, 395, 1070, 430, 0.76, 0.78, M.charcoal);
  chair('Chaise', R, 1012, 412, face(1012, 412, 1060, 412), M.oak, M.linen);
  shelfUnit('Bibliothèque', R, 928, 156, 980, 184, 4);
  const w = item('Armoire coulissante', R);
  box(w, 945, 497, 1087, 553, 0, 2.2, M.offwhite);
  box(w, 1014, 497, 1018, 553, 0, 2.2, M.oak);
  box(w, 1008, 494, 1011, 497, 0.9, 1.3, M.chrome); box(w, 1021, 494, 1024, 497, 0.9, 1.3, M.chrome);
  const p = item('Pouf poire', R); ball(p, 880, 455, 30, 0.22, M.terra, 0.7);
  plant('Plante (ficus)', R, 1060, 280, 0.8);
}
/* Salle de bain */
{
  const R = 'Salle de bain';
  const t = item('Baignoire', R);
  box(t, 540, 684, 608, 822, 0, 0.12, M.porcelain);
  box(t, 540, 684, 548, 822, 0.12, 0.56, M.porcelain); box(t, 600, 684, 608, 822, 0.12, 0.56, M.porcelain);
  box(t, 548, 684, 600, 692, 0.12, 0.56, M.porcelain); box(t, 548, 814, 600, 822, 0.12, 0.56, M.porcelain);
  box(t, 548, 692, 600, 814, 0.12, 0.4, mat(0x9fd0e0, 0.1, 0, { transparent: true, opacity: 0.7 }), { cast: false });
  cyl(t, 574, 817, 2.5, 0.56, 0.75, M.chrome);
  box(t, 606, 684, 608, 822, 1.0, 2.0, mat(0xe8eef0, 0.8, 0, { transparent: true, opacity: 0.55 }), { cast: false });
  const wc = item('Toilettes', R);
  cyl(wc, 650, 785, 15, 0, 0.38, M.porcelain, 17);
  box(wc, 630, 808, 670, 823, 0.38, 0.78, M.porcelain);
  cyl(wc, 650, 785, 18, 0.38, 0.42, M.porcelain);
  const v = item('Meuble vasque', R);
  box(v, 690, 775, 818, 822, 0.1, 0.82, M.oak);
  box(v, 688, 773, 820, 824, 0.82, 0.86, M.white);
  cyl(v, 752, 797, 19, 0.86, 0.95, M.porcelain, 21);
  cyl(v, 752, 818, 2, 0.86, 1.05, M.chrome);
  box(v, 704, 822, 802, 825, 1.1, 1.85, M.mirror);
  const tw = item('Porte-serviettes', R);
  box(tw, 822, 700, 825, 760, 1.2, 1.22, M.chrome);
  box(tw, 816, 703, 822, 757, 0.75, 1.22, M.blue);
  rug('Tapis de bain', R, 614, 720, 664, 775, M.rugB);
  plant('Plante (fougère)', R, 798, 700, 0.6);
}
/* Buanderie */
{
  const R = 'Buanderie';
  const front = (g, cx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 10, 28), M.chrome);
    ring.position.set(X(cx), 0.42, Z(741)); g.add(ring);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(0.19, 28), mat(0x3a4a55, 0.1, 0.3));
    gl.position.set(X(cx), 0.42, Z(740.5)); gl.rotation.y = Math.PI; g.add(gl);
  };
  const wm = item('Lave-linge', R); box(wm, 858, 742, 920, 808, 0, 0.85, M.white); front(wm, 889);
  box(wm, 862, 741, 900, 742, 0.75, 0.8, M.charcoal);
  const dr = item('Sèche-linge', R); box(dr, 933, 742, 995, 808, 0, 0.85, M.white); front(dr, 964);
  box(dr, 937, 741, 975, 742, 0.75, 0.8, M.charcoal);
  const sh = item('Étagère de rangement', R);
  box(sh, 848, 790, 1012, 822, 1.45, 1.48, M.oak);
  box(sh, 860, 795, 900, 818, 1.48, 1.68, M.linen); box(sh, 910, 795, 950, 818, 1.48, 1.62, M.sage);
  cyl(sh, 975, 806, 9, 1.48, 1.75, M.blue);
  const b = item('Panier à linge', R); cyl(b, 990, 712, 15, 0, 0.5, M.linen, 17);
}
/* Entrée et couloir */
{
  const R = 'Entrée';
  rug('Paillasson', R, 1050, 935, 1118, 972, M.charcoal);
  const bench = item('Banc à chaussures', R);
  box(bench, 1027, 705, 1067, 825, 0.42, 0.47, M.oak);
  box(bench, 1027, 705, 1067, 825, 0.04, 0.07, M.oak);
  box(bench, 1027, 705, 1031, 825, 0, 0.47, M.oak); box(bench, 1063, 705, 1067, 825, 0, 0.47, M.oak);
  [[1035, 720], [1035, 760], [1035, 790]].forEach(([a, b], i) => box(bench, a, b, a + 26, b + 10, 0.07, 0.17, [M.charcoal, M.terra, M.offwhite][i]));
  const hooks = item('Patère et manteaux', R);
  box(hooks, 1025, 712, 1029, 818, 1.62, 1.68, M.walnut);
  [[720, M.charcoal], [745, M.mustard], [772, M.blue], [800, M.grey]].forEach(([y, m]) => box(hooks, 1029, y, 1046, y + 18, 0.85, 1.62, m));
  const cl = item("Placard d'entrée", R);
  clothes(cl, 952, 848, 1013, 976, 'y');
  box(cl, 952, 848, 1013, 976, 1.85, 1.88, M.oak);
  plant('Plante (sansevieria)', R, 1142, 955, 0.6);
  const C = 'Couloir';
  rug('Tapis de couloir', C, 760, 592, 1060, 642, M.rugC);
  const con = item('Console', C);
  box(con, 950, 567, 1070, 598, 0.78, 0.82, M.walnut);
  [[952, 569], [1065, 569], [952, 593], [1065, 593]].forEach(([a, b]) => box(con, a, b, a + 3, b + 3, 0, 0.78, M.charcoal));
  box(con, 975, 565, 1045, 568, 1.1, 1.7, M.mirror);
  cyl(con, 1050, 582, 7, 0.82, 1.05, M.terra, 5);
  box(con, 960, 572, 990, 592, 0.82, 0.86, M.linen);
}
/* Séjour */
{
  const R = 'Séjour';
  rug('Tapis du salon', R, 1135, 300, 1405, 540, M.rugB);
  const s = item('Canapé 3 places', R);
  box(s, 1104, 324, 1174, 514, 0, 0.1, M.charcoal);
  box(s, 1100, 320, 1178, 518, 0.1, 0.42, M.grey);
  box(s, 1100, 320, 1120, 518, 0.42, 0.86, M.grey);
  box(s, 1100, 320, 1178, 337, 0.42, 0.62, M.grey); box(s, 1100, 501, 1178, 518, 0.42, 0.62, M.grey);
  [[338, 392], [393, 446], [447, 500]].forEach(([a, b]) => box(s, 1121, a + 1, 1176, b - 1, 0.42, 0.52, M.grey));
  box(s, 1122, 345, 1140, 380, 0.52, 0.78, M.mustard); box(s, 1122, 460, 1140, 494, 0.52, 0.78, M.terra);
  const ct = item('Table basse', R);
  box(ct, 1215, 368, 1272, 470, 0.36, 0.41, M.oak);
  box(ct, 1218, 371, 1269, 467, 0.08, 0.1, M.oak);
  [[1217, 370], [1266, 370], [1217, 464], [1266, 464]].forEach(([a, b]) => box(ct, a, b, a + 4, b + 4, 0, 0.36, M.walnut));
  box(ct, 1225, 385, 1255, 405, 0.41, 0.45, M.blue); box(ct, 1227, 387, 1253, 403, 0.45, 0.48, M.offwhite);
  cyl(ct, 1245, 440, 9, 0.41, 0.48, M.pot); ball(ct, 1245, 440, 11, 0.54, M.leafLight);
  const tv = item('Meuble TV et téléviseur', R);
  box(tv, 1423, 352, 1461, 487, 0.05, 0.5, M.walnut);
  box(tv, 1421, 355, 1423, 484, 0.12, 0.45, M.oak);
  box(tv, 1440, 365, 1445, 475, 0.66, 1.28, M.screen);
  box(tv, 1438, 410, 1447, 430, 0.5, 0.66, M.charcoal);
  box(tv, 1430, 460, 1450, 480, 0.5, 0.52, M.charcoal);
  armchair('Fauteuil', R, 1400, 312, face(1400, 312, 1300, 400), M.terra);
  floorLamp('Lampadaire', R, 1124, 292);
  shelfUnit('Étagère à livres', R, 1186, 268, 1262, 298, 5);
  plant('Grande plante (olivier)', R, 1446, 528, 1.2);
  plant('Plante (pilea)', R, 1290, 290, 0.6);
}
/* Salle à manger */
{
  const R = 'Coin repas';
  const t = item('Table ronde Ø 100', R);
  cyl(t, 1387, 598, 48, 0.72, 0.76, M.oak, 48, 40);
  cyl(t, 1387, 598, 5, 0.05, 0.72, M.walnut); cyl(t, 1387, 598, 22, 0, 0.05, M.walnut);
  cyl(t, 1387, 598, 14, 0.76, 0.79, M.offwhite); ball(t, 1387, 598, 5, 0.82, M.terra); ball(t, 1394, 592, 5, 0.82, M.mustard);
  [[1340, 551], [1434, 551], [1340, 645], [1434, 645]].forEach(([cx, cy]) => chair('Chaise', R, cx, cy, face(cx, cy, 1387, 598)));
  const pend = item('Suspension', R);
  cyl(pend, 1387, 598, 0.6, 1.75, H, M.charcoal);
  cyl(pend, 1387, 598, 22, 1.55, 1.75, M.charcoal, 5);
  lampLight(1387, 598, 1.5, 4, 5);
}
/* Cuisine */
{
  const R = 'Cuisine';
  const top = mat(0x2f3436, 0.4);
  const isl = item('Îlot avec évier', R);
  box(isl, 1205, 704, 1398, 773, 0, 0.9, M.white);
  box(isl, 1200, 700, 1402, 777, 0.9, 0.94, top);
  box(isl, 1275, 727, 1335, 768, 0.94, 0.945, M.steel);
  cyl(isl, 1305, 770, 2, 0.94, 1.2, M.chrome);
  box(isl, 1300, 750, 1310, 770, 1.18, 1.2, M.chrome);
  cyl(isl, 1235, 735, 14, 0.94, 1.0, M.offwhite); ball(isl, 1232, 734, 5, 1.0, M.mustard); ball(isl, 1240, 738, 5, 1.0, M.terra); ball(isl, 1236, 728, 5, 1.01, M.leafLight);
  const run = item('Plan de travail et placards', R);
  box(run, 1402, 702, 1461, 976, 0, 0.9, M.white); box(run, 1400, 700, 1463, 978, 0.9, 0.94, top);
  box(run, 1257, 914, 1400, 976, 0, 0.9, M.white); box(run, 1255, 912, 1400, 978, 0.9, 0.94, top);
  for (let x = 1260; x < 1400; x += 47) box(run, x, 912, x + 1, 913, 0.05, 0.88, M.offwhite);
  box(run, 1255, 952, 1463, 978, 1.5, 2.25, M.white);
  box(run, 1437, 700, 1463, 805, 1.5, 2.25, M.white);
  box(run, 1437, 875, 1463, 952, 1.5, 2.25, M.white);
  box(run, 1300, 958, 1330, 975, 0.94, 0.98, M.oak);
  cyl(run, 1360, 965, 8, 0.94, 1.15, M.charcoal, 7);
  const st = item('Plaque de cuisson et hotte', R);
  box(st, 1404, 810, 1458, 870, 0.94, 0.95, M.black);
  [[1418, 825], [1444, 825], [1418, 855], [1444, 855]].forEach(([a, b]) => cyl(st, a, b, 8, 0.95, 0.952, mat(0x55595c, 0.6)));
  box(st, 1430, 808, 1463, 872, 1.6, 1.7, M.steel); box(st, 1445, 825, 1463, 855, 1.7, H, M.steel);
  box(st, 1398, 812, 1401, 868, 0.15, 0.8, M.charcoal);
  const fr = item('Réfrigérateur', R);
  box(fr, 1175, 905, 1255, 978, 0, 1.95, M.steel);
  box(fr, 1175, 903, 1255, 905, 1.2, 1.21, M.charcoal);
  box(fr, 1245, 900, 1249, 903, 0.6, 1.1, M.chrome); box(fr, 1245, 900, 1249, 903, 1.3, 1.8, M.chrome);
  [[1245, 690], [1303, 690]].forEach(([cx, cy]) => {
    const g = item('Tabouret de bar', R);
    cyl(g, cx, cy, 16, 0.64, 0.7, M.walnut); cyl(g, cx, cy, 2, 0.05, 0.64, M.charcoal); cyl(g, cx, cy, 14, 0, 0.05, M.charcoal);
    const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.008, 6, 20), M.charcoal);
    ringM.rotation.x = Math.PI / 2; ringM.position.set(X(cx), 0.3, Z(cy)); g.add(ringM);
  });
  rug('Tapis de cuisine', R, 1260, 860, 1390, 900, M.rugA);
  plant('Herbes aromatiques', R, 1420, 720, 0.4, 0.94);
}
/* Balcon */
{
  const R = 'Balcon';
  armchair('Fauteuil de jardin', R, 1152, 190, face(1152, 190, 1230, 120), M.linen);
  armchair('Fauteuil de jardin', R, 1425, 190, face(1425, 190, 1360, 120), M.linen);
  const t = item("Table d'appoint", R);
  cyl(t, 1366, 212, 21, 0.48, 0.51, M.charcoal); cyl(t, 1366, 212, 2, 0, 0.48, M.charcoal);
  cyl(t, 1372, 206, 5, 0.51, 0.6, M.porcelain);
  const pl = item('Jardinière', R);
  box(pl, 1190, 72, 1340, 102, 0, 0.4, M.walnut);
  for (let x = 1200; x < 1335; x += 22) ball(pl, x, 87, 14, 0.5 + ((x / 22) % 2) * 0.05, x % 44 ? M.leaf : M.leafLight);
  rug("Tapis d'extérieur", R, 1200, 140, 1340, 230, M.rugD);
  plant('Plante (palmier)', R, 1445, 92, 1.0);
}

/* ---------- Pièces : étiquettes et navigation ---------- */
const rooms = [
  { id: 'master', name: 'Chambre parentale', area: '≈ 10 m²', at: [683, 330], rect: [538, 152, 828, 555] },
  { id: 'second', name: 'Deuxième chambre', area: '≈ 10 m²', at: [962, 330], rect: [842, 152, 1087, 555] },
  { id: 'living', name: 'Séjour', area: '≈ 15 m²', at: [1300, 420], rect: [1100, 265, 1463, 560] },
  { id: 'dining', name: 'Coin repas', area: 'ouvert', at: [1387, 598], rect: [1300, 520, 1463, 690] },
  { id: 'kitchen', name: 'Cuisine', area: '≈ 9 m²', at: [1300, 840], rect: [1163, 670, 1463, 978] },
  { id: 'balcony', name: 'Balcon', area: '≈ 6 m²', at: [1285, 150], rect: [1100, 68, 1470, 240] },
  { id: 'bath', name: 'Salle de bain', area: '≈ 4 m²', at: [680, 740], rect: [538, 680, 820, 825] },
  { id: 'utility', name: 'Buanderie', area: '≈ 2,5 m²', at: [928, 712], rect: [840, 680, 1015, 825] },
  { id: 'dressing', name: 'Dressing', area: '≈ 3 m²', at: [630, 545], rect: [538, 488, 720, 670] },
  { id: 'entry', name: 'Entrée et couloir', area: '≈ 8 m²', at: [1092, 870], rect: [740, 565, 1163, 978] },
];
const labelsEl = document.getElementById('labels');
const roomsEl = document.getElementById('rooms');
rooms.forEach((r) => {
  const b = document.createElement('button');
  b.type = 'button'; b.id = 'room-' + r.id; b.setAttribute('aria-pressed', 'false');
  b.innerHTML = r.name + '<span>' + r.area + '</span>';
  b.addEventListener('click', () => focusRoom(r));
  roomsEl.appendChild(b);
  const l = document.createElement('div');
  l.className = 'lbl'; l.textContent = r.name; l.tabIndex = -1;
  l.addEventListener('click', () => focusRoom(r));
  labelsEl.appendChild(l); r.el = l; r.btn = b;
});

/* ---------- Caméra : animations ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let tween = null;
function flyTo(pos, target, dur = 0.9) {
  if (reduce) dur = 0.001;
  tween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, t: 0, dur };
}
function overviewPos() {
  const k = Math.max(1, 0.68 / camera.aspect);
  return new THREE.Vector3(0.2 * k + 0.4, 12.2 * k, 9.5 * k + 0.3);
}
const overview = () => flyTo(overviewPos(), new THREE.Vector3(0.4, 0, 0.3));
let state = { walk: false, top: false, low: false, furn: true, night: false, room: null };

function setPressed(act, v) { document.querySelector(`[data-act="${act}"]`).setAttribute('aria-pressed', String(v)); }
function markRoom(r) {
  state.room = r;
  rooms.forEach((o) => o.btn.setAttribute('aria-pressed', String(o === r)));
}
function focusRoom(r) {
  markRoom(r);
  const [x1, y1, x2, y2] = r.rect;
  const c = new THREE.Vector3(X((x1 + x2) / 2), 0, Z((y1 + y2) / 2));
  if (state.walk) {
    const eye = c.clone().setY(1.6);
    const dir = new THREE.Vector3().subVectors(controls.target, camera.position).normalize();
    flyTo(eye.clone().sub(dir.multiplyScalar(0.01)), eye, 0.8);
    return;
  }
  const s = Math.max(x2 - x1, y2 - y1) * S;
  if (state.top) { flyTo(new THREE.Vector3(c.x, 2.2 * s + 3, c.z + 0.01), c); return; }
  flyTo(new THREE.Vector3(c.x + 0.25 * s, 1.7 * s + 3, c.z + 0.65 * s + 1.3), c.clone().setY(0.4));
}

/* ---------- Boutons ---------- */
let wallScale = 1, wallTarget = 1;
const actions = {
  view() {
    if (state.walk) actions.walk();
    state.top = !state.top; setPressed('view', state.top);
    if (state.top) flyTo(new THREE.Vector3(0.4, 17, 0.31), new THREE.Vector3(0.4, 0, 0.3));
    else overview();
  },
  walls() { state.low = !state.low; setPressed('walls', state.low); wallTarget = state.low ? 0.35 : 1; },
  furn() {
    state.furn = !state.furn; setPressed('furn', state.furn); furniture.visible = state.furn;
    lamps.forEach((o) => (o.l.visible = state.furn));
  },
  night() {
    state.night = !state.night; setPressed('night', state.night);
    hemi.intensity = state.night ? 0.12 : 1.25;
    scene.environmentIntensity = state.night ? 0.04 : 0.35;
    sun.intensity = state.night ? 0.05 : 2.4;
    lamps.forEach((o) => (o.l.intensity = state.night ? o.on : 0));
    M.shade.emissiveIntensity = state.night ? 1.6 : 0;
    renderer.toneMappingExposure = state.night ? 1.35 : 1.05;
  },
  walk() {
    state.walk = !state.walk; setPressed('walk', state.walk);
    if (state.walk) {
      if (state.top) { state.top = false; setPressed('view', false); }
      Object.assign(controls, { minDistance: 0.001, maxDistance: 0.05, enableZoom: false, enablePan: false, rotateSpeed: -0.35, maxPolarAngle: 2.7, minPolarAngle: 0.35 });
      const eye = new THREE.Vector3(X(1085), 1.6, Z(900));
      flyTo(eye.clone().add(new THREE.Vector3(0, 0, 0.01)), eye, 1.1);
      markRoom(rooms.find((r) => r.id === 'entry'));
      hint('Visite : flèches ou ZQSD pour avancer · glisser pour regarder · toucher le sol pour s\'y rendre');
    } else {
      Object.assign(controls, { minDistance: 2, maxDistance: 30, enableZoom: true, enablePan: true, rotateSpeed: 1, maxPolarAngle: 1.42, minPolarAngle: 0 });
      overview(); markRoom(null);
      hint('Glisser pour tourner · molette ou pincer pour zoomer · cliquer une porte pour l\'ouvrir');
    }
  },
  reset() {
    if (state.walk) { actions.walk(); return; }
    if (state.top) { state.top = false; setPressed('view', false); }
    markRoom(null); overview();
  },
};
document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => actions[b.dataset.act]()));
const hintEl = document.getElementById('hint');
function hint(t) { hintEl.textContent = t; hintEl.style.opacity = 1; }

/* ---------- Clavier (mode visite) ---------- */
const keys = new Set();
addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('button')) return;
  keys.add(e.key.toLowerCase());
  if (state.walk && e.key.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());

/* ---------- Pointeur : survol, clic portes, déplacement ---------- */
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const tip = document.getElementById('tip');
let down = null, tipTimer = 0;
function pick(e, list) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  return ray.intersectObjects(list, true);
}
function owner(o) { while (o && !o.userData.name && !o.userData.door) o = o.parent; return o; }
function showTip(e, html) {
  tip.innerHTML = html; tip.hidden = false;
  const r = canvas.getBoundingClientRect();
  const x = Math.min(e.clientX - r.left, r.width - 200);
  tip.style.left = x + 'px'; tip.style.top = (e.clientY - r.top) + 'px';
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function describe(hit) {
  const o = owner(hit.object);
  if (!o) return null;
  if (o.userData.door) { const d = o.userData.door; return esc(d.name) + '<small>' + (d.isOpen ? 'Cliquer pour fermer' : 'Cliquer pour ouvrir') + '</small>'; }
  return esc(o.userData.name) + '<small>' + esc(o.userData.room) + '</small>';
}
const pickables = () => (state.furn ? [furniture, arch] : [arch]);
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || down) return;
  const hits = pick(e, pickables());
  const html = hits.length ? describe(hits[0]) : null;
  canvas.style.cursor = html && owner(hits[0].object)?.userData.door ? 'pointer' : '';
  if (html) showTip(e, html); else tip.hidden = true;
});
canvas.addEventListener('pointerleave', () => (tip.hidden = true));
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; tip.hidden = true; });
canvas.addEventListener('pointerup', (e) => {
  if (!down) return;
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
  if (moved > 6) return;
  const hits = pick(e, pickables());
  const first = hits[0];
  const o = first && owner(first.object);
  if (o && o.userData.door) {
    const d = o.userData.door; d.isOpen = !d.isOpen;
    showTip(e, describe(first)); return;
  }
  if (state.walk) {
    const f = pick(e, [floors])[0];
    if (f) {
      const eye = new THREE.Vector3(f.point.x, 1.6, f.point.z);
      const dir = new THREE.Vector3().subVectors(controls.target, camera.position).normalize();
      flyTo(eye.clone().sub(dir.multiplyScalar(0.01)), eye, 0.7);
    }
    return;
  }
  if (first) {
    const html = describe(first);
    if (html) { showTip(e, html); clearTimeout(tipTimer); tipTimer = setTimeout(() => (tip.hidden = true), 2200); }
  }
});

/* ---------- Boucle ---------- */
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < 700 ? 52 : 40;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);
resize();

camera.position.copy(overviewPos());
controls.target.set(0.4, 0, 0.3);
const clock = new THREE.Clock();
const v = new THREE.Vector3(), fwd = new THREE.Vector3(), side = new THREE.Vector3();
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
let first = true;

function frame() {
  const raw = clock.getDelta();
  const dt = Math.min(raw, 0.05);
  if (tween) {
    tween.t += Math.min(raw, 0.25) / tween.dur;
    const k = ease(Math.min(tween.t, 1));
    camera.position.lerpVectors(tween.p0, tween.p1, k);
    controls.target.lerpVectors(tween.t0, tween.t1, k);
    if (tween.t >= 1) tween = null;
  }
  if (state.walk && !tween) {
    fwd.subVectors(controls.target, camera.position).setY(0).normalize();
    side.crossVectors(fwd, camera.up).normalize();
    v.set(0, 0, 0);
    if (keys.has('arrowup') || keys.has('z') || keys.has('w')) v.add(fwd);
    if (keys.has('arrowdown') || keys.has('s')) v.sub(fwd);
    if (keys.has('arrowright') || keys.has('d')) v.add(side);
    if (keys.has('arrowleft') || keys.has('q') || keys.has('a')) v.sub(side);
    if (v.lengthSq()) { v.normalize().multiplyScalar(2 * dt); camera.position.add(v); controls.target.add(v); }
  }
  controls.update();

  // portes
  doors.forEach((d) => {
    const goal = d.isOpen ? d.open : d.closed;
    if (d.kind === 'slide') d.pivot.position.x += (goal - d.pivot.position.x) * Math.min(1, dt * 6);
    else d.pivot.rotation.y += (goal - d.pivot.rotation.y) * Math.min(1, dt * 6);
  });
  // murs hauts / bas
  wallScale += (wallTarget - wallScale) * Math.min(1, dt * (reduce ? 60 : 6));
  arch.scale.y = wallScale;

  // étiquettes des pièces
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const lh = state.low ? 1.3 : 2.75;
  rooms.forEach((r) => {
    if (state.walk) { r.el.style.opacity = 0; r.el.style.pointerEvents = 'none'; return; }
    v.set(X(r.at[0]), lh, Z(r.at[1])).project(camera);
    const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
    r.el.style.opacity = vis ? (state.room && state.room !== r ? 0.55 : 1) : 0;
    r.el.style.pointerEvents = vis ? 'auto' : 'none';
    r.el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%,-50%)`;
  });

  renderer.render(scene, camera);
  if (first) { first = false; document.getElementById('loading').classList.add('done'); }
  requestAnimationFrame(frame);
}
frame();
setTimeout(() => (hintEl.style.opacity = 0.0), 9000);
