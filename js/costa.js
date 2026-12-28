// Cenário da Jornada 3: a costa seca, o Povo da Costa, a jangada, o mar e a outra margem
import * as T from '../vendor/three.min.js';
import { peca, haste, bola, altura, entre, rioZ, NIVEL_AGUA } from './mundo.js';
import { pessoa, tubo } from './figuras.js';
import { mancha } from './texturas.js';
import { cesto, malha, cinzas } from './parada.js';
import { ELENCO, LENHA, rocha, couroNoChao, criarFogueira, criarFarol, animarGente, abrigoPronto, tapete } from './gente.js';

const O2 = tex => ({ tex, liso: true }), GALHO = '#7d5f48', P = (x, z, y = 0) => [x, altura(x, z) + y, z];
// onde a água encosta na areia
export const beira = x => { let z = rioZ(x) + 14; while (altura(x, z) > NIVEL_AGUA + .06 && z > rioZ(x)) z -= .1; return z; };
export const LUGARES = { lagoa: { x: -13, z: 9 }, arbustos: { x: 9.4, z: 8.6 }, abrigos: { x: 9.4, z: .3 }, vara: { x: -3.4, z: -7 }, costa: { x: 14.2, z: -9.2 }, porto: { x: 3, z: beira(3) + .5 }, margem: { x: -40, z: -9 }, troncos: [[-6.5, beira(-6.5) + 1.3, .3], [-1, beira(-1) + 1.1, -.4], [7.6, beira(7.6) + 1.2, .15], [21.4, beira(21.4) + 1.3, -.2]], chegada: -132 };
// pedras do mar e correnteza: tudo em função de z, para a travessia ser igual em todo aparelho
export const RECIFES = [[3.4, -34], [-1.6, -46], [5.6, -55], [1.2, -66], [-4.4, -74], [4, -83], [-1, -94], [6.4, -101], [1.6, -112]];

const COSTA = {
  Jovem: { pose: 'em pe', tom: 2, roupa: '#a5673a', cabelo: 'trancas', pintura: 'testa', brinco: '#f3ead8' },
  Pescadora: { pose: 'em pe', tom: 1, roupa: '#7f8d6a', cabelo: 'coque', pintura: 'faixas', brinco: '#fdf1da' },
  Pescador: { tom: 3, roupa: '#8f9a78', cabelo: 'curto', pintura: 'pontos' },
  'Criança da costa': { tom: 1, roupa: '#8d9a72', cabelo: 'cheio', escala: .68, crianca: true, brinco: '#fdf1da' },
  'Quem chega': { pose: 'em pe', tom: 2, roupa: '#5f7f9a', cabelo: 'trancas', pintura: 'testa', brinco: '#f3b65c' },
  'Homem que chega': { pose: 'em pe', tom: 1, roupa: '#86684f', cabelo: 'curto', pintura: 'pontos' },
  'Criança que chega': { pose: 'em pe', tom: 2, roupa: '#a9b7bd', cabelo: 'cheio', escala: .68, crianca: true }
};

