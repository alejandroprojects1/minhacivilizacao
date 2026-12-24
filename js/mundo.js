// Cenário: terreno, céu, rio, plantas e animais
import * as T from '../vendor/three.min.js';
import { jornada } from './qual.js';
const lugar = jornada >= 5 && jornada <= 8 ? 4 : jornada;   // as Jornadas 5 a 8 acontecem no mesmo vale da Jornada 4
import { camada, detalhar, texturaFolhas, mancha } from './texturas.js';

export const SOL_AZ = Math.PI - .33;   // o sol nasce atrás do rio, um pouco à direita

// ---------- números aleatórios repetíveis, para o mundo ser sempre o mesmo
let semente = [, 7, 4421, 913, 2609][lugar];
export const sorte = () => { semente = (semente * 16807) % 2147483647; return semente / 2147483647; };
export const entre = (a, b) => a + (b - a) * sorte();
export const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- cada jornada acontece em um lugar diferente
const LUGAR = {
  // um vale do Crescente Fértil: a várzea do rio, a oeste, e a encosta de um morro, a leste
  4: { rio: x => -35.6 + 1.5 * Math.sin(x * .06 + .5) + .6 * Math.sin(x * .17), colina: [58, 4, 10, 430], girafas: false, carvalhos: true, trilhas: [[[2.4, -3], [5.6, -5.4], [8.6, -8.4]], [[-2.8, .6], [-6, 2.6], [-9.4, 4.8]], [[-2.6, -3], [-9, -7], [-17.4, -11]], [[3, .4], [10, 1.4], [17.6, 2]]],
    limpo: [9, -9], arvore: [0, 0], batido: [[9, -9, 3.6], [-10, 5.4, 3.6], [-17.4, -11, 2.4], [17.6, 2, 2.4]],
    // terreno nivelado: [x, z, raio do centro, raio da borda, altura, fundo]
    nivel: [[-33, -13, 12, 27, .1, 0], [28, -4, 1.9, 4.6, 1.72, .75], [9, -9, 3, 6, .1, 0]],
    // nas duas áreas da planta, só há as árvores e as pedras que aparecem nela
    vazio: [[-47, -17, -36, 3], [17, 47, -15, 23], [-13.4, -5, 2, 9.4], [3, 13, -13, -4.6]],
    solo: (x, z) => x < -16 && z < -12 ? ['#754c2f', suave(-16.4, -19, x) * suave(-12, -14.4, z + .9 * Math.sin(x * .5) + .5 * Math.sin(x * 1.3)) * .85] : x > 17 && x < 36 && Math.abs(z) < 7 ? ['#754c2f', .85 * suave(7, 5.4, Math.abs(z)) * suave(17, 19, x) * suave(36, 33.4, x)] : x > 14 ? ['#f6dcb4', .8 * suave(14, 24, x) * suave(6.2, 9, Math.abs(z) + Math.max(0, x - 33))] : null,
    fixas: [[-44, 0, 1, 0], [-40, -4.2, .85, 1], [-24.4, .4, .95, 1], [-20, -.4, 1.1, 0], [-20.4, -4.4, .9, 1], [36, 20.4, 1, 0], [32.2, 20, .9, 1], [36.4, 16.2, .95, 1], [24, 16.4, 1, 0], [20, -11.6, 1.05, 1], [40, -12, .95, 0],
      [-12.6, 13, 1.15, 0], [8.6, 14.4, 1.05, 1], [13.6, -18, 1.1, 0], [-6, 19, 1.2, 1], [-9.6, -17.6, 1, 0], [2, -21, 1.1, 1]],
    manada: [[[6, 38], [10, 41], [-22, 40]], [[14, 36], [-26, 43]]] },
  1: { rio: x => -32 + 5 * Math.sin(x * .06) + 2.5 * Math.sin(x * .13 + 1), colina: [-16, 7, 2.6, 70], trilhas: [[[.5, -3.6], [5, -9], [9.5, -13], [12.8, -16.2]], [[-2.8, .6], [-8, 3], [-14.5, 6]], [[-2, -3.4], [-7, -6]]],
    limpo: [14, -18], arvore: [25, -1], batido: [],
    fixas: [[-14.5, 9, 1.05, 1], [17, -6, 1.2, 0], [-19, -9, 1, 1], [10, 15, 1.1, 0], [24, 8, 1.3, 1], [-27, 1, 1.25, 0], [30, -14, 1.1, 1], [-8, 24, 1.2, 1]],
    manada: [[[-22, 33], [27, 26], [33, 31], [36, -2], [-38, -12]], [[-25, 36], [30, 28], [38, 1], [-41, -9]]] },
  // a costa do mar Vermelho, em tempo de seca
  3: { nivel: [[-4, 34, 5, 10, .35, .4]], rio: x => -24 + 2 * Math.sin(x * .07 + .6) + .8 * Math.sin(x * .19), mar: true, areia: true, colina: [21, 17, 3, 90], trilhas: [[[-1.4, -3], [-3, -5.4], [-1, -9], [2.6, -13.4]], [[-3, 2.4], [-8.6, 6.2]], [[2.6, -2.6], [8, -6.4], [12.4, -9.4]], [[3, 2.6], [8.4, 6.6]]],
    limpo: [14.5, -10], arvore: [12, 8], batido: [[14.5, -10, 4], [-13, 9, 5.4], [3, -13, 3], [-3.4, -7, 2.6], [-40, -9, 5], [9.6, .4, 3]],
    fixas: [[-15, -4, 1.05, 0], [17, 2, 1.15, 1], [-21, 5, 1, 1], [6, 18, 1.1, 0], [-9, 21, 1.2, 1], [28, 6, 1.2, 0], [-30, 12, 1.1, 1]],
    manada: [[[32, 38], [-34, 36]], [[36, 34]]] },
  2: { rio: x => -30 + 6 * Math.sin(x * .045 + 2.2) + 2 * Math.sin(x * .15), colina: [17, 11, 3.1, 80], trilhas: [[[9, -6], [10.4, -9.5], [10.6, -12.5], [13, -16.3], [13.4, -18.5]], [[2, -3], [5.5, -5], [8.2, -6]], [[-2.4, -3], [-6, -4.6]]],
    limpo: [3, -17], arvore: [9, -6], batido: [[9, -6, 3.4], [13, -16.3, 2.2], [-5.2, -14.6, 2.6]],
    fixas: [[-14, 11, 1.15, 0], [21, -8, 1.25, 1], [-21, -13, 1.1, 0], [8, 17, 1, 1], [-6, 21, 1.25, 0], [29, 3, 1.3, 0], [-29, 2, 1.2, 1], [33, -15, 1.1, 1]],
    manada: [[[-26, 30], [24, 33], [31, 35], [40, 6], [-35, -9], [-33.5, -12]], [[-29, 33], [27, 36], [-38, -6], [-36.5, -11.5], [-33, -4.5]]] }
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
  return g;
}
export function juntar(lista) {
  const nv = lista.reduce((t, g) => t + g.attributes.position.count, 0), ni = lista.reduce((t, g) => t + (g.index ? g.index.count : g.attributes.position.count), 0);
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), tx = new Float32Array(nv), ix = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, k = 0;
  for (const g of lista) { const c = g.attributes.position.count; pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col.set(g.attributes.color.array, o * 3); tx.set(g.attributes.aTex.array, o); if (g.index) for (let i = 0; i < g.index.count; i++) ix[k++] = g.index.getX(i) + o; else for (let i = 0; i < c; i++) ix[k++] = i + o; o += c; g.dispose(); }
  const r = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['aTex', tx, 1]].forEach(([n, a, t]) => r.setAttribute(n, new T.BufferAttribute(a, t))); r.setIndex(new T.BufferAttribute(ix, 1)); return r;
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

