// Cenário: terreno, céu, rio, plantas e animais
import * as T from '../vendor/three.min.js';
import { jornada } from './qual.js';
const lugar = jornada >= 5 && jornada <= 8 ? 4 : jornada;   // as Jornadas 5 a 8 acontecem no mesmo vale da Jornada 4
import { camada, detalhar, mancha } from './texturas.js';
import { criarAmbiente } from './ambiente.js';
import { solida, folhas, copa, carta, matPlanta, matBicho } from './plantas.js';
import { criarCapimVivo } from './capim.js';

export const SOL_AZ = Math.PI - .33;   // o sol nasce atrás do rio, um pouco à direita

// ---------- números aleatórios repetíveis, para o mundo ser sempre o mesmo
let semente = [, 7, 4421, 913, 2609][lugar];
export const sorte = () => { semente = (semente * 16807) % 2147483647; return semente / 2147483647; };
export const entre = (a, b) => a + (b - a) * sorte();
export const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- cada jornada acontece em um lugar diferente
const LUGAR = {
  // um vale do Crescente Fértil: a várzea do rio, a oeste, e a encosta de um morro, a leste
  4: { tons: { fundo: '#2c3a2a', raso: '#7d6f4c', serra: ['#6f7a4c', '#9a8c70'] }, rio: x => -35.6 + 1.5 * Math.sin(x * .06 + .5) + .6 * Math.sin(x * .17), colina: [58, 4, 10, 430], girafas: false, carvalhos: true, trilhas: [[[2.4, -3], [5.6, -5.4], [8.6, -8.4]], [[-2.8, .6], [-6, 2.6], [-9.4, 4.8]], [[-2.6, -3], [-9, -7], [-17.4, -11]], [[3, .4], [10, 1.4], [17.6, 2]]],
    limpo: [9, -9], arvore: [0, 0], batido: [[9, -9, 3.6], [-10, 5.4, 3.6], [-17.4, -11, 2.4], [17.6, 2, 2.4]],
    // terreno nivelado: [x, z, raio do centro, raio da borda, altura, fundo]
    nivel: [[-33, -13, 12, 27, .1, 0], [28, -4, 1.9, 4.6, 1.72, .75], [9, -9, 3, 6, .1, 0]],
    // nas duas áreas da planta, só há as árvores e as pedras que aparecem nela
    vazio: [[-47, -17, -36, 3], [17, 47, -15, 23], [-13.4, -5, 2, 9.4], [3, 13, -13, -4.6]],
    solo: (x, z) => x < -16 && z < -12 ? ['#754c2f', suave(-16.4, -19, x) * suave(-12, -14.4, z + .9 * Math.sin(x * .5) + .5 * Math.sin(x * 1.3)) * .85] : x > 17 && x < 36 && Math.abs(z) < 7 ? ['#754c2f', .85 * suave(7, 5.4, Math.abs(z)) * suave(17, 19, x) * suave(36, 33.4, x)] : x > 14 ? ['#d8b88a', .75 * suave(14, 24, x) * suave(6.2, 9, Math.abs(z) + Math.max(0, x - 33))] : null,
    fixas: [[-44, 0, 1, 0], [-40, -4.2, .85, 1], [-24.4, .4, .95, 1], [-20, -.4, 1.1, 0], [-20.4, -4.4, .9, 1], [36, 20.4, 1, 0], [32.2, 20, .9, 1], [36.4, 16.2, .95, 1], [24, 16.4, 1, 0], [20, -11.6, 1.05, 1], [40, -12, .95, 0],
      [-12.6, 13, 1.15, 0], [8.6, 14.4, 1.05, 1], [13.6, -18, 1.1, 0], [-6, 19, 1.2, 1], [-9.6, -17.6, 1, 0], [2, -21, 1.1, 1]],
    manada: [[[6, 38], [10, 41], [-22, 40]], [[14, 36], [-26, 43]]] },
  1: { tons: { fundo: '#38402a', raso: '#84694a', serra: ['#7f8450', '#a18c66'] }, rio: x => -32 + 5 * Math.sin(x * .06) + 2.5 * Math.sin(x * .13 + 1), colina: [-16, 7, 2.6, 70], trilhas: [[[.5, -3.6], [5, -9], [9.5, -13], [12.8, -16.2]], [[-2.8, .6], [-8, 3], [-14.5, 6]], [[-2, -3.4], [-7, -6]]],
    limpo: [14, -18], arvore: [25, -1], batido: [],
    fixas: [[-14.5, 9, 1.05, 1], [17, -6, 1.2, 0], [-19, -9, 1, 1], [10, 15, 1.1, 0], [24, 8, 1.3, 1], [-27, 1, 1.25, 0], [30, -14, 1.1, 1], [-8, 24, 1.2, 1]],
    manada: [[[-22, 33], [27, 26], [33, 31], [36, -2], [-38, -12]], [[-25, 36], [30, 28], [38, 1], [-41, -9]]] },
  // a costa do mar Vermelho, em tempo de seca
  3: { tons: { fundo: '#0f5a70', raso: '#6fb3a4', serra: ['#a5805c', '#c0a07a'] }, nivel: [[-4, 34, 5, 10, .35, .4]], rio: x => -24 + 2 * Math.sin(x * .07 + .6) + .8 * Math.sin(x * .19), mar: true, areia: true, colina: [21, 17, 3, 90], trilhas: [[[-1.4, -3], [-3, -5.4], [-1, -9], [2.6, -13.4]], [[-3, 2.4], [-8.6, 6.2]], [[2.6, -2.6], [8, -6.4], [12.4, -9.4]], [[3, 2.6], [8.4, 6.6]]],
    limpo: [14.5, -10], arvore: [12, 8], batido: [[14.5, -10, 4], [-13, 9, 5.4], [3, -13, 3], [-3.4, -7, 2.6], [-40, -9, 5], [9.6, .4, 3]],
    fixas: [[-15, -4, 1.05, 0], [17, 2, 1.15, 1], [-21, 5, 1, 1], [6, 18, 1.1, 0], [-9, 21, 1.2, 1], [28, 6, 1.2, 0], [-30, 12, 1.1, 1]],
    manada: [[[32, 38], [-34, 36]], [[36, 34]]] },
  2: { tons: { fundo: '#38402a', raso: '#84694a', serra: ['#7f8450', '#a18c66'] }, rio: x => -30 + 6 * Math.sin(x * .045 + 2.2) + 2 * Math.sin(x * .15), colina: [17, 11, 3.1, 80], trilhas: [[[9, -6], [10.4, -9.5], [10.6, -12.5], [13, -16.3], [13.4, -18.5]], [[2, -3], [5.5, -5], [8.2, -6]], [[-2.4, -3], [-6, -4.6]]],
    limpo: [3, -17], arvore: [9, -6], batido: [[9, -6, 3.4], [13, -16.3, 2.2], [-5.2, -14.6, 2.6]],
    fixas: [[-14, 11, 1.15, 0], [21, -8, 1.25, 1], [-21, -13, 1.1, 0], [8, 17, 1, 1], [-6, 21, 1.25, 0], [29, 3, 1.3, 0], [-29, 2, 1.2, 1], [33, -15, 1.1, 1]],
    manada: [[[-26, 30], [24, 33], [31, 35], [40, 6]], [[-29, 33], [27, 36]]] }
}[lugar];

