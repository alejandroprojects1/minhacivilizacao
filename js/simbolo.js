// Pintura em pixels: ler uma mensagem em 0 e 1 e criar o símbolo do povo
import { som } from './som.js';
import { mensagem, tintas } from './conteudo.js';

// desenha a pintura com cara de tinta sobre pedra (dados: lista de fileiras com números)
export function pintura(c, linhas, tam, { cor = null, gasto = 0, margem = .04 } = {}) {
  const n = linhas.length, m = tam * margem, q = (tam - 2 * m) / n; let s = 17; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  linhas.forEach((l, y) => [...l].forEach((v, x) => { const a = r(), b = r(), d = r(); if (v === '0' || a < gasto) return; c.globalAlpha = .78 + b * .2; c.fillStyle = cor || tintas[+v][1]; c.beginPath(); c.roundRect(m + x * q - .5 - a * q * .05, m + y * q - .5 - b * q * .05, q * (1.02 + d * .05), q * (1.02 + a * .05), q * .16); c.fill(); })); c.globalAlpha = 1;
}

// desenho usado quando a dupla ainda não criou o símbolo do povo
export const SIMBOLO = ['000001100000', '010001100010', '001000000100', '000011110000', '000113311000', '110133331011', '110133331011', '000113311000', '000011110000', '001000000100', '010001100010', '000001100000'];