// ---------- céu e luz (0 = antes do sol, 1 = manhã clara, 2 = noite com lua)
const HORAS = [
  { t: 0, topo: '#1c1433', meio: '#7a2a44', horiz: '#ef7f3d', sol: '#ffb36b', fs: 1.7, ceuL: '#b98a8e', chao: '#7a3a22', fh: 1.5, el: 5.2 },
  { t: .5, topo: '#465089', meio: '#dd8f62', horiz: '#fbc67d', sol: '#ffd39a', fs: 2.6, ceuL: '#c9a9b0', chao: '#96562c', fh: 1.7, el: 14 },
  { t: 1, topo: '#3f86bd', meio: '#9fcbd8', horiz: '#f7e2b6', sol: '#fff0d2', fs: 3, ceuL: '#cfe3ee', chao: '#a8743c', fh: 1.8, el: 34 },
  { t: 2, topo: '#070a20', meio: '#161c44', horiz: '#34305c', sol: '#2c3768', disco: '#efe9d2', luz: '#8fa2e6', fs: 1.1, ceuL: '#56609c', chao: '#33263a', fh: 1, el: 36, az: Math.PI - 1.15 }
];

// figuras que aparecem nas estrelas durante o mito: pontos e ligações
const FIGURAS = {
  girafa: { p: [[-.75, .95], [-1.02, .84], [-.3, .1], [.5, -.02], [.74, -.38], [-.25, -.2], [-.36, -.95], [-.12, -.95], [.42, -.25], [.34, -.95], [.6, -.95], [-.7, 1.12]], l: [1, 0, 0, 11, 0, 2, 2, 3, 3, 4, 2, 5, 5, 6, 5, 7, 5, 8, 3, 8, 8, 9, 8, 10] },
  garca: { p: [[-1.15, .35], [-.8, .42], [-.5, .12], [0, .05], [.55, -.1], [1.05, -.25], [-.05, .6], [.45, 1.02], [.35, .35], [.15, -.45], [.62, -.85]], l: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 3, 6, 6, 7, 7, 8, 8, 3, 3, 9, 9, 10, 10, 4] },
  tartaruga: { p: [[-.5, .27], [0, .5], [.5, .27], [.5, -.27], [0, -.5], [-.5, -.27], [0, 0], [-1, .02], [-.72, .68], [.72, .62], [.72, -.62], [-.72, -.68], [.82, 0]], l: [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 0, 6, 0, 6, 2, 6, 4, 0, 7, 7, 5, 0, 8, 2, 9, 3, 10, 5, 11, 2, 12, 12, 3] }
};
const glslNuvens = `
float hN(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float rN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hN(i),hN(i+vec2(1,0)),f.x),mix(hN(i+vec2(0,1)),hN(i+vec2(1,1)),f.x),f.y);}
float fN(vec2 p){float r=0.,w=.5;for(int i=0;i<4;i++){r+=w*rN(p);p=p*2.03+17.;w*=.5;}return r;}`;
const glslCeu = `
uniform vec3 uTopo,uMeio,uHoriz,uSol,uCorSol;
vec3 ceu(vec3 d){float y=max(d.y,0.);
 vec3 c=mix(uHoriz,uMeio,smoothstep(0.,.26,y));c=mix(c,uTopo,smoothstep(.14,.75,y));
 float s=max(dot(d,uSol),0.);return c+uCorSol*(pow(s,5.)*.16+pow(s,40.)*.3);}`;

