// A planta posta à prova: três coisas escondidas na comunidade, e só a planta para achá-las
import { som } from './som.js';
import { ui } from './interface.js';
import { AREAS, LADO, COLS, LINS, Q, tipoDe, noMundo, desenharPlanta, rosaDosVentos, simbolo } from './planta.js';
import { PASSOS, pecas4, prova } from './conteudo4.js';
const { $, el } = ui, DIR = { norte: [0, -1], sul: [0, 1], leste: [1, 0], oeste: [-1, 0] }, METRO = PASSOS / LADO;   // quantos passos há em um metro do cenário

// onde cada coisa fica: a primeira, junto do cercado; as outras duas, em quadrados livres na linha reta de um ponto conhecido
// "folga" diz quanto espaço livre há em volta de um ponto do cenário
export function esconderijos(terra, pecas, folga) {
  const de = t => pecas.find(p => p.t === t), curral = de('curral'), C = noMundo(terra, curral.c, curral.l), dentro = (c, l) => c >= 0 && l >= 0 && c < COLS && l < LINS;
  const canto = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => ({ x: C.x + a * 1.75, z: C.z + b * 1.75 })).sort((a, b) => folga(b.x, b.z) - folga(a.x, a.z))[0], um = { ...canto, c: curral.c, l: curral.l, de: 'curral' }, usados = [um];
  const procurar = (origens, chao, espaco) => origens.flatMap((t, o) => Object.entries(DIR).flatMap(([dir, [a, b]]) => [3, 2, 4].map((n, i) => ({ t, dir, n, c: de(t).c + a * n, l: de(t).l + b * n, nota: o * 10 + i })))).filter(q => dentro(q.c, q.l) && chao.test(tipoDe(terra, q.c, q.l)) && !pecas.some(p => p.c === q.c && p.l === q.l) && !usados.some(u => Math.abs(u.c - q.c) + Math.abs(u.l - q.l) < 2 || u.dir === q.dir)).map(q => ({ ...q, ...noMundo(terra, q.c, q.l) })).filter(q => folga(q.x, q.z) > espaco).sort((a, b) => a.nota - b.nota)[0];
  for (const origens of [['praca', 'agua', 'curral'], ['agua', 'praca', 'curral']]) { const q = procurar(origens, /[tfg]/, .5) || procurar(origens, /[tfgbsi]/, .15); if (q) usados.push({ ...q, de: q.t }); }
  while (usados.length < 3) usados.push({ ...um, igual: true });   // sem quadrado livre, a coisa também fica junto do cercado
  return usados;
}

// a distância e a direção entre a dupla e um ponto conhecido, em passos
export function ondeEstao(jog, o) {
  const ns = (o.x - jog.x) * METRO, lo = (o.z - jog.z) * METRO, l = [[Math.abs(lo), lo > 0 ? 'leste' : 'oeste'], [Math.abs(ns), ns > 0 ? 'norte' : 'sul']].map(([v, d]) => [Math.round(v), d]).filter(([v]) => v > 1); if (!l.length) return ''; return l.sort((a, b) => b[0] - a[0]).map(([v, d], i) => `${v}${i ? '' : ' passos'} para o ${d}`).join(' e ');
}
const nomeDe = t => prova.nomes[t], legenda = simbolos => { const d = el('div', null, 'legenda-p'); d.append(el('b', 'Legenda')); Object.keys(pecas4).forEach(t => { const s = el('span'); s.innerHTML = simbolo(t, simbolos?.[t] ?? 0, 30); s.append(pecas4[t].nome); d.append(s); }); return d; };
const NA_PLANTA = { norte: 'em cima', sul: 'embaixo', leste: 'à direita', oeste: 'à esquerda' };
export const textoDaPista = (i, q) => { const P = prova.pistas[q.igual ? 0 : i], por = s => s.replaceAll('{coisa}', prova.coisas[i].nome).replaceAll('{Coisa}', prova.coisas[i].Nome).replaceAll('{n}', q.n).replaceAll('{r}', q.n * PASSOS).replaceAll('{dir}', q.dir).replaceAll('{lado}', NA_PLANTA[q.dir]).replaceAll('{de}', nomeDe(q.de)[0]).replaceAll('{De}', nomeDe(q.de)[1]).replaceAll('{ponto}', nomeDe(q.de)[2]); return { ideia: P.ideia, pista: por(P.pista), dica: P.dica.map(por), certo: por(P.certo) }; };
// a seta mostra onde a dupla está e para onde olha; o quadrado marcado é o da pista
const comMarcas = (svg, q, jog, terra) => { const A = AREAS[terra], x = Math.max(10, Math.min(COLS * Q - 10, (A.z0 - jog.z) / LADO * Q)), y = Math.max(10, Math.min(LINS * Q - 10, (jog.x - A.x0) / LADO * Q)), g = 90 - jog.yaw * 180 / Math.PI; return svg.slice(0, svg.lastIndexOf('</svg>')) + `${q ? `<rect class="alvo-p" x="${q.c * Q + 2}" y="${q.l * Q + 2}" width="${Q - 4}" height="${Q - 4}" rx="10" fill="#f3b65c55" stroke="#a5341a" stroke-width="5" stroke-dasharray="11 7"/>` : ''}<g class="voces" pointer-events="none" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)})"><circle r="18" fill="#2a0e10" stroke="#fdf1da" stroke-width="3"/><path d="M0-12L9 9 0 4-9 9z" fill="#ffd35c"/></g></svg>`; };

