// As três marcas que outro grupo deixou no vale e as garças do rio.
// Cada marca sabe crescer: crescer(0) é o lugar antes de alguém passar por ali, e crescer(1) é a marca pronta, como a dupla a encontra.
import * as T from '../vendor/three.min.js';
import { peca, juntar, haste, bola, matPadrao, altura, entre, sorte, suave, rioZ, NIVEL_AGUA } from './mundo.js';
import { mancha } from './texturas.js';
import { tubo } from './figuras.js';
import { rocha } from './gente.js';

export const malha = L => { const m = new T.Mesh(juntar(L), matPadrao); m.castShadow = m.receiveShadow = true; return m; };
const P = (x, z, y = 0) => [x, altura(x, z) + y, z], mistura = new T.Color(), outra = new T.Color();
const onda = (x, z) => .5 + .22 * Math.sin(x * 3.1 + Math.sin(z * 4.3)) + .16 * Math.sin(z * 7.9 + x * 5.2) + .12 * Math.sin(x * 17 + z * 13);
// pinta cada ponto de uma peça lisa com a cor escolhida pela posição
const pintar = (g, cor) => { const p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const k = cor(p.getX(i), p.getY(i), p.getZ(i), i); c.setXYZ(i, k.r, k.g, k.b); } return g; };
export const PASSOS_TRILHA = [[9.5, -7.3], [10.3, -9.4], [10.4, -12.2], [10.7, -14.8], [10.9, -17.8]];   // da fogueira antiga ao rio
// ponto a uma distância s do começo de um caminho: [x, z, direção]
export function noCaminho(l, s) { for (let i = 0; i < l.length - 1; i++) { const [a, b] = l[i], [c, d] = l[i + 1], t = Math.hypot(c - a, d - b); if (s <= t || i === l.length - 2) { const k = Math.min(1, s / t); return [a + (c - a) * k, b + (d - b) * k, Math.atan2(c - a, d - b)]; } s -= t; } }
export const compr = l => l.slice(1).reduce((t, [a, b], i) => t + Math.hypot(a - l[i][0], b - l[i][1]), 0);

// mostra só uma parte das peças de uma malha: "conta" é quantos índices há em cada peça
const contas = L => L.map(g => g.index ? g.index.count : g.attributes.position.count);
// guarda a forma pronta e o chão embaixo de cada ponto, para a marca subir da terra aos poucos
function terra(m) { const p = m.geometry.attributes.position, A = p.array.slice(), C = new Float32Array(p.count); for (let i = 0; i < p.count; i++) C[i] = altura(A[i * 3], A[i * 3 + 2]); return { p, A, C }; }

// tufo de capim seco, de lâminas finas
const tufo = (L, x, z, n, alt) => { for (let i = 0; i < n; i++) { const a = entre(0, 6.28), d = entre(0, .09), h = alt * entre(.55, 1.1), f = entre(.08, .3) * h; L.push(haste(P(x + Math.cos(a) * d, z + Math.sin(a) * d, -.02), P(x + Math.cos(a) * (d + f), z + Math.sin(a) * (d + f), h), .011, .002, ['#c99a4b', '#b8863c', '#dcb566'][i % 3], 3, { tex: 'liso' })); } };