// lama rachada: a borda fica entre os dois centros mais próximos
export function lamaRachada() {
  const N = 448, C = 17, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), im = g.createImageData(N, N), d = im.data, h = (i, j, k) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N * C, v = y / N * C, i = Math.floor(u), j = Math.floor(v); let a = 9, b = 9, ci = 0, cj = 0;
    for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const q = Math.hypot(i + m + .15 + .7 * h(i + m, j + n, 1) - u, j + n + .15 + .7 * h(i + m, j + n, 2) - v); if (q < a) { b = a; a = q; ci = i + m; cj = j + n; } else if (q < b) b = q; }
    const r = Math.hypot(x / N - .5, y / N - .5) * 2, f = Math.min(1, (b - a) / .1), tom = .84 + .2 * h(ci, cj, 3) + .05 * h(x, y, 4) - .1 * Math.max(0, .5 - a), lim = 1 - .1 * Math.sin(Math.atan2(y - N / 2, x - N / 2) * 5) - .07, o = (y * N + x) * 4, seca = Math.min(1, r * 1.1);
    const mis = (e, c) => (e + (c - e) * f) * (f > .5 ? tom : 1); d[o] = mis(62, 150 + 50 * seca); d[o + 1] = mis(38, 112 + 46 * seca); d[o + 2] = mis(26, 82 + 34 * seca); d[o + 3] = 255 * Math.min(1, Math.max(0, (lim - r) / .12));
  }
  g.putImageData(im, 0, 0); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const espinha = (L, x, z, a, k = 1) => { const c = Math.cos(a), s = Math.sin(a), Q = (u, v, h = .06) => P(x + (c * u - s * v) * k, z + (s * u + c * v) * k, h); L.push(haste(Q(-.34, 0), Q(.24, 0), .014, .012, '#efe4cc', 5), bola(Q(.32, 0), .06 * k, '#efe4cc', [1.3, .7, .8], 1)); for (let i = 0; i < 6; i++) { const u = -.24 + i * .08, l = .05 + .02 * Math.sin(i * .6) + i * .008; for (const e of [-1, 1]) L.push(haste(Q(u, 0), Q(u - .05, e * l), .007, .004, '#efe4cc', 4)); } for (const e of [-1, 1]) L.push(haste(Q(-.34, 0), Q(-.45, e * .09), .009, .004, '#efe4cc', 4)); };
// jangada em três passos: troncos, cordas e carga
export function criarJangada() {
  const g = new T.Group(), A = [], B = [], C = [], X = [-1.05, -.53, 0, .53, 1.05], tons = ['#8b7663', '#9b8470', '#7d6a58'];
  X.forEach((x, i) => { const k = 1.95 + (i % 2) * .16; A.push(peca(tubo([[x, .02, -k], [x + .03, .05, -.6], [x - .02, .04, .7], [x, .02, k]], [.2, .25, .26, .22], 11, 14), tons[i % 3], O2('casca')), ...[-1, 1].map(l => peca(new T.CircleGeometry(.2, 12), '#d3b58e', { p: [x, .02, l * (k + .002)], r: [0, l > 0 ? 0 : Math.PI, 0], liso: true }))); });
  for (const z of [-1.3, 0, 1.3]) { B.push(haste([-1.35, .3, z], [1.35, .3, z], .06, .05, GALHO, 8)); X.forEach(x => { for (const e of [-.055, .055]) B.push(peca(new T.TorusGeometry(.29, .022, 6, 16), '#d9c08c', { p: [x, .07, z + e], tex: 'palha', liso: true })); }); }
  C.push(...cesto([-.75, .32, .95], .24, ['#a5341a', '#c98a3a', '#b8862f']), bola([.75, .55, 1], .26, '#8a5630', [1.2, .85, 1], 2, { tex: 'couro' }), bola([-.8, .46, .35], .16, '#c98a3a', [1, 1.15, 1], 2), couroNoChao([0, .38, -.75], .62, '#a5713f', 3), haste([1.12, .36, -.9], [1.12, .42, 1.5], .028, .022, '#7b5534', 8), peca(new T.SphereGeometry(1, 12, 8), '#8f6a48', { p: [1.12, .43, 1.72], s: [.13, .025, .32], ...O2('casca') }));
  // cada tronco, cada fileira de nós e a carga são peças separadas, para a dupla ver a obra crescer
  const por = L => { const m = malha(L); g.add(m); return m; }, fatias = (L, n) => Array.from({ length: L.length / n }, (_, i) => por(L.slice(i * n, i * n + n))), troncos = fatias(A, 3), nos = fatias(B, 11), carga = por(C);
  g.userData.mostrar = ({ troncos: t, nos: n, carga: c }) => { troncos.forEach((m, i) => { m.visible = i < t; }); nos.forEach((m, i) => { m.visible = n.includes(i); }); carga.visible = c; };
  g.userData.fase = n => g.userData.mostrar({ troncos: n > 0 ? 5 : 0, nos: n > 1 ? [0, 1, 2] : [], carga: n > 2 }); g.userData.fase(0); return g;
}
function letra(t) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#2a0e10'; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#f3b65c'; g.stroke(); g.fillStyle = '#ffe9bd'; g.font = '800 76px Titulo,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 64, 69); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: x, transparent: true, depthWrite: false })); s.scale.setScalar(.62); s.renderOrder = 6; return s; }

