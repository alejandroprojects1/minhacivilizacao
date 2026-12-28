// Painéis da Jornada 2: sonhos do ancião, legendas em peças, quadro das estações, foto e diário
import { som } from './som.js';
import { ui } from './interface.js';
import { PAISAGENS, ANTES } from './paisagens.js';
import { narrar } from './voz.js';
import { cartas } from './conteudo.js';
import { cartas2, marcas, estacoes, paisagens, sonho, partesDaLegenda, objetos, nossasMarcas } from './conteudo2.js';
const { el } = ui, misturar = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
export const CARTAS = { ...cartas, ...cartas2 };

// um sonho: a dupla puxa o tempo até o Antes, e o ancião conta o que havia ali
export const sonhar = (p, n) => new Promise(fim => ui.livre(c => {
  c.classList.add('sonho'); const d = el('div', null, 'paisagem'), li = el('label', null, 'linha-t'), fx = el('input'), r = el('p', sonho.pedir, 'pista'); r.setAttribute('role', 'status'); d.innerHTML = `<div class="tempo"><div>${ANTES[p.id]}</div><div class="hoje">${PAISAGENS[p.id]}</div></div>`; const quando = d.firstChild; let foi = false;
  fx.type = 'range'; fx.min = 0; fx.max = 100; fx.value = 100; fx.setAttribute('aria-label', 'Linha do tempo: antes e hoje'); li.append(el('span', sonho.antes), fx, el('span', sonho.hoje)); c.append(el('p', `Sonho ${n} de ${paisagens.length}: ${p.nome}`, 'nota'), d, li, r); if (n === 1) narrar(sonho.pedir, { anciao: true });
  fx.oninput = () => { quando.style.setProperty('--t', fx.value + '%'); li.classList.add('usada'); if (fx.value < 30 && !foi) { foi = true; som.estrela(); r.textContent = p.antes; narrar(p.antes, { anciao: true }); const ok = el('button', n < paisagens.length ? 'Próximo sonho' : 'Continuar', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(ok); ok.scrollIntoView({ block: 'nearest' }); } }; fx.focus({ preventScroll: true });
}));
// depois dos sonhos: tocar na paisagem que revela cada coisa; devolve quantos erros houve
export const ligarSonhos = () => new Promise(fim => ui.livre(c => {
  c.classList.add('com-cartoes'); const fila = misturar(paisagens), g = el('div', null, 'cartoes tres-c'), h = el('h2'), r = el('p', '', 'pista'); let erros = 0, i = 0, livre = true; r.setAttribute('role', 'status'); r.hidden = true;
  const pedir = () => { h.replaceChildren(sonho.ligar + ' ', el('span', fila[i].leitura.toLowerCase(), 'alvo-l')); narrar([sonho.ligar, fila[i].leitura + '.'], { anciao: true }); }, dizer = (t, fimDaFala) => { r.textContent = t; r.hidden = false; return new Promise(ok => { let foi = false; const f = () => { if (!foi) { foi = true; ok(); } }; if (!narrar(t, { anciao: true, fim: f })) setTimeout(f, 900 + t.length * 50); }); };
  misturar(paisagens).forEach(p => { const b = el('button'), d = el('div', null, 'mini'); d.innerHTML = PAISAGENS[p.id]; b.dataset.id = p.id; b.append(d, el('span', p.nome)); b.onclick = async () => {
    if (!livre || b.classList.contains('sim')) return; const q = fila[i]; if (p !== q) { erros++; som.erro(); b.classList.remove('nao'); void b.offsetWidth; b.classList.add('nao'); dizer(q.dica); return; }
    livre = false; som.acerto(); [...g.children].forEach(x => x.classList.remove('nao')); b.classList.add('sim'); b.lastChild.textContent = q.leitura; await dizer(q.revela); livre = true; if (++i < fila.length) pedir(); else { const ok = el('button', 'Continuar', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(erros); }; c.append(ok); ok.focus({ preventScroll: true }); }
  }; g.append(b); }); c.append(h, g, r); pedir();
}));

// Ver: pistas para tocar na própria cena; "onde" diz em que ponto da tela cada uma está
export const procurarPistas = (d, onde, { botao = 'Como foi feita?', passos = true } = {}) => new Promise(fim => {
  const total = Object.keys(d.pistas).length, raiz = el('div', null, 'pistas'), cx = el('div', null, 'pistas-cx'), tx = el('p', `Procurem ${total} pistas: toquem nos círculos.`), ok = el('button', botao, 'cheio'), n = el('b', `0 de ${total}`); tx.setAttribute('role', 'status'); const cab = el('div', null, 'topo-r'); cab.append(el('p', d.nome, 'nota'), n); cx.append(cab, ...(passos ? [ui.passosDoOlhar(passosDoOlhar, 0)] : []), tx, ok); ok.hidden = true; raiz.append(cx); document.body.append(raiz);
  const botoes = Object.keys(d.pistas).map((id, i) => { const b = el('button', '?', 'pista-b'); b.setAttribute('aria-label', `Pista ${i + 1}`); b.onclick = () => { if (!b.classList.contains('achada')) som.colher(); else som.toque(); b.classList.add('achada'); b.textContent = '✓'; b.setAttribute('aria-label', d.pistas[id][0]); botoes.forEach(([, x]) => x.classList.toggle('atual', x === b)); tx.replaceChildren(el('b', d.pistas[id][0] + '. '), d.pistas[id][1]); const k = botoes.filter(([, x]) => x.classList.contains('achada')).length; n.textContent = `${k} de ${total}`; if (k === botoes.length && ok.hidden) { ok.hidden = false; ok.focus({ preventScroll: true }); } }; raiz.append(b); return [id, b]; });
  let vivo = true; const f = () => { if (!vivo) return; const t = cx.getBoundingClientRect(), baixo = innerWidth >= innerHeight ? innerHeight : t.top, lado = innerWidth >= innerHeight ? t.left : innerWidth; botoes.forEach(([id, b]) => { const [x, y] = onde(id); b.style.transform = `translate(${Math.max(8, Math.min(lado - 56, x - 24))}px,${Math.max(8, Math.min(baixo - 56, y - 24))}px)`; }); requestAnimationFrame(f); }; f();
  ok.onclick = () => { vivo = false; som.toque(); raiz.remove(); fim(); };
});

// ---------- quadro das duas estações
export function quadro(feitos = null) {
  const t = el('table', null, 'quadro'), h = el('tr'); h.append(el('th', ''), el('th', 'Seca', 'seca'), el('th', 'Chuvas', 'chuva')); t.append(h);
  estacoes.linhas.forEach(([nome, a, b], i) => { const l = el('tr'); l.append(el('th', nome)); [a, b].forEach((x, k) => l.append(el('td', !feitos || feitos.has(`${i}${k}`) ? x : '', k ? 'chuva' : 'seca'))); t.append(l); }); return t;
}

// ---------- a legenda montada com peças: do que é feito e para que serve
export const montarLegenda = (id, n) => new Promise(fim => {
  const o = objetos[id]; ui.livre(c => {
    const q = el('p', null, 'frase-l'), h = el('h2'), g = el('div', null, 'opcoes'), r = el('p', '', 'pista'), vale = []; r.setAttribute('role', 'status'); r.hidden = true;
    const frase = () => o.frase.split(/(\{\d\})/).map(t => { const k = /\{(\d)\}/.exec(t); return k ? el('i', vale[k[1]] || '…', vale[k[1]] ? 'posta' : +k[1] === vale.length ? 'vez' : '') : t; });
    const vez = () => { q.replaceChildren(...frase()); if (vale.length === 2) { const t = o.frase.replace('{0}', vale[0]).replace('{1}', vale[1]); h.textContent = 'Legenda pronta!'; h.className = 'certo'; g.remove(); r.remove(); som.acerto(); narrar(t); const ok = el('button', 'Usar esta legenda', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(t); }; c.append(ok); ok.focus({ preventScroll: true }); return; }
      h.textContent = partesDaLegenda[vale.length]; r.hidden = true; g.replaceChildren(...misturar(o.partes[vale.length]).map(([t, dica]) => { const b = el('button', t); b.onclick = () => { if (dica) { som.erro(); b.disabled = true; b.classList.add('nao'); r.textContent = dica; r.hidden = false; narrar(dica, { anciao: true }); return; } som.colher(); vale.push(t); vez(); }; return b; })); };
    c.append(el('p', `Legenda ${n} de 4: ${o.nome}`, 'nota'), q, h, g, r); vez();
  }); document.querySelector('#painel').classList.add('ronda');
});

// ---------- foto do acampamento virtual, com números, legendas e crédito
const quebrar = (g, txt, larg) => { const l = []; let a = ''; for (const p of txt.split(' ')) { const b = a ? a + ' ' + p : p; if (g.measureText(b).width > larg && a) { l.push(a); a = p; } else a = b; } l.push(a); return l; };
export async function comporFoto(imagem, onde, legendas, povo) {
  await Promise.all([document.fonts.load('800 30px Titulo'), document.fonts.load('400 24px Texto'), document.fonts.load('700 24px Texto')]).catch(() => {});
  const W = 1200, H = imagem.height * W / imagem.width, c = document.createElement('canvas'), g = c.getContext('2d'), M = 40, col = (W - M * 3) / 2; c.width = W; g.font = '400 24px Texto,sans-serif';
  const ids = Object.keys(legendas), blocos = ids.map(id => quebrar(g, legendas[id], col - 56)), alt = i => 40 + blocos[i].length * 30 + 20, l1 = Math.max(alt(0), alt(1)), l2 = Math.max(alt(2), alt(3)); c.height = H + 100 + l1 + l2 + 56;
  g.fillStyle = '#fdf1da'; g.fillRect(0, 0, W, c.height); g.drawImage(imagem, 0, 0, W, H); const bola = (x, y, n) => { g.fillStyle = '#f3b65c'; g.strokeStyle = '#2a0e10'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2a0e10'; g.font = '800 26px Titulo,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, x, y + 1); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; };
  const k = W / imagem.width; onde.forEach(([x, y], i) => { const X = Math.max(40, Math.min(W - 40, x * k)), Y = Math.max(40, Math.min(H - 60, y * k)); g.strokeStyle = '#2a0e10'; g.lineWidth = 4; g.beginPath(); g.moveTo(X, Y - 18); g.lineTo(X, Y + 16); g.stroke(); bola(X, Y - 30 < 30 ? 30 : Y - 30, i + 1); });
  g.fillStyle = '#7e2712'; g.font = '800 38px Titulo,sans-serif'; g.fillText(`Acampamento virtual: ${povo}`, M, H + 60);
  ids.forEach((id, i) => { const x = M + (i % 2) * (col + M), y = H + 100 + (i > 1 ? l1 : 0); bola(x + 22, y + 24, i + 1); g.fillStyle = '#2a0e10'; g.font = '700 24px Texto,sans-serif'; g.fillText(objetos[id].nome, x + 58, y + 22); g.font = '400 24px Texto,sans-serif'; blocos[i].forEach((t, j) => g.fillText(t, x + 58, y + 54 + j * 30)); });
  g.font = '400 20px Texto,sans-serif'; g.fillStyle = '#7a4a3a'; g.fillText(`Cena e legendas: dupla que conduz ${povo}. Feito no jogo Minha Civilização, Jornada 2.`, M, c.height - 24); return c.toDataURL('image/jpeg', .82);
}
export function fotoNaTela(J) { const f = el('figure', null, 'foto'), i = el('img'); i.src = J.foto; i.alt = `Acampamento virtual com legendas. ${Object.values(J.legendas).join(' ')}`; f.append(i); return f; }
export function salvarFoto(J) { const a = el('a', 'Salvar a imagem', 'botao vazio'); a.href = J.foto; a.download = 'acampamento-virtual.jpg'; return a; }
export const mostrarFoto = J => new Promise(fim => ui.livre(c => { const b = el('button', 'Continuar', 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(el('h2', 'O acampamento virtual está pronto!', 'certo'), fotoNaTela(J), salvarFoto(J), b); som.acerto(); }));

// ---------- ficha das marcas lidas e diário
export const listaMarcas = lidas => { const l = el('ul', null, 'vistos'); lidas.forEach(i => { const m = marcas[i], li = el('li'); li.append(el('b', m.nome), el('span', `Como: ${m.como.explicacao}`), el('span', `Por quê: ${m.porque.explicacao}`)); l.append(li); }); return l; };
export const nossaMarca = J => { const d = el('div', null, 'nossa'), [n, t] = nossasMarcas.opcoes[J.marca]; d.append(el('b', n), el('p', J.marcaTexto || t)); return d; };
export const diario2 = J => new Promise(fim => ui.livre(c => {
  const p = (t, cl) => c.append(el('p', t, cl)); c.append(el('h2', 'Diário do povo')); if (J.povo) c.append(ui.ficha({ povo: J.povo, simbolo: J.simbolo, regiao: J.regiao, regiaoPorque: J.regiaoPorque }));
  c.append(el('h3', `Marcas lidas: ${J.lidas.length} de 3`)); J.lidas.length ? c.append(listaMarcas(J.lidas)) : p('Cheguem perto da primeira marca. Perguntem como e por quê.', 'nota');
  if (J.quadro) c.append(el('h3', 'Quadro das estações'), quadro()); if (J.foto) c.append(el('h3', 'Acampamento virtual'), fotoNaTela(J)); if (J.marca !== null) c.append(el('h3', 'A marca que deixamos'), nossaMarca(J));
  c.append(el('h3', 'Colar do conhecimento'), ui.colar(J.contas)); p('Cada jornada tem um colar novo. Cada conta é um saber que vocês mostraram ao ancião.', 'nota'); c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(ui.selos(J.selos)); else p('Os primeiros selos chegam na etapa 2.', 'nota');
  c.append(el('h3', 'Descobertas')); if (!J.album.length) p('Ainda não há nenhuma.', 'nota'); [...J.album].reverse().forEach(id => c.append(ui.carta(id, CARTAS[id]))); const b = el('button', 'Voltar ao jogo', 'cheio'); b.onclick = () => { ui.fecharPainel(); fim(); }; c.append(b);
}));
