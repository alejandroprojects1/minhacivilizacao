// A apresentação da Mostra: oito telas grandes, com o mapa das rotas como fio condutor e um relógio de cinco minutos
import { som } from './som.js';
import { ui } from './interface.js';
import { selos } from './conteudo.js';
import { apresentacao as Q, partes, cartaz } from './conteudo8.js';
import { svgMundo } from './mundi.js';
import { desenharCodigo } from './codigo.js';
import { imagens8, simboloEm, fraseDe, marcaDaParte, preencher, vozDe, relogio } from './paineis8.js';
const { el } = ui;

// o fio: cinco partes em sequência, com a parte de agora acesa
const fio = n => { const l = el('ol', null, 'fio'); l.setAttribute('aria-hidden', true); partes.forEach((P, i) => { const e = el('li', null, i + 1 < n ? 'feita' : i + 1 === n ? 'agora' : ''); e.append(el('b', i + 1), el('span', P.nome)); l.append(e); }); return l; };
// o mapa pequeno mostra só o trecho do caminho que já foi contado
const mapinha = (J, n) => { const d = el('div', null, 'mapinha'); d.innerHTML = svgMundo(n < 2 ? [] : J.rota, [], null, { px: n === 6 ? innerWidth * .4 : 130, limpo: n === 6 ? 1 : .62 }); return d; };

const seta = d => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

export const abrirApresentacao = (J, link) => new Promise(fim => {
  const T = el('section', null, 'apresenta'), palco = el('div', null, 'palco'), barra = el('div', null, 'barra-a'), antes = el('button', null, 'icone-a'), depois = el('button', null, 'icone-a'), r = el('button', '0:00', 'relogio-a'), conta = el('span', '', 'nota'), sair = el('button', Q.sair, 'vazio'); T.setAttribute('role', 'dialog'); T.setAttribute('aria-modal', 'true'); T.setAttribute('aria-label', Q.titulo); T.tabIndex = -1;
  antes.innerHTML = seta('M15 5l-7 7 7 7'); depois.innerHTML = seta('M9 5l7 7-7 7'); antes.setAttribute('aria-label', Q.antes); depois.setAttribute('aria-label', Q.depois); r.setAttribute('aria-label', Q.iniciar); let n = 0, soma = 0, desde = null, im = []; const FIM = 7, seg = () => soma + (desde === null ? 0 : (performance.now() - desde) / 1000);
  const marcar = () => { const s = seg(); r.textContent = `${desde === null ? '▶ ' : ''}${relogio(s)}`; r.dataset.k = s > 300 ? 'fim' : s > 240 ? 'perto' : ''; }, tique = setInterval(marcar, 250); r.onclick = () => { som.toque(); if (desde === null) desde = performance.now(); else { soma = seg(); desde = null; } r.setAttribute('aria-label', desde === null ? Q.iniciar : Q.pausar); marcar(); };
  const figura = i => { const d = el('div', null, 'fig-a'), m = im[i]; if (i === 1) { const pe = innerWidth < innerHeight; d.innerHTML = svgMundo(J.rota, [], null, { px: innerWidth * (pe ? .92 : .54), limpo: pe && 1 }); } else if (m) { const c = document.createElement('canvas'), w = m.naturalWidth || m.width, h = m.naturalHeight || m.height; c.width = w; c.height = h; c.getContext('2d').drawImage(m, 0, 0, w, h); c.setAttribute('role', 'img'); c.setAttribute('aria-label', partes[i].nome); d.append(c); } return d; };
  // diminui a letra até o texto caber na tela, sem cobrir o fio nem a barra
  const caber = () => { const q = s => palco.querySelector(s), t = q('.txt-a'); let k = 1.06; if (!t || !T.isConnected) return; do { k -= .06; T.style.setProperty('--k', k); const r = t.getBoundingClientRect(), f = q('.fio') || (n === 6 && q('.mapinha')), fim = palco.getBoundingClientRect().bottom; if (r.top >= 4 && r.bottom <= (f ? f.getBoundingClientRect().top - 3 : fim) && (n !== 6 || f.getBoundingClientRect().bottom <= fim)) break; } while (k > .55); };
  function mostrar() {
    palco.replaceChildren(); palco.className = 'palco p' + n; conta.textContent = `${n + 1} de ${FIM + 1}`; antes.disabled = n === 0; depois.disabled = n === FIM; const t = el('div', null, 'txt-a');
    if (n === 0) { const s = simboloEm(J, 520, 520); s.className = 'simb-a'; t.append(el('p', Q.titulo, 'olho'), el('h1', J.povo), el('p', Q.fio, 'sub-a'), el('p', Q.dica, 'nota')); palco.append(s, t); }
    else if (n < 6) { const i = n - 1, P = partes[i], d = marcaDaParte(J, i), cab = el('div', null, 'cab-a'), pq = el('p', null, 'porque-a'); cab.append(el('h2', P.nome), vozDe(J.vozes?.[i] ?? 0)); pq.append(P.porque); t.append(cab, el('p', preencher(P.comeco, J), 'comeco-a'), el('p', fraseDe(J, d), 'frase-a'), pq, el('p', selos[d].nome, 'dim-a')); palco.append(figura(i), t); if (i !== 1) palco.append(mapinha(J, n)); palco.append(fio(n)); }
    else if (n === 6) { t.append(el('p', cartaz.ensina, 'olho'), el('h1', J.licao || preencher('O {povo} continua em quem conta.', J), 'licao-a')); palco.append(t, mapinha(J, 6)); }
    else { const d = el('div', null, 'qr-a'); try { d.append(desenharCodigo(link)); } catch (e) { console.error(e); } t.append(el('h1', Q.fim), el('p', Q.codigo, 'sub-a'), el('p', J.povo, 'olho')); palco.append(d, t); }
    caber();
  }
  const ir = k => { const a = Math.max(0, Math.min(FIM, n + k)); if (a === n) return; n = a; som.toque(); if (n === 1 && desde === null && soma === 0) { desde = performance.now(); marcar(); } mostrar(); };
  antes.onclick = () => ir(-1); depois.onclick = () => ir(1); palco.onclick = e => ir(e.clientX < innerWidth * .28 ? -1 : 1); const tecla = e => { if (/^(ArrowRight|ArrowDown|PageDown|Space|Enter)$/.test(e.code)) { if (e.target.tagName === 'BUTTON' && /^(Space|Enter)$/.test(e.code)) return; e.preventDefault(); e.stopPropagation(); ir(1); } else if (/^(ArrowLeft|ArrowUp|PageUp)$/.test(e.code)) { e.preventDefault(); e.stopPropagation(); ir(-1); } else if (e.code === 'Escape') { e.stopPropagation(); acabar(); } };
  addEventListener('resize', caber); function acabar() { clearInterval(tique); removeEventListener('resize', caber); removeEventListener('keydown', tecla, true); T.remove(); som.toque(); fim(seg()); } sair.onclick = acabar; addEventListener('keydown', tecla, true); barra.append(antes, r, conta, sair, depois); T.append(palco, barra); document.body.append(T); mostrar(); marcar(); T.focus({ preventScroll: true });
  imagens8(J).then(l => { im = l; if (T.isConnected && n > 0 && n < 6) mostrar(); });
});
