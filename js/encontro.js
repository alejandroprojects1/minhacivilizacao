// Etapa 3 da Jornada 3: o encontro com o Povo da Costa. Sem língua em comum, a dupla se entende por gestos, oferece o que falta e combina uma relação; depois, monta a jangada
import * as T from '../vendor/three.min.js';
import { altura, bola, NIVEL_AGUA } from './mundo.js';
import { malha, cesto } from './parada.js';
import { J, cena, voar, espera, golpear, render } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { bandeja, circulos, gesto, animar } from './nacena.js';
import { OBJETOS } from './desenhos3.js';
const V = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight;
const traco = d => `<svg viewBox="0 0 60 50" aria-hidden="true" fill="none" stroke="#fdf1da" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const MAO = '<path d="M-7 17v-11l-7-8q-1-4 3-3l5 5v-13q0-3 2.500-3t2.500 3v9-11q0-3 2.500-3t2.500 3v11-9q0-3 2.300-3t2.300 3v10-6q0-2.500 2.200-2.500t2.200 2.500v13q0 8-6 12"/>', GENTE = (x, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="13" r="5"/><path d="M-9 41q0-18 9-18t9 18"/></g>`;
const GESTOS = {
  maos: traco(`<g transform="translate(18 25)">${MAO}</g><g transform="translate(42 25) scale(-1 1)">${MAO}</g>`),
  esperar: traco(`${GENTE(20)}<circle cx="43" cy="21" r="11"/><path d="M43 14v7l5 3"/>`),
  presente: traco('<path d="M12 24h36q-2 18-10 20h-16q-8-2-10-20z" fill="#8a5630"/><circle cx="21" cy="18" r="6" fill="#b2321c"/><circle cx="33" cy="15" r="7" fill="#c98a3a"/><circle cx="42" cy="19" r="4.500" fill="#b2321c"/>'),
  gritar: traco('<circle cx="21" cy="25" r="13"/><path d="M17 20h.1M25 20h.1"/><ellipse cx="21" cy="30" rx="5" ry="4.500" fill="#fdf1da"/><path d="M41 17l9-6M43 25h11M41 33l9 6"/>'),
  lanca: traco(`${GENTE(22, 5, .9)}<path d="M31 29l11-9M46 46L40 6"/><path d="M36 9l3-8 7 7z" fill="#fdf1da"/>`),
  costas: traco(`${GENTE(24)}<path d="M36 25h16M45 18l7 7-7 7"/>`),
  agua: traco('<path d="M22 6h10v6q9 4 9 16t-14 17q-14-3-14-17t9-16z" fill="#8a5630"/><path d="M50 14q5 7 5 10a5 5 0 0 1-10 0q0-3 5-10z" fill="#8fc7d8" stroke="#8fc7d8"/>'),
  embora: traco('<path d="M8 32l22-3v-7l20 5q4 1 4 4t-4 4l-14 2v6H20l-12-3z"/><path d="M8 28v18"/>'),
  fogo: traco('<path d="M30 6q12 12 12 23a12 12 0 0 1-24 0q0-7 6-12 0 6 4 7 5-7 2-18z" fill="#d8672c"/><path d="M12 45l36-6M12 39l36 6"/>'),
  correr: traco('<circle cx="37" cy="9" r="5"/><path d="M33 17l-7 13 9 5-3 12M26 30l-6 8-10 1M33 18l9 7 8-3M31 18l-10 3-4 7M4 14h10M2 22h9"/>')
};
const LACOS = [
  traco('<circle cx="22" cy="25" r="13"/><circle cx="38" cy="25" r="13"/>'),
  traco('<path d="M12 19a19 15 0 0 1 35-4M48 31a19 15 0 0 1-35 4"/><path d="M49 5l-2 10-10-2M11 45l2-10 10 2"/><circle cx="30" cy="25" r="4" fill="#f3b65c" stroke="none"/>'),
  traco(`${GENTE(13, 8, .75)}${GENTE(29, 2, .9)}<path d="M41 27h14M49 20l7 7-7 7"/>`)
];