// ---------- relevo
export const NIVEL_AGUA = -1;
export const rioZ = LUGAR.rio;
export const MAR = !!LUGAR.mar;   // no mar, a água segue até o horizonte
export const distRio = (x, z) => MAR ? Math.max(0, z - rioZ(x)) : Math.abs(z - rioZ(x));
function relevo(x, z) {
  const r = Math.hypot(x, z);
  let h = (.9 * Math.sin(x * .05 + 1) * Math.cos(z * .06) + .45 * Math.sin(x * .13) * Math.sin(z * .11 + 2)) * suave(5, 22, r);
  h += LUGAR.colina[2] * Math.exp(-((x - LUGAR.colina[0]) ** 2 + (z - LUGAR.colina[1]) ** 2) / LUGAR.colina[3]);   // colina do acampamento
  h += (1.5 + 2.5 * suave(-40, 40, z)) * suave(64, 112, r) * (1 + .5 * Math.sin(x * .07 + z * .05)); // bordas do vale
  for (const [a, b, r0, r1, y, fundo] of LUGAR.nivel || []) { const d = Math.hypot(x - a, z - b); h += (y - h) * suave(r1, r0, d); h -= fundo * suave(r0, r0 * .4, d); }
  const k = suave(13, 4.5, distRio(x, z));
  return h * (1 - k) - 2.3 * k;
}
const LADO = 240, N = 160, PASSO = LADO / N;
const grade = new Float32Array((N + 1) ** 2);
for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) grade[j * (N + 1) + i] = relevo(i * PASSO - LADO / 2, j * PASSO - LADO / 2);
// altura exata sobre os triângulos desenhados
export function altura(x, z) {
  const fx = Math.min(N - .001, Math.max(0, (x + LADO / 2) / PASSO)), fz = Math.min(N - .001, Math.max(0, (z + LADO / 2) / PASSO));
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, g = (a, b) => grade[b * (N + 1) + a];
  const a = g(i, j), b = g(i, j + 1), c = g(i + 1, j + 1), d = g(i + 1, j);
  return u + v <= 1 ? a + (d - a) * u + (b - a) * v : c + (b - c) * (1 - u) + (d - c) * (1 - v);
}

// ---------- caminhos batidos entre o acampamento e os lugares da história
const TRILHAS = LUGAR.trilhas, [LX, LZ] = LUGAR.limpo;
export function distTrilha(x, z) { let m = 99; for (const t of TRILHAS) for (let i = 0; i < t.length - 1; i++) { const [a, b] = t[i], [c, d] = t[i + 1], k = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); m = Math.min(m, Math.hypot(a + (c - a) * k - x, b + (d - b) * k - z)); } return m + .35 * Math.sin(x * 1.3 + z); }