// a dupla lê a pista e toca no quadrado certo; devolve quantos erros houve
export const lerPista = (J, i, q, jog) => new Promise(fim => ui.livre(c => {
  const P = textoDaPista(i, q), d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t planta-t'), av = el('p', prova.pedir, 'guia'); let erros = 0, atual = null; av.setAttribute('role', 'status');
  const desenhar = () => { d.innerHTML = comMarcas(desenharPlanta(J.terra, J.pecas, { simbolos: J.simbolos, tocar: true, atual }), null, jog, J.terra); d.querySelectorAll('.quadrado').forEach(x => { x.onclick = () => tocar(+x.dataset.c, +x.dataset.l); x.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); x.onclick(); } }; }); };
  const tocar = (col, l) => {
    if (col !== q.c || l !== q.l) { som.erro(); av.textContent = P.dica[Math.min(erros, P.dica.length - 1)]; av.className = 'guia tente'; if (++erros >= 3 && !atual) { atual = [q.c, q.l]; desenhar(); } return; }
    som.acerto(); d.innerHTML = comMarcas(desenharPlanta(J.terra, J.pecas, { simbolos: J.simbolos }), q, jog, J.terra); av.textContent = P.certo; av.className = 'guia certo'; const b = el('button', prova.ir, 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(erros); }; t.append(b); b.focus({ preventScroll: true });
  };
  t.append(el('p', `${prova.titulo}: ${i + 1} de 3. ${P.ideia}`, 'nota'), el('h2', P.pista), av, legenda(J.simbolos)); c.classList.add('com-planta', 'com-prova'); c.append(d, t); desenhar();
}, true));
// a planta aberta no caminho: a seta mostra onde a dupla está
export const consultar = (J, i, q, jog) => new Promise(fim => ui.livre(c => {
  const P = textoDaPista(i, q), d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t planta-t'), b = el('button', 'Voltar ao jogo', 'cheio'), o = noMundo(J.terra, q.c, q.l), falta = ondeEstao(jog, { x: 2 * jog.x - o.x, z: 2 * jog.z - o.z });
  d.innerHTML = comMarcas(desenharPlanta(J.terra, J.pecas, { simbolos: J.simbolos }), q, jog, J.terra); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; t.append(el('p', `${prova.titulo}: ${i + 1} de 3`, 'nota'), el('h2', P.pista), el('p', falta ? prova.aqui.replace('{falta}', falta) : prova.chegaram, 'guia'), legenda(J.simbolos), b); c.classList.add('com-planta', 'com-prova'); c.append(d, t); b.focus({ preventScroll: true });
}, true));

// a bússola fica na tela durante a caminhada e gira com o olhar
let peca = null, rosa = null, ultimo = null;
export function bussola(abrir) {
  document.body.classList.toggle('na-prova', !!abrir); if (!abrir) { peca?.remove(); peca = null; return; } if (peca) { peca.onclick = abrir; return; }
  peca = el('button'); peca.id = 'bussola'; peca.innerHTML = `<svg viewBox="-29 -29 58 58" aria-hidden="true">${rosaDosVentos(0, 0, 0)}</svg>`; peca.append(el('span', prova.abrir)); peca.setAttribute('aria-label', prova.abrir); peca.onclick = abrir; rosa = peca.querySelector('.rosa'); ultimo = null; $('.lado').prepend(peca);
}
export function girarBussola(yaw) { if (!peca) return; const g = Math.round(yaw * 180 / Math.PI - 90); if (g !== ultimo) { ultimo = g; rosa.style.transform = `rotate(${g}deg)`; } }