// ---------- a conversa por gestos: cada gesto calmo aproxima, cada gesto brusco afasta.
// "roda" é o lugar de cada pessoa em volta de C; "eu" é onde a dupla está; o primeiro do grupo é quem mais se aproxima. Devolve os erros
async function porGestos(d, { contar, camp, gente, roda, C, eu, aoUsar = () => {} }) {
  const r = Math.hypot(eu.x - C.x, eu.z - C.z), ux = (eu.x - C.x) / r, uz = (eu.z - C.z) / r, lugar = (i, p) => { const k = p * .55 * (i ? .45 : 1); return [C.x + roda[i][0] + ux * k, C.z + roda[i][1] + uz * k]; };
  // "perto" vai de -1.6 (longe, com medo) a 3 (lado a lado); todos ficam de frente para a dupla
  const mexer = (p, ms) => { const de = gente.map(g => [g.position.x, g.position.z]), ate = gente.map((_, i) => lugar(i, p)); return animar(ms, t => { const s = t * t * (3 - 2 * t); gente.forEach((g, i) => { const x = de[i][0] + (ate[i][0] - de[i][0]) * s, z = de[i][1] + (ate[i][1] - de[i][1]) * s; camp.mudar(g, x, z, [eu.x, eu.z]); g.position.y = altura(x, z) + (J.suave || t >= 1 ? 0 : .035 * Math.abs(Math.sin(t * 9))); }); }); };
  const olhar = (p, s = 1) => { const x = eu.x - ux * .6 * p, z = eu.z - uz * .6 * p, a = V(x, altura(x, z) + 1.62, z), b = V(C.x + .1, altura(C.x, C.z) + (largo() ? .62 : .95), C.z + .2); if (!largo()) a.lerp(b, .1); return voar(a, b, s); };
  let conf = .22, erros = 0; const medir = () => ui.medidor(d.medidor, conf, conf < .2 ? 'cena fraco' : 'cena'); J.camera = 'voo'; await Promise.all([olhar(0, 1.2), mexer(0, 900)]); medir(); contar(d.chegar);
  await new Promise(ok => { let bons = 0; bandeja(d.gestos.map(g => ({ id: g.id, nome: g.nome, icone: GESTOS[g.id] })), async (id, R) => {
    const g = d.gestos.find(x => x.id === id); R.travar(true);
    if (g.bom) { bons++; conf = Math.min(1, .22 + bons * .26); R.usar(id); som.acerto(); medir(); aoUsar(id); await Promise.all([contar(g.diz), mexer(bons, 1200), olhar(bons, 1.2)]); if (bons === 3) { R.fim(); ok(); return; } }
    else { erros++; conf = Math.max(.08, conf - .16); R.errar(id); som.erro(); if (id === 'correr' && !J.suave) olhar(bons + 1.4, .35).then(() => olhar(bons, .8)); golpear(); medir(); await Promise.all([contar(g.diz), mexer(bons - 1.6, 420).then(() => espera(900)).then(() => mexer(bons, 1100))]); }
    R.travar(false);
  }); });
  await contar(d.fim); ui.medidor(''); return erros;
}