// modo "ler": pinta conforme os códigos; modo "criar": desenho livre com tintas
export function pintar(raiz, { ler = false } = {}) {
  return new Promise(fim => {
    const $ = s => raiz.querySelector(s), n = ler ? mensagem.desenho.length : 12, cv = $('canvas'), dica = $('.dica'), lado = $('.lado-p'), g = cv.getContext('2d'), cod = ler ? 5 : 0, K = 60, el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
    let M = Array.from({ length: n }, () => Array(n).fill(0)), tinta = 1, espelho = false, volta = [], ativo = null, foco = [0, ler ? 1 : 0], teclado = false, pronto = false;
    raiz.hidden = false; cv.width = (n + cod) * K; cv.height = n * K; cv.style.aspectRatio = `${n + cod}/${n}`; cv.style.width = `min(100cqw,${(n + cod) / n * 100}cqh)`;
    cv.setAttribute('aria-label', ler ? 'Quadro da mensagem. Use as setas e a barra de espaço para pintar.' : 'Quadro do símbolo. Use as setas e a barra de espaço para pintar.');
    const certa = y => mensagem.desenho[y] === M[y].join(''), usados = () => M.flat().filter(Boolean).length;
    if (ler) M[0] = [...mensagem.desenho[0]].map(Number);
    lado.replaceChildren(); const ok = el('button', ler ? 'Pronto' : 'Este é o nosso símbolo', 'cheio'), linha = el('p', '', 'codigo');
    if (ler) lado.append(el('h2', 'Decifre a mensagem'), el('p', 'Os números dizem o que pintar: 1 é pintado, 0 é vazio. A primeira fileira já está pronta.'));
    else {
      lado.append(el('h2', 'Crie o símbolo do povo')); const ps = el('div', null, 'tintas');
      tintas.forEach(([nome, cor], i) => { const b = el('button', String(i)); b.setAttribute('aria-label', `${nome}, número ${i}`); b.title = nome; b.style.background = cor || 'transparent'; if (!cor) b.classList.add('apaga'); if (i === 2 || i === 4) b.style.color = '#2a0e10'; b.setAttribute('aria-pressed', i === tinta); b.onclick = () => { tinta = i; [...ps.children].forEach((x, j) => x.setAttribute('aria-pressed', j === i)); som.toque(); }; ps.append(b); });
      const fs = el('div', null, 'fer'), es = el('button', 'Espelho'), de = el('button', 'Desfazer'); es.setAttribute('aria-pressed', false); es.onclick = () => { espelho = !espelho; es.setAttribute('aria-pressed', espelho); dica.textContent = espelho ? 'Espelho ligado: o que você faz de um lado se repete do outro.' : 'Espelho desligado.'; desenhar(); };
      de.onclick = () => { if (volta.length) { M = volta.pop(); mudou(); } }; fs.append(es, de); lado.append(ps, fs, linha);
    }
    lado.append(ok);
    const mudou = () => {
      if (ler) { const f = M.filter((_, y) => !certa(y)).length; ok.disabled = f > 0; dica.textContent = f ? `Faltam ${f} ${f === 1 ? 'fileira' : 'fileiras'}.`.replace(/^Faltam 1 /, 'Falta 1 ') : 'Mensagem completa! O que o desenho mostra?'; if (!f && !pronto) { pronto = true; som.acerto(); } }
      else { const u = usados(); ok.disabled = u < 10; dica.textContent = u < 10 ? 'Toque nos quadradinhos para pintar. Use pelo menos 10.' : `Seu símbolo usa ${u} de ${n * n} pixels.`; }
      if (!ler) linha.textContent = `Fileira ${foco[1] + 1} em números: ${M[foco[1]].join(' ')}`; desenhar();
    };
    const desenhar = () => {
      g.fillStyle = '#54201f'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = '#c9a784'; g.fillRect(cod * K, 0, n * K, n * K);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let y = 0; y < n; y++) {
        if (ler) { g.font = '700 34px Texto,sans-serif'; const c = certa(y); g.fillStyle = c ? '#b9e39a' : '#fdf1da'; [...mensagem.desenho[y]].forEach((d, x) => g.fillText(d, 24 + x * (cod * K - 48) / (n - 1), (y + .54) * K)); }
        for (let x = 0; x < n; x++) { const v = M[y][x], X = (cod + x) * K, Y = y * K; if (v) { g.fillStyle = tintas[v][1]; g.fillRect(X, Y, K, K); } g.strokeStyle = 'rgba(80,40,25,.35)'; g.lineWidth = 2; g.strokeRect(X, Y, K, K); }
      }
      if (espelho) { g.strokeStyle = '#1F6F63'; g.lineWidth = 6; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(n / 2 * K, 0); g.lineTo(n / 2 * K, n * K); g.stroke(); g.setLineDash([]); }
      if (teclado) { g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect((cod + foco[0]) * K + 4, foco[1] * K + 4, K - 8, K - 8); }
    };
    const por = (x, y, v) => { if (x < 0 || y < 0 || x >= n || y >= n || (ler && y === 0)) return; foco = [x, y]; const l = !ler && espelho ? [x, n - 1 - x] : [x]; if (l.every(i => M[y][i] === v)) return; l.forEach(i => M[y][i] = v); som.pincel(); mudou(); };
    const guardar = () => { volta.push(M.map(l => [...l])); if (volta.length > 40) volta.shift(); };
    const onde = e => { const b = cv.getBoundingClientRect(); return [Math.floor((e.clientX - b.left) / b.width * (n + cod)) - cod, Math.floor((e.clientY - b.top) / b.height * n)]; };
    const valor = (x, y) => ler ? 1 - (M[y]?.[x] ?? 0) : M[y]?.[x] === tinta ? 0 : tinta;
    cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch {} teclado = false; const [x, y] = onde(e); if (x < 0) return; guardar(); ativo = { v: valor(x, y), u: [x, y] }; por(x, y, ativo.v); };
    cv.onpointermove = e => { if (!ativo) return; const [x, y] = onde(e), [a, b] = ativo.u, d = Math.max(Math.abs(x - a), Math.abs(y - b)); for (let i = 1; i <= d; i++) por(Math.round(a + (x - a) * i / d), Math.round(b + (y - b) * i / d), ativo.v); ativo.u = [x, y]; };
    cv.onpointerup = cv.onpointercancel = () => ativo = null;
    cv.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code]; if (d) { teclado = true; foco = foco.map((v, i) => Math.max(0, Math.min(n - 1, v + d[i]))); e.preventDefault(); mudou(); } else if (e.code === 'Space') { teclado = true; e.preventDefault(); guardar(); por(...foco, valor(...foco)); } };
    ok.onclick = () => { raiz.hidden = true; som.colher(); fim(M.map(l => l.join(''))); }; mudou();
  });
}
