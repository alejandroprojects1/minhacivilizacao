// O alfabeto do povo: a dupla desenha as letras do próprio nome, o jogo ajuda a completar as outras, e o povo passa a escrever.
// No portal fica o nome; no computador, uma palavra, para descobrir que cada letra é um número e que a fonte é só o desenho dela
import { som } from './som.js';
import { ui } from './interface.js';
import { letras6 } from './conteudo6.js';
import { lerSave } from './qual.js';
import { quadroDeSinais, riscar, doSinal, larguraDe, sinalSvg, cunho, temMoeda } from './moeda.js';
import { LETRAS, PALAVRA, semAcento, letrasDe, letra, boasLetras, alfabetoInteiro, boaPalavra, escreve, completarLetras, bonsNumeros } from './sinais.js';
export { alfabetoInteiro, letrasDe };
const { el } = ui, status = e => { e.setAttribute('role', 'status'); return e; }, foco = b => b.focus({ preventScroll: true });
const nomeDo = J => /^povo\b/i.test(J.povo) ? J.povo : 'povo ' + J.povo;

// ---------- um desenho simples para cada letra, em um quadro de 100 por 100: [traçado, cor] pinta e [traçado, cor, grossura] risca
const bolas = (l, r) => l.map(([x, y]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join('');
const FIGURAS = {
  A: [['M50 6C70 36 82 50 82 64A32 32 0 1 1 18 64C18 50 30 36 50 6Z', '#6fb7c9'], ['M34 66a18 18 0 0 0 14 16', '#d8f0f2', 6]],
  B: [['M36 12h28v12q26 14 24 38-3 24-24 30H36q-21-6-24-30-2-24 24-38z', '#c9764a'], ['M14 56q36 16 72 0', '#fdf1da', 7]],
  C: [['M20 48h60v42H20z', '#a5643c'], ['M42 60h16v30H42z', '#2a0e10'], ['M4 52 50 8l46 44z', '#d9b468']],
  D: [['M36 94V28a14 14 0 0 1 28 0v66z', '#c98457'], ['M42 30a8 8 0 0 1 16 0v10H42z', '#f3d3b0'], ['M38 60h24M38 66h24', '#8a4a2c', 3]],
  E: [['M50 6l13 29 32 4-24 21 7 32-28-17-28 17 7-32L5 39l32-4z', '#f3c23c']],
  F: [['M50 4q8 20 24 34 14 16 8 34-8 22-32 22T18 72q-4-14 8-28 6 8 10 8Q34 26 50 4z', '#e2622a'], ['M50 46q16 14 14 28-3 14-14 14t-14-14q-2-12 14-28z', '#f8c84a']],
  G: [['M14 90Q40 60 88 12M46 56 30 30M62 40l26 8', '#a3754a', 7], ['M30 32q-18-8-14-24 18 4 14 24zM86 48q14 12 6 24-16-8-6-24zM86 14q-2-16 10-14 2 12-10 14z', '#7fae4a']],
  H: [['M20 58a30 30 0 0 1 60 0z', '#f3b65c'], ['M4 58h92v32H4z', '#6f8f45'], ['M50 14V4M20 26l-8-8M80 26l8-8', '#f3b65c', 5]],
  I: [['M14 70q36-34 72 0z', '#d9b468'], ['M50 56Q46 36 56 20', '#8a5a34', 6], ['M56 22Q36 8 26 24q18-6 30-2zM56 22Q78 6 88 24q-18-8-32-2zM56 22q14 8 12 26-10-10-12-26z', '#6f9f45'], ['M4 78q12-9 23 0t23 0 23 0 23 0M12 91q10-8 20 0t20 0 20 0', '#6fb7c9', 6]],
  J: [['M44 8v58', '#8a5a34', 6], ['M50 10q34 24 36 54H50z', '#fdf1da'], ['M8 68h84l-9 14H18z', '#b9834f'], ['M4 92q12-8 23 0t23 0 23 0 23 0', '#6fb7c9', 6]],
  K: [['M2 90 32 30q18-10 36 0l30 60z', '#77808c'], ['M32 30q18-10 36 0l10 22-9-6-8 12-10-12-10 12-9-12-10 6z', '#fff']],
  L: [['M62 8a43 43 0 1 0 32 60A36 36 0 0 1 62 8z', '#f6e3a8']],
  M: [['M30 90 64 22l34 68z', '#7a6a5a'], ['M2 90 34 36l32 54z', '#a08a72']],
  N: [['M8 52h84q-4 38-42 38T8 52z', '#a3754a'], ['M10 60q40 16 80 0M16 74q34 14 68 0M26 86l14-30M58 90l12-32', '#6e4a2c', 4], [bolas([[36, 44], [54, 40], [70, 45]], 13), '#f3e6cc']],
  O: [['M2 50q48-56 96 0-48 56-96 0z', '#fdf1da'], [bolas([[50, 50]], 20), '#8a4a2c'], [bolas([[50, 50]], 9), '#1b0c0d']],
  P: [['M6 50q34-44 66 0-32 44-66 0z', '#7fb8b0'], ['M66 50l30-24v48z', '#7fb8b0'], [bolas([[24, 44]], 4), '#1b0c0d'], ['M42 36q10 14 0 28', '#3f7a74', 4]],
  Q: [['M2 14h38v70H2zM74 26h24v58H74z', '#8d8072'], ['M36 14q22-6 40 12v58H40z', '#8fd0de'], ['M46 26v52M56 26v54M66 32v46', '#fff', 4], ['M4 92q12-8 23 0t23 0 23 0 23 0', '#6fb7c9', 7]],
  R: [['M4 6h92v88H4z', '#6f8f45'], ['M64 14Q24 28 50 50t-4 37', '#6fb7c9', 17]],
  S: [[bolas([[50, 50]], 22), '#f3b63c'], ['M50 6v14M50 80v14M6 50h14M80 50h14M19 19l10 10M71 71l10 10M81 19 71 29M29 71 19 81', '#f3b63c', 7]],
  T: [['M16 20h68L64 56l10 36H26l10-36z', '#a5522c'], ['M16 20q34 16 68 0-34-16-68 0z', '#f3e0bd'], ['M22 30 40 54M50 32v22M78 30 60 54', '#f3e0bd', 3]],
  U: [[bolas([[28, 36], [50, 36], [72, 36], [39, 55], [61, 55], [50, 74]], 12), '#8b4a8f'], ['M50 24V8', '#8a5a34', 5], ['M52 14q18-14 32 0-14 12-32 0z', '#7fae4a']],
  V: [['M4 34h56q18-2 16-16-4-12-18-8M4 54h78q16 2 12 18-6 12-20 6M4 74h40q14 2 10 14', '#bfe0e6', 7]],
  W: [['M4 32l23 24 23-24 23 24 23-24M4 62l23 24 23-24 23 24 23-24', '#6fb7c9', 9]],
  X: [['M40 92V20a10 10 0 0 1 20 0v72z', '#5f9a4a'], ['M46 66H26q-8 0-8-8V38M54 56h20q8 0 8-8V28', '#5f9a4a', 13], ['M50 20v70M18 40v14M82 30v14', '#2f6a2a', 3]],
  Y: [['M50 96V52L22 10M50 52 80 10', '#a3754a', 10], ['M22 12q-16 2-18-10 16-4 18 10zM80 12q16 2 18-10-16-4-18 10z', '#7fae4a']],
  Z: [['M30 6h40l8 40-12 46H34L22 46z', '#f6f0e4'], ['M26 26l18 8M74 26l-18 8M24 44l18 6M76 44l-18 6M30 62l14 2M70 62l-14 2', '#1b0c0d', 6], ['M38 78h24v14H38z', '#3a2a28'], ['M30 8 20-2M70 8 80-2', '#f6f0e4', 9]]
};
export function figura(g, c, x, y, t) { g.save(); g.translate(x - t / 2, y - t / 2); g.scale(t / 100, t / 100); g.lineCap = g.lineJoin = 'round'; for (const [d, cor, w] of FIGURAS[c]) { const p = new Path2D(d); if (w) { g.strokeStyle = cor; g.lineWidth = w; g.stroke(p); } else { g.fillStyle = cor; g.fill(p); } } g.restore(); }

// ---------- desenhar: primeiro as letras do nome do povo. Depois de cinco, dá para completar as outras com os mesmos traços
const MINIMO = 5;
export function desenharLetras(raiz, J, guardar) {
  const T = letras6, nome = letrasDe(J.povo), l = [...nome, ...[...'AEIOU'].filter(c => !nome.includes(c)).slice(0, Math.max(0, MINIMO - nome.length))], nomes = [...LETRAS], ideias = nomes.map(c => T.ideias[c]), p = l.map(c => nomes.indexOf(c));
  ideias[p[0]] += ' ' + T.arraste; ideias[p[2]] += ' ' + T.troca;
  return quadroDeSinais(raiz, J.letras, guardar, { T: { ...T, ideias }, nomes, primeiros: p, minimo: MINIMO, classe: 'letras', completar: S => completarLetras(S, J.numeros || []), modelo: (g, K, i) => {
    const c = nomes[i]; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f3c67a'; g.font = `800 ${2.1 * K}px Titulo,sans-serif`; g.fillText(c, 2.05 * K, 1.5 * K); figura(g, c, 2.05 * K, 4.25 * K, 2.7 * K); let f = .56 * K; const t = T.figuras[c]; do { g.font = `700 ${f}px Texto,sans-serif`; f -= 2; } while (g.measureText(t).width > 3.6 * K); g.fillStyle = '#fdf1da'; g.fillText(t, 2.05 * K, 6.55 * K);
  } });
}

// ---------- escrever com as letras do povo. Os números do texto usam os sinais dos números, quando o povo já tem os seus
const sinalDe = (J, c) => c >= 'A' ? letra(J.letras, c) : bonsNumeros(J.numeros) ? J.numeros[+c] : '';
// um texto no meio da página; quem usa leitor de tela ouve o texto comum
export function texto(J, t, classe = '') { const s = el('span', null, ('texto-p ' + classe).trim()); s.setAttribute('role', 'img'); s.setAttribute('aria-label', t); s.innerHTML = semAcento(t).split(' ').map(p => `<span>${[...p].map(c => { const q = sinalDe(J, c); return q ? sinalSvg(q, true) : `<b>${c}</b>`; }).join('')}</span>`).join(''); return s; }
// o mesmo texto em um canvas, no centro (x, y), do maior tamanho que couber em até duas linhas. "ate" mostra só as primeiras letras
export function escreverTexto(g, J, t, x, y, larg, alt, cor, { ate = Infinity, linhas = 2 } = {}) {
  const VAO = 1.9, ESPACO = 2.6, mede = p => [...p].reduce((s, c) => { if (c === ' ') return s + ESPACO; const q = sinalDe(J, c), [a, b] = q ? larguraDe(q) : [0, 3]; return s + b - a + VAO; }, -VAO), P = semAcento(t).split(' '), jeitos = [[P.join(' ')]]; if (linhas > 1) for (let i = 1; i < P.length; i++) jeitos.push([P.slice(0, i).join(' '), P.slice(i).join(' ')]);
  const tam = L => Math.min(larg / (Math.max(...L.map(mede)) + .8), alt / (L.length * 6.8 + (L.length - 1) * 1.9)), L = jeitos.sort((a, b) => tam(b) - tam(a))[0], q = tam(L), H = q * (L.length * 6.8 + (L.length - 1) * 1.9); let n = 0;
  L.forEach((l, k) => { let X = x - mede(l) * q / 2; const Y = y - H / 2 + q * (.4 + k * 8.7); for (const c of l) { if (c === ' ') { X += ESPACO * q; continue; } const s = sinalDe(J, c), [a, b] = s ? larguraDe(s) : [0, 3]; if (n++ < ate) { if (s) riscar(g, doSinal(s), X - a * q, Y, q, cor); else { g.save(); g.fillStyle = cor; g.font = `800 ${q * 8}px Titulo,sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(c, X - .4 * q, Y + q * 3.2); g.restore(); } } X += (b - a + VAO) * q; } }); return { n, h: q * 6.8, w: Math.max(...L.map(mede)) * q, linhas: L.length };
}

// o povo já escreve o próprio nome? Quem criou o alfabeto depois, voltando à Jornada 6, também o encontra nas jornadas seguintes
export const temAlfabeto = J => !!J.povo && escreve(J.letras, J.povo);
export function completarAlfabeto(J) { const s = lerSave(6); J.letras = [J.letras, s?.letras].find(alfabetoInteiro) || [J.letras, s?.letras].find(boasLetras) || null; J.palavra = [J.palavra, s?.palavra].find(p => boaPalavra(p) && escreve(J.letras, p)) || ''; return J; }
export const temPalavra = J => boaPalavra(J.palavra) && escreve(J.letras, J.palavra);

// ---------- a viga do portal, com o nome do povo: vai na frente e atrás. "ate" serve para gravar uma letra por vez
export function vigaDoNome(J, ate = Infinity, c = document.createElement('canvas')) {
  const W = c.width = 1280, H = c.height = 224, g = c.getContext('2d'); g.fillStyle = '#7e2712'; g.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { g.globalAlpha = .08; g.fillStyle = i % 2 ? '#2a0e10' : '#e08a55'; g.fillRect(i * 211 % W, i * 67 % H, 90 + i % 7 * 60, 2 + i % 3); } g.globalAlpha = 1;
  g.fillStyle = '#f3c67a'; g.fillRect(0, 12, W, 6); g.fillRect(0, H - 18, W, 6); for (let x = 20; x < W; x += 40) { g.beginPath(); g.moveTo(x - 9, 18); g.lineTo(x + 9, 18); g.lineTo(x, 28); g.fill(); g.beginPath(); g.moveTo(x - 9, H - 18); g.lineTo(x + 9, H - 18); g.lineTo(x, H - 28); g.fill(); }
  escreverTexto(g, J, J.povo, W / 2 + 4, H / 2 + 5, W - 90, H - 84, 'rgba(30,8,4,.75)', { ate }); escreverTexto(g, J, J.povo, W / 2, H / 2, W - 90, H - 84, '#fdf1da', { ate }); return c;
}
const letrasDoNome = J => semAcento(J.povo).replace(/ /g, '').length;
export const nomeNoPortal = J => temAlfabeto(J) && letrasDoNome(J) ? vigaDoNome(J) : null, daParaGravar = J => temAlfabeto(J) && letrasDoNome(J) > 0;

// a cada batida, um pedaço do nome aparece na viga; nomes compridos levam no máximo nove batidas
export const gravar = (J, por) => new Promise(fim => {
  const T = letras6, n = letrasDoNome(J), voltas = Math.min(9, n), c = el('div'), t = el('div', null, 'ritmo-t'), pontos = el('div', null, 'ritmo-p'), b = el('button', null, 'tambor raspa agora'); let k = 0, livre = performance.now() + 400;
  c.id = 'ritmo'; c.classList.add('grava'); for (let i = 0; i < voltas; i++) pontos.append(el('i')); b.append(el('b', T.bater)); t.append(status(el('p', T.gravar)), pontos); c.append(t, b); document.body.append(c);
  const tocar = () => { const agora = performance.now(); if (k >= voltas || agora < livre) return; livre = agora + 120; k++; b.classList.remove('bateu'); void b.offsetWidth; b.classList.add('bateu'); som.lasca(); som.bater(); por(Math.round(n * k / voltas)); pontos.children[k - 1].style.setProperty('--q', 1); if (k < voltas) return; removeEventListener('keydown', aoTeclar); setTimeout(() => { c.remove(); fim(); }, 450); };
  const aoTeclar = e => { if (/^(KeyE|Space|Enter)$/.test(e.code)) { e.preventDefault(); if (!e.repeat) tocar(); } }; b.onpointerdown = e => { e.preventDefault(); tocar(); }; b.onclick = e => { if (!e.detail) tocar(); }; addEventListener('keydown', aoTeclar);
});

// ---------- a palavra do povo: escrever com o próprio teclado, ver os números que o computador guarda e trocar a fonte
const tecla = (J, c, ir) => { const b = el('button'); b.innerHTML = `${sinalSvg(letra(J.letras, c))}<small>${c}</small>`; b.dataset.c = c; b.setAttribute('aria-label', `${letras6.sinal} ${c}`); b.onclick = ir; return b; };
export const escreverPalavra = J => new Promise(fim => ui.livre(c => {
  const T = letras6.palavra, tit = el('h2', T.titulo), av = status(el('p', T.guia, 'guia')), visor = el('div', null, 'visor-p'), linha = el('div', null, 'ideias-p'), g = el('div', null, 'teclas-p'), b = el('button', T.enviar, 'cheio'), apagar = el('button', null, 'apaga-p'); let P = temPalavra(J) ? J.palavra : '', hoje = false, numeros = false, erros = 0;
  const casa = (x, i) => { const d = el('span', null, numeros ? 'com-n' : ''); d.style.setProperty('--i', i); d.innerHTML = (hoje ? `<b>${x}</b>` : sinalSvg(letra(J.letras, x))) + (numeros ? `<small>${x.charCodeAt(0)}</small>` : ''); return d; };
  const ver = () => { visor.replaceChildren(...(P ? [...P].map(casa) : [el('i', T.vazia)])); visor.setAttribute('aria-label', P ? `${T.mostra} ${[...P].map(x => numeros ? `${x}, ${x.charCodeAt(0)}` : x).join('; ')}` : T.vazia); b.disabled = !boaPalavra(P); apagar.disabled = !P; };
  const por = x => { if (P.length >= PALAVRA) return som.erro(); som.pincel(); P += x; ver(); }; [...LETRAS].forEach(x => g.append(tecla(J, x, () => por(x)))); apagar.innerHTML = '<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M11 3h18v18H11L2 12z" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round"/><path d="M16 8.500l7 7M23 8.500l-7 7" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg>'; apagar.setAttribute('aria-label', T.apagar); apagar.onclick = () => { som.toque(); P = P.slice(0, -1); ver(); };
  T.ideias.forEach(x => { const k = el('button', x); k.onclick = () => { som.colher(); P = x; ver(); }; linha.append(k); }); linha.append(apagar); visor.setAttribute('role', 'img');
  // segunda parte: os números aparecem, e a dupla troca só o desenho das letras
  const computador = () => {
    som.conta(); numeros = true; tit.textContent = T.titulo2; av.textContent = T.guia2; g.remove(); linha.remove(); b.remove(); visor.classList.add('com-n'); ver(); const f = el('div', null, 'fer fontes-p'), vistas = new Set(['povo']), F = [['povo', T.fontePovo], ['hoje', T.fonteHoje]].map(([k, n]) => { const x = el('button', n); x.dataset.f = k; x.onclick = () => { som.toque(); hoje = k === 'hoje'; vistas.add(k); marcar(); ver(); if (!perguntou && vistas.size > 1) perguntar(); }; f.append(x); return x; }), marcar = () => F.forEach(x => x.setAttribute('aria-pressed', (x.dataset.f === 'hoje') === hoje)); let perguntou = false; marcar(); c.append(f); foco(F[1]);
    const perguntar = () => { perguntou = true; const Q = T.pergunta, o = el('div', null, 'opcoes tres'), h = el('h3', Q.pergunta); Q.opcoes.map((t, i) => [t, i]).sort(() => Math.random() - .5).forEach(([t, i]) => { const x = el('button', t); x.dataset.ok = i ? 0 : 1; x.onclick = () => { if (i) { erros++; som.erro(); x.disabled = true; av.className = 'guia tente'; av.textContent = Q.dicas[i - 1]; return; } som.acerto(); x.classList.add('sim'); av.className = 'guia certo'; av.textContent = Q.explicacao; const s = el('button', T.pronto, 'cheio'); s.onclick = () => { som.toque(); ui.fecharPainel(); fim({ palavra: P, erros }); }; h.remove(); o.replaceWith(s); foco(s); }; o.append(x); }); c.append(h, o); };
  };
  b.onclick = computador; c.classList.add('com-palavra'); c.append(tit, av, visor, linha, g, b); ver();
}));

// ---------- para o diário, o guia, a Mostra e a visita
export function mostrarLetras(J, quais = [...LETRAS]) { const d = el('div', null, 'vistas-p'); quais.forEach(c => { const x = el('span'), s = letra(J.letras, c); x.innerHTML = `<small>${c}</small>${s ? sinalSvg(s) : ''}`; d.append(x); }); d.setAttribute('role', 'img'); d.setAttribute('aria-label', letras6.lista); return d; }
export const nomeEPalavra = J => { const d = el('div', null, 'nome-p'); d.append(texto(J, J.povo, 'grande')); if (temPalavra(J)) { const p = el('p', null, 'palavra-p'); p.append(letras6.uma + ' ', texto(J, J.palavra), ` (${J.palavra})`); d.append(p); } return d; };
export const nossoAlfabeto = J => temAlfabeto(J) ? [el('h3', letras6.feito), nomeEPalavra(J), mostrarLetras(J, alfabetoInteiro(J.letras) ? undefined : [...LETRAS].filter(c => letra(J.letras, c)))] : [];
// o cartaz do alfabeto, para imprimir e usar na sala
export async function comporAlfabeto(J) {
  await Promise.all(['800 60px Titulo', '700 30px Texto'].map(f => document.fonts.load(f))).catch(() => {}); const c = document.createElement('canvas'), W = c.width = 1240, H = c.height = 1754, g = c.getContext('2d'), M = 70; g.fillStyle = '#fdf1da'; g.fillRect(0, 0, W, H); g.fillStyle = '#7e2712'; g.fillRect(0, 0, W, 360); g.textAlign = 'center'; g.fillStyle = '#f3c67a'; g.font = '600 38px Titulo,sans-serif'; g.fillText(letras6.cartaz, W / 2, 76); let f = 74; g.fillStyle = '#fdf1da'; do { g.font = `800 ${f}px Titulo,sans-serif`; f -= 4; } while (g.measureText(J.povo).width > W - 160); g.fillText(J.povo, W / 2, 158); escreverTexto(g, J, J.povo, W / 2, 262, W - 200, 120, '#f3c67a');
  const col = 6, lg = (W - M * 2) / col, al = 196, y0 = 392; [...LETRAS].forEach((x, i) => { const n = Math.floor(i / col), ult = n === 4, X = M + (i % col) * lg + (ult ? lg * 2 : 0), Y = y0 + n * al; g.fillStyle = i % 2 ? '#ecd5ab' : '#f3e0bd'; g.beginPath(); g.roundRect(X + 7, Y + 7, lg - 14, al - 14, 18); g.fill(); g.textAlign = 'left'; g.fillStyle = '#7e2712'; g.font = '800 38px Titulo,sans-serif'; g.fillText(x, X + 22, Y + 50); const s = letra(J.letras, x), q = 20; riscar(g, doSinal(s), X + lg / 2 - q * 2 + 14, Y + al / 2 - q * 3, q, '#2a0e10'); });
  let y = y0 + al * 5 + 26; if (bonsNumeros(J.numeros)) { const l = (W - M * 2) / 10; J.numeros.forEach((s, i) => { const X = M + i * l; g.fillStyle = '#e2b98a'; g.beginPath(); g.roundRect(X + 5, y, l - 10, 150, 16); g.fill(); g.fillStyle = '#7e2712'; g.textAlign = 'left'; g.font = '800 30px Titulo,sans-serif'; g.fillText(i, X + 16, y + 38); riscar(g, doSinal(s), X + l / 2 - 26, y + 42, 14, '#2a0e10'); }); } y += 176;
  g.fillStyle = '#7e2712'; g.fillRect(0, y, W, H - y); if (temPalavra(J)) { g.textAlign = 'center'; g.fillStyle = '#f3c67a'; g.font = '600 32px Titulo,sans-serif'; g.fillText(`${letras6.uma} ${J.palavra}`, W / 2, y + 44); escreverTexto(g, J, J.palavra, W / 2, y + 88, W - 500, 56, '#fdf1da', { linhas: 1 }); } if (temMoeda(J)) cunho(g, J.moeda, 104, { x: W - M - 104, y: y + 14 }); return c.toDataURL('image/png');
}
// o botão que prepara a imagem só quando alguém pede
export function salvarAlfabeto(J) { const b = el('button', letras6.salvar, 'vazio'); b.onclick = async () => { b.disabled = true; som.toque(); try { const a = document.createElement('a'); a.href = await comporAlfabeto(J); a.download = 'alfabeto-do-povo.png'; document.body.append(a); a.click(); a.remove(); ui.aviso(letras6.salvou, 3500); } catch (e) { console.error(e); ui.aviso(letras6.naoSalvou, 3500); } b.disabled = false; }; return b; }

// ---------- na visita: o nome no portal é a chave para ler a palavra do outro povo
export const lerPalavra = D => new Promise(fim => ui.livre(c => {
  const T = letras6.visita, W = D.palavra, tem = temPalavra(D), av = status(el('p', tem ? T.guia : T.soNome, 'guia')), chave = el('div', null, 'chave-p'), b = el('button', T.voltar, tem ? 'vazio' : 'cheio'), sair = r => { som.toque(); ui.fecharPainel(); fim(r); }; b.onclick = () => sair(false); c.classList.add('com-palavra', 'com-chave'); const par = x => { const s = el('span'); s.innerHTML = `${sinalSvg(letra(D.letras, x))}<small>${x}</small>`; return s; };
  semAcento(D.povo).split(' ').forEach(p => { const s = el('div'); [...p].filter(x => x >= 'A').forEach(x => s.append(par(x))); if (s.children.length) chave.append(s); }); chave.setAttribute('role', 'img'); chave.setAttribute('aria-label', `${T.chave} ${D.povo}`); c.append(el('h2', T.titulo.replace('{povo}', nomeDo(D))), av, chave); if (!tem) return c.append(b);
  const doNome = letrasDe(D.povo), novas = letrasDe(W).filter(x => !doNome.includes(x)), R = [...W].map(() => ''), visor = el('div', null, 'visor-p'), g = el('div', null, 'teclas-p letras-l'); if (novas.length) { const s = el('div', null, 'mais-p'); novas.forEach(x => s.append(par(x))); chave.append(s); } let i = 0;
  const casas = [...W].map((x, k) => { const s = el('button'); s.onclick = () => { if (R[k]) return; som.toque(); i = k; ver(); }; visor.append(s); return s; }), ver = () => { casas.forEach((s, k) => { s.innerHTML = `${sinalSvg(letra(D.letras, W[k]))}<small>${R[k] || '?'}</small>`; s.classList.toggle('sim', !!R[k]); s.setAttribute('aria-pressed', k === i); s.setAttribute('aria-label', `${T.casa} ${k + 1}: ${R[k] || T.falta}`); }); };
  [...new Set([...doNome, ...novas])].sort().forEach(x => { const k = el('button', x); k.onclick = () => { if (x !== W[i]) { som.erro(); av.className = 'guia tente'; av.textContent = T.errado; return; } som.conta(); [...W].forEach((y, n) => { if (y === x) R[n] = x; }); av.className = 'guia'; av.textContent = T.guia; i = R.findIndex(r => !r); if (i >= 0) return ver(); som.acerto(); ver(); av.className = 'guia certo'; av.textContent = T.certo.replace('{palavra}', W); g.remove(); b.className = 'cheio'; b.onclick = () => sair(true); foco(b); }; g.append(k); }); c.append(visor, g, b); ver();
}, true));
