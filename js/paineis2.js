// Painéis da Jornada 2: ler paisagens, reconhecer rastros, quadro das estações, foto com legendas e diário
import { som } from './som.js';
import { ui } from './interface.js';
import { PAISAGENS, ANTES, RASTROS } from './paisagens.js';
import { cartas } from './conteudo.js';
import { cartas2, marcas, estacoes, perguntaPaisagem, leituras, voltarNoTempo, passosDoOlhar, rastro, objetos, nossasMarcas } from './conteudo2.js';
const { el } = ui, misturar = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
export const CARTAS = { ...cartas, ...cartas2 };

// uma paisagem do sonho: o que se vê de um lado, o que ela ajuda a compreender do outro; devolve quantos erros houve
export const lerPaisagem = (p, n, total) => new Promise(fim => {
  let erros = 0; ui.livre(c => {
    const d = el('div', null, 'paisagem'), t = el('div', null, 'mapa-t'), g = el('div', null, 'opcoes'), r = el('div', null, 'resposta'); r.setAttribute('role', 'status');
    d.innerHTML = `<div class="tempo"><div>${ANTES[p.id]}</div><div class="hoje">${PAISAGENS[p.id]}</div></div>`; const quando = d.firstChild, ver = el('p', null, 'contexto'); ver.append(el('b', 'O que se vê: '), p.ver); d.append(ver); t.append(el('p', `Sonho ${n} de ${total}: ${p.nome}`, 'nota'), el('h2', perguntaPaisagem), g, r); c.append(d, t);
    leituras.forEach((o, i) => { const b = el('button', o); b.onclick = () => {
      if (i !== p.certa) { erros++; b.disabled = true; b.classList.add('nao'); som.erro(); r.replaceChildren(el('h3', 'Olhe de novo.', 'tente'), el('p', p.dica)); r.scrollIntoView({ block: 'nearest' }); return; }
      som.acerto(); b.disabled = true; b.classList.add('sim'); [...g.children].forEach(x => { if (x !== b) x.remove(); }); const ok = el('button', n < total ? 'Próximo sonho' : 'Continuar', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(erros); };
      r.replaceChildren(el('h3', 'O que está por trás', 'certo'), el('p', p.explicacao)); 
      // a linha do tempo mostra o que havia no mesmo lugar
      const v = voltarNoTempo, li = el('label', null, 'linha-t'), fx = el('input'); fx.type = 'range'; fx.min = 0; fx.max = 100; fx.value = 100; fx.setAttribute('aria-label', 'Linha do tempo: antes e hoje'); li.append(el('span', v.antes), fx, el('span', v.hoje)); ver.replaceWith(li); const pe = el('p', v.pedir, 'pista'); t.append(pe); pe.scrollIntoView({ block: 'nearest' }); let foi = false;
      fx.oninput = () => { quando.style.setProperty('--t', fx.value + '%'); li.classList.add('usada'); if (fx.value < 35 && !foi) { foi = true; som.estrela(); r.replaceChildren(el('h3', v.titulo, 'certo'), el('p', p.antes)); pe.replaceWith(ok); r.scrollIntoView({ block: 'nearest' }); } }; fx.focus({ preventScroll: true });
    }; g.append(b); });
  }, true);
});