// ---------- fogueira antiga: cinza em camadas, terra queimada, pedras escurecidas e um osso
export function fogueiraAntiga(cena, x, z) {
  const L = [], pedras = [];
  const R = 1.12, CORES = [[0, '#241c1b'], [.2, '#3a302d'], [.27, '#bcae9c'], [.4, '#9b9187'], [.45, '#423834'], [.56, '#5a4e48'], [.6, '#cdbda4'], [.71, '#a99a8a'], [.76, '#7c3f26'], [.9, '#8d5433'], [1, '#a8693d']];
  const g = new T.RingGeometry(.001, R, 72, 30).rotateX(-Math.PI / 2), p = g.attributes.position, q = [];
  for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i), a = Math.atan2(Z, X), r = Math.hypot(X, Z) / R, k = r * (1 + .1 * Math.sin(a * 2 + 1) + .07 * Math.sin(a * 5)); q.push(Math.min(1, Math.max(0, k + (onda(X * 2, Z * 2) - .5) * .16 * suave(0, .3, r)))); const h = .15 * (1 - suave(.12, .95, k)) + .022 * onda(X * 4, Z * 4) * (1 - r); p.setXYZ(i, x + X, altura(x + X, z + Z) + .012 + h, z + Z); }
  g.computeVertexNormals(); const G = peca(g, '#fff', { tex: 'terra', liso: true, var: 0 });
  const cinza = malha([pintar(G, (X, Y, Z, i) => { const v = q[i]; let j = 1; while (j < CORES.length - 1 && v > CORES[j][0]) j++; const [a, c] = CORES[j - 1], [b, d] = CORES[j]; mistura.set(c).lerp(outra.set(d), suave(.55, 1, (v - a) / (b - a))); return mistura.multiplyScalar(.82 + .36 * onda(X * 9, Z * 9)); })]);
  for (let i = 0; i < 12; i++) { if (i === 4) continue; const a = i / 12 * 6.28, d = 1.02 + .09 * Math.sin(i * 5), k = .18 + .055 * Math.sin(i * 3.1); pedras.push(pintar(rocha(P(x + Math.cos(a) * d, z + Math.sin(a) * d, .03 + .03 * Math.sin(i * 2)), [k * 1.25, k * .9, k], '#8d7c6d', i + 60, { r: [.2 * Math.sin(i), i * 2, 0] }), (X, Y, Z) => { const t = suave(.62, 1.05, Math.hypot(X - x, Z - z)); return mistura.set('#1f1816').lerp(outra.set(['#93816f', '#7f6e60', '#a08d79'][i % 3]), t); })); }
  pedras.push(rocha(P(x + 1.62, z + .55, .05), [.2, .14, .17], '#6b5d54', 77));
  for (const [a, b, c, d, r] of [[-.42, .12, .1, -.2, .042], [.36, .3, .02, -.12, .036], [-.12, -.46, .2, .02, .032], [.5, -.16, .22, .04, .028]]) L.push(pintar(peca(tubo([P(x + a, z + b, .1), P(x + (a + c) / 2 + .02, z + (b + d) / 2, .17), P(x + c, z + d, .19)], [r, r * 1.1, r * .55], 7, 7), '#fff', { tex: 'casca', liso: true }), (X, Y, Z) => mistura.set('#191312').lerp(outra.set('#5a4335'), suave(.3, .62, Math.hypot(X - x, Z - z)))));
  { const X = x - .38, Z = z + .5, y = .15; L.push(haste(P(X - .15, Z, y), P(X + .15, Z + .08, y), .017, .017, '#efe5cf', 7, { tex: 'liso' })); for (const [a, b] of [[-.16, -.012], [-.15, .03], [.16, .065], [.155, .105]]) L.push(bola(P(X + a, Z + b, y), .027, '#f3ead6', [1, 1, 1], 0)); }
  for (let i = 0; i < 9; i++) { const a = i * .7 + .4; tufo(L, x + Math.cos(a) * entre(1.18, 1.5), z + Math.sin(a) * entre(1.18, 1.5), 6, .34); }
  const roda = contas(pedras), aro = malha(pedras), resto = malha(L), q0 = terra(cinza); cena.add(cinza, aro, resto);
  // primeiro, a roda de pedras; depois, uma camada de cinza por fogo
  return { crescer(k) {
    const n = Math.round(roda.length * suave(0, .1, k)), c = suave(.06, 1, k), s = .3 + .7 * Math.sqrt(c); aro.visible = n > 0; aro.geometry.setDrawRange(0, roda.slice(0, n).reduce((t, v) => t + v, 0)); cinza.visible = c > .01; resto.visible = k > .9;
    if (c > .01) { for (let i = 0; i < q0.p.count; i++) { const X = x + (q0.A[i * 3] - x) * s, Z = z + (q0.A[i * 3 + 2] - z) * s; q0.p.setXYZ(i, X, altura(X, Z) + .012 + (q0.A[i * 3 + 1] - q0.C[i] - .012) * (.25 + .75 * c), Z); } q0.p.needsUpdate = true; }
  } };
}

