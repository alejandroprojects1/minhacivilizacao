// Painéis da Jornada 6: imagens e leitura das paradas, capa, guia do visitante, descrição da planta e diário
import { som } from './som.js';
import { ui } from './interface.js';
import { CARTAS as ANTES, comporInfografico, nossoGoverno, normasDoPovo } from './paineis5.js';
import { comporPlanta, nossoLugar } from './paineis4.js';
import { comporMapa } from './paineis3.js';
import { cartas6, paradas6, creditos, guia, porques, descrever, capas, canoa6, guardar, obra, saberes6 } from './conteudo6.js';
import { paradas } from './conteudo3.js';
import { botaoOuvir, calar } from './voz.js';
import { celulas, tipoDe } from './planta.js';
import { pintar } from './atlas.js';
import { desenharRelevo } from './caminho.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { nossaMoeda } from './moeda.js';
import { nossoAlfabeto, temAlfabeto, escreverTexto } from './letras.js';
const { el } = ui; export const doPovo = J => /^povo\b/i.test(J.povo) ? J.povo : 'povo ' + J.povo; export const CARTAS = { ...ANTES, ...cartas6 };
const fechar = (b, fim, v) => { b.onclick = () => { som.toque(); ui.fecharPainel(); fim(v); }; };

// as medidas do portal que servem para quem passa: nulo quer dizer que está boa; 0, pequena demais; 1, grande demais
export const bomPortal = p => ({ x: p.x < 3 ? 0 : p.x > 4 ? 1 : null, y: p.y < 2 ? 0 : p.y > 4 ? 1 : null, z: p.z < 2 ? 0 : p.z > 3 ? 1 : null });

// ---------- as imagens contadas com palavras
const doLado = (de, ate) => { const x = de.c - ate.c, y = de.l - ate.l, h = x > 0 ? 'leste' : 'oeste', v = y > 0 ? 'sul' : 'norte'; return Math.abs(x) > 2.4 * Math.abs(y) ? 'a ' + h : Math.abs(y) > 2.4 * Math.abs(x) ? 'ao ' + v : 'a ' + { nortele: 'nordeste', norteoe: 'noroeste', sulle: 'sudeste', suloe: 'sudoeste' }[v + h.slice(0, 2)]; }, meio = l => ({ c: l.reduce((n, p) => n + p.c, 0) / l.length, l: l.reduce((n, p) => n + p.l, 0) / l.length });
export function partesDaPlanta(J) {
  const F = descrever.frases, de = t => J.pecas.filter(p => p.t === t), casas = de('casa'), agua = celulas((c, l) => /[rn]/.test(tipoDe(J.terra, c, l))).map(([c, l]) => ({ c, l }));
  return { planta: F.planta, casa: F.casa.replace('{casas}', descrever.numeros[casas.length] || casas.length), agua: F.agua[J.terra].replace('{agua}', doLado(meio(agua), meio(casas))), roca: F.roca.replace('{roca}', doLado(meio(de('roca')), de('praca')[0])) };
}
const juntar = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
export const descricaoDe = (J, id) => id === 'planta' ? Object.values(partesDaPlanta(J)).join(' ') : descrever.outras[id].replace(/ e passa por \{rota\}/, J.rota?.length ? ` e passa por ${juntar(J.rota.map(r => paradas[r]?.nome).filter(Boolean))}` : '');
export const escolherCapa = fotos => new Promise(fim => ui.livre(c => {
  const Q = capas, g = el('div', null, 'cartoes tres-c'), b = el('button', Q.botao, 'cheio'); let sel = null; b.disabled = true;
  Object.entries(Q.fotos).forEach(([k, n]) => { const x = el('button'), i = el('img'); i.src = fonte(fotos[k]); i.alt = ''; x.append(i, el('span', n)); x.dataset.k = k; x.setAttribute('aria-pressed', false); x.onclick = () => { som.toque(); sel = k; [...g.children].forEach(y => y.setAttribute('aria-pressed', y === x)); b.disabled = false; }; g.append(x); });
  b.onclick = () => { som.acerto(); ui.fecharPainel(); fim(sel); }; c.classList.add('com-cartoes'); c.append(el('h2', Q.titulo), el('p', Q.guia, 'guia'), g, b);
}));