// ---------- plantas e animais: formas usadas aqui e na corrida
// ramalhetes de folhas espalhados sobre a copa
export const copa = (centros, porCopa, tam) => {
  const pos = [], nor = [], uv = [], col = [], k = new T.Color(), a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3();
  for (const [x, y, z, rx, ry] of centros) for (let i = 0; i < porCopa; i++) {
    const t = entre(0, 6.283), d = Math.sqrt(sorte()) * 1.02, e = (sorte() < .78 ? 1 : -.55) * Math.sqrt(Math.max(0, 1 - Math.min(1, d * d))), P = [x + Math.cos(t) * d * rx, y + e * ry, z + Math.sin(t) * d * rx], m = tam * entre(.75, 1.25);
    n.set(Math.cos(t) * d * .55 + entre(-.35, .35), .95, Math.sin(t) * d * .55 + entre(-.35, .35)).normalize(); a.set(entre(-1, 1), 0, entre(-1, 1)).cross(n).normalize(); b.crossVectors(n, a); k.set(['#93a04a', '#7f8f40', '#a7ab55', '#6f7f38'][i % 4]).multiplyScalar(.78 + .3 * (e + .55) + entre(-.06, .06));
    const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [P[0] + (a.x * u + b.x * v) * m, P[1] + (a.y * u + b.y * v) * m, P[2] + (a.z * u + b.z * v) * m]), un = [Math.cos(t) * d * .5, .86, Math.sin(t) * d * .5];
    for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(...q[j]); nor.push(...un); uv.push(j === 1 || j === 2 ? 1 : 0, j > 1 ? 1 : 0); col.push(k.r, k.g, k.b); }
  }
  const g = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]].forEach(([nm, l, t]) => g.setAttribute(nm, new T.BufferAttribute(new Float32Array(l), t))); return g;
};
const galho = (a, b, r1, r2) => { const m = [(a[0] + b[0]) / 2 + entre(-.1, .1), (a[1] + b[1]) / 2 + .12, (a[2] + b[2]) / 2 + entre(-.1, .1)]; return [haste(a, m, r1, (r1 + r2) / 2, '#8a6a4e', 8), haste(m, b, (r1 + r2) / 2, r2, '#8a6a4e', 7), bola(m, (r1 + r2) / 2, '#8a6a4e', [1, 1, 1], 0, { tex: 'casca' })]; };
export const acacia = (v, leve) => {
  const L = [], pts = v ? [[-1.7, 4.3, .3], [1.5, 4.7, -.5], [.2, 4.9, 1.2]] : [[-1.4, 4.6, -.4], [1.9, 4.2, .5]], C = [[.1, 4.95, 0, 2.1, .42]];
  L.push(haste([0, -.4, 0], [.05, .5, .03], .36, .22, '#86664a', 10), haste([.05, .5, .03], [.15, 2, .1], .22, .17, '#8a6a4e', 9), bola([.14, 2, .1], .175, '#8a6a4e', [1, 1, 1], 0, { tex: 'casca' }));
  pts.forEach((p, i) => { const m = [p[0] * .55, 3.3, p[2] * .55]; L.push(...galho([.13, 1.95, .1], m, .135, .09), ...galho(m, p, .09, .035), ...galho(m, [p[0] * 1.35, p[1] - .15, p[2] * 1.5 + .3], .06, .02)); C.push([p[0], p[1] + .15, p[2], 2 - i * .15, .42], [p[0] * 1.5, p[1] - .05, p[2] * 1.7 + .4, 1.3, .3]); });
  return [juntar(L), copa(C, leve ? 26 : 40, .5)];
};
// árvore de copa redonda e tronco curto, como os carvalhos do Crescente Fértil
export const carvalho = (v, leve) => {
  const L = [haste([0, -.4, 0], [.04, .6, .02], .4, .25, '#7a5c42', 10), haste([.04, .6, .02], [.1, 1.5, .05], .25, .2, '#80624a', 9)], P = v ? [[-1.2, 2.9, .4, 1.35, 1], [1.1, 3.1, -.5, 1.4, 1.05], [.1, 3.9, .3, 1.35, .95], [.2, 2.7, 1.1, 1.05, .75]] : [[-1, 3.2, -.5, 1.4, 1.05], [1.2, 2.8, .4, 1.3, .95], [0, 3.8, 0, 1.45, 1], [-.2, 2.7, 1.1, 1.1, .8]];
  P.forEach(([x, y, z]) => L.push(...galho([.1, 1.45, .05], [x * .8, y - .3, z * .8], .14, .05))); return [juntar(L), copa(P, leve ? 34 : 52, .52)];
};
// tufo de lâminas finas: capim, juncos
export const lamina = (n, alt, larg, base, meio, ponta, abre) => {
  const pos = [], nor = [], col = [], k = [base, meio, ponta].map(h => new T.Color(h));
  for (let i = 0; i < n; i++) { const a = i * 2.4 + .3, r = .05 + .1 * ((i * 53) % 10) / 10, x = Math.cos(a) * r, z = Math.sin(a) * r, h = alt * (.6 + .5 * ((i * 37) % 10) / 10), f = abre * (.6 + .8 * ((i * 71) % 10) / 10), px = -Math.sin(a) * larg, pz = Math.cos(a) * larg, m = [x + Math.cos(a) * f * .32, h * .58, z + Math.sin(a) * f * .32], t = [x + Math.cos(a) * f, h, z + Math.sin(a) * f];
    for (const [q, c] of [[[x - px, 0, z - pz], 0], [[x + px, 0, z + pz], 0], [[m[0] + px * .7, m[1], m[2] + pz * .7], 1], [[x - px, 0, z - pz], 0], [[m[0] + px * .7, m[1], m[2] + pz * .7], 1], [[m[0] - px * .7, m[1], m[2] - pz * .7], 1], [[m[0] - px * .7, m[1], m[2] - pz * .7], 1], [[m[0] + px * .7, m[1], m[2] + pz * .7], 1], [t, 2]]) { pos.push(...q); nor.push(Math.cos(a) * .25, .93, Math.sin(a) * .25); col.push(k[c].r, k[c].g, k[c].b); } }
  const g = new T.BufferGeometry(); [['position', pos], ['normal', nor], ['color', col]].forEach(([nm, l]) => g.setAttribute(nm, new T.BufferAttribute(new Float32Array(l), 3))); return g;
};
export const girafa = () => {
  const p = '#e6b06a', gf = { tex: 'girafa' }, g = new T.Group();
  const corpo = juntar([bola([0, 2.55, 0], .62, p, [.8, .95, 1.55], 2, gf), haste([0, 2.8, .75], [0, 4.55, 1.45], .3, .15, p, 10, gf), bola([0, 4.7, 1.62], .2, '#d8a05c', [.8, .85, 1.7], 1, { tex: 'couro' }), bola([0, 4.6, 1.95], .11, '#6b4530', [1, .8, 1]), haste([.07, 4.8, 1.45], [.09, 5.05, 1.4], .025, .03, '#4a2c1c', 4), haste([-.07, 4.8, 1.45], [-.09, 5.05, 1.4], .025, .03, '#4a2c1c', 4), haste([0, 2.8, -.9], [0, 1.9, -1.05], .04, .05, '#5a3420', 4)]);
  g.add(new T.Mesh(corpo, matPadrao));
  const pg = juntar([haste([0, 0, 0], [0, -1.2, 0], .13, .075, '#e0a860', 8, gf), haste([0, -1.2, 0], [0, -2.3, 0], .075, .06, '#e9c890', 8, { tex: 'couro' }), haste([0, -2.3, 0], [0, -2.4, .02], .09, .09, '#4a2c1c', 6)]);
  g.userData.pernas = [[.25, .7, 0], [-.25, .7, Math.PI], [.25, -.7, Math.PI * 1.1], [-.25, -.7, .1]].map(([x, z, f]) => { const m = new T.Mesh(pg, matPadrao); m.position.set(x, 2.4, z); m.userData.f = f; g.add(m); return m; });
  return g;
};
export const gazela = pasta => {
  const p = ['#b9773b', '#a9682f', '#c68a4e'], co = { tex: 'couro' }, L = [bola([0, .85, 0], .3, p[0], [.75, .85, 1.5], 2, co), bola([0, .74, 0], .27, '#ecd9b4', [.74, .72, 1.38], 1, co)];
  [[.13, .3], [-.13, .3], [.13, -.32], [-.13, -.32]].forEach(([x, z]) => L.push(haste([x, .75, z], [x, 0, z + .04], .05, .025, '#b9773b', 7, co)));
  const c = pasta ? [0, .32, .85] : [0, 1.45, .62];
  L.push(haste([0, .95, .34], c, .11, .07, p[0], 8, co), bola([c[0], c[1] + (pasta ? -.02 : .03), c[2] + .1], .1, p[0], [.8, .85, 1.6], 1, co));
  [-1, 1].forEach(l => L.push(haste([l * .04, c[1] + .08, c[2]], [l * .1, c[1] + .42, c[2] - .14], .018, .008, '#3b271c', 4), bola([l * .11, c[1] + .08, c[2] - .02], .05, '#c68a4e', [1, .5, .5], 0)));
  return juntar(L);
};