// ---------- caminho batido: faixa de terra dura entre dois lados de capim, com pegadas
export function caminhoBatido(cena, x, z) {
  const L = [], meio = [];
  const tam = compr(PASSOS_TRILHA), N = 48, M = 6, larg = .82, pos = [], uv = [], ix = [];
  for (let i = 0; i <= N; i++) { const s = i / N * tam, [a, b] = noCaminho(PASSOS_TRILHA, s), [c, d] = noCaminho(PASSOS_TRILHA, Math.max(0, s - .7)), [e, f] = noCaminho(PASSOS_TRILHA, Math.min(tam, s + .7)), g = Math.atan2(e - c, f - d), l = larg * (1 + .13 * Math.sin(s * 1.9)); for (let j = 0; j <= M; j++) { const u = j / M * 2 - 1, X = a + Math.cos(g) * u * l + .07 * Math.sin(s * 1.3), Z = b - Math.sin(g) * u * l; pos.push(X, altura(X, Z) + .018, Z); uv.push(j / M, s / 2.6); if (i < N && j < M) { const o = i * (M + 1) + j; ix.push(o, o + M + 1, o + 1, o + 1, o + M + 1, o + M + 2); } } }
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), im = g.createImageData(256, 256);
  for (let v = 0; v < 256; v++) for (let u = 0; u < 256; u++) { const a = u / 255 * 2 - 1, r = v / 256 * 6.283, bd = .8 + .07 * Math.sin(r * 2) + .06 * Math.sin(r * 5 + 2), t = 1 - suave(bd - .34, bd, Math.abs(a)), gr = ((u * 7919 + v * 104729) % 97) / 97, s = .9 + .12 * Math.sin(a * 5 + r) + .09 * (gr - .5) - .1 * Math.exp(-((Math.abs(a) - .24) ** 2) * 40), o = (v * 256 + u) * 4; im.data.set([Math.min(255, 238 * s), Math.min(255, 186 * s), Math.min(255, 124 * s), 235 * t], o); }
  g.putImageData(im, 0, 0); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.wrapT = T.RepeatWrapping; tx.anisotropy = 4;
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); G.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); G.setIndex(ix); G.computeVertexNormals(); if (G.attributes.normal.getY(0) < 0) { ix.reverse(); G.setIndex(ix); G.computeVertexNormals(); }
  const m = new T.Mesh(G, new T.MeshLambertMaterial({ map: tx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); m.receiveShadow = true; m.renderOrder = 1; cena.add(m);
  const pe = []; for (let i = 0; i < 26; i++) { const s = .4 + i * .42, [a, b, d] = noCaminho(PASSOS_TRILHA, s), l = i % 2 ? .15 : -.15, X = a + Math.cos(d) * l, Z = b - Math.sin(d) * l; pe.push([X, Z, .11, .25, d], [X + Math.sin(d) * .12, Z + Math.cos(d) * .12, .125, .11, d]); } const pes = pegadas(cena, pe.reverse(), '#5a3218', .55);
  for (let i = 0; i < 46; i++) { const s = entre(.6, tam - 3.2), [a, b, d] = noCaminho(PASSOS_TRILHA, s), l = (i % 2 ? 1 : -1) * entre(1.15, 1.95); tufo(L, a + Math.cos(d) * l, b - Math.sin(d) * l, 7, entre(.35, .7)); }
  // o capim que havia no meio, antes de alguém passar: some do rio para a fogueira, debaixo dos pés de quem anda
  for (let i = 0; i < 74; i++) { const s = tam - .3 - i / 74 * (tam - .5), [a, b, d] = noCaminho(PASSOS_TRILHA, s), l = entre(-.72, .72); tufo(meio, a + Math.cos(d) * l, b - Math.sin(d) * l, 5, entre(.3, .55)); }
  const lados = malha(L), n = meio.reduce((t, g) => t + g.index.count, 0), mato = malha(meio), tudo = ix.length, faixa = (M * 6); mato.visible = false; mato.castShadow = false; cena.add(lados, mato);
  return { tam, crescer(k) { const v = Math.round(N * k) * faixa; m.visible = v > 0; G.setDrawRange(tudo - v, v); pes.count = Math.round(pe.length * k); mato.visible = k < .995; const f = Math.floor(n * k / 3) * 3; mato.geometry.setDrawRange(f, n - f); } };
}
export const pegadas = (cena, lista, cor = '#2b160d', op = .8) => { const m = new T.MeshBasicMaterial({ map: mancha('255,255,255', .35), color: cor, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), im = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m, lista.length), o = new T.Object3D(); lista.forEach(([x, z, l, c, g], i) => { o.position.set(x, altura(x, z) + .03, z); o.scale.set(l, 1, c); o.rotation.y = g; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.renderOrder = 2; im.frustumCulled = false; cena.add(im); return im; };

// ---------- monte de conchas: valvas em leque, com nervuras, e espinhas de peixe
function valva(avesso) {
  const A = 9, B = 3, pos = [], ix = []; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const t = j / B, a = (i / A - .5) * 2.5, r = t * (1 + .1 * Math.cos(a * 2)) * (1 + .035 * Math.cos(i * Math.PI)); pos.push(Math.sin(a) * r, .42 * Math.sin(t * 2.5) * Math.cos(a * .9) + (i % 2 ? .05 : -.02) * t, Math.cos(a) * r - .45); if (i < A && j < B) { const o = j * (A + 1) + i; avesso ? ix.push(o, o + 1, o + A + 1, o + 1, o + A + 2, o + A + 1) : ix.push(o, o + A + 1, o + 1, o + 1, o + A + 1, o + A + 2); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
export function monteDeConchas(cena, x, z) {
  const base = [], L = [], peixes = [];
  const fora = valva(false), dentro = valva(true), alto = (X, Z) => altura(x + X, z + Z) + .52 * Math.pow(Math.max(0, 1 - Math.min(1, (X / 1.65) ** 2 + (Z / 1.3) ** 2)), .75);
  { const g = new T.RingGeometry(.001, 1, 48, 14).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i) * 1.8, Z = p.getZ(i) * 1.45; p.setXYZ(i, x + X, alto(X, Z) + .012, z + Z); } g.computeVertexNormals(); base.push(pintar(peca(g, '#fff', { tex: 'terra', liso: true, var: 0 }), (X, Y, Z) => { const d = Math.hypot((X - x) / 1.8, (Z - z) / 1.45), n = onda(X * 6, Z * 6); return mistura.set('#9c8468').lerp(outra.set('#d8c8b0'), n * .8).lerp(outra.set('#b07a4c'), suave(.72, 1, d + n * .1)); })); }
  for (let i = 0; i < 400; i++) { const a = entre(0, 6.28), d = Math.sqrt(sorte()) * (i > 368 ? 1.3 : 1), X = Math.cos(a) * d * 1.62, Z = Math.sin(a) * d * 1.28, r = entre(.065, .125), av = i % 4 === 1; L.push(peca(av ? dentro : fora, av ? ['#eccfc4', '#f1e3d2', '#dcb9ab'][i % 3] : ['#efe6d4', '#cdb49a', '#bda68e', '#e3d3ba', '#ab9480'][i % 5], { p: [x + X, alto(X, Z) + r * (av ? .36 : .06), z + Z], s: [r, r, r], r: [(av ? Math.PI : 0) + entre(-.45, .45), entre(0, 6.28), entre(-.45, .45)], liso: true, tex: 'pele', var: .1 })); }
  for (const [a, b, g, k] of [[-.62, .62, .3, 1], [.28, .82, -.5, .85], [.82, .28, 1.1, .8]]) { const C = (u, v, h = 0) => { const X = a + (Math.cos(g) * u - Math.sin(g) * v) * k, Z = b + (Math.sin(g) * u + Math.cos(g) * v) * k; return [x + X, alto(a, b) + .11 + h, z + Z]; }; peixes.push(haste(C(-.24, 0), C(.24, 0), .013, .007, '#f7efdd', 5, { tex: 'liso' }), bola(C(-.3, 0), .056 * k, '#efe3cb', [1.45, .7, .9], 1), peca(new T.ConeGeometry(.055 * k, .1 * k, 4).rotateZ(Math.PI / 2), '#efe3cb', { p: C(.27, 0), s: [1, .25, 1], r: [0, -g, 0], liso: true })); for (let i = 0; i < 7; i++) for (const l of [-1, 1]) peixes.push(haste(C(-.18 + i * .058, 0), C(-.13 + i * .058, l * (.105 - i * .01), .012), .0065, .0025, '#f3e8d0', 4, { tex: 'liso' })); }
  const cada = contas(L)[0], total = L.length, B = malha(base), M = malha(L), E = malha(peixes), partes = [B, M, E].map(terra); cena.add(B, M, E);
  // cada refeição deixa mais conchas, e o monte sobe
  return { crescer(k) { B.visible = M.visible = k > .01; E.visible = k > .45; M.geometry.setDrawRange(0, Math.round(total * k) * cada); const q = .22 + .78 * k; for (const { p, A, C } of partes) { for (let i = 0; i < p.count; i++) p.setY(i, C[i] + (A[i * 3 + 1] - C[i]) * q); p.needsUpdate = true; } } };
}

// ---------- garças na parte rasa
export function garcas(L) {
  const uma = (x, z, g, k, bica) => { const y = Math.max(altura(x, z), NIVEL_AGUA - .95), C = (u, h, v = 0) => [x + (Math.sin(g) * u + Math.cos(g) * v) * k, y + h * k, z + (Math.cos(g) * u - Math.sin(g) * v) * k], q = { liso: true, tex: 'liso', var: .02 }, B = '#f4efe4';
    L.push(peca(new T.SphereGeometry(1, 16, 12), B, { p: C(0, .78), s: [.12 * k, .13 * k, .27 * k], r: [-.35, 0, 0].map((v, i) => i === 1 ? g : v), ...q }), peca(tubo([C(-.18, .72), C(-.36, .6), C(-.46, .53)], [.07 * k, .05 * k, .01], 7, 8), '#e6ddcc', q)); for (const l of [-1, 1]) L.push(haste(C(.01, .68, l * .05), C(.05, .34, l * .055), .011 * k, .009 * k, '#2d2522', 5, q), haste(C(.05, .34, l * .055), C(0, -.05, l * .055), .009 * k, .009 * k, '#2d2522', 5, q));
    const f = bica ? [C(.2, .86), C(.38, .8), C(.46, .52), C(.52, .3)] : [C(.2, .86), C(.33, 1.02), C(.21, 1.2), C(.3, 1.4)], h = f[3], b = bica ? C(.6, .04) : C(.56, 1.36); L.push(peca(tubo(f, [.055 * k, .034 * k, .028 * k, .03 * k], 8, 18), B, q), bola(h, .045 * k, B, [1, .9, 1.2], 1, q), haste(h, b, .017 * k, .003, '#e0a02c', 5, q)); };
  uma(-1.6, rioZ(-1.6) + 7.1, 1.1, 1, false); uma(-3.1, rioZ(-3.1) + 6.8, -.6, .92, true); uma(7.4, rioZ(7.4) + 7, 2.4, 1.05, false);
}
