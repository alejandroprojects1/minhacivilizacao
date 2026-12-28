// Painéis da Jornada 8: linha do tempo do povo, roteiro da fala, ensaio, Mostra, revisão, cartaz e autoavaliação
import { som } from './som.js';
import { ui, selo } from './interface.js';
import { selos } from './conteudo.js';
import { CARTAS as ANTES, doPovo, estado7, arteDaCarta } from './paineis7.js';
import { nossoGoverno, comporInfografico } from './paineis5.js';
import { nossoLugar } from './paineis4.js';
import { paradas, populacao, encontro } from './conteudo3.js';
import { lugares4, materiais, impactos } from './conteudo4.js';
import { governos, regras, ensinos, conflitos, moeda5 } from './conteudo5.js';
import { desafios } from './desafios7.js';
import { svgMundo } from './paineis3.js';
import { desenharPlanta } from './planta.js';
import { desenharCodigo, LIMITE, limparTexto } from './codigo.js';
import { cartas8, linha, partes, frases8, nomesDoDesafio, roteiro, ensaio, mostra, revisar, licenca, avaliacao, cartaz, corda, leitura8 } from './conteudo8.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { nossoAlfabeto, salvarAlfabeto, temAlfabeto, temPalavra, escreverTexto } from './letras.js';
import { letras6 } from './conteudo6.js';
import { nossaMoeda, temMoeda, bonsNumeros, nomeDaMoeda, cunho } from './moeda.js';
const { el } = ui; export { doPovo }; export const CARTAS = { ...ANTES, ...cartas8 };
const status = e => { e.setAttribute('role', 'status'); return e; }, fechar = (b, fim, v) => { b.onclick = () => { som.toque(); ui.fecharPainel(); fim(typeof v === 'function' ? v() : v); }; }, minuscula = t => t[0].toLowerCase() + t.slice(1), primeira = t => (t.match(/^.*?[.!?](?=\s|$)/) || [t])[0];
const juntar = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`;

// ---------- as frases da dupla: o jogo completa com o que ela escolheu nas outras jornadas
export function valores(J) {
  const S = desafios[J.carta]?.saidas[J.saida], cuidados = Object.entries(J.combinados || {}).map(([k, i]) => impactos[k]?.opcoesCuidado[i]?.[0]).filter(Boolean).map(minuscula), norma = Object.entries(J.normas || {}).map(([k, i]) => conflitos[k]?.opcoesNorma[i]?.[0]).filter(Boolean);
  return { povo: doPovo(J), mito: J.mito?.length ? primeira(J.mito[0]) : 'Ele conta de onde viemos e no que acreditamos.', terra: minuscula(lugares4[J.terra].nome), motivo: lugares4[J.terra].motivos[J.ficar ?? 0], quantos: minuscula((populacao.opcoes[J.quantos] || populacao.opcoes[1])[0]), relacao: primeira(encontro.relacao.opcoes[J.relacao ?? 1][1]), cuidado: juntar(cuidados.slice(0, 2)) || 'plantar mudas onde houve corte', material: minuscula(materiais.opcoes[J.material] || 'Barro e palha'), politica: governos[J.governo].frase, regra: regras.opcoes[J.regra ?? 0].frase, ensino: ensinos.opcoes[J.ensino ?? 0][1], norma: minuscula(norma.at(-1) || 'Quem causou o dano ajuda a consertar'), desafio: nomesDoDesafio[J.carta], saida: S?.curto || '', rota: juntar((J.rota || []).map(id => paradas[id].nome)), governo: minuscula(governos[J.governo].curto), moeda: temMoeda(J) ? ' ' + moeda5.frase.replace('{moeda}', nomeDaMoeda(J.moeda)) : '', numeros: (temAlfabeto(J) ? ' ' + (bonsNumeros(J.numeros) ? letras6.frase : letras6.soLetras) : bonsNumeros(J.numeros) ? ' ' + moeda5.numeros : '') + (temPalavra(J) ? ' ' + letras6.fala.replace('{palavra}', J.palavra) : '') };
}
export const preencher = (t, J, V = valores(J)) => t.replace(/\{(\w+)\}/g, (a, k) => V[k] ?? a), fraseDe = (J, d) => preencher(frases8[d], J), marcaDaParte = (J, i) => partes[i].dimensoes.includes(J.falas?.[i]) ? J.falas[i] : partes[i].dimensoes[0];

// ---------- etapa 1: a linha do tempo com sete marcos; a dupla escolhe a virada
export const marcosDe = J => linha.marcos.map(([n, t]) => [n, preencher(t, J)]);
const listaMarcos = (J, virada = null) => { const l = el('ol', null, 'linha8 lida'); marcosDe(J).forEach(([n, t], i) => { const li = el('li', null, i === virada ? 'virada' : ''); li.append(el('b', n), el('span', t)); if (i === virada) li.append(el('em', cartaz.virada)); l.append(li); }); return l; };
export const linhaDoPovo = J => new Promise(fim => ui.livre(c => {
  const l = el('ol', null, 'linha8'), b = el('button', linha.botao, 'cheio'); let sel = null; b.disabled = true;
  marcosDe(J).forEach(([n, t], i) => { const li = el('li'), x = el('button'); x.dataset.i = i; x.setAttribute('aria-pressed', false); x.append(el('b', n), el('span', t)); x.onclick = () => { som.conta(); sel = i; l.querySelectorAll('button').forEach(y => y.setAttribute('aria-pressed', y === x)); b.disabled = false; }; li.append(x); l.append(li); });
  b.onclick = () => { som.tambores(); ui.fecharPainel(); fim(sel); }; c.classList.add('com-linha'); c.append(el('h2', linha.titulo), el('p', `${linha.guia} ${linha.sobre}.`, 'nota'), l, b);
}));

// ---------- etapa 2: a marca de cada parte, as vozes e o ensaio
export const escolherMarca = (J, i) => new Promise(fim => ui.livre(c => {
  const P = partes[i], g = el('div', null, 'marcas8'); P.dimensoes.forEach(d => { const b = el('button'), t = el('div'), s = selo(d); b.dataset.d = d; s.lastChild.remove(); t.append(el('b', selos[d].nome), el('span', fraseDe(J, d))); b.append(s, t); b.onclick = () => { som.colher(); ui.fecharPainel(); fim(d); }; g.append(b); });
  c.classList.add('com-marcas8'); c.append(el('p', `${roteiro.passo.replace('{n}', i + 1)}: ${P.nome}`, 'nota'), el('h2', roteiro.guia), g);
}));
export const vozDe = v => { const s = el('span', null, 'voz v' + v); (v === 2 ? [0, 1] : [v]).forEach(k => s.append(el('i', k + 1))); s.append(roteiro.vozes[v]); return s; };
const SUGESTAO = [0, 1, 0, 1, 2], contam = (V, p) => V.filter(v => v === p || v === 2).length, vozesBoas = V => Array.isArray(V) && V.length === 5 && contam(V, 0) > 1 && contam(V, 1) > 1; export { vozesBoas };
export const dividirVozes = J => new Promise(fim => ui.livre(c => {
  const V = [...(vozesBoas(J.vozes) ? J.vozes : SUGESTAO)], g = el('div', null, 'vozes'), av = status(el('p', '', 'guia')), b = el('button', roteiro.botao, 'cheio'), ver = () => { const ok = vozesBoas(V); b.disabled = !ok; av.textContent = ok ? roteiro.certo : roteiro.pouco; av.className = 'guia ' + (ok ? 'certo' : ''); };
  partes.forEach((P, i) => { const x = el('button'), por = () => { x.replaceChildren(el('b', i + 1), el('strong', P.nome), vozDe(V[i])); }; x.dataset.i = i; x.onclick = () => { som.conta(); V[i] = (V[i] + 1) % 3; por(); ver(); }; por(); g.append(x); }); fechar(b, fim, () => V); ver(); c.classList.add('com-vozes'); c.append(el('h2', roteiro.titulo), el('p', roteiro.guiaVozes, 'nota'), g, av, b);
}));
const relogio = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; export { relogio };
// a ficha que ajuda a lembrar: quem fala, como começa, a marca e o porquê
export function fichaDaFala(J, i) { const P = partes[i], d = marcaDaParte(J, i), f = el('article', null, 'doc ficha8'), t = el('div', null, 'ficha-t'), s = selo(d); s.lastChild.remove(); t.append(s, el('h3', P.nome), vozDe(J.vozes?.[i] ?? 0)); f.append(t, el('p', preencher(P.comeco, J)), el('p', fraseDe(J, d), 'forte')); const p = el('p', null, 'porque8'); p.append(el('b', ensaio.digam + ' '), P.porque); f.append(p); return f; }
// o ensaio curto tem a primeira parte de cada pessoa; o inteiro, as cinco. "aoPassar" é chamada a cada parte contada, para quem escuta reagir
export const ensaiar = (J, aoPassar = () => {}) => new Promise(fim => ui.livre(c => {
  const V = vozesBoas(J.vozes) ? J.vozes : SUGESTAO, curta = []; [0, 1].forEach(p => { const i = V.indexOf(p); curta.push(i < 0 ? V.findIndex((v, k) => v === 2 && !curta.includes(k)) : i); }); let fila = curta.sort();
  const comeco = () => { const b = el('button', ensaio.comecar, 'cheio'); b.onclick = () => { som.tambores(); falar(0, performance.now()); }; c.replaceChildren(el('h2', ensaio.titulo), el('p', ensaio.explica), el('p', ensaio.de, 'nota'), b); };
  const falar = (k, t0) => { const i = fila[k], mais = k < fila.length - 1, r = el('b', '0:00', 'relogio'), n = el('div', null, 'cab-e'), b = el('button', mais ? ensaio.proxima : ensaio.acabar, 'cheio'), anda = () => { if (!r.isConnected) return; r.textContent = relogio((performance.now() - t0) / 1000); setTimeout(anda, 250); }; n.append(el('p', `${roteiro.passo.replace('{n}', i + 1)}. ${ensaio.nota}`, 'nota'), r); b.onclick = () => { som.toque(); aoPassar(i); mais ? falar(k + 1, t0) : acabar((performance.now() - t0) / 1000); }; c.replaceChildren(n, fichaDaFala(J, i), b); anda(); c.scrollTop = 0; };
  const acabar = s => { const b = el('button', ensaio.seguir, 'cheio'), v = el('button', ensaio.inteira, 'vazio'), meta = 60 * fila.length, k = s < meta * .3 ? 'curto' : s <= meta ? 'bom' : 'longo', f = el('div', null, 'faixa-t'), m = el('i'); m.style.width = Math.min(100, s / meta * 100) + '%'; f.append(m); f.dataset.k = k; som.acerto(); fechar(b, fim, s); v.onclick = () => { som.tambores(); fila = [0, 1, 2, 3, 4]; falar(0, performance.now()); }; c.replaceChildren(el('h2', ensaio.tempo.replace('{t}', relogio(s)), k === 'longo' ? 'tente' : 'certo'), f, el('p', ensaio.de, 'nota'), el('p', ensaio[k]), b, v); };
  c.classList.add('com-ensaio'); c.parentNode.classList.add('ronda'); comeco();
}));

// ---------- a cidade de hoje: um palpite, um olhar para o outro tempo e a explicação
export const lerMarca = (Q, n, { olhar, voltar }) => new Promise(fim => {
  const R = leitura8, c = el('section', null, 'lente8'), focar = () => c.focus({ preventScroll: true }), l = el('div', null, 'opcoes'); c.tabIndex = -1; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', Q.nome);
  Q.opcoes.forEach((t, i) => { const b = el('button', t); b.onclick = async () => {
    const ok = i === Q.certa; som.toque(); [...l.children].forEach(x => { x.disabled = true; }); b.classList.add('meu'); await olhar(); ok ? som.acerto() : som.conta(); const v = el('button', R.voltar, 'cheio'); v.onclick = async () => { som.toque(); v.disabled = true; await voltar(); c.remove(); fim(ok); };
    c.replaceChildren(el('p', Q.tempo, 'quando'), el('h2', ok ? R.certo : R.outro, ok ? 'certo' : ''), el('p', Q.texto), v); focar();
  }; l.append(b); });
  c.append(el('p', `${R.passo.replace('{n}', n)}: ${Q.nome.toLowerCase()}`, 'nota'), el('h2', Q.pergunta), l); document.body.append(c); focar();
});

// ---------- etapa 3: as imagens dos cinco painéis e a hora de apresentar
const carregar = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('imagem da Mostra')); i.src = u; }), deSvg = s => carregar('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.includes('xmlns=') ? s : s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))), letras = () => Promise.all(['800 30px Titulo', '600 30px Titulo', '400 24px Texto', '700 24px Texto'].map(f => document.fonts.load(f))).catch(() => {});
const plantaDe = J => desenharPlanta(J.terra, estado7(J).dePe, { simbolos: J.simbolos, novas: J.novas }).replace(/ opacity="(1|.62)"/g, '');
export const simboloEm = (J, w, h) => { const c = document.createElement('canvas'), g = c.getContext('2d'), t = Math.min(w, h); c.width = w; c.height = h; g.fillStyle = '#e9d2ac'; g.fillRect(0, 0, w, h); g.translate((w - t) / 2, (h - t) / 2); pintura(g, J.simbolo || SIMBOLO, t, { margem: .06 }); return c; };
let feitas = null; export const esquecerImagens = () => { feitas = null; };
export const imagens8 = J => feitas ||= letras().then(() => Promise.all([
  Promise.resolve(simboloEm(J, 940, 566)), deSvg(svgMundo(J.rota).replace('<svg ', '<svg width="1400" height="552" ')), deSvg(plantaDe(J).replace('<svg ', '<svg width="1080" height="840" ')), comporInfografico(J).then(carregar), J.fotos?.depois ? carregar(J.fotos.depois) : deSvg(arteDaCarta(J.carta).replace('<svg ', '<svg width="480" height="560" '))
].map(p => p.catch(e => { console.error(e); return null; }))));
export const apresentarParte = (J, i, imagem) => new Promise(fim => ui.livre(c => {
  const P = partes[i], d = el('div', null, 'foto'), t = el('div', null, 'mapa-t'), b = el('button', 'Pronto, contamos', 'cheio'); if (imagem) { const x = document.createElement('canvas'), w = imagem.naturalWidth || imagem.width, h = imagem.naturalHeight || imagem.height, k = Math.min(1, 1100 / w); x.width = w * k; x.height = h * k; x.getContext('2d').drawImage(imagem, 0, 0, x.width, x.height); x.setAttribute('role', 'img'); x.setAttribute('aria-label', P.nome); d.append(x); }
  fechar(b, fim); t.append(el('p', `${roteiro.passo.replace('{n}', i + 1)}. ${P.mostrar}`, 'nota'), fichaDaFala(J, i), b); c.classList.add('com-parada', 'com-mostra'); c.append(d, t);
}, true));
export const lanternas = i => mostra.lanternas.replace('{dimensoes}', juntar(partes[i].dimensoes.map(d => minuscula(selos[d].nome))));

// ---------- etapa 5: a última revisão, a licença e a autoavaliação
const SUSPEITO = [/(?:\d[\s().-]*){8,}/, /\S+@\S+/, /(^|\s)@\w{3,}/, /(^|\s)(rua|avenida|av\.?|travessa|alameda|cep|bairro)\s.*\d/i], suspeito = t => SUSPEITO.some(r => r.test(t || ''));
const CAMPO = { povo: ['povo', LIMITE.povo, 2], porque: ['decisao', LIMITE.porque, 0], mudou: ['mudou', LIMITE.mudou, 0], licao: ['licao', LIMITE.licao, 10], moeda: ['moeda', LIMITE.moeda, 2] };
// o nome da moeda mora dentro dela; os outros textos ficam soltos
const lerTexto = (J, k) => k === 'moeda' ? J.moeda?.nome : J[k], porTexto = (J, k, t) => { if (k === 'moeda') J.moeda = { ...J.moeda, nome: t }; else J[k] = t; };
export const revisarTextos = (J, guardar) => new Promise(fim => ui.livre(c => {
  const Q = revisar, l = el('div', null, 'doc revisar'), b = el('button', Q.botao, 'cheio'), av = status(el('p', Q.guia, 'guia')), ver = () => { const ruim = Object.values(CAMPO).some(([k]) => suspeito(lerTexto(J, k))), aberto = !!l.querySelector('textarea'); b.disabled = ruim || aberto; b.hidden = aberto; av.textContent = ruim ? Q.suspeito : Q.guia; av.className = 'guia ' + (ruim ? 'tente' : ''); };
  const item = k => { const [campo, max, min] = CAMPO[k], d = el('div', null, 'texto-r'); d.dataset.k = k; const lido = () => { const x = el('button', Q.corrigir, 'vazio'), t = lerTexto(J, campo) || ''; x.setAttribute('aria-label', `${Q.corrigir}: ${Q.textos[k]}`); x.onclick = () => { som.toque(); escrito(); }; d.classList.toggle('ruim', suspeito(t)); d.replaceChildren(el('b', Q.textos[k]), el('p', t || Q.vazio, t ? '' : 'nota'), x); ver(); }, escrito = () => { const lb = el('label', Q.textos[k]), t = el('textarea'), x = el('button', 'Guardar', 'cheio'); lb.htmlFor = t.id = 'rev-' + k; t.maxLength = max; t.rows = /povo|moeda/.test(k) ? 1 : 3; t.value = lerTexto(J, campo) || ''; t.oninput = () => { x.disabled = t.value.trim().length < min; }; x.onclick = () => { porTexto(J, campo, limparTexto(t.value, max)); som.colher(); guardar(); lido(); }; d.replaceChildren(lb, t, x); ver(); t.focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest' }); }; lido(); return d; };
  Object.keys(CAMPO).filter(k => k !== 'moeda' || J.moeda).forEach(k => l.append(item(k))); fechar(b, fim); ver(); c.classList.add('com-doc', 'com-revisar'); c.append(el('h2', Q.titulo), av, l, b);
}));
export const escolherLicenca = () => new Promise(fim => ui.livre(c => { const Q = licenca, g = el('div', null, 'opcoes com-nota'); Object.entries(Q.opcoes).forEach(([k, [n, t]]) => { const b = el('button'); b.dataset.k = k; b.append(el('b', n), el('span', t)); b.onclick = () => { som.acerto(); ui.fecharPainel(); fim(k); }; g.append(b); }); c.append(el('p', Q.sobre, 'nota'), el('h2', Q.titulo), g); }));
// a primeira pergunta é da dupla; nas outras, cada pessoa responde sozinha, e as respostas só aparecem quando as duas terminam. null: ainda não respondeu; 'caderno': respondeu no papel
export async function autoavaliar(J, guardar) {
  const Q = avaliacao, listar = (de, nota, botao, topo) => new Promise(fim => ui.livre(c => { const l = el('ol', null, 'agora-que'), b = el('button', botao, 'cheio'); l.start = de + 1; Q.perguntas.slice(de).forEach(t => l.append(el('li', t))); fechar(b, fim); if (topo) c.append(topo); c.append(el('h2', Q.titulo), l, el('p', nota, 'nota'), b); })), escolher = (titulo, sim, nao, topo) => new Promise(fim => ui.livre(c => { const a = el('button', sim, 'cheio'), b = el('button', nao, 'vazio'); fechar(a, fim, false); fechar(b, fim, true); if (topo) c.append(topo); c.append(el('h2', titulo), a, b); }));
  const escrever = async (i, nota) => limparTexto(await ui.escrever(Q.perguntas[i], nota, 240, { botao: Q.botao, min: 10, modelo: Q.modelos[i] }), 240); J.avaliacao = Array.isArray(J.avaliacao) && J.avaliacao.length === 2 ? J.avaliacao : [null, null];
  if (!J.avaliacao.some(Boolean)) {
    if (await escolher(Q.como, Q.aparelho, Q.papel)) { await listar(0, Q.guiaPapel, Q.feito); J.avaliacao = ['caderno', 'caderno']; som.conta(); return guardar(); }
    const r = await escrever(0, Q.emDupla); J.avaliacao = [[r], [r]]; som.conta(); guardar();
  }
  for (const p of [0, 1]) {
    const antes = J.avaliacao[p]; if (antes === 'caderno' || antes?.length === 3) continue; const r = [...(antes || [])], de = r.length;
    if (await escolher(Q.passar[p], Q.pegar, Q.caderno, vozDe(p))) { await listar(de, Q.nota, 'Já respondi', vozDe(p)); while (r.length < 3) r.push(Q.noCaderno); } else for (let i = de; i < 3; i++) r.push(await escrever(i, `${Q.pergunta.replace('{n}', i + 1)}. ${Q.nota}`));
    J.avaliacao[p] = de || r.some(t => t !== Q.noCaderno) ? r : 'caderno'; som.conta(); guardar();
  }
}
// a resposta da dupla aparece uma vez só
const daDupla = (J, i) => !i && J.avaliacao?.every(Array.isArray) && J.avaliacao[0][0] === J.avaliacao[1][0], donos = (J, i) => daDupla(J, i) ? [2] : [0, 1];
const resposta = (J, p, i) => Array.isArray(J.avaliacao?.[p % 2]) ? J.avaliacao[p % 2][i] || '' : avaliacao.noCaderno;
export function avaliacaoNaTela(J) { const d = el('div', null, 'avaliacao'); avaliacao.perguntas.forEach((q, i) => { d.append(el('h3', q)); const l = donos(J, i), g = el('div', null, 'duas-r' + (l.length < 2 ? ' uma' : '')); l.forEach(p => { const x = el('div', null, 'doc'); x.append(vozDe(p), el('p', resposta(J, p, i))); g.append(x); }); d.append(g); }); if (J.avaliacao?.some(Array.isArray)) { const a = el('a', avaliacao.salvar, 'botao vazio'); a.hidden = true; d.append(a); comporAvaliacao(J).then(u => { a.href = u; a.download = 'autoavaliacao.jpg'; a.hidden = false; }).catch(console.error); } return d; }
export const conversar = J => new Promise(fim => ui.livre(c => { const b = el('button', avaliacao.concluir, 'cheio'); fechar(b, fim); c.classList.add('com-aval'); c.append(el('h2', avaliacao.juntos, 'certo'), el('p', avaliacao.guiaJuntos), avaliacaoNaTela(J), b); }));

// ---------- imagens para salvar: a autoavaliação e o cartaz da Mostra
const quebrar = (g, txt, larg) => { const l = []; let a = ''; for (const w of txt.split(' ')) { const b = a ? a + ' ' + w : w; if (g.measureText(b).width > larg && a) { l.push(a); a = w; } else a = b; } l.push(a); return l; };
export async function comporAvaliacao(J) {
  await letras(); const W = 1240, M = 60, c = document.createElement('canvas'), g = c.getContext('2d'), col = (W - M * 2 - 40) / 2; g.font = '400 27px Texto,sans-serif'; const B = avaliacao.perguntas.map((q, i) => ({ q, d: donos(J, i), r: donos(J, i).map((p, _, l) => quebrar(g, resposta(J, p, i), (l.length < 2 ? W - M * 2 : col) - 40)) })), alt = b => 64 + Math.max(...b.r.map(l => l.length)) * 36 + 70, H = 190 + B.reduce((n, b) => n + alt(b) + 40, 0) + 60; c.width = W; c.height = H; g.fillStyle = '#fdf1da'; g.fillRect(0, 0, W, H); g.fillStyle = '#7e2712'; g.fillRect(0, 0, W, 140); g.fillStyle = '#fdf1da'; g.font = '800 52px Titulo,sans-serif'; g.fillText(avaliacao.titulo, M, 66); g.fillStyle = '#f3c67a'; g.font = '600 30px Titulo,sans-serif'; g.fillText(J.povo, M, 112); let y = 190;
  for (const { q, r, d } of B) { const h = alt({ r }); g.fillStyle = '#7e2712'; g.font = '800 28px Titulo,sans-serif'; g.fillText(q, M, y + 8); r.forEach((l, n) => { const p = d[n], x = M + n * (col + 40), lg = r.length < 2 ? W - M * 2 : col; g.fillStyle = '#ecd5ab'; g.fillRect(x, y + 30, lg, h - 40); g.fillStyle = ['#a5341a', '#1f6f63', '#7e2712'][p]; g.fillRect(x, y + 30, 8, h - 40); g.font = '700 22px Titulo,sans-serif'; g.fillText(avaliacao.voz[p], x + 26, y + 62); g.fillStyle = '#2a0e10'; g.font = '400 27px Texto,sans-serif'; l.forEach((t, k) => g.fillText(t, x + 26, y + 100 + k * 36)); }); y += h + 40; }
  g.font = '400 20px Texto,sans-serif'; g.fillStyle = '#7a4a3a'; g.fillText('Projeto Minha Civilização, semana 8.', M, H - 26); return c.toDataURL('image/jpeg', .9);
}
// a corda do tempo, na proporção certa: trinta nós, cada um com dez mil anos
export function desenharCorda(g, x, y, w, { cor = '#2a0e10', letra = 22 } = {}) {
  const px = a => x + w * (1 - a / 300); g.lineCap = 'round'; g.lineWidth = 12; g.strokeStyle = '#c23b1f'; g.beginPath(); g.moveTo(x, y); g.lineTo(px(12), y); g.stroke(); g.strokeStyle = '#3f8a30'; g.beginPath(); g.moveTo(px(12), y); g.lineTo(px(0), y); g.stroke(); g.fillStyle = '#d9b988'; for (let i = 0; i <= 30; i++) { g.beginPath(); g.arc(x + w * i / 30, y, i % 10 ? 8 : 12, 0, 7); g.fillStyle = i % 10 ? '#e8cf9f' : '#7e2712'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#7e2712'; g.stroke(); }
  g.textBaseline = 'alphabetic'; [[300, corda.estacas.origem[1], 'left', -1], [60, corda.estacas.partida[1], 'right', -1], [12, corda.estacas.ficar[1], 'right', 1], [0, corda.hoje, 'right', -1]].forEach(([a, n, al, l]) => { const X = px(a), Y = y + l * 46; g.strokeStyle = cor; g.lineWidth = 3; g.beginPath(); g.moveTo(X, y); g.lineTo(X, Y); g.stroke(); g.textAlign = al; g.fillStyle = cor; const tx = al === 'left' ? X + 10 : X - 10; g.font = `800 ${letra}px Titulo,sans-serif`; g.fillText(n, tx, Y + (l < 0 ? -4 : 14)); if (a) { const lg = g.measureText(n).width; g.font = `400 ${letra - 2}px Texto,sans-serif`; g.fillText(corda.anos.replace('{n}', a), tx, Y + (l < 0 ? 20 : 38) + 0 * lg); } }); g.textAlign = 'left';
}
export async function comporCartaz(J, link) {
  await letras(); const cab = temAlfabeto(J) ? 292 : 210, W = 1240, M = 56, L = W - M * 2, c = document.createElement('canvas'), g = c.getContext('2d'), foto = J.foto8 || J.fotos?.depois, [mapa, im] = await Promise.all([deSvg(svgMundo(J.rota).replace('<svg ', `<svg width="${L * 1.4}" height="${L * 1.4 * .394}" `)).catch(() => null), foto ? carregar(foto).catch(() => null) : null]);
  const wE = L * .6 - 30, wD = L * .4, FR = partes.map((P, i) => { g.font = '400 25px Texto,sans-serif'; return [P.nome, quebrar(g, fraseDe(J, marcaDaParte(J, i)), wE - 70), marcaDaParte(J, i)]; }), virada = marcosDe(J)[J.virada ?? 3]; g.font = '400 25px Texto,sans-serif'; const vir = quebrar(g, virada[1], wD - 44), hF = im ? 430 : 0, hM = L * .394, yC = cab + 20 + hF + (im ? 44 : 14), yM = yC + 150, yB = yM + hM + 64; g.font = '700 38px Titulo,sans-serif'; const lic = quebrar(g, `“${J.licao || ''}”`, L - 60), hT = FR.reduce((n, f) => n + 44 + f[1].length * 32 + 22, 0) + 50, hD = 110 + vir.length * 32 + 40 + wD * .74 + 96, yL = yB + Math.max(hT, hD) + 20, H = yL + 100 + lic.length * 48 + 74;
  c.width = W; c.height = H; g.fillStyle = '#fdf1da'; g.fillRect(0, 0, W, H); g.fillStyle = '#7e2712'; g.fillRect(0, 0, W, cab); if (temAlfabeto(J)) { g.fillStyle = '#2a0e10'; g.fillRect(0, 210, W, 82); escreverTexto(g, J, J.povo, W / 2, 251, L, 52, '#f3c67a', { linhas: 1 }); } g.save(); g.beginPath(); g.arc(M + 74, 105, 78, 0, 7); g.fillStyle = '#e9d2ac'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#f3b65c'; g.stroke(); g.translate(M + 74 - 54, 105 - 54); pintura(g, J.simbolo || SIMBOLO, 108, { margem: 0 }); g.restore(); g.fillStyle = '#f3c67a'; g.font = '600 34px Titulo,sans-serif'; g.fillText(cartaz.titulo, M + 180, 82); g.fillStyle = '#fdf1da'; let k = 78; g.font = `800 ${k}px Titulo,sans-serif`; const comM = temMoeda(J); if (comM) cunho(g, J.moeda, 136, { x: W - M - 136, y: 37 }); while (g.measureText(J.povo).width > L - (comM ? 345 : 190)) g.font = `800 ${k -= 4}px Titulo,sans-serif`; g.fillText(J.povo, M + 178, 158);
  if (im) { const e = Math.max(W / im.width, hF / im.height), sw = W / e, sh = hF / e; g.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, 0, cab, W, hF); }
  g.fillStyle = '#7e2712'; g.font = '800 27px Titulo,sans-serif'; g.fillText(cartaz.tempo, M, yC); desenharCorda(g, M + 10, yC + 96, L - 20); if (mapa) { g.drawImage(mapa, M, yM + 34, L, hM); g.strokeStyle = '#7e2712'; g.lineWidth = 4; g.strokeRect(M, yM + 34, L, hM); }
  let y = yB + 34; const T2 = (t, x, yy) => { g.fillStyle = '#7e2712'; g.font = '800 32px Titulo,sans-serif'; g.fillText(t, x, yy); }; T2(cartaz.fala, M, y); y += 46; FR.forEach(([n, l], i) => { g.fillStyle = '#f3b65c'; g.beginPath(); g.arc(M + 24, y + 6, 24, 0, 7); g.fill(); g.fillStyle = '#2a0e10'; g.textAlign = 'center'; g.font = '800 27px Titulo,sans-serif'; g.fillText(i + 1, M + 24, y + 16); g.textAlign = 'left'; g.fillStyle = '#7e2712'; g.font = '800 27px Titulo,sans-serif'; g.fillText(n, M + 66, y + 14); g.fillStyle = '#2a0e10'; g.font = '400 25px Texto,sans-serif'; l.forEach((t, j) => g.fillText(t, M + 66, y + 48 + j * 32)); y += 44 + l.length * 32 + 22; });
  const xD = M + L * .6 + 0; y = yB + 34; T2(cartaz.virada, xD, y); g.fillStyle = '#ecd5ab'; g.fillRect(xD, y + 20, wD, 64 + vir.length * 32); g.fillStyle = '#7e2712'; g.font = '800 27px Titulo,sans-serif'; g.fillText(virada[0], xD + 22, y + 58); g.fillStyle = '#2a0e10'; g.font = '400 25px Texto,sans-serif'; vir.forEach((t, j) => g.fillText(t, xD + 22, y + 92 + j * 32)); y += 64 + vir.length * 32 + 48; try { const q = desenharCodigo(link), t = wD * .74; g.imageSmoothingEnabled = false; g.drawImage(q, xD + (wD - t) / 2, y, t, t); g.imageSmoothingEnabled = true; y += t + 30; g.textAlign = 'center'; g.fillStyle = '#7e2712'; g.font = '700 25px Titulo,sans-serif'; g.fillText(cartaz.visita, xD + wD / 2, y); g.textAlign = 'left'; } catch (e) { console.error(e); }
  g.fillStyle = '#7e2712'; g.fillRect(0, yL, W, H - yL); g.textAlign = 'center'; g.fillStyle = '#f3c67a'; g.font = '600 28px Titulo,sans-serif'; g.fillText(cartaz.ensina, W / 2, yL + 50); g.fillStyle = '#fdf1da'; g.font = '700 38px Titulo,sans-serif'; lic.forEach((t, j) => g.fillText(t, W / 2, yL + 104 + j * 48)); g.fillStyle = '#e9c79a'; g.font = '400 20px Texto,sans-serif'; g.fillText(`${cartaz.pe}${J.licenca ? ' ' + licenca.opcoes[J.licenca][2] + '.' : ''}`, W / 2, H - 26); return c.toDataURL('image/jpeg', .9);
}
let pronto = null; export const esquecerCartaz = () => { pronto = null; };
export function cartazNaTela(J, link, junto) { const f = el('figure', null, 'foto guia-f'), p = el('p', 'Preparando o cartaz…', 'nota'); f.append(p); (pronto ||= comporCartaz(J, link)).then(u => { const i = el('img'), a = el('a', cartaz.salvar, 'botao vazio'); i.src = a.href = u; i.alt = `${cartaz.titulo}: ${J.povo}. ${partes.map((P, k) => `${P.nome}: ${fraseDe(J, marcaDaParte(J, k))}`).join(' ')} ${cartaz.ensina}: ${J.licao}`; a.download = 'cartaz-da-mostra.jpg'; p.replaceWith(i); junto ? junto.before(a) : f.append(a); }).catch(e => { console.error(e); pronto = null; p.textContent = 'Não foi possível criar o cartaz neste aparelho.'; }); return f; }
export const mostrarCartaz = (J, link) => new Promise(fim => ui.livre(c => { const b = el('button', 'Continuar', 'cheio'); const t = el('div', null, 'mapa-t'); fechar(b, fim); t.append(el('h2', 'O cartaz da Mostra está pronto!', 'certo'), el('p', cartaz.guia), b); c.classList.add('com-parada', 'com-cartaz'); const f = cartazNaTela(J, link, b); f.tabIndex = 0; c.append(f, t); }));

// ---------- diário do povo, aberto a qualquer momento
export const diario8 = J => new Promise(fim => ui.livre(c => {
  const p = (t, cl) => c.append(el('p', t, cl)); c.append(el('h2', 'Diário do povo')); if (J.povo) c.append(ui.ficha({ povo: J.povo, simbolo: J.simbolo, regiao: J.regiao, regiaoPorque: J.regiaoPorque, mito: J.mito }));
  c.append(el('h3', linha.titulo), listaMarcos(J, J.virada)); if (J.falas.length === 5) { c.append(el('h3', roteiro.titulo)); partes.forEach((P, i) => c.append(fichaDaFala(J, i))); } if (J.licao) { c.append(el('h3', cartaz.ensina)); p(`“${J.licao}”`, 'forte'); }
  if (J.terra) c.append(el('h3', 'Onde moramos'), nossoLugar(J)); if (J.governo) c.append(el('h3', 'Como decidimos'), nossoGoverno(J)); c.append(...nossaMoeda(J), ...nossoAlfabeto(J)); if (temAlfabeto(J)) c.append(salvarAlfabeto(J)); c.append(el('h3', 'Colar do conhecimento'), ui.colar(J.contas)); p('Cada conta é um saber que vocês mostraram ao ancião.', 'nota'); c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(ui.selos(J.selos)); c.append(el('h3', 'Descobertas')); if (!J.album.length) p('Ainda não há nenhuma.', 'nota'); [...J.album].reverse().forEach(id => CARTAS[id] && c.append(ui.carta(id, CARTAS[id]))); const b = el('button', 'Voltar ao jogo', 'cheio'); fechar(b, fim); c.append(b);
}));
