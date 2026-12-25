// A manada da Corrida do Conhecimento: zebras na savana, gnus na beira do rio e órix na areia cruzam a pista a galope.
// Os animais foram esculpidos e pintados para este jogo. A figura olha para +z.
import * as T from '../vendor/three.min.js';
import { modelo, textura, esqueleto, vestir } from './pecas.js';
import { ondeBicho, encosta, DE_LADO, DE_FRENTE } from './percurso.js';

const mix = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), suave = x => { x = lim(x); return x * x * (3 - 2 * x); }, frac = x => x - Math.floor(x);
const QUADROS = 24, AGUA = -.62, ALCANCE = 78;   // de quantos metros a manada aparece
// jeito de cada um: inclinação do pescoço no galope, quanto a cabeça balança e quanto o corpo salta
const JEITO = { zebra: { pescoco: .26, cabeca: -.16, balanco: .07, salto: .05 }, gnu: { pescoco: .10, cabeca: -.05, balanco: .09, salto: .07 }, orix: { pescoco: .16, cabeca: -.08, balanco: .05, salto: .06 } };

// Calcula uma volta inteira do galope: para cada quadro, o giro de cada osso e a altura do corpo.
function galope(ossos, { pescoco, cabeca, balanco, salto }) {
  const ix = Object.fromEntries(ossos.map(([n], i) => [n, i])), P = n => { const p = ossos[ix[n]][2]; return [p[1], p[2]]; }, dif = (a, b) => [P(b)[0] - P(a)[0], P(b)[1] - P(a)[1]], tam = v => Math.hypot(v[0], v[1]), ang = v => Math.atan2(v[1], v[0]), gira = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)], norma = x => Math.atan2(Math.sin(x), Math.cos(x));
  const n = ossos.length, saida = new Float32Array(QUADROS * (n + 1));
  const pernas = [['D', false, .46], ['E', false, .35], ['D', true, .10], ['E', true, 0]].map(([l, tras, toque]) => { const q = (tras ? ['quadril', 'coxa', 'perna', 'jarrete', 'pe'] : ['torax', 'braco', 'antebraco', 'canela', 'casco']).map((x, i) => i ? x + l : x), a = dif(q[1], q[2]), b = dif(q[2], q[3]); return { q, tras, toque, La: tam(a), Lb: tam(b), Ta: ang(a), Tb: ang(b), c: dif(q[3], q[4]), pata: P(q[4]), sai: dif(q[0], q[1]) }; });
  for (let k = 0; k < QUADROS; k++) {
    const f = k / QUADROS, G = saida.subarray(k * (n + 1), (k + 1) * (n + 1)), onda = a => Math.cos(6.2832 * (f - a)), por = (o, a) => { G[ix[o]] = a; }, y = salto * (onda(.86) - 1), tronco = .065 * onda(.55), c = onda(.95), gQ = tronco - .17 * c, gT = tronco + .07 * c;
    G[n] = y; por('raiz', tronco); por('quadril', gQ - tronco); por('torax', gT - tronco);
    const R = [P('raiz')[0] + y, P('raiz')[1]], lugar = o => { const v = gira(dif('raiz', o), tronco); return [R[0] + v[0], R[1] + v[1]]; }, pQ = lugar('quadril'), pT = lugar('torax');
    for (const p of pernas) {
      const u = frac(f - p.toque), ap = .23, z0 = p.pata[1], par = p.tras ? [z0 + .52, z0 - .44] : [z0 + .44, z0 - .42]; let alvo, gP, gD;
      if (u < ap) { const s = u / ap; alvo = [p.pata[0] - .012 * Math.sin(Math.PI * s), mix(par[0], par[1], s)]; gP = p.tras ? mix(-.32, .62, Math.pow(s, 1.3)) : mix(-.40, .52, Math.pow(s, 1.25)); gD = mix(.0, .1, s) + .85 * suave((s - .68) / .32); }
      else { const s = (u - ap) / (1 - ap), q = Math.max(0, Math.sin(Math.PI * Math.pow(s, .80))); alvo = [p.pata[0] + (p.tras ? .27 : .36) * Math.pow(q, 1.1), mix(par[1], par[0], suave(s * 1.05))]; gP = p.tras ? mix(.62, -.32, suave(s * 1.05)) + .75 * q : mix(.52, -.40, suave((s - .22) / .72)) + 1.45 * Math.pow(Math.max(0, Math.sin(Math.PI * lim(s * 1.22))), 1.15); gD = gP * .8 + .55 * q; }
      const gp = p.tras ? gQ : gT, pai = p.tras ? pQ : pT, v = gira(p.sai, gp), topo = [pai[0] + v[0], pai[1] + v[1]], w = gira(p.c, gP), ax = alvo[0] - w[0] - topo[0], az = alvo[1] - w[1] - topo[1], D = lim(Math.hypot(ax, az), p.tras ? .40 : .26, (p.La + p.Lb) * .995), t = Math.atan2(az, ax), A = Math.acos(lim((p.La ** 2 + D * D - p.Lb ** 2) / (2 * p.La * D), -1, 1)), B = Math.acos(lim((p.Lb ** 2 + D * D - p.La ** 2) / (2 * p.Lb * D), -1, 1)), l = p.tras ? 1 : -1, g1 = norma(t - l * A - p.Ta), g2 = norma(t + l * B - p.Tb);
      por(p.q[1], norma(g1 - gp)); por(p.q[2], norma(g2 - g1)); por(p.q[3], norma(gP - g2)); por(p.q[4], norma(gD - gP));
    }
    const b = balanco * onda(.62); por('pescoco1', pescoco - gT * .7 + b); por('pescoco2', pescoco * .3 - gT * .2 + b * .5); por('cabeca', cabeca - b * 1.2); por('rabo1', .75 + .16 * onda(.2) - gQ); por('rabo2', .22 + .22 * onda(.4));
  }
  return { saida, n };
}

