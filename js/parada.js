// Cenário da Jornada 2: marcas de outro grupo, colheita, objetos do acampamento e o que fica depois da partida
import * as T from '../vendor/three.min.js';
import { peca, juntar, haste, bola, matPadrao, altura, entre, sorte, rioZ } from './mundo.js';
import { mancha } from './texturas.js';
import { pessoa } from './figuras.js';
import { ELENCO, LENHA, rocha, couroNoChao, criarFogueira, criarFarol, animarGente, criarAbrigo } from './gente.js';

const O2 = tex => ({ tex, liso: true }), GALHO = '#7d5f48';
const malha = L => { const m = new T.Mesh(juntar(L), matPadrao); m.castShadow = m.receiveShadow = true; return m; };
const anel = (r = .95) => { const a = new T.Mesh(new T.RingGeometry(r - .1, r, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: .8, depthWrite: false })); a.position.y = .12; return a; };
const cesto = (p, r, enche = []) => [peca(new T.CylinderGeometry(r, r * .74, r * 1.05, 18, 3, true), '#b58d45', { p: [p[0], p[1] + r * .52, p[2]], ...O2('palha') }), peca(new T.TorusGeometry(r, r * .1, 7, 20).rotateX(Math.PI / 2), '#8f6d34', { p: [p[0], p[1] + r * 1.05, p[2]], ...O2('palha') }), peca(new T.CircleGeometry(r * .95, 18).rotateX(-Math.PI / 2), '#5a4128', { p: [p[0], p[1] + r * .8, p[2]], ...O2('palha') }), ...enche.map((c, i) => bola([p[0] + Math.cos(i * 2.4) * r * .5, p[1] + r * .98, p[2] + Math.sin(i * 2.4) * r * .5], r * .27, c, [1, .9, 1], 1))];
// lascas de pedra espalhadas
const lascas = (n, x, z, r, y) => Array.from({ length: n }, (_, i) => { const a = entre(0, 6.28), d = entre(.1, r); return peca(new T.TetrahedronGeometry(entre(.03, .065), 0), ['#9a8c7e', '#7c7066', '#b9ab9a'][i % 3], { p: [x + Math.cos(a) * d, y, z + Math.sin(a) * d * .75], s: [1, .35, 1.3], r: [0, a, 0], tex: 'rocha' }); });
const pegadas = (cena, lista, cor = '#2b160d') => { const m = new T.MeshBasicMaterial({ map: mancha('255,255,255', .35), color: cor, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), im = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m, lista.length), o = new T.Object3D(); lista.forEach(([x, z, l, c, g], i) => { o.position.set(x, altura(x, z) + .028, z); o.scale.set(l, 1, c); o.rotation.y = g; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.renderOrder = 1; im.frustumCulled = false; cena.add(im); return im; };
const cinzas = (L, P, x, z, k = 1) => [[.7, .02, '#6d635c'], [.6, .04, '#a39a90'], [.47, .058, '#4a413c'], [.36, .074, '#b5ada2'], [.22, .088, '#352c29']].forEach(([r, h, c]) => { const g = new T.CylinderGeometry(r * k * .84, r * k, .07, 44, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const t = Math.atan2(a.getZ(i), a.getX(i)), q = 1 + .1 * Math.sin(t * 3 + r * 9) + .06 * Math.sin(t * 7 + r * 20) + .03 * Math.sin(t * 13); a.setX(i, a.getX(i) * q); a.setZ(i, a.getZ(i) * q); } g.computeVertexNormals(); L.push(peca(g, c, { p: P(x, z, h), tex: 'terra', liso: true, var: 0 })); });

export const LUGARES = { pesca: { x: 3, z: rioZ(3) + 8.2 }, rastro: { x: -5.6, z: -13.6 }, rocha: { x: -9.4, z: -6 }, colina: { x: 15.2, z: 9.4 } };

export function criarParada(cena, mundo) {
  const P = (x, z, y = 0) => [x, altura(x, z) + y, z], gente = [], todos = [];
  const add = (nome, x, z, olhar, extra = {}) => { const m = pessoa({ ...ELENCO[nome], ...extra }); m.position.set(...P(x, z)); m.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); cena.add(m); Object.assign(m.userData, { nome, olharBase: m.rotation.y }); const ob = { x, z, r: .5 }; mundo.obstaculos.push(ob); m.userData.ob = ob; todos.push(m); return m; };
  const anciao = add('Ancião', -.75, -2.35, [0, 0]);
  gente.push(anciao, add('Mulher do grupo', 1.75, -1.75, [0, 0]), add('Menina', -2.35, -.5, [0, 0]), add('Menino', -2.3, .75, [0, 0]), add('Caçador', LUGARES.rastro.x - .9, LUGARES.rastro.z + .5, [-5, -18]), add('Mãe', -4.6, 2.4, [0, 0]));
  const fogueira = criarFogueira(cena, mundo, false), O = [];

  // carga da viagem, assentos e lenha
  const chao = mundo.obstaculos.length; O.push(couroNoChao(P(-.79, -2.44, .47), .24, '#8a5630', 3)); [[1.75, -1.8, '#b98452'], [-2.4, -.5, '#9c6a3e'], [-2.35, .75, '#b07a48'], [.4, 2.7, '#a5713f']].forEach(([x, z, c], i) => O.push(couroNoChao(P(x, z, .05), .68, c, i * 2 + 1)));
  [[-3.7, -2.5, .34, '#8a5630'], [-3.2, -3, .26, '#a5713f'], [2.9, -2.6, .3, '#94623a']].forEach(([x, z, r, c]) => { O.push(bola(P(x, z, r * .74), r, c, [1.35, .85, 1], 2, { tex: 'couro' })); for (const l of [-.42, .42]) O.push(peca(new T.TorusGeometry(r * .82, .018, 6, 22).rotateY(Math.PI / 2), '#4a2c1c', { p: P(x + l * r, z, r * .74), s: [1, 1.02, 1.18], ...O2('couro') })); mundo.obstaculos.push({ x, z, r: r + .1 }); });
  O.push(...cesto(P(3.5, -2, 0), .24, ['#b8862f', '#a5341a', '#c98a3a'])); mundo.obstaculos.push({ x: 3.5, z: -2, r: .3 });
  for (let i = 0; i < 7; i++) { const n = i < 4 ? 0 : 1, k = i - n * 4; O.push(haste(P(2.7 + k * .2 + n * .1, 1.2, .02 + n * .15), P(2.8 + k * .2 + n * .1, 2.2, .02 + n * .15), .085, .075, LENHA[i % 3], 9)); }

  mundo.obstaculos.push({ x: 2.9, z: 1.7, r: .55 });
  // tudo isso vai embora com o grupo; a pedra do ancião fica
  const carga = malha(O.splice(0)), solidos = mundo.obstaculos.slice(chao); cena.add(carga); O.push(rocha(P(-.8, -2.48, .16), [.44, .3, .36], '#a08a78', 12));

  // ---------- as marcas do grupo que viveu aqui antes
  const obs = [], ver = (id, x, z, h, r = 2.4) => obs.push({ id, x, z, h, r });
  { const x = 9, z = -6; cinzas(O, P, x, z, 1.15); for (let i = 0; i < 11; i++) { if (i === 4) continue; const a = i / 11 * 6.28, d = .92 + .1 * Math.sin(i * 5), k = .17 + .05 * Math.sin(i * 3.1); O.push(rocha(P(x + Math.cos(a) * d, z + Math.sin(a) * d, .06), [k * 1.2, k, k], ['#5f534c', '#7a6a5e', '#4d433e'][i % 3], i + 60, { r: [0, i * 2, 0] })); } O.push(rocha(P(x + 1.7, z + .5, .08), [.2, .15, .17], '#6b5d54', 77)); for (let i = 0; i < 8; i++) { const a = i * 2.1; O.push(haste(P(x + Math.cos(a) * .1, z + Math.sin(a) * .1, .15), P(x + Math.cos(a) * .48, z + Math.sin(a) * .48, .1), .035, .022, '#241c1a', 6)); } mundo.obstaculos.push({ x, z, r: .95 }); ver('fogueira', x, z, .8); }
  { const T1 = [[9.6, -7.4], [10.4, -9.5], [10.6, -12.5], [12.6, -15.4]], pe = []; for (let i = 0; i < 34; i++) { const t = i / 33 * 2.999, k = Math.floor(t), f = t - k, [a, b] = T1[k], [c, d] = T1[k + 1], g = Math.atan2(c - a, d - b), l = i % 2 ? .13 : -.13, x = a + (c - a) * f + Math.cos(g) * l, z = b + (d - b) * f - Math.sin(g) * l; pe.push([x, z, .13, .29, g], [x + Math.sin(g) * .13, z + Math.cos(g) * .13, .15, .13, g]); } pegadas(cena, pe, '#4a2a18'); [[9.4, -10.4], [11.7, -10.9], [9.5, -12.8], [11.9, -13.2]].forEach(([x, z], i) => O.push(rocha(P(x, z, .05), [.19, .12, .16], '#a08369', i + 20))); ver('trilha', 10.6, -11.3, .6, 2.2); }
  { const x = 13, z = -16.3; O.push(peca(new T.SphereGeometry(1, 26, 12, 0, 6.283, 0, 1.57), '#a98f70', { p: P(x, z, -.1), s: [1.45, .5, 1.1], tex: 'terra', liso: true, var: 0 })); for (let i = 0; i < 330; i++) { const a = entre(0, 6.28), d = Math.sqrt(sorte()), X = Math.cos(a) * d * 1.55, Z = Math.sin(a) * d * 1.2, h = .5 * Math.sqrt(Math.max(0, 1 - Math.min(1, d * d * .92))), r = entre(.05, .1); O.push(peca(new T.SphereGeometry(r, 8, 4, 0, 6.283, 0, 1.4), ['#efe6d4', '#d9c6b0', '#c9a79a', '#b9b0a8', '#f6efe2'][i % 5], { p: [x + X, Math.max(altura(x + X, z + Z) + .02, altura(x, z) - .1 + h), z + Z], s: [1.25, .5, .9], r: [entre(-.7, .7) + (i % 3 ? 0 : 3), a, entre(-.7, .7)], liso: true, tex: 'pele' })); } for (let i = 0; i < 3; i++) { const X = x - .55 + i * .55, Z = z + .74 - i * .1, y = altura(x, z) + .33 + i * .02; O.push(haste([X - .22, y, Z], [X + .22, y, Z + .06], .013, .008, '#f3ead8', 5, { tex: 'liso' }), bola([X - .27, y, Z], .055, '#e8dcc4', [1.4, .7, .8], 1)); for (let k = 0; k < 6; k++) for (const l of [-1, 1]) O.push(haste([X - .16 + k * .06, y, Z + .01], [X - .12 + k * .06, y + .015, Z + l * (.1 - k * .01)], .007, .003, '#efe4cc', 4, { tex: 'liso' })); } mundo.obstaculos.push({ x, z, r: 1.25 }); ver('conchas', x, z, .9, 2.9); }
  // paredão em volta da rocha pintada
  [[-11.6, -7.9, 1.9, 2.1, 3], [-12.4, -5.1, 1.6, 1.5, 7], [-9.6, -9, 1.5, 1.3, 9], [-11.7, -3.3, 1, .8, 13]].forEach(([x, z, r, h, s], i) => { O.push(rocha(P(x, z, h * .42), [r, h, r * .85], ['#c4a080', '#b8926f', '#cdaa86'][i % 3], s, { r: [0, i, 0] })); mundo.obstaculos.push({ x, z, r: r * .95 }); });
  // rastros perto do caçador
  { const pe = []; for (let i = 0; i < 16; i++) { const x = LUGARES.rastro.x + .5 + (i % 2 ? .16 : -.16) + i * .03, z = LUGARES.rastro.z + 1 - i * .5; for (const l of [-1, 1]) pe.push([x + l * .05, z, .095, .24, .06 * l]); } pegadas(cena, pe); }
  cena.add(malha(O));
  mundo.sombras([...gente.map(g => ({ x: g.position.x, z: g.position.z, r: .75 })), { x: 0, z: 0, r: 1.25 }, { x: 9, z: -6, r: 1.7 }, { x: 3, z: 1.7, r: .95 }, { x: 13, z: -16.3, r: 2.1 }, { x: -11.6, z: -7.6, r: 3.2 }, { x: -12.4, z: -5, r: 2.6 }, { x: -3.5, z: -2.7, r: .9 }]);

  // ---------- colheita
  const itens = [['folha', -9.2, 3.2], ['fruto', -11.2, 8.2], ['raiz', 2.6, 10.6], ['fruto', 9.6, 7.4], ['raiz', 13.6, .8]].map(([tipo, x, z]) => {
    const g = new T.Group(), fica = [], some = [];
    if (tipo === 'fruto') { const f = new T.Mesh(mundo.copa([[0, .85, 0, .8, .55], [.4, .55, .25, .55, .4], [-.4, .5, -.2, .55, .4]], 24, .27), mundo.matFolha); f.castShadow = true; g.add(f); for (let i = 0; i < 5; i++) fica.push(haste([0, -.1, 0], [Math.cos(i * 1.3) * .4, .8, Math.sin(i * 1.3) * .4], .03, .012, GALHO, 5)); for (let i = 0; i < 34; i++) { const a = i * 2.4, h = .5 + (i % 7) * .11, d = .86 * Math.sqrt(Math.max(.1, 1 - ((h - .7) / .75) ** 2)); some.push(bola([Math.cos(a) * d, h, Math.sin(a) * d], .055, ['#c23b1f', '#d9662a', '#a8271a'][i % 3], [1, 1.05, 1], 1)); } }
    if (tipo === 'raiz') { for (let i = 0; i < 16; i++) { const a = i * 2.4, h = .34 + (i % 4) * .1; some.push(peca(new T.SphereGeometry(1, 8, 6), ['#8ba04a', '#74893c', '#a3b55a'][i % 3], { p: [Math.cos(a) * .24, h * .62, Math.sin(a) * .24], s: [.075, .28, .02], r: [Math.sin(a) * .75, -a, -Math.cos(a) * .75], liso: true })); } for (let i = 0; i < 3; i++) some.push(peca(new T.SphereGeometry(.12, 12, 9), ['#a9743f', '#8f5d31'][i % 2], { p: [-.2 + i * .2, .07, .3 - (i % 2) * .12], s: [1, .75, 1.7], r: [0, i, 0], ...O2('casca') })); fica.push(bola([0, -.02, .1], .5, '#80573a', [1.2, .2, 1], 2, { tex: 'terra' })); }
    if (tipo === 'folha') for (let i = 0; i < 9; i++) { const a = i * .7, t = [Math.cos(a) * .42, .95 + (i % 3) * .16, Math.sin(a) * .42]; fica.push(haste([Math.cos(a) * .06, -.05, Math.sin(a) * .06], t, .022, .01, '#6f7a3c', 5)); for (let k = 1; k < 7; k++) for (const l of [-1, 1]) some.push(peca(new T.SphereGeometry(1, 7, 5), ['#6f9a52', '#86ad62', '#5c8446'][(i + k) % 3], { p: [t[0] * k / 6.5 + Math.sin(a) * l * .1, t[1] * k / 6.3 + .05, t[2] * k / 6.5 - Math.cos(a) * l * .1], s: [.05, .014, .13], r: [.3, a + (l > 0 ? 0 : Math.PI), .35], liso: true })); }
    const s = malha(some); g.add(s); if (fica.length) g.add(malha(fica)); const an = anel(); g.add(an); g.position.set(...P(x, z)); g.visible = true; cena.add(g); return { tipo, x, z, g, s, an, vivo: false };
  });
  const farol = criarFarol(cena);

  // ---------- quem espera no alto da colina, no fim
  let alto = null;
  const camp = {
    gente, anciao, obs, itens, farol, fogueira, brilho: 1, humor: null, fala: false,
    apontar(o, k = 1) { farol.userData.apontar(o, k); },
    // tira o grupo do acampamento e o leva para a colina
    irParaColina() {
      if (alto) return; carga.visible = false; solidos.forEach(o => o.r = 0); gente.forEach(g => { g.visible = false; g.userData.ob.r = 0; }); const { x, z } = LUGARES.colina;
      alto = [add('Ancião', x + 1.5, z + .7, [x - .6, z - 1], { pose: 'em pe' }), add('Mulher do grupo', x + 3.6, z + 1.7, [0, 0], { pose: 'em pe' }), add('Menina', x + 2.9, z + 2.9, [0, 0], { pose: 'em pe' }), add('Caçador', x + 5, z + .3, [30, 6])]; camp.anciao = alto[0]; camp.gente = alto;
    },
    atualizar(dt, t, jog, atento, cam) { fogueira.atualizar(dt, t, cam, this.brilho); farol.userData.pulsar(t); animarGente(this.gente, dt, t, jog, atento, cam, this); itens.forEach(i => { i.an.visible = i.vivo; if (i.vivo) { const s = 1 + Math.sin(t * 3) * .06; i.an.scale.set(s, 1, s); } }); }
  };
  return camp;
}

// ---------- os quatro objetos da cena digital
export function criarObjeto(id, pintarCouro) {
  if (id === 'abrigo') { const a = criarAbrigo(); a.userData.erguer(99); return a; }
  const g = new T.Group(), L = [];
  if (id === 'alimento') {
    for (const x of [-1, 1]) L.push(haste([x - .28, -.05, -.24], [x + .05, 1.62, 0], .034, .024, GALHO, 7), haste([x + .28, -.05, -.24], [x - .05, 1.62, 0], .034, .024, GALHO, 7), haste([x, -.05, .34], [x, 1.62, 0], .034, .024, GALHO, 7), bola([x, 1.5, 0], .055, '#5b3018', [1, .8, 1], 0, { tex: 'couro' }));
    L.push(haste([-1.15, 1.5, 0], [1.15, 1.5, 0], .024, .02, '#8a6a4e', 7));
    for (let i = 0; i < 10; i++) { const x = -.82 + i * .182; if (i % 2) { L.push(peca(new T.BoxGeometry(.03, .52, .11, 1, 5, 1), ['#8a3324', '#9c4030'][(i >> 1) % 2], { p: [x, 1.23, 0], r: [0, .3 * Math.sin(i), 0], tex: 'couro' })); } else L.push(bola([x, 1.24, 0], .085, ['#a9b3ae', '#8f9d9a'][(i >> 1) % 2], [.5, 2.3, 1], 2, { tex: 'pele' }), peca(new T.ConeGeometry(.075, .12, 4), '#7f8d8b', { p: [x, 1.015, 0], s: [.3, 1, 1], tex: 'pele' })); }
    L.push(...cesto([-.55, 0, .75], .26, ['#c23b1f', '#d9662a', '#a8271a', '#c23b1f', '#d9662a']), ...cesto([.35, 0, .85], .22, ['#a9743f', '#8f5d31', '#a9743f']));
  }
  if (id === 'ferramentas') {
    L.push(couroNoChao([0, .06, 0], .95, '#94623a', 5), rocha([-.35, .16, -.1], [.32, .2, .28], '#a5917f', 21), rocha([-.28, .41, -.06], [.1, .08, .11], '#8d8279', 24), ...lascas(34, .1, .3, .75, .09));
    [[.45, -.2, .4], [.62, .1, 1.3], [.38, .2, 2.4]].forEach(([x, z, a], i) => L.push(rocha([x, .11, z], [.085, .04, .15], ['#8d8279', '#a2968a'][i % 2], 31 + i, { r: [0, a, 0] })));
    L.push(rocha([.95, .3, -.55], [.42, .42, .36], '#b39579', 44), haste([.2, .02, -.95], [1.25, 1.5, -.5], .024, .018, '#7b5534', 8), peca(new T.ConeGeometry(.05, .24, 5), '#8c8078', { p: [1.33, 1.61, -.465], r: [.27, 0, -.56], s: [1, 1, .4], tex: 'rocha' }), haste([-.9, .08, .5], [-.35, .1, .68], .018, .013, '#efe4cc', 6, { tex: 'pele' }));
  }
  if (id === 'cultura') {
    L.push(haste([-.95, -.05, 0], [-.82, 2.1, 0], .045, .032, GALHO, 8), haste([.95, -.05, 0], [.82, 2.1, 0], .045, .032, GALHO, 8), haste([-1.05, 1.95, 0], [1.05, 1.95, 0], .036, .03, GALHO, 8), haste([-1, .42, 0], [1, .42, 0], .032, .028, GALHO, 8), haste([-.8, -.05, -.7], [-.8, 1.7, -.02], .032, .024, GALHO, 7), haste([.8, -.05, -.7], [.8, 1.7, -.02], .032, .024, GALHO, 7));
    for (const y of [.62, .95, 1.3, 1.68]) for (const l of [-1, 1]) L.push(haste([l * .66, y, 0], [l * (.95 - y * .06), y + .05, 0], .011, .011, '#e2cfa8', 4, { tex: 'couro' })); for (const x of [-.4, 0, .4]) L.push(haste([x, 1.78, 0], [x, 1.95, 0], .011, .011, '#e2cfa8', 4, { tex: 'couro' }), haste([x, .56, 0], [x, .42, 0], .011, .011, '#e2cfa8', 4, { tex: 'couro' }));
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d'); c.fillStyle = '#c79a68'; c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.283, k = 1 + .045 * Math.sin(a * 4 + 1) + .025 * Math.sin(a * 9), q = 236 / Math.pow(Math.abs(Math.cos(a)) ** 4 + Math.abs(Math.sin(a)) ** 4, .25); c.lineTo(256 + Math.cos(a) * q * k, 256 + Math.sin(a) * q * k); } c.fill(); c.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 260; i++) { c.globalAlpha = .07; c.fillStyle = i % 2 ? '#8a5a34' : '#ecd0a2'; c.beginPath(); c.ellipse(Math.random() * 512, Math.random() * 512, 8 + Math.random() * 46, 5 + Math.random() * 20, Math.random() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; pintarCouro(c, 512); c.globalCompositeOperation = 'source-over';
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const f = new T.Mesh(new T.PlaneGeometry(1.36, 1.3), new T.MeshLambertMaterial({ map: t, side: T.DoubleSide, alphaTest: .4, emissive: '#fff', emissiveMap: t, emissiveIntensity: .16 })); f.position.set(0, 1.17, .01); f.castShadow = f.receiveShadow = true; g.add(f);
  }
  g.add(malha(L)); return g;
}

// o que sobra no chão quando o grupo vai embora
export function criarRestos(cena, itens) {
  const L = [], P = (x, z, y = 0) => [x, altura(x, z) + y, z], buraco = []; cinzas(L, P, 0, 0, .95);
  const ab = itens.abrigo, fe = itens.ferramentas, al = itens.alimento; for (let i = 0; i < 11; i++) { const a = i / 11 * 6.28; buraco.push([ab.x + Math.cos(a) * 1.65, ab.z + Math.sin(a) * 1.65, .26, .26, 0]); } buraco.push([ab.x, ab.z, 3.6, 3.6, 0]);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, d = .5 + (i % 4) * .4; L.push(haste(P(ab.x + Math.cos(a) * d, ab.z + Math.sin(a) * d, .05), P(ab.x + Math.cos(a) * d + .6, ab.z + Math.sin(a) * d + .25 * Math.sin(i), .07), .025, .014, i % 2 ? GALHO : '#c9a75a', 5, { tex: i % 2 ? 'casca' : 'palha' })); }
  L.push(...lascas(40, fe.x, fe.z, .95, altura(fe.x, fe.z) + .06), rocha(P(fe.x - .35, fe.z - .1, .1), [.32, .2, .28], '#a5917f', 21)); for (const l of [-1, 1]) buraco.push([al.x + l, al.z, .24, .24, 0]);
  pegadas(cena, buraco, '#2b160d'); const m = malha(L); cena.add(m); return m;
}
