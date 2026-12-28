// Os números e a moeda do povo: a dupla desenha dez sinais, de 0 a 9, escreve com eles, cria o próprio dinheiro e paga com ele
import { som } from './som.js';
import { ui } from './interface.js';
import { numeros5, moeda5 } from './conteudo5.js';
import { lerSave } from './qual.js';
import { COLS, LINS, N, FEITAS, FORMAS, bonsNumeros, boaMoeda, podeNaFace, carimbo, formaDe as forma } from './sinais.js';
export { FEITAS, FORMAS, bonsNumeros, boaMoeda };
const { el } = ui, status = e => { e.setAttribute('role', 'status'); return e; };

// ---------- cada sinal é uma grade de 5 por 7 pontos; os pontos vizinhos se ligam e formam o traço
// os riscos que ligam os pontos pintados de uma grade; um ponto sozinho vira uma bolinha
function riscos(cheio, cols, lins) {
  const l = []; for (let y = 0; y < lins; y++) for (let x = 0; x < cols; x++) {
    if (!cheio(x, y)) continue; const d = cheio(x + 1, y), b = cheio(x, y + 1), e = cheio(x - 1, y); l.push([x, y, x + .01, y]); if (d) l.push([x, y, x + 1, y]); if (b) l.push([x, y, x, y + 1]);
    if (cheio(x + 1, y + 1) && d === b) l.push([x, y, x + 1, y + 1]); if (cheio(x - 1, y + 1) && !e && !b) l.push([x, y, x - 1, y + 1]);
  } return l;
}
export const doSinal = s => riscos((x, y) => x >= 0 && y >= 0 && x < COLS && y < LINS && s[y * COLS + x] === '1', COLS, LINS), daFace = f => riscos((x, y) => f[y]?.[x] === '1', N, N);
// desenha riscos em um canvas; (x, y) é o centro do primeiro ponto, e q, a distância entre os pontos
export function riscar(g, l, x, y, q, cor, grosso = .74) { g.save(); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = cor; g.lineWidth = q * grosso; g.beginPath(); for (const [a, b, c, d] of l) { g.moveTo(x + a * q, y + b * q); g.lineTo(x + c * q, y + d * q); } g.stroke(); g.restore(); }
// a primeira e a última coluna usadas por um sinal: em um número, eles ficam lado a lado sem buracos
export const larguraDe = s => { const x = [...s].flatMap((c, i) => c === '1' ? [i % COLS] : []); return [Math.min(...x), Math.max(...x)]; };
export const sinalSvg = (s, justo = false, [a0, a1] = justo ? larguraDe(s) : [0, COLS - 1]) => `<svg viewBox="${a0 - .7} -.7 ${a1 - a0 + 1.4} 7.400" class="sinal" aria-hidden="true"><path d="${doSinal(s).map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join('')}" fill="none" stroke="currentColor" stroke-width=".78" stroke-linecap="round"/></svg>`;
// um número escrito com os sinais do povo, para usar no meio de um texto; quem usa leitor de tela ouve o número
export function numero(J, n, classe = '') { const s = el('span', null, ('numero ' + classe).trim()); s.setAttribute('role', 'img'); s.setAttribute('aria-label', n); s.innerHTML = bonsNumeros(J.numeros) ? [...String(n)].map(d => sinalSvg(J.numeros[d], true)).join('') : `<b aria-hidden="true">${n}</b>`; return s; }
// o mesmo número em um canvas, com altura h e centro em (x, y); devolve a largura
export function escreverNumero(g, J, n, x, y, h, cor) {
  const t = [...String(n)]; if (!bonsNumeros(J.numeros)) { g.save(); g.font = `800 ${Math.round(h * 1.25)}px Titulo,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = cor; g.fillText(t.join(''), x, y + h * .05); const w = g.measureText(t.join('')).width; g.restore(); return w; }
  const q = h / 6.8, L = t.map(d => larguraDe(J.numeros[d])), VAO = 1.9, w = q * (L.reduce((k, [a, b]) => k + b - a, 0) + VAO * (t.length - 1)); let X = x - w / 2; t.forEach((d, i) => { const [a, b] = L[i]; riscar(g, doSinal(J.numeros[d]), X - a * q, y - q * 3, q, cor); X += (b - a + VAO) * q; }); return w + q * .8;
}

// ---------- a moeda: três materiais, três formas, a marca da dupla na frente e o valor no verso
const TOM = { barro: ['#d58c5a', '#a85f38', '#6d3419', '#f2b98c'], concha: ['#fbf1e0', '#dcc3a6', '#8a6448', '#ffffff'], cobre: ['#e59a5e', '#a9552a', '#5b2410', '#ffd0a0'] };
function contorno(g, forma, c, r) { g.beginPath(); if (forma === 'quadrada') g.roundRect(c - r * .92, c - r * .92, r * 1.84, r * 1.84, r * .22); else g.arc(c, c, r, 0, 7); if (forma === 'furada') { const f = r * .17; g.moveTo(c - f, c - f); g.lineTo(c - f, c + f); g.lineTo(c + f, c + f); g.lineTo(c + f, c - f); g.closePath(); } }
export function cunho(g, M, tam, { verso = 0, J = {}, x = 0, y = 0, grade = false } = {}) {
  const c = tam / 2, r = tam * .47, [claro, medio, escuro, luz] = TOM[M.feita] || TOM.barro; g.save(); g.translate(x, y); const d = g.createRadialGradient(c * .7, c * .6, r * .1, c, c, r * 1.15); d.addColorStop(0, claro); d.addColorStop(1, medio);
  contorno(g, M.forma, c, r); g.fillStyle = d; g.fill('evenodd'); g.save(); g.clip('evenodd'); let s = 7; const a = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) { g.globalAlpha = .1; g.strokeStyle = i % 2 ? escuro : luz; g.lineWidth = tam * (.004 + a() * .01); g.beginPath(); if (M.feita === 'concha') { g.arc(c + r * .9, c + r * 1.1, r * (.3 + i * .09), 0, 7); g.stroke(); } else { g.ellipse(a() * tam, a() * tam, tam * (.01 + a() * .05), tam * (.006 + a() * .02), a() * 3, 0, 7); g.stroke(); } } g.restore(); g.globalAlpha = 1;
  g.lineWidth = tam * .022; g.strokeStyle = escuro; contorno(g, M.forma, c, r); g.stroke(); g.globalAlpha = .55; g.lineWidth = tam * .012; g.strokeStyle = escuro; g.beginPath(); M.forma === 'quadrada' ? g.roundRect(c - r * .8, c - r * .8, r * 1.6, r * 1.6, r * .14) : g.arc(c, c, r * .88, 0, 7); g.stroke(); g.globalAlpha = 1;
  if (verso) { const h = tam * (M.forma === 'furada' ? .22 : .42), Y = M.forma === 'furada' ? c - r * .5 : c; for (const [k, cor] of [[1, luz], [-1, 'rgba(40,14,6,.55)'], [0, escuro]]) { escreverNumero(g, J, verso, c + k * tam * .006, Y + k * tam * .006, h, cor); if (M.forma === 'furada') escreverNumero(g, J, verso, c + k * tam * .006, 2 * c - Y + k * tam * .006, h, cor); } }
  else { const q = area(M.forma, tam), p = c - q * 5.5, l = daFace(M.face || []); if (grade) { g.fillStyle = escuro; g.globalAlpha = .28; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (podeNaFace(M.forma, i, j)) { g.beginPath(); g.arc(p + i * q, p + j * q, q * .1, 0, 7); g.fill(); } g.globalAlpha = 1; } riscar(g, l, p + tam * .006, p + tam * .006, q, luz); riscar(g, l, p - tam * .005, p - tam * .005, q, 'rgba(40,14,6,.5)'); riscar(g, l, p, p, q, escuro); }
  g.restore();
}
const area = (forma, tam) => tam * (forma === 'quadrada' ? .0615 : .0555);
export function moedaEm(M, tam, o = {}) { const c = document.createElement('canvas'), k = 2; c.width = c.height = tam * k; c.style.width = c.style.height = tam + 'px'; c.className = 'moeda'; cunho(c.getContext('2d'), M, tam * k, o); return c; }
export const nomeDaMoeda = M => M?.nome || moeda5.semNome;

// ---------- desenhar ligando pontos: arrastar risca; tocar em um ponto já marcado apaga
function quadro(cv, { onde, ler, por, antes, soltar }) {
  let ativo = null; const linha = (a, b) => { const d = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); for (let i = 1; i <= d; i++) por(Math.round(a[0] + (b[0] - a[0]) * i / d), Math.round(a[1] + (b[1] - a[1]) * i / d), ativo.v); };
  cv.onpointerdown = e => { const p = onde(e); if (!p) return; try { cv.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); antes(); ativo = { u: p, v: 1, tinha: ler(...p), andou: false }; if (!ativo.tinha) por(...p, 1); };
  cv.onpointermove = e => { if (!ativo) return; const p = onde(e, true); if (!p || p[0] === ativo.u[0] && p[1] === ativo.u[1]) return; ativo.andou = true; linha(ativo.u, p); ativo.u = p; };
  cv.onpointerup = () => { if (ativo && ativo.tinha && !ativo.andou) por(...ativo.u, 0); ativo = null; soltar?.(); }; cv.onpointercancel = () => { ativo = null; };
}
const SETAS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

// o quadro em que a dupla cria os sinais, um por vez: serve para os dez números e para as letras do alfabeto (letras.js).
// "nomes" diz o que cada sinal representa; "primeiros", quais aparecem no começo; "completar", quando existe, cria os que faltam a partir dos já desenhados.
// "guardar" é chamada a cada sinal pronto, para nada se perder. Devolve a lista completa de sinais
export function quadroDeSinais(raiz, comeco, guardar, { T, nomes, modelo, classe = '', primeiros = nomes.map((_, k) => k), minimo = nomes.length, completar = null }) {
  return new Promise(fim => {
    const $ = s => raiz.querySelector(s), cv = $('canvas'), dica = $('.dica'), lado = $('.lado-p'), g = cv.getContext('2d'), K = 60, X0 = 5.05 * K, Y0 = .8 * K, S = nomes.map((_, i) => /^[01]{35}$/.test(comeco?.[i] || '') ? comeco[i] : ''), volta = [], tem = s => s.includes('1'); let vis = S.every(tem) ? nomes.map((_, k) => k) : primeiros, i = vis.find(k => !tem(S[k])) ?? vis[0], M = [], foco = [2, 3], teclado = false, aviso = '', bom = false;
    raiz.hidden = false; raiz.classList.add('sinais'); if (classe) raiz.classList.add(classe); cv.width = 9.9 * K; cv.height = 7.6 * K; cv.style.aspectRatio = '99/76'; cv.style.width = 'min(100cqw,130.2cqh)'; lado.replaceChildren();
    const casas = el('div', null, 'dez'), fer = el('div', null, 'fer'), limpar = el('button', T.limpar), des = el('button', T.desfazer), mais = el('button', T.completar || '', 'vazio'), ok = el('button', T.proximo, 'cheio'), txt = () => M.map(l => l.join('')).join(''), igual = () => { const f = forma(txt()); return S.findIndex((s, k) => k !== i && tem(s) && forma(s) === f); };
    const B = S.map((_, k) => { const b = el('button'); b.onclick = () => { som.toque(); largar(); ir(k); }; return b; }); limpar.onclick = () => { guardarVolta(); som.toque(); M = M.map(l => l.map(() => 0)); mudou(); }; des.onclick = () => { if (volta.length) { som.toque(); M = volta.pop(); mudou(); } }; fer.append(limpar, des); const tit = el('h2', T.titulo); lado.append(tit, casas, fer, mais, ok);
    const guardarVolta = () => { volta.push(M.map(l => [...l])); if (volta.length > 30) volta.shift(); }, largar = () => { if (tem(txt()) && igual() < 0) { S[i] = txt(); guardar([...S]); } };
    const casa = k => { const s = k === i ? txt() : S[k]; B[k].innerHTML = `<small>${nomes[k]}</small>${tem(s) ? sinalSvg(s) : ''}`; B[k].setAttribute('aria-pressed', k === i); B[k].setAttribute('aria-label', `${T.sinal} ${nomes[k]}: ${tem(s) ? T.feito : T.falta}`); };
    const mostrar = l => { vis = l; if (completar && l.length === S.length) tit.textContent = T.tituloCheio; casas.replaceChildren(...vis.map(k => B[k])); vis.forEach(casa); };
    const ir = k => { i = k; volta.length = 0; const s = S[k] || '0'.repeat(35); M = Array.from({ length: LINS }, (_, y) => [...s.slice(y * COLS, y * COLS + COLS)].map(Number)); foco = [2, 3]; aviso = ''; cv.setAttribute('aria-label', `${T.quadro} ${nomes[k]}. ${T.teclas}`); vis.forEach(casa); mudou(); };
    // já dá para completar? Só depois que a dupla criou alguns sinais com as próprias mãos
    const falta = () => S.some((s, k) => k !== i && !tem(s)), ultimo = () => vis.every(k => k === i || tem(S[k])), feitos = () => S.filter((s, k) => k === i ? tem(txt()) : tem(s)).length;
    const mudou = () => { const t = tem(txt()), u = ultimo(); casa(i); ok.disabled = !t && !(u && completar && falta() && feitos() >= minimo); ok.textContent = u ? completar && falta() ? T.completar : T.pronto : T.proximo; mais.hidden = !completar || u || !(falta() || !t) || feitos() < minimo; dica.textContent = aviso || T.ideias[i]; dica.classList.toggle('tente', !!aviso && !bom); limpar.disabled = !t; des.disabled = !volta.length; pintar(); };
    const pintar = () => {
      g.fillStyle = '#170a0c'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = '#4a1a20'; g.beginPath(); g.roundRect(6, 6, 3.9 * K, cv.height - 12, 22); g.fill(); g.save(); modelo(g, K, i); g.restore();
      const d = g.createLinearGradient(0, 0, 0, cv.height); d.addColorStop(0, '#cf8a5b'); d.addColorStop(1, '#b06d42'); g.fillStyle = d; g.beginPath(); g.roundRect(4.15 * K, 6, 5.7 * K, cv.height - 12, 30); g.fill(); g.fillStyle = 'rgba(70,28,12,.42)'; for (let y = 0; y < LINS; y++) for (let x = 0; x < COLS; x++) { g.beginPath(); g.arc(X0 + x * K, Y0 + y * K, 8, 0, 7); g.fill(); }
      const l = doSinal(txt()); riscar(g, l, X0 + 3, Y0 + 4, K, '#f0b98d', .7); riscar(g, l, X0, Y0, K, '#43170d', .68); if (teclado) { g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(X0 + foco[0] * K, Y0 + foco[1] * K, 25, 0, 7); g.stroke(); }
    };
    const por = (x, y, v) => { if (x < 0 || y < 0 || x >= COLS || y >= LINS) return; foco = [x, y]; if (M[y][x] === v) return; M[y][x] = v; aviso = ''; som.pincel(); mudou(); };
    const onde = (e, solto) => { teclado = false; const b = cv.getBoundingClientRect(), x = Math.round(((e.clientX - b.left) / b.width * cv.width - X0) / K), y = Math.round(((e.clientY - b.top) / b.height * cv.height - Y0) / K); return x < 0 || y < 0 || x >= COLS || y >= LINS ? solto || x < -1 || x > COLS || y < -1 || y > LINS ? null : [Math.max(0, Math.min(COLS - 1, x)), Math.max(0, Math.min(LINS - 1, y))] : [x, y]; };
    quadro(cv, { onde, ler: (x, y) => M[y][x], por, antes: guardarVolta }); cv.onkeydown = e => { const d = SETAS[e.code]; if (d) { teclado = true; foco = [Math.max(0, Math.min(COLS - 1, foco[0] + d[0])), Math.max(0, Math.min(LINS - 1, foco[1] + d[1]))]; e.preventDefault(); pintar(); } else if (e.code === 'Space') { teclado = true; e.preventDefault(); guardarVolta(); por(...foco, 1 - M[foco[1]][foco[0]]); } };
    const aceito = () => { const r = igual(); if (r >= 0) { som.erro(); bom = false; aviso = T.igual.replace('{n}', nomes[r]); mudou(); return false; } S[i] = txt(); guardar([...S]); return true; };
    const encher = () => { if (!tem(txt())) S[i] = ''; else if (!aceito()) return; S.splice(0, S.length, ...completar(S)); guardar([...S]); som.acerto(); mostrar(nomes.map((_, k) => k)); ir(i); bom = true; aviso = T.completou; mudou(); ok.focus({ preventScroll: true }); }; mais.onclick = encher;
    ok.onclick = () => { if (ultimo() && completar && falta()) return encher(); if (!aceito()) return; const p = vis.indexOf(i), k = vis.map((_, n) => vis[(p + 1 + n) % vis.length]).find(k => !tem(S[k])); if (k !== undefined) { som.conta(); return ir(k); } som.acerto(); raiz.hidden = true; raiz.classList.remove('sinais'); if (classe) raiz.classList.remove(classe); dica.classList.remove('tente'); fim(S); };
    mostrar(vis); ir(i);
  });
}
// os dez sinais dos números. À esquerda, o número grande e a quantidade em cestos
const modeloDoNumero = (g, K, i) => {
  g.fillStyle = '#f3c67a'; g.font = `800 ${2.7 * K}px Titulo,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i, 2.05 * K, 2 * K);
  if (i) for (let k = 0; k < i; k++) { const f = Math.floor(k / 3), n = Math.min(3, i - f * 3), x = 2.05 * K + (k % 3 - (n - 1) / 2) * K * 1.02, y = 4.45 * K + f * K * .98; g.fillStyle = '#b58d45'; g.beginPath(); g.moveTo(x - 23, y - 8); g.lineTo(x + 23, y - 8); g.lineTo(x + 16, y + 18); g.lineTo(x - 16, y + 18); g.fill(); g.fillStyle = '#e2c163'; g.beginPath(); g.ellipse(x, y - 8, 20, 14, 0, Math.PI, 0); g.fill(); } else { g.strokeStyle = '#d9a86a'; g.lineWidth = 5; g.setLineDash([11, 9]); g.beginPath(); g.moveTo(1.2 * K, 4.9 * K); g.lineTo(2.9 * K, 4.9 * K); g.lineTo(2.6 * K, 6 * K); g.lineTo(1.5 * K, 6 * K); g.closePath(); g.stroke(); g.setLineDash([]); }
};
export const desenharSinais = (raiz, comeco, guardar = () => {}) => quadroDeSinais(raiz, comeco, guardar, { T: numeros5, nomes: [...'0123456789'], modelo: modeloDoNumero });

