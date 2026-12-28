// A galeria: as civilizações da turma lado a lado, o mapa com os caminhos de todas e a comparação das escolhas
// Funciona dentro da Jornada 8 e também sozinha, pelo endereço que termina em #G. Tudo fica no aparelho ou dentro do próprio link.
import { som } from './som.js';
import { ui } from './interface.js';
import { galeria as Q, comparar } from './conteudo8.js';
import { paradas } from './conteudo3.js';
import { lugares4 } from './conteudo4.js';
import { governos } from './conteudo5.js';
import { desafios, vizinhos } from './desafios7.js';
import { mundoMapa } from './mapa-mundo.js';
import { ponto, curva } from './paineis3.js';
import { codigoDoVizinho, lerCivilizacao, lerGaleria, porNaGaleria, tirarDaGaleria, linkDe } from './codigo.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { temMoeda, moedaEm, nomeDaMoeda } from './moeda.js';
import { temAlfabeto, texto } from './letras.js';
import { moeda5 } from './conteudo5.js';

const { el } = ui, f1 = v => v.toFixed(1), fechar = (b, fim, v) => { b.onclick = () => { som.toque(); ui.fecharPainel(); fim(v); }; }, status = e => { e.setAttribute('role', 'status'); return e; };
const juntar = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`, minuscula = t => t[0].toLowerCase() + t.slice(1);
export const marcaDoPovo = (simbolo, t = 180) => { const c = el('canvas', null, 'marca-g'); c.width = c.height = t; const g = c.getContext('2d'); g.fillStyle = '#e9d2ac'; g.fillRect(0, 0, t, t); pintura(g, simbolo || SIMBOLO, t, { margem: .08 }); return c; };

// ---------- quem está na roda: o nosso povo, os da turma e os três vizinhos do jogo
let vizinhanca = null; const osVizinhos = () => vizinhanca ||= vizinhos.map((_, i) => { const codigo = codigoDoVizinho(i); return { ...lerCivilizacao(codigo), codigo, de: 'vizinho' }; });
export function povosDaRoda(nosso = null, { comVizinhos = true, maximo = 99 } = {}) {
  const meu = nosso ? { ...lerCivilizacao(nosso), codigo: nosso, de: 'nosso' } : null, chave = d => d.povo + '|' + (d.simbolo || []).join(''), turma = lerGaleria().map(codigo => ({ ...lerCivilizacao(codigo), codigo, de: 'turma' })).filter(d => !meu || chave(d) !== chave(meu)).reverse(), viz = comVizinhos ? osVizinhos() : [];
  return [...(meu?.povo ? [meu] : []), ...turma.slice(0, Math.max(0, maximo - viz.length - 1)), ...viz];
}

// ---------- o mapa com todos os caminhos: a largura do traço é o número de povos que passaram por ali
function caminhos(povos) {
  const trechos = {}, lugares = {}; povos.forEach(p => { const r = ['africa', ...(p.rota || [])]; if (r.length < 2) return; r.forEach((id, i) => { (lugares[id] ||= new Set()).add(p.povo); if (i) (trechos[`${r[i - 1]}>${id}`] ||= new Set()).add(p.povo); }); }); return { trechos, lugares };
}
export function svgTurma(povos, { tocar = false } = {}) {
  const M = mundoMapa, { trechos, lugares } = caminhos(povos), n = Math.max(1, ...Object.values(trechos).map(s => s.size)), larg = k => 4 + 14 * k / Math.max(3, n), nosso = povos.find(p => p.de === 'nosso'), T = Object.entries(trechos).sort((a, b) => b[1].size - a[1].size), t = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="600" fill="#1d5262">${s}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${M.largura} ${M.altura}" role="group" aria-label="${Q.mapa}" font-family="Texto,Arial,Helvetica,sans-serif"><rect width="1000" height="394" fill="#86b8c2"/><path d="${M.terra}" fill="#d9c07c" stroke="#b79a58" stroke-width=".8"/>${t(560, 214, 'Oceano Pacífico')}${t(262, 300, 'Oceano Índico')}<g fill="none" stroke-linecap="round">${T.map(([k, s]) => `<path d="${curva(k.split('>'))}" stroke="#fdf1da" stroke-width="${f1(larg(s.size) + 4)}"/>`).join('')}${T.map(([k, s]) => `<path d="${curva(k.split('>'))}" stroke="#a5341a" stroke-width="${f1(larg(s.size))}"/>`).join('')}${nosso?.rota?.length ? `<path d="${curva(['africa', ...nosso.rota])}" stroke="#ffd98a" stroke-width="3.500" stroke-dasharray="1 9"/>` : ''}</g>${Object.entries(lugares).map(([id, s]) => { const [x, y] = ponto(id); return `<g ${tocar ? `class="lugar turma" data-id="${id}" role="button" tabindex="0" aria-label="${id === 'africa' ? 'África' : paradas[id].nome}"` : ''} transform="translate(${f1(x)} ${f1(y)})">${tocar ? '<circle r="34" fill="transparent"/>' : ''}<circle class="b" r="16" fill="#7e2712" stroke="#fff" stroke-width="3"/><text y="6.500" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${s.size}</text></g>`; }).join('')}</svg>`;
}
const quemPassou = (povos, id) => { const l = [...caminhos(povos).lugares[id]]; return (l.length === 1 ? Q.passou[0] : Q.passou[1]).replace('{n}', l.length).replace('{nomes}', juntar(l)); };
// monta o mapa que se pode tocar; "aoTocar" recebe quantas paradas já foram vistas
function mapaVivo(povos, aoTocar = () => {}) {
  const d = el('div', null, 'mapa'), t = el('div'), h = el('h3', Q.mapaGuia), p = status(el('p', Q.mapaNota)), vistos = new Set(); d.innerHTML = svgTurma(povos, { tocar: true }); t.append(h, p);
  d.querySelectorAll('.lugar').forEach(g => { const ir = () => { const id = g.dataset.id; som.toque(); d.querySelectorAll('.lugar').forEach(x => x.classList.toggle('sel', x === g)); h.textContent = id === 'africa' ? 'África: a partida' : paradas[id].nome; p.textContent = quemPassou(povos, id); vistos.add(id); aoTocar(vistos.size); }; g.onclick = ir; g.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; }); return [d, t];
}
export const mapaDaTurma = povos => new Promise(fim => ui.livre(c => { const b = el('button', 'Continuar', 'cheio'), [d, t] = mapaVivo(povos, n => { b.disabled = n < 2; }); b.disabled = true; fechar(b, fim); const cx = el('div', null, 'atlas-t'); t.prepend(el('p', Q.mapa, 'nota')); cx.append(t, b); c.classList.add('atlas'); c.append(d, cx); }, true));