// ---------- peças: junta várias formas, com cor e textura, em uma malha só
const _c = new T.Color();
// liso: usa curvas suaves; sem ele, as faces ficam marcadas
export function peca(geo, cor, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], q = null, var: v = .06, tex = 'liso', liso = false } = {}) {
  const g = liso || !geo.index ? geo.clone() : geo.toNonIndexed(); if (!liso) g.computeVertexNormals();
  const quat = q || new T.Quaternion().setFromEuler(new T.Euler(...r)); g.morphAttributes = {};
  g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...p), quat, new T.Vector3(...s)));
  const n = g.attributes.position.count, col = new Float32Array(n * 3), escolher = () => _c.set(Array.isArray(cor) ? cor[Math.floor(sorte() * cor.length)] : cor).multiplyScalar(1 + (sorte() - .5) * 2 * v);
  if (liso) { escolher(); for (let i = 0; i < n; i++) col.set([_c.r, _c.g, _c.b], i * 3); } else for (let i = 0; i < n; i += 3) { escolher(); for (let k = 0; k < 3; k++) col.set([_c.r, _c.g, _c.b], (i + k) * 3); }
  g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setAttribute('aTex', new T.BufferAttribute(new Float32Array(n).fill(camada(tex)), 1));
  const gi = new Int16Array(n * 4), qi = [quat.x, quat.y, quat.z, quat.w].map(x => Math.round(x * 32767)); for (let i = 0; i < n; i++) gi.set(qi, i * 4); g.setAttribute('aGiro', new T.BufferAttribute(gi, 4, true));
  return g;
}
export function juntar(lista) {
  const nv = lista.reduce((t, g) => t + g.attributes.position.count, 0), ni = lista.reduce((t, g) => t + (g.index ? g.index.count : g.attributes.position.count), 0);
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), tx = new Float32Array(nv), gi = new Int16Array(nv * 4), ix = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, k = 0;
  for (const g of lista) { const c = g.attributes.position.count; pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col.set(g.attributes.color.array, o * 3); tx.set(g.attributes.aTex.array, o); if (g.attributes.aGiro) gi.set(g.attributes.aGiro.array, o * 4); else for (let i = 0; i < c; i++) gi[(o + i) * 4 + 3] = 32767; if (g.index) for (let i = 0; i < g.index.count; i++) ix[k++] = g.index.getX(i) + o; else for (let i = 0; i < c; i++) ix[k++] = i + o; o += c; g.dispose(); }
  const r = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['aTex', tx, 1]].forEach(([n, a, t]) => r.setAttribute(n, new T.BufferAttribute(a, t))); r.setAttribute('aGiro', new T.BufferAttribute(gi, 4, true)); r.setIndex(new T.BufferAttribute(ix, 1)); return r;
}
const _cima = new T.Vector3(0, 1, 0);
export function haste(a, b, r1, r2, cor, lados = 6, extra = {}) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), len = d.length();
  return peca(new T.CylinderGeometry(r2, r1, len, lados, 1), cor, { p: A.add(B).multiplyScalar(.5).toArray(), q: new T.Quaternion().setFromUnitVectors(_cima, d.normalize()), liso: true, tex: 'casca', ...extra });
}
export const bola = (p, r, cor, s = [1, 1, 1], det = 1, extra = {}) => peca(new T.SphereGeometry(r, 8 + det * 5, 6 + det * 4), cor, { p, s, liso: true, ...extra });
// pedra irregular de cantos gastos
export function pedraGeo(seed = 1, det = 2) {
  const g = new T.SphereGeometry(1, det ? 12 + det * 8 : 7, det ? 9 + det * 6 : 5), p = g.attributes.position, v = new T.Vector3();
  const planos = Array.from({ length: 9 }, (_, i) => new T.Vector3(Math.sin(seed * 7 + i * 2.4), Math.sin(seed * 3 + i * 1.7), Math.cos(seed * 5 + i * 2.9)).normalize());
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); let k = 1; planos.forEach((n, j) => { const d = v.dot(n), c = .74 + .16 * ((Math.sin(seed + j * 3.3) + 1) / 2); if (d * k > c) k = c / d; }); k *= 1 + .03 * Math.sin(v.x * 9 + seed) * Math.sin(v.z * 8 + v.y * 7); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g;
}
export const matPadrao = detalhar(new T.MeshLambertMaterial({ vertexColors: true }));

// ---------- céu e luz ao longo do dia: 0 é antes do sol, 1 é o dia claro, 1.5 é o fim da tarde e 2 é a noite com lua
// "ceu" é a fotografia; "luz", "fs", "el" e "az" são a cor, a força e o lugar do sol (ou da lua); "amb" é a claridade que vem de todos os lados
const HORAS = [
  { t: 0, ceu: 'aurora', luz: '#ffb27a', fs: 3.4, el: 5.2, az: SOL_AZ, amb: 1.05, perto: 12, longe: 150 },
  { t: .5, ceu: 'manha', luz: '#ffdcb0', fs: 4.5, el: 16, az: SOL_AZ - .22, amb: 1, perto: 18, longe: 200 },
  { t: 1, ceu: 'dia', luz: '#fff2de', fs: 5, el: 42, az: SOL_AZ - 1.05, amb: 1, perto: 26, longe: 240 },
  { t: 1.3, ceu: 'manha', luz: '#ffd9a8', fs: 4.4, el: 17, az: SOL_AZ - 2.3, amb: 1, perto: 18, longe: 200 },
  { t: 1.56, ceu: 'aurora', luz: '#ff9f62', fs: 3, el: 6, az: SOL_AZ - 2.75, amb: 1, perto: 12, longe: 150 },
  { t: 1.76, ceu: 'noite', luz: '#9fb6ff', fs: 1.05, el: 26, az: Math.PI - 1.15, amb: 2.3, perto: 14, longe: 170 },
  { t: 2, ceu: 'noite', luz: '#9fb6ff', fs: 1.05, el: 26, az: Math.PI - 1.15, amb: 2.3, perto: 14, longe: 170 }
];

