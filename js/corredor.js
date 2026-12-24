// Quem corre na Corrida do Conhecimento: o corpo vem de figuras.js; aqui ficam os movimentos.
import { pessoa } from './figuras.js';

const mix = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
// Cada pose é uma lista de ângulos. "Para a frente" é sempre positivo: coxas (q), joelhos (j), ombros (o), cotovelos (c) e braços abertos (a).
// O primeiro número de cada par é do lado direito de quem corre, e o segundo, do lado esquerdo.
const POSES = {
  parado: { alto: -.004, incl: .02, cab: 0, q: [.02, .02], j: [.03, .03], o: [.02, .02], c: [.22, .22], a: [.1, .1] },
  pular: { alto: .02, incl: .2, cab: -.12, q: [1.42, -.5], j: [1.55, .95], o: [-.5, 1.75], c: [1.1, .7], a: [.55, .4] },
  abaixar: { alto: -.61, incl: -.72, cab: .55, q: [1.62, 1.5], j: [.12, 1.25], o: [-.75, .9], c: [.25, .7], a: [.45, .55] },
  tropecar: { alto: -.2, incl: .92, cab: -.45, q: [.95, -.35], j: [1.1, .8], o: [1.75, 1.35], c: [.5, .75], a: [.45, .7] },
  sentado: { alto: 0, incl: .16, cab: .22, q: [1.45, 1.4], j: [1.35, 1.2], o: [.35, .3], c: [.35, .4], a: [.18, .18] },
  cansado: { alto: -.1, incl: .6, cab: -.42, q: [.42, .42], j: [.5, .5], o: [.62, .62], c: [.42, .42], a: [.12, .12] },
  comemorar: { alto: 0, incl: -.06, cab: -.12, q: [.06, .06], j: [.1, .1], o: [2.75, 2.75], c: [.3, .3], a: [.42, .42] },
  susto: { alto: -.08, incl: -.1, cab: 0, q: [.35, -.2], j: [.5, .25], o: [.7, .7], c: [1.5, 1.5], a: [.35, .35] }
};
const copiar = p => ({ ...p, q: [...p.q], j: [...p.j], o: [...p.o], c: [...p.c], a: [...p.a] });

export function criarCorredor(op = {}) {
  const g = pessoa({ pose: 'em pe', corre: true, cabelo: 'trancas', tom: 0, roupa: '#b0562a', ...op }), U = g.userData, agora = copiar(POSES.parado); let fase = 0, meio = 0, giroCab = 0;
  const E = { corpo: g, pose: 'parado', aoPisar: () => {}, olhar: 0, humor: null, fala: false,
    fixar(nome) { E.pose = nome; Object.assign(agora, copiar(POSES[nome])); },
    // "vel" é a velocidade em metros por segundo; o passo fica mais rápido e mais aberto junto com ela
    atualizar(dt, t, vel = 0) {
      let alvo = POSES[E.pose], k = 13, giro = 0, pes = [0, 0];
      if (E.pose === 'correr') {
        const antes = Math.floor(fase / Math.PI + .5), f = lim(vel / 9, .25, 1.15); fase += dt * (4.6 + vel * .98); if (Math.floor(fase / Math.PI + .5) !== antes) E.aoPisar(); k = 26; giro = .17 * f * Math.sin(fase);
        const lado = p => { const s = Math.sin(p), v = Math.max(0, Math.cos(p + .1)); return { q: .24 + .92 * f * s, j: .24 + 1.5 * f * Math.pow(v, 1.15), o: .12 - 1.0 * f * s, c: 1.42 - .38 * s, pe: .5 * Math.max(0, -s) }; }, A = lado(fase), B = lado(fase + Math.PI);
        alvo = { alto: -.085 + .1 * f * Math.abs(Math.sin(fase)), incl: .12 + .14 * f, cab: -.14, q: [A.q, B.q], j: [A.j, B.j], o: [A.o, B.o], c: [A.c, B.c], a: [.14, .14] }; pes = [A.pe, B.pe];
      } else if (E.pose === 'tropecar') { const s = Math.sin(t * 21); alvo = { ...alvo, o: [alvo.o[0] + s * .5, alvo.o[1] - s * .5], q: [alvo.q[0] * (.6 + .4 * s), alvo.q[1]] }; }
      else if (E.pose === 'comemorar') { const s = Math.abs(Math.sin(t * 5.2)); alvo = { ...alvo, alto: -.05 + s * .16, j: [.35 - s * .3, .35 - s * .3], q: [.2 - s * .16, .2 - s * .16], o: [2.6 + s * .2, 2.6 + s * .2] }; }
      else if (E.pose === 'parado' || E.pose === 'cansado') { const s = Math.sin(t * (E.pose === 'parado' ? 1.8 : 5)); alvo = { ...alvo, incl: alvo.incl + s * (E.pose === 'parado' ? .012 : .04) }; }
      const w = 1 - Math.exp(-dt * k); for (const n of ['alto', 'incl', 'cab']) agora[n] = mix(agora[n], alvo[n], w); for (const n of ['q', 'j', 'o', 'c', 'a']) for (let i = 0; i < 2; i++) agora[n][i] = mix(agora[n][i], alvo[n][i], w);
      meio = mix(meio, giro, w); giroCab = mix(giroCab, E.olhar, 1 - Math.exp(-dt * 8));
      U.raiz.position.y = U.quadril + agora.alto; U.tronco.rotation.set(agora.incl, meio, 0); U.cabeca.rotation.set(agora.cab - agora.incl * .35, giroCab - meio * .8, 0);
      U.lados.forEach((L, i) => { const l = i ? 1 : -1; L.coxa.rotation.x = -agora.q[i]; L.joelho.rotation.x = agora.j[i]; L.pe.rotation.x = mix(L.pe.rotation.x, pes[i], w); L.ombro.rotation.set(-agora.o[i], 0, l * agora.a[i]); L.cotovelo.rotation.x = -agora.c[i]; });
      U.expressao(dt, t, { fala: E.fala, humor: E.humor, olhar: 0 });
    } };
  return E;
}