// ---------- a comparação: achar dois povos que fizeram a mesma escolha
const VALOR = { terra: p => lugares4[p.terra].nome, governo: p => governos[p.governo].nome, desafio: p => desafios[p.carta].nome, saida: p => desafios[p.carta].saidas[p.saida].nome };
const linhas = p => ['terra', 'governo', 'desafio', 'saida'].map((k, i) => [k, Q.colunas[i + 1], VALOR[k](p)]);
export const acharIguais = (povos, tarefa) => new Promise(fim => ui.livre(c => {
  const E = comparar.tarefas[tarefa], g = el('div', null, 'povos'), av = status(el('p', comparar.confere, 'guia')), sel = []; let erros = 0;
  povos.forEach((p, i) => { const b = el('button'), dl = el('dl'); b.dataset.i = i; b.setAttribute('aria-pressed', false); linhas(p).forEach(([k, n, v]) => { const x = el('div', null, k === tarefa ? 'olhe' : ''); x.append(el('dt', n), el('dd', v)); dl.append(x); }); b.append(marcaDoPovo(p.simbolo, 120), el('strong', p.povo), dl); b.onclick = () => tocar(i, b); g.append(b); });
  function tocar(i, b) {
    som.toque(); const j = sel.indexOf(i); if (j >= 0) { sel.splice(j, 1); b.setAttribute('aria-pressed', false); return; } sel.push(i); b.setAttribute('aria-pressed', true); if (sel.length < 2) return; const [x, y] = sel.map(k => povos[k]);
    if (x[tarefa] !== y[tarefa]) { erros++; som.erro(); av.textContent = E.errado; av.className = 'guia tente'; sel.length = 0; [...g.children].forEach(z => z.setAttribute('aria-pressed', false)); return; }
    som.acerto(); av.textContent = E.certo.replace('{valor}', tarefa === 'terra' ? minuscula(lugares4[x.terra].nome) : minuscula(governos[x.governo].curto)); av.className = 'guia certo'; [...g.children].forEach((z, k) => { z.disabled = true; z.classList.toggle('sim', sel.includes(k)); }); const ok = el('button', 'Continuar', 'cheio'); fechar(ok, fim, erros); c.append(ok); ok.focus({ preventScroll: true }); av.scrollIntoView({ block: 'nearest' });
  }
  c.classList.add('com-povos'); g.dataset.n = povos.length; c.append(el('h2', E.pergunta), av, g);
}));