// Ver: pistas para tocar na própria cena; "onde" diz em que ponto da tela cada uma está
export const procurarPistas = (d, onde, { botao = 'Como foi feita?', passos = true } = {}) => new Promise(fim => {
  const total = Object.keys(d.pistas).length, raiz = el('div', null, 'pistas'), cx = el('div', null, 'pistas-cx'), tx = el('p', `Procurem ${total} pistas: toquem nos círculos.`), ok = el('button', botao, 'cheio'), n = el('b', `0 de ${total}`); tx.setAttribute('role', 'status'); const cab = el('div', null, 'topo-r'); cab.append(el('p', d.nome, 'nota'), n); cx.append(cab, ...(passos ? [ui.passosDoOlhar(passosDoOlhar, 0)] : []), tx, ok); ok.hidden = true; raiz.append(cx); document.body.append(raiz);
  const botoes = Object.keys(d.pistas).map((id, i) => { const b = el('button', '?', 'pista-b'); b.setAttribute('aria-label', `Pista ${i + 1}`); b.onclick = () => { if (!b.classList.contains('achada')) som.colher(); else som.toque(); b.classList.add('achada'); b.textContent = '✓'; b.setAttribute('aria-label', d.pistas[id][0]); botoes.forEach(([, x]) => x.classList.toggle('atual', x === b)); tx.replaceChildren(el('b', d.pistas[id][0] + '. '), d.pistas[id][1]); const k = botoes.filter(([, x]) => x.classList.contains('achada')).length; n.textContent = `${k} de ${total}`; if (k === botoes.length && ok.hidden) { ok.hidden = false; ok.focus({ preventScroll: true }); } }; raiz.append(b); return [id, b]; });
  let vivo = true; const f = () => { if (!vivo) return; const t = cx.getBoundingClientRect(), baixo = innerWidth >= innerHeight ? innerHeight : t.top, lado = innerWidth >= innerHeight ? t.left : innerWidth; botoes.forEach(([id, b]) => { const [x, y] = onde(id); b.style.transform = `translate(${Math.max(8, Math.min(lado - 56, x - 24))}px,${Math.max(8, Math.min(baixo - 56, y - 24))}px)`; }); requestAnimationFrame(f); }; f();
  ok.onclick = () => { vivo = false; som.toque(); raiz.remove(); fim(); };
});

// três rastros; a dupla toca no da gazela
export const escolherRastro = () => new Promise(fim => ui.livre(c => {
  const g = el('div', null, 'rastros'), r = el('div', null, 'resposta'); r.setAttribute('role', 'status'); let n = 0; r.append(el('p', rastro.dica, 'nota')); c.append(el('h2', rastro.pergunta), g, r);
  misturar(Object.keys(rastro.opcoes)).forEach((id, i) => { const b = el('button'); b.dataset.id = id; b.setAttribute('aria-label', `Rastro ${i + 1}`); b.innerHTML = RASTROS[id]; b.append(el('span', `Rastro ${i + 1}`)); b.onclick = () => {
    const certo = id === 'gazela'; b.classList.add(certo ? 'sim' : 'nao'); b.disabled = true; certo ? som.acerto() : som.erro(); r.replaceChildren(el('h3', certo ? 'É esse mesmo!' : 'Não é esse.', certo ? 'certo' : 'tente'), el('p', rastro.opcoes[id])); if (!certo) n++;
    else { [...g.children].forEach(x => x.disabled = true); const ok = el('button', 'Seguir o rastro', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(n); }; c.append(ok); ok.focus({ preventScroll: true }); } r.scrollIntoView({ block: 'nearest' });
  }; g.append(b); });
}));

