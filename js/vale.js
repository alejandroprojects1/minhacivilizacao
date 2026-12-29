// Cenário da Jornada 4: o vale do trigo, as cabras, a várzea, a encosta e a comunidade que nasce da planta
import * as T from '../vendor/three.min.js';
import { peca, juntar, haste, bola, pedraGeo, matPadrao, altura, entre, suave, NIVEL_AGUA } from './mundo.js';
import { pessoa, tubo } from './figuras.js';
import { mancha, camada, detalhar } from './texturas.js';
import { ACERVO, espelhoDagua, correnteza } from './ambiente.js';
import { cesto, malha, criarObjeto } from './parada.js';
import { ELENCO, LENHA, rocha, couroNoChao, criarFogueira, criarFarol, animarGente, abrigoPronto, tapete } from './gente.js';
import { AREAS, noMundo, tipoDe } from './planta.js';

const O2 = tex => ({ tex, liso: true }), GALHO = '#7d5f48', P = (x, z, y = 0) => [x, altura(x, z) + y, z], TAU = Math.PI * 2;
export const LUGARES = { roca: { x: 9, z: -9 }, trigo: { x: 4.2, z: -8.6 }, cercado: { x: -10, z: 5.4 }, varzea: { x: -17.4, z: -11 }, encosta: { x: 17.6, z: 2 }, nascente: { x: 28, z: -4 } };
export const COVAS = [[-.95, .9], [.95, .75], [-.85, -.9], [1, -.95]].map(([a, b]) => ({ x: LUGARES.roca.x + a, z: LUGARES.roca.z + b }));
// o que cada pista mostra em cada lugar: [x, z, altura do ponto]
export const PISTAS = {
  varzea: { agua: [-23, -34.5, -.4], solo: [-18.6, -17.4, .1], relevo: [-21.4, -15.2, 1.5], clima: [-44.2, -38.1, 8.6] },
  encosta: { agua: [28, -4, .1], solo: [40.5, -1, .1], relevo: [36, 12.4, .1], clima: [52.6, 10.8, 5.5] }
};
const JOVEM = { pose: 'em pe', tom: 2, roupa: '#a5673a', cabelo: 'trancas', pintura: 'testa', brinco: '#f3ead8', rosto: 'mulher3' };

// ---------- trigo: um pé com várias espigas, repetido muitas vezes
let geoTrigo = null;
function peDeTrigo() {
  if (geoTrigo) return geoTrigo; const pos = [], nor = [], col = [], tri = (a, b, c, n, k) => { pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { nor.push(...n); col.push(k, k, k); } };
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4 + .4, r = .03 + .05 * (i % 3), h = .62 + .13 * ((i * 37) % 5) / 4, x = Math.cos(a) * r, z = Math.sin(a) * r, X = x + Math.cos(a) * .13, Z = z + Math.sin(a) * .13, px = -Math.sin(a) * .008, pz = Math.cos(a) * .008, n = [Math.cos(a) * .3, .9, Math.sin(a) * .3];
    tri([x - px, 0, z - pz], [x + px, 0, z + pz], [X, h, Z], n, .72); { const f = a + 1.1, m = [x + Math.cos(f) * .1, h * .56, z + Math.sin(f) * .1], lx = -Math.sin(f) * .012, lz = Math.cos(f) * .012; tri([x - lx, h * .1, z - lz], [x + lx, h * .1, z + lz], m, n, .62); tri([m[0] - lx, m[1], m[2] - lz], [m[0] + lx, m[1], m[2] + lz], [x + Math.cos(f) * .27, h * .46, z + Math.sin(f) * .27], n, .7); }
    // a espiga é um fuso de quatro lados, com barbas na ponta
    const e = .23, t = [X + Math.cos(a) * .06, h + e, Z + Math.sin(a) * .06], anel = [[0, .012], [.05, .03], [.075, .02], [.125, .031], [.15, .019], [.2, .02], [e, .004]].map(([y, w], n) => [0, 1, 2, 3].map(j => { const b = j * 1.571 + n * .5, c = y / e * .06; return [X + Math.cos(a) * c + Math.cos(b) * w, h + y, Z + Math.sin(a) * c + Math.sin(b) * w]; }));
    for (let n = 1; n < anel.length; n++) for (let j = 0; j < 4; j++) { const u = anel[n - 1][j], v = anel[n - 1][(j + 1) % 4], q = anel[n][j], r = anel[n][(j + 1) % 4], s = [Math.cos(j * 1.571 + .8 + n * .5) * .75, n % 2 ? .2 : .85, Math.sin(j * 1.571 + .8 + n * .5) * .75], k = n % 2 ? .82 : 1.12; tri(u, q, v, s, k); tri(v, q, r, s, k); }
    for (const d of [-.05, 0, .05]) tri([t[0] - .005, t[1] - .06, t[2]], [t[0] + .005, t[1] - .06, t[2]], [t[0] + d, t[1] + .13, t[2] + d * .6], n, 1);
  }
  const g = new T.BufferGeometry(); [['position', pos], ['normal', nor], ['color', col]].forEach(([k, l]) => g.setAttribute(k, new T.BufferAttribute(new Float32Array(l), 3))); return geoTrigo = g;
}
const VERDE = new T.Color('#7fa045'), OURO = new T.Color('#e2b652'), CANSADO = new T.Color('#c9b98a');
// "crescer" vai de 0 (nada) a 1 (maduro); os pés nascem verdes e douram no fim
export function trigal(U, pontos, tam = 1) {
  const uK = { value: 1 }, mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); mat.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.uniforms.uK = uK; s.vertexShader = 'uniform float uT,uK;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    transformed*=vec3(.45+.55*uK,uK,.45+.55*uK);float fv=sin(uT*1.7+instanceMatrix[3].x*.6+instanceMatrix[3].z*.5)+.4*sin(uT*3.9+instanceMatrix[3].x*2.);transformed.x+=fv*.055*transformed.y;transformed.z+=fv*.03*transformed.y;`); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); };
  const m = new T.InstancedMesh(peDeTrigo(), mat, pontos.length), o = new T.Object3D(), k = new T.Color();
  pontos.forEach(([x, z, s = 1], i) => { o.position.set(x, altura(x, z) - .02, z); o.rotation.set(0, entre(0, 6.28), 0); o.scale.setScalar(s * tam * entre(.85, 1.15)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const l = entre(.84, 1.12); m.setColorAt(i, k.setRGB(l, l, l)); }); m.castShadow = true; m.computeBoundingSphere();
  return { m, total: pontos.length, crescer(v) { uK.value = Math.max(.001, v); m.visible = v > .01; mat.color.copy(VERDE).lerp(OURO, Math.min(1, Math.max(0, (v - .72) / .28))); }, cor(c) { mat.color.copy(c); } };
}
// terra arada: leiras altas e regos fundos, com torrões, que afundam no chão em volta
const limita = v => Math.max(0, Math.min(1, v));
export function canteiro(x, z, r) {
  const n = 58, g = new T.PlaneGeometry(2.3 * r, 2.3 * r, n, n).rotateX(-Math.PI / 2), a = g.attributes.position, leiras = Math.round(r * 3.4), torrao = (u, v) => Math.sin(u * 9.1 + Math.sin(v * 5.3) * 2) * Math.sin(v * 8.3 + Math.sin(u * 6.7) * 2), claro = new T.Color('#9a6a46'), fundo = new T.Color('#4c2f1e'), k = new T.Color(), cor = [];
  for (let i = 0; i < a.count; i++) {
    const X = a.getX(i), Z = a.getZ(i), borda = Math.max(Math.abs(X) + .06 * Math.sin(Z * 4 + x), Math.abs(Z) + .06 * Math.sin(X * 5 + z)) / r, fora = suave(.9, 1.12, borda), q = .5 + .5 * Math.cos((X + .05 * Math.sin(Z * 2.3 + x)) / r * Math.PI * leiras), t = torrao(X + x, Z + z);
    a.setY(i, altura(x + X, z + Z) + .012 + (.012 + .085 * q ** .8 + .014 * t) * (1 - fora) - .07 * fora); k.copy(fundo).lerp(claro, limita(.12 + .8 * q + .14 * t)); cor.push(k.r, k.g, k.b);
  }
  g.computeVertexNormals(); const p = peca(g, '#fff', { tex: 'solo', liso: true, var: 0 }); p.attributes.color.array.set(cor); const m = new T.Mesh(p, detalhar(new T.MeshLambertMaterial({ vertexColors: true }))); m.position.set(x, 0, z); m.receiveShadow = true; return m;
}

