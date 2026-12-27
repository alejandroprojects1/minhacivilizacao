// A tela de abertura: o retrato de quem vive cada jornada, de perto e olhando para quem chega.
// A cada jornada aparece mais gente, até o povo inteiro se reunir na oitava.
// As pessoas do retrato existem só na abertura; as da história ficam onde estão, escondidas da câmera até o jogo começar.
import * as T from '../vendor/three.min.js';
import { M, J, cena, cam, mundo, lente } from './motor.js';
import { altura } from './mundo.js';
import { pessoa } from './figuras.js';
import { ELENCO, animarGente, rocha, couroNoChao } from './gente.js';
import { malha } from './parada.js';

const A = ELENCO, JOVEM = { pose: 'em pe', tom: 2, roupa: '#a5673a', cabelo: 'trancas', pintura: 'testa', brinco: '#f3ead8' }, PESCADORA = { pose: 'em pe', tom: 1, roupa: '#7f8d6a', cabelo: 'coque', pintura: 'faixas', brinco: '#fdf1da' };
const MONTANHA = { pose: 'em pe', tom: 1, roupa: '#6d5a4a', cabelo: 'curto', pintura: 'faixas', brinco: '#1d1a24' }, LITORAL = { pose: 'em pe', tom: 3, roupa: '#5f8a8c', cabelo: 'coque', brinco: '#f3ead8', pintura: 'pontos' };
const DE_PE = { pose: 'em pe' }, TECELA = { ...A['Mulher do grupo'], ...DE_PE }, MENINA = { ...A.Menina, ...DE_PE }, MENINO = { ...A.Menino, ...DE_PE };

// em: o lugar do grupo; giro: de que lado a câmera olha para ele; hora: a luz; alto e meio: altura do centro do quadro e metade do que ele mostra, em metros
// cada pessoa: jeito, passos para a direita, passos na direção da câmera e quanto se vira
const CENAS = {
  1: { em: [1.7, 3.9], giro: .3, longe: 3.4, hora: .2, luz: [-.95, 1.6], alto: .98, meio: .6, gente: [[A['Ancião'], 0, 0, .05], [MENINA, .74, .12, -.2]] },
  2: { em: [2.2, 3.4], giro: .25, longe: 4, hora: 1.34, alto: 1.32, meio: .6, gente: [[A['Mãe'], -.2, .3, .1], [A['Caçador'], .5, -.4, -.12]] },
  3: { em: [2.2, 3.4], giro: .25, longe: 4.2, hora: 1.4, alto: 1.28, meio: .62, gente: [[JOVEM, -.36, .2, .15], [A['Caçador'], .52, -.35, -.1], [MENINO, .1, .62, 0]] },
  4: { em: [2.2, 3.4], giro: .25, longe: 4.4, hora: 1.2, alto: 1.26, meio: .64, gente: [[TECELA, -.48, .2, .16], [A['Mãe'], .44, .05, -.14], [MENINA, 0, .7, 0]] },
  5: { em: [1.2, 3.2], giro: .3, longe: 4.4, hora: 2, luz: [-.62, 1.5], alto: 1.16, meio: .68, gente: [[A['Ancião'], -.1, .5, .05], [JOVEM, -.66, -.2, .15], [TECELA, .64, -.25, -.15]] },
  6: { praca: true, longe: 4.6, hora: 1.24, alto: 1.24, meio: .68, gente: [[A['Mãe'], -.66, .05, .15], [JOVEM, 0, -.2, 0], [A['Caçador'], .66, -.3, -.15], [MENINA, .34, .6, -.05]] },
  7: { praca: true, longe: 4.8, hora: 1.34, alto: 1.2, meio: .72, gente: [[A['Ancião'], -.12, .5, 0], [TECELA, -.84, -.05, .2], [A['Mãe'], -.36, -.6, .05], [MONTANHA, .6, -.35, -.1], [MENINO, .86, .45, -.15]] },
  8: { praca: true, longe: 5.4, hora: 1.46, alto: 1.18, meio: .8, gente: [[A['Ancião'], -.08, .5, 0], [TECELA, -.98, .05, .2], [JOVEM, -.5, -.3, .1], [A['Mãe'], .62, -.2, -.08], [LITORAL, 1.12, -.05, -.2], [MONTANHA, .04, -.85, 0], [MENINA, -.62, .85, .12], [MENINO, .62, .85, -.15], [A['Caçador'], -1.42, -.6, .25]] },
  visita: { praca: true, longe: 4.6, hora: 1.24, alto: 1.2, meio: .68, gente: [[A['Ancião'], 0, .4, 0], [LITORAL, -.64, -.15, .15], [MONTANHA, .6, -.25, -.12]] }
};
const suave = t => t * t * (3 - 2 * t), V = () => new T.Vector3();

