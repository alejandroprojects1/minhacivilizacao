// Etapas 3 e 5 da Jornada 4: a dupla conhece dois lugares com as mãos, testa o risco do lugar escolhido e, dez anos depois, refaz e cuida das marcas
import * as T from '../vendor/three.min.js';
import { altura, peca } from './mundo.js';
import { comFundo, correnteza } from './ambiente.js';
import { malha, graos } from './parada.js';
import { rocha, couroNoChao } from './gente.js';
import { faixa, criarCasa } from './vale.js';
import { mancha } from './texturas.js';
import { noMundo } from './planta.js';
import { J, cam, cena, mundo, render, voar, espera, golpear } from './motor.js';
import { som, definirChuva } from './som.js';
import { ui } from './interface.js';
import { circulos, barraDoTempo, bandeja, gesto, animar, passoDoOlhar, tocarTodos } from './nacena.js';
import { criarBuraco } from './motivos.js';
const V = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight, noChao = (x, z, h = 0) => V(x, altura(x, z) + h, z), limita = v => Math.max(0, Math.min(1, v)), calma = t => t * t * (3 - 2 * t), mistura = (a, b, k) => a + (b - a) * k;
const aHora = v => mundo.definirHora(J.hora = J.horaAlvo = v), clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); };
// com o celular em pé, a câmera se afasta do que mostra
const ver = (de, foco, s = 1.1, longe = .32) => { const p = noChao(de[0], de[2], de[1]), a = noChao(foco[0], foco[2], foco[1]); if (!largo()) p.lerp(a, -longe); return voar(p, a, s); };
const tira = (...L) => L.forEach(o => { cena.remove(o); o.traverse?.(m => m.geometry?.dispose()); });
const repetir = (texto, vezes, fazer) => new Promise(ok => { let livre = true, n = 0; const b = gesto(texto, async () => { if (!livre || n >= vezes) return; livre = false; await fazer(n++); livre = true; if (n >= vezes) { b.fim(); ok(); } }); });

// ---------- o que há em cada lugar: de onde se vê, onde se cava e onde os grãos ficam
const VISTA = {
  varzea: { agua: [[-20.4, 1.7, -28.2], [-21.8, -.75, -34]], solo: { x: -18.8, z: -14.4 }, relevo: [[-18.7, 2.3, -11.9], [-21.8, 1.05, -16.2]], galhos: [-21.4, -15.2], clima: { x: -17.2, z: -12.8, de: [-15.7, 1.75, -10.3], foco: [-17.9, .1, -14] }, cava: { cores: ['#5c3b28', '#6d4730', '#4d3020'], cor: '#3b2416' } },
  encosta: { agua: [[25.4, 1.45, -2], [28, .1, -4.1]], solo: { x: 20.6, z: 8 }, relevo: [[19.4, 2.9, 7.2], [30.5, .6, 12.6]], clima: { x: 19.2, z: .4, de: [17.4, 1.75, 2.8], foco: [19.9, .1, -.7] }, cava: { cores: ['#b89b74', '#c9ad86', '#a5875f'], cor: '#8d6f4c', pedras: true } }
};
// a cabaça fica na mão da dupla: mergulha e volta mais cheia
function cabacaNaMao() {
  const g = new T.Group(), P = [[0, -.16], [.075, -.148], [.122, -.095], [.13, -.035], [.1, .025], [.058, .062], [.052, .085], [.066, .112], [.064, .142], [.046, .166], [.044, .176]].map(([a, b]) => new T.Vector2(a, b)); g.add(malha([peca(new T.LatheGeometry(P, 24), '#c58a45', { liso: true, var: .05 }), ...[[.056, .064], [.13, -.035]].map(([r, y], i) => peca(new T.TorusGeometry(r, i ? .004 : .009, 6, 28).rotateX(Math.PI / 2), i ? '#7a4a22' : '#e8d3a4', { p: [0, y, 0], liso: true }))])); const a = new T.Mesh(new T.CircleGeometry(.044, 20).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: '#5f8f9e', roughness: .1 })); a.position.y = .158; a.visible = false; g.add(a);
  g.position.set(largo() ? .42 : .2, -.36, -.95); g.scale.setScalar(largo() ? 1.25 : 1); cam.add(g); return { g, a, fim() { cam.remove(g); g.traverse(m => m.geometry?.dispose()); } };
}
// a cheia: um lençol de água que sobe por cima da várzea
function lencol(L, A, x, z, f) { const g = new T.PlaneGeometry(L, A, Math.round(L / 1.6), Math.round(A / 1.6)).rotateX(-Math.PI / 2), m = comFundo(mundo, g, f); m.position.set(x, 0, z); m.frustumCulled = false; cena.add(m); return m; }
// a água que desce a encosta: a fita aparece aos poucos, do alto para baixo
const SULCO = [[44, 11], [37, 12.6], [31, 11.4], [25, 12.7], [19, 11.8], [13, 13]];
function enxurrada() { const m = faixa(SULCO, 1.7, '#8a6a4c', .92, .07), n = m.geometry.index.count, a = correnteza(mundo, faixa(SULCO, 1.25, '#fff', 1, .13), .4), L = [m, a]; a.renderOrder = 4; const ate = k => L.forEach(q => q.geometry.setDrawRange(0, Math.floor(n * limita(k) / 24) * 24)); ate(0); cena.add(...L); return { ate, fim: () => tira(...L) }; }

