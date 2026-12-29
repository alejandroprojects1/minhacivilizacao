// Etapa 4 da Jornada 5: a história no tambor, as três marcas da convivência por dentro e o combinado que muda
import * as T from '../vendor/three.min.js';
import { altura, haste, peca } from './mundo.js';
import { malha } from './parada.js';
import { J, cam, cena, voar, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { circulos, bandeja, barraDoTempo, escolherComCalma, passoDoOlhar, repetir, animar } from './nacena.js';
import { desenho } from './desenhos5.js';

const V = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight, noChao = (x, z, h = 0) => V(x, altura(x, z) + h, z), pausa = ms => espera(J.suave ? 60 : ms), umDe = l => l[Math.floor(Math.random() * l.length)];
// uma bandeja de sinais do tambor; "ids" são os sinais, na ordem em que aparecem
const tambores = (R, ids, aoTocar, texto) => { const T5 = Object.keys(R.sinais), B = bandeja(ids.map((s, i) => ({ id: String(i), icone: desenho(s, 40, 'currentColor', '#5d1c20'), nome: R.sinais[s] })), id => aoTocar(ids[+id], +id), { texto }); B.raiz.classList.add('tambores'); const b = i => B.raiz.querySelector(`[data-id="${i}"]`); return Object.assign(B, { soar(i) { som.batida(T5.indexOf(ids[i])); b(i).classList.remove('soa'); void b(i).offsetWidth; b(i).classList.add('soa'); }, pedir(i) { ids.forEach((_, k) => b(k).classList.toggle('pede', k === i)); } }); };

// a dupla escuta e repete cinco batidas; quem erra ouve de novo. Devolve quantos erros houve
export const tocarHistoria = R => new Promise(ok => {
  const ids = Object.keys(R.sinais), certa = R.batidas; let pos = 0, livre = false, erros = 0; const B = tambores(R, ids, async (s, i) => {
    if (!livre) return; B.soar(i); if (s !== certa[pos]) { livre = false; erros++; await pausa(320); som.erro(); B.texto(R.errou); await pausa(1100); return ouvir(); }
    pos++; B.texto('●'.repeat(pos) + '○'.repeat(certa.length - pos)); if (pos < certa.length) { if (erros > 1) B.pedir(ids.indexOf(certa[pos])); return; } livre = false; B.pedir(null); await pausa(500); som.acerto(); B.fim(); ok(erros);
  }, R.ouvir);
  const ouvir = async () => { livre = false; pos = 0; B.pedir(null); B.texto(R.ouvir); B.travar(true); await pausa(700); for (const s of certa) { B.soar(ids.indexOf(s)); await espera(620); } B.travar(false); B.texto(R.repetir); if (erros > 1) B.pedir(ids.indexOf(certa[0])); livre = true; }; ouvir();
});
// a menina repete e troca uma batida: a dupla escuta, acha a que saiu errada e mostra a certa
export async function ensinarHistoria(R, contar) {
  await contar(R.ensinar); const n = +umDe(Object.keys(R.troca)), tocou = R.batidas.map((s, i) => i === n ? R.troca[i] : s); let erros = 0;
  await new Promise(ok => { let livre = false; const B = tambores(R, tocou, async (s, i) => { if (!livre) return; B.soar(i); if (i !== n) { livre = false; erros++; await pausa(300); som.erro(); await contar(R.essa); return ouvir(); } livre = false; som.acerto(); await pausa(600); B.fim(); ok(); }, R.ouvir), ouvir = async () => { B.texto(R.ouvir); B.travar(true); await pausa(500); for (let i = 0; i < tocou.length; i++) { B.soar(i); await espera(600); } B.travar(false); B.texto(R.qual); livre = true; }; ouvir(); });
  await new Promise(ok => { const ids = Object.keys(R.sinais), B = tambores(R, ids, async (s, i) => { B.soar(i); if (s !== R.batidas[n]) { erros++; await pausa(250); som.erro(); B.errar(String(i)); return; } B.travar(true); await pausa(400); som.acerto(); B.fim(); ok(); }, R.certa); });
  for (const s of R.batidas) { som.batida(Object.keys(R.sinais).indexOf(s)); await espera(J.suave ? 60 : 380); } await contar(R.aprendeu, 'Menina'); await contar(R.fim); return erros;
}
export const escolherEnsino = async (E, contar) => { contar(E.pergunta); return +await escolherComCalma(['mao', 'tudo', 'fogueira'].map((d, i) => ({ id: String(i), icone: desenho(d, 40, 'currentColor', '#5d1c20'), nome: E.curtas[i] })), { texto: E.pergunta, botao: E.este, aoVer: i => contar(E.opcoes[+i][1]) }); };

// ---------- cada marca por dentro: ver, descobrir como, ouvir os dois lados e combinar
const NORMA = { cabras: ['broto', 'cerca'], agua: ['gota', 'relogio'], casa: ['casas', 'conta'] };
const COMO = {
  // o rastro leva da roça até a cerca que o vento derrubou
  async cabras(q, { contar, camp, mirante, folga, sombra }) {
    const F = camp.campos()[0], C = camp.curral, d = Math.hypot(C.x - F.x, C.z - F.z), ux = (C.x - F.x) / d, uz = (C.z - F.z) / d, meio = [-4, -2.5, 0, 2.5, 4].map(k => [F.x + ux * d * .5 - uz * k, F.z + uz * d * .5 + ux * k]).sort((a, b) => folga(...b) - folga(...a))[0], A = [F.x + ux * 1.9, F.z + uz * 1.9], B = [C.x - ux * 2.1, C.z - uz * 2.1], em = k => [0, 1].map(e => (1 - k) ** 2 * A[e] + 2 * k * (1 - k) * meio[e] + k * k * B[e]), D = [];
    // cada casco deixa duas marcas; as cabras andam em par
    for (let i = 0; i < Math.round(d * 2.4); i++) { const k = i / (d * 2.4), [x, z] = em(k), [x2, z2] = em(Math.min(1, k + .02)), g = Math.atan2(x2 - x, z2 - z), l = (i % 2 ? .13 : -.13) + (i % 4 > 1 ? .34 : -.2), X = x + Math.cos(g) * l, Z = z - Math.sin(g) * l; for (const s of [-.032, .032]) D.push(peca(new T.CircleGeometry(.05, 8).rotateX(-Math.PI / 2), '#3f2a1c', { p: [X + Math.cos(g) * s, altura(X, Z) + .05, Z - Math.sin(g) * s], s: [.55, 1, 1.25], r: [0, g, 0], liso: true })); }
    const px = -uz, pz = ux; for (let i = 0; i < 5; i++) { const l = (i - 2) * .5, x = B[0] + px * l + ux * .3, z = B[1] + pz * l + uz * .3; D.push(haste([x, altura(x, z) + .07, z], [x - ux * .95 + .1 * Math.sin(i * 2), altura(x, z) + .1, z - uz * .95], .05, .038, ['#7d5f48', '#8f6f55', '#6b4f3a'][i % 3], 7)); } for (const h of [.25, .62]) D.push(haste([B[0] + px * 1.2 - ux * h, altura(...B) + .13, B[1] + pz * 1.2 - uz * h], [B[0] - px * 1.2 - ux * h, altura(...B) + .13, B[1] - pz * 1.2 - uz * h], .028, .024, '#8a6a4e', 6));
    const G = malha(D); cena.add(G); sombra(); contar(q.fazer); const pede = bandeja([], () => {}, { texto: q.fazer });
    for (const [n, k] of [.12, .55, 1].entries()) { const [x, z] = em(k), [a, b] = em(Math.max(0, k - .3)); await voar(...mirante({ x, z }, { D: largo() ? 4 : 5.2, h: 2.7, alto: .1, de: { x: a, z: b } }), 1.1); await new Promise(ok => { const R = circulos([{ id: 'r', p: [x, altura(x, z) + .3, z], texto: '', classe: 'anel-b', rotulo: q.rastro[n] }], async () => { for (const t of [0, 150, 300]) setTimeout(som.passo, t); R.marcar('r', true); await pausa(650); R.fim(); ok(); }); }); }
    pede.fim(); som.estrela(); await contar(q.fim); cena.remove(G); G.geometry.dispose();
  },
  // a cerca barra a passagem, e a água passa a depender de licença
  async agua(q, { contar, camp }) {
    contar(q.fazer); const o = camp.marcas.agua, w = camp.fonte, feito = new Set();
    await new Promise(ok => { const B = bandeja(q.botoes.map((nome, i) => ({ id: String(i), icone: desenho(['passos', 'fala'][i], 40, 'currentColor', '#5d1c20'), nome })), async id => {
      B.travar(true); if (id === '0') { const de = cam.position.clone(), dir = noChao(o.x, o.z, 1.2), foco = noChao(w.x, w.z, .4), perto = de.clone().lerp(dir, .62); perto.y = Math.max(perto.y, altura(perto.x, perto.z) + 1.35); for (const t of [0, 260, 520]) setTimeout(som.passo, t); await voar(perto, foco, .8); som.bater(); som.erro(); await voar(perto.clone().lerp(de, .25), foco, .22); await contar(q.barrou); voar(de, foco, .9); } else await contar(q.nega, q.dono);
      feito.add(id); B.usar(id); B.travar(false); if (feito.size === 2) { B.fim(); ok(); }
    }); }); await contar(q.fim);
  },
  // contar os potes de duas portas: uma casa tem mais do que usa
  async casa(q, { contar, camp, lugares, umPote, sombra, mirante }) {
    const M = lugares.casaMaior, P = camp.praca, L = camp.partes.filter(p => p.t === 'casa' && Math.hypot(p.x - M.x, p.z - M.z) > 1).sort((a, b) => Math.hypot(a.x - M.x, a.z - M.z) - Math.hypot(b.x - M.x, b.z - M.z)), viz = L[0], porta = (c, k) => { const d = Math.hypot(P.x - c.x, P.z - c.z) || 1; return [c.x + (P.x - c.x) / d * k, c.z + (P.z - c.z) / d * k]; }, [x, z] = porta(viz, 2.1), pote = umPote(x, z); cena.add(pote); sombra();
    const meio = { x: (M.x + viz.x) / 2, z: (M.z + viz.z) / 2 }, larg = Math.hypot(M.x - viz.x, M.z - viz.z), deCima = mirante(meio, { D: largo() ? 5.4 + larg * .5 : 8 + larg, h: largo() ? 4.4 : 7, alto: .3, giro: 1.6 }); await voar(...deCima, 1.2); contar(q.fazer); const pede = bandeja([], () => {}, { texto: q.fazer }), [mx, mz] = porta(M, 2.7);
    await new Promise(ok => { circulos([{ id: '0', p: [x, altura(x, z) + .5, z], texto: '?', classe: 'peca-b' }, { id: '1', p: [mx, altura(mx, mz) + .8, mz], texto: '?', classe: 'peca-b' }], async (id, R) => { R.travar(true); const n = [1, 7][+id], [a, b] = porta(+id ? M : viz, 1.9), [c, d] = porta(+id ? M : viz, 4); await voar(...mirante({ x: a, z: b }, { D: largo() ? 3.3 : 4.6, h: 2, alto: .55, giro: .8, de: { x: c, z: d } }), .9); for (let i = 1; i <= n; i++) { som.conta(); pede.texto(String(i)); await pausa(260); } R.marcar(id, true, q.potes[+id]); await pausa(700); if (R.faltam()) { await voar(...deCima, .8); R.travar(false); } else { pede.fim(); setTimeout(() => { R.fim(); ok(); }, J.suave ? 700 : 1200); } }); });
    await contar(q.fim); cena.remove(pote);
  }
};
export async function lerMarca5(k, q, D, ctx) {
  const { contar, camp, vista, sombra } = ctx, nomes = D.passos; passoDoOlhar(nomes, 0); await voar(...vista(), 1.2); await contar(q.ver);
  passoDoOlhar(nomes, 1); await COMO[k](q.como, ctx);
  passoDoOlhar(nomes, 2); await voar(...vista(), 1); const ouvidos = new Set(); await new Promise(ok => { const B = bandeja(q.lados.map(([nome], i) => ({ id: String(i), icone: desenho(i ? 'povo' : 'juntos', 40, 'currentColor', '#5d1c20'), nome })), async id => { som.toque(); B.marcar(id); ouvidos.add(id); const fim = await contar(q.lados[+id][1], q.lados[+id][0]); if (ouvidos.size === 2 && (fim || ouvidos.size === 2) && !B.pronta) { if (!fim) return; B.pronta = true; B.fim(); ok(); } }, { texto: D.ouvir }); });
  passoDoOlhar(nomes, 3); contar(ctx.decide); const i = +await escolherComCalma(q.curtas.map((nome, n) => ({ id: String(n), icone: desenho(NORMA[k][n], 40, 'currentColor', '#5d1c20'), nome })), { texto: D.pergunta, botao: D.este, aoVer: n => contar(q.opcoesNorma[+n][0]) });
  // o combinado é feito com as mãos, em três gestos
  let novo = null, total = 0; const F = camp.campos()[0], cerca = camp.cercaAgua, nCerca = cerca.geometry.index?.count ?? cerca.geometry.attributes.position.count;
  await repetir(q.gestos[i], 3, async n => {
    som.bater(); som.escovar(); if (k === 'agua' && n < 2) { cerca.geometry.setDrawRange(0, Math.floor(nCerca * (1 - (n + 1) / 3) / 3) * 3); sombra(); return pausa(330); }
    if (!novo && !total) { novo = camp.combinar(k, i); total = novo ? novo.geometry.index?.count ?? novo.geometry.attributes.position.count : 1; cerca.geometry.setDrawRange(0, Infinity); }
    if (k !== 'agua') { novo?.geometry.setDrawRange(0, Math.floor(total * (n + 1) / 9) * 3); if (k === 'cabras') { const cheio = F.t.total; F.t.m.count = Math.round(20 + (cheio - 20) * (n + 1) / 3); await animar(320, t => F.t.crescer(.25 + .1 * n + .1 * t)); } else await pausa(330); } sombra();
  }); novo?.geometry.setDrawRange(0, Infinity); som.acerto(); som.estrela(); sombra(); await contar(q.opcoesNorma[i][1]); passoDoOlhar(null, null); return i;
}
// a reunião de um ano depois: a mesma água, outro problema e um combinado novo
export const mudarNorma = async (C, D, contar, n) => +await escolherComCalma(C.curtas.map((nome, i) => ({ id: String(i), icone: desenho([['gota', 'iguais'], ['acima', 'relogio']][n][i], 40, 'currentColor', '#5d1c20'), nome })), { texto: D.escolha, botao: D.este, aoVer: i => contar(C.opcoes[+i][0]) });

// ---------- mil anos puxados com o dedo: as casas caem, e as marcas ficam no chão
export async function puxarMilAnos(D, { contar, camp, oficinas, doAlto, sombra }) {
  const P = [...camp.partes.filter(p => !/praca|agua/.test(p.t)), ...oficinas], L = []; for (const p of P) { const casa = /casa|celeiro|olaria/.test(p.t), r = p.t === 'casa' ? 1.45 : casa ? 1.1 : 1.6, n = casa ? 15 : 9; if (casa) L.push(peca(new T.CircleGeometry(r * .92, 26).rotateX(-Math.PI / 2), '#6b4a34', { p: [p.x, altura(p.x, p.z) + .06, p.z], liso: true })); for (let i = 0; i < n; i++) { if (i % 5 === 3) continue; const a = i / n * 6.283 + p.c, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r; L.push(peca(new T.DodecahedronGeometry(.17 + .05 * (i % 3), 0), ['#b5aa9a', '#8f8274', '#a39a8c'][i % 3], { p: [x, altura(x, z) + .05, z], s: [1.2, .55, 1], r: [0, i, 0] })); } }
  const ruina = malha(L); ruina.visible = false; cena.add(ruina); const gente = camp.todos.filter(g => g.visible), fogueira = camp.grupoFogo; await voar(...doAlto(), 1.4);
  const barra = barraDoTempo({ de: D.hoje, ate: D.depois, valor: 0, pedir: D.puxar, aoMudar: v => { gente.forEach(g => { g.visible = v < .06; }); fogueira.visible = v < .06; camp.cao.visible = v < .06; ruina.visible = v > .3; P.forEach((p, i) => p.cair(Math.max(0, Math.min(1, v * 1.7 - .08 - (i * 7 % P.length) / P.length * .55)))); sombra(); } });
  await barra.chegar(v => v > .97); som.estrela(); await contar(D.fim); await pausa(500); barra.fim();
  return () => { cena.remove(ruina); ruina.geometry.dispose(); P.forEach(p => p.cair(0)); gente.forEach(g => { g.visible = true; }); fogueira.visible = camp.cao.visible = true; sombra(); };
}