// ---------- a galeria inteira. Devolve { visitar } com um código, ou null para voltar
const cartao = (p, ir, tirar) => { const a = el('article', null, 'povo-g ' + p.de), t = el('div'), b = el('button', Q.visitar, 'cheio'); t.append(el('h3', p.povo)); if (temAlfabeto(p)) t.append(texto(p, p.povo, 'na-galeria')); if (p.de !== 'turma') t.append(el('p', p.de === 'nosso' ? Q.nosso : Q.vizinho, 'nota')); t.append(el('p', `${lugares4[p.terra].nome}. ${governos[p.governo].curto}. Desafio: ${minuscula(desafios[p.carta].nome)}.`)); if (temMoeda(p)) { const m = el('p', null, 'moeda-g'); m.append(moedaEm(p.moeda, 38, { J: p }), moeda5.linha.replace('{moeda}', nomeDaMoeda(p.moeda))); t.append(m); } if (p.licao) { const l = el('p', null, 'licao-g'); l.append(el('b', Q.ensina + ': '), p.licao); t.append(l); } b.setAttribute('aria-label', `${Q.visitar}: ${p.povo}`); b.onclick = ir; const bs = el('div', null, 'botoes-g'); bs.append(b); if (tirar) { const x = el('button', Q.tirar, 'vazio'); x.setAttribute('aria-label', `${Q.tirar}: ${p.povo}`); x.onclick = tirar; bs.append(x); } t.append(bs); a.append(marcaDoPovo(p.simbolo), t); return a; };
const copiar = async (texto, b, campo) => { try { await navigator.clipboard.writeText(texto); som.acerto(); b.textContent = Q.copiou; } catch { campo.hidden = false; campo.value = texto; campo.focus(); campo.select(); let foi = false; try { foi = document.execCommand('copy'); } catch {} b.textContent = foi ? Q.copiou : Q.naoCopiou; } };
export const codigosNoTexto = t => [...new Set(String(t || '').split(/[#.\s,;]+/).filter(s => /^V[0-9A-Z+$/:-]{20,}Z$/.test(s)))];
export const linkDaGaleria = povos => linkDe('G' + povos.filter(p => p.de !== 'vizinho').map(p => p.codigo).join('.'));
export const abrirGaleria = (nosso, { voltar = 'Voltar', vizinhosSempre = true, recado = '' } = {}) => new Promise(fim => ui.livre(c => {
  let aviso = recado; const montar = () => {
    let povos = povosDaRoda(nosso, { comVizinhos: false }); if (vizinhosSempre || povos.length < 4) povos = povosDaRoda(nosso); c.replaceChildren(); const [d, t] = mapaVivo(povos), g = el('div', null, 'grade-g'), sair = codigo => { som.toque(); ui.fecharPainel(); fim({ visitar: codigo }); };
    povos.forEach(p => g.append(cartao(p, () => sair(p.codigo), p.de === 'turma' ? () => { som.toque(); tirarDaGaleria(p.codigo); aviso = ''; montar(); } : null)));
    const f = el('form'), l = el('label', Q.guiaJuntar), i = el('textarea'), av = status(el('p', aviso, aviso ? 'guia certo' : 'nota')), b = el('button', Q.por, 'cheio'); l.htmlFor = i.id = 'links-g'; i.rows = 2; i.placeholder = Q.modelo; f.append(el('h3', Q.juntar), l, i, av, b);
    f.onsubmit = e => { e.preventDefault(); const achados = codigosNoTexto(i.value).filter(s => lerCivilizacao(s)); if (!achados.length) { som.erro(); av.textContent = Q.nenhum; av.className = 'guia tente'; return; } const n = porNaGaleria(...achados.filter(s => s !== nosso)); som.acerto(); aviso = n ? Q.juntou[n > 1 ? 1 : 0].replace('{n}', n) : Q.jaTem; montar(); c.querySelector('form [role=status]').scrollIntoView({ block: 'nearest' }); };
    const cx = el('div', null, 'atlas-t'); cx.append(t); c.append(el('h2', Q.titulo), el('p', Q.guia), d, cx, g, f); if (povos.some(p => p.de !== 'vizinho')) { const s = el('button', Q.compartilhar, 'vazio'), campo = el('input'); campo.hidden = true; campo.readOnly = true; campo.setAttribute('aria-label', 'Link da galeria'); s.onclick = () => copiar(linkDaGaleria(povos), s, campo); c.append(s, campo); } c.append(el('p', Q.aviso, 'nota')); const v = el('button', voltar, 'cheio'); fechar(v, fim, null); c.append(v);
  }; c.classList.add('com-galeria'); montar();
}));