export { espelhoDagua, correnteza };
// faixa que segue o terreno: caminhos e sulcos da chuva
export function faixa(pts, larg, cor, op = .8, h = .03) {
  const pos = [], uv = [], ix = [], c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z))), n = Math.max(6, Math.round(c.getLength() / .5)); for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n), w = larg * (.85 + .2 * Math.sin(i * 1.3)); for (let k = 0; k <= 4; k++) { const v = k / 4 - .5, x = p.x - t.z * v * w, z = p.z + t.x * v * w; pos.push(x, altura(x, z) + h, z); uv.push(k / 4, .5 * Math.min(1, Math.min(i, n - i) / 3)); } if (i) for (let k = 0; k < 4; k++) { const a = (i - 1) * 5 + k; ix.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshLambertMaterial({ map: mancha('255,255,255', .45), color: cor, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); m.renderOrder = 1; m.receiveShadow = true; return m;
}

// ---------- animais esculpidos para o jogo: corpo, cabeça que baixa para pastar, quatro pernas que andam e rabo
// na malha, o vermelho diz quanto há do tom escuro, o verde quanto há do claro e o azul guarda a sombra das dobras
const _a = new T.Color(), _b = new T.Color(), _d = new T.Color();
function parte(nome, [cor, escura, clara], tex = 'pelo') {
  const o = ACERVO.bichos.malhas[nome].g, n = o.attributes.position.count, q = o.attributes.color.array, m = o.attributes.normal.array, g = new T.BufferGeometry(), c = new Float32Array(n * 3), no = new Float32Array(n * 3); _a.set(cor); _b.set(escura); _d.set(clara);
  for (let i = 0; i < n; i++) { const [e, k, l] = [q[i * 4] / 255, q[i * 4 + 1] / 255, q[i * 4 + 2] / 255], x = _a.clone().lerp(_b, e).lerp(_d, k).multiplyScalar(l * 1.12); c.set([x.r, x.g, x.b], i * 3); for (let j = 0; j < 3; j++) no[i * 3 + j] = m[i * 4 + j] / 127; }
  g.setAttribute('position', new T.BufferAttribute(o.attributes.position.array.slice(), 3)); g.setAttribute('normal', new T.BufferAttribute(no, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('aTex', new T.BufferAttribute(new Float32Array(n).fill(camada(tex)), 1)); g.setIndex(o.index.clone()); return g;
}
const olhos = (x, y, z, r, cor = '#160c08') => [-1, 1].map(l => peca(new T.SphereGeometry(r, 10, 8), cor, { p: [l * x, y, z], liso: true, var: 0 }));
function bicho({ h, id, cores, cabeca, pivo, frente, tras, pe, rabo, sombra }) {
  const g = new T.Group(), c = malha([parte(id + '_corpo', cores)]), cab = malha([parte(id + '_cab', cores), ...cabeca]); cab.position.set(...pivo); c.receiveShadow = cab.receiveShadow = true; g.add(c, cab);
  const perna = (n, k) => juntar([parte(`${id}_${n}`, cores), ...pe ? [parte('casco_' + k, pe, 'liso')] : []]), gp = [perna('frente', 'f'), perna('tras', 't')], pernas = [[1, frente], [-1, frente], [1, tras], [-1, tras]].map(([l, [x, z]], i) => { const m = new T.Mesh(gp[i >> 1], matPadrao); m.position.set(l * x, h, z); m.castShadow = m.receiveShadow = true; m.userData.f = [0, Math.PI, Math.PI, 0][i]; g.add(m); return m; }), r = malha([parte(id + '_rabo', cores)]); r.position.set(...rabo); g.add(r);
  const s = new T.Mesh(new T.PlaneGeometry(sombra, sombra * 1.5).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mancha('0,0,0'), color: '#1a0a08', transparent: true, opacity: .4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); s.position.y = .04; s.renderOrder = 1; g.add(s);
  Object.assign(g.userData, { cab, pernas, rabo: r, passo: 0, baixa: 0 }); return g;
}
export function criarCabra(cor = '#a98a66', escura = '#5b412d', k = 1) {
  const h = .5, chifre = ['#75675a', '#3b3029', '#cbbda8'], pe = ['#33261d', '#1d1510', '#5a4636'], g = bicho({ h, id: 'c', cores: [cor, escura, '#efe4cf'], sombra: .7, pivo: [0, h + .19, .33], cabeca: [parte('chifre', chifre, 'casca'), parte('barba', [escura, escura, cor]), ...olhos(.047, .283, .193, .0125)], frente: [.088, .27], tras: [.085, -.27], pe, rabo: [0, h + .2, -.41] }); g.scale.setScalar(k); return g;
}
export function criarCao() {
  const h = .4; return bicho({ h, id: 'd', cores: ['#94704c', '#5b4029', '#e6dcc8'], sombra: .55, pivo: [0, h + .13, .27], cabeca: [parte('nariz', ['#17100d', '#17100d', '#17100d'], 'liso'), ...olhos(.0372, .204, .158, .0088, '#22130b')], frente: [.066, .215], tras: [.066, -.235], rabo: [0, h + .12, -.32] });
}
// anda até um ponto e mexe as pernas conforme a velocidade
function andar(g, dx, dz, vel, dt, livre) {
  const u = g.userData, d = Math.hypot(dx, dz), v = d > .05 ? vel : 0; u.v = (u.v || 0) + (v - (u.v || 0)) * Math.min(1, dt * 5);
  if (d > .05 && u.v > .05) { let a = Math.atan2(dx, dz) - g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); g.rotation.y += a * Math.min(1, dt * 6); let x = g.position.x + Math.sin(g.rotation.y) * u.v * dt, z = g.position.z + Math.cos(g.rotation.y) * u.v * dt; for (const o of livre || []) { const ex = x - o.x, ez = z - o.z, m = o.r + .25, e = Math.hypot(ex, ez); if (e < m && e > .001) { x = o.x + ex / e * m; z = o.z + ez / e * m; } } g.position.set(x, altura(x, z), z); }
  u.passo += u.v * dt * 7.5 / g.scale.x; const am = Math.min(.55, u.v * .28); u.pernas.forEach(p => p.rotation.x = Math.sin(u.passo + p.userData.f) * am);
}

// ---------- as construções
// roda de estacas e varas; "abre" é o lado da porteira
export function cerca(r, abre, vao = .62) {
  const L = [], pts = [], n = 13; for (let i = 0; i <= n; i++) pts.push(abre + vao + (TAU - vao * 2) * i / n); return { pts: pts.map(a => [Math.sin(a) * r, Math.cos(a) * r]), monta(x0, z0) { const Q = (a, y) => { const x = Math.sin(a) * r, z = Math.cos(a) * r; return [x, altura(x0 + x, z0 + z) - altura(x0, z0) + y, z]; };
    pts.forEach((a, i) => { L.push(haste(Q(a, -.2), Q(a, .98 + (i % 3) * .06), .045, .036, ['#7d5f48', '#8f6f55', '#6b4f3a'][i % 3], 7)); if (i) for (const y of [.35, .68, .9]) L.push(haste(Q(pts[i - 1], y + (i % 2) * .04), Q(a, y - (i % 2) * .03), .026, .022, '#8a6a4e', 5)); }); return malha(L); },
    porteira(x0, z0) { const G = [], A = abre - vao, B = abre + vao, Q = (a, y) => { const x = Math.sin(a) * r, z = Math.cos(a) * r; return [x, altura(x0 + x, z0 + z) - altura(x0, z0) + y, z]; }; for (const y of [.3, .6, .88]) G.push(haste(Q(A, y), Q(B, y + .03), .032, .028, '#9b7d5c', 6)); G.push(haste(Q(A, .25), Q(B, .92), .024, .02, '#8a6a4e', 5)); return malha(G); } };
}
export const cone = (r, h, y, cor, tex, lados = 30) => peca(new T.ConeGeometry(r, h, lados, 3, true), cor, { p: [0, y + h / 2, 0], ...O2(tex), var: 0 });
// casa redonda; a porta fica no lado +z
export function criarCasa(tipo) {
  const L = [], r = 1.42, hp = 1.32, barro = tipo === 'barro', arco = (a, y, R = r) => [Math.sin(a) * R, y, Math.cos(a) * R];
  L.push(peca(new T.CylinderGeometry(r, r * 1.05, hp + .75, 34, 4, true), barro ? '#c69a6c' : '#8f8274', { p: [0, hp / 2 - .375, 0], ...O2(barro ? 'terra' : 'rocha'), var: 0 }));
  if (barro) { for (let i = 0; i < 20; i++) { const a = .5 + i / 19 * (TAU - 1); L.push(rocha(arco(a, .02, r + .06), [.15 + .04 * (i % 3), .15, .13], ['#a39080', '#8f7e70', '#b5a290'][i % 3], i % 7, { r: [0, a, 0] })); } for (let i = 0; i < 9; i++) { const a = .8 + i * .6; L.push(haste(arco(a, hp - .16, r - .1), arco(a, hp - .13, r + .2), .04, .036, GALHO, 6)); } }
  else for (let k = 0; k < 4; k++) for (let i = 0; i < 19; i++) { const a = .36 + (i + (k % 2) * .5) / 19 * (TAU - .72); if (a > TAU - .36) continue; L.push(peca(pedraGeo((i * 3 + k) % 11 + 1, 0), ['#a89a8a', '#8d7f71', '#bcae9d', '#7f7266'][(i * 5 + k * 3) % 4], { p: arco(a, .1 + k * .33, r - .03), s: [.27, .175, .15], r: [0, a, .06 * Math.sin(i * 3)], ...O2('rocha') })); }
  // porta: vão escuro, batentes e couro preso de um lado
  L.push(peca(new T.CylinderGeometry(r + .025, r + .05, 1.14, 8, 1, true, -.3, .6), '#1d100b', { p: [0, .56, 0], liso: true, var: 0 }), haste(arco(-.33, -.3, r + .06), arco(-.32, 1.2, r + .05), .06, .052, '#6b4f3a', 8), haste(arco(.33, -.3, r + .06), arco(.32, 1.2, r + .05), .06, .052, '#6b4f3a', 8), haste([-.6, 1.18, r - .02], [.6, 1.2, r - .02], .065, .058, '#7d5f48', 8), peca(new T.CylinderGeometry(r + .06, r + .1, 1.08, 6, 4, true, .06, .25), '#a5713f', { p: [0, .6, 0], ...O2('couro') }));
  if (barro) { L.push(cone(r * 1.36, 1.02, hp - .16, '#b98f45', 'palha'), cone(r * 1.05, .92, hp + .22, '#cba255', 'palha'), cone(r * .7, .8, hp + .58, '#d9b468', 'palha'), bola([0, hp + 1.36, 0], .13, '#a87f3c', [1, .8, 1], 1, { tex: 'palha' })); for (let i = 0; i < 78; i++) { const a = i / 78 * TAU + entre(-.03, .03), b = arco(a + entre(-.03, .03), hp - .24 - entre(0, .13), r * 1.41), t = arco(a, hp + .07, r * 1.17); L.push(haste(t, b, .062, .026, ['#c39a4e', '#d3ad62', '#b58d45'][i % 3], 4, { tex: 'palha' })); } }
  else { L.push(cone(r * 1.24, .62, hp - .06, '#6e5a42', 'casca'), bola([0, hp + .5, 0], .2, '#5a4836', [1, .5, 1], 1, { tex: 'casca' })); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; L.push(haste(arco(a, hp + .56, .12), arco(a + .05, hp - .1 + .04 * Math.sin(i * 5), r * 1.3), .045, .038, ['#7d5f48', '#8f6f55', '#6b4f3a'][i % 3], 5)); } for (let i = 0; i < 9; i++) { const a = i * 2.4, d = .5 + (i % 3) * .3; L.push(rocha(arco(a, hp + .52 - d * .32, d), [.15, .1, .13], ['#a89a8a', '#8d7f71'][i % 2], i + 3)); } }
  return malha(L);
}
const celeiro = () => malha([...[0, 1.57, 3.14, 4.71].map((a, i) => rocha([Math.sin(a) * .34, .02, Math.cos(a) * .34], [.15, .16, .14], '#8f8274', i + 4)), peca(new T.CylinderGeometry(.5, .56, 1.02, 20, 3), '#c69a6c', { p: [0, .68, 0], ...O2('terra'), var: 0 }), peca(new T.CylinderGeometry(.52, .53, .12, 9, 1, true, -.24, .48), '#3a2318', { p: [0, .86, 0], s: [1, 2.4, 1], liso: true }), cone(.72, .62, 1.12, '#c39a4e', 'palha', 22), haste([-.3, .52, .5], [.3, .52, .5], .025, .025, GALHO, 6), ...cesto([.78, 0, .3], .19, 'graos')]);

export function criarVale(cena, mundo) {
  const U = mundo.U, aqui = new T.Group(), vila = new T.Group(), depois = new T.Group(); cena.add(aqui, vila, depois); vila.visible = depois.visible = false; const L = LUGARES;
  const todos = [], solidos = { aqui: [], vila: [] }, solido = (onde, x, z, r) => { const o = { x, z, r, raio: r }; solidos[onde].push(o); mundo.obstaculos.push(o); return o; };
  function mudar(m, x, z, olhar) { m.position.set(...P(x, z)); m.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); m.userData.olharBase = m.rotation.y; Object.assign(m.userData.ob, { x, z, r: .42 }); }
  const add = (nome, x, z, olhar, cfg = ELENCO[nome] || JOVEM) => { const m = pessoa(cfg); cena.add(m); Object.assign(m.userData, { nome, ob: {} }); mundo.obstaculos.push(m.userData.ob); todos.push(m); mudar(m, x, z, olhar); return m; };
  const anciao = add('Ancião', -.75, -2.35, [0, 0]); add('Mulher do grupo', 1.75, -1.75, [0, 0]); add('Menina', -2.35, -.5, [0, 0]); add('Menino', -2.3, .75, [0, 0]); add('Caçador', 5.8, -3.6, [9, -9]); add('Mãe', 6.6, 1.7, [0, 0]); add('Jovem', -5, -3.4, [0, 0]);
  const quem = n => todos.find(g => g.userData.nome === n), fogo = new T.Group(); cena.add(fogo); const fogueira = criarFogueira(fogo, mundo, true), obFogo = mundo.obstaculos.at(-1); let fx = 0, fz = 0, fy = 0;

  // ---------- o acampamento de um ano
  const O = []; O.push(rocha(P(-.8, -2.48, .16), [.44, .3, .36], '#a08a78', 12), couroNoChao(P(-.79, -2.44, .47), .24, '#8a5630', 3)); [[1.75, -1.8, '#b98452'], [-2.4, -.5, '#9c6a3e'], [-2.35, .75, '#b07a48']].forEach(([x, z, c], i) => O.push(couroNoChao(P(x, z, .05), .68, c, i * 2 + 1)));
  for (let i = 0; i < 7; i++) { const n = i < 4 ? 0 : 1, k = i - n * 4; O.push(haste(P(2.7 + k * .2 + n * .1, 1.2, .02 + n * .15), P(2.8 + k * .2 + n * .1, 2.2, .02 + n * .15), .085, .075, LENHA[i % 3], 9)); } solido('aqui', 2.9, 1.7, .55);
  // pedra de moer, com a mão de pedra e o cesto de grãos
  O.push(rocha(P(2.9, -2.5, .06), [.42, .15, .28], '#a5988a', 8), bola(P(2.9, -2.5, .2), .1, '#7f7266', [2, .55, .8], 1, { tex: 'rocha' }), ...cesto(P(3.6, -2.7), .24, 'graos'), ...cesto(P(3.7, -1.9), .19, ['#8a6a3e', '#7a5a34', '#96733f'])); solido('aqui', 3.2, -2.5, .45);
  const ab = abrigoPronto(); [[10.6, 3, -1.75, 1], [6.6, 7.2, -2.4, .92], [-3.6, 7.4, 2.75, .95]].forEach(([x, z, g, k]) => { const a = ab.clone(); a.position.set(...P(x, z, -.03)); a.rotation.y = g; a.scale.setScalar(k); aqui.add(a); mundo.capinar(x, z, 2.1 * k); solido('aqui', x, z, 1.75 * k); });
  aqui.add(malha(O));
  // trigo que nasceu sozinho e a terra limpa para semear
  const bravo = trigal(U, Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, d = .35 * Math.sqrt(i); return [L.trigo.x + Math.cos(a) * d, L.trigo.z + Math.sin(a) * d, .9]; })); bravo.crescer(1); cena.add(bravo.m); mundo.capinar(L.trigo.x, L.trigo.z, 2.2);
  const R = L.roca, terraR = canteiro(R.x, R.z, 2.6); cena.add(terraR); mundo.capinar(R.x, R.z, 3); const roca = trigal(U, Array.from({ length: 49 }, (_, i) => [R.x - 1.8 + (i % 7) * .6 + entre(-.12, .12), R.z - 1.8 + Math.floor(i / 7) * .6 + entre(-.1, .1)])); roca.crescer(0); cena.add(roca.m);
  const covas = COVAS.map(({ x, z }, i) => { const buraco = malha([bola(P(x, z, .055), .2, '#2a170d', [1, .3, 1], 1, { tex: 'solo' }), ...[0, 1, 2, 3, 4, 5, 6].map(k => bola(P(x + Math.cos(k * .9) * .24, z + Math.sin(k * .9) * .24, .085), .07, '#8d6240', [1.2, .7, 1], 0, { tex: 'solo' }))]), monte = malha([bola(P(x, z, .075), .24, '#8d6240', [1, .42, 1], 1, { tex: 'solo' })]); monte.visible = false; cena.add(buraco, monte); return { x, z, i, feita: false, semear() { this.feita = true; buraco.visible = false; monte.visible = true; }, limpar() { buraco.visible = monte.visible = false; } }; });

  // ---------- cercado, cabras e cão
  const C = L.cercado, ABRE = Math.atan2(.55, .84), roda = cerca(2.3, ABRE), cm = roda.monta(C.x, C.z), port = roda.porteira(C.x, C.z); cm.position.set(...P(C.x, C.z)); port.position.copy(cm.position); port.visible = false; aqui.add(cm, port); mundo.capinar(C.x, C.z, 2.7); roda.pts.forEach(([a, b]) => solido('aqui', C.x + a, C.z + b, .2)); const portao = { x: C.x + Math.sin(ABRE) * 3, z: C.z + Math.cos(ABRE) * 3 }, obPorta = solido('aqui', C.x + Math.sin(ABRE) * 2.2, C.z + Math.cos(ABRE) * 2.2, 0);
  const cabras = [['#b89a74', '#6a4c34', 1, -1.6, 9.6, true], ['#a07c5a', '#4a3222', .95, -7.6, 15.4, false], ['#c4ad8c', '#7a5a40', .88, .8, 14.4, false]].map(([a, b, k, x, z, mansa], i) => { const g = criarCabra(a, b, k); g.position.set(...P(x, z)); g.rotation.y = i * 2; cena.add(g); return { g, i, mansa, dentro: false, passou: false, casa: { x, z }, tx: x, tz: z, troca: 2 + i }; });
  const cao = criarCao(); cao.position.set(...P(1.4, 2.6)); cao.rotation.y = 2; cena.add(cao); let reboca = 0;
  let zona = C, raioZ = 1.3, aoEntrar = null, pastando = false;
  function moverCabras(dt, t, jog) {
    for (const q of cabras) {
      const g = q.g, u = g.userData, p = g.position; let dx = 0, dz = 0, v = 0; const d = Math.hypot(jog.x - p.x, jog.z - p.z), dc = Math.hypot(C.x - p.x, C.z - p.z);
      if (q.dentro) { if ((q.troca -= dt) < 0) { q.troca = 3 + Math.random() * 5; const a = Math.random() * TAU, r = Math.random() * raioZ; q.tx = zona.x + Math.sin(a) * r; q.tz = zona.z + Math.cos(a) * r; } dx = q.tx - p.x; dz = q.tz - p.z; v = Math.hypot(dx, dz) > .25 ? .55 : 0; if (!v) dx = dz = 0; }
      else if (pastando && (q.indo || dc < 4.3 && d < 6)) { q.indo = true; const a = q.passou ? C : portao; dx = a.x - p.x; dz = a.z - p.z; v = 2.1; if (!q.passou && Math.hypot(dx, dz) < .5) q.passou = true; if (q.passou && dc < 1.1) { q.dentro = true; q.troca = 1; aoEntrar?.(q); } }
      else if (pastando && q.mansa && d < 8) { dx = jog.x - p.x; dz = jog.z - p.z; v = d > 1.9 ? Math.min(3, .8 + d * .4) : 0; if (!v) { g.rotation.y += Math.atan2(Math.sin(Math.atan2(dx, dz) - g.rotation.y), Math.cos(Math.atan2(dx, dz) - g.rotation.y)) * Math.min(1, dt * 4); dx = dz = 0; } }
      else if (pastando && !q.mansa && d < 4.4) { const ux = (p.x - jog.x) / d, uz = (p.z - jog.z) / d, cx = (portao.x - p.x) / Math.max(.1, Math.hypot(portao.x - p.x, portao.z - p.z)), cz = (portao.z - p.z) / Math.max(.1, Math.hypot(portao.x - p.x, portao.z - p.z)), k = Math.hypot(p.x - C.x, p.z - C.z) > 15 ? .95 : .55; dx = ux + cx * k; dz = uz + cz * k; v = 3.5 - d * .45; q.tx = p.x; q.tz = p.z; q.troca = 3; }
      else { if ((q.troca -= dt) < 0) { q.troca = 4 + Math.random() * 5; const a = Math.random() * TAU; q.tx = p.x + Math.sin(a) * 1.2; q.tz = p.z + Math.cos(a) * 1.2; if (Math.hypot(q.tx - q.casa.x, q.tz - q.casa.z) > 4 && !pastando) { q.tx = q.casa.x; q.tz = q.casa.z; } } dx = q.tx - p.x; dz = q.tz - p.z; v = Math.hypot(dx, dz) > .3 ? .5 : 0; if (!v) dx = dz = 0; }
      andar(g, dx, dz, v, dt, q.dentro || q.indo ? null : mundo.obstaculos); const par = u.v < .12, b = par && Math.sin(t * .3 + q.i * 2) > -.35 ? 1 : 0; u.baixa += (b - u.baixa) * Math.min(1, dt * 2.4); u.cab.rotation.x = u.baixa * (1.72 + .04 * Math.sin(t * 5 + q.i)); u.cab.rotation.y = u.baixa ? 0 : .25 * Math.sin(t * .5 + q.i); u.rabo.rotation.z = Math.sin(t * 9 + q.i) * (Math.sin(t * .8 + q.i) > .4 ? .4 : 0);
    }
  }
  // o cão acompanha a dupla e fica por perto quando ela para
  function moverCao(dt, t, jog) {
    // numa cena feita com as mãos (camp.longe), o cão corre para trás da dupla e não tapa a vista
    const p = cao.position, u = cao.userData, s = Math.sin(jog.yaw ?? 0), c = Math.cos(jog.yaw ?? 0), G = camp.longe, ax = G ? jog.x + s * 5 : jog.x + c * 1.25 - s * 1.1, az = G ? jog.z + c * 5 : jog.z - s * 1.25 - c * 1.1, dx = ax - p.x, dz = az - p.z, d = Math.hypot(dx, dz), dj = Math.hypot(jog.x - p.x, jog.z - p.z); cao.visible = !(G && dj > 2.6); if (dj > 24) { p.set(...P(jog.x + s * 3, jog.z + c * 3)); return; }
    u.segue = d > (u.segue ? .5 : 1.7); andar(cao, u.segue ? dx : 0, u.segue ? dz : 0, Math.min(5.6, .8 + d * 1.3), dt, mundo.obstaculos); reboca = Math.max(0, reboca - dt); const alegre = reboca > 0; u.rabo.rotation.y = Math.sin(t * (alegre ? 17 : 7)) * (alegre ? .75 : .35); u.cab.rotation.x = u.v > .3 ? .06 : -.12 + .05 * Math.sin(t * 1.3); u.cab.rotation.y = u.v < .3 ? Math.max(-.9, Math.min(.9, Math.atan2(Math.sin(Math.atan2(jog.x - p.x, jog.z - p.z) - cao.rotation.y), Math.cos(Math.atan2(jog.x - p.x, jog.z - p.z) - cao.rotation.y)))) : 0;
  }

  // ---------- a várzea e a encosta: o que as pistas mostram
  const V = [], FOLHAS = []; const seco = (x, z, k, marca) => { const y = altura(x, z); for (let i = 0; i < 9; i++) { const a = i * 2.4, m = [x + Math.cos(a) * .3 * k, y + .6 * k, z + Math.sin(a) * .3 * k], t = [x + Math.cos(a) * .8 * k, y + 1.15 * k + (i % 3) * .15, z + Math.sin(a) * .8 * k]; V.push(haste([x, y - .1, z], m, .035, .025, '#7f8a52', 5), haste(m, t, .022, .007, '#8d9a5c', 4)); FOLHAS.push([t[0], t[1] - .06, t[2], .3 * k, .2 * k]); } if (marca) for (let i = 0; i < 15; i++) { const a = i * 1.7, r = .2 + (i % 4) * .12, h = y + 1.28 * k + (i % 3) * .08; V.push(haste([x + Math.cos(a) * r, h, z + Math.sin(a) * r], [x + Math.cos(a) * r + .5 * Math.cos(a + 1.4), h + entre(-.1, .12), z + Math.sin(a) * r + .5 * Math.sin(a + 1.4)], .022, .01, ['#c9b48c', '#a98f68', '#d9c7a0'][i % 3], 4)); } solido('aqui', x, z, .45 * k); };
  seco(-21.4, -15.2, 1.15, true); seco(-26.6, -20.8, 1.05, true); seco(-35.4, -17, 1, true);
  // pedras das duas áreas, nos mesmos quadrados da planta
  for (const terra of ['varzea', 'encosta']) AREAS[terra].mapa.forEach((l, j) => [...l].forEach((t, c) => { if (t !== 'p') return; const { x, z } = noMundo(terra, c, j); [[0, 0, .95, .7], [1, .5, .55, .45], [-.8, .7, .5, .4], [.3, -.9, .45, .35]].forEach(([a, b, r, h], i) => V.push(rocha(P(x + a, z + b, h * .4), [r, h, r * .85], ['#a89a8a', '#8d7f71', '#bcae9d'][i % 3], i * 3 + c + j))); mundo.obstaculos.push({ x, z, r: 1.3 }); mundo.capinar(x, z, 1.4); }));
  // na encosta, pedras miúdas por toda a parte e os sulcos da chuva
  for (let i = 0; i < 70; i++) { const x = entre(18, 46), z = entre(-13, 21), b = tipoDe('encosta', Math.floor((22 - z) / 4), Math.floor((x - 18) / 4)); if (/[fna]/.test(b || 'f')) continue; V.push(peca(pedraGeo(i % 9 + 1, 0), ['#b5a794', '#9b8d7e', '#cabba6'][i % 3], { p: P(x, z, .02), s: [entre(.08, .24), entre(.06, .14), entre(.08, .2)], r: [0, i, 0], ...O2('rocha') })); }
  const sulcos = [faixa([[43, 11], [37, 12.6], [31, 11.4], [25, 12.7], [19, 11.8], [14, 13]], 1.5, '#5b3a26', .8), faixa([[37, 12.6], [32, 14.6], [27.6, 13.6], [24.6, 12.8]], .7, '#5b3a26', .7)]; cena.add(...sulcos); mundo.capinar(34, 12.4, 1.3); for (let x = 16; x < 43; x += 1.6) mundo.capinar(x, 12.1, 1.1);
  // nascente: espelho d'água, pedras em volta e o fio que desce
  const N = L.nascente, yN = altura(N.x + 3, N.z) - .1, olho = espelhoDagua(mundo, 2.02, yN, .9), ondas = [0, 1, 2].map(i => { const o = new T.Mesh(new T.RingGeometry(.972, 1, 44).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#f2fbf6', transparent: true, depthWrite: false })); o.position.set(N.x - .3, yN + .012, N.z + .2); o.renderOrder = 3; cena.add(o); return o; }); olho.position.set(N.x, yN, N.z); olho.renderOrder = 2; cena.add(olho); mundo.obstaculos.push({ x: N.x, z: N.z, r: 1.55 }); mundo.capinar(N.x, N.z, 2.4);
  for (let i = 0; i < 17; i++) { const a = i / 17 * TAU + entre(-.1, .1), r = 1.72 + .16 * Math.sin(i * 3); if (Math.abs(a - 4.71) < .3) continue; V.push(rocha(P(N.x + Math.cos(a) * r, N.z + Math.sin(a) * r, .06), [entre(.2, .38), entre(.14, .26), entre(.2, .3)], ['#8d8478', '#a39a8c', '#777064'][i % 3], i + 2)); }
  cena.add(faixa([[N.x - 1.6, N.z], [24.4, -4.6], [20.4, -3.4], [16.6, -4.4]], .55, '#4a3322', .85)); const verdes = trigal(U, Array.from({ length: 40 }, (_, i) => { const a = i * 2.4, r = 1.95 + (i % 4) * .16; return i < 28 ? [N.x + Math.cos(a) * r, N.z + Math.sin(a) * r, .75] : [26 - (i - 28) * .8, -4.2 + .4 * Math.sin(i * 2), .55]; })); verdes.crescer(.7); verdes.cor(new T.Color('#7da34a')); cena.add(verdes.m);
  cena.add(malha(V)); { const f = new T.Mesh(mundo.copa(FOLHAS, 9, .13), mundo.matFolha); f.castShadow = true; cena.add(f); }
  // flores do campo, que nascem depois das chuvas
  const FL = []; for (let i = 0; i < 900 && FL.length < 260; i++) { const a = entre(0, 6.28), r = entre(7, 46), x = Math.cos(a) * r, z = Math.sin(a) * r; if (altura(x, z) < -.3 || Math.sin(x * .33) + Math.sin(z * .29 + 1) < .35 || Math.hypot(x - L.roca.x, z - L.roca.z) < 4 || Math.hypot(x - L.cercado.x, z - L.cercado.z) < 3.4 || z < -23) continue; FL.push([x, z]); }
  { const flor = (x, y, z, r, i) => { const n = 12, v = [0, 0, 0], ix = []; for (let j = 0; j < n; j++) { const a = j / n * TAU, q = j % 2 ? r : r * .5; v.push(Math.cos(a) * q, j % 2 ? r * .3 : r * .12, Math.sin(a) * q); ix.push(0, 1 + (j + 1) % n, 1 + j); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)); g.setIndex(ix); return [peca(g, '#ffffff', { p: [x, y, z], r: [.35 * Math.sin(i * 2), i, .35 * Math.cos(i * 3)], var: .1 }), bola([x, y + .003, z], r * .24, '#6b4a1c', [1, .7, 1], 0)]; }, G = [[0, 0, .24], [.13, .08, .19], [-.11, .12, .21], [.03, -.14, .17], [-.09, -.07, .14], [.08, .17, .15]], g = juntar(G.flatMap(([a, b, h], i) => [haste([a, 0, b], [a * 1.15, h, b * 1.15], .0032, .0022, '#6d8a3c', 3), ...flor(a * 1.15, h, b * 1.15, .021 + .004 * (i % 3), i)])), im = new T.InstancedMesh(g, matPadrao, FL.length), o = new T.Object3D(), k = new T.Color(); FL.forEach(([x, z], i) => { o.position.set(x, altura(x, z), z); o.rotation.y = i; o.scale.setScalar(entre(.8, 1.3)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, k.set(['#c8402c', '#e6b83a', '#f3ead9', '#a9569a'][Math.sin(x * .2) + Math.sin(z * .23) > 0 ? i % 2 : 2 + (i % 5 === 0)])); }); im.computeBoundingSphere(); cena.add(im); }
  // neblina da várzea e poeira que o vento leva na encosta
  const tN = mancha('240,240,236', .05), nevoa = Array.from({ length: 8 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: tN, color: '#eef0ea', transparent: true, opacity: .2, depthWrite: false })); s.position.set(-20 - i * 3.6, .8, -21 - 3 * Math.sin(i * 1.7)); s.scale.set(10, 2.3, 1); s.userData.i = i; s.renderOrder = 4; cena.add(s); return s; });
  const vp = new Float32Array(22 * 6), gv = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(vp, 3)), vento = new T.LineSegments(gv, new T.LineBasicMaterial({ color: '#fff3d6', transparent: true, opacity: .4, depthWrite: false })); vento.frustumCulled = false; cena.add(vento);

  const tendas = mundo.sombras([{ x: 10.6, z: 3, r: 2.5 }, { x: 6.6, z: 7.2, r: 2.3 }, { x: -3.6, z: 7.4, r: 2.4 }]);
  // a mancha onde a pessoa toca o chão anda com ela e some com ela; a do fogo e as do acampamento também
  const pes = mundo.sombras(Array(25).fill({ x: 0, z: 0, r: 0 })), pP = pes.geometry.attributes.position, pU = pes.geometry.attributes.uv, pisou = Array.from({ length: 25 }, () => ({ x: 0, z: 0, r: 0 })); pes.frustumCulled = false;
  const pisar = () => { tendas.visible = aqui.visible; pisou.forEach((o, i) => { const g = i ? todos[i - 1] : fogo, x = i ? g?.position.x : fx, z = i ? g?.position.z : fz, r = !g?.visible ? 0 : !i ? 1.25 : Math.abs(g.position.y - altura(x, z)) < .5 ? .7 : 0; if (o.r === r && (!r || Math.hypot(o.x - x, o.z - z) < .015)) return; if (r) Object.assign(o, { x, z }); o.r = r; for (let j = i * 96; j < i * 96 + 96; j++) { const X = o.x + (pU.getX(j) - .5) * 2 * r, Z = o.z + (pU.getY(j) - .5) * 2 * r; pP.setXYZ(j, X, altura(X, Z) + .022, Z); } pP.needsUpdate = true; }); };
  const farol = criarFarol(cena);

  // ---------- a comunidade, no lugar escolhido e como a dupla desenhou
  const partes = []; let campos = [], tocos = null, beira = null, casasM = [];
  let achado = null;
  const camp = {
    todos, gente: todos, anciao, fogueira, grupoFogo: fogo, farol, covas, roca, bravo, cabras, cao, partes, quem, mudar, nascente: { x: N.x, z: N.z, y: yN, olho, ondas }, brilho: 1, vento: 1, humor: null, fala: false, naVila: false, terra: null, sulcos,
    apontar(o, k = 1) { farol.userData.apontar(o, k); },
    carinho() { reboca = 4; },
    campos: () => campos,
    pastorear(v, avisar) { pastando = v; aoEntrar = avisar || null; },
    recolher() { pastando = false; cabras.forEach(q => { if (!q.dentro) { q.dentro = true; const a = q.i * 2; q.g.position.set(...P(C.x + Math.sin(a) * .9, C.z + Math.cos(a) * .9)); } }); camp.fechar(); },
    fechar() { port.visible = true; obPorta.r = .9; },
    // mostra ou esconde o acampamento de um ano, com tudo o que nele fecha a passagem
    acampamento(v) { aqui.visible = v; port.visible = false; solidos.aqui.forEach(o => o.r = v ? o.raio : 0); },
    fogoEm(x, z) { fx = x; fz = z; fy = altura(x, z) - altura(0, 0); fogo.position.set(x, fy, z); Object.assign(obFogo, { x, z }); },
    // cria as peças da planta no cenário; cada uma aparece com partes[i].erguer(k), de 0 a 1
    erguer(terra, pecas, material, pintar) {
      partes.length = 0; vila.clear(); depois.clear(); depois.visible = false; solidos.vila.forEach(o => o.r = 0); campos = []; casasM = []; camp.terra = terra; const casaM = criarCasa(material), pr = pecas.find(p => p.t === 'praca'), Pm = noMundo(terra, pr.c, pr.l), onde = (p, i) => ({ ...noMundo(terra, p.c, p.l), i });
      pecas.forEach((p, i) => {
        const { x, z } = onde(p, i), G = new T.Group(), y = altura(x, z); G.position.set(x, y, z); let erguer = k => { G.visible = k > .01; const e = k >= 1 ? 1 : 1 - Math.cos(k * 8) * (1 - k) ** 2; G.scale.set(1, Math.max(.01, e), 1); }; const maior = k => G.scale.set(k, k, k); mundo.capinar(x, z, p.t === 'roca' ? 2.6 : 2.2);
        if (p.t === 'casa') { const m = casaM.clone(); m.rotation.y = Math.atan2(Pm.x - x, Pm.z - z); m.scale.setScalar(.95 + (i % 3) * .06); m.position.y = -.04; G.add(m); solido('vila', x, z, 1.42); casasM.push({ x, z, giro: m.rotation.y }); }
        if (p.t === 'roca') { const s = canteiro(x, z, 1.95); s.position.set(0, -y, 0); G.add(s); const t = trigal(U, Array.from({ length: 42 }, (_, i) => [x - 1.5 + (i * 5 % 42 % 7) * .5 + entre(-.1, .1), z - 1.45 + Math.floor(i * 5 % 42 / 7) * .58 + entre(-.08, .08)])); t.m.position.set(-x, -y, -z); G.add(t.m); campos.push({ x, z, s, t }); if (terra === 'encosta') { const D = []; for (const a of [-1.75, .15]) for (let j = 0; j < 9; j++) { const b = -1.7 + j * .42; D.push(rocha([a, altura(x + a, z + b) - y + .1, b], [.2, .2, .24], ['#a89a8a', '#8d7f71', '#bcae9d'][j % 3], j + 1)); } G.add(malha(D)); } erguer = k => { G.visible = k > .01; t.crescer(k); }; }
        if (p.t === 'praca') { const D = []; for (let j = 0; j < 5; j++) { const a = 1 + j * 1.05, X = Math.sin(a) * 1.75, Z = Math.cos(a) * 1.75; D.push(rocha([X, altura(x + X, z + Z) - y + .13, Z], [.3, .2, .25], ['#a89a8a', '#8d7f71'][j % 2], j + 9, { r: [0, a, 0] })); } G.add(malha(D)); const c = celeiro(); c.position.set(1.62, altura(x + 1.62, z + 1.35) - y, 1.35); c.rotation.y = -2.3; G.add(c); solido('vila', x + 1.62, z + 1.35, .6); const e = criarObjeto('cultura', pintar); e.position.set(-1.7, altura(x - 1.7, z - 1.3) - y - .03, -1.3); e.rotation.y = .9; e.scale.setScalar(.8); G.add(e); solido('vila', x - 1.7, z - 1.3, .7); camp.praca = { x, z }; }
        if (p.t === 'agua') { const D = [], [ax, az] = terra === 'varzea' ? [0, -1] : [Math.sign(N.x - x), Math.sign(N.z - z)], n = Math.hypot(ax, az) || 1; for (let j = 0; j < 6; j++) { const a = ax / n * (j * .62 - .9), b = az / n * (j * .62 - .9), s = (j % 2 ? .2 : -.2); D.push(rocha([a - az / n * s, altura(x + a, z + b) - y + .02, b + ax / n * s], [.32, .09, .26], ['#9b8f82', '#8d7f71'][j % 2], j + 4)); } const J = (a, b, r) => D.push(peca(new T.SphereGeometry(r, 14, 10), '#c98a3a', { p: [a, altura(x + a, z + b) - y + r * .9, b], s: [1, 1.05, 1], liso: true }), haste([a, altura(x + a, z + b) - y + r * 1.75, b], [a + .03, altura(x + a, z + b) - y + r * 2.5, b], r * .4, r * .28, '#b87a30', 10)); J(1.1, .7, .2); J(1.5, .35, .16); J(1.45, 1, .15); D.push(...cesto([-1.2, altura(x - 1.2, z + .7) - y, .7], .22, [])); G.add(malha(D)); camp.fonte = { x, z, ax: ax / n, az: az / n }; }
        if (p.t === 'curral') { const c = cerca(1.72, Math.atan2(Pm.x - x, Pm.z - z), .5), m = c.monta(x, z), q = c.porteira(x, z); G.add(m, q); c.pts.forEach(([a, b]) => solido('vila', x + a, z + b, .22)); solido('vila', x, z, 1.5); camp.curral = { x, z }; }
        vila.add(G); erguer(0); partes.push({ ...p, x, z, erguer, crescer: maior, cair(k) { G.visible = k < .97; G.scale.y = Math.max(.01, 1 - k); } });
      });
      vila.visible = true; return partes;
    },
    // o grupo deixa o acampamento e passa a viver na comunidade
    mudarParaVila() {
      camp.naVila = true; aqui.visible = false; [...solidos.aqui].forEach(o => o.r = 0); partes.forEach(p => p.erguer(1)); const { x, z } = camp.praca, a = camp.fonte, c = camp.curral, R0 = campos[0], H = casasM; camp.fogoEm(x, z);
      const postos = [[x + .15, z - 1.85], [x + 1.95, z - .35], [x + 1.1, z + 1.5], [x - 1.7, z - 1.3], [x + 1.62, z + 1.35]];
      // procura em volta de "o" um ponto com espaço livre, de preferência voltado para a praça
      const perto = (o, d) => { const u = Math.atan2(x - o.x, z - o.z); let m = null, nota = -9; for (let i = 0; i < 16; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .39, p = [o.x + Math.sin(u + g) * d, o.z + Math.cos(u + g) * d], f = Math.min(1.7, ...postos.map(q => Math.hypot(p[0] - q[0], p[1] - q[1])), ...mundo.obstaculos.filter(q => q.r > 0 && q !== o.ob).map(q => Math.hypot(p[0] - q.x, p[1] - q.z) - q.r + .8)) - Math.abs(Math.abs(g) - .9) * .12; if (f > nota) { nota = f; m = p; } } postos.push(m); return m; };
      mudar(anciao, x + .15, z - 1.85, [x, z]); mudar(quem('Mulher do grupo'), x + 1.95, z - .35, [x, z]); mudar(quem('Mãe'), ...perto(H[0], 2.35), [x, z]); mudar(quem('Caçador'), ...perto(H[1], 2.4), [x, z]); mudar(quem('Menino'), ...perto(c, 2.5), [c.x, c.z]); mudar(quem('Menina'), ...perto(a, 1.7), [x, z]); mudar(quem('Jovem'), ...perto(R0, 2.5), [R0.x, R0.z]);
      const b = rocha(P(x + .1, z - 1.98, .16), [.44, .3, .36], '#a08a78', 12), banco = malha([b, couroNoChao(P(x + .11, z - 1.94, .47), .24, '#8a5630', 3)]); vila.add(banco); zona = c; raioZ = .95; cabras.forEach(q => { q.dentro = true; const k = q.i * 2.1; q.g.position.set(...P(c.x + Math.sin(k) * .8, c.z + Math.cos(k) * .8)); q.tx = q.g.position.x; q.tz = q.g.position.z; q.troca = q.i; }); nevoa.forEach(s => s.visible = false);
    },
    // as três coisas que o ancião escondeu, para pôr a planta à prova: aparece uma de cada vez
    esconder(i, x, z) {
      achado?.removeFromParent(); achado = null; if (i === null) return; const y = altura(x, z), D = [couroNoChao(P(x, z, .035), .46, '#8a5630', i + 2)];
      if (i === 0) { D.push(haste([x - .27, y + .09, z - .1], [x + .27, y + .1, z + .12], .042, .034, '#efe2c6', 10)); for (let k = 0; k < 5; k++) D.push(bola([x - .15 + k * .085, y + .133 + k * .0015, z - .055 + k * .035], .013, '#3a241a', [1, .5, 1], 0)); D.push(haste([x - .19, y + .09, z - .07], [x - .165, y + .091, z - .06], .049, .049, '#c4581f', 10, { tex: 'fios' })); }
      if (i === 1) D.push(rocha([x, y + .1, z], [.36, .13, .24], '#a5988a', 8), bola([x + .03, y + .25, z], .085, '#7f7266', [1.9, .55, .8], 1, { tex: 'rocha' }));
      if (i === 2) D.push(...cesto([x, y + .02, z], .2, 'graos'));
      achado = malha(D); cena.add(achado); mundo.capinar(x, z, 1.1);
    },
    // dez anos depois: tocos, roça cansada, beira pisada e caminhos
    // com "devagar", nada muda ainda: devolve cinco passos, para a dupla ver o tempo passar
    passarOsAnos(devagar = false) {
      depois.clear(); depois.visible = true; const terra = camp.terra, idx = AREAS[terra].arvores.slice(terra === 'varzea' ? 2 : 0, terra === 'varzea' ? 5 : 3), cort = idx.map(i => mundo.cortar(i, !devagar)), D = [], tocosM = [], cx = cort.reduce((s, c) => s + c.x, 0) / 3, cz = cort.reduce((s, c) => s + c.z, 0) / 3;
      cort.forEach(({ x, z, s }, i) => { const y = altura(x, z), D = []; D.push(peca(new T.CylinderGeometry(.3 * s, .42 * s, .5, 14, 2), '#86664a', { p: [x, y + .2, z], ...O2('casca') }), peca(new T.CircleGeometry(.295 * s, 16).rotateX(-Math.PI / 2 + .08), '#e0b981', { p: [x, y + .455, z], liso: true }), peca(new T.CircleGeometry(.14 * s, 14).rotateX(-Math.PI / 2 + .08), '#c4965c', { p: [x, y + .462, z], liso: true })); for (let k = 0; k < 7; k++) { const a = k * 1.9 + i, d = .6 + (k % 3) * .3; D.push(peca(new T.TetrahedronGeometry(.08, 0), ['#e0b981', '#c9a06a'][k % 2], { p: P(x + Math.cos(a) * d, z + Math.sin(a) * d, .03), s: [1.6, .3, .8], r: [0, a, 0] })); } mundo.capinar(x, z, 1.7); solido('vila', x, z, .4); const mt = malha(D); tocosM.push(mt); depois.add(mt); });
      for (let i = 0; i < 6; i++) { const n = i < 3 ? 0 : i < 5 ? 1 : 2, k = i - [0, 3, 5][n]; D.push(haste(P(cx + 1.5 + k * .3 + n * .15, cz - .9, .14 + n * .25), P(cx + 1.6 + k * .3 + n * .15, cz + .9, .14 + n * .25), .15, .14, ['#8b7663', '#9b8470', '#7d6a58'][i % 3], 9)); } solido('vila', cx + 1.9, cz, .8); const lenha = malha(D), trilhas = []; depois.add(lenha);
      const Pq = camp.praca, a = camp.fonte, F = campos[0], trilha = (m, x, z) => { trilhas.push(m); depois.add(m); for (const k of [.3, .5, .7, .9]) camp.caminhos.push({ x: Pq.x + (x - Pq.x) * k, z: Pq.z + (z - Pq.z) * k }); }; camp.caminhos = []; partes.filter(p => p.t !== 'praca').forEach(p => { const d = Math.hypot(p.x - Pq.x, p.z - Pq.z), ux = (p.x - Pq.x) / d, uz = (p.z - Pq.z) / d, q = d - 1.7; if (q < 2) return; trilha(faixa([[Pq.x + ux * 1.6, Pq.z + uz * 1.6], [Pq.x + ux * d * .5 - uz * .5, Pq.z + uz * d * .5 + ux * .5], [Pq.x + ux * q, Pq.z + uz * q]], .95, '#c79a68', .85), p.x, p.z); }); trilha(faixa([[Pq.x + 1, Pq.z], [(Pq.x + cx) / 2, (Pq.z + cz) / 2 + .8], [cx + .6, cz]], .85, '#c79a68', .8), cx, cz);
      const cansar = camp.cansar = k => { F.t.crescer(1 - .48 * k); F.t.cor(OURO.clone().lerp(CANSADO, k)); F.t.m.count = Math.round(F.t.total + (22 - F.t.total) * k); F.s.material.color.setRGB(1 + .75 * k, 1 + .7 * k, 1 + .6 * k); }; if (!devagar) cansar(1);
      // beira pisada e a mancha de barro na água
      const mx = a.x + a.ax * 1.7, mz = a.z + a.az * 1.7, lama = tapete(mx, mz, 2.1, new T.MeshLambertMaterial({ map: mancha('255,255,255', .5), color: '#7a5233', transparent: true, opacity: .92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), .045); depois.add(lama); const tx = terra === 'varzea' ? a.x - 1.5 : N.x, tz = terra === 'varzea' ? a.z - 6 : N.z, turva = new T.Mesh(new T.CircleGeometry(1, 30).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mancha('255,255,255', .35), color: '#a87a4c', transparent: true, opacity: .8, depthWrite: false })); turva.scale.set(terra === 'varzea' ? 6.5 : 1.55, 1, terra === 'varzea' ? 3.4 : 1.55); turva.position.set(tx, terra === 'varzea' ? NIVEL_AGUA + .16 : yN + .05, tz); turva.renderOrder = 3; depois.add(turva); camp.pisar = k => { lama.visible = turva.visible = k > 0; lama.material.opacity = .92 * k; turva.material.opacity = .8 * k; };
      // o que nasce depois de cada cuidado
      const broto = (x, z, k, y = 0) => { const L = [haste(P(x, z, y - .05), P(x + .05, z + .03, y + .75 * k), .022, .01, '#7a6a48', 5)]; for (let i = 0; i < 9; i++) { const b = i * 2.4, h = .25 + i * .06; L.push(bola(P(x + Math.cos(b) * .17 * k, z + Math.sin(b) * .17 * k, y + h * k), .09 * k, ['#7da34a', '#8fb558', '#6a9040'][i % 3], [1.4, .45, 1], 0, { tex: 'folhas' })); } return L; };
      const mudas = [[1.4, 1.1], [-1.2, .6], [.2, -1.6], [-.4, 1.9], [2.6, 2.2]].map(([p, q], i) => malha(broto(cx + p, cz + q, 1 + (i % 3) * .2))), rebrota = cort.map(({ x, z }) => malha([0, 1, 2].flatMap(k => broto(x + Math.cos(k * 2.1) * .2, z + Math.sin(k * 2.1) * .2, .95, .4)))), folhas = trigal(U, Array.from({ length: 60 }, (_, i) => [F.x - 1.6 + (i % 10) * .36, F.z - 1.4 + Math.floor(i / 10) * .56, .5])), juncos = trigal(U, Array.from({ length: 54 }, (_, i) => { const l = i % 2 ? 1 : -1, d = 1.1 + (i % 7) * .32, f = -.6 + Math.floor(i / 7) * .28; return [a.x + a.ax * (1.3 + f) - a.az * l * d, a.z + a.az * (1.3 + f) + a.ax * l * d, 1.15]; }).filter(([x, z]) => altura(x, z) > (terra === 'varzea' ? NIVEL_AGUA - .3 : yN - .25)));
      folhas.crescer(.8); folhas.cor(new T.Color('#6fa53f')); juncos.crescer(1); juncos.cor(new T.Color('#86b552')); // dois lugares separados: potes onde se bebe, um couro molhado onde se lava
      const vaza = d => [a.x + a.ax * .5 - a.az * d, a.z + a.az * .5 + a.ax * d], [bx, bz] = vaza(2), [lx, lz] = vaza(-2.3), separados = malha([...[[0, 0, .2], [.42, .2, .15], [.1, .5, .13]].flatMap(([p, q, r]) => [peca(new T.SphereGeometry(r, 14, 10), '#c98a3a', { p: P(bx + p, bz + q, r * .9), s: [1, 1.05, 1], liso: true }), haste(P(bx + p, bz + q, r * 1.75), P(bx + p + .02, bz + q, r * 2.5), r * .4, r * .28, '#b87a30', 10)]), couroNoChao(P(lx, lz, .06), .5, '#6d4a30', 4), rocha(P(lx + .7, lz, .1), [.3, .16, .24], '#8d8478', 5)]);
      [...mudas, ...rebrota, folhas.m, juncos.m, separados].forEach(m => { m.visible = false; depois.add(m); });
      tocos = { x: cx - .6, z: cz + .3 }; beira = { x: a.x + a.ax * .7, z: a.z + a.az * .7 };
      camp.marcas = { mata: { ...tocos, h: 1.4 }, solo: { x: F.x, z: F.z, h: 1.3 }, agua: { ...beira, h: 1.3 } };
      // "f" diz quanto do cuidado já foi feito, de 0 a 1
      const nJuncos = juncos.m.count, TERRA = new T.Color().setRGB(1.75, 1.7, 1.6), CUIDADA = new T.Color('#c9a78a');
      camp.cuidar = (id, k, f = 1) => {
        if (id === 'mata') (k ? rebrota : mudas).forEach((m, i, l) => { m.visible = i < Math.ceil(f * l.length); });
        if (id === 'solo') { F.s.material.color.copy(TERRA).lerp(CUIDADA, f); if (k) { F.t.m.count = Math.round(22 + (F.t.total - 22) * f); F.t.crescer(.52 + .48 * f); F.t.cor(CANSADO.clone().lerp(OURO, f)); } else { F.t.m.visible = false; folhas.m.visible = true; folhas.m.count = Math.ceil(60 * f); } }
        if (id === 'agua') { juncos.m.visible = true; juncos.m.count = Math.ceil(nJuncos * f); turva.visible = f < 1; turva.material.opacity = .8 * (1 - f); lama.visible = true; lama.material.opacity = .92 - .52 * f; if (k) separados.visible = f > .5; }
      };
      if (!devagar) return camp.marcas;
      [...tocosM, ...trilhas, lenha, lama, turva].forEach(m => { m.visible = false; }); const cair = i => { mundo.cortar(idx[i]); tocosM[i].visible = true; };
      return [() => { cair(0); trilhas.forEach((m, i) => { m.visible = i % 2 === 0; }); }, () => { cansar(.4); trilhas.forEach(m => { m.visible = true; }); }, () => { cair(1); lenha.visible = lama.visible = true; }, () => { cansar(.75); turva.visible = true; }, () => { cair(2); cansar(1); }];
    },
    // quem segue viagem passa pela comunidade, com a bagagem nas costas
    chamarViajantes(lugares) {
      return lugares.map(([x, z], i) => { const m = add(['Viajante', 'Jovem viajante'][i], x, z, [camp.praca.x, camp.praca.z], [{ pose: 'em pe', tom: 1, roupa: '#8a5a3a', cabelo: 'coque', rosto: 'mulher3', pintura: 'faces', brinco: '#f3ead8' }, { pose: 'em pe', tom: 3, roupa: '#7a4a2c', cabelo: 'curto', rosto: 'homem2', pintura: 'testa' }][i]), t = malha([bola([0, 1.24, -.27], .2, ['#9c6a3e', '#b98452'][i], [1.15, 1.25, .8], 1, { tex: 'couro' }), haste([-.3, 1.42, -.24], [.3, 1.42, -.24], .05, .05, '#c9a878', 8, { tex: 'fios' }), ...[-1, 1].map(l => haste([l * .1, 1.36, -.14], [l * .13, 1.1, .1], .014, .014, '#5b3018', 5))]); m.add(t); return m; });
    },
    atualizar(dt, t, jog, atento, cam) {
      fogueira.atualizar(dt, t, { position: { x: cam.position.x - fx, y: cam.position.y - fy, z: cam.position.z - fz } }, this.brilho); farol.userData.pulsar(t); animarGente(this.gente.filter(g => g.visible), dt, t, jog, atento, cam, this); pisar();
      moverCabras(dt, t, camp.pes || jog); moverCao(dt, t, camp.pes || jog);
      if (cam.position.x < -6) nevoa.forEach(s => { const i = s.userData.i; if (!s.visible) return; s.position.x = -20 - i * 3.6 + 1.6 * Math.sin(t * .1 + i); s.material.opacity = .2 + .06 * Math.sin(t * .4 + i * 2); });
      if (cam.position.x > 8) ondas.forEach((o, i) => { const f = (t * .22 + i / 3) % 1; o.scale.setScalar(.12 + f * 1.3); o.material.opacity = .5 * (1 - f); });
      vento.visible = cam.position.x > 8; vento.material.opacity = .4 * this.vento; if (vento.visible) { for (let i = 0; i < 22; i++) { const f = (t * .32 + i * .37) % 1, x = 44 - f * 30, z = -14 + ((i * 7.3) % 36), y = altura(x, z) + .7 + (i % 5) * .7 + .3 * Math.sin(f * 9 + i); vp.set([x, y, z, x + 1.1, y + .06 * Math.sin(i), z + .05], i * 6); } gv.attributes.position.needsUpdate = true; }
    }
  };
  return camp;
}