// ---------- quadro das duas estações
export function quadro(feitos = null) {
  const t = el('table', null, 'quadro'), h = el('tr'); h.append(el('th', ''), el('th', 'Seca', 'seca'), el('th', 'Chuvas', 'chuva')); t.append(h);
  estacoes.linhas.forEach(([nome, a, b], i) => { const l = el('tr'); l.append(el('th', nome)); [a, b].forEach((x, k) => l.append(el('td', !feitos || feitos.has(`${i}${k}`) ? x : '', k ? 'chuva' : 'seca'))); t.append(l); }); return t;
}
export const montarQuadro = () => new Promise(fim => {
  const fila = misturar(estacoes.linhas.flatMap((_, i) => [[i, 0], [i, 1]])), feitos = new Set(), errou = new Set(); ui.livre(c => {
    const t = el('div', null, 'mapa-t'), q = el('div'), nota = el('p', null, 'nota'), ficha = el('p', null, 'ficha-q'), g = el('div', null, 'opcoes duas'), r = el('p', '', 'pista'); r.setAttribute('role', 'status'); r.hidden = true;
    const novo = () => { q.replaceChildren(quadro(feitos)); if (!fila.length) { t.replaceChildren(el('h2', 'Quadro completo!', 'certo'), el('p', estacoes.pronto)); const ok = el('button', 'Continuar', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(errou.size); }; t.append(ok); som.acerto(); ok.focus({ preventScroll: true }); return; } const [i, k] = fila[0]; nota.textContent = `Cartão ${feitos.size + 1} de 8`; ficha.replaceChildren(el('b', estacoes.linhas[i][0]), estacoes.linhas[i][k + 1]); ficha.classList.remove('novo'); void ficha.offsetWidth; ficha.classList.add('novo'); };
    ['Na seca', 'Nas chuvas'].forEach((n, k) => { const b = el('button', n, k ? 'chuva' : 'seca'); b.onclick = () => { const f = fila.shift(); if (f[1] === k) { feitos.add(f.join('')); som.colher(); r.hidden = true; } else { errou.add(f.join('')); fila.splice(Math.min(2, fila.length), 0, f); som.erro(); r.textContent = estacoes.erro; r.hidden = false; } novo(); }; g.append(b); });
    t.append(nota, el('h2', estacoes.titulo), ficha, g, r); c.append(t, q); novo();
  }, true);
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
export const mostrarFoto = J => new Promise(fim => ui.livre(c => { const b = el('button', 'Continuar', 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(el('h2', 'O acampamento virtual está pronto!', 'certo'), fotoNaTela(J), el('p', 'A imagem mostra a cena. As legendas explicam como e por quê.', 'nota'), salvarFoto(J), b); som.acerto(); }));

// ---------- ficha das marcas lidas e diário
export const listaMarcas = lidas => { const l = el('ul', null, 'vistos'); lidas.forEach(i => { const m = marcas[i], li = el('li'); li.append(el('b', m.nome), el('span', `Como: ${m.como.explicacao}`), el('span', `Por quê: ${m.porque.explicacao}`)); l.append(li); }); return l; };
export const nossaMarca = J => { const d = el('div', null, 'nossa'), [n, t] = nossasMarcas.opcoes[J.marca]; d.append(el('b', n), el('p', J.marcaTexto || t)); return d; };
export const diario2 = J => new Promise(fim => ui.livre(c => {
  const p = (t, cl) => c.append(el('p', t, cl)); c.append(el('h2', 'Diário do povo')); if (J.povo) c.append(ui.ficha({ povo: J.povo, simbolo: J.simbolo, regiao: J.regiao, regiaoPorque: J.regiaoPorque }));
  c.append(el('h3', `Marcas lidas: ${J.lidas.length} de 3`)); J.lidas.length ? c.append(listaMarcas(J.lidas)) : p('Siga a luz até a primeira marca. Pergunte como e por quê.', 'nota');
  if (J.quadro) c.append(el('h3', 'Quadro das estações'), quadro()); if (J.foto) c.append(el('h3', 'Acampamento virtual'), fotoNaTela(J)); if (J.marca !== null) c.append(el('h3', 'A marca que deixamos'), nossaMarca(J));
  c.append(el('h3', 'Colar do conhecimento'), ui.colar(J.contas)); p('Cada jornada tem um colar novo. Cada conta é um saber que vocês mostraram ao ancião.', 'nota'); c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(ui.selos(J.selos)); else p('Os primeiros selos desta jornada chegam na etapa 2.', 'nota');
  c.append(el('h3', 'Descobertas')); if (!J.album.length) p('Ainda não há nenhuma.', 'nota'); [...J.album].reverse().forEach(id => c.append(ui.carta(id, CARTAS[id]))); const b = el('button', 'Voltar ao jogo', 'cheio'); b.onclick = () => { ui.fecharPainel(); fim(); }; c.append(b);
}));