// na aldeia, cada dupla monta as casas em outro lugar: o retrato procura, perto da praça, um canto livre com casas ao fundo
function cantoDaAldeia(c, C) {
  const gente = M.camp.todos.map(g => g.position), larg = .55 + C.gente.reduce((m, p) => Math.max(m, Math.abs(p[1])), 0), L = C.longe, tg = larg / L * 1.12, esq = larg / L * 2.7, O = [];
  for (const o of mundo.obstaculos) { const x = o.x - c.x, z = o.z - c.z; if (o.r > 0 && Math.hypot(x, z) < 30 && !gente.some(p => Math.hypot(p.x - o.x, p.z - o.z) < .1)) O.push({ x, z, r: o.r + (o.r >= 1.3 ? .8 : 0), casa: o.r >= 1.3, fogo: Math.hypot(x, z) < .1 }); }
  let melhor = -1e9, achado = null;
  for (let ex = -7; ex <= 7; ex++) for (let ez = -7; ez <= 7; ez++) {
    if (O.some(o => Math.hypot(o.x - ex, o.z - ez) < o.r + .5)) continue;
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * Math.PI * 2, s = Math.sin(a), k = Math.cos(a), px = ex + s * L, pz = ez + k * L; let nota = -.06 * Math.hypot(ex, ez), casas = 0;
      for (const o of O) {
        const x = (o.x - px) * k - (o.z - pz) * s, z = -(o.x - px) * s - (o.z - pz) * k; if (Math.hypot(x, z) < o.r + .6) { nota -= 30; break; }
        if (z < 0 || z > 26 || x + o.r < -esq * z || x - o.r > tg * z) continue;
        if (z < L + .9 && x + o.r > -tg * z) nota -= o.r < .3 ? 2 : 12; else if (z < 9) nota -= o.fogo ? -1.5 : (9.5 - z) * Math.min(1.5, o.r) * .5; else if (o.casa) casas++;
      }
      nota += Math.min(4, casas) * .9; if (nota > melhor) { melhor = nota; achado = [ex, ez, a]; }
    }
  }
  return { em: [c.x + achado[0], c.z + achado[1]], giro: achado[2] };
}

