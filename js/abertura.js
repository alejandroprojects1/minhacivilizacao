// A capa do jogo: só a paisagem de cada jornada, com a fogueira acesa mais ao fundo e ninguém em cena.
// Quem é da história fica onde está, escondido da câmera até o jogo começar.
import * as T from '../vendor/three.min.js';
import { M, J, cena, cam, mundo, lente } from './motor.js';
import { altura } from './mundo.js';

// giro: de que lado a câmera olha para o fogo; longe e alto: a distância e a altura dela, em metros; hora: a luz; lente: a abertura com a tela deitada e em pé
const CENAS = {
  1: { giro: 4.71, longe: 9.5, alto: 1.7, hora: .2, lente: [33, 50] },
  2: { giro: .52, longe: 9.5, alto: 1.7, hora: 1.34, lente: [33, 50] },
  3: { giro: 4.19, longe: 9.5, alto: 1.8, hora: 1.45, lente: [33, 50] },
  4: { giro: 4.71, longe: 9.5, alto: 1.8, hora: 1.2, lente: [33, 50] },
  5: { giro: 5.24, longe: 9.5, alto: 1.8, hora: 2, lente: [40, 54] },
  6: { praca: true, hora: 1.3, lente: [34, 50] },
  7: { praca: true, hora: 1.45, lente: [34, 50] },
  8: { praca: true, hora: 1.54, lente: [36, 52] },
  visita: { praca: true, hora: 1.3, lente: [34, 50] }
};

// um mapa com a altura de tudo o que há em volta do fogo, em quadrados de 30 cm; árvores e capim ficam de fora
const LADO = .3, N = 100, META = N * LADO / 2;
function alturas(fogo) {
  const A = new Float32Array(N * N).fill(-1e9), P = [0, 1, 2].map(() => new T.Vector3()), por = (x, y, z) => { const c = Math.floor((x - fogo.x + META) / LADO), l = Math.floor((z - fogo.z + META) / LADO); if (c >= 0 && l >= 0 && c < N && l < N && y > A[l * N + c]) A[l * N + c] = y; };
  cena.updateMatrixWorld(); cena.traverseVisible(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.layers.mask !== 1 || o.material.transparent) return; const g = o.geometry, p = g.attributes.position, ix = g.index, n = (ix || p).count; if (!g.boundingSphere) g.computeBoundingSphere();
    // o chão e o céu são grandes demais para tapar o fogo; o relevo entra na conta por outro caminho
    const e = g.boundingSphere, c = P[0].copy(e.center).applyMatrix4(o.matrixWorld); if (e.radius > 20 || Math.hypot(c.x - fogo.x, c.z - fogo.z) > META + e.radius) return;
    for (let i = 0; i < n; i += 3) { for (let k = 0; k < 3; k++) P[k].fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k).applyMatrix4(o.matrixWorld); const [a, b, d] = P, q = Math.ceil(Math.max(Math.hypot(a.x - b.x, a.z - b.z), Math.hypot(a.x - d.x, a.z - d.z), Math.hypot(b.x - d.x, b.z - d.z)) / LADO); if (q < 2) por(a.x, a.y, a.z); else for (let u = 0; u <= q; u++) for (let v = 0; v <= q - u; v++) { const s = u / q, t = v / q; por(a.x + (b.x - a.x) * s + (d.x - a.x) * t, a.y + (b.y - a.y) * s + (d.y - a.y) * t, a.z + (b.z - a.z) * s + (d.z - a.z) * t); } }
  });
  return (x, z) => { const c = Math.floor((x - fogo.x + META) / LADO), l = Math.floor((z - fogo.z + META) / LADO); return c >= 0 && l >= 0 && c < N && l < N ? A[l * N + c] : -1e9; };
}
// na aldeia, cada dupla monta as casas em outro lugar: a capa procura o lado de onde o fogo aparece inteiro, com casas atrás dele e nada colado na câmera, nem galho
function ladoDaAldeia(fogo, chao) {
  const gente = (M.camp.todos || []).map(g => g.position), casas = mundo.obstaculos.filter(o => o.r >= 1.2 && !gente.some(p => Math.hypot(p.x - o.x, p.z - o.z) < .1)), H = alturas(fogo), arvores = mundo.obstaculos.filter(o => o.arvore).map(o => ({ x: o.x, z: o.z, copa: o.r * 5.4 })); let melhor = -1e9, achado = null;
  for (const L of [7.5, 8.5, 9.5, 11, 13]) for (const alto of [2.4, 3.1]) for (let i = 0; i < 60; i++) {
    const a = i / 60 * 6.2832, s = Math.sin(a), k = Math.cos(a), x = fogo.x + s * L, z = fogo.z + k * L, y = Math.max(altura(x, z) + 1.1, chao + alto); let nota = -.3 * Math.abs(L - 9) - (alto > 3 ? 5 : 0);
    // quantos metros livres há dali até um ponto
    const livre = (px, py, pz, ate) => { const d = Math.hypot(px - x, pz - z); for (let m = .1; m < ate; m += .25) { const u = m / d, qx = x + (px - x) * u, qz = z + (pz - z) * u, qy = y + (py - y) * u; if (Math.max(H(qx, qz), altura(qx, qz)) > qy) return m; } return ate; };
    if ([0, 1, 2, 3, 4, 5].some(i => H(x + Math.sin(i * 1.047) * .7, z + Math.cos(i * 1.047) * .7) > y - .8)) continue;
    // nem dentro da copa de uma árvore, nem com uma copa entre a câmera e o fogo
    if (arvores.some(o => Math.hypot(o.x - x, o.z - z) < o.copa + .4)) continue; for (const o of arvores) { const d = (x - o.x) * s + (z - o.z) * k; if (d > 0 && d < L && Math.abs((o.x - x) * k - (o.z - z) * s) < o.copa * .7) nota -= 9; }
    for (const [v, h] of [[-.7, .15], [.7, .15], [-.3, .5], [.3, .5], [0, 1.2]]) if (livre(fogo.x + k * v, chao + h, fogo.z - s * v, L - 1.1) < L - 1.1) nota -= 12;
    for (const v of [-.42, -.28, -.14, .1, .2, .3]) for (const h of [-.26, -.12, .02, .16]) nota -= 2.4 * (1 - livre(x - s * 9 + k * v * 9, y + h * 9, z - k * 9 - s * v * 9, L * .8) / (L * .8));
    for (const o of casas) { const w = (o.x - x) * k - (o.z - z) * s, d = -(o.x - x) * s - (o.z - z) * k; if (d > L + 1.5 && d < L + 20 && Math.abs(w + .15 * d) < .5 * d) nota += .9; }
    if (nota > melhor) { melhor = nota; achado = { a, L, alto }; }
  }
  return achado || { a: 0, L: 10, alto: 3.1 };
}

