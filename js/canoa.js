// A canoa: o modelo, o trabalho na beira do rio (Jornada 6) e a pintura da proa.
// Serve também à viagem da Jornada 7.
import * as T from '../vendor/three.min.js';
import { peca, haste, bola, altura, rioZ, suave } from './mundo.js';
import { tubo } from './figuras.js';
import { mancha } from './texturas.js';
import { cesto, malha } from './parada.js';
import { rocha, labareda, LENHA } from './gente.js';
import { som } from './som.js';
import { ui } from './interface.js';

const { el } = ui, O2 = tex => ({ tex, liso: true }), L = 5.6, W = .52, H = .5, TAU = Math.PI * 2;
export const TINTAS = ['#a5341a', '#e0a02c', '#2a1a15'], FAIXAS = ['ondas', 'pontas', 'escamas'];

// ---------- o casco: a proa fica no lado +z. "fundo" é quanto já foi escavado; "ponta" é quanto as pontas já foram afinadas
const largura = (u, p) => W * (1 - .6 * p * suave(.5, 1, Math.abs(u)) ** 1.4), borda = (u, p) => .24 * p * Math.abs(u) ** 3, baixo = (u, p) => H * (1 - .5 * p * suave(.5, 1, Math.abs(u)));
function grade(nu, nv, f, fechar) {
  const pos = [], ix = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) pos.push(...f(i / nu * 2 - 1, j / nv)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  if (fechar) for (const i of [0, nu]) { const k = pos.length / 3, u = i / nu * 2 - 1; for (let j = 0; j <= nv; j++) pos.push(...f(u, j / nv)); for (let j = 1; j < nv; j++) i ? ix.push(k, k + j, k + j + 1) : ix.push(k, k + j + 1, k + j); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
// v vai de uma borda à outra, passando por baixo
const fora = (p, folga = 0) => (u, v) => { const a = v * Math.PI, w = largura(u, p) + folga; return [Math.cos(a) * w, borda(u, p) - Math.sin(a) ** .8 * (baixo(u, p) + folga), u * L / 2]; };
const dentro = (p, fundo) => (u, v) => { const w = largura(u, p), e = Math.min(.075, w * .2), s = 1 - suave(.7, .84, Math.abs(u)), n = (v - .06) / .88, y = borda(u, p); if (n <= 0 || n >= 1) return [(n <= 0 ? 1 : -1) * w * (n < 0 || n > 1 ? 1 : 1 - e / w), y + .002, u * L / 2]; const a = n * Math.PI; return [Math.cos(a) * (w - e), y + .002 - Math.sin(a) ** .62 * (baixo(u, p) - .09) * fundo * s, u * L / 2]; };
export function casco({ fundo = 1, ponta = 1, cor = '#8a5f3e', miolo = '#a97c4e' } = {}) {
  const g = peca(grade(44, 22, (u, v) => dentro(ponta, fundo)(u, v)), miolo, { ...O2('fios'), var: 0 }), gp = g.attributes.position, gc = g.attributes.color; for (let i = 0; i < gp.count; i++) { const u = gp.getZ(i) / (L / 2), k = 1 - .62 * suave(.02, .4, borda(u, ponta) - gp.getY(i)); gc.setXYZ(i, gc.getX(i) * k, gc.getY(i) * k, gc.getZ(i) * k); }
  const l = [peca(grade(44, 18, (u, v) => fora(ponta)(-u, v), true), cor, { ...O2(ponta > .5 ? 'fios' : 'casca'), var: 0 }), g];
  if (ponta > .5) for (const u of [-.42, .3]) { const w = largura(u, ponta) - .05; l.push(peca(new T.BoxGeometry(w * 2, .045, .24), '#7a5236', { p: [0, -.1, u * L / 2], ...O2('casca') })); }
  return malha(l);
}

// ---------- a pintura: uma faixa de cada lado, com o símbolo do povo na proa e na popa
function telaDaFaixa(pintar, tinta, faixa) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 192; const g = c.getContext('2d'), cor = TINTAS[tinta]; g.fillStyle = '#f1dfba'; g.globalAlpha = .95; g.fillRect(0, 10, 2048, 172); g.globalAlpha = 1; g.fillStyle = cor; g.fillRect(0, 10, 2048, 16); g.fillRect(0, 166, 2048, 16); g.save(); g.beginPath(); g.rect(330, 26, 1388, 140); g.clip(); g.strokeStyle = cor; g.lineCap = g.lineJoin = 'round';
  if (faixa === 0) for (const y of [58, 96, 134]) { g.lineWidth = 13; g.beginPath(); for (let x = 320; x < 1730; x += 8) g.lineTo(x, y + 13 * Math.sin((x - 320) / 27)); g.stroke(); }
  else if (faixa === 1) for (let x = 330; x < 1720; x += 87) { g.beginPath(); g.moveTo(x, 158); g.lineTo(x + 43, 34); g.lineTo(x + 87, 158); g.closePath(); g.fill(); g.fillStyle = '#f1dfba'; g.beginPath(); g.moveTo(x + 26, 150); g.lineTo(x + 43, 98); g.lineTo(x + 61, 150); g.fill(); g.fillStyle = cor; }
  else for (let l = 0; l < 3; l++) for (let x = 300; x < 1760; x += 58) { g.lineWidth = 9; g.beginPath(); g.arc(x + (l % 2) * 29, 26 + l * 47, 27, 0, Math.PI); g.stroke(); }
  g.restore(); for (const x of [176, 1722]) { g.save(); g.translate(x, 21); pintar(g, 150); g.restore(); } g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { g.globalAlpha = .12 + .3 * Math.random(); g.beginPath(); g.ellipse(Math.random() * 2048, Math.random() * 192, 2 + Math.random() * 16, .8 + Math.random() * 1.6, 0, 0, 7); g.fill(); } return c;
}
const telaDaProa = (pintar, tinta) => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#f1dfba'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill(); g.strokeStyle = TINTAS[tinta]; g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 114, 0, 7); g.stroke(); g.translate(46, 46); pintar(g, 164); return c; };
export function montarCanoa({ tinta = 0, faixa = 0, pintar, pintada = true, cor } = {}) {
  const G = new T.Group(), corpo = casco({ cor }), mats = [], tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }, mat = () => { const m = new T.MeshLambertMaterial({ transparent: true, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }); mats.push(m); return m; }, D = new T.Group(); G.add(corpo, D);
  const ml = mat(), mt = mat(); for (const l of [1, -1]) { const f = fora(1, .006), g = grade(40, 5, (u, v) => f(u * .985, l > 0 ? .025 + v * .265 : .975 - v * .265)), uv = []; for (let i = 0; i <= 40; i++) for (let j = 0; j <= 5; j++) uv.push(l > 0 ? 1 - i / 40 : i / 40, 1 - j / 5); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); D.add(new T.Mesh(g, ml)); }
  for (const u of [-.915, .915]) { const m = new T.Mesh(new T.PlaneGeometry(.44, .44).rotateX(-Math.PI / 2), mt); m.position.set(0, borda(u, 1) + .02, u * L / 2); m.rotation.set(-Math.sign(u) * .15, u < 0 ? 0 : 0, 0); D.add(m); }
  // a tampa não aparece: ela só impede que a água do rio seja desenhada dentro do casco
  const tampa = new T.Mesh(grade(30, 1, (u, v) => [(v ? -1 : 1) * (largura(u, 1) - .03), borda(u, 1) - .03, u * L / 2]), new T.MeshBasicMaterial({ colorWrite: false, transparent: true, side: T.DoubleSide })); tampa.renderOrder = -5; G.add(tampa);
  D.children.forEach(m => { m.renderOrder = 1; m.receiveShadow = true; });
  G.userData = { corpo, pintar(t, f) { for (const m of mats) m.map?.dispose(); ml.map = tex(telaDaFaixa(pintar, t, f)); mt.map = tex(telaDaProa(pintar, t)); mats.forEach(m => { m.needsUpdate = true; }); D.visible = true; } }; if (pintada) G.userData.pintar(tinta, faixa); else D.visible = false; return G;
}
export const criarRemo = () => malha([haste([0, -.95, 0], [0, .62, 0], .021, .019, '#8f6f55', 8), haste([-.1, .62, 0], [.1, .62, 0], .02, .02, '#7d5f48', 7), peca(new T.SphereGeometry(1, 14, 12), '#a37a50', { p: [0, -1.13, 0], s: [.095, .32, .018], ...O2('fios') })]);

