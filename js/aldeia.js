// Cenário da Jornada 5: a aldeia da Jornada 4, muitas gerações depois, com olaria, tear, celeiro, lugar das trocas e as marcas da convivência
import * as T from '../vendor/three.min.js';
import { peca, haste, bola, altura, entre } from './mundo.js';
import { pessoa, tubo } from './figuras.js';
import { mancha } from './texturas.js';
import { cesto, malha } from './parada.js';
import { rocha, couroNoChao, LENHA } from './gente.js';
import { criarVale, criarCabra, faixa, cone } from './vale.js';
import { criarVisoes } from './visoes.js';
import { AREAS, noMundo } from './planta.js';

const O2 = tex => ({ tex, liso: true }), GALHO = '#7d5f48', TAU = Math.PI * 2, P = (x, z, y = 0) => [x, altura(x, z) + y, z];
const BARRO = ['#b5623a', '#c47a48', '#a5542f', '#c98a55', '#8f4a2c'];

// ---------- o pote: um perfil com três medidas, de 1 a 5
export function perfilDoPote({ base, barriga, boca }, k = 1) {
  const b = .05 + base * .022, m = .1 + barriga * .034, c = .035 + boca * .026, p = [[.002, .012], [b * .8, 0], [b, .012], [b + (m - b) * .62, .12], [m * .98, .235], [m, .29], [m * .95, .35], [c + (m - c) * .55, .44], [c + (m - c) * .12, .5], [c, .54], [c + .012, .6], [c + .026, .615], [c + .012, .612], [c - .006, .55], [c * .8 + m * .1, .45]];
  const s = new T.SplineCurve(p.map(([x, y]) => new T.Vector2(x * k, y * k))); return s.getPoints(44).map(q => new T.Vector2(Math.max(.001, q.x), q.y));
}
const geoPote = (f, k, n = 22) => new T.LatheGeometry(perfilDoPote(f, k), n), AGUA = { base: 3, barriga: 5, boca: 1 }, PANELA = { base: 3, barriga: 4, boca: 4 }, TIGELA = { base: 3, barriga: 2, boca: 5 };
const potinho = (p, forma, k, i) => peca(geoPote(forma, k, 16), BARRO[i % 5], { p, r: [0, i, 0], ...O2('terra'), var: 0 });
export const umPote = (x, z) => malha([potinho([x, altura(x, z), z], AGUA, .8, 2)]);
// pote com a faixa do povo pintada; cru é cinzento, queimado fica avermelhado
export function potePintado(forma, simbolo, pintura, k = 1) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 256); for (let i = 0; i < 500; i++) { g.globalAlpha = .05; g.fillStyle = i % 2 ? '#000' : '#a98'; g.beginPath(); g.ellipse(Math.random() * 1024, Math.random() * 256, 10 + Math.random() * 60, 2 + Math.random() * 4, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
  const pronto = document.createElement('canvas'); pronto.width = c.width; pronto.height = c.height; const q = pronto.getContext('2d'); q.drawImage(c, 0, 0); q.fillStyle = '#f3e2c4'; q.fillRect(0, 74, 1024, 92); q.fillStyle = '#7e2712'; q.fillRect(0, 64, 1024, 8); q.fillRect(0, 168, 1024, 8); for (let i = 0; i < 8; i++) { q.save(); q.translate(i * 128 + 22, 78); if (i % 2) { q.fillStyle = '#a5341a'; q.beginPath(); for (let j = 0; j < 4; j++) { q.lineTo(j * 24, 76); q.lineTo(j * 24 + 12, 8); } q.lineTo(84, 76); q.fill(); } else pintura(q, simbolo, 84, { margem: 0 }); q.restore(); }
  const tex = s => { const t = new T.CanvasTexture(s); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.anisotropy = 4; return t; }, cru = tex(c), feito = tex(pronto), mat = new T.MeshLambertMaterial({ map: cru, color: '#8f7a66', side: T.DoubleSide }), m = new T.Mesh(geoPote(forma, k, 36), mat); m.castShadow = true;
  m.userData = { mudar(f) { m.geometry.dispose(); m.geometry = geoPote(f, k, 36); }, queimar(v) { mat.color.set('#8f7a66').lerp(new T.Color('#e08a56'), v); }, enfeitar() { mat.map = feito; mat.needsUpdate = true; }, esvaziar() { cru.dispose(); feito.dispose(); mat.dispose(); m.geometry.dispose(); } }; return m;
}

// ---------- tecido listrado, com o símbolo do povo
let pano = null; function texturaDoPano(pintar) {
  if (pano) return pano; const c = document.createElement('canvas'); c.width = 384; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#e6d3ae'; g.fillRect(0, 0, 384, 512); [['#7e2712', 0, 44], ['#d08a22', 52, 12], ['#33211c', 72, 8], ['#a5341a', 372, 26], ['#d08a22', 406, 12], ['#7e2712', 430, 82]].forEach(([k, y, h]) => { g.fillStyle = k; g.fillRect(0, y, 384, h); }); for (let i = 0; i < 12; i++) { g.fillStyle = '#fdf1da'; g.beginPath(); g.moveTo(i * 32, 40); g.lineTo(i * 32 + 16, 6); g.lineTo(i * 32 + 32, 40); g.fill(); }
  g.save(); g.translate(56, 88); pintar(g, 272); g.restore(); g.globalAlpha = .13; g.fillStyle = '#000'; for (let y = 0; y < 512; y += 4) g.fillRect(0, y, 384, 1.500); for (let x = 0; x < 384; x += 4) g.fillRect(x, 0, 1.200, 512); pano = new T.CanvasTexture(c); pano.colorSpace = T.SRGBColorSpace; pano.anisotropy = 4; return pano;
}
const panoDe = (l, a, pintar) => { const m = new T.Mesh(new T.PlaneGeometry(l, a, 8, 8), new T.MeshLambertMaterial({ map: texturaDoPano(pintar), side: T.DoubleSide })); m.castShadow = m.receiveShadow = true; return m; };

// ---------- o que se leva na mão durante as trocas
export function itemNaMao(id, forma, simbolo, pintura, pintar, face) {
  if (id === 'pote') { const m = potePintado(forma, simbolo, pintura, .42); m.userData.queimar(1); m.userData.enfeitar(); m.castShadow = false; m.position.y = -.1; const g = new T.Group(); g.add(m); return g; }
  // uma bolsa de couro aberta e três moedas à vista
  if (id === 'moedas') { const g = new T.Group(), b = malha([peca(new T.SphereGeometry(.13, 16, 12), '#8a5a38', { p: [0, -.05, 0], s: [1, .82, .85] }), peca(new T.TorusGeometry(.075, .02, 8, 18).rotateX(Math.PI / 2), '#5f3b22', { p: [0, .06, 0] })]); b.castShadow = false; g.add(b); [[10, -.1, .12, .06, .075, -.3], [0, .02, .17, .05, .075, .1], [1, .13, .11, .07, .056, .35]].forEach(([v, x, y, z, r, a]) => { const t = new T.CanvasTexture(face(v)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; for (const f of [0, -.008]) { const m = new T.Mesh(new T.PlaneGeometry(r * 2, r * 2), new T.MeshLambertMaterial({ map: t, alphaTest: .5, side: T.DoubleSide, color: f ? '#6b4630' : '#ffffff' })); m.position.set(x - f * .5, y, z + f); m.rotation.set(-.25, 0, a); g.add(m); } }); return g; }
  const g = new T.Group(); if (id === 'tecido') { const r = new T.Mesh(new T.CylinderGeometry(.075, .075, .34, 18, 1, false), new T.MeshLambertMaterial({ map: texturaDoPano(pintar) })); r.rotation.set(0, .4, Math.PI / 2 - .2); g.add(r); return g; }
  const L = id === 'sal' ? [...cesto([0, -.06, 0], .12, []), peca(new T.ConeGeometry(.105, .13, 14), '#fbf8f0', { p: [0, .1, 0], liso: true, var: .02 })] : [[0, 0, 0, .075], [.06, -.04, .04, .05], [-.07, -.03, .02, .045]].map(([x, y, z, s], i) => peca(new T.OctahedronGeometry(s, 0), ['#1d1a24', '#2b2634', '#15131a'][i], { p: [x, y, z], s: [1, 1.7, .55], r: [i, i * 2, .5 * i] })); const m = malha(L); m.castShadow = false; g.add(m); return g;
}

const VISITANTES = { 'Homem da montanha': { pose: 'em pe', tom: 1, roupa: '#6d5a4a', cabelo: 'curto', rosto: 'homem2', pintura: 'faixas', brinco: '#1d1a24' }, 'Mulher do litoral': { tom: 3, roupa: '#5f8a8c', cabelo: 'coque', rosto: 'mulher2', brinco: '#f3ead8', pintura: 'pontos' } };

export function criarAldeia(cena, mundo) {
  const camp = criarVale(cena, mundo), oficinas = new T.Group(), marcasG = new T.Group(), trilhas = new T.Group(), precosG = new T.Group(); cena.add(oficinas, marcasG, trilhas, precosG); const V = criarVisoes(cena, mundo), antes = camp.atualizar, lugares = {}, solidos = []; camp.visoes = V; camp.lugares = lugares; camp.forno = v => [...brasas, ...fumaca].forEach(b => { b.visible = v; });
  camp.roca.crescer(0); camp.bravo.crescer(0); camp.covas.forEach(c => c.limpar());
  const solido = (x, z, r) => { const o = { x, z, r }; solidos.push(o); mundo.obstaculos.push(o); return o; }, brasas = [], fumaca = [], ficam = [];
  const visitas = Object.entries(VISITANTES).map(([nome, cfg]) => { const m = pessoa(cfg); Object.assign(m.userData, { nome, ob: { x: 999, z: 999, r: .42 } }); m.visible = false; cena.add(m); mundo.obstaculos.push(m.userData.ob); camp.todos.push(m); return m; });

  // cada oficina é montada em volta de um ponto; "frente" é o lado voltado para a área coletiva
  function sitio(x, z, giro) { const y = altura(x, z), c = Math.cos(giro), s = Math.sin(giro), no = (a, b) => [x + a * c + b * s, z - a * s + b * c]; return { x, z, giro, no, Q: (a, h, b) => { const [X, Z] = no(a, b); return [X - x, altura(X, Z) - y + h, Z - z]; }, ob: (a, b, r) => solido(...no(a, b), r) }; }
  const cobertura = (S, L, a0, a1, b0, b1, hf, ht) => { for (const [a, b, h] of [[a0, b0, ht], [a1, b0, ht], [a0, b1, hf], [a1, b1, hf]]) L.push(haste(S.Q(a, -.2, b), S.Q(a, h, b), .05, .04, GALHO, 7)); for (const [b, h] of [[b0, ht], [b1, hf]]) L.push(haste(S.Q(a0 - .15, h, b), S.Q(a1 + .15, h, b), .038, .034, '#8a6a4e', 6)); const n = 11; for (let i = 0; i < n; i++) { const a = a0 - .2 + (a1 - a0 + .4) * i / (n - 1); L.push(haste(S.Q(a, ht + .1, b0 - .25), S.Q(a, hf + .02, b1 + .3), .095, .07, ['#c39a4e', '#d3ad62', '#b58d45'][i % 3], 5, { tex: 'palha' })); } };
  const MONTA = {
    olaria(S, G) {
      const L = [], { Q } = S, F = Q(-1, 0, -.75), giro = [0, S.giro, 0]; S.ob(-1, -.75, .95); S.ob(.75, .1, .45); S.ob(1.55, -1.1, .3);
      L.push(peca(new T.SphereGeometry(.86, 22, 12, 0, TAU, 0, 1.45), '#b5764a', { p: [F[0], F[1] - .02, F[2]], s: [1, 1.28, 1], ...O2('terra'), var: 0 }), peca(new T.CylinderGeometry(.17, .24, .34, 14, 1, true), '#a0623c', { p: [F[0], F[1] + 1.16, F[2]], ...O2('terra') }), peca(new T.CylinderGeometry(.15, .15, .02, 12), '#1d100b', { p: [F[0], F[1] + 1.27, F[2]], liso: true })); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; if (Math.cos(a) > .86) continue; L.push(rocha(Q(-1 + Math.sin(a) * .88, .05, -.75 + Math.cos(a) * .88), [.2, .15, .16], ['#8f8274', '#a39080', '#7f7266'][i % 3], i + 2)); }
      L.push(peca(new T.CylinderGeometry(.33, .37, .46, 18, 1, true).rotateX(Math.PI / 2), '#a8683f', { p: Q(-1, .16, -.02), r: giro, ...O2('terra'), var: 0 }), peca(new T.TorusGeometry(.31, .065, 8, 24), '#9a5a36', { p: Q(-1, .16, .2), r: giro, ...O2('terra') }), peca(new T.CircleGeometry(.29, 20), '#1a0d08', { p: Q(-1, .16, .17), r: giro, liso: true, var: 0 })); const br = new T.Mesh(new T.PlaneGeometry(.62, .5), new T.MeshBasicMaterial({ map: mancha('255,120,30'), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); br.position.set(...Q(-1, .15, .185)); br.rotation.y = S.giro; br.renderOrder = 3; G.add(br); brasas.push(br);
      for (let i = 0; i < 4; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('225,220,214', .1), transparent: true, opacity: 0, depthWrite: false })); s.renderOrder = 5; s.userData = { i, x: F[0], y: F[1] + 1.35, z: F[2] }; G.add(s); fumaca.push(s); }
      cobertura(S, L, .1, 1.75, -1.35, .5, 1.72, 2.02); L.push(rocha(Q(.75, .2, .1), [.42, .32, .34], '#a5988a', 8)); lugares.bancada = Q(.75, .5, .1).map((v, i) => v + [S.x, altura(S.x, S.z), S.z][i]);
      for (let i = 0; i < 5; i++) L.push(potinho(Q([1.5, 1.2, 1.62, 1.35, 1.7][i], 0, [-1.1, -1.2, -.72, -.82, -.35][i]), [AGUA, PANELA, TIGELA, AGUA, PANELA][i], [.95, .8, .8, .6, .62][i], i)); for (let i = 0; i < 6; i++) { const n = i < 3 ? 0 : i < 5 ? 1 : 2, k = i - [0, 3, 5][n]; L.push(haste(Q(-1.95 + k * .17 + n * .08, .08 + n * .14, .4), Q(-1.9 + k * .17 + n * .08, .08 + n * .14, 1.25), .08, .07, LENHA[i % 3], 8)); }
      L.push(bola(Q(.15, .1, .95), .3, '#9a6a48', [1.2, .5, 1], 1, { tex: 'terra' }), bola(Q(.42, .06, 1.1), .16, '#8a5c3c', [1.2, .5, 1], 1, { tex: 'terra' })); G.add(malha(L)); lugares.olaria = { ...ponto(S, .75, 1.55), foco: ponto(S, .75, .1), mestre: ponto(S, .75, -.75) };
    },
    tear(S, G, pintar) {
      const L = [], { Q } = S; S.ob(-.75, -.4, .35); S.ob(0, -.4, .4); S.ob(.75, -.4, .35); S.ob(1.65, .2, .3); cobertura(S, L, -1.3, 1.3, -1.2, .75, 1.95, 2.25);
      for (const a of [-.8, .8]) L.push(haste(Q(a, -.2, -.4), Q(a, 1.8, -.4), .052, .044, '#6b4f3a', 8)); L.push(haste(Q(-.95, 1.68, -.4), Q(.95, 1.68, -.4), .05, .046, '#7d5f48', 8), haste(Q(-.85, .95, -.34), Q(.85, .95, -.34), .026, .024, '#9b7d5c', 6)); for (let i = 0; i < 17; i++) { const a = -.6 + i * .075; L.push(haste(Q(a, .3, -.4), Q(a, 1.66, -.4), .0065, .0065, '#efe2c8', 3, { tex: 'fios' })); if (i % 2 === 0) L.push(bola(Q(a, .25, -.4), .052, '#a58a70', [1, 1.2, 1], 0, { tex: 'rocha' })); }
      const T1 = panoDe(1.24, .82, pintar); T1.position.set(...Q(0, 1.24, -.385)); T1.rotation.y = S.giro; G.add(T1); const T2 = panoDe(.62, .84, pintar); T2.position.set(...Q(1.7, .86, .2)); T2.rotation.y = S.giro - .9; G.add(T2); L.push(haste(Q(1.5, -.2, -.05), Q(1.5, 1.34, -.05), .035, .03, GALHO, 6), haste(Q(1.9, -.2, .45), Q(1.9, 1.34, .45), .035, .03, GALHO, 6), haste(Q(1.45, 1.3, -.1), Q(1.95, 1.3, .5), .024, .022, '#8a6a4e', 6));
      L.push(couroNoChao(Q(0, .05, .55), .5, '#b07a48', 4)); const w = Q(-1.05, 0, .6); L.push(...cesto(w, .24, ['#efe2c8', '#a5341a', '#d9b24f', '#efe2c8', '#5b412d']), ...cesto(Q(-.6, 0, 1.05), .17, ['#efe2c8', '#d9c7a0', '#efe2c8'])); G.add(malha(L)); lugares.tear = { ...ponto(S, 0, 1.75), foco: ponto(S, 0, -.4), mestre: ponto(S, .15, .5) };
    },
    celeiro(S, G) {
      const L = [], { Q } = S, C = Q(0, 0, -.35), y = C[1] + .42; S.ob(0, -.35, 1.35); S.ob(1.5, .7, .35); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; L.push(rocha(Q(Math.sin(a) * .95, .14, -.35 + Math.cos(a) * .95), [.24, .38, .22], ['#8f8274', '#a39080', '#7f7266'][i % 3], i + 5)); }
      const cx = (r1, r2, h, yy, cor, tex) => L.push(peca(new T.CylinderGeometry(r1, r2, h, 28, 2), cor, { p: [C[0], yy, C[2]], ...O2(tex), var: 0 })); cx(1.24, 1.24, .1, y, '#8a6a4e', 'casca'); cx(1.06, 1.16, 1.5, y + .8, '#c69a6c', 'terra'); for (const h of [.35, 1.3]) L.push(peca(new T.TorusGeometry(1.135 - h * .055, .035, 7, 30).rotateX(Math.PI / 2), '#a5784c', { p: [C[0], y + h, C[2]], ...O2('palha') }));
      for (const [r, h, yy, k] of [[1.55, 1.05, y + 1.4, '#b98f45'], [1.2, 1, y + 1.78, '#cba255'], [.8, .85, y + 2.16, '#d9b468']]) { const g = cone(r, h, yy, k, 'palha', 26); g.translate(C[0], 0, C[2]); L.push(g); } for (let i = 0; i < 54; i++) { const a = i / 54 * TAU, q = r => [C[0] + Math.sin(a) * r, C[2] + Math.cos(a) * r], [x1, z1] = q(1.33), [x2, z2] = q(1.6 + .04 * Math.sin(i * 5)); L.push(haste([x1, y + 1.62, z1], [x2, y + 1.3 - .06 * Math.abs(Math.sin(i * 3)), z2], .06, .026, ['#c39a4e', '#d3ad62', '#b58d45'][i % 3], 4, { tex: 'palha' })); }
      const pt = Q(0, 0, .76); L.push(peca(new T.BoxGeometry(.52, .62, .08), '#5b3f2a', { p: [pt[0], y + .98, pt[2]], r: [0, S.giro, 0], ...O2('casca') }), haste([pt[0], y + 1, pt[2]], [pt[0] + .001, y + 1.02, pt[2] + .001], .06, .06, '#d08a22', 8)); const E = []; for (const a of [-.2, .2]) E.push(haste(Q(a, -.05, 1.5), Q(a, 1.2, .86), .035, .03, GALHO, 6)); for (let i = 0; i < 4; i++) { const t = i / 4 + .12; E.push(haste(Q(-.24, -.05 + 1.25 * t, 1.5 - .64 * t), Q(.24, -.05 + 1.25 * t, 1.5 - .64 * t), .026, .024, '#9b7d5c', 5)); }
      const O = ['#d9b24f', '#e2c163', '#c99f3f', '#d9b24f', '#e2c163']; L.push(...cesto(Q(1.5, 0, .5), .27, O), ...cesto(Q(1.05, 0, 1.15), .24, O), ...cesto(Q(1.65, 0, 1.1), .21, O), ...cesto(Q(-1.35, 0, .85), .25, O)); const escada = malha(E); G.add(malha(L), escada); lugares.celeiro = { ...ponto(S, .1, 2.6), foco: ponto(S, 0, -.2), mestre: ponto(S, -1, 1.5), giro: S.giro, escada, pe: Q(0, -.05, 1.5), piso: altura(S.x, S.z) + y, em: (a, h, b) => Q(a, h, b).map((v, i) => v + [S.x, altura(S.x, S.z), S.z][i]) };
    },
    feira(S, G, pintar) {
      const L = [], { Q } = S; [[-1.1, -.55, '#94623a', 2], [1.05, -.6, '#b07a48', 5], [0, .95, '#a5713f', 7]].forEach(([a, b, c, i]) => L.push(couroNoChao(Q(a, .05, b), .78, c, i))); S.ob(-1.1, -.55, .55); S.ob(1.05, -.6, .55);
      for (let i = 0; i < 9; i++) { const a = i * 2.4, d = .13 * Math.sqrt(i) * 1.25, q = Q(-1.1 + Math.cos(a) * d, .1, -.55 + Math.sin(a) * d); L.push(peca(new T.OctahedronGeometry(.07 + .02 * (i % 3), 0), ['#1d1a24', '#2b2634', '#15131a'][i % 3], { p: q, s: [1, 1.5, .6], r: [i, i * 2, 1.2] })); }
      for (const [a, b, r, h] of [[.8, -.75, .16, .3], [1.2, -.85, .13, .24], [1.05, -.42, .14, .26]]) L.push(peca(new T.ConeGeometry(r, h, 16), '#fbf8f0', { p: Q(a, h / 2 + .04, b), liso: true, var: .02 })); for (let i = 0; i < 8; i++) L.push(bola(Q(1.35 + .1 * (i % 3), .09, -.5 + .1 * Math.floor(i / 3)), .042, ['#f3ead8', '#e2b9a0', '#d8cbb0'][i % 3], [1.3, .7, 1], 0));
      L.push(potinho(Q(-.3, .04, .9), PANELA, .5, 1), potinho(Q(.12, .04, 1.1), AGUA, .55, 3), ...cesto(Q(.4, .03, .75), .16, 'graos'));
      for (const [a, b, i] of [[-1.85, -1.2, 0], [1.85, -1.2, 1]]) { L.push(haste(Q(a, -.2, b), Q(a, 2.7, b), .05, .035, GALHO, 7)); S.ob(a, b, .2); const f = panoDe(.5, .72, pintar); f.position.set(...Q(a + (i ? -.28 : .28), 2.25, b)); f.rotation.y = S.giro; G.add(f); } L.push(haste(Q(-1.9, 2.62, -1.2), Q(1.9, 2.62, -1.2), .02, .018, '#d9c7a0', 5)); G.add(malha(L));
      lugares.feira = { ...ponto(S, 0, 2.2), foco: ponto(S, 0, -.6), montanha: ponto(S, -1.1, -1.5), litoral: ponto(S, 1.05, -1.5), placa: { ...ponto(S, 0, -1.17), frente: ponto(S, 0, 2), giro: S.giro } };
    }
  };
  const ponto = (S, a, b) => { const [x, z] = S.no(a, b); return { x, z }; };
  // ponto livre em volta de "o", de preferência do lado de "para"
  const vaga = (o, d, para) => { const u = Math.atan2(para.x - o.x, para.z - o.z); let m = null, nota = -9; for (let i = 0; i < 18; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .35, x = o.x + Math.sin(u + g) * d, z = o.z + Math.cos(u + g) * d, f = Math.min(1.3, ...mundo.obstaculos.filter(q => q.r > 0).map(q => Math.hypot(x - q.x, z - q.z) - q.r)) - Math.abs(g) * .1; if (f > nota) { nota = f; m = { x, z }; } } return m; };

  Object.assign(camp, {
    vaga,
    // caminhos batidos da área coletiva até cada construção
    abrirCaminhos(lista) { trilhas.clear(); const c = camp.praca; lista.filter(p => p.t !== 'praca').forEach((p, i) => { const { x, z } = noMundo(camp.terra, p.c, p.l), d = Math.hypot(x - c.x, z - c.z), q = d - 1.7, ux = (x - c.x) / d, uz = (z - c.z) / d; if (q < 2.2) return; const k = i % 2 ? .5 : -.5; trilhas.add(faixa([[c.x + ux * 1.6, c.z + uz * 1.6], [c.x + ux * d * .5 - uz * k, c.z + uz * d * .5 + ux * k], [c.x + ux * q, c.z + uz * q]], .9, '#c79a68', .72)); }); },
    // cria as oficinas no lugar que a dupla marcou; devolve a lista com erguer(k)
    montarOficinas(terra, novas, pintar) {
      oficinas.children.forEach(G => G.traverse(m => m.geometry?.dispose())); oficinas.clear(); solidos.forEach(o => o.r = 0); solidos.length = brasas.length = fumaca.length = 0; const c = camp.praca;
      return novas.map(n => { const { x, z } = noMundo(terra, n.c, n.l), G = new T.Group(), S = sitio(x, z, Math.atan2(c.x - x, c.z - z)); G.position.set(x, altura(x, z), z); MONTA[n.t](S, G, pintar); mundo.capinar(x, z, 2.5); oficinas.add(G); const erguer = k => { G.visible = k > .01; const e = k >= 1 ? 1 : 1 - Math.cos(k * 8) * (1 - k) ** 2; G.scale.set(1, Math.max(.01, e), 1); }; erguer(0); return { ...n, x, z, erguer, cair(k) { G.visible = k < .97; G.scale.y = Math.max(.01, 1 - k); } }; });
    },
    // duas pessoas que continuam na roça enquanto outras aprendem um ofício; sem lista, elas saem de cena
    lavradores(lista) {
      if (!lista) { ficam.forEach(m => { cena.remove(m); camp.todos.splice(camp.todos.indexOf(m), 1); mundo.obstaculos.splice(mundo.obstaculos.indexOf(m.userData.ob), 1); }); ficam.length = 0; return ficam; }
      lista.forEach(([x, z], i) => { const m = pessoa([{ pose: 'em pe', tom: 2, roupa: '#8a6a3a', cabelo: 'curto', pintura: 'testa' }, { pose: 'em pe', tom: 0, roupa: '#9a5a34', cabelo: 'coque', rosto: 'mulher3', brinco: '#d9b24f', mulher: true }][i]); Object.assign(m.userData, { nome: 'Da roça ' + (i + 1), ob: { x, z, r: .42 } }); m.position.set(...P(x, z)); cena.add(m); mundo.obstaculos.push(m.userData.ob); camp.todos.push(m); ficam.push(m); }); return ficam;
    },
    // cada pessoa no lugar do seu ofício
    aoTrabalho() {
      const L = lugares, v = (n, p, foco) => camp.mudar(camp.quem(n), p.x, p.z, [foco.x, foco.z]); v('Mãe', L.olaria.mestre, L.olaria); v('Mulher do grupo', L.tear.mestre, L.tear); v('Caçador', L.celeiro.mestre, camp.praca); const j = vaga(L.feira, 1.9, camp.praca); v('Jovem', j, L.feira);
      visitas.forEach((m, i) => { const p = L.feira[i ? 'litoral' : 'montanha']; m.visible = true; m.position.set(...P(p.x, p.z)); m.rotation.y = Math.atan2(L.feira.x - p.x, L.feira.z - p.z); m.userData.olharBase = m.rotation.y; Object.assign(m.userData.ob, { x: p.x, z: p.z }); });
    },
    // um couro com os preços, pendurado na corda do lugar das trocas. Dá para ler dos dois lados
    porPrecos(desenho) {
      precosG.traverse(m => { m.geometry?.dispose(); m.material?.map?.dispose(); }); precosG.clear(); const P0 = lugares.feira?.placa; if (!P0) return; const t = new T.CanvasTexture(desenho), y = altura(P0.x, P0.z), c = Math.cos(P0.giro), s = Math.sin(P0.giro); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
      const F = new T.PlaneGeometry(1.72, 1.053), K = new T.MeshLambertMaterial({ map: t, alphaTest: .5 }), lado = v => { const m = new T.Mesh(F, K); m.position.set(P0.x, y + 1.9, P0.z); m.rotation.y = P0.giro + v; m.castShadow = true; return m; }; precosG.add(lado(0), lado(Math.PI), malha([-.6, .6].map(a => haste([P0.x + a * c, y + 2.36, P0.z - a * s], [P0.x + a * c, y + 2.66, P0.z - a * s], .012, .012, '#5f3b22', 5))));
    },
    // três marcas que mostram como as pessoas convivem
    marcar() {
      marcasG.clear(); const c = camp.praca, D = [], partes = camp.partes, roca = partes.find(p => p.t === 'roca'), F = camp.campos()[0], a = camp.fonte;
      F.t.m.count = 20; const cab = criarCabra('#c4ad8c', '#7a5a40', .95); cab.position.set(...P(F.x + .4, F.z + .3)); cab.rotation.y = 2.2; cab.userData.cab.rotation.x = 1.7; const cb2 = criarCabra('#a07c5a', '#4a3222', .85); cb2.position.set(...P(F.x - .9, F.z - .5)); cb2.rotation.y = -.7; cb2.userData.cab.rotation.x = 1.72; const bichos = new T.Group(); bichos.add(cab, cb2); for (let i = 0; i < 16; i++) { const g = i * 2.4, d = .4 * Math.sqrt(i); D.push(haste(P(F.x + Math.cos(g) * d, F.z + Math.sin(g) * d, .05), P(F.x + Math.cos(g) * d + .3 * Math.cos(g * 2), F.z + Math.sin(g) * d + .3 * Math.sin(g * 2), .08), .014, .008, ['#c9b06a', '#a9954f'][i % 2], 4)); }
      // cerca que fecha o caminho da água, do lado de quem chega
      const cz = [], ux = Math.sign(c.x - a.x) || 0, d = Math.hypot(c.x - a.x, c.z - a.z) || 1, dx = (c.x - a.x) / d, dz = (c.z - a.z) / d, ax = a.x + dx * 1.95, az = a.z + dz * 1.95, est = []; for (let i = -4; i <= 4; i++) est.push([ax - dz * i * .62 - dx * i * i * .045, az + dx * i * .62 - dz * i * i * .045]); est.forEach(([x, z], i) => { cz.push(haste(P(x, z, -.2), P(x, z, 1.12 + .06 * (i % 3)), .05, .038, ['#7d5f48', '#8f6f55', '#6b4f3a'][i % 3], 7)); if (i) for (const h of [.4, .72, 1]) cz.push(haste(P(...est[i - 1], h + .03 * (i % 2)), P(x, z, h - .02 * (i % 2)), .028, .024, '#8a6a4e', 5)); }); const cercaM = malha(cz), obCerca = est.map(([x, z]) => solido(x, z, .3)); [[.7, 1.1], [-.2, 1.35], [1.3, .9]].forEach(([p, q], i) => D.push(potinho(P(ax - dz * p + dx * q, az + dx * p + dz * q), AGUA, .62 - i * .06, i)));
      // uma casa cresce e acumula potes: a que tem a porta mais à vista
      const G = mundo.obstaculos.filter(o => o.r >= .9 && o.r < 3), frente = q => { const d = Math.hypot(c.x - q.x, c.z - q.z); return Math.min(...[2.6, 4, 5.4].flatMap(k => G.filter(o => Math.hypot(o.x - q.x, o.z - q.z) > .7).map(o => Math.hypot(q.x + (c.x - q.x) / d * k - o.x, q.z + (c.z - q.z) / d * k - o.z) - o.r))); }, casa = partes.filter(p => p.t === 'casa').sort((p, q) => frente(q) - frente(p))[0], gi = Math.atan2(c.x - casa.x, c.z - casa.z), S = sitio(casa.x, casa.z, gi), rel = p => p.map((v, i) => v + [casa.x, altura(casa.x, casa.z), casa.z][i]); casa.crescer(1.3); const obCasa = solido(casa.x, casa.z, 1.72), riqueza = [];
      [[1.15, 2.15, 1], [1.5, 1.85, .8], [.95, 2.5, .7], [-1.15, 2.15, .95], [-1.5, 1.9, .75], [-.95, 2.5, .62], [1.35, 2.5, .55]].forEach(([p, q, k], i) => riqueza.push(potinho(rel(S.Q(p, 0, q)), [AGUA, PANELA, AGUA][i % 3], k, i))); riqueza.push(...cesto(rel(S.Q(-1.4, 0, 2.55)), .24, ['#d9b24f', '#e2c163', '#c99f3f', '#d9b24f'])); const rico = malha(riqueza); S.ob(1.2, 2.2, .5); S.ob(-1.2, 2.2, .5);
      const fixo = malha(D), depois = new T.Group(); depois.visible = true; marcasG.add(bichos, fixo, cercaM, rico, depois); lugares.casaMaior = { x: casa.x, z: casa.z };
      const pc = ponto(S, 0, 2.6); camp.marcas = { cabras: { x: F.x, z: F.z, h: 1.4, ...(roca ? {} : {}) }, agua: { x: ax + dx * .5, z: az + dz * .5, h: 1.5 }, casa: { ...pc, h: 2.2 } };
      // devolve o que entrou no cenário, para a dupla poder fazer aos poucos
      camp.cercaAgua = cercaM; camp.combinar = (id, i) => { let novo = null;
        if (id === 'cabras') { bichos.visible = false; F.t.m.count = F.t.total; F.t.crescer(.55); if (i) { const L = [], R = 2.15; for (let j = 0; j < 16; j++) { const g = j / 16 * TAU, q = [F.x + Math.sin(g) * R, F.z + Math.cos(g) * R], g2 = (j + 1) / 16 * TAU, w = [F.x + Math.sin(g2) * R, F.z + Math.cos(g2) * R]; L.push(haste(P(...q, -.15), P(...q, .75), .04, .032, GALHO, 6)); if (j !== 7) for (const h of [.35, .62]) L.push(haste(P(...q, h), P(...w, h), .022, .02, '#8a6a4e', 5)); } depois.add(novo = malha(L)); } }
        if (id === 'agua') { cercaM.visible = false; obCerca.forEach(o => o.r = 0); const L = []; if (i) for (let j = 0; j < 6; j++) L.push(rocha(P(ax + dx * (j * .62 - .9), az + dz * (j * .62 - .9), .05), [.24, .1, .2], ['#b5aa9a', '#8f8274'][j % 2], j + 3)); else for (let j = 0; j < 9; j++) { const n = j < 4 ? 0 : j < 7 ? 1 : 2, k = j - [0, 4, 7][n]; L.push(haste(P(ax - dz * 2.9 + dx * (k * .2 + n * .1), az + dx * 2.9 + dz * (k * .2 + n * .1), .07 + n * .13), P(ax - dz * 3.8 + dx * (k * .2 + n * .1), az + dx * 3.8 + dz * (k * .2 + n * .1), .07 + n * .13), .05, .045, LENHA[j % 3], 7)); } depois.add(novo = malha(L)); }
        if (id === 'casa') { rico.visible = false; const L = [], Z = lugares.celeiro, H = sitio(Z.foco.x, Z.foco.z, Math.atan2(c.x - Z.foco.x, c.z - Z.foco.z)), y0 = altura(H.x, H.z), r2 = p => [p[0] + H.x, p[1] + y0, p[2] + H.z]; for (let j = 0; j < 6; j++) L.push(potinho(r2(H.Q(-1.75 - .35 * (j % 2), 0, .35 + j * .32)), [AGUA, PANELA][j % 2], .62 + .08 * (j % 3), j)); if (i) { L.push(peca(new T.BoxGeometry(.6, .42, .06), '#c98a55', { p: r2(H.Q(1.95, .72, .1)), r: [-.25, H.giro, 0], ...O2('terra') }), haste(r2(H.Q(1.95, -.1, .02)), r2(H.Q(1.95, .6, .05)), .05, .04, GALHO, 7)); for (let j = 0; j < 12; j++) L.push(bola(r2(H.Q(1.75 + .13 * (j % 4), .84 - .11 * Math.floor(j / 4), .16 + .03 * Math.floor(j / 4))), .02, '#5a2f1a', [1, 1, .5], 0)); } else for (let j = 0; j < 5; j++) L.push(haste(r2(H.Q(1.8 + j * .1, -.1, .1)), r2(H.Q(1.8 + j * .1, .8 + .1 * j, .1)), .028, .024, ['#a5341a', '#d08a22', '#33211c', '#1f6f63', '#7a2f6a'][j], 6)); depois.add(novo = malha(L)); }
        return novo;
      };
      return camp.marcas;
    }
  });
  camp.atualizar = function (dt, t, jog, atento, cam) {
    // quem conversa vira o corpo para a dupla, e depois volta ao que fazia
    for (const g of camp.todos) { const u = g.userData; if (g === camp.anciao || !g.visible || u.olharBase === undefined) continue; const alvo = atento === g ? Math.atan2(jog.x - g.position.x, jog.z - g.position.z) : u.olharBase, d = Math.atan2(Math.sin(alvo - g.rotation.y), Math.cos(alvo - g.rotation.y)); if (Math.abs(d) > .02) g.rotation.y += d * Math.min(1, dt * 3.2); }
    antes.call(this, dt, t, jog, atento, cam); V.atualizar(dt, t); brasas.forEach(b => { b.material.opacity = .75 + .2 * Math.sin(t * 6) + .1 * Math.sin(t * 17); });
    fumaca.forEach(s => { const u = s.userData, f = (t * .16 + u.i / 4) % 1; s.position.set(u.x + .5 * f + .12 * Math.sin(t + u.i), u.y + f * 2.6, u.z + .1 * Math.sin(t * .7 + u.i * 2)); s.scale.setScalar(.35 + f * 1.5); s.material.opacity = .34 * Math.min(1, f * 5) * (1 - f); });
  };
  return camp;
}