export async function conhecerLugar(t, Q, d, { contar, camp }) {
  const O = VISTA[t], nomes = d.passos;
  // água: três mergulhos no rio, seis na nascente
  passoDoOlhar(nomes, 0); const c = cabacaNaMao(); await ver(...O.agua); contar(Q.agua.fazer); ui.medidor(d.cabaca, 0, 'cena'); const casa = c.g.position.clone();
  await repetir(d.encher, Q.agua.vezes, async n => { await animar(300, k => { c.g.position.set(casa.x * (1 - .6 * k), casa.y - .22 * k, casa.z - .12 * k); c.g.rotation.z = .9 * k; }); som.agua(); c.a.visible = true; ui.medidor(d.cabaca, (n + 1) / Q.agua.vezes, 'cena'); await animar(300, k => { c.g.position.set(casa.x * (.4 + .6 * k), casa.y - .22 * (1 - k), casa.z - .12 * (1 - k)); c.g.rotation.z = .9 * (1 - k); }); });
  som.acerto(); await contar(Q.agua.fim); ui.medidor(''); c.fim();
  // solo: a cor, a umidade e a pedra aparecem ao cavar
  passoDoOlhar(nomes, 1); mundo.capinar(O.solo.x, O.solo.z, 1.5); const B = criarBuraco(O.solo, O.cava), N = Q.solo.vezes; await ver([O.solo.x + 1.25, 1.8, O.solo.z + 1.95], [O.solo.x, .05, O.solo.z + .1]); contar(Q.solo.fazer);
  await repetir(d.cavar, N, async n => { golpear(); O.cava.pedras && n === N - 1 ? som.lasca() : som.bater(); som.escovar(); const de = B.g.scale.x, ate = .4 + .6 * (n + 1) / N; await animar(280, k => { const s = de + (ate - de) * k; B.g.scale.set(s, .4 + .6 * s, s); }); }); await contar(Q.solo.fim);
  // relevo: a dupla puxa as chuvas e vê o que a água faz com aquele chão
  passoDoOlhar(nomes, 2); await ver(...O.relevo, 1.3); contar(Q.relevo.fazer); const varzea = t === 'varzea', agua = varzea ? lencol(66, 52, -39, -20, (x, y, z) => altura(x - 39, z - 20)) : enxurrada(), base = camp.sulcos.map(s => s.material.opacity);
  if (varzea) agua.visible = false; if (O.galhos) { const [a, b] = O.galhos; await tocarTodos([{ id: 'galhos', p: [a, altura(a, b) + 1.35, b], rotulo: Q.relevo.olhem, texto: '', classe: 'anel-b' }], () => som.toque(), d.galhos); contar(Q.relevo.quem); }
  const por = v => { agua.visible = true; clima(.78 + .22 * v, Math.min(1, v * 1.6) * (v < .98 ? 1 : .5)); if (varzea) agua.position.y = mistura(-1.5, altura(-21.4, -15.2) + 1.34, v ** 1.3); else { agua.ate(v * 1.05); camp.sulcos.forEach((s, i) => { s.material.opacity = base[i] * (.12 + .88 * v); }); } }; por(0);
  const b = barraDoTempo({ de: d.seca, ate: d.chuvas, valor: 0, pedir: d.puxar, aoMudar: por }); await b.chegar(v => v > .96); por(1); som.agua(); await contar(Q.relevo.fim); b.fim(); await animar(900, k => por(1 - k)); clima(.78); camp.sulcos.forEach((s, i) => { s.material.opacity = base[i]; }); varzea ? tira(agua) : agua.fim();
  // clima: cinco dias de ar úmido ou de vento seco
  passoDoOlhar(nomes, 3); const K = O.clima, y = altura(K.x, K.z); mundo.capinar(K.x, K.z, 1.3); const couro = malha([couroNoChao([K.x, y + .05, K.z], .8, '#9c6a3e', 3)]), G = malha([graos([0, 0, 0], .55)]), mofo = Array.from({ length: 7 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('255,255,255', .2), color: ['#5d6f52', '#7f8b74', '#4d5a48'][i % 3], transparent: true, opacity: 0, depthWrite: false })), a = i * 2.4, r = .17 * Math.sqrt(i); s.position.set(K.x + Math.cos(a) * r, y + .24 - .04 * r, K.z + Math.sin(a) * r); s.scale.setScalar(.17 + .05 * (i % 3)); s.renderOrder = 5; return s; });
  G.position.set(K.x, y + .08, K.z); G.scale.set(.01, .01, .01); G.material = G.material.clone(); cena.add(couro, G); await ver(K.de, K.foco); contar(Q.clima.fazer); await repetir(d.estender, 1, async () => { som.colher(); await animar(520, k => { const s = calma(k); G.scale.set(s, .55 * s, s); }); }); cena.add(...mofo);
  const cor = new T.Color(varzea ? '#8f9a78' : '#fff1c8'), claro = new T.Color('#ffffff'), dia = v => { G.material.color.copy(claro).lerp(cor, v); if (varzea) mofo.forEach((m, i) => { m.material.opacity = .85 * limita(v * 1.6 - i * .09); }); else camp.vento = 1 + 1.5 * Math.sin(v * 3.14); if (!J.suave) aHora(1 - .75 * Math.max(0, Math.sin(v * 15.7 - 1.57)) ** 4); }, q = barraDoTempo({ de: d.hoje, ate: d.dias, valor: 0, pedir: d.secar, aoMudar: dia }); await q.chegar(v => v > .96); q.fim(); dia(1); aHora(.95); camp.vento = 1; varzea ? som.erro() : som.acerto(); await contar(Q.clima.fim);
  passoDoOlhar(null, null); tira(couro, G, ...mofo); B.fim();
}