// ---------- o lugar de trabalho, na beira do rio
export const PORTO = { x: 7.4, z: -22.6 };
export const NA_AGUA = rioZ(PORTO.x) + 5.6;
export function criarEstaleiro(cena, mundo, pintar) {
  const G = new T.Group(), { x: X, z: Z } = PORTO, chao = (x, z, h = 0) => new T.Vector3(x, altura(x, z) + h, z), nivel = () => mundo.rio.position.y, U = {}; cena.add(G); mundo.capinar(X, Z, 5.2); mundo.podar(X, Z, 5.4); mundo.podar(X - 1.5, NA_AGUA, 5.6);
  // três troncos: um torto, um reto e grosso, um rachado
  const T3 = new T.Group(), toco = (l, a, b, r, c) => { for (const [p, q] of [[a, b], [b, a]]) { const d = new T.Vector3(...p).sub(new T.Vector3(...q)).normalize(); l.push(peca(new T.CylinderGeometry(r * .97, r * .97, .02, 24), c, { p: new T.Vector3(...p).addScaledVector(d, .008).toArray(), q: new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d), ...O2('fios') }), peca(new T.TorusGeometry(r * .5, .012, 5, 20), '#8a5f3e', { p: new T.Vector3(...p).addScaledVector(d, .02).toArray(), q: new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), d), liso: true })); } };
  const LUGAR = [-2.5, 0, 2.4].map(x => [X + x, Z + 1.1]), num = (n, [x, z]) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#f3b65c'; g.beginPath(); g.arc(64, 64, 54, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#2a0e10'; g.stroke(); g.fillStyle = '#2a0e10'; g.font = '800 74px Titulo,Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 69); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false })); s.scale.setScalar(.72); s.position.copy(chao(x, z + 3.3, .5)); s.renderOrder = 8; return s; };
  { const [a, b, c] = LUGAR, y = ([x, z]) => altura(x, z), A = new T.Group(), B = new T.Group(), C = new T.Group();
    A.add(malha([peca(tubo([[-2.7, .2, .62], [-1.5, .24, .1], [-.2, .24, -.55], [1.2, .22, -.2], [2.6, .2, .7]], [.27, .25, .23, .2, .15], 14, 26), '#84654a', O2('casca')), haste([-.2, .3, -.6], [-.5, .95, -1.05], .09, .04, '#84654a', 7), peca(new T.CylinderGeometry(.25, .25, .02, 18).rotateZ(Math.PI / 2), '#d0a873', { p: [-2.72, .2, .63], r: [0, .4, 0], ...O2('fios') })])); A.position.set(a[0], y(a), a[1]);
    { const l = [haste([-L / 2, .46, 0], [L / 2, .46, 0], W, W * .97, '#7d5f45', 28)]; toco(l, [-L / 2, .46, 0], [L / 2, .46, 0], W, '#d9b07a'); l.push(haste([1.1, .85, .1], [1.25, 1.15, .22], .1, .085, '#7d5f45', 9), haste([-1.3, .8, -.2], [-1.4, 1.08, -.34], .085, .07, '#7d5f45', 9)); B.add(malha(l)); B.position.set(b[0], y(b), b[1]); }
    { const l = [haste([-2.4, .38, 0], [2.3, .4, 0], .42, .38, '#5f5348', 20)]; toco(l, [-2.4, .38, 0], [2.3, .4, 0], .4, '#8a7a62'); for (const [x, h, z, sx, sy] of [[-1.5, .62, .27, .3, .13], [.2, .6, .29, .42, .12], [1.4, .62, .24, .2, .12]]) l.push(peca(new T.SphereGeometry(1, 14, 10), '#120c09', { p: [x, h, z], s: [sx, sy, .1], r: [-.7, 0, .1], liso: true, var: 0 })); l.push(peca(tubo([[-2.3, .7, .22], [-1, .74, .2], [.3, .73, .23], [1.7, .74, .16]], [.012, .035, .03, .008], 5, 16), '#0f0a08', { liso: true, var: 0 })); for (let i = 0; i < 9; i++) l.push(peca(new T.SphereGeometry(.1, 10, 6, 0, TAU, 0, 1.57), ['#e8c79a', '#d99a5a', '#f1dcb8'][i % 3], { p: [-.8 + (i % 5) * .16 - (i > 4 ? .1 : 0), .5 - .13 * Math.floor(i / 5), .37 + .03 * (i % 2)], s: [1, .4, .9], r: [.3, 0, 0], liso: true })); C.add(malha(l)); C.position.set(c[0], y(c), c[1]); }
    for (const [m, [x, z]] of [[A, a], [B, b], [C, c]]) { m.rotation.order = 'YXZ'; m.rotation.y = Math.PI / 2; const y1 = altura(x, z + 2.4), y2 = altura(x, z - 2.4); m.position.y = (y1 + y2) / 2 + .04; m.rotation.z = Math.atan2(y2 - y1, 4.8); } T3.add(A, B, C, ...LUGAR.map((p, i) => num(i + 1, p))); G.add(T3); }
  // o tronco escolhido, já com o topo reto; o fogo e o raspador abrem o fundo
  const obra = new T.Group(), y0 = altura(X, Z); obra.position.set(X, y0 + .6, Z); obra.rotation.y = Math.PI / 2; G.add(obra); let peso = null, canoa = null, piso = .6; const cerca = [];
  const calcos = malha([-1.6, 1.6].flatMap(x => [haste([X + x, y0 + .02, Z - .75], [X + x, y0 + .02, Z + .75], .085, .075, LENHA[1], 8), rocha([X + x, y0 + .06, Z + .56], [.16, .14, .13], '#8f8274', 5), rocha([X + x, y0 + .06, Z - .56], [.16, .14, .13], '#9b8d7e', 7)])); G.add(calcos);
  const ferramentas = malha([...cesto([X - 3.5, altura(X - 3.5, Z + .9), Z + .9], .27, ['#2a1c17', '#3b2a20', '#1d1411', '#4a3428']), haste([X - 3.1, altura(X - 3.1, Z + 1.7) + .05, Z + 1.7], [X - 2.3, altura(X - 2.3, Z + 1.9) + .07, Z + 1.9], .026, .022, '#8f6f55', 7), peca(new T.OctahedronGeometry(.12, 0), '#6f6a64', { p: [X - 2.25, altura(X - 2.3, Z + 1.9) + .09, Z + 1.92], s: [.7, .4, 1.3], tex: 'rocha' })]); G.add(ferramentas);
  // o fogo dentro do tronco e a fumaça
  const chamas = Array.from({ length: 6 }, (_, i) => { const m = labareda(.8, .95, i * 1.7); G.add(m); return m; }), fumo = Array.from({ length: 5 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('225,220,214', .1), transparent: true, opacity: 0, depthWrite: false })); s.renderOrder = 5; G.add(s); return s; }), brasa = new T.Mesh(new T.PlaneGeometry(3.7, .62).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mancha('255,96,24'), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); brasa.renderOrder = 4; G.add(brasa);
  // a carga do teste: cada coisa ocupa um lugar no comprimento e pode ir para a esquerda ou para a direita
  const carga = { pote: malha([peca(new T.SphereGeometry(.2, 18, 14), '#b5623a', { p: [0, .19, 0], s: [1, 1.05, 1], ...O2('terra') }), peca(new T.CylinderGeometry(.1, .08, .1, 14), '#a5542f', { p: [0, .43, 0], ...O2('terra') }), peca(new T.CylinderGeometry(.085, .085, .02, 14), '#3f8ea3', { p: [0, .475, 0], liso: true })]), graos: malha(cesto([0, 0, 0], .19, ['#d9b24f', '#e2c163', '#c99f3f', '#d9b24f'])), lenha: malha([0, 1, 2, 3, 4].map(i => haste([(i % 3 - 1) * .09 + (i > 2 ? .045 : 0), .05 + (i > 2 ? .09 : 0), -.26], [(i % 3 - 1) * .09 + (i > 2 ? .045 : 0), .05 + (i > 2 ? .09 : 0), .26], .045, .04, LENHA[i % 3], 8))), peixe: malha([...cesto([0, 0, 0], .15, []), ...[0, 1, 2].map(i => bola([.05 * (i - 1), .16, .03 * i], .06, ['#8fa3ad', '#a9bcc4', '#7b909b'][i], [.6, .5, 1.9], 1))]) }, ONDE = { pote: 1.15, graos: .3, lenha: -.55, peixe: -1.45 };
  let fogo = 0, giro = 0, gira = 0, navega = false, treme = 0;
  Object.assign(U, {
    grupo: G, LUGAR, chao, nivel, troncos(v) { T3.visible = v; obra.visible = calcos.visible = ferramentas.visible = !v; if (v) { canoa && (canoa.visible = false); } },
    // n vai de 0 (o topo do tronco já está reto) a 3 (escavado até o fundo)
    fase(n) { obra.children.forEach(m => m.geometry.dispose()); obra.clear(); const fundo = n <= 0 ? .02 : Math.min(1, .16 + n * .28); piso = .6 - .41 * fundo; obra.add(casco({ fundo, ponta: 0, cor: '#7d5f45', miolo: n <= 0 ? '#c79a66' : '#3a261b' })); },
    fogo(v) { fogo = v; }, treme() { treme = 1; },
    aNagua(o) { if (canoa) G.remove(canoa); obra.visible = calcos.visible = ferramentas.visible = T3.visible = false; canoa = montarCanoa({ pintar, pintada: false, ...o }); canoa.rotation.order = 'YXZ'; canoa.rotation.y = Math.PI / 2; canoa.position.set(X, nivel() + .25, NA_AGUA); G.add(canoa); navega = true; giro = gira = 0; peso = new T.Group(); canoa.add(peso); return canoa; },
    carregar(lados) { peso.clear(); for (const [k, m] of Object.entries(carga)) { m.position.set(-lados[k] * .21, -.4, ONDE[k]); m.castShadow = true; peso.add(m); } }, descarregar() { peso?.clear(); },
    // positivo: pende para a direita de quem olha da popa para a proa
    pender(v) { gira = v; }, naMargem(v) { if (!canoa) return; navega = !v; if (v) { canoa.position.set(X, altura(X, Z - 1.4) + .42, Z - 1.4); canoa.rotation.set(0, Math.PI / 2 + .12, .05); if (!cerca.length) { for (const k of [-1.7, 0, 1.7]) cerca.push({ x: X + k, z: Z - 1.4 - k * .12, r: .5 }); mundo.obstaculos.push(...cerca); } } },
    atualizar(dt, t, suaveM, cam) {
      if (!G.visible) return; const o = suaveM ? .25 : 1; chamas.forEach((m, i) => { m.visible = fogo > .02; if (!m.visible) return; m.position.set(X - 1.7 + i * .68, y0 + piso - .04, Z); m.scale.set(.75 + .35 * fogo, .3 + .95 * fogo * (.85 + .15 * Math.sin(i * 2.4)), 1); m.userData.virar(t, cam); });
      brasa.visible = fogo > .02; brasa.position.set(X, y0 + piso + .03, Z); brasa.material.opacity = fogo * (.8 + .2 * Math.sin(t * 6)); fumo.forEach((s, i) => { const f = (t * .2 + i / 5) % 1; s.visible = fogo > .02; s.position.set(X - 1 + i * .5 + f * .8, y0 + 1 + f * 2.6, Z - f * .4); s.scale.setScalar(.6 + f * 1.7); s.material.opacity = .4 * fogo * Math.min(1, f * 5) * (1 - f); });
      if (treme > 0) { treme = Math.max(0, treme - dt * 4); obra.position.y = y0 + .6 + .012 * Math.sin(t * 60) * treme; } if (canoa && navega) { giro += (gira - giro) * Math.min(1, dt * 2.6); canoa.position.y = nivel() + .25 + .022 * o * Math.sin(t * 1.4); canoa.rotation.z = giro + .018 * o * Math.sin(t * 1.1); canoa.rotation.x = .01 * o * Math.sin(t * .9); }
    }, voltar() { G.visible = true; }
  }); Object.defineProperty(U, 'canoa', { get: () => canoa }); U.fase(0); U.troncos(true); G.visible = false; return U;
}

