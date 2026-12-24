// O leão da corrida: corpo, juba e os jeitos de andar, galopar e rugir. A figura olha para +z.
import * as T from '../vendor/three.min.js';
import { peca, juntar, bola, haste, matPadrao, entre } from './mundo.js';
import { tubo } from './figuras.js';

const PELO = '#cf9350', CLARO = '#ecd2a0', JUBA = ['#7a4320', '#5c2f16', '#8f5528', '#6a3819'], ESCURO = '#2a1610', ALTO = 1.02;
const mix = (a, b, t) => a + (b - a) * t, co = { tex: 'couro', liso: true, var: .02 };

export function criarLeao() {
  const g = new T.Group(), raiz = new T.Group(); g.add(raiz); raiz.position.y = ALTO;
  const parte = (l, pai, onde) => { const j = new T.Group(), m = new T.Mesh(juntar(l), matPadrao); m.castShadow = true; j.position.set(...onde); j.add(m); pai.add(j); return j; };
  // corpo comprido, peito largo e barriga clara
  parte([peca(tubo([[0, -.02, -.84], [0, .03, -.6], [0, 0, -.2], [0, -.01, .2], [0, .03, .55], [0, .14, .82]], [.2, .31, .27, .3, .36, .25], 16, 22), PELO, { ...co, s: [.84, 1, 1] }), bola([0, -.1, .02], .24, CLARO, [.8, .8, 2.1], 2, co)], raiz, [0, 0, 0]);
  // cabeça e juba
  const pescoco = new T.Group(); pescoco.position.set(0, .2, .72); raiz.add(pescoco);
  const J = []; for (let a = 0; a < 4; a++) { const n = [15, 17, 17, 14][a]; for (let i = 0; i < n; i++) { const w = i / n * 6.283 + a * .21, x = Math.sin(w), y = Math.cos(w), r = [.2, .23, .25, .22][a], c = ([.17, .25, .3, .3][a] + (y < -.3 ? .1 : 0)) * entre(.85, 1.2), z = [.3, .2, .06, -.1][a], q = [x * r, y * r + .06, z];
    J.push(peca(tubo([[q[0] * .45, q[1] * .45, z - .02], q, [q[0] + x * c * .7, q[1] + y * c * .7 - .03, z - .1 - a * .02], [q[0] + x * c * .85, q[1] + y * c * .8 - .1, z - .24 - a * .03]], [.07, .085, .055, .008], 6, 6), JUBA[Math.min(3, a + (i % 2))], { liso: true, tex: 'fios', var: .12 })); } }
  J.push(bola([0, .05, .05], .27, JUBA[1], [1, 1.05, 1], 2, { tex: 'fios' }), bola([0, -.02, -.1], .33, JUBA[1], [.98, 1, .9], 2, { tex: 'fios' }));
  // mechas da nuca até o alto das costas: é o que se vê quando o leão passa pela câmera
  for (let a = 0; a < 3; a++) for (let i = 0; i < 9; i++) { const w = (i - 4) * .3 + (a % 2) * .15, x = Math.sin(w), y = Math.cos(w), z = -.02 - a * .15, r = .27 - a * .01; J.push(peca(tubo([[x * r * .5, y * r * .5, z + .05], [x * r, y * r + .02, z], [x * (r + .1), y * (r + .1) + .02, z - .17], [x * (r + .06), y * (r + .05), z - .36]], [.06, .085, .06, .008], 6, 6), JUBA[(a + i) % 4], { liso: true, tex: 'fios', var: .12 })); } parte(J, pescoco, [0, 0, 0]);
  const cab = parte([
    bola([0, 0, 0], .19, PELO, [.92, .95, 1], 2, co), bola([0, .085, .08], .11, PELO, [1.25, .6, 1.1], 2, co), haste([0, .06, .12], [0, -.005, .29], .062, .052, '#d9a363', 10, co),
    ...[-1, 1].flatMap(l => [bola([l * .052, -.055, .235], .068, CLARO, [1, .82, 1.05], 2, co), bola([l * .15, .15, -.01], .062, PELO, [1, 1, .5], 1, co), bola([l * .148, .148, .02], .038, '#8a5a34', [1, 1, .4], 1, co), bola([l * .085, .04, .155], .027, ESCURO, [1.2, .85, .7], 1, { tex: 'liso' }), bola([l * .087, .041, .165], .0195, '#e8b23c', [1, .95, .7], 1, { tex: 'liso', var: 0 }), bola([l * .088, .042, .1785], .0085, '#140a06', [1, 1.2, .6], 1, { tex: 'liso', var: 0 }), haste([l * .04, .068, .175], [l * .125, .083, .13], .017, .012, '#b57c3e', 6, co)]),
    peca(new T.ConeGeometry(.043, .05, 3).rotateX(Math.PI).rotateY(Math.PI / 3), ESCURO, { p: [0, -.005, .292], s: [1.15, .8, .7], tex: 'liso' })
  ], pescoco, [0, .1, .28]);
  const queixo = parte([bola([0, -.02, .09], .06, CLARO, [1.05, .5, 1.45], 1, co), bola([0, .002, .085], .05, '#6e2320', [.95, .35, 1.4], 1, { tex: 'liso' }), ...[-1, 1].map(l => peca(new T.ConeGeometry(.0095, .042, 5), '#f7ecd2', { p: [l * .034, .022, .145], tex: 'liso' }))], cab, [0, -.095, .1]);
  parte([-1, 1].map(l => peca(new T.ConeGeometry(.0115, .055, 5).rotateX(Math.PI), '#f7ecd2', { p: [l * .036, -.108, .262], tex: 'liso' })), cab, [0, 0, 0]);
  // patas: as da frente dobram para trás no pulso; as de trás têm a coxa forte
  const pata = (x, z, frente) => { const l = Math.sign(x), cx = parte(frente ? [bola([0, .08, 0], .138, PELO, [.85, 1.25, 1.05], 2, co), peca(tubo([[0, .1, 0], [0, -.16, .01], [0, -.46, -.01]], [.135, .115, .075], 10, 10), PELO, co)] : [bola([0, .06, .02], .19, PELO, [.78, 1.2, 1.12], 2, co), peca(tubo([[0, .12, .02], [0, -.12, .06], [0, -.44, .05]], [.17, .165, .08], 10, 10), PELO, co)], raiz, [x, -.06, z]);
    const cn = parte([bola([0, 0, 0], frente ? .067 : .07, PELO, [1, 1, 1], 1, co), peca(tubo(frente ? [[0, 0, 0], [0, -.2, 0], [0, -.4, .01]] : [[0, 0, 0], [0, -.16, -.055], [0, -.4, -.02]], [.076, .058, .054], 9, 8), PELO, co)], cx, [0, -.45, frente ? 0 : .05]), pe = parte([bola([0, -.03, .05], .08, '#d8a565', [1.02, .68, 1.35], 1, co), ...[-1, 0, 1].map(i => bola([i * .045, -.045, .135], .034, '#c78d4d', [1, .8, 1], 0, co))], cn, [0, -.4, 0]); return { cx, cn, pe, l, frente }; };
  const patas = [pata(-.17, .5, true), pata(.17, .5, true), pata(-.16, -.56, false), pata(.16, -.56, false)];
  const rabo = []; let pai = raiz; [[0, .1, -.86], [0, 0, -.32], [0, 0, -.32]].forEach((o, i) => { const l = [haste([0, 0, 0], [0, 0, -.33], .036 - i * .007, .03 - i * .007, PELO, 7, co)]; if (i === 2) l.push(bola([0, 0, -.38], .06, JUBA[1], [.9, .9, 1.7], 1, { tex: 'fios' })); pai = parte(l, pai, o); rabo.push(pai); });

  let fase = 0, boca = 0, alto = 0, incl = 0, cb = 0, lado = 0; const E = { corpo: g, jeito: 'parado', rugindo: 0, olhar: 0, olharAlto: 0,
    rugir(s = 1.5) { E.rugindo = s; },
    atualizar(dt, t, vel = 0) {
      const w = 1 - Math.exp(-dt * 14); let y = 0, i = 0, c = 0; E.rugindo = Math.max(0, E.rugindo - dt);
      if (E.jeito === 'galope') {
        fase += dt * (6.5 + vel * .82); const s = Math.sin(fase); y = .09 + .13 * Math.sin(fase + 1.1); i = -.13 * s; c = .1 * s;
        patas.forEach((p, k) => { const f = fase + (k % 2 ? .45 : 0) + (p.frente ? 0 : 2.75), a = Math.sin(f), v = Math.max(0, Math.cos(f)); p.cx.rotation.x = mix(p.cx.rotation.x, -(.12 + (p.frente ? 1.0 : .95) * a), w * 1.6 > 1 ? 1 : w * 1.6); p.cn.rotation.x = mix(p.cn.rotation.x, .12 + 1.35 * v, w); p.pe.rotation.x = mix(p.pe.rotation.x, .55 * v - .2 * a, w); });
      } else if (E.jeito === 'andar') {
        fase += dt * vel * 3.1; patas.forEach((p, k) => { const f = fase + [0, Math.PI, Math.PI * 1.5, Math.PI * .5][k], a = Math.sin(f), v = Math.max(0, Math.cos(f)); p.cx.rotation.x = mix(p.cx.rotation.x, -.42 * a, w); p.cn.rotation.x = mix(p.cn.rotation.x, .06 + .6 * v, w); p.pe.rotation.x = mix(p.pe.rotation.x, .25 * v, w); }); y = .012 * Math.sin(fase * 2); c = .12 + .04 * Math.sin(fase * 2);
      } else patas.forEach(p => { p.cx.rotation.x = mix(p.cx.rotation.x, 0, w); p.cn.rotation.x = mix(p.cn.rotation.x, .02, w); p.pe.rotation.x = mix(p.pe.rotation.x, 0, w); });
      const r = Math.min(1, E.rugindo * 3); c += -.42 * r - E.olharAlto; boca = mix(boca, r * (.62 + .06 * Math.sin(t * 31)) + (E.jeito === 'galope' ? .16 + .06 * Math.sin(fase) : 0), 1 - Math.exp(-dt * 11)); queixo.rotation.x = boca;
      alto = mix(alto, y, w); incl = mix(incl, i, w); cb = mix(cb, c, 1 - Math.exp(-dt * 9)); lado = mix(lado, E.olhar, 1 - Math.exp(-dt * 5)); raiz.position.y = ALTO + alto; raiz.rotation.x = incl; pescoco.rotation.set(-incl * .8 + cb * .55, lado * .5, 0); cab.rotation.set(cb * .45, lado * .5, r * .03 * Math.sin(t * 40));
      rabo.forEach((q, k) => { q.rotation.x = (E.jeito === 'galope' ? [.15, .1, .12] : [-.95, .35, .4])[k] + .1 * Math.sin(t * 2 + k); q.rotation.y = (E.jeito === 'galope' ? .12 : .3) * Math.sin(t * (E.jeito === 'galope' ? 7 : 1.7) - k * .8); });
    } };
  return E;
}
