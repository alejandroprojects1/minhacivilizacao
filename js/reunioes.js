// Etapa 1 da Jornada 5: a dupla refaz com as mãos quatro reuniões do passado e leva a mesma briga a três formas de decidir
import { J, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { circulos, bandeja, acharNaCena, escolherComCalma } from './nacena.js';
import { desenho } from './desenhos5.js';

const seguidos = (de, n) => Array.from({ length: n }, (_, i) => de + i), pausa = ms => espera(J.suave ? 60 : ms), pedir = texto => bandeja([], () => {}, { texto });
// quem é quem em cada reunião (a ordem é a das figuras em visoes.js)
const EGITO = { lavrador: 26, escriba: 2, farao: 0, povo: [4, 8, 13, 17, 22] }, ROMA = { senado: seguidos(0, 9), fora: seguidos(9, 21) }, ATENAS = [seguidos(0, 19), seguidos(19, 4), seguidos(23, 3), seguidos(26, 4)], VOTOS = [seguidos(0, 18), seguidos(18, 12)];

// a palavra passa de mão em mão: a dupla toca em quem espera por ela
async function passarPalavra(V, ordem, { texto, aoPassar = null }) {
  const pede = pedir(texto); V.palavra(ordem[0]); V.revelar([ordem[0]]);
  for (let n = 1; n < ordem.length; n++) { await new Promise(ok => { const R = circulos([{ id: 'vez', p: V.cabeca(ordem[n], .1), texto: '', classe: 'anel-b' }], () => { R.fim(); ok(); }); }); som.conta(); await V.levar(ordem[n - 1], ordem[n], 480); V.revelar([ordem[n]]); aoPassar?.(n / (ordem.length - 1)); }
  pede.fim();
}
const REUNIR = {
  // o pedido sobe de degrau em degrau, e a ordem desce
  async egito(q, V, contar) {
    const E = [EGITO.lavrador, EGITO.escriba, EGITO.farao], pede = pedir(q.pede); let em = 0, livre = true; V.postura([E[0]], 'pe'); V.palavra(E[0]); contar(q.fazer);
    await new Promise(ok => { const R = circulos(E.map((n, k) => ({ id: String(k), p: V.cabeca(n, k ? .15 : .55), texto: '', rotulo: q.lugares[k], aberto: true, classe: 'anel-b' })), async id => {
      if (!livre) return; if (+id !== em + 1) { som.erro(); return contar(q.pulou); } livre = false; R.travar(true); R.marcar(id, true); som.conta(); await V.levar(E[em], E[em + 1], 800); em++; livre = true; R.travar(false); if (em === 2) { pede.fim(); R.fim(); ok(); }
    }); R.marcar('0', true); });
    V.revelar([EGITO.farao]); som.estrela(); await pausa(500); contar(q.desce); await V.levar(EGITO.farao, EGITO.escriba, 600); let de = EGITO.escriba; for (const n of EGITO.povo) { som.batida(0); await V.levar(de, n, 420); V.revelar([n]); de = n; } V.palavra(null); V.revelar();
  },
  // quem está nos degraus e quem espera em pé, do lado de fora
  async roma(q, V, contar) {
    contar(q.fazer); await acharNaCena([{ id: 'senado', p: V.meio(ROMA.senado, .3), certo: true, rotulo: q.lugares[0], texto: '', classe: 'anel-b' }, { id: 'fora', p: V.meio(ROMA.fora, .1), rotulo: q.lugares[1], texto: '', classe: 'anel-b', diz: q.errado }], t => t ? contar(t) : V.revelar());
    som.estrela();
  },
  // a mesma pergunta para cada grupo: só um deles levanta a mão
  async atenas(q, V, contar) {
    const pede = pedir(q.pede); contar(q.fazer);
    await new Promise(ok => circulos(ATENAS.map((g, k) => ({ id: String(k), p: V.meio(g, k ? .3 : .55), texto: '?', classe: 'peca-b' })), (id, R) => { const k = +id, g = ATENAS[k]; V.revelar(g); if (k) som.erro(); else { V.postura(g.slice(1), 'braco'); som.acerto(); } R.marcar(id, !k, q.lugares[k]); if (!R.faltam()) { pede.fim(); setTimeout(() => { R.fim(); ok(); }, J.suave ? 900 : 1700); } }));
  },
  async tupinamba(q, V, contar) { contar(q.fazer); await passarPalavra(V, [9, 1, 7, 3, 5, 4], { texto: q.pede }); V.palavra(null); V.revelar(); som.estrela(); }
};
export async function reunir(id, q, V, contar) { await REUNIR[id](q, V, contar); await contar(q.fim); }

// ---------- a mesma briga em três reuniões: a noite passa mais ou menos depressa, e cada forma tem um preço
const PROVAR = {
  conselho: (G, V, noite) => passarPalavra(V, [9, 2, 6, 0, 8, 4], { texto: G.nome, aoPassar: v => noite(v) }),
  // as mãos sobem uma a uma, e a dupla vê a contagem
  assembleia: (G, V, noite) => new Promise(ok => {
    const pede = pedir(G.nome); let livre = true; circulos(VOTOS.map((g, k) => ({ id: String(k), p: V.meio(g, .5), texto: '', classe: 'anel-b' })), async (id, R) => {
      if (!livre) return; livre = false; const g = VOTOS[+id]; R.travar(true); for (let i = 0; i < g.length; i++) { V.postura([g[i]], 'braco'); V.revelar([g[i]]); if (i % 2) som.toque(); pede.texto(String(i + 1)); await espera(J.suave ? 30 : 85); } som.conta(); R.marcar(id, true, G.votos[+id]); noite(R.faltam() ? .25 : .5); R.travar(false); livre = true; pede.texto(G.nome); if (!R.faltam()) { pede.fim(); setTimeout(() => { R.fim(); ok(); }, J.suave ? 900 : 1500); }
    });
  }),
  lideranca: (G, V, noite) => new Promise(ok => { const pede = pedir(G.nome), R = circulos([{ id: 'uma', p: V.cabeca(0, .1), texto: '', classe: 'anel-b' }], async () => { R.fim(); pede.fim(); V.revelar([0]); som.estrela(); noite(.08); await V.levar(0, 11, 360); V.palavra(null); V.revelar(); ok(); }); })
};
export async function provarFormas(G, E, V, contar, { giro, olhar }) {
  for (const id of Object.keys(PROVAR)) { V.formar(id, giro); ui.medidor(E.noite, 0, 'cena canto'); await olhar(id); await pausa(700); contar(G[id].fazer); await PROVAR[id](G[id], V, v => ui.medidor(E.noite, v, v > .9 ? 'cena fraco canto' : 'cena canto')); await contar(G[id].fim); ui.medidor(''); }
}
export async function escolherGoverno(G, E, V, contar, giro) {
  contar(E.escolher); const id = await escolherComCalma(Object.entries({ conselho: 'roda', assembleia: 'voto', lideranca: 'uma' }).map(([id, d]) => ({ id, icone: desenho(d), nome: G[id].nome })), { texto: E.escolher, botao: E.este, aoVer: k => { V.formar(k, giro); setTimeout(() => { if (k === 'assembleia') V.postura(seguidos(0, 30), 'braco'); V.revelar(); }, J.suave ? 0 : 1300); contar(G[k].pesa); } }); return id;
}
export const escolherLimite = async (Q, contar) => { contar(Q.pergunta); return +await escolherComCalma(['troca', 'olho', 'fala'].map((d, i) => ({ id: String(i), icone: desenho(d), nome: Q.curtas[i] })), { texto: Q.pergunta, botao: Q.este }); };
