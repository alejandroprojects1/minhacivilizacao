// Cegonhas que voam em roda sobre a água: é por elas que a dupla acha onde beber
import * as T from '../vendor/three.min.js';
import { peca, juntar, bola, matPadrao } from './mundo.js';

export function criarAves(cena, { x, z, y = 6.6, r = 5.4, n = 9 }) {
  const q = { var: 0, liso: true, tex: 'liso' }, corpo = juntar([bola([0, 0, 0], .15, '#f6f1e6', [.8, .75, 2.1], 1, q), peca(new T.ConeGeometry(.03, .22, 6), '#e0a02c', { p: [0, .01, .42], r: [Math.PI / 2, 0, 0], ...q }), peca(new T.CylinderGeometry(.016, .016, .42, 5), '#3a2f2a', { p: [0, -.03, -.45], r: [Math.PI / 2, 0, 0], ...q })]);
  // a asa: larga perto do corpo, fina e escura na ponta
  const asa = (() => { const a = peca(new T.SphereGeometry(.4, 12, 8), '#efe8da', { p: [.42, 0, 0], s: [1.15, .07, .42], ...q }), b = peca(new T.SphereGeometry(.2, 10, 6), '#241d20', { p: [.88, 0, -.06], s: [1.5, .06, .95], ...q }); return juntar([a, b]); })();
  const g = new T.Group(), P = Array.from({ length: n }, (_, i) => { const a = new T.Group(), c = new T.Mesh(corpo, matPadrao), L = [1, -1].map(l => { const m = new T.Mesh(asa, matPadrao); if (l < 0) m.rotation.y = Math.PI; m.userData.l = l; a.add(m); return m; }); a.add(c); a.scale.setScalar(1.75); g.add(a); return { a, L, f: i / n * 6.283 + (i % 3) * .3, d: r * (.62 + (i % 4) * .16), h: (i % 3) * .9, v: .42 + (i % 3) * .05 }; });
  g.visible = false; cena.add(g); let foi = 0, indo = false;
  return {
    mostrar(v) { g.visible = v; indo = false; foi = 0; },
    embora() { indo = true; },
    quadro(dt, t) {
      if (!g.visible) return; if (indo) { foi += dt; if (foi > 7) { g.visible = false; return; } }
      for (const p of P) { const w = p.f + t * p.v, d = p.d + foi * 2.4; p.a.position.set(x + Math.cos(w) * d, y + p.h + Math.sin(t * .7 + p.f) * .35 + foi * 1.6, z + Math.sin(w) * d - foi * foi * .8); p.a.rotation.set(0, -w, -.28); const plana = Math.sin(t * .6 + p.f * 2) > .35, b = plana ? .12 : Math.sin(t * 9 + p.f * 5) * .55; p.L.forEach(m => { m.rotation.z = m.userData.l > 0 ? b : -b; }); }
    }
  };
}