// ---------- os dois lugares, vistos do alto: a dupla lembra o que fez em cada um e escolhe
const SINAL = { varzea: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 11q5-5 9 0t9 0 8 0M3 19q5-5 9 0t9 0 8 0M3 27q5-5 9 0t9 0 8 0"/></svg>', encosta: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M2 27L12 9l6 9 4-6 8 15z"/></svg>' };
export const doisDoAlto = () => largo() ? [V(-3, 27, 33), V(-1, 0, -7)] : [V(-3, 63, 42), V(-1, 0, -7)];
export async function compararDoAlto(d, lugares, contar) {
  const alvo = { varzea: [-27, altura(-27, -13) + 1, -13], encosta: [29, altura(29, 4) + 1, 4] }, pede = bandeja([], () => {}, { texto: d.p }), novos = () => Object.keys(alvo).map(id => ({ id, p: alvo[id], icone: SINAL[id], rotulo: lugares[id].nome, aberto: true })); let erros = 0; await contar(d.abre);
  const tocar = f => new Promise(ok => circulos(novos(), (id, R) => f(id, R, ok), 96));
  for (const q of d.perguntas) { pede.texto(q.p); contar(q.p); await tocar(async (id, R, ok) => { if (id !== q.r) { erros++; som.erro(); R.marcar(id, false, lugares[id].nome); return contar(d.errado); } R.travar(true); som.acerto(); R.marcar(id, true); pede.texto(''); await contar(q.porque); R.fim(); ok(); }); }
  pede.texto(d.escolher); contar([d.sobre, d.escolher]); const terra = await tocar((id, R, ok) => { som.conta(); R.fim(); ok(id); }); pede.fim(); ui.calarLegenda(); return { terra, erros };
}

// ---------- o risco do lugar escolhido, testado com a chuva
export const testarRisco = {
  // onde pôr a casa, se o rio sobe todo ano? A água responde
  async varzea(d, c4, { contar }) {
    const casaM = criarCasa('barro'), LUGAR = { beira: [6, 4], baixa: [5, 1], alta: [2, 3] }, onde = Object.fromEntries(Object.entries(LUGAR).map(([id, [c, l]]) => [id, noMundo('varzea', c, l)])), Y = altura(-32, -16) + .2, borda = v => mistura(-30, -17.6, v);
    const agua = lencol(70, 40, -32, -30, () => 9), P = agua.geometry.attributes.position, F = agua.geometry.attributes.aF; agua.position.y = Y; // a água chega até a borda; dali em diante, o lençol mergulha debaixo do chão
    const por = v => { agua.visible = v > .01; for (let i = 0; i < F.count; i++) { const x = P.getX(i) - 32, q = borda(v) + .5 * Math.sin(x * .5) + .25 * Math.sin(x * 1.3) - (P.getZ(i) - 30); P.setY(i, Math.min(0, q * .3)); F.setX(i, Y + Math.min(0, q * .3) - limita(q * .13) * 1.1); } P.needsUpdate = F.needsUpdate = true; clima(.78 + .22 * v, Math.min(1, v * 1.5)); }; por(0);
    const fora = new Set(), B = onde.baixa, A = onde.alta; let certa = false; await ver([A.x - 1, 7.6, A.z + 9.5], [A.x - 2, .3, B.z + 3], 1.4, .3); await contar(d.abre);
    while (!certa) {
      const id = await new Promise(ok => { const pede = bandeja([], () => {}, { texto: d.pedir }); circulos(Object.entries(onde).filter(([k]) => !fora.has(k)).map(([k, o]) => ({ id: k, p: [o.x, altura(o.x, o.z) + .6, o.z], texto: '+', rotulo: d[k], aberto: true })), (k, R) => { R.fim(); pede.fim(); ok(k); }, 96); }), o = onde[id], casa = casaM.clone(); casa.position.set(o.x, altura(o.x, o.z) - .04, o.z); casa.rotation.y = 2.4; mundo.capinar(o.x, o.z, 2.2); cena.add(casa); som.bater(); setTimeout(som.bater, 240); await animar(600, k => casa.scale.setScalar(Math.max(.01, 1 - Math.cos(k * 8) * (1 - k) ** 2))); casa.scale.setScalar(1); render.shadowMap.needsUpdate = true; contar(d.testar);
      const b = barraDoTempo({ de: c4.seca, ate: c4.chuvas, valor: 0, pedir: c4.puxar, aoMudar: v => { por(v); const molha = limita((borda(v) - o.z) / 3); casa.rotation.z = -.16 * molha; casa.position.y = altura(o.x, o.z) - .04 - .35 * molha; } }); await b.chegar(v => v > .96); b.fim(); por(1); som.agua(); certa = id === 'alta';
      if (certa) { som.acerto(); await contar(d.certo); await animar(1200, k => por(1 - k)); clima(.78); const lama = new T.Mesh(new T.PlaneGeometry(56, 9).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ map: mancha('255,255,255', .5), color: '#4a2f1e', transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); lama.position.set(-32, altura(-32, -20) + .06, -21.6); lama.renderOrder = 1; cena.add(lama); animar(900, k => { lama.material.opacity = .62 * k; }); await contar(d.fim); tira(lama); }
      else { fora.add(id); som.erro(); await contar(d.entrou); await animar(900, k => por(1 - k)); } tira(casa);
    } clima(.78); tira(agua); return fora.size;
  },
  // a enxurrada leva a terra; com os degraus, ela desce devagar
  async encosta(d, c4, { contar, camp }) {
    const E = enxurrada(), base = camp.sulcos.map(s => s.material.opacity), LINHA = [3, 2, 1].map(l => noMundo('encosta', 2, l)), muros = []; let terra = 1; const M = LINHA[1]; await ver([M.x - 7.4, 5.4, M.z - 5.6], [M.x - .2, .2, M.z + .5], 1.4, .3); ui.medidor(d.medidor, 1, 'cena'); await contar(d.abre);
    const chover = async (pedir, perde, ate) => { const de = terra, por = v => { E.ate(v * ate); clima(.78 + .22 * v, Math.min(1, v * 1.5)); camp.sulcos.forEach((s, i) => { s.material.opacity = base[i] * mistura(.3, perde > .3 ? 1.1 : .35, v); }); terra = de - perde * v; ui.medidor(d.medidor, terra, terra < .5 ? 'cena fraco' : 'cena'); }, b = barraDoTempo({ de: c4.seca, ate: c4.chuvas, valor: 0, pedir, aoMudar: por }); await b.chegar(v => v > .96); b.fim(); por(1); som.agua(); };
    await chover(c4.puxar, .68, 1.05); som.erro(); await contar(d.levou); await animar(700, k => { E.ate(1.05 * (1 - k)); }); clima(.78); ui.medidor('');
    const pede = bandeja([], () => {}, { texto: d.pedir }); await new Promise(ok => circulos(LINHA.map((o, i) => ({ id: String(i), p: [o.x, altura(o.x, o.z) + .5, o.z], texto: '+' })), (id, R) => { const o = LINHA[+id], L = []; for (let j = 0; j < 11; j++) for (let a = 0; a < 2; a++) { const z = o.z - 2.3 + j * .46 + a * .2, x = o.x - .9 + .12 * Math.sin(j); L.push(rocha([x, altura(x, z) + .1 + a * .22, z], [.26, .2, .27], ['#a89a8a', '#8d7f71', '#bcae9d'][(j + a) % 3], j + a * 5 + 1)); } const m = malha(L); mundo.capinar(o.x - .9, o.z, 2.4); cena.add(m); muros.push(m); som.bater(); setTimeout(som.lasca, 160); R.marcar(id, true); render.shadowMap.needsUpdate = true; if (!R.faltam()) setTimeout(() => { R.fim(); ok(); }, 700); }, 96)); pede.fim();
    terra = 1; ui.medidor(d.medidor, 1, 'cena'); await chover(d.testar, .06, .46); som.acerto(); await contar(d.certo); await contar(d.fim); ui.medidor(''); clima(.78); camp.sulcos.forEach((s, i) => { s.material.opacity = base[i]; }); E.fim(); tira(...muros); return 0;
  }
};

// ---------- dez anos em dez toques, vistos do alto
export async function passarDezAnos(passos, d, contar) {
  const c = ui.el('div'), n = ui.el('b', `${d.ano} 1`); c.id = 'passa'; c.append(n); document.body.append(c); let feitos = 0;
  await repetir(d.botao, 9, async i => {
    const a = i + 2; n.textContent = `${d.ano} ${a}`; som.passo(); const f = d.anos.find(([x]) => x === a); if (f) { som.estrela(); contar(f[1]); }
    await animar(620, k => { if (!J.suave) mundo.definirHora(J.hora = J.horaAlvo = .95 - .7 * Math.sin(k * Math.PI) ** 4); }); while (feitos < passos.length && a >= 2 + feitos * 2) { passos[feitos++](); som.bater(); } render.shadowMap.needsUpdate = true;
  }); aHora(.95); render.shadowMap.needsUpdate = true; som.tambores(); await espera(J.suave ? 300 : 1100); c.remove();
}

// ---------- diante de uma marca: ver, refazer para saber como, entender por quê e cuidar com as mãos
const CUIDADO = {
  mata: ['<path d="M16 28V13M16 18q-9-1-10-9 9 0 10 9zM16 14q8-1 9-8-8 0-9 8z"/>', '<path d="M9 28V17h14v11M16 17V8M16 12q-6 0-7-5 6 0 7 5zM16 10q5 0 6-5-5 0-6 5z"/>', '<path d="M7 27L20 9M15 5q9 1 12 9l-6 2q-3-5-8-6z"/>'],
  solo: ['<path d="M16 28V12M16 22q-7 0-8-6 7 0 8 6zM16 17q7 0 8-6-7 0-8 6z"/><circle cx="16" cy="8" r="3"/>', '<path d="M5 18h22q-2 9-11 9T5 18zM10 13l2-5M16 13V6M22 13l-2-5"/>', '<path d="M16 28V8M16 14q-5-1-6-6 5 0 6 6zM16 14q5-1 6-6-5 0-6 6zM16 21q-5-1-6-6 5 0 6 6zM16 21q5-1 6-6-5 0-6 6z"/>'],
  agua: ['<path d="M8 20V8M14 20V5M20 20V9M26 20V6M3 26q5-4 9 0t9 0 8 0"/>', '<circle cx="9" cy="13" r="5"/><path d="M7 8h4M18 8h10v10H18zM3 27q5-4 9 0t9 0 8 0"/>', '<path d="M4 9h17M16 4l6 5-6 5M3 24q5-4 9 0t9 0 8 0"/>']
}, desenho = s => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
export async function lerMarca4(k, q, d, { contar, camp }) {
  const o = camp.marcas[k], P = camp.praca, D = Math.hypot(o.x - P.x, o.z - P.z) || 1, ux = (P.x - o.x) / D, uz = (P.z - o.z) / D, 
    // o olhar fica do lado em que nenhuma casa tapa a marca
    lados = [[4.4, 1.6], [4.4, -1.6], [2.6, 3.9], [2.6, -3.9], [0, 4.7], [0, -4.7]].map(([a, b]) => [o.x + ux * a - uz * b, o.z + uz * a + ux * b]), livre = ([x, z]) => Math.min(9, ...camp.partes.filter(p => p.t === 'casa').map(p => Math.hypot(p.x - x, p.z - z))), vista = lados.find(q => livre(q) > 3.4) || lados.reduce((a, b) => livre(b) > livre(a) ? b : a),
    perto = () => ver([vista[0], 2.7, vista[1]], [o.x, .2, o.z], 1.2, .25);
  passoDoOlhar(d.passos, 0); await perto(); await contar(q.ver);
  // como: a dupla refaz a marca, ano após ano, ou procura para onde a madeira foi
  passoDoOlhar(d.passos, 1);
  if (q.usos) {
    await ver([o.x - ux * 3.6, 5.2, o.z - uz * 3.6], [P.x, .6, P.z], 1.4, .15); contar(q.refazer); const casa = camp.partes.filter(p => p.t === 'casa').sort((a, b) => Math.hypot(a.x - o.x, a.z - o.z) - Math.hypot(b.x - o.x, b.z - o.z))[0], L = { casa, curral: camp.curral, praca: P };
    await tocarTodos(Object.entries(q.usos).map(([id, rotulo]) => ({ id, p: [L[id].x, altura(L[id].x, L[id].z) + (id === 'casa' ? 1.9 : 1), L[id].z], rotulo, texto: '', classe: 'anel-b' })), () => som.bater(), q.achar);
  } else {
    contar(q.refazer); const F = camp.campos()[0]; k === 'solo' ? camp.cansar(0) : camp.pisar(0); await espera(300);
    await repetir(q.botao, 3, async n => { ui.medidor(q.anos[n], (n + 1) / 3, 'cena'); if (k === 'solo') { som.colher(); await animar(300, t => F.t.crescer(Math.max(.02, (1 - .16 * n) * (1 - t)))); camp.cansar((n + 1) / 3); const h = 1 - .16 * (n + 1), cor = F.t.m.material.color.clone(); await animar(620, t => { F.t.crescer(h * calma(t)); F.t.cor(cor); }); som.escovar(); camp.cansar((n + 1) / 3); } else { for (const t of [0, 170, 340]) setTimeout(som.passo, t); await animar(620, t => camp.pisar((n + t) / 3)); som.agua(); } }); ui.medidor('');
  }
  passoDoOlhar(d.passos, 2); if (q.usos) await perto(); await contar(q.explicacao);
  // cuidar: dois caminhos servem; o terceiro só leva a marca para outro lugar
  passoDoOlhar(d.passos, 3); contar(d.pergunta); const i = await new Promise(ok => { const B = bandeja(q.curtas.map((nome, n) => ({ id: String(n), icone: desenho(CUIDADO[k][n]), nome })), (id, R) => { if (id === '2') { som.erro(); R.errar(id); R.usar(id); contar(q.nao); return; } som.toque(); ui.calarLegenda(); B.fim(); ok(+id); }, { texto: d.pergunta }); });
  const N = k === 'mata' && !i ? 5 : 3; await repetir(q.gestos[i], N, async n => { som.escovar(); som.colher(); camp.cuidar(k, i, (n + 1) / N); render.shadowMap.needsUpdate = true; await espera(J.suave ? 60 : 340); }); camp.cuidar(k, i); som.acerto(); som.estrela(); await contar(q.opcoesCuidado[i][1]); passoDoOlhar(null, null); return i;
}