// ---------- escrever um número com os sinais novos: cada casa vale dez vezes a do lado
const CESTO = '<svg viewBox="0 0 24 20" aria-hidden="true"><path d="M3 8q9-10 18 0z" fill="#e2c163"/><path d="M2 8h20l-3 11H5z" fill="#b58d45"/><path d="M3 11.500h18M4 15h16" stroke="#7a5a26" stroke-width="1.500"/></svg>', GRAO = '<svg viewBox="0 0 12 20" class="grao" aria-hidden="true"><path d="M6 1q7 9 0 18-7-9 0-18z" fill="#e2c163"/><path d="M6 4v12" stroke="#8a6a2e"/></svg>', POTE = '<svg viewBox="0 0 40 40" class="pote-c" aria-hidden="true"><path d="M15 4h10v4q9 6 9 15 0 10-8 13H14q-8-3-8-13 0-9 9-15z" fill="#c9764a"/><path d="M8 19q12 5 24 0" fill="none" stroke="#fdf1da" stroke-width="3"/></svg>';
const teclas = (J, tocar) => { const g = el('div', null, 'teclas-n'); J.numeros.forEach((s, d) => { const b = el('button'); b.innerHTML = `${sinalSvg(s)}<small>${d}</small>`; b.dataset.d = d; b.setAttribute('aria-label', `${numeros5.sinal} ${d}`); b.onclick = () => tocar(d); g.append(b); }); return g; };
export const escreverContagem = (J, k) => new Promise(fim => ui.livre(c => {
  const T = numeros5, R = T.rodadas[k], V = R.casas.map(() => null), g = el('div', null, 'casas-n'), av = status(el('p', R.texto, 'guia')), b = el('button', T.conferir, 'cheio'); let sel = 0, erros = 0; c.classList.add('com-numeros');
  const partes = [...String(R.n).padStart(V.length, '0')].map(Number), D = R.casas.map((nome, i) => { const x = el('div', null, 'casa-n'), f = el('div', null, 'junta'), s = el('button'), n = partes[i], de = V.length - 1 - i; f.innerHTML = R.tipo === 'cestos' ? de ? `<span class="dezena">${CESTO.repeat(10)}</span>`.repeat(n) : CESTO.repeat(n) : de === 2 ? POTE.repeat(n) : de ? n ? `<span class="punhado">${GRAO.repeat(10)}</span>`.repeat(n) : `<i>${T.nada}</i>` : GRAO.repeat(n); s.onclick = () => { som.toque(); sel = i; ver(); }; x.append(f, el('b', nome), s); g.append(x); return s; });
  const ver = () => { D.forEach((s, i) => { s.innerHTML = V[i] === null ? '' : sinalSvg(J.numeros[V[i]]); s.setAttribute('aria-pressed', i === sel); s.setAttribute('aria-label', `${T.casa} ${R.casas[i]}: ${V[i] ?? T.vazia}`); }); b.disabled = V.every(v => v === null); };
  const T1 = teclas(J, d => { som.colher(); V[sel] = d; sel = Math.min(V.length - 1, sel + 1); av.className = 'guia'; av.textContent = R.texto; ver(); });
  b.onclick = () => { const n = Number(V.map(v => v ?? '').join('')), vazia = V.some((v, i) => v === null && partes[i] === 0); if (V.every(v => v !== null) && n === R.n) { som.acerto(); av.className = 'guia certo'; av.textContent = R.certo; g.classList.add('feita'); D.forEach(s => { s.disabled = true; s.setAttribute('aria-pressed', false); }); T1.remove(); const s = el('button', T.continuar, 'cheio'); s.onclick = () => { som.toque(); ui.fecharPainel(); fim(erros); }; b.replaceWith(s); return s.focus({ preventScroll: true }); } som.erro(); erros++; av.className = 'guia tente'; av.textContent = vazia ? T.semZero.replace('{n}', n) : V.some(v => v === null) ? T.falta1 : (n === Number([...String(R.n)].reverse().join('')) ? T.trocado : T.errado).replace('{n}', n); sel = Math.max(0, V.findIndex((v, i) => v !== partes[i])); ver(); };
  ver(); c.append(el('h2', R.titulo), av, g, T1, b);
}));