let estadoCopa;
export function criarMundo(cena, { leve }) {
  const U = { uTopo: { value: new T.Color() }, uMeio: { value: new T.Color() }, uHoriz: { value: new T.Color() }, uSol: { value: new T.Vector3() }, uCorSol: { value: new T.Color() }, uDisco: { value: new T.Color() }, uT: { value: 0 }, uNub: { value: 0 } };
  const obstaculos = [], semeados = [], manchas = []; let climaAgora = null;   // {x,z,r}
  cena.fog = new T.Fog('#ef7f3d', 30, 175);

  // céu
  const ceu = new T.Mesh(new T.SphereGeometry(420, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: U,
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: glslCeu + glslNuvens + `uniform vec3 uDisco;uniform float uT,uNub;varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=ceu(d);
      float s=dot(d,uSol);c=mix(c,uDisco*1.25,smoothstep(.99885,.9991,s));
      if(d.y>.015){vec2 q=d.xz/(d.y+.16);q=vec2(q.x*.55,q.y*1.25)*1.15+vec2(uT*.006,0.);float n=fN(q+.35*fN(q*2.+4.)),k=smoothstep(.47-uNub*.34,.72-uNub*.3,n)*smoothstep(.015,.16,d.y);
       float lz=fN(q+uSol.xz*.12);vec3 nu=mix(uMeio*.78,uHoriz*1.08+uCorSol*.1,clamp(.45+(n-lz)*3.+max(s,0.)*.45,0.,1.));c=mix(c,mix(nu,nu*vec3(.66,.7,.78),uNub),k*(.8+uNub*.18));}gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
  }));
  ceu.renderOrder = -10; cena.add(ceu);
  const NE = 900, pe = new Float32Array(NE * 3);
  for (let i = 0; i < NE; i++) { const a = entre(0, 6.283), y = entre(.18, 1), r = Math.sqrt(1 - y * y); pe.set([Math.cos(a) * r * 400, y * 400, Math.sin(a) * r * 400], i * 3); }
  const estrelas = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(pe, 3)), new T.PointsMaterial({ color: '#ffe9d0', size: 1.6, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false }));
  cena.add(estrelas);
  const figura = new T.Group(); figura.visible = false; cena.add(figura); let figT = 0;

  // luzes
  const sol = new T.DirectionalLight('#fff', 2);
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -42, right: 42, top: 34, bottom: -34, near: 10, far: 220 });
  sol.shadow.bias = -.0006; sol.shadow.normalBias = .06;
  sol.target.position.set(0, 0, -8); cena.add(sol, sol.target);
  const hemi = new T.HemisphereLight('#fff', '#844', 1.5); cena.add(hemi);

  // montes distantes, em duas camadas
  const montes = [[300, 30, .42, 3], [235, 17, .24, 8]].map(([raio, alt, mist, f]) => {
    const v = [], M = 90;
    const hh = a => { const da = Math.abs(((a - SOL_AZ + 9.4248) % 6.2832) - 3.1416); return (4 + alt * (.35 + .3 * Math.sin(a * f) + .22 * Math.sin(a * f * 2.7 + 2) + .13 * Math.sin(a * f * 6.1))) * (.28 + .72 * suave(.12, .7, da)); };
    for (let i = 0; i < M; i++) { const a = i / M * 6.2832, b = (i + 1) / M * 6.2832, P = (q, y) => [Math.sin(q) * raio, y, Math.cos(q) * raio]; v.push(...P(a, -12), ...P(b, -12), ...P(b, hh(b)), ...P(a, -12), ...P(b, hh(b)), ...P(a, hh(a))); }
    const m = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)), new T.MeshBasicMaterial({ fog: false, side: T.DoubleSide }));
    m.userData.mist = mist; cena.add(m); return m;
  });

  // chão
  const gt = new T.PlaneGeometry(LADO, LADO, N, N).rotateX(-Math.PI / 2), pa = gt.attributes.position;
  for (let i = 0; i < pa.count; i++) pa.setY(i, grade[i]);
  const cc = new Float32Array(pa.count * 3), rel = new Float32Array(pa.count), c = new T.Color(), c2 = new T.Color();
  for (let i = 0; i < pa.count; i++) {
    const x = pa.getX(i), z = pa.getZ(i), d = distRio(x, z), r = Math.hypot(x, z), tr = 1 - suave(.7, 2.1, distTrilha(x, z)), camp = Math.max(1 - suave(5, 8.5, r + .8 * Math.sin(x * .9) * Math.sin(z * 1.1)), ...LUGAR.batido.map(([a, b, q]) => 1 - suave(q * .55, q, Math.hypot(x - a, z - b) + .4 * Math.sin(x * 1.7 + z))));
    c.set('#cf9a4c').lerp(c2.set('#b57a38'), .5 + .5 * Math.sin(x * .17 + 2 * Math.sin(z * .09)));
    c.lerp(c2.set('#97994a'), suave(24, 13, d) * .8);
    c.lerp(c2.set('#d3a76c'), suave(12.5, 9.5, d)); c.lerp(c2.set('#80573a'), suave(8.5, 6, d));
    c.lerp(c2.set('#c08a57'), Math.max(tr * .85, camp)); c.lerp(c2.set('#6e4a33'), (1 - suave(.6, 2, r)) * .6);
    const so = LUGAR.solo?.(x, z); if (so) c.lerp(c2.set(so[0]), so[1] * (1 - tr) * (1 - camp));
    if (LUGAR.areia) c.lerp(c2.set('#e2bc86'), .22 + .5 * suave(21, 11, d));
    cc.set([c.r, c.g, c.b], i * 3); rel[i] = (MAR ? suave(13, 21, d) * .75 : suave(9.5, 14, d)) * (1 - Math.max(tr, camp)) * (.75 + .25 * Math.sin(x * .3) * Math.sin(z * .27));
  }
  gt.setAttribute('color', new T.BufferAttribute(cc, 3)); gt.setAttribute('aTex', new T.BufferAttribute(rel, 1)); gt.computeVertexNormals(); const chaoG = gt, matChao = detalhar(new T.MeshLambertMaterial({ vertexColors: true }), { chao: true });
  const chao = new T.Mesh(chaoG, matChao); chao.receiveShadow = true; cena.add(chao);

  // rio: reflete o próprio céu
  // na beira, a água é rasa: fica clara, deixa ver o fundo e faz uma linha de espuma
  const gRio = new T.PlaneGeometry(LADO, 44, 160, 44).rotateX(-Math.PI / 2); if (MAR) { const p = gRio.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (z < -14) p.setZ(i, -14 - (-14 - z) * 48); if (Math.abs(x) > 90) p.setX(i, Math.sign(x) * (90 + (Math.abs(x) - 90) * 9)); } }
  const fundo = new Float32Array(gRio.attributes.position.count); for (let i = 0; i < fundo.length; i++) fundo[i] = altura(gRio.attributes.position.getX(i), gRio.attributes.position.getZ(i) - 32); gRio.setAttribute('aF', new T.BufferAttribute(fundo, 1));
  const rio = new T.Mesh(gRio, new T.ShaderMaterial({
    uniforms: U, transparent: true,
    vertexShader: 'attribute float aF;varying float vF;varying vec3 vP;void main(){vF=aF;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: glslCeu + `uniform float uT;varying vec3 vP;varying float vF;
     void main(){float P=vP.y-vF;vec3 V=normalize(vP-cameraPosition);float D=length(vP-cameraPosition);
      float f=1./(1.+D*.035);
      vec2 g=vec2(sin(vP.x*1.7+uT*1.1+sin(vP.z*.9))+.6*sin(vP.x*3.9-uT*1.7+vP.z*2.3),sin(vP.z*2.1-uT*.9+sin(vP.x*.7))+.6*sin(vP.z*4.7+uT*1.4+vP.x*1.9));
      vec3 n=normalize(vec3(g.x*.05*f,1.,g.y*.085*f));
      vec3 R=reflect(V,n);R.y=abs(R.y);float fr=.12+.88*pow(1.-max(dot(-V,n),0.),3.);
      vec3 c=mix(vec3(.05,.075,.07)+uHoriz*.12,ceu(normalize(R)),fr);
      float s=max(dot(normalize(R),uSol),0.);c+=uCorSol*pow(s,260.)*1.4;
      float ra=1.-smoothstep(.05,.95,P);c=mix(c,vec3(.36,.3,.19)*(.35+uHoriz*.8)+c*.35,ra*.55);
      float es=smoothstep(.13,.02,abs(P-.07-.05*sin(uT*.8+vP.x*.6)-.025*sin(vP.x*3.1+uT*.5)))*(.6+.4*sin(vP.x*9.+vP.z*7.));c+=uHoriz*max(es,0.)*.3;
      c=mix(c,uHoriz,smoothstep(30.,175.,D));gl_FragColor=vec4(c,max(smoothstep(0.,.75,P)*.62+.38*smoothstep(.0,.06,P),smoothstep(45.,80.,D)));
      #include <colorspace_fragment>
     }`
  }));
  rio.position.set(0, NIVEL_AGUA, -32); cena.add(rio);

  // ---------- plantas e pedras
  const semear = (geo, mat, pontos, sombra, onde = null) => {
    const m = new T.InstancedMesh(geo, mat, pontos.length), o = new T.Object3D(), k = new T.Color();
    pontos.forEach((p, i) => { o.position.set(p.x, p.y ?? altura(p.x, p.z) - .05, p.z); o.rotation.set(0, p.g ?? entre(0, 6.28), 0); o.scale.setScalar(p.s ?? 1); if (p.sy) o.scale.y *= p.sy; o.updateMatrix(); m.setMatrixAt(i, o.matrix); const l = entre(.85, 1.12); m.setColorAt(i, k.setRGB(l, l, l * .98)); });
    m.castShadow = !!sombra; m.computeBoundingSphere(); (onde || cena).add(m); if (!onde) semeados.push(m); return m;
  };
  const folha = texturaFolhas(), matFolha = new T.MeshLambertMaterial({ map: folha, alphaTest: .42, side: T.DoubleSide, vertexColors: true, emissive: '#3d4418' });
  matFolha.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    transformed.y+=.035*sin(uT*1.3+position.x*1.7+position.z*1.3);transformed.x+=.03*sin(uT*.9+position.z*2.);`); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); };
  const vazio = (x, z) => !!LUGAR.vazio?.some(([a, b, c, d]) => x > a && x < b && z > c && z < d), livre = (x, z, folga) => distRio(x, z) > folga && Math.hypot(x, z) > 11 && !vazio(x, z);
  const arv = [[], []], arvMalhas = [];
  const fixas = LUGAR.fixas;
  fixas.forEach(([x, z, s, v]) => { arv[v].push({ x, z, s }); obstaculos.push({ x, z, r: .55 * s, arvore: true }); });
  for (let i = 0; i < (MAR ? 56 : 90); i++) { const a = entre(0, 6.28), r = entre(38, 112), x = Math.cos(a) * r, z = Math.sin(a) * r; if (!livre(x, z, 15)) continue; if (z < -40 && Math.abs(x - z * -.33) < 9) continue; if (Math.hypot(x - LUGAR.arvore[0], z - LUGAR.arvore[1]) < 7) continue; const s = entre(.85, 1.6); arv[i % 2].push({ x, z, s }); obstaculos.push({ x, z, r: .55 * s, arvore: true }); }
  arv.forEach((p, v) => { const [tr, fo] = LUGAR.carvalhos ? carvalho(v, leve) : acacia(v, leve); p.forEach(q => q.g = entre(0, 6.28)); arvMalhas[v] = [semear(tr, matPadrao, p, true), semear(fo, matFolha, p, true)]; });
  estadoCopa = { copa, matFolha };

  const pedras = [];
  for (let i = 0; i < 70; i++) { const x = entre(-60, 60), z = entre(-46, 55), s = entre(.15, .75); if (!livre(x, z, 7.5)) continue; pedras.push({ x, z, s, sy: entre(.6, 1) }); if (s > .4) obstaculos.push({ x, z, r: s * .9, pedra: true }); }
  const pedraM = [0, 1, 2].map(k => semear(juntar([peca(pedraGeo(k * 3 + 1, 1), ['#b39579', '#a08369', '#c0a386'][k], { s: [1.15, .8, .95], tex: 'rocha', liso: true })]), matPadrao, pedras.filter((_, i) => i % 3 === k), true));
  // cascalho miúdo no acampamento, nas trilhas e na margem
  const casc = []; for (let i = 0; i < 900 && casc.length < 320; i++) { const x = entre(-20, 24), z = entre(-28, 14), d = distRio(x, z); if (d < 5.5 || Math.hypot(x, z) < 1.4) continue; if (Math.hypot(x, z) < 8 || distTrilha(x, z) < 1.6 || d < 11) casc.push({ x, z, s: entre(.018, .07), sy: entre(.5, .9), y: altura(x, z) }); }
  semear(juntar([peca(pedraGeo(5, 0), '#b79a7e', { tex: 'rocha', liso: true })]), matPadrao, casc, false);

  const arbustos = [], moitas = [];
  for (let i = 0; i < 80; i++) { const x = entre(-62, 62), z = entre(-55, 58); if (livre(x, z, 12) && Math.hypot(x - LX, z - LZ) > 5 && !LUGAR.batido.some(([a, b, q]) => Math.hypot(x - a, z - b) < q + 1.4)) arbustos.push({ x, z, s: entre(.5, 1.1) }); }
  { const g = juntar([haste([0, -.1, 0], [.1, .5, 0], .035, .015, '#8a6a4e', 5), haste([0, 0, 0], [-.3, .5, .2], .03, .012, '#8a6a4e', 5), haste([0, 0, 0], [.2, .45, -.3], .03, .012, '#8a6a4e', 5)]); arbustos.forEach(p => p.g = entre(0, 6.28)); moitas.push(semear(g, matPadrao, arbustos, false)); moitas.push(semear(copa([[0, .5, 0, .75, .4], [.45, .35, .2, .5, .3], [-.35, .33, -.3, .5, .3]], 13, .33), matFolha, arbustos, true)); }

  // capim com vento
  const gc = lamina(9, .92, .016, '#8a6430', '#c99a4b', '#f3d893', .3);
  const mc = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  mc.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    float fv=sin(uT*1.6+instanceMatrix[3].x*.35+instanceMatrix[3].z*.22)+.4*sin(uT*3.7+instanceMatrix[3].x*1.3);transformed.x+=fv*.09*position.y;transformed.z+=fv*.05*position.y;`)
    // luz igual dos dois lados da folha
    ; s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); };
  const tufos = [], alvo = leve ? 3200 : 7500;
  for (let i = 0; i < alvo * 3 && tufos.length < alvo; i++) { const a = entre(0, 6.28), r = 6.2 + Math.pow(sorte(), .75) * 56, x = Math.cos(a) * r, z = Math.sin(a) * r, d = distRio(x, z); if (d < 12 || Math.hypot(x - LX, z - LZ) < 3.2 || LUGAR.batido.some(([a, b, q]) => Math.hypot(x - a, z - b) < q * .8) || distTrilha(x, z) < 1.15) continue; if (Math.sin(x * .21 + 1.7) + Math.sin(z * .19 + x * .07) < -.9 && sorte() < .85) continue; tufos.push({ x, z, s: entre(.7, 1.35) }); }
  const capim = semear(gc, mc, tufos, false); capim.frustumCulled = false;
  // juncos verdes na beira da água
  const juncos = []; for (let i = 0; i < 900 && juncos.length < (MAR ? 0 : leve ? 170 : 320); i++) { const x = entre(-62, 62), l = sorte() < .5 ? 1 : -1, d = entre(5.2, 7.6), z = rioZ(x) + d * l; if (Math.sin(x * .5) + Math.sin(x * .17 + 1) < -.1 || Math.hypot(x - LX, z - LZ) < 5) continue; juncos.push({ x, z, s: entre(.8, 1.5) }); }
  semear(lamina(8, 1.25, .02, '#5d6b2f', '#7f8d3f', '#b9b562', .2), mc, juncos, false);

  // ---------- animais
  const animais = [];
  (MAR || LUGAR.girafas === false ? [] : [[-34, -58, 1.1, 1], [-41, -62, 1.22, 1], [-47, -56, .8, 1]]).forEach(([x, z, s, v], i) => { const g = girafa(); g.scale.setScalar(s); g.userData.andar = { x, z, v: .55, i }; cena.add(g); animais.push(g); });
  const manada = LUGAR.manada;
  manada.forEach((l, v) => semear(gazela(!v), matPadrao, l.map(([x, z]) => ({ x, z, s: entre(.95, 1.15) })), true));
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
  const A = new T.Color(), B = new T.Color(); let caindo = 0, hora = -1, ultimaSombra = -9;
  const estado = {
    obstaculos, sombras, semear, ...estadoCopa, sol, capim, tufos: tufos.length, U, rio, chao,
    // estação do ano: 0 é a seca, 1 é a das chuvas; "forca" é quanto chove agora
    estacao(k, forca = 0) {
      const m = (a, b) => A.set(a).lerp(B.set(b), k); mc.color.copy(m('#fff0d8', '#6fc25a')); matChao.color.copy(m('#ffeccf', '#86b96a')); matFolha.color.copy(m('#ecc487', '#a6e07c'));
      if (!MAR) rio.position.y = NIVEL_AGUA - .62 + .78 * k; caindo = forca; U.uNub.value = Math.max(k * .35, forca); chuva.visible = forca > .02; chuva.material.uniforms.uA.value = forca; if (hora >= 0) estado.definirHora(hora);
    },
    // clima de outro lugar: cores do céu, luz e névoa; k mistura dois climas
    clima(a, b = a, k = 0) { climaAgora = a && { a, b, k }; if (hora >= 0) estado.definirHora(hora); },
    // veste o mesmo terreno com a paisagem de outro lugar; sem nada, volta ao lugar de sempre
    paisagem(p) {
      [...semeados, ...manchas].forEach(m => { m.visible = !p; }); animais.forEach(g => { g.visible = !p; }); if (p) pedraM.forEach(m => { m.visible = true; }); if (p?.capim) { capim.visible = true; mc.color.set(p.capim); } if (p?.folha) matFolha.color.set(p.folha);
      const n = pa.count, cor = p ? new Float32Array(n * 3) : cc, re = p ? new Float32Array(n) : rel; if (p) for (let i = 0; i < n; i++) { re[i] = p.pintar(c, c2, pa.getX(i), pa.getZ(i)); cor.set([c.r, c.g, c.b], i * 3); }
      gt.setAttribute('color', new T.BufferAttribute(cor, 3)); gt.setAttribute('aTex', new T.BufferAttribute(re, 1)); if (p) matChao.color.set('#fff'); matChao.userData.neve.value = p?.neve || 0; matPadrao.userData.neve.value = p?.neve > .5 ? 1 : 0; rio.visible = p ? !!p.mar : true;
      const fora = q => !!p?.limpo.some(([a, b, r]) => Math.hypot(q.x - a, q.z - b) < r + q.s), zero = new T.Matrix4().makeScale(0, 0, 0); pedras.forEach((q, i) => { const m = pedraM[i % 3], j = Math.floor(i / 3); if (!q.m) m.getMatrixAt(j, q.m = new T.Matrix4()); m.setMatrixAt(j, fora(q) ? zero : q.m); m.instanceMatrix.needsUpdate = true; });
      estado.obstaculos = p ? obstaculos.filter(o => o.pedra && !fora({ ...o, s: o.r })) : obstaculos;
    },
    definirHora(t) {
      const i = t < .5 ? 0 : t <= 1 ? 1 : 2, a = HORAS[i], b = HORAS[i + 1], k = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))), mix = (n, d) => d.copy(A.set(a[n])).lerp(B.set(b[n]), k), num = n => a[n] + (b[n] - a[n]) * k;
      mix('topo', U.uTopo.value); mix('meio', U.uMeio.value); mix('horiz', U.uHoriz.value); mix('sol', U.uCorSol.value); U.uDisco.value.set(a.disco || a.sol).lerp(B.set(b.disco || b.sol), k);
      const e = num('el') * Math.PI / 180, az = (a.az ?? SOL_AZ) + ((b.az ?? SOL_AZ) - (a.az ?? SOL_AZ)) * k; U.uSol.value.set(Math.sin(az) * Math.cos(e), Math.sin(e), Math.cos(az) * Math.cos(e));
      sol.color.set(a.luz || a.sol).lerp(B.set(b.luz || b.sol), k); sol.intensity = num('fs'); sol.position.copy(U.uSol.value).multiplyScalar(110).add(sol.target.position);
      mix('ceuL', hemi.color); mix('chao', hemi.groundColor); hemi.intensity = num('fh');
      if (caindo) { const cz = A.set('#8f9ba3'); for (const [u, f] of [['uHoriz', .75], ['uMeio', .7], ['uTopo', .55], ['uCorSol', .6]]) U[u].value.lerp(cz, f * caindo); sol.intensity *= 1 - .6 * caindo; }
      if (climaAgora) {
        const { a, b, k } = climaAgora, cor = (n, d) => d.copy(A.set(a[n]).lerp(B.set(b[n]), k)), val = n => a[n] + (b[n] - a[n]) * k, e = val('el') * Math.PI / 180, az = SOL_AZ + val('az'); [['topo', U.uTopo.value], ['meio', U.uMeio.value], ['horiz', U.uHoriz.value], ['sol', U.uCorSol.value], ['sol', U.uDisco.value], ['luz', sol.color], ['ceuL', hemi.color], ['chao', hemi.groundColor]].forEach(([n, d]) => cor(n, d)); U.uCorSol.value.multiplyScalar(val('brilho'));
        U.uSol.value.set(Math.sin(az) * Math.cos(e), Math.sin(e), Math.cos(az) * Math.cos(e)); sol.intensity = val('fs'); hemi.intensity = val('fh'); sol.position.copy(U.uSol.value).multiplyScalar(110).add(sol.target.position); U.uNub.value = val('nuvens');
      }
      cena.fog.color.copy(U.uHoriz.value); cena.fog.near = climaAgora ? climaAgora.a.perto + (climaAgora.b.perto - climaAgora.a.perto) * climaAgora.k : 30; cena.fog.far = climaAgora ? climaAgora.a.longe + (climaAgora.b.longe - climaAgora.a.longe) * climaAgora.k : 175 - 80 * caindo;
      montes.forEach(m => m.material.color.set(t < .5 ? '#5a2440' : t > 1.5 ? '#12132e' : '#6f6a86').lerp(U.uHoriz.value, .42 + m.userData.mist + Math.min(t, 1) * .08));
      estrelas.material.opacity = Math.max(0, .75 - t * 3.2, (t - 1.5) * 1.8); if (climaAgora) { montes.forEach(m => m.material.color.set(climaAgora.a.montes).lerp(B.set(climaAgora.b.montes), climaAgora.k).lerp(U.uHoriz.value, .25 + m.userData.mist + .75 * suave(130, 40, cena.fog.far))); estrelas.material.opacity = climaAgora.a.estrelas + (climaAgora.b.estrelas - climaAgora.a.estrelas) * climaAgora.k; } estrelas.visible = estrelas.material.opacity > .01;
      matFolha.emissiveIntensity = t > 1.5 ? .12 : .75; hora = t;
    },
    // desenha uma figura nas estrelas, do lado do rio
    constelar(nome) {
      figura.clear(); figura.visible = !!nome; figT = 0; if (!nome) return;
      const f = FIGURAS[nome], v = f.p.flatMap(([x, y]) => [x * 82, y * 82, 0]), g = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)), gl = g.clone(); gl.setIndex(f.l);
      figura.add(new T.LineSegments(gl, new T.LineBasicMaterial({ color: '#f3c67a', transparent: true, opacity: .75, fog: false, depthWrite: false })), new T.Points(g, new T.PointsMaterial({ color: '#fff3cf', size: 5, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false })));
      figura.children[0].geometry.setDrawRange(0, 0);
    },
    // tira o capim de um círculo, para o abrigo ficar limpo por dentro
    arbustos, podar(x, z, r) { const m = new T.Matrix4().makeScale(0, 0, 0); arbustos.forEach((p, i) => { if (Math.hypot(p.x - x, p.z - z) < r) { p.fora = true; moitas.forEach(o => { o.setMatrixAt(i, m); o.instanceMatrix.needsUpdate = true; }); } }); },
    capinar(x, z, r) { const m = new T.Matrix4().makeScale(0, 0, 0); tufos.forEach((t, i) => { if (Math.hypot(t.x - x, t.z - z) < r) capim.setMatrixAt(i, m); }); capim.instanceMatrix.needsUpdate = true; },
    // corta uma das árvores fixas do lugar; o número é a posição dela na lista
    cortar(i, some = true) { const f = LUGAR.fixas[i], v = f[3], q = { x: f[0], z: f[1], s: f[2] }; if (!some) return q; const k = LUGAR.fixas.slice(0, i).filter(q => q[3] === v).length, m = new T.Matrix4().makeScale(0, 0, 0); arvMalhas[v].forEach(o => { o.setMatrixAt(k, m); o.instanceMatrix.needsUpdate = true; }); const o = obstaculos.find(o => o.arvore && o.x === f[0] && o.z === f[1]); if (o) o.r = 0; return q; },
    atualizar(dt, tempo, cam, render) {
      U.uT.value = tempo; if (chuva.visible) chuva.position.copy(cam.position); ceu.position.copy(cam.position); estrelas.position.copy(cam.position);
      if (figura.visible) { figT += dt; const e = .56; figura.position.set(0, Math.sin(e) * 380, -Math.cos(e) * 380).add(cam.position); figura.lookAt(cam.position); const g = figura.children[0].geometry; g.setDrawRange(0, Math.min(g.index.count, Math.floor(figT * 4.5) * 2)); }
      if (render.shadowMap.enabled && Math.abs(hora - ultimaSombra) > .012 && !climaAgora) { render.shadowMap.needsUpdate = true; ultimaSombra = hora; }
      const noite = hora > 1.5; poeira.material.size = noite ? .11 : .04; poeira.material.color.set(noite ? '#d9f27a' : '#ffe2ae'); poeira.material.opacity = noite ? .55 + .35 * Math.sin(tempo * 2.2) : .45;
      pb.forEach((q, i) => { const w = (v, c) => c + ((((v - c + 9) % 18) + 18) % 18) - 9, X = w(q[0] + Math.sin(tempo * .3 + q[3]) * .8 + tempo * .12, cam.position.x), Z = w(q[2] + Math.cos(tempo * .25 + q[3]) * .8, cam.position.z); pp.set([X, altura(X, Z) + q[1] + Math.sin(tempo * .5 + q[3]) * .25, Z], i * 3); }); poeira.geometry.attributes.position.needsUpdate = true;
      for (const g of animais) { const a = g.userData.andar; a.x += a.v * dt; if (a.x > 78) a.x = -78; const z = a.z + Math.sin(a.x * .05 + a.i) * 4; g.position.set(a.x, altura(a.x, z), z); g.rotation.y = Math.PI / 2; g.userData.pernas.forEach(p => p.rotation.x = Math.sin(tempo * 1.5 + a.i + p.userData.f) * .26); }
      for (let i = 0; i < NA; i++) { const f = tempo * 4.5 + i * 1.7, w = Math.sin(f) * .5, cx = -90 + ((tempo * 5 + 60) % 190) - Math.abs(i - 4) * 2.4, y = 27 + Math.sin(tempo * .3 + i) * .8, z = -62 + (i - 4) * 2.2; av.set([cx + .5, y, z, cx - .3, y, z, cx - .25, y + w, z - 1.5, cx + .5, y, z, cx - .3, y, z, cx - .25, y + w, z + 1.5], i * 18); }
      ga.attributes.position.needsUpdate = true;
    }
  };
  return estado;
}