// ---------- as imagens das quatro paradas
const carregar = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('imagem da parada')); i.src = u; });
// "foto" é a imagem da Jornada 2, ou uma função que fotografa o acampamento
export async function imagensDasParadas(J, { foto, mapa, planta }) {
  const S = { acampamento: async () => typeof foto === 'function' ? foto() : carregar(foto), mapa: async () => carregar(mapa || await comporMapa({ ...J, rota: J.rota })), planta: async () => carregar(planta || await comporPlanta(J)), dossie: async () => carregar(await comporInfografico(J)) }, o = {}; for (const k in S) o[k] = await S[k]().catch(e => { console.error(e); return null; }); return o;
}
const fonte = im => im ? im.src || (im.src = im.toDataURL('image/jpeg', .85)) : '';
// ler uma parada: imagem, texto curto e autoria
export const lerParada = (id, n, imagem, botao, extra = '', autoria = 'dupla do povo', descricao = '') => new Promise(fim => ui.livre(c => { const q = paradas6[id], d = el('div', null, 'foto'), t = el('div', null, 'mapa-t'), i = el('img'), b = el('button', botao, 'cheio'); i.src = fonte(imagem); i.alt = descricao || `${q.nome}. ${q.texto}`; d.append(i); fechar(b, () => { calar(); fim(); }); const o = botaoOuvir([`Parada ${n}: ${q.nome}.`, q.texto, q.longo, descricao && `Na imagem: ${descricao}`].filter(Boolean).join(' '), 'Ouvir'); t.append(el('p', `Parada ${n} de 4`, 'nota'), el('h2', q.nome), el('p', q.texto, 'forte'), el('p', q.longo), el('p', `${q.autoria}: ${autoria}. ${q.semana}. ${extra}`, 'nota'), ...(o ? [o] : []), b); c.classList.add('com-parada'); c.append(d, t); }, true));
export const listaCreditos = J => { const l = el('ul', null, 'vistos creditos'); creditos.forEach(t => l.append(el('li', t.replace('{povo}', doPovo(J))))); return l; };

// ---------- o guia do visitante: mapa do caminho, paradas, porquês e fontes em uma imagem
const quebrar = (g, txt, larg) => { const l = []; let a = ''; for (const w of txt.split(' ')) { const b = a ? a + ' ' + w : w; if (g.measureText(b).width > larg && a) { l.push(a); a = w; } else a = b; } l.push(a); return l; }, letras = () => Promise.all(['800 30px Titulo', '600 30px Titulo', '400 24px Texto', '700 24px Texto'].map(f => document.fonts.load(f))).catch(() => {});
export const nossosPorques = J => [porques.lugar[J.terra], porques.casa[J.terra][J.material === 'pedra' ? 'pedra' : 'barro'], porques.governo[J.governo]].map(([a, b]) => `${a} ${b}.`);
export async function comporGuia(J, camp, imagens, obst, capa = null) {
  await letras(); const W = 1500, M = 50, c = document.createElement('canvas'), g = c.getContext('2d'), L = 720, A = L * 510 / 540, x1 = M + L + 40, w1 = W - x1 - M, mapa = await pintar(desenharRelevo(J.terra, { pecas: [...J.pecas, ...J.oficinas], pts: J.tracado, obstaculos: obst, entrada: camp.entrada, estacoes: camp.paradas }), L * 2, Math.round(A * 2));
  g.font = '400 25px Texto,sans-serif'; const pq = nossosPorques(J).map(t => quebrar(g, t, W - M * 2 - 30)), cr = creditos.map(t => { g.font = '400 20px Texto,sans-serif'; return quebrar(g, t.replace('{povo}', doPovo(J)), W - M * 2); }), C = capa ? 500 : 0, cab = temAlfabeto(J) ? 206 : 124, y0 = cab + 26 + C, H = y0 + A + 60 + 46 + pq.flat().length * 34 + 24 + 44 + cr.flat().length * 27 + 40; c.width = W; c.height = H; g.fillStyle = '#fdf1da'; g.fillRect(0, 0, W, H); g.fillStyle = '#7e2712'; g.fillRect(0, 0, W, cab);
  g.fillStyle = '#fdf1da'; g.font = '800 50px Titulo,sans-serif'; g.fillText(`${guia.titulo}: ${J.povo}`, M, 60); g.fillStyle = '#f3c67a'; g.font = '600 28px Titulo,sans-serif'; g.fillText(quebrar(g, J.boasVindas || '', W - M * 2 - 160)[0], M, 102); g.save(); g.beginPath(); g.arc(W - 90, 62, 50, 0, 7); g.fillStyle = '#e9d2ac'; g.fill(); g.translate(W - 124, 28); pintura(g, J.simbolo || SIMBOLO, 68, { margem: 0 }); g.restore(); if (temAlfabeto(J)) { g.fillStyle = '#2a0e10'; g.fillRect(0, 124, W, 82); escreverTexto(g, J, J.povo, W / 2, 165, W - M * 2, 52, '#f3c67a', { linhas: 1 }); }
  if (capa) { const iw = capa.width, ih = capa.height, e = Math.max(W / iw, (C - 8) / ih); g.save(); g.beginPath(); g.rect(0, cab, W, C - 8); g.clip(); g.drawImage(capa, (W - iw * e) / 2, cab + (C - 8 - ih * e) / 2, iw * e, ih * e); g.restore(); }
  g.drawImage(mapa, M, y0, L, A); g.fillStyle = '#2a0e10'; g.font = '700 24px Texto,sans-serif'; g.fillText(guia.medida.replace('{m}', Math.round(camp.comprimento)) + '.', M, y0 + A + 34); const alt = A / 4;
  camp.paradas.forEach((p, i) => { const q = paradas6[p.id], y = y0 + i * alt, im = imagens[p.id], h = alt - 18, l = h * 1.42; if (im) { const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, e = Math.max(l / iw, h / ih); g.save(); g.beginPath(); g.rect(x1, y, l, h); g.clip(); g.drawImage(im, x1 + (l - iw * e) / 2, y, iw * e, ih * e); g.restore(); g.strokeStyle = '#7e2712'; g.lineWidth = 3; g.strokeRect(x1, y, l, h); } g.fillStyle = '#f3b65c'; g.beginPath(); g.arc(x1 + 24, y + 24, 19, 0, 7); g.fill(); g.fillStyle = '#2a0e10'; g.textAlign = 'center'; g.font = '800 24px Titulo,sans-serif'; g.fillText(i + 1, x1 + 24, y + 33); g.textAlign = 'left'; const tx = x1 + l + 22; g.fillStyle = '#7e2712'; g.font = '800 28px Titulo,sans-serif'; g.fillText(q.nome, tx, y + 30); g.fillStyle = '#2a0e10'; g.font = '400 22px Texto,sans-serif'; quebrar(g, q.texto, w1 - l - 22).forEach((s, j) => g.fillText(s, tx, y + 62 + j * 28)); g.fillStyle = '#7a4a3a'; g.font = '400 18px Texto,sans-serif'; g.fillText(q.semana, tx, y + h - 6); });
  let y = y0 + A + 84; g.fillStyle = '#7e2712'; g.font = '800 30px Titulo,sans-serif'; g.fillText(guia.porque, M, y); y += 38; g.font = '400 25px Texto,sans-serif'; pq.forEach(l => { g.fillStyle = '#a5341a'; g.fillRect(M, y - 16, 9, 9); g.fillStyle = '#2a0e10'; l.forEach(s => { g.fillText(s, M + 26, y); y += 34; }); }); y += 26; g.fillStyle = '#7e2712'; g.font = '800 26px Titulo,sans-serif'; g.fillText(guia.fontes, M, y); y += 32; g.fillStyle = '#5a3a30'; g.font = '400 20px Texto,sans-serif'; cr.flat().forEach(s => { g.fillText(s, M, y); y += 27; }); return c.toDataURL('image/jpeg', .88);
}
export function guiaNaTela(J, faz) { const f = el('figure', null, 'foto guia-f'), p = el('p', 'Preparando a imagem…', 'nota'); f.append(p); faz().then(u => { const i = el('img'), a = el('a', guia.salvar, 'botao vazio'); i.src = a.href = u; i.alt = `${guia.titulo}. ${Object.entries(paradas6).map(([id, q], k) => `${k + 1}. ${q.nome}: ${q.texto} ${descricaoDe(J, id)}`).join(' ')} ${nossosPorques(J).join(' ')}`; a.download = 'guia-do-visitante.jpg'; p.replaceWith(i); f.append(a); }).catch(e => { console.error(e); p.textContent = 'Não foi possível criar a imagem neste aparelho. O modo visita continua disponível.'; }); return f; }