export function retratar(n) {
  const C = CENAS[n], F = M.camp.fogueira, fogo = F.luz.getWorldPosition(new T.Vector3()), chao = fogo.y - .9;
  const fora = [], esconder = o => o.traverse(f => { if (f.layers.mask === 1) { f.layers.set(1); fora.push(f); } });
  cena.traverse(o => { if (o.userData?.expressao || o.userData?.soNoJogo) esconder(o); }); M.camp.visoes?.luzes.forEach(esconder);
  const { a, L, alto } = C.praca ? ladoDaAldeia(fogo, chao) : { a: C.giro, L: C.longe, alto: C.alto }, x = fogo.x + Math.sin(a) * L, z = fogo.z + Math.cos(a) * L;
  // na capa, o fogo está sempre aceso; se a história pedir outra coisa enquanto a capa sai de cena, vale o pedido dela
  const mostrar = F.mostrar; let depois = F.acesa; if (!F.acesa) mostrar(true); F.mostrar = v => { depois = v; };
  mundo.definirHora(C.hora);
  const quadro = () => {
    const w = innerWidth, h = innerHeight, deitado = w > h; cam.position.set(x, Math.max(altura(x, z) + 1.1, chao + alto), z); cam.lookAt(fogo.x, chao + .6, fogo.z); cam.fov = C.lente[deitado ? 0 : 1];
    // deitado, o fogo queima à direita do nome do jogo; em pé, entre o nome e os botões
    cam.setViewOffset(w, h, deitado ? -w * .21 : 0, -h * (deitado ? .16 : .1), w, h); cam.updateProjectionMatrix();
  };
  quadro.fim = () => { fora.forEach(f => f.layers.set(0)); F.mostrar = mostrar; if (F.acesa !== depois) mostrar(depois); cam.clearViewOffset(); lente.suja = true; mundo.definirHora(J.hora); };
  M.retrato = quadro;
}