// ---------- criar a moeda: primeiro o material, com um lado bom e um problema
export const escolherFeita = J => new Promise(fim => ui.livre(c => {
  const T = moeda5, g = el('div', null, 'opcoes tres'), q = el('div', null, 'com-moeda'), p = el('div', null, 'pros'), b = el('button', `0 de ${FEITAS.length}`, 'cheio'), vistas = new Set(), M = { forma: 'redonda', face: [] }; let sel = null; b.disabled = true; status(p).append(el('p', T.pedirFeita)); const mostra = el('div', null, 'mostra'); q.append(mostra, p);
  FEITAS.forEach((id, i) => { const o = T.feitas[id], x = el('button', o.nome); x.setAttribute('aria-pressed', false); x.dataset.f = id; x.onclick = () => { som.toque(); sel = id; vistas.add(id); [...g.children].forEach(y => y.setAttribute('aria-pressed', y === x)); mostra.replaceChildren(moedaEm({ ...M, feita: id }, 92, { verso: 1, J })); const l = (r, t, k) => { const e = el('p', null, k); e.append(el('b', r + ' '), t); return e; }; p.replaceChildren(l(T.bom, o.ganho, 'bom'), l(T.problema, o.custo, 'risco')); const f = vistas.size < FEITAS.length; b.disabled = f; b.textContent = f ? `${vistas.size} de ${FEITAS.length}` : T.usar; }; g.append(x); });
  mostra.append(moedaEm({ ...M, feita: 'barro' }, 92, { verso: 1, J })); mostra.firstChild.style.opacity = .35; b.onclick = () => { som.acerto(); ui.fecharPainel(); fim(sel); }; c.classList.add('com-feita'); c.append(el('p', T.sobreFeita, 'nota'), el('h2', T.perguntaFeita), g, q, b);
}));
// depois a forma, o desenho da frente e o nome
export function cunhar(raiz, J, feita, simbolo) {
  return new Promise(fim => {
    const T = moeda5, $ = s => raiz.querySelector(s), cv = $('canvas'), dica = $('.dica'), lado = $('.lado-p'), g = cv.getContext('2d'), TAM = 900, volta = []; let F = J.moeda?.forma || 'redonda', M = Array.from({ length: N }, (_, y) => [...(J.moeda?.face?.[y] || '0'.repeat(N))].map(Number)), espelho = true, foco = [5, 5], teclado = false;
    raiz.hidden = false; raiz.classList.add('cunhar'); cv.width = cv.height = TAM; cv.style.aspectRatio = '1'; cv.style.width = 'min(100cqw,100cqh)'; cv.setAttribute('aria-label', T.quadro); lado.replaceChildren();
    const botoes = (l, cl) => { const d = el('div', null, cl); d.append(...l); return d; }, formas = FORMAS.map(f => { const b = el('button', T.formas[f]); b.dataset.f = f; b.onclick = () => { som.toque(); F = f; M = M.map((l, y) => l.map((v, x) => podeNaFace(F, x, y) ? v : 0)); mudou(); }; return b; }), es = el('button', T.espelho), de = el('button', T.desfazer), sy = el('button', T.simbolo), li = el('button', T.limpar), ok = el('button', T.pronta, 'cheio'), usados = () => M.flat().filter(Boolean).length, face = () => M.map(l => l.join(''));
    const guardarVolta = () => { volta.push(M.map(l => [...l])); if (volta.length > 30) volta.shift(); }; es.onclick = () => { som.toque(); espelho = !espelho; mudou(); }; de.onclick = () => { if (volta.length) { som.toque(); M = volta.pop(); mudou(); } }; li.onclick = () => { som.toque(); guardarVolta(); M = M.map(l => l.map(() => 0)); mudou(); };
    sy.onclick = () => { som.colher(); guardarVolta(); M = carimbo(simbolo, F).map(l => [...l].map(Number)); mudou(); }; sy.hidden = !simbolo; lado.append(el('h2', T.titulo), botoes(formas, 'fer formas-m'), botoes([es, de], 'fer'), botoes([sy, li], 'fer'), ok);
    const mudou = () => { const u = usados(); formas.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === F)); es.setAttribute('aria-pressed', espelho); de.disabled = !volta.length; li.disabled = !u; ok.disabled = u < 8; dica.textContent = u < 8 ? T.pedir : T.notas[F]; pintar(); };
    const pintar = () => { g.fillStyle = '#170a0c'; g.fillRect(0, 0, TAM, TAM); cunho(g, { feita, forma: F, face: face() }, TAM, { grade: true }); const q = area(F, TAM), p = TAM / 2 - q * 5.5; if (espelho) { g.strokeStyle = 'rgba(31,111,99,.8)'; g.lineWidth = 6; g.setLineDash([18, 16]); g.beginPath(); g.moveTo(TAM / 2, TAM * .05); g.lineTo(TAM / 2, TAM * .95); g.stroke(); g.setLineDash([]); } if (teclado) { g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(p + foco[0] * q, p + foco[1] * q, q * .55, 0, 7); g.stroke(); } };
    const por = (x, y, v) => { if (!podeNaFace(F, x, y)) return; foco = [x, y]; const l = espelho ? [x, N - 1 - x] : [x]; if (l.every(i => M[y][i] === v)) return; l.forEach(i => { M[y][i] = v; }); som.pincel(); mudou(); };
    const onde = e => { teclado = false; const b = cv.getBoundingClientRect(), q = area(F, TAM), p = TAM / 2 - q * 5.5, x = Math.round(((e.clientX - b.left) / b.width * TAM - p) / q), y = Math.round(((e.clientY - b.top) / b.height * TAM - p) / q); return podeNaFace(F, x, y) ? [x, y] : null; };
    quadro(cv, { onde, ler: (x, y) => M[y][x], por, antes: guardarVolta }); cv.onkeydown = e => { const d = SETAS[e.code]; if (d) { teclado = true; foco = foco.map((v, k) => Math.max(0, Math.min(N - 1, v + d[k]))); e.preventDefault(); pintar(); } else if (e.code === 'Space') { teclado = true; e.preventDefault(); guardarVolta(); por(...foco, 1 - M[foco[1]][foco[0]]); } };
    ok.onclick = () => { som.colher(); raiz.hidden = true; raiz.classList.remove('cunhar'); fim({ feita, forma: F, face: face(), nome: J.moeda?.nome || '' }); }; mudou();
  });
}
export const batizar = (J, M) => new Promise(fim => ui.livre(c => {
  const T = moeda5, d = el('div', null, 'par-m'), lb = el('label', T.perguntaNome), t = el('input'), b = el('button', T.combinado, 'cheio'); t.id = lb.htmlFor = 'nome-moeda'; t.maxLength = 14; t.autocomplete = 'off'; t.placeholder = T.modeloNome; t.value = M.nome || '';
  [[0, 84, T.frente], [1, 84, T.valor1], [10, 112, T.valor10]].forEach(([v, tam, nome]) => { const f = el('figure'); f.append(moedaEm(M, tam, { verso: v, J }), el('figcaption', nome)); d.append(f); }); const ver = () => { b.disabled = t.value.trim().length < 2; }; t.oninput = ver; ver(); t.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' && !b.disabled) b.click(); };
  b.onclick = () => { t.blur(); som.acerto(); ui.fecharPainel(); fim({ ...M, nome: t.value.trim().replace(/\s+/g, ' ') }); }; c.classList.add('com-nome-m'); c.append(el('h2', T.duas), d, el('p', T.verso, 'nota'), lb, t, b);
}));