// ---------- diário
export const diario6 = (J, passo) => new Promise(fim => ui.livre(c => {
  const p = (t, cl) => c.append(el('p', t, cl)), lista = L => { const l = el('ul', null, 'vistos'); L.forEach(q => { const [t, x] = [].concat(q), li = el('li'); if (x) li.append(el('b', t), el('span', x)); else li.textContent = t; l.append(li); }); c.append(l); }; c.append(el('h2', 'Diário do povo')); if (J.povo) c.append(ui.ficha({ povo: J.povo, simbolo: J.simbolo, regiao: J.regiao, regiaoPorque: J.regiaoPorque }));
  if (passo > 1) { c.append(el('h3', 'O que descobrimos')); lista(saberes6.slice(0, passo - 1)); } if (J.porques) { c.append(el('h3', 'Por que somos assim')); lista(nossosPorques(J)); } if (J.canoa) { c.append(el('h3', canoa6.diario)); p(canoa6.conta); }
  if (passo > 3) { c.append(el('h3', 'Como nos protegemos')); lista([guardar.diario, [`${obra[J.terra].nome[0].toUpperCase()}${obra[J.terra].nome.slice(1)}${J.terra === 'encosta' ? 's' : ''}`, obra[J.terra].diario]]); }
  if (J.terra) c.append(el('h3', 'Onde moramos'), nossoLugar(J)); if (J.governo) c.append(el('h3', 'Como decidimos'), nossoGoverno(J)); if (Object.keys(J.normas).length) c.append(el('h3', 'Normas do povo'), normasDoPovo(J)); c.append(...nossaMoeda(J), ...nossoAlfabeto(J));
  c.append(el('h3', 'Colar do conhecimento'), ui.colar(J.contas)); p('Cada conta é um saber que vocês conquistaram.', 'nota'); c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(ui.selos(J.selos)); c.append(el('h3', 'Descobertas')); if (!J.album.length) p('Ainda não há nenhuma.', 'nota'); [...J.album].reverse().forEach(id => CARTAS[id] && c.append(ui.carta(id, CARTAS[id]))); const b = el('button', 'Voltar ao jogo', 'cheio'); fechar(b, fim); c.append(b);
}));