export function retratar(n) {
  const C = CENAS[n]; let { em, giro } = C;
  if (C.praca) ({ em, giro } = cantoDaAldeia(M.camp.praca, C));
  const G = new T.Group(), fx = Math.sin(giro), fz = Math.cos(giro), lugar = (u, v) => [em[0] + fz * u + fx * v, em[1] - fx * u + fz * v], olho = V(), foco = V(), alvo = V(), chao = altura(em[0], em[1]);
  const gente = C.gente.map(([cfg]) => { const m = pessoa(cfg); m.userData.nome = ''; G.add(m); return m; });
  // a pedra em que o ancião se senta
  const banco = !C.gente.some(([cfg]) => cfg.pose === 'banco') ? null : malha([rocha([-.05, .16, -.13], [.44, .3, .36], '#a08a78', 12), couroNoChao([-.04, .47, -.09], .24, '#8a5630', 3)]); if (banco) G.add(banco);
  cena.add(G);
  // quem é da história sai do quadro sem mudar de lugar nem de estado; as figuras de luz da quinta jornada também esperam
  const fora = [], esconder = o => o.traverse(f => { if (f.layers.mask === 1) { f.layers.set(1); fora.push(f); } });
  cena.traverse(o => { if (o.userData?.expressao && !gente.includes(o) && Math.hypot(o.position.x - em[0], o.position.z - em[1]) < 9) esconder(o); }); M.camp.visoes?.luzes.forEach(esconder);
  // a luz do fogo vem para perto dos rostos, um pouco de lado, e volta ao lugar no fim
  const luz = M.camp.fogueira.luz, daLuz = luz.position.clone(), forca = luz.intensity; { const [x, z] = lugar(...(C.luz || [-1.25, 1.75])), p = V().set(x, chao + C.alto + .7, z); luz.position.copy(luz.parent.worldToLocal(p)); }
  mundo.definirHora(C.hora); mundo.capinar(em[0], em[1], 1.7);

  let desde = null, deitado = null, meio = 1, centro = 0;
  // deitado, o grupo se abre; em pé, todos ficam mais juntos, como em uma fotografia
  const arrumar = () => {
    const junto = deitado ? 1 : gente.length > 3 ? .74 : .84, U = []; C.gente.forEach(([cfg, u, v, vira], i) => {
      const m = gente[i], [x, z] = lugar(u * junto, v * (deitado ? 1 : 1.2)), larg = cfg.crianca ? .22 : cfg.objeto === 'lanca' || cfg.objeto === 'cajado' ? .42 : .3; U.push(u * junto - (larg > .4 ? .3 : larg), u * junto + larg);
      m.position.set(x, altura(x, z), z); m.rotation.y = Math.atan2(em[0] + fx * C.longe - x, em[1] + fz * C.longe - z) + vira; if (cfg.pose === 'banco' && banco) { banco.position.copy(m.position); banco.rotation.y = m.rotation.y; }
    }); centro = (Math.min(...U) + Math.max(...U)) / 2; meio = (Math.max(...U) - Math.min(...U)) / 2 + .06;
  };
  const viver = (dt, t) => {
    // de vez em quando, uma pessoa olha para a outra e volta a olhar para quem chega
    const vez = Math.floor(t / 5.2) % (gente.length * 2), quem = gente[vez >> 1], para = gente[((vez >> 1) + 1) % gente.length];
    for (const g of gente) { if (vez % 2 && g === quem) alvo.set(para.position.x, para.position.y + para.userData.alturaOlhos, para.position.z); else alvo.copy(olho); animarGente([g], dt, t, alvo, g, cam, { fala: false, humor: null, sorriso: .36 }); }
  };
  const quadro = (dt, t) => {
    const w = innerWidth, h = innerHeight, asp = w / h, novo = desde === null; desde ??= t; if (deitado !== asp > 1) { deitado = asp > 1; arrumar(); }
    // a câmera chega um pouco mais perto e depois só respira
    const s = t - desde, k = J.suave ? 1 : suave(Math.min(1, s / 7)), vai = J.suave ? 0 : 1, longe = C.longe * (1.1 - .1 * k), a = giro + vai * .035 * Math.sin(s * .13), [cx, cz] = lugar(centro, 0);
    foco.set(cx, chao + C.alto, cz); olho.set(cx + Math.sin(a) * longe, 0, cz + Math.cos(a) * longe); olho.y = Math.max(altura(olho.x, olho.z) + .5, foco.y + .12 + vai * .03 * Math.sin(s * .21));
    const parte = deitado ? Math.min(.58, .34 + .11 * asp) : 1, abre = Math.max(C.meio / (deitado ? .94 : .46), meio / (asp * parte));
    cam.position.copy(olho); cam.lookAt(foco); cam.fov = 2 * Math.atan(abre / C.longe) * 180 / Math.PI;
    // deitado, o grupo fica à direita do nome; em pé, entre o nome e os botões
    cam.setViewOffset(w, h, deitado ? -w * (.5 - parte / 2) : 0, deitado ? 0 : -h * .03, w, h); cam.updateProjectionMatrix();
    if (!M.camp.fogueira.acesa) luz.intensity = 6 + .5 * Math.sin(t * 2.1);
    if (novo) for (let i = 0; i < 40; i++) viver(.05, i * .05); viver(dt, s);
  };
  quadro.fim = () => { cena.remove(G); fora.forEach(f => f.layers.set(0)); luz.position.copy(daLuz); luz.intensity = forca; cam.clearViewOffset(); lente.suja = true; mundo.definirHora(J.hora); };
  M.retrato = quadro;
}