export async function criarManada(cena, { leve, dobrar, soltar, chaoEm }) {
  const [M, map] = await Promise.all([modelo('bichos'), textura('bichos', { cor: true, nitidez: leve ? 4 : 8 })]), pele = dobrar(new T.MeshLambertMaterial({ map, vertexColors: true }), 'bicho-vivo'), LUGARES = leve ? 11 : 16, grupos = {};
  for (const nome in M.H.esqueletos) { const ossos = M.H.esqueletos[nome], G = galope(ossos, JEITO[nome]); grupos[nome] = Array.from({ length: LUGARES }, () => { const S = esqueleto(ossos), g = new T.Group(), m = vestir(M.malhas[nome], pele, S); g.add(S.raiz, m); g.visible = false; m.receiveShadow = false; cena.add(g); return { g, m, S, G, y0: ossos[0][2][1], fase: 0 }; }); }
  let manadas = [], ativa = null, avanco = 0;
  const E = {
    grupos,
    montar(filas) { E.esconder(); manadas = []; for (const f of filas) if (f.bichos) (manadas[f.manada] ||= { bicho: f.bicho, lista: [], ini: f.d, fim: f.d }, manadas[f.manada].lista.push(...f.bichos), manadas[f.manada].fim = f.d); for (const m of manadas) m?.lista.sort((a, b) => a.extra - b.extra); avanco = 0; },
    esconder() { for (const n in grupos) for (const q of grupos[n]) q.g.visible = false; ativa = null; },
    voltar() { avanco = 0; E.esconder(); },
    // a pessoa, em (x, d), encostou em algum animal desta fileira?
    bateu(f, x, d) { return f.bichos.some(b => !b.extra && encosta(b, x, d)); },
    // devolve o quanto a manada está perto (0 a 1) e de que lado ela vem
    atualizar(dt, t, d, vel, correndo) {
      if (!correndo) avanco += 9 * dt; const s = d + avanco, m = manadas.find(q => q && s > q.ini - ALCANCE && s < q.fim + 9); if (m !== ativa) { E.esconder(); ativa = m; } if (!m) return { perto: 0, lado: 0 };
      const v = correndo ? vel : 9, L = grupos[m.bicho]; let perto = 0, lado = 0;
      m.lista.forEach((b, i) => {
        const q = L[i]; if (!q) return; const falta = b.d - s, p = ondeBicho(b, s), longe = p.d - d; q.g.visible = falta < ALCANCE && falta > -6 && longe > -7; if (!q.g.visible) return;
        const chao = chaoEm(p.x, p.d), nada = chao < AGUA - .5, y = Math.max(chao, AGUA - .62); q.fase = frac(q.fase + dt * (.9 + v * .13) * (b.fase * .1 + .95));
        q.g.position.set(p.x, y, -p.d); q.g.scale.setScalar(b.tam); q.g.rotation.set(0, Math.atan2(b.lado * DE_LADO, DE_FRENTE) + .07 * Math.sin(t * .9 + b.fase * 9), 0, 'YXZ');
        // o galope: lê a volta pronta e mistura dois quadros vizinhos
        const { saida, n } = q.G, f = frac(q.fase + b.fase) * QUADROS, a = Math.floor(f) % QUADROS, k = f - Math.floor(f), A = a * (n + 1), B = ((a + 1) % QUADROS) * (n + 1); for (let j = 0; j < n; j++) q.S.B[j].rotation.x = mix(saida[A + j], saida[B + j], k); q.S.raiz.position.y = q.y0 + mix(saida[A + n], saida[B + n], k);
        const sombra = longe < 34; if (q.m.castShadow !== sombra) q.m.castShadow = sombra;
        const z = suave((62 - Math.abs(longe)) / 50) * (falta < 0 ? 1 + falta / 6 : 1); perto = Math.max(perto, z); lado += p.x * z;
        if (longe < 46 && Math.random() < dt * (leve ? 12 : 18)) soltar(p.x - b.lado * .5, y + (nada ? .75 : .05), -p.d - .4, 1, nada || chao < AGUA ? 'agua' : m.bicho === 'orix' ? 'nuvemClara' : 'nuvem', 0, nada ? 1.6 : 3.4);
      });
      return { perto: lim(perto), lado: lim(lado / 30, -1, 1), bicho: m.bicho };
    }
  };
  return E;
}