// ---------- pagar: ler o preço nos sinais do povo e juntar as moedas certas
export const pagar = (J, preco, bolsa) => new Promise(fim => ui.livre(c => {
  const T = moeda5, M = J.moeda, L = [...Array(bolsa[0]).fill(10), ...Array(bolsa[1]).fill(1)].map(v => ({ v, foi: false })), topo = el('div', null, 'preco-m'), mesa = el('div', null, 'mesa-m'), bolso = el('div', null, 'bolso-m'), av = status(el('p', T.pagarPedir, 'guia')), b = el('button', T.pagar, 'cheio'); let erros = 0; topo.append(el('b', T.preco), numero(J, preco, 'grande')); c.classList.add('com-pagar');
  L.forEach((m, i) => { m.b = el('button'); m.b.append(moedaEm(M, m.v === 10 ? 62 : 46, { verso: m.v, J })); m.b.dataset.v = m.v; m.b.onclick = () => { m.foi = !m.foi; som.conta(); av.className = 'guia'; av.textContent = T.pagarPedir; ver(); m.b.focus({ preventScroll: true }); }; m.i = i; });
  const soma = () => L.reduce((s, m) => s + (m.foi ? m.v : 0), 0), ver = () => { mesa.replaceChildren(el('span', T.mesa), ...L.filter(m => m.foi).map(m => m.b)); bolso.replaceChildren(el('span', T.bolso), ...L.filter(m => !m.foi).map(m => m.b)); L.forEach(m => m.b.setAttribute('aria-label', `${T.moedaDe} ${m.v}. ${m.foi ? T.tirar : T.por}`)); b.disabled = !soma(); };
  b.onclick = () => { const s = soma(); if (s === preco) { som.acerto(); ui.fecharPainel(); return fim(erros); } som.erro(); if (!erros++) av.after(mostrarNumeros(J)); av.className = 'guia tente'; av.textContent = (s < preco ? T.pouco : T.muito).replace('{n}', s); }; ver(); c.append(topo, av, mesa, bolso, b);
}));