export async function aproximarSe(d, { contar, camp, C, trocar }) {
  const K = camp.costa[2], eu = { x: C.x - 6.4, z: C.z + 4.4 }, fruta = malha([...cesto([0, 0, 0], .2, ['#b2321c', '#c98a3a', '#a5341a'])]); fruta.visible = false; cena.add(fruta);
  let erros = await porGestos(d, { contar, camp, gente: camp.costa, roda: [[-.7, .1], [1.5, .3], [.75, .95]], C, eu, aoUsar(id) { if (id === 'presente') { const x = eu.x + (C.x - eu.x) * .55, z = eu.z + (C.z - eu.z) * .55; fruta.position.set(x, altura(x, z), z); fruta.visible = true; } if (id === 'esperar') som.estrela(); } }); fruta.visible = false;


  // ---------- a troca: a bolsa tem quatro coisas, e cada pedido se mostra sem palavras
  const H = V(C.x + .5, altura(C.x + .5, C.z + .5) + .3, C.z + .5), alvos = [H, V(K.position.x, K.position.y + .95, K.position.z)];
  let B = null; for (const [n, r] of d.trocas.entries()) {
    const b = alvos[n], a = n ? V(b.x + (eu.x - b.x) * .3, b.y + .35, b.z + (eu.z - b.z) * .3) : V(b.x - .7, b.y + 1.5, b.z + 3.1); if (!largo()) a.lerp(b, -.25); const c = b.clone(); c.y -= (n ? .62 : .3) - (largo() ? 0 : .15); await voar(a, c, 1); contar(r.pedir);
    B ||= {}; await new Promise(ok => { const itens = Object.entries(d.bolsa).filter(([id]) => !B[id]).map(([id, nome]) => ({ id, nome, icone: OBJETOS[id] })); bandeja(itens, async (id, R) => {
      if (id !== r.quer) { erros++; som.erro(); R.errar(id); R.travar(true); await contar(r.errou); R.travar(false); return; }
      R.usar(id); R.travar(true); B[id] = 1; som.acerto(); trocar(id, K); await contar(r.ok); R.fim(); ok();
    }, { texto: d.oferecer }); });
  }
  return erros;
}
// quem chegou um dia agora recebe: os mesmos gestos, do outro lado
export const receber = (d, { contar, camp, C, eu }) => { const gente = camp.chegantes(C); som.agua(); return porGestos(d, { contar, camp, gente, roda: [[0, 0], [-1.1, -.35], [.85, -.5]], C, eu, aoUsar(id) { if (id === 'agua') som.agua(); if (id === 'fogo') som.estrela(); } }); };
// uma escolha da dupla, feita com desenhos
export const escolherRelacao = (q, { contar }) => new Promise(ok => { contar(q.pergunta); bandeja(q.opcoes.map(([nome], i) => ({ id: String(i), nome, icone: LACOS[i] })), async (id, R) => { R.travar(true); R.usar(id); som.acerto(); await contar(q.opcoes[+id][1]); R.fim(); ok(+id); }, { texto: q.sobre }); });
// o colar de contas que passa para o pescoço da criança
export function colarDeContas(g) {
  const L = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; L.push(bola([Math.sin(a) * .098, -.03 * Math.cos(a), Math.cos(a) * .088], .0145, i % 3 ? '#f6ecd9' : '#d9b98c', [1, 1, 1], 1)); }
  const m = malha(L), y = g.userData.alturaOlhos - .235; m.position.set(0, y, .012); g.add(m); m.scale.setScalar(.01); animar(600, t => { m.scale.setScalar(Math.max(.01, t)); }); return m;
}

// ---------- a jangada: empurrar os troncos, dar os nós e levar a carga
export async function construirJangada(d, { contar, jangada }) {
  const p = jangada.position, y0 = p.y, S = { troncos: 1, nos: [], carga: false }, ver = () => { jangada.userData.mostrar(S); render.shadowMap.needsUpdate = true; }, balanco = (f = .1) => animar(620, t => { p.y = y0 - f * Math.sin(t * Math.PI) * (1 - t * .4); }); ver();
  const a = V(p.x - 3.2, NIVEL_AGUA + 3.1, p.z + 3.6), b = V(p.x, NIVEL_AGUA + (largo() ? .1 : .3), p.z); if (!largo()) a.lerp(b, -.3); J.camera = 'voo'; await voar(a, b, 1.1); contar(d.empurrar);
  await new Promise(ok => { let livre = true; const g = gesto(d.botao, async () => { if (!livre || S.troncos >= 5) return; livre = false; S.troncos++; golpear(); som.bater(); som.agua(); ver(); if (S.troncos >= 5) g.fim(); await balanco(); livre = true; if (S.troncos >= 5) ok(); }); });
  som.acerto(); contar(d.amarrar);
  await new Promise(ok => { circulos([-1.3, 0, 1.3].map((z, i) => ({ id: String(i), p: [p.x - .75, p.y + .5, p.z + z], texto: String(i + 1), rotulo: d.no })), (id, R) => { S.nos.push(+id); som.escovar(); setTimeout(som.bater, 160); ver(); balanco(.04); R.marcar(id, true); if (!R.faltam()) setTimeout(() => { R.fim(); ok(); }, 900); }); });
  som.acerto(); contar(d.carregar); await new Promise(ok => { const g = gesto(d.carga, () => { g.fim(); S.carga = true; som.colher(); ver(); balanco(.12); ok(); }); }); await contar(d.pronta);
}