// figuras que aparecem nas estrelas durante o mito: pontos e ligações
const FIGURAS = {
  girafa: { p: [[-.75, .95], [-1.02, .84], [-.3, .1], [.5, -.02], [.74, -.38], [-.25, -.2], [-.36, -.95], [-.12, -.95], [.42, -.25], [.34, -.95], [.6, -.95], [-.7, 1.12]], l: [1, 0, 0, 11, 0, 2, 2, 3, 3, 4, 2, 5, 5, 6, 5, 7, 5, 8, 3, 8, 8, 9, 8, 10] },
  garca: { p: [[-1.15, .35], [-.8, .42], [-.5, .12], [0, .05], [.55, -.1], [1.05, -.25], [-.05, .6], [.45, 1.02], [.35, .35], [.15, -.45], [.62, -.85]], l: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 3, 6, 6, 7, 7, 8, 8, 3, 3, 9, 9, 10, 10, 4] },
  tartaruga: { p: [[-.5, .27], [0, .5], [.5, .27], [.5, -.27], [0, -.5], [-.5, -.27], [0, 0], [-1, .02], [-.72, .68], [.72, .62], [.72, -.62], [-.72, -.68], [.82, 0]], l: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 0, 6, 0, 6, 2, 6, 4, 0, 7, 7, 5, 0, 8, 2, 9, 3, 10, 5, 11, 2, 12, 12, 3] }
};
export function criarMundo(cena, { leve }) {
  const ar = criarAmbiente(cena, { leve, mar: MAR, solAz: SOL_AZ, tons: LUGAR.tons }), { U, ceu, serras } = ar;
  const obstaculos = [], semeados = [], manchas = []; let climaAgora = null;   // {x,z,r}
  const NE = 700, pe = new Float32Array(NE * 3);
  for (let i = 0; i < NE; i++) { const a = entre(0, 6.283), y = entre(.18, 1), r = Math.sqrt(1 - y * y); pe.set([Math.cos(a) * r * 400, y * 400, Math.sin(a) * r * 400], i * 3); }
  const estrelas = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(pe, 3)), new T.PointsMaterial({ color: '#ffe9d0', size: 1.5, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false }));
  cena.add(estrelas);
  const figura = new T.Group(); figura.visible = false; cena.add(figura); let figT = 0;

  // luzes
  const sol = new T.DirectionalLight('#fff', 2);
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -42, right: 42, top: 34, bottom: -34, near: 10, far: 220 });
  sol.shadow.bias = -.0006; sol.shadow.normalBias = .06;
  sol.target.position.set(0, 0, -8); cena.add(sol, sol.target);
  // chão: o vale, em malha fina, e a terra em volta, que segue até as serras
  const gt = new T.PlaneGeometry(LADO, LADO, N, N).rotateX(-Math.PI / 2); { const p = gt.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, grade[i]); }
  const gl = (() => {
    const M = [-420, -345, -285, -238, -200, -170, -147, -131], F = [...M, ...Array.from({ length: N + 1 }, (_, i) => i * PASSO - LADO / 2), ...M.map(v => -v).reverse()], n = F.length, dentro = i => i >= M.length && i < M.length + N, P = [], I = [], ja = new Map(), v = (i, j) => { const k = j * n + i; if (!ja.has(k)) { ja.set(k, P.length / 3); const borda = Math.max(Math.abs(F[i]), Math.abs(F[j])) <= LADO / 2 + .01; P.push(F[i], borda ? altura(F[i], F[j]) : relevo(F[i], F[j]) - .02, F[j]); } return ja.get(k); };
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) if (!(dentro(i) && dentro(j))) { const a = v(i, j), b = v(i, j + 1), c = v(i + 1, j + 1), d = v(i + 1, j); I.push(a, b, d, b, c, d); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); return g;
  })();
  const c = new T.Color(), c2 = new T.Color(), pesos = [0, 0, 0, 0];   // relva, areia, lama e folhas; o resto é terra seca
  function pintarBase(x, z) {
    const d = distRio(x, z), r = Math.hypot(x, z), tr = 1 - suave(.7, 2.1, distTrilha(x, z)), camp = Math.max(1 - suave(5, 8.5, r + .8 * Math.sin(x * .9) * Math.sin(z * 1.1)), ...LUGAR.batido.map(([a, b, q]) => 1 - suave(q * .55, q, Math.hypot(x - a, z - b) + .4 * Math.sin(x * 1.7 + z)))), pisado = Math.max(tr, camp);
    c.set('#a98254').lerp(c2.set('#957043'), .5 + .5 * Math.sin(x * .17 + 2 * Math.sin(z * .09)));
    c.lerp(c2.set('#8f8a55'), suave(24, 13, d) * .55); c.lerp(c2.set('#bd9f73'), suave(12.5, 9.5, d)); c.lerp(c2.set('#77593f'), suave(8, 5.6, d));
    c.lerp(c2.set('#a3805c'), Math.max(tr * .8, camp)); c.lerp(c2.set('#5f4636'), (1 - suave(.6, 2, r)) * .6);
    const so = LUGAR.solo?.(x, z); if (so) c.lerp(c2.set(so[0]), so[1] * (1 - tr) * (1 - camp));
    if (LUGAR.areia) c.lerp(c2.set('#d9bd8f'), .3 + .5 * suave(21, 11, d));
    const relva = (MAR ? suave(13, 21, d) * .7 : suave(9.5, 14, d)) * (1 - pisado) * (.72 + .28 * Math.sin(x * .3) * Math.sin(z * .27)) * (so ? 1 - .8 * so[1] : 1), lama = MAR ? 0 : suave(8.6, 6, d), areia = LUGAR.areia ? (1 - relva) * (.35 + .65 * suave(24, 14, d)) : suave(12.5, 10.5, d) * (1 - lama) * .8;
    pesos[0] = relva * (1 - lama); pesos[1] = areia; pesos[2] = lama; pesos[3] = 0;
  }
  const terrenos = [gt, gl].map(g => {
    const p = g.attributes.position, n = p.count, cor = new Float32Array(n * 3), peso = new Float32Array(n * 4); for (let i = 0; i < n; i++) { pintarBase(p.getX(i), p.getZ(i)); cor.set([c.r, c.g, c.b], i * 3); peso.set(pesos, i * 4); }
    g.setAttribute('color', new T.BufferAttribute(cor, 3)); g.setAttribute('aPeso', new T.BufferAttribute(peso, 4)); g.computeVertexNormals(); return { g, p, n, cor, peso };
  });
  const matChao = detalhar(new T.MeshLambertMaterial({ vertexColors: true }), { chao: true }), chao = new T.Mesh(gt, matChao), chaoLonge = new T.Mesh(gl, matChao); chao.receiveShadow = true; chaoLonge.frustumCulled = false; cena.add(chao, chaoLonge);

  // rio ou mar: a água conhece a altura do fundo, para ficar rasa e clara na beira
  const gRio = new T.PlaneGeometry(LADO, 44, 160, 44).rotateX(-Math.PI / 2); { const p = gRio.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (MAR && z < -14) p.setZ(i, -14 - (-14 - z) * 48); if (Math.abs(x) > 90) p.setX(i, Math.sign(x) * (90 + (Math.abs(x) - 90) * 9)); } }
  const fundo = new Float32Array(gRio.attributes.position.count); for (let i = 0; i < fundo.length; i++) { const x = gRio.attributes.position.getX(i), z = gRio.attributes.position.getZ(i) - 32; fundo[i] = Math.abs(x) < LADO / 2 && Math.abs(z) < LADO / 2 ? altura(x, z) : relevo(x, z); } gRio.setAttribute('aF', new T.BufferAttribute(fundo, 1));
  const rio = new T.Mesh(gRio, ar.matAgua); rio.position.set(0, NIVEL_AGUA, -32); rio.frustumCulled = false; cena.add(rio);

  // ---------- plantas e pedras
  const semear = (geo, mat, pontos, sombra, onde = null) => {
    const m = new T.InstancedMesh(geo, mat, pontos.length), o = new T.Object3D(), k = new T.Color();
    pontos.forEach((p, i) => { o.position.set(p.x, p.y ?? altura(p.x, p.z) - .05, p.z); o.rotation.set(0, p.g ?? entre(0, 6.28), 0); o.scale.setScalar(p.s ?? 1); if (p.sy) o.scale.y *= p.sy; o.updateMatrix(); m.setMatrixAt(i, o.matrix); const l = entre(.85, 1.12); m.setColorAt(i, k.setRGB(l, l, l * .98)); });
    m.castShadow = !!sombra; m.computeBoundingSphere(); (onde || cena).add(m); if (!onde) semeados.push(m); return m;
  };
  const matFolha = matPlanta({ uT: U.uT, forca: .008, chave: 'copa' });
  const vazio = (x, z) => !!LUGAR.vazio?.some(([a, b, c, d]) => x > a && x < b && z > c && z < d), livre = (x, z, folga) => distRio(x, z) > folga && Math.hypot(x, z) > 11 && !vazio(x, z);
  const arv = [[], []], arvMalhas = [];
  const fixas = LUGAR.fixas;
  fixas.forEach(([x, z, s, v]) => { arv[v].push({ x, z, s }); obstaculos.push({ x, z, r: .55 * s, arvore: true }); });
  for (let i = 0; i < (MAR ? 56 : 90); i++) { const a = entre(0, 6.28), r = entre(38, 112), x = Math.cos(a) * r, z = Math.sin(a) * r; if (!livre(x, z, 15)) continue; if (z < -40 && Math.abs(x - z * -.33) < 9) continue; if (Math.hypot(x - LUGAR.arvore[0], z - LUGAR.arvore[1]) < 7) continue; const s = entre(.85, 1.6); arv[i % 2].push({ x, z, s }); obstaculos.push({ x, z, r: .55 * s, arvore: true }); }
  const especie = LUGAR.carvalhos ? { nome: 'carvalho', escala: .92, casca: '#85705a' } : { nome: 'acacia', escala: .82, casca: '#8f7258' };
  arv.forEach((p, v) => { p.forEach(q => q.g = entre(0, 6.28)); arvMalhas[v] = [semear(solida(especie.nome + v, 'casca', especie.casca, { escala: especie.escala, engrossa: .045 }), matPadrao, p, true), semear(folhas(`${especie.nome}${v}_copa`).scale(especie.escala, especie.escala, especie.escala), matFolha, p, true)]; });

  const pedras = [];
  for (let i = 0; i < 70; i++) { const x = entre(-60, 60), z = entre(-46, 55), s = entre(.15, .75); if (!livre(x, z, 7.5)) continue; pedras.push({ x, z, s, sy: entre(.6, 1) }); if (s > .4) obstaculos.push({ x, z, r: s * .9, pedra: true }); }
  const pedraM = [['rochaA', 0], ['rochaB', 1.3], [leve ? 'rochaA' : 'pedraA', leve ? 2.4 : 0]].map(([n, gira], k) => { const e = n === 'pedraA' ? 1.15 : 1.9; return semear(solida(n, 'rocha', ['#a8937c', '#978470', '#b3a08a'][k], { gira, desce: n === 'pedraA' ? .3 : .16, escala: [e, e * 1.05, e * 1.1] }), matPadrao, pedras.filter((_, i) => i % 3 === k), true); });
  // cascalho miúdo no acampamento, nas trilhas e na margem
  const casc = []; for (let i = 0; i < 900 && casc.length < 320; i++) { const x = entre(-20, 24), z = entre(-28, 14), d = distRio(x, z); if (d < 5.5 || Math.hypot(x, z) < 1.4) continue; if (Math.hypot(x, z) < 8 || distTrilha(x, z) < 1.6 || d < 11) casc.push({ x, z, s: entre(.018, .07), sy: entre(.5, .9), y: altura(x, z) }); }
  semear(juntar([peca(pedraGeo(5, 0), '#b79a7e', { tex: 'rocha', liso: true })]), matPadrao, casc, false);

  const arbustos = [], moitas = [];
  for (let i = 0; i < 80; i++) { const x = entre(-62, 62), z = entre(-55, 58); if (livre(x, z, 12) && Math.hypot(x - LX, z - LZ) > 5 && !LUGAR.batido.some(([a, b, q]) => Math.hypot(x - a, z - b) < q + 1.4)) arbustos.push({ x, z, s: entre(.5, 1.1) }); }
  arbustos.forEach(p => p.g = entre(0, 6.28)); const matMoita = matPlanta({ uT: U.uT, forca: .03, troca: true, chave: 'moita' }); moitas.push(semear(carta('seca', 1.75, 1.3, 3, { outra: 'moita' }), matMoita, arbustos, true));

  // capim com vento
  const gc = carta('capim', 1.05, 1.02, 2, { outra: 'relva', pe: .42 }), mc = matPlanta({ uT: U.uT, forca: .07, corte: .3, some: leve ? 46 : 66, nasce: leve ? 12 : 16, fios: true, troca: true, chave: 'capim' }), mt = matPlanta({ uT: U.uT, forca: .03, corte: .3, fios: true, troca: true, chave: 'touca' });
  const tufos = [], alvo = leve ? 3400 : 7600;
  for (let i = 0; i < alvo * 3 && tufos.length < alvo; i++) { const a = entre(0, 6.28), r = 6.2 + Math.pow(sorte(), .75) * 56, x = Math.cos(a) * r, z = Math.sin(a) * r, d = distRio(x, z); if (d < 12 || Math.hypot(x - LX, z - LZ) < 3.2 || LUGAR.batido.some(([a, b, q]) => Math.hypot(x - a, z - b) < q * .8) || distTrilha(x, z) < 1.15) continue; if (Math.sin(x * .21 + 1.7) + Math.sin(z * .19 + x * .07) < -.9 && sorte() < .85) continue; tufos.push({ x, z, s: entre(.55, 1.2) }); }
  // touceiras ao longe, onde o capim já não é desenhado, para a planície não ficar nua
  { const l = []; for (let i = 0; i < 900 && l.length < (MAR ? 120 : 330); i++) { const a = entre(0, 6.28), r = entre(56, 170), x = Math.cos(a) * r, z = Math.sin(a) * r; if (distRio(x, z) > 11 && !vazio(x, z)) l.push({ x, z, s: entre(.8, 2.1), y: Math.abs(x) < 119 && Math.abs(z) < 119 ? altura(x, z) - .05 : relevo(x, z) - .1 }); } semear(carta('capim', 1.7, 1.02, 3, { outra: 'relva', pe: .5 }), mt, l, false); }
  const capim = semear(gc, mc, tufos, false), capimVivo = criarCapimVivo(cena, capim, mc, { uT: U.uT, leve, altura, relva: (x, z) => Math.hypot(x - LX, z - LZ) < 3.2 ? 0 : (pintarBase(x, z), pesos[0] * 1.15) }); capim.frustumCulled = false;
  // juncos verdes na beira da água
  const juncos = []; for (let i = 0; i < 900 && juncos.length < (MAR ? 0 : leve ? 170 : 320); i++) { const x = entre(-62, 62), l = sorte() < .5 ? 1 : -1, d = entre(5.2, 7.6), z = rioZ(x) + d * l; if (Math.sin(x * .5) + Math.sin(x * .17 + 1) < -.1 || Math.hypot(x - LX, z - LZ) < 5) continue; juncos.push({ x, z, s: entre(.7, 1.15) }); }
  const mJuncos = semear(carta('junco', 1.5, 2.3, 2, { afunda: .1 }), matPlanta({ uT: U.uT, forca: .035, corte: .16, fios: true, cor: '#8f9468', chave: 'junco' }), juncos, false);

  // ---------- animais
  const animais = [];
  const girafa = folhas('girafa').rotateY(-Math.PI / 2), matGirafa = matBicho({ uT: U.uT, perna: 1.9 }), matGazela = matBicho({});
  (MAR || LUGAR.girafas === false ? [] : [[-34, -58, 1, 1], [-41, -62, 1.12, 1], [-47, -56, .74, 1]]).forEach(([x, z, s, v], i) => { const g = new T.Group(); g.add(new T.Mesh(girafa, matGirafa)); g.scale.setScalar(s); g.userData.andar = { x, z, v: .55, i }; cena.add(g); animais.push(g); });
  const manada = LUGAR.manada;
  { const g = folhas('gazela').rotateY(-Math.PI / 2).scale(.92, .92, .92); manada.forEach(l => semear(g, matGazela, l.map(([x, z]) => ({ x, z, s: entre(.95, 1.15) })), true)); }
  manada.flat().forEach(([x, z]) => obstaculos.push({ x, z, r: .6 }));

  // sombra suave onde cada coisa toca o chão
  const matSombra = new T.MeshBasicMaterial({ map: mancha('0,0,0'), color: '#1a0a08', transparent: true, opacity: .55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const sombras = lista => { const pos = [], uv = [], n = 4; for (const { x, z, r } of lista) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) for (const [a, b] of [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]]) { const u = (i + a) / n, v = (j + b) / n, X = x + (u - .5) * 2 * r, Z = z + (v - .5) * 2 * r; pos.push(X, altura(X, Z) + .022, Z); uv.push(u, v); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); const m = new T.Mesh(g, matSombra); m.renderOrder = 1; cena.add(m); manchas.push(m); return m; };
  sombras([...pedras.map(p => ({ x: p.x, z: p.z, r: p.s * 1.75 })), ...fixas.map(([x, z, s]) => ({ x, z, r: 1.15 * s })), ...arbustos.map(p => ({ x: p.x, z: p.z, r: p.s * 1.5 }))]);

  // poeira dourada de dia, vaga-lumes à noite
  const NP = leve ? 46 : 90, pp = new Float32Array(NP * 3), pb = Array.from({ length: NP }, () => [entre(-9, 9), entre(.2, 3.4), entre(-9, 9), entre(0, 6.28)]);
  const poeira = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(pp, 3)), new T.PointsMaterial({ map: mancha(), color: '#ffe2ae', size: .045, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending })); poeira.frustumCulled = false; cena.add(poeira);

  // chuva: riscos que caem em volta de quem olha
  const NR = leve ? 420 : 800, rp = new Float32Array(NR * 6), rq = new Float32Array(NR * 2);
  for (let i = 0; i < NR; i++) { const x = Math.random() * 26 - 13, y = Math.random() * 13, z = Math.random() * 26 - 13; rp.set([x, y, z, x, y, z], i * 6); rq.set([0, 1], i * 2); }
  const gr = new T.BufferGeometry(); gr.setAttribute('position', new T.BufferAttribute(rp, 3)); gr.setAttribute('aP', new T.BufferAttribute(rq, 1));
  const chuva = new T.LineSegments(gr, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: U.uT, uA: { value: 0 } }, vertexShader: 'attribute float aP;uniform float uT;varying float vA;void main(){vec3 p=position;p.y=mod(p.y-uT*15.,13.)-4.5;p.y+=aP*.55;p.x+=aP*.05;vA=aP;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'uniform float uA;varying float vA;void main(){gl_FragColor=vec4(.86,.92,1.,uA*(.12+.34*vA));}' })); chuva.frustumCulled = false; chuva.visible = false; chuva.renderOrder = 9; cena.add(chuva);

  // aves
  const NA = 9, av = new Float32Array(NA * 18), ga = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(av, 3).setUsage(T.DynamicDrawUsage));
  const aves = new T.Mesh(ga, new T.MeshBasicMaterial({ color: '#2a1420', side: T.DoubleSide })); aves.frustumCulled = false; cena.add(aves);

  // ---------- atualização
  const A = new T.Color(), B = new T.Color(); let caindo = 0, hora = -1, ultimaSombra = -9, vestido = false;
  // as cores das plantas e da relva, da seca (0) às chuvas (1)
  const vestir = k => { mc.userData.verde.value = matMoita.userData.verde.value = mt.userData.verde.value = k; for (const m of [mc, mt]) m.color.set('#cdbb95').lerp(B.set('#b4ba8c'), k); matMoita.color.set('#d8c39a').lerp(B.set('#e6ead0'), k); matFolha.color.set('#d6cb98').lerp(B.set('#f2f6e6'), k).multiplyScalar(LUGAR.carvalhos ? 1.75 : 1); matChao.userData.relva.value.set('#c4a675').lerp(B.set('#8fa65e'), k); };
  vestir(0);
  const estado = {
    obstaculos, sombras, semear, copa, carta, matFolha, sol, capim, tufos: tufos.length, U, rio, chao,
    // estação do ano: 0 é a seca, 1 é a das chuvas; "forca" é quanto chove agora
    estacao(k, forca = 0) {
      vestir(k);
      if (!MAR) rio.position.y = NIVEL_AGUA - .62 + .78 * k; caindo = forca; chuva.visible = forca > .02; chuva.material.uniforms.uA.value = forca; if (hora >= 0) estado.definirHora(hora);
    },
    // só a chuva, sem mudar as cores nem o rio
    chover(f) { caindo = f; chuva.visible = f > .02; chuva.material.uniforms.uA.value = f; if (hora >= 0) estado.definirHora(hora); },
    // clima de outro lugar: cores do céu, luz e névoa; k mistura dois climas
    clima(a, b = a, k = 0) { climaAgora = a && { a, b, k }; if (hora >= 0) estado.definirHora(hora); },
    // veste o mesmo terreno com a paisagem de outro lugar; sem nada, volta ao lugar de sempre
    paisagem(p) {
      vestido = !!p; [...semeados, ...manchas].forEach(m => { m.visible = !p; }); animais.forEach(g => { g.visible = !p; }); if (p) pedraM.forEach(m => { m.visible = true; }); if (p?.capim) { capim.visible = true; mc.color.set(p.capim); mc.userData.verde.value = p.verde || 0; } if (p) matFolha.color.set('#fff');
      for (const t of terrenos) { const n = t.n, cor = p ? new Float32Array(n * 3) : t.cor, peso = p ? new Float32Array(n * 4) : t.peso; if (p) for (let i = 0; i < n; i++) { const x = t.p.getX(i), z = t.p.getZ(i), r = p.pintar(c, c2, x, z); cor.set([c.r, c.g, c.b], i * 3); const lama = p.mar ? suave(8.6, 6, distRio(x, z)) : 0; peso.set([r * (1 - lama), p.solo === 'areia' ? 1 - r : 0, lama, p.solo === 'folhas' ? (1 - r) * (1 - lama) * .8 : 0], i * 4); } t.g.setAttribute('color', new T.BufferAttribute(cor, 3)); t.g.setAttribute('aPeso', new T.BufferAttribute(peso, 4)); }
      if (p) matChao.userData.relva.value.set('#fff'); matChao.userData.neve.value = p?.neve || 0; matFolha.userData.neve.value = p?.neve > .5 ? 1 : 0; matPadrao.userData.neve.value = p?.neve > .5 ? 1 : 0; rio.visible = p ? !!p.mar : true;
      const fora = q => !!p?.limpo.some(([a, b, r]) => Math.hypot(q.x - a, q.z - b) < r + q.s), zero = new T.Matrix4().makeScale(0, 0, 0); pedras.forEach((q, i) => { const m = pedraM[i % 3], j = Math.floor(i / 3); if (!q.m) m.getMatrixAt(j, q.m = new T.Matrix4()); m.setMatrixAt(j, fora(q) ? zero : q.m); m.instanceMatrix.needsUpdate = true; });
      estado.obstaculos = p ? obstaculos.filter(o => o.pedra && !fora({ ...o, s: o.r })) : obstaculos;
    },
    definirHora(t) {
      let i = 0; while (i < HORAS.length - 2 && t > HORAS[i + 1].t) i++; const a = HORAS[i], b = HORAS[i + 1], k = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))); let brilho = Math.max(0, .5 - t * 4, (t - 1.6) * 4);
      if (climaAgora) { const q = climaAgora, noLugar = e => ({ ...e, az: SOL_AZ + e.az, amb: e.amb ?? 1 }); ar.definir(sol, noLugar(q.a), noLugar(q.b), q.k); brilho = q.a.estrelas + (q.b.estrelas - q.a.estrelas) * q.k; serras.material.color.set(q.a.montes).lerp(B.set(q.b.montes), q.k); }
      // entre o fim da tarde e a lua, a luz quase some: assim as sombras não giram diante de quem joga
      else { ar.definir(sol, a, b, k, caindo); if (b.ceu === 'noite' && a.ceu !== 'noite') sol.intensity *= Math.abs(2 * k - 1); serras.material.color.set('#fff'); }
      estrelas.material.opacity = Math.min(.8, brilho) * (1 - caindo); estrelas.visible = estrelas.material.opacity > .01;
      hora = t;
    },
    // desenha uma figura nas estrelas, do lado do rio
    constelar(nome) {
      figura.clear(); figura.visible = !!nome; figT = 0; if (!nome) return;
      const f = FIGURAS[nome], v = f.p.flatMap(([x, y]) => [x * 82, y * 82, 0]), g = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)), gl = g.clone(); gl.setIndex(f.l);
      figura.add(new T.LineSegments(gl, new T.LineBasicMaterial({ color: '#f3c67a', transparent: true, opacity: .75, fog: false, depthWrite: false })), new T.Points(g, new T.PointsMaterial({ color: '#fff3cf', size: 5, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false })));
      figura.children[0].geometry.setDrawRange(0, 0);
    },
    // tira o capim de um círculo, para o abrigo ficar limpo por dentro
    arbustos, podar(x, z, r) { const m = new T.Matrix4().makeScale(0, 0, 0); juncos.forEach((p, i) => { if (Math.hypot(p.x - x, p.z - z) < r) { mJuncos.setMatrixAt(i, m); mJuncos.instanceMatrix.needsUpdate = true; } }); arbustos.forEach((p, i) => { if (Math.hypot(p.x - x, p.z - z) < r) { p.fora = true; moitas.forEach(o => { o.setMatrixAt(i, m); o.instanceMatrix.needsUpdate = true; }); } }); },
    // tira da frente as árvores que passam no teste, sem mexer nas outras; sem teste, todas voltam
    abrirVista(teste) { arv.forEach((P, v) => arvMalhas[v].forEach(m => { const de = m.userData.de ||= m.instanceMatrix.array.slice(), A = m.instanceMatrix.array; P.forEach((q, i) => { const some = !!teste?.(q); for (let k = 0; k < 16; k++) A[i * 16 + k] = some ? 0 : de[i * 16 + k]; }); m.instanceMatrix.needsUpdate = true; })); },
    capinar(x, z, r) { capimVivo.limpar(x, z, r); const m = new T.Matrix4().makeScale(0, 0, 0); tufos.forEach((t, i) => { if (Math.hypot(t.x - x, t.z - z) < r) capim.setMatrixAt(i, m); }); capim.instanceMatrix.needsUpdate = true; },
    // abre uma trilha no capim e nas moitas; pts são os pontos do caminho, e r, a meia largura
    abrirTrilha(pts, r) { const perto = (x, z) => pts.some(p => Math.abs(p.x - x) < r && Math.abs(p.z - z) < r && Math.hypot(p.x - x, p.z - z) < r); for (const p of pts) capimVivo.limpar(p.x, p.z, r); const m = new T.Matrix4().makeScale(0, 0, 0); tufos.forEach((t, i) => { if (perto(t.x, t.z)) capim.setMatrixAt(i, m); }); capim.instanceMatrix.needsUpdate = true; pedras.forEach((p, i) => { if (p.s <= .4 && perto(p.x, p.z)) { const q = pedraM[i % 3]; q.setMatrixAt(Math.floor(i / 3), m); q.instanceMatrix.needsUpdate = true; } }); arbustos.forEach((p, i) => { if (perto(p.x, p.z)) { p.fora = true; moitas.forEach(o => { o.setMatrixAt(i, m); o.instanceMatrix.needsUpdate = true; }); } }); },
    // corta uma das árvores fixas do lugar; o número é a posição dela na lista
    cortar(i, some = true) { const f = LUGAR.fixas[i], v = f[3], q = { x: f[0], z: f[1], s: f[2] }; if (!some) return q; const k = LUGAR.fixas.slice(0, i).filter(q => q[3] === v).length, m = new T.Matrix4().makeScale(0, 0, 0); arvMalhas[v].forEach(o => { o.setMatrixAt(k, m); o.instanceMatrix.needsUpdate = true; }); const o = obstaculos.find(o => o.arvore && o.x === f[0] && o.z === f[1]); if (o) o.r = 0; return q; },
    atualizar(dt, tempo, cam, render) {
      U.uT.value = tempo; capimVivo.atualizar(cam.position, vestido); if (chuva.visible) chuva.position.copy(cam.position); ceu.position.copy(cam.position); estrelas.position.copy(cam.position);
      if (figura.visible) { figT += dt; const e = .56; figura.position.set(0, Math.sin(e) * 380, -Math.cos(e) * 380).add(cam.position); figura.lookAt(cam.position); const g = figura.children[0].geometry; g.setDrawRange(0, Math.min(g.index.count, Math.floor(figT * 4.5) * 2)); }
      if (render.shadowMap.enabled && Math.abs(hora - ultimaSombra) > .012 && !climaAgora) { render.shadowMap.needsUpdate = true; ultimaSombra = hora; }
      const noite = hora > 1.5; poeira.material.size = noite ? .11 : .04; poeira.material.color.set(noite ? '#d9f27a' : '#ffe2ae'); poeira.material.opacity = noite ? .55 + .35 * Math.sin(tempo * 2.2) : .45;
      pb.forEach((q, i) => { const w = (v, c) => c + ((((v - c + 9) % 18) + 18) % 18) - 9, X = w(q[0] + Math.sin(tempo * .3 + q[3]) * .8 + tempo * .12, cam.position.x), Z = w(q[2] + Math.cos(tempo * .25 + q[3]) * .8, cam.position.z); pp.set([X, altura(X, Z) + q[1] + Math.sin(tempo * .5 + q[3]) * .25, Z], i * 3); }); poeira.geometry.attributes.position.needsUpdate = true;
      for (const g of animais) { const a = g.userData.andar; a.x += a.v * dt; if (a.x > 78) a.x = -78; const z = a.z + Math.sin(a.x * .05 + a.i) * 4; g.position.set(a.x, altura(a.x, z), z); g.rotation.y = Math.PI / 2; }
      for (let i = 0; i < NA; i++) { const f = tempo * 4.5 + i * 1.7, w = Math.sin(f) * .5, cx = -90 + ((tempo * 5 + 60) % 190) - Math.abs(i - 4) * 2.4, y = 27 + Math.sin(tempo * .3 + i) * .8, z = -62 + (i - 4) * 2.2; av.set([cx + .5, y, z, cx - .3, y, z, cx - .25, y + w, z - 1.5, cx + .5, y, z, cx - .3, y, z, cx - .25, y + w, z + 1.5], i * 18); }
      ga.attributes.position.needsUpdate = true;
    }
  };
  return estado;
}