// ---------- para o diário, o dossiê, a Mostra e a visita
export function mostrarNumeros(J) { const d = el('div', null, 'dez vistos-n'); J.numeros.forEach((s, k) => { const x = el('span'); x.innerHTML = `<small>${k}</small>${sinalSvg(s)}`; d.append(x); }); d.setAttribute('role', 'img'); d.setAttribute('aria-label', numeros5.lista); return d; }
export function mostrarMoeda(J, tam = 84) { const d = el('div', null, 'nossa-m'), t = el('div'); d.append(moedaEm(J.moeda, tam), moedaEm(J.moeda, tam, { verso: 10, J })); t.append(el('b', nomeDaMoeda(J.moeda)), el('p', moeda5.feitas[J.moeda.feita].frase)); d.append(t); return d; }
// o couro com os preços, pendurado no lugar das trocas: desenhos e números, sem palavras
const ICONES = {
  pote: g => { g.fillStyle = '#7e3318'; g.beginPath(); g.moveTo(-14, -44); g.lineTo(14, -44); g.lineTo(14, -30); g.quadraticCurveTo(44, -12, 42, 12); g.quadraticCurveTo(40, 38, 20, 44); g.lineTo(-20, 44); g.quadraticCurveTo(-40, 38, -42, 12); g.quadraticCurveTo(-44, -12, -14, -30); g.fill(); g.strokeStyle = '#f3e2c4'; g.lineWidth = 7; g.beginPath(); g.moveTo(-38, 2); g.quadraticCurveTo(0, 18, 38, 2); g.stroke(); },
  tecido: g => { g.fillStyle = '#f3e2c4'; g.fillRect(-42, -40, 84, 80); ['#7e2712', '#d08a22', '#33211c', '#a5341a'].forEach((c, i) => { g.fillStyle = c; g.fillRect(-42, -36 + i * 20, 84, 10); }); },
  sal: g => { g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(-46, 40); g.quadraticCurveTo(-14, -48, 0, -48); g.quadraticCurveTo(14, -48, 46, 40); g.fill(); g.fillStyle = '#d9c9b4'; for (const [x, y] of [[-14, 10], [6, -12], [20, 22], [-28, 30], [2, 30]]) g.fillRect(x, y, 6, 6); },
  obsidiana: g => { g.fillStyle = '#17131f'; g.beginPath(); g.moveTo(-34, 40); g.lineTo(-26, -20); g.lineTo(4, -48); g.lineTo(36, -8); g.lineTo(22, 42); g.fill(); g.fillStyle = '#5a5270'; g.beginPath(); g.moveTo(-18, 26); g.lineTo(-14, -14); g.lineTo(4, -34); g.lineTo(2, 20); g.fill(); }
}, PRECOS = [['sal', 9], ['pote', 25], ['tecido', 30], ['obsidiana', 23]];
export function quadroDePrecos(J) {
  const c = document.createElement('canvas'), W = c.width = 960, H = c.height = 588, g = c.getContext('2d'), b = []; for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, k = 1 - .018 * (i * 7 % 5) / 4, X = Math.cos(a), Y = Math.sin(a), e = .22; b.push([W / 2 + Math.sign(X) * Math.abs(X) ** e * W * .492 * k, H / 2 + Math.sign(Y) * Math.abs(Y) ** e * H * .488 * k]); }
  g.beginPath(); b.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); const d = g.createLinearGradient(0, 0, W, H); d.addColorStop(0, '#d9b083'); d.addColorStop(1, '#c1905f'); g.fillStyle = d; g.fill(); g.save(); g.clip(); for (let i = 0; i < 90; i++) { g.globalAlpha = .07; g.fillStyle = i % 2 ? '#5a2f16' : '#fff0d8'; g.beginPath(); g.ellipse(i * 173 % W, i * 97 % H, 20 + i % 7 * 9, 8 + i % 5 * 4, i, 0, 7); g.fill(); } g.restore(); g.globalAlpha = 1;
  cunho(g, J.moeda, 230, { x: 130, y: 30 }); cunho(g, J.moeda, 180, { x: 420, y: 55, verso: 1, J }); cunho(g, J.moeda, 230, { x: 620, y: 30, verso: 10, J }); g.strokeStyle = '#7e2712'; g.lineWidth = 7; g.setLineDash([26, 14]); g.beginPath(); g.moveTo(70, 292); g.lineTo(W - 70, 292); g.stroke(); g.setLineDash([]);
  PRECOS.forEach(([k, n], i) => { const x = 60 + (W - 120) * (i + .5) / 4; g.save(); g.translate(x, 366); ICONES[k](g); g.restore(); escreverNumero(g, J, n, x, 488, 96, '#3a120a'); }); return c;
}
export const temMoeda = J => bonsNumeros(J.numeros) && boaMoeda(J.moeda);
// quem criou a moeda depois, voltando à Jornada 5, também a encontra nas jornadas seguintes
export function completarMoeda(J) { const s = lerSave(5); J.numeros = [J.numeros, s?.numeros].find(bonsNumeros) || null; J.moeda = [J.moeda, s?.moeda].find(boaMoeda) || null; return J; }
export const nossaMoeda = J => temMoeda(J) ? [el('h3', moeda5.feito), mostrarMoeda(J), mostrarNumeros(J)] : [];
// na visita: o couro dos preços de perto, com a lista dos sinais para conseguir ler
export const lerPrecos = (J, titulo) => new Promise(fim => ui.livre(c => { const d = el('div', null, 'foto'), t = el('div', null, 'mapa-t'), q = quadroDePrecos(J), b = el('button', moeda5.voltar, 'cheio'); q.setAttribute('role', 'img'); q.setAttribute('aria-label', `${titulo}: ${PRECOS.map(([k, n]) => `${moeda5.coisas[k]}, ${n}`).join('; ')}`); d.append(q); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; t.append(el('h2', titulo), el('p', moeda5.ler), mostrarNumeros(J), mostrarMoeda(J, 64), b); c.classList.add('com-parada', 'com-precos'); c.append(d, t); }, true));