export function criarCosta(cena, mundo) {
  const aqui = new T.Group(), praia = new T.Group(), la = new T.Group(), lar = new T.Group(); cena.add(aqui, praia, la, lar); la.visible = false;
  const todos = [], solidos = { aqui: [], praia: [], la: [] }, solido = (onde, x, z, r) => { const o = { x, z, r, rr: r }; if (onde === 'la') o.r = 0; solidos[onde].push(o); mundo.obstaculos.push(o); return o; };
  const add = (nome, x, z, olhar, cfg = ELENCO[nome] || COSTA[nome]) => { const m = pessoa(cfg); cena.add(m); Object.assign(m.userData, { nome, ob: { x, z, r: .5 } }); mundo.obstaculos.push(m.userData.ob); todos.push(m); mudar(m, x, z, olhar); return m; };
  function mudar(m, x, z, olhar) { m.position.set(...P(x, z)); m.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); m.userData.olharBase = m.rotation.y; Object.assign(m.userData.ob, { x, z, r: .5 }); }
  const L = LUGARES, anciao = add('Ancião', -.75, -2.35, [0, 0]);
  const povo = [anciao, add('Mulher do grupo', 1.75, -1.75, [0, 0]), add('Menina', -2.35, -.5, [0, 0]), add('Menino', -2.3, .75, [0, 0]), add('Caçador', -4.4, -3.6, [-6, -14]), add('Mãe', 6.9, 1.5, [0, 0]), add('Jovem', 5.4, 5.3, [0, 0])];
  const costa = [add('Pescadora', L.costa.x - .7, L.costa.z - .5, [6, -4]), add('Pescador', L.costa.x + 1.9, L.costa.z - .7, [L.costa.x, L.costa.z + 2]), add('Criança da costa', L.costa.x + 1.2, L.costa.z + 1.6, [8, -4])];
  const fogueira = criarFogueira(lar, mundo, true); solidos.aqui.push(Object.assign(mundo.obstaculos.at(-1), { rr: .95 }));

  // ---------- o acampamento e os três sinais
  const O = []; O.push(rocha(P(-.8, -2.48, .16), [.44, .3, .36], '#a08a78', 12), couroNoChao(P(-.79, -2.44, .47), .24, '#8a5630', 3)); [[1.75, -1.8, '#b98452'], [-2.4, -.5, '#9c6a3e'], [-2.35, .75, '#b07a48']].forEach(([x, z, c], i) => O.push(couroNoChao(P(x, z, .05), .68, c, i * 2 + 1)));
  for (let i = 0; i < 7; i++) { const n = i < 4 ? 0 : 1, k = i - n * 4; O.push(haste(P(2.7 + k * .2 + n * .1, 1.2, .02 + n * .15), P(2.8 + k * .2 + n * .1, 2.2, .02 + n * .15), .085, .075, LENHA[i % 3], 9)); } solido('aqui', 2.9, 1.7, .55);
  // cabaças vazias, deitadas: a água acabou
  for (const [x, z, a] of [[3.3, -1.5, .4], [3.75, -1.05, 1.7], [3.9, -1.75, 2.8]]) O.push(peca(new T.SphereGeometry(.17, 14, 10), '#c98a3a', { p: P(x, z, .15), s: [1, .95, 1.1], liso: true }), haste(P(x + Math.cos(a) * .12, z + Math.sin(a) * .12, .17), P(x + Math.cos(a) * .36, z + Math.sin(a) * .36, .13), .07, .045, '#b87a30', 10), bola(P(x + Math.cos(a) * .37, z + Math.sin(a) * .37, .13), .036, '#2a140c', [1, 1, 1], 0));
  // lagoa
  aqui.add(tapete(L.lagoa.x, L.lagoa.z, 5.4, new T.MeshLambertMaterial({ map: lamaRachada(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })));
  mundo.capinar(L.lagoa.x, L.lagoa.z, 4.9); [[-1, .8, .4, 2.6], [1.4, -.6, 2.2, 2.2], [.9, 2.2, 4, 2], [-2.4, -1.3, 1.1, 1.8], [2.9, 1.2, 5.2, 1.9]].forEach(([x, z, a, k]) => espinha(O, L.lagoa.x + x, L.lagoa.z + z, a, k));
  for (let i = 0; i < 34; i++) { const a = i * 2.4 + entre(-.2, .2), d = entre(4.4, 5.2), x = L.lagoa.x + Math.cos(a) * d, z = L.lagoa.z + Math.sin(a) * d; for (let j = 0; j < 3; j++) O.push(haste(P(x + j * .05, z, -.03), P(x + entre(-.3, .3), z + entre(-.3, .3), entre(.3, .75)), .014, .005, ['#b08d52', '#c9a765', '#957443'][j], 4, { tex: 'palha' })); }
  // arbustos: galhos nus e, no alto, onde ninguém alcança, as últimas folhas
  [[0, 0, 1.25], [1.9, .9, 1.05], [-1.3, 1.7, 1.1], [1, -1.7, .9]].forEach(([dx, dz, k]) => { const x = L.arbustos.x + dx, z = L.arbustos.z + dz; for (let i = 0; i < 9; i++) { const a = i * 2.4, m = [x + Math.cos(a) * .3 * k, 0, z + Math.sin(a) * .3 * k], y = altura(x, z), h = .75 * k + (i % 3) * .12; O.push(haste([x, y - .1, z], [m[0], y + h * .6, m[2]], .032, .022, '#8a7560', 5)); for (const e of [-.5, .5]) { const t = [x + Math.cos(a + e) * .75 * k, y + h + .25 * k, z + Math.sin(a + e) * .75 * k]; O.push(haste([m[0], y + h * .6, m[2]], t, .02, .006, '#9b856d', 4)); if ((i + (e > 0)) % 5 === 0) O.push(bola(t, .05, '#8f8a45', [1.5, .4, 1], 0)); } } for (let i = 0; i < 5; i++) { const a = i * 1.9 + dx, d = .9 + (i % 3) * .2; O.push(haste(P(x + Math.cos(a) * d, z + Math.sin(a) * d, .03), P(x + Math.cos(a) * d + .35, z + Math.sin(a) * d + .15, .04), .012, .006, '#8a7560', 4)); } solido('aqui', x, z, .5 * k); });
  aqui.add(malha(O));
  // abrigos novos, com a porta para a fogueira
  const ab = abrigoPronto(), porAbrigo = (g, onde, x, z, giro, k = 1) => { const a = ab.clone(); a.position.set(...P(x, z, -.03)); a.rotation.y = giro; a.scale.setScalar(k); g.add(a); mundo.capinar(x, z, 2.1 * k); return solido(onde, x, z, 1.75 * k); };
  porAbrigo(aqui, 'aqui', 10.2, -1.7, -1.4); porAbrigo(aqui, 'aqui', 9.6, 3, -1.9, .92); porAbrigo(aqui, 'aqui', -6.4, 3.4, 2.1, .95);

  // ---------- a vara, a sombra e os pontos cardeais (o leste fica para o lado do mar)
  const V = L.vara, vy = altura(V.x, V.z), vara = malha([haste([0, -.2, 0], [.02, 1.5, 0], .034, .024, '#7b5534', 9), ...[[0, -1.5], [-1.5, 0], [0, 1.5], [1.5, 0]].map(([x, z], i) => rocha([x, altura(V.x + x, V.z + z) - vy + .06, z], [.17, .13, .15], ['#b9a48f', '#a08a78'][i % 2], 40 + i))]); vara.castShadow = false; vara.position.set(V.x, vy, V.z); aqui.add(vara); solido('aqui', V.x, V.z, .2); mundo.capinar(V.x, V.z, 2.6);
  const gs = new T.PlaneGeometry(.1, 1, 1, 10).rotateX(-Math.PI / 2).translate(0, 0, .5), sombra = new T.Mesh(gs, new T.MeshBasicMaterial({ color: '#2a120a', transparent: true, opacity: .62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); sombra.position.set(V.x, 0, V.z); sombra.renderOrder = 2; aqui.add(sombra); let sol = null;
  const sombrear = () => { const s = mundo.U.uSol.value; if (sol && Math.abs(sol.y - s.y) + Math.abs(sol.x - s.x) < .004) return; sol = s.clone(); const c = Math.min(4.6, 1.5 * Math.hypot(s.x, s.z) / Math.max(.05, s.y)), a = Math.atan2(-s.x, -s.z), p = gs.attributes.position; for (let i = 0; i < p.count; i++) { const v = Math.floor(i / 2) / 10 * c, l = (i % 2 ? 1 : -1) * .035, x = Math.sin(a) * v + Math.cos(a) * l, z = Math.cos(a) * v - Math.sin(a) * l; p.setXYZ(i, x, altura(V.x + x, V.z + z) + .03, z); } p.needsUpdate = true; gs.computeBoundingSphere(); };
  const letras = Object.fromEntries([['leste', 'L', 0, -1.5], ['norte', 'N', -1.5, 0], ['oeste', 'O', 0, 1.5], ['sul', 'S', 1.5, 0]].map(([n, t, x, z]) => { const s = letra(t); s.position.set(V.x + x, altura(V.x + x, V.z + z) + .62, V.z + z); s.visible = false; aqui.add(s); return [n, s]; }));

  // ---------- o Povo da Costa
  const Q = [], C = L.costa; { const y0 = altura(C.x, C.z); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; Q.push(rocha(P(C.x + .5 + Math.cos(a) * .5, C.z + .5 + Math.sin(a) * .5, .05), [.15, .12, .13], ['#8f7a6b', '#a08a78'][i % 2], i + 3)); } Q.push(bola([C.x + .5, y0 + .03, C.z + .5], .38, '#4a413c', [1, .16, 1], 2, { tex: 'terra' }), haste(P(C.x + .2, C.z + .3, .08), P(C.x + .8, C.z + .75, .12), .05, .04, '#2f211b', 8), haste(P(C.x + .75, C.z + .2, .08), P(C.x + .3, C.z + .8, .13), .045, .04, '#3a2a21', 8)); solido('praia', C.x + .5, C.z + .5, .6); }
  { // varal de peixes
    const x = C.x + 3.4, z = C.z + 1.3; for (const e of [-1, 1]) Q.push(haste(P(x + e - .22, z - .2, -.05), P(x + e, z, 1.5), .03, .022, GALHO, 7), haste(P(x + e + .22, z + .2, -.05), P(x + e, z, 1.5), .03, .022, GALHO, 7)); Q.push(haste(P(x - 1.15, z, 1.42), P(x + 1.15, z, 1.42), .022, .02, '#8a6a4e', 7)); for (let i = 0; i < 9; i++) { const X = x - .85 + i * .21, y = altura(x, z); Q.push(bola([X, y + 1.18, z], .075, ['#a9b3ae', '#8f9d9a'][i % 2], [.5, 2.3, 1], 2, { tex: 'pele' }), peca(new T.ConeGeometry(.07, .11, 4), '#7f8d8b', { p: [X, y + .98, z], s: [.3, 1, 1] })); } solido('praia', x, z, .9); }
  Q.push(...cesto(P(C.x + 2.7, C.z + .1), .26, ['#efe0c8', '#d9b99a', '#f6ecd9', '#cfa88a']), ...cesto(P(C.x - 1.9, C.z + .9), .22, ['#7d8f5a', '#6b7f4c', '#8fa066'])); solido('praia', C.x + 2.7, C.z + .1, .3);
  for (let i = 0; i < 40; i++) { const a = entre(0, 6.28), d = entre(1, 3.6), x = C.x + 1 + Math.cos(a) * d, z = C.z + .5 + Math.sin(a) * d * .7; Q.push(peca(new T.SphereGeometry(entre(.03, .06), 7, 4, 0, 6.28, 0, 1.57), ['#f3e8d2', '#d9b99a', '#e9d3c4'][i % 3], { p: P(x, z, .015), s: [1, .5, 1.2], r: [0, a, 0], liso: true })); }
  // canoa de tronco escavado, puxada para a areia
  { const x = C.x - 2.6, z = beira(C.x - 2.6) + .9, y = altura(x, z), g = new T.SphereGeometry(1, 26, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); Q.push(peca(g, '#7a5a42', { p: [x, y + .5, z], s: [.44, .5, 2.1], r: [.05, .35, 0], ...O2('casca') }), peca(g.clone().scale(.82, .8, .94), '#4e3626', { p: [x, y + .505, z], s: [.44, .5, 2.1], r: [.05, .35, 0], ...O2('casca') }), peca(new T.TorusGeometry(1, .06, 6, 34).rotateX(Math.PI / 2), '#96735a', { p: [x, y + .5, z], s: [.42, 1, 2.02], r: [.05, .35, 0], ...O2('casca') })); solido('praia', x, z, .9); }
  praia.add(malha(Q)); porAbrigo(praia, 'praia', C.x + 1.4, C.z + 4.1, -2.6, .85);
  // fumaça vista de longe; some quando o fogo se apaga
  const fumo = Array.from({ length: 9 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('235,225,215', .1), color: '#e9dfd6', transparent: true, opacity: 0, depthWrite: false })); s.userData.f = i / 9; s.renderOrder = 4; praia.add(s); return s; }); let quantoFumo = 1;
  // a fogueira do Povo da Costa acende quando a dupla entrega a brasa
  const chamas = ['#ff7a24', '#ffa53c', '#ffdf8c', '#ff8a35'].map((c, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('255,255,255'), color: c, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); s.renderOrder = 5; s.visible = false; praia.add(s); return s; }); let costaAcesa = false, chama = 0;

  // ---------- troncos na praia e a jangada
  const troncos = L.troncos.map(([x, z, a], i) => { const m = malha([peca(tubo([[-1.7, .2, 0], [-.5, .24, .05], [.6, .22, -.03], [1.7, .2, .03]], [.19, .23, .22, .17], 11, 14), ['#8b7663', '#9b8470'][i % 2], O2('casca')), haste([.5, .3, 0], [.95, .72, .2], .05, .02, '#8b7663', 6)]); m.position.set(...P(x, z)); m.rotation.y = a; m.visible = false; cena.add(m); return { x, z, m, vivo: false }; });
  const jangada = criarJangada(), J0 = L.porto; jangada.position.set(J0.x, NIVEL_AGUA + .12, J0.z - 1.4); cena.add(jangada);
  // pedras do mar
  { const R = []; RECIFES.forEach(([x, z], i) => { R.push(rocha([x, NIVEL_AGUA + .05, z], [1 + (i % 3) * .2, .85 + (i % 2) * .5, .9], ['#7f7268', '#8d8076', '#6f645c'][i % 3], 50 + i), rocha([x + .9, NIVEL_AGUA - .1, z + .5], [.6, .5, .55], '#756a60', 70 + i)); }); const m = malha(R); m.castShadow = false; m.frustumCulled = false; cena.add(m); }
  const gE = new T.CircleGeometry(2.5, 26).rotateX(-Math.PI / 2), tE = mancha('255,255,255'), espuma = RECIFES.map(([x, z]) => { const m = new T.Mesh(gE, new T.MeshBasicMaterial({ map: tE, color: '#fff0da', transparent: true, opacity: .4, depthWrite: false })); m.position.set(x + .2, NIVEL_AGUA + .05, z + .1); m.renderOrder = 3; cena.add(m); return m; });

  // ---------- a outra margem
  // golfinhos que acompanham a jangada: saltam um depois do outro, nos dois lados
  const corpoG = malha([peca(tubo([[0, 0, .95], [0, .06, .6], [0, .1, .1], [0, .05, -.45], [0, -.06, -.95]], [.035, .17, .235, .16, .045], 14, 10), '#5f7280'), peca(tubo([[0, -.06, .7], [0, -.08, .15], [0, -.07, -.5]], [.1, .175, .08], 10, 8), '#cdd3cf'), peca(new T.ConeGeometry(.13, .3, 4).scale(.28, 1, 1).rotateX(-.55).translate(0, .4, -.02), '#566875'), ...[-1, 1].flatMap(l => [peca(new T.ConeGeometry(.1, .36, 4).scale(1, 1, .3).rotateZ(l * 2).rotateY(l * .4).translate(l * .27, -.06, .3), '#566875'), peca(new T.ConeGeometry(.13, .36, 4).scale(1, 1, .24).rotateX(1.35).rotateY(-l * 2.1).translate(l * .16, -.07, -1.05), '#566875')])]); corpoG.castShadow = false;
  const golfinhos = [[-3.9, 0], [4.3, 1.5], [-5.1, 2.5]].map(([dx, atraso], i) => { const m = i ? corpoG.clone() : corpoG, anel = new T.Mesh(gE, new T.MeshBasicMaterial({ map: tE, color: '#fff0da', transparent: true, opacity: 0, depthWrite: false })); m.visible = anel.visible = false; m.frustumCulled = false; cena.add(m, anel); return { m, anel, dx, atraso, z: 0 }; });
  const M = L.margem, S = [rocha(P(M.x - .05, M.z - .13, .16), [.44, .3, .36], '#a08a78', 12)]; cinzas(S, P, M.x + 2.2, M.z + 2.4, .7); [[M.x + 3.6, M.z + 1.4, '#b98452'], [M.x + 1, M.z + 3.4, '#9c6a3e']].forEach(([x, z, c], i) => S.push(couroNoChao(P(x, z, .05), .62, c, i + 2))); S.push(...cesto(P(M.x + 3.2, M.z + 3.2), .24, ['#a5341a', '#c98a3a', '#b8862f'])); la.add(malha(S)); porAbrigo(la, 'la', M.x - 4, M.z + 3.6, 1.9, .95); porAbrigo(la, 'la', M.x + .4, M.z + 6.6, 3, .9);
  const jl = criarJangada(); jl.userData.fase(2); { const x = M.x + 4.4, z = beira(x) + 1.3; jl.position.set(x, altura(x, z) + .16, z); jl.rotation.y = .35; jl.rotation.x = -.06; la.add(jl); solido('la', x, z, 1.4); }

  mundo.sombras([...todos.map(g => ({ x: g.position.x, z: g.position.z, r: .75 })), { x: 0, z: 0, r: 1.25 }, { x: 10.2, z: -1.7, r: 2.5 }, { x: 9.6, z: 3, r: 2.3 }, { x: -6.4, z: 3.4, r: 2.4 }, { x: C.x + 1.4, z: C.z + 4.1, r: 2.2 }]);
  const farol = criarFarol(cena);
  // onde está, agora, a ponta da sombra da vara
  const pontaDaSombra = () => { const s = mundo.U.uSol.value, c = Math.min(4.6, 1.5 * Math.hypot(s.x, s.z) / Math.max(.05, s.y)), a = Math.atan2(-s.x, -s.z), x = V.x + Math.sin(a) * c, z = V.z + Math.cos(a) * c; return [x, altura(x, z), z]; };
  let novos = null;
  const camp = {
    pontaDaSombra, todos, gente: [...povo, ...costa], povo, costa, anciao, fogueira, farol, letras, troncos, jangada, sombrear, brilho: 1, humor: null, fala: false, doOutroLado: false,
    apontar(o, k = 1) { farol.userData.apontar(o, k); },
    fumaca(v) { quantoFumo = v; }, acenderCosta(v) { costaAcesa = v; },
    mostrarTroncos(v) { troncos.forEach(t => { t.vivo = v; t.m.visible = v; }); },
    // o grupo que partiu, já do outro lado do mar; os vizinhos ficam na costa de antes
    atravessar() {
      if (camp.doOutroLado) return; camp.doOutroLado = true; lar.visible = aqui.visible = praia.visible = jangada.visible = false; la.visible = true; fogueira.mostrar(false); quantoFumo = 0; [...solidos.aqui, ...solidos.praia].forEach(o => o.r = 0); solidos.la.forEach(o => o.r = o.rr);
      const { x, z } = M; [[anciao, 0, 0, [x + 2, z + 2]], [povo[1], 3.6, 1.45, [x + 1, z + 2]], [povo[2], 1.1, 3.35, [x + 2, z + 1]], [povo[3], 2.4, 4.3, [x + 1, z]], [povo[4], 6.4, .4, [x + 5, z - 8]], [povo[5], -2.2, 2.4, [x, z]], [povo[6], -3, -1.2, [x + 2, z - 9]]].forEach(([g, a, b, o]) => mudar(g, x + a, z + b, o)); costa.forEach(g => { g.visible = false; g.userData.ob.r = 0; }); camp.gente = povo;
    },
    // sobe na jangada quem ajuda na travessia
    embarcar() { [povo[0], ...povo.slice(1), ...costa].forEach(g => g.visible = false); lar.visible = aqui.visible = false; },
    // enquanto a dupla visita um lugar da rota, a margem fica guardada
    guardar(v) { la.visible = !v; povo.forEach(g => { g.visible = !v; }); lar.visible = false; fogueira.mostrar(false); camp.gente = povo; camp.anciao = anciao; },
    lar, mudar,
    // o grupo que chega do mar no fim da jornada, com roupas de outro povo
    chegantes(C) { if (!novos) { const n = todos.length; novos = [add('Quem chega', C.x, C.z, [0, 0]), add('Homem que chega', C.x, C.z, [0, 0]), add('Criança que chega', C.x, C.z, [0, 0])]; todos.splice(n); } novos.forEach(g => { g.visible = true; }); camp.gente = [...povo, ...novos]; return novos; },
    desembarcar() { povo.forEach(g => g.visible = true); },
    nadar(t, x, z, v = 1) {
      for (const g of golfinhos) {
        const c = 4.2, k = ((t + g.atraso) % c) / c, u = k / .34, ar = u < 1 && v > 0; g.m.visible = ar; if (k < .02 || !g.volta || g.volta > k) { g.x = x + g.dx; g.z0 = z - 7.5; } g.volta = k; if (ar) { g.m.position.set(g.x, NIVEL_AGUA - .45 + 1.65 * Math.sin(u * Math.PI), g.z0 - u * 4.2); g.m.rotation.set(-1.05 * Math.cos(u * Math.PI), Math.PI, 0, 'YXZ'); }
        const e = u < .5 ? u : u - .82, w = e / .5, on = v > 0 && e >= 0 && w < 1 && u < 1.4; g.anel.visible = on; if (on) { g.anel.position.set(g.x, NIVEL_AGUA + .05, g.z0 - (u < .5 ? .5 : 3.7)); g.anel.scale.setScalar(.25 + w * .55); g.anel.material.opacity = .85 * (1 - w); }
      }
    },
    atualizar(dt, t, jog, atento, cam) {
      fogueira.atualizar(dt, t, cam, this.brilho); farol.userData.pulsar(t); animarGente(this.gente.filter(g => g.visible), dt, t, jog, atento, cam, this); if (aqui.visible) sombrear();
      if (praia.visible) fumo.forEach(s => { const f = (s.userData.f + t * .055) % 1; s.position.set(C.x + .5 + f * f * 3.4 + .3 * Math.sin(t * .5 + f * 5), altura(C.x, C.z) + .3 + f * 7.5, C.z + .5); s.scale.setScalar(.5 + f * 2.6); s.material.opacity = quantoFumo * .34 * Math.sin(f * 3.14); s.visible = quantoFumo > 0; });
      if (praia.visible && (costaAcesa || chama > 0)) { chama = Math.max(0, Math.min(1, chama + (costaAcesa ? dt : -dt) * .8)); chamas.forEach((s, i) => { const h = i < 3 ? .7 - i * .12 + .09 * Math.sin(t * (8 + i) + i * 2) : 1; s.visible = chama > 0; s.position.set(C.x + .5 + (i < 3 ? .06 * Math.sin(t * (3 + i)) : 0), altura(C.x + .5, C.z + .5) + (i < 3 ? .2 + h * .42 : .35), C.z + .5); s.scale.set(i < 3 ? .8 - i * .16 : 3.4, i < 3 ? h * 1.7 : 2.2, 1); s.material.opacity = chama * (i < 3 ? .85 : .3); }); }
      if (cam.position.z < -10) espuma.forEach((m, i) => { const k = 1 + .1 * Math.sin(t * 1.6 + i); m.scale.set(k, 1, k); m.material.opacity = .78 + .16 * Math.sin(t * 1.6 + i + 1); });
    }
  };
  return camp;
}