// ---------- escavar com fogo e raspador: a dupla espera o ponto certo do fogo e raspa a parte queimada
// Ninguém perde: cedo demais, a madeira ainda está dura; tarde demais, a água protege a borda, e o fogo recomeça
export const escavar = ({ est, textos: Q, suave: calma = false }) => new Promise(fim => {
  const c = el('div'), t = el('div', null, 'ritmo-t'), nome = el('strong'), pontos = el('div', null, 'ritmo-p'), av = el('p'), regua = el('div', null, 'ponto-f'), pino = el('i'), certo = el('b'), b = el('button', null, 'tambor raspa'), VOLTAS = 2, RASPAR = 4, faixa = [[.5, .84], [.56, .84]]; let n = 0, v = 0, raspas = -1, erros = 0, ant = performance.now(), sinal = 0, livre = ant + 700, fechou = false;
  c.id = 'ritmo'; c.classList.add('escava'); av.setAttribute('role', 'status'); regua.setAttribute('aria-hidden', 'true'); regua.append(certo, pino); for (let i = 0; i < VOLTAS; i++) pontos.append(el('i')); b.append(el('b', Q.botao)); t.append(nome, pontos, regua, av); c.append(t, b); document.body.append(c);
  const dizer = (x, cl = '') => { av.textContent = x; av.className = cl; }, mostrar = () => [...pontos.children].forEach((p, i) => p.style.setProperty('--q', i < n ? 1 : i > n ? 0 : Math.max(0, raspas) / RASPAR));
  const rodada = () => { raspas = -1; v = 0; nome.textContent = Q.nome.replace('{n}', n + 1); certo.style.left = faixa[n][0] * 100 + '%'; certo.style.width = (faixa[n][1] - faixa[n][0]) * 100 + '%'; dizer(n ? Q.outra : Q.espere); est.fogo(.35); mostrar(); };
  const tocar = () => {
    const agora = performance.now(); if (fechou || agora < livre) return; b.classList.remove('bateu', 'torto'); void b.offsetWidth;
    if (raspas < 0) { const [a, z] = faixa[n]; if (v < a) { b.classList.add('torto'); som.bater(); erros++; livre = agora + 500; return dizer(Q.cedo, 'tente'); } if (v > z) return passou(); raspas = 0; est.fogo(0); dizer(Q.raspe, 'certo'); som.conta(); livre = agora + 250; regua.classList.add('parada'); return mostrar(); }
    b.classList.add('bateu'); raspas++; som.escovar(); som.bater(); est.treme(); livre = agora + 130; mostrar(); est.fase((n + raspas / RASPAR) * 3 / VOLTAS); if (raspas < RASPAR) return;
    n++; som.acerto(); if (n < VOLTAS) { livre = agora + 900; raspas = -1; v = 0; mostrar(); regua.classList.remove('parada'); return rodada(); } fechou = true; mostrar(); removeEventListener('keydown', tecla); dizer(Q.pronto, 'certo'); setTimeout(() => { cancelAnimationFrame(sinal); c.remove(); est.fogo(0); fim(erros); }, 1500);
  };
  const passou = () => { erros++; som.erro(); b.classList.add('torto'); v = .2; livre = performance.now() + 700; est.fogo(.2); dizer(Q.tarde, 'tente'); };
  const tecla = e => { if (/^(KeyE|Space|Enter)$/.test(e.code)) { e.preventDefault(); if (!e.repeat) tocar(); } };
  b.onpointerdown = e => { e.preventDefault(); tocar(); }; b.onclick = e => { if (!e.detail) tocar(); }; addEventListener('keydown', tecla); rodada();
  (function quadro() { sinal = requestAnimationFrame(quadro); const agora = performance.now(), dt = Math.min(.05, (agora - ant) / 1000); ant = agora; if (fechou || raspas >= 0) return; v = Math.min(1, v + dt / (calma ? 7.5 : 5.2)); est.fogo(.3 + .7 * v); pino.style.left = v * 100 + '%'; const [a, z] = faixa[n]; b.classList.toggle('agora', v >= a && v <= z); if (v >= 1) passou(); })();
});
