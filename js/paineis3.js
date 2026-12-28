// Painéis da Jornada 3: a corda com nós, a troca, a ordem dos passos, o mapa digital, as partidas e o diário
import { som } from './som.js';
import { ui } from './interface.js';
import { cartas } from './conteudo.js';
import { cartas2 } from './conteudo2.js';
import { cartas3, sinais3, encontro, paradas, linhasParada, mapaDigital, publicar3, partidas, populacao, climas3, comArtigo } from './conteudo3.js';
import { narrar, calar } from './voz.js';
import { traco, noPonto, relevo } from './atlas.js';
import { svgMundo, ponto, curva, enquadrar, irPara, mundoPintado, povoAndando } from './mundi.js';
import { PARTIDAS, quadroClima } from './desenhos3.js';
import { LUGARES } from './creditos.js';
// diz uma fala do ancião e espera ela acabar; sem voz, espera o tempo de ler
const falar = t => new Promise(ok => { let foi = false; const f = () => { if (!foi) { foi = true; ok(); } }; if (narrar(t, { anciao: true, fim: f })) setTimeout(f, 11000); else setTimeout(f, 700 + t.length * 45); });
const { el } = ui, misturar = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
export const CARTAS = { ...cartas, ...cartas2, ...cartas3 };
const f1 = v => v.toFixed(1), linha = l => 'M' + l.map(q => q.map(f1).join(' ')).join('L');

// ---------- a costura do casaco: o fio passa de um lado para o outro
export const costurar = q => new Promise(fim => ui.livre(c => {
  const N = 4, P = Array.from({ length: N * 2 }, (_, i) => [92 + (i >> 1) * 126 + (i % 2) * 38, i % 2 ? 216 : 104]), d = el('div', null, 'mapa costura'), t = el('div', null, 'mapa-t'), r = el('p', q.texto), ok = el('button', q.botao, 'cheio'); let n = 0; ok.hidden = true; r.setAttribute('role', 'status');
  d.innerHTML = `<svg viewBox="0 0 600 320" role="group" aria-label="Duas peles com furos para costurar"><path d="M14 30Q160 12 300 24T586 26L580 150Q450 138 300 150T18 146z" fill="#b07a48"/><path d="M18 170Q160 182 300 172T582 172L588 292Q430 306 300 296T14 290z" fill="#9b673a"/><path d="M18 146Q150 156 300 150T580 150" fill="none" stroke="#e9dcc0" stroke-width="7" stroke-dasharray="3 5"/><path d="M18 170Q150 182 300 172T582 172" fill="none" stroke="#e9dcc0" stroke-width="7" stroke-dasharray="3 5"/><path class="fio" d="" fill="none" stroke="#fdf1da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${P.map(([x, y], i) => `<g class="furo" data-i="${i}" role="button" tabindex="0" aria-label="Furo ${i + 1}, ${i % 2 ? 'embaixo' : 'em cima'}" transform="translate(${x} ${y})"><circle r="46" fill="transparent"/><circle class="b" r="13"/></g>`).join('')}<g class="agulha"><path d="M0 0L-10-74Q-9-92 0-92T10-74z" fill="#f3ead8" stroke="#6a4a2c" stroke-width="2.500"/><ellipse cy="-76" rx="3" ry="8" fill="#6a4a2c"/></g></svg>`;
  t.append(el('p', 'Agulha de osso e fio de tendão', 'nota'), el('h2', q.titulo), r, ok); c.append(d, t); const F = [...d.querySelectorAll('.furo')], ag = d.querySelector('.agulha'), pintar = () => { F.forEach((g, i) => { g.classList.toggle('feito', i < n); g.classList.toggle('chama', i === n); }); d.querySelector('.fio').setAttribute('d', n ? 'M30 60L' + P.slice(0, n).map(p => p.join(' ')).join('L') : ''); const [x, y] = P[Math.min(n, P.length - 1)]; ag.style.transform = `translate(${x}px,${y - 16}px) rotate(14deg)`; ag.style.opacity = n < P.length ? 1 : 0; }; pintar();
  F.forEach((g, i) => { const ir = () => { if (i < n) return; if (i > n) { som.erro(); r.textContent = q.erro; return; } n++; r.textContent = q.texto; som.escovar(); som.toque(); pintar(); if (n === P.length) { som.acerto(); r.textContent = q.pronto; ok.hidden = false; ok.focus({ preventScroll: true }); } }; g.onclick = ir; g.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; }); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(); };
}, true));

// ---------- o mapa digital
const LADOS = ['leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste', 'norte', 'nordeste'];
const rumo = (a, b) => { const [x, y] = ponto(a), [X, Y] = ponto(b); return ((Math.round(Math.atan2(Y - y, X - x) / (Math.PI / 4)) % 8) + 8) % 8; };
// põe o mapa na caixa que o recebeu, na janela que mostra os lugares pedidos
function porMundo(d, feitas, prox, ids, o = {}) {
  let W = d.clientWidth || innerWidth, H = d.clientHeight || W / 2.538; const xs = ids.map(i => ponto(i)[0]), vao = Math.max(...xs) - Math.min(...xs) + (H > W * .8 ? 176 : 148); if (vao > 394 * W / H) { H = W * 394 / Math.min(1000, vao); d.style.height = H + 'px'; }   // em pé, um trecho comprido pede um mapa mais baixo
  const formato = W / H, janela = enquadrar(ids, formato, o.min, H > W * .8 ? 88 : 74); if (W > 900) W /= 1.3; d.innerHTML = svgMundo(feitas, prox, o.ativa, { px: W, janela, ...o }); d.firstChild.setAttribute('preserveAspectRatio', 'xMidYMid slice'); return { sv: d.firstChild, W, formato, janela };
}
const chegarPerto = async (m, de, id) => { if (m.perto) return; m.perto = true; await irPara(m.sv, enquadrar([de, id], m.formato, m.W < 640 ? 150 : 250, 62), m.W, J3.suave ? 0 : 1000); };
// o povo anda de uma parada até a outra: o mapa chega perto, a linha cresce, e as gerações passam
const caminhar = async (m, de, id, dizer) => {
  const { sv } = m, g = sv.querySelector('.caminhada'), F = mapaDigital.passam, c = curva([de, id]), dur = J3.suave ? 700 : 3600; sv.querySelectorAll('.lugar').forEach(l => { l.style.pointerEvents = 'none'; if (l.dataset.id !== id) l.style.opacity = 0; });
  await chegarPerto(m, de, id); g.innerHTML = traco(c) + '<g class="povo"></g>';
  const T = [...g.querySelectorAll('path')], p = g.querySelector('.povo'), t = T[0].getTotalLength(), frente = ponto(id)[0] < ponto(de)[0] ? -1 : 1; let ult = -1; p.innerHTML = povoAndando; p.classList.toggle('andando', !J3.suave); T.pop().remove();
  await new Promise(fim => { const t0 = performance.now(); (function anda() { const u = Math.min(1, (performance.now() - t0) / dur), q = T[0].getPointAtLength(t * u), n = Math.min(F.length - 1, Math.floor(u * F.length)); T.forEach(l => l.setAttribute('stroke-dasharray', `${f1(t * u)} ${f1(t + 9)}`)); p.style.transform = `translate(${f1(q.x)}px,${f1(q.y)}px) scale(var(--u)) scale(${frente * 1.25},1.25)`; if (n !== ult) { ult = n; dizer(F[n]); som.passo(); } u < 1 ? requestAnimationFrame(anda) : setTimeout(fim, 500); })(); });
};
let J3 = {};   // o progresso da dupla, para quem desenha o mapa
// antes de visitar um clima novo, a dupla olha as linhas do mapa e dá um palpite
export const preverClima = (J, id) => new Promise(fim => ui.livre(c => {
  const Q = climas3.prever, tipo = climas3.de[id], d = el('div', null, 'mapa'), t = el('div', null, 'atlas-t'), g = el('div', null, 'opcoes quatro climas'), cx = el('div'), h = el('h2', Q.pergunta.replace('{em}', Q.em[id] || 'no').replace('{lugar}', paradas[id].nome)), r = el('p', Q.guia); r.setAttribute('role', 'status'); c.classList.add('atlas', 'prever'); cx.append(h, r);
  Object.keys(Q.nomes).forEach(k => { const b = el('button'); b.innerHTML = quadroClima(k); b.append(el('span', Q.nomes[k])); b.dataset.k = k; b.onclick = () => {
    const ok = k === tipo, e = el('button', Q.entrar, 'cheio'); ok ? som.acerto() : som.estrela(); h.textContent = (ok ? Q.certo : Q.errado).replace('{clima}', Q.dito[tipo]); if (ok) h.className = 'certo'; r.textContent = Q.porque[tipo]; narrar([h.textContent, Q.porque[tipo]], { anciao: true }); g.remove(); e.onclick = () => { som.toque(); ui.fecharPainel(); fim(k); }; t.append(e); e.focus({ preventScroll: true });
  }; g.append(b); }); t.append(cx, g); c.append(d, t); porMundo(d, J.rota, [id], [J.rota.at(-1) ?? 'africa', id], { ativa: id, min: innerWidth < innerHeight ? 420 : 1000, calor: .34 }); narrar([h.textContent, Q.guia], { anciao: true });
}, true));
// as oito letras da rosa dos ventos, em volta da última parada: a dupla toca no lado para onde o povo vai
const ROSA = ['L', 'SE', 'S', 'SO', 'O', 'NO', 'N', 'NE'];
const apontar = (m, de, id, dizer) => new Promise(fim => {
  const Q = mapaDigital, { sv, W } = m, V = sv.viewBox.baseVal, u = V.width / W, [x, y] = ponto(de), [x2, y2] = ponto(id), R = Math.max(56, Math.min(84, Math.hypot(x2 - x, y2 - y) / u - 36)), rL = R < 70 ? 17 : 21, F = (R + rL + 5) * u, k = rumo(de, id), X = Math.max(V.x + F, Math.min(V.x + V.width - F, x)), Y = Math.max(V.y + F, Math.min(V.y + V.height - F, y)), g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'rosa-m'); sv.classList.add('com-rosa'); sv.querySelectorAll('.lugar').forEach(l => { l.style.pointerEvents = 'none'; if (l.dataset.id !== id) l.style.opacity = 0; });
  g.innerHTML = noPonto(X, Y, `<circle r="${R}" fill="#0f2f42" fill-opacity=".34" stroke="#fff6e0" stroke-width="1.500" stroke-dasharray="3 5"/>` + ROSA.map((n, i) => { const a = i * Math.PI / 4; return `<path d="M${f1(Math.cos(a) * 22)} ${f1(Math.sin(a) * 22)}L${f1(Math.cos(a) * (R - rL - 4))} ${f1(Math.sin(a) * (R - rL - 4))}" stroke="#fff6e0" stroke-opacity=".5" stroke-width="1.500"/><g class="letra-r" data-i="${i}" role="button" tabindex="0" aria-label="${LADOS[i]}" transform="translate(${f1(Math.cos(a) * R)} ${f1(Math.sin(a) * R)})"><circle r="${rL + 7}" fill="transparent"/><circle class="b" r="${rL}"/><text y="${rL * .31}" text-anchor="middle" font-size="${rL - 3}"font-weight="800">${n}</text></g>`; }).join('')); sv.append(g); dizer(Q.lado.replace('{lugar}', comArtigo(id)), true);
  let feito = false; g.querySelectorAll('.letra-r').forEach((q, i) => { const ir = () => { if (feito) return; if (i !== k) { som.erro(); q.classList.add('nao-r'); dizer(Q.erroLado, true); return; } feito = true; som.acerto(); q.classList.add('sim-r'); dizer(Q.certoLado.replace('{lado}', LADOS[k]), true); setTimeout(() => { g.remove(); sv.classList.remove('com-rosa'); fim(); }, J3.suave ? 500 : 1100); }; q.onclick = ir; q.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; });
});
// monta a rota parada por parada; "guardar" é chamado a cada parada pronta, para salvar o progresso.
// "visitar" leva a dupla ao lugar, em 3D, quando a parada tem um clima ainda não visto
export async function montarMapa(J, guardar, visitar) {
  J3 = J; const Q = mapaDigital; relevo('mundo').catch(() => {});
  while (true) {
    const feitas = J.rota, de = feitas.at(-1) ?? 'africa', prox = de === 'africa' ? ['arabia'] : paradas[de].segue, pode = feitas.length >= Q.minimo; if (!prox.length) return;
    // um toque no lugar, e o povo já parte; nas duas primeiras vezes, a dupla diz para que lado
    const id = await new Promise(fim => ui.livre(c => {
      c.classList.add('atlas'); const d = el('div', null, 'mapa'), t = el('div', null, 'atlas-t'), cx = el('div'), nota = el('p', feitas.length ? `Paradas prontas: ${feitas.length}${pode ? '' : ` de ${Q.minimo}`}` : Q.titulo, 'nota'), h = el('h2', feitas.length ? Q.escolher : Q.comeco), tx = el('p'); tx.setAttribute('role', 'status'); cx.append(nota, h, tx); t.append(cx); let sel = null, sai = null; const dizer = (f, voz) => { tx.textContent = f; if (voz) narrar(f, { anciao: true }); }; narrar(h.textContent, { anciao: true });
      if (pode) { sai = el('button', Q.encerrar, 'vazio'); sai.onclick = () => { som.toque(); ui.fecharPainel(); fim(null); }; t.append(sai); } c.append(d, t);
      // o mapa abre perto da última parada e se afasta até mostrar os próximos lugares
      const m = porMundo(d, feitas, prox, [de, ...prox], { min: innerWidth < innerHeight ? 330 : feitas.length ? 620 : 420 }), chegou = J.suave ? null : (irPara(m.sv, enquadrar([de], m.formato, 230), m.W, 0), irPara(m.sv, m.janela, m.W, 1500));
      d.querySelectorAll('.lugar').forEach(g => { const ir = async () => { if (sel) return; sel = g.dataset.id; som.toque(); sai?.remove(); g.classList.add('sel'); nota.textContent = paradas[sel].tempo[0].toUpperCase() + paradas[sel].tempo.slice(1); h.textContent = paradas[sel].nome; await chegou; if (feitas.length < 2) { await chegarPerto(m, de, sel); await apontar(m, de, sel, dizer); } await caminhar(m, de, sel, dizer); ui.fecharPainel(); fim(sel); }; g.onclick = ir; g.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; });
    }, true)); if (!id) return;
    const viu = await visitar(id); if (viu) guardar(); await legendar(id, feitas.length + 1, J.fotos[id]); J.rota.push(id); guardar();
  }
}
// a legenda da parada: uma imagem, um fato dito em voz alta e uma frase para completar. O porquê pedido muda a cada parada
const rotulo = (id, k, nome) => k === 'partiu' && paradas[id].fica ? 'Ficou porque' : nome;
const legendar = (id, n, foto) => new Promise(fim => ui.livre(c => {
  const Q = mapaDigital, q = paradas[id], [k, nome] = linhasParada[(n + 1) % 3], d = el('div', null, 'parada'), t = el('div', null, 'mapa-t'), h = el('h2', Q.completar), f = el('p', null, 'frase-l'), g = el('div', null, 'opcoes'), r = el('p', null, 'pista'), falta = el('i', '…', 'vez'); r.hidden = true; r.setAttribute('role', 'status'); d.append(ui.lugar(id, foto), el('b', String(n), 'num-p'));
  f.append(rotulo(id, k, nome) + ' ', falta); t.append(el('p', `${q.nome}, ${q.tempo}`, 'nota'), el('p', q.texto), h, f, g, r); c.append(d, t); narrar(q.texto, { anciao: true });
  misturar([0, 1]).forEach(i => { const b = el('button', q[k][i]); b.onclick = () => { if (i) { som.erro(); b.disabled = true; b.classList.add('nao'); r.textContent = Q.erro; r.hidden = false; narrar(Q.erro, { anciao: true }); return; } calar(); som.acerto(); falta.textContent = q[k][0]; falta.className = 'posta'; h.textContent = Q.pronta; h.className = 'certo'; g.remove(); r.remove(); const ok = el('button', Q.por, 'cheio'); ok.onclick = () => { som.colher(); ui.fecharPainel(); fim(); }; t.append(ok); ok.focus({ preventScroll: true }); }; g.append(b); });
}, true));

// ---------- publicar com segurança: o aplicativo vem com tudo ligado, e a dupla decide o que aparece. Devolve os erros
export const publicarMapa = J => new Promise(fim => ui.livre(c => {
  c.classList.add('com-publicar'); const Q = publicar3, m = el('div'), d = el('div', null, 'mapa previa'), t = el('div', null, 'mapa-t'), h = el('h2', Q.titulo), p = el('p', Q.texto), g = el('div', null, 'chaves'), ok = el('button', Q.botao, 'cheio'), nota = el('p', Q.treino, 'nota nota-m'), L = {}, E = {}; let erros = 0; p.setAttribute('role', 'status');
  Q.itens.forEach(({ id, nome, etiqueta }) => {
    L[id] = true; E[id] = el('span', { povo: J.povo, fonte: `Fonte: Natural Earth, ${new Date().getFullYear()}` }[id] || etiqueta, 'etq ' + id); d.append(E[id]);
    const b = el('button', null, 'chave'); b.type = 'button'; b.dataset.id = id; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', 'true'); b.append(el('span', nome), el('i')); b.onclick = () => { L[id] = !L[id]; som.toque(); b.setAttribute('aria-checked', L[id]); b.classList.remove('nao'); E[id].hidden = !L[id]; p.textContent = Q.texto; p.className = ''; }; g.append(b);
  });
  ok.onclick = () => {
    const ruins = Q.itens.filter(i => L[i.id] !== !!i.fica); if (ruins.length) { erros++; som.erro(); const q = ruins[0]; g.querySelectorAll('.chave').forEach(b => { b.classList.remove('nao'); if (b.dataset.id === q.id) { void b.offsetWidth; b.classList.add('nao'); } }); p.textContent = q.dica; p.className = 'pista'; narrar(q.dica, { anciao: true }); return; }
    som.acerto(); som.estrela(); h.textContent = Q.certo; h.className = 'certo'; p.textContent = Q.pronto; p.className = ''; narrar(Q.pronto, { anciao: true }); g.remove(); nota.remove(); d.classList.add('publicado'); if (J.mapa) t.append(salvarMapa(J)); ok.textContent = Q.botaoFim; ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(erros); }; t.append(ok);
  };
  m.append(d, nota); t.append(h, p, g, ok); c.append(m, t); { const e = document.createElement('div'); e.innerHTML = svgMundo(J.rota, [], null, { px: d.clientWidth || 380, limpo: .92 }); d.prepend(e.firstChild); } narrar(Q.texto, { anciao: true });
}, true));

// ---------- a imagem final do mapa, para salvar e mostrar
const quebrar = (g, txt, larg) => { const l = []; let a = ''; for (const w of txt.split(' ')) { const b = a ? a + ' ' + w : w; if (g.measureText(b).width > larg && a) { l.push(a); a = w; } else a = b; } l.push(a); return l; };
const imagem = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('imagem do mapa')); i.src = s.startsWith('<svg') ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s) : s; });
// a foto preenche o quadro de cantos redondos, sem esticar
const quadroF = (g, i, x, y, w, h) => { const k = Math.max(w / i.width, h / i.height), a = w / k, b = h / k; g.save(); g.beginPath(); g.roundRect(x, y, w, h, 10); g.clip(); g.drawImage(i, (i.width - a) / 2, (i.height - b) / 2, a, b, x, y, w, h); g.restore(); };
export const maiuscula = s => s[0].toUpperCase() + s.slice(1);
export async function comporMapa(J) {
  await Promise.all([document.fonts.load('800 30px Titulo'), document.fonts.load('400 24px Texto'), document.fonts.load('700 24px Texto')]).catch(() => {});
  const W = 1200, M = 40, col = (W - M * 3) / 2, H = 473, c = document.createElement('canvas'), g = c.getContext('2d'), rota = J.rota, imgs = await Promise.all(rota.map(id => imagem(J.fotos?.[id] || LUGARES[id].arquivo))), mapa = await mundoPintado(rota, W); const climas = Object.keys(climas3.prever.nomes).filter(t => rota.some(id => climas3.de[id] === t)), marcas = await Promise.all(climas.map(t => imagem(quadroClima(t)))); g.font = '400 21px Texto,sans-serif';
  const larg = col - 212, blocos = rota.map(id => linhasParada.flatMap(([k, nome]) => quebrar(g, `${rotulo(id, k, nome)} ${paradas[id][k][0]}.`, larg))), alt = i => Math.max(150, 62 + (blocos[i]?.length || 0) * 27), linhas = Math.ceil(rota.length / 2), y0 = 96 + H + 78; g.font = 'italic 400 23px Texto,sans-serif'; const texto = J.aprendeu ? quebrar(g, `“${J.aprendeu}”`, W - M * 2) : []; let total = y0; for (let i = 0; i < linhas; i++) total += Math.max(alt(i * 2), alt(i * 2 + 1)) + 22; const delas = rota.map((id, i) => J.fotos?.[id] ? '' : `${i + 1}, ${LUGARES[id].autor} (${LUGARES[id].licenca})`).filter(Boolean);
  g.font = '400 17px Texto,sans-serif'; const fontes = [...quebrar(g, 'Rota simplificada, com datas aproximadas. Relevo: Natural Earth e Terrain Tiles. Feito no jogo Minha Civilização, Jornada 3.', W - M * 2), ...delas.length ? quebrar(g, `Fotos dos lugares hoje, da Wikimedia Commons: ${delas.join('; ')}.`, W - M * 2) : []]; const y1 = total + texto.length * 32 + 22; c.width = W; c.height = y1 + fontes.length * 23 + 14;
  g.fillStyle = '#fdf1da'; g.fillRect(0, 0, W, c.height); g.fillStyle = '#7e2712'; g.font = '800 40px Titulo,sans-serif'; g.fillText(`Mapa digital: ${J.povo}`, M, 62); g.drawImage(mapa, 0, 96, W, H); { let x = M; const y = 96 + H + 38; g.fillStyle = '#7e2712'; g.font = '700 23px Texto,sans-serif'; g.fillText('Legenda', x, y + 8); x += g.measureText('Legenda').width + 26; g.font = '400 22px Texto,sans-serif'; g.fillStyle = '#2a0e10'; climas.forEach((t, i) => { const n = climas3.prever.nomes[t]; g.drawImage(marcas[i], x, y - 20, 40, 40); g.fillText(n, x + 48, y + 8); x += 48 + g.measureText(n).width + 34; }); } let y = y0;
  for (let i = 0; i < rota.length; i++) { const x = M + (i % 2) * (col + M); quadroF(g, imgs[i], x, y, 192, 120); g.fillStyle = '#7e2712'; g.beginPath(); g.arc(x + 20, y + 20, 17, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 20px Titulo,sans-serif'; g.textAlign = 'center'; g.fillText(i + 1, x + 20, y + 27); g.textAlign = 'left'; g.fillStyle = '#2a0e10'; g.font = '700 24px Texto,sans-serif'; g.fillText(paradas[rota[i]].nome, x + 208, y + 20); g.fillStyle = '#7a4a3a'; g.font = '400 19px Texto,sans-serif'; g.fillText(maiuscula(paradas[rota[i]].tempo), x + 208, y + 44); g.fillStyle = '#2a0e10'; g.font = '400 21px Texto,sans-serif'; blocos[i].forEach((l, j) => g.fillText(l, x + 208, y + 72 + j * 27)); if (i % 2 || i === rota.length - 1) y += Math.max(alt(i - i % 2), alt(i - i % 2 + 1)) + 22; }
  g.font = 'italic 400 23px Texto,sans-serif'; g.fillStyle = '#7e2712'; texto.forEach((l, i) => g.fillText(l, M, y + 14 + i * 32)); g.font = '400 17px Texto,sans-serif'; g.fillStyle = '#7a4a3a'; fontes.forEach((l, i) => g.fillText(l, M, y1 + 12 + i * 23)); return c.toDataURL('image/jpeg', .84);
}
export function mapaNaTela(J) { const f = el('figure', null, 'foto'); if (J.mapa) { const i = el('img'); i.src = J.mapa; i.alt = `Mapa digital com a rota: ${J.rota.map(id => paradas[id].nome).join(', ')}.`; f.append(i); } else { f.innerHTML = svgMundo(J.rota, [], null, { px: Math.min(620, innerWidth - 60), limpo: innerWidth < 700 && 1 }); f.append(el('p', J.rota.map((id, i) => `${i + 1}. ${paradas[id].nome}`).join(' · '), 'nota')); } return f; }
export function salvarMapa(J) { const a = el('a', 'Salvar o mapa', 'botao vazio'); a.href = J.mapa; a.download = 'mapa-digital.jpg'; return a; }

// ---------- as partidas de ontem e de hoje: a dupla liga cada motivo a uma imagem. Devolve os erros
export const ligarPartidas = () => new Promise(fim => ui.livre(c => {
  c.classList.add('com-cartoes'); const g = el('div', null, 'cartoes tres-c'), h = el('h2'), r = el('p', '', 'pista'); let erros = 0, i = 0, livre = true; r.setAttribute('role', 'status'); r.hidden = true; const pedir = () => { h.textContent = partidas[i].pedir; narrar(partidas[i].pedir, { anciao: true }); }, dizer = t => { r.textContent = t; r.hidden = false; return falar(t); };
  misturar(partidas).forEach(p => { const b = el('button'), d = el('div', null, 'mini'); d.innerHTML = PARTIDAS[p.id]; b.dataset.id = p.id; b.classList.toggle('grave', !!p.grave); b.append(d, el('span', p.nome)); b.onclick = async () => {
    if (!livre || b.classList.contains('sim')) return; const q = partidas[i]; if (p !== q) { erros++; som.erro(); b.classList.remove('nao'); void b.offsetWidth; b.classList.add('nao'); dizer(q.dica); return; }
    livre = false; q.grave ? som.tambores() : som.acerto(); [...g.children].forEach(x => x.classList.remove('nao')); b.classList.add('sim'); if (++i < partidas.length) { await dizer(q.explicacao); livre = true; r.hidden = true; pedir(); } else { h.remove(); dizer(q.explicacao); const ok = el('button', 'Continuar', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(erros); }; c.append(ok); ok.focus({ preventScroll: true }); }
  }; g.append(b); }); c.append(h, g, r); pedir();
}));

// ---------- fichas e diário
const nossoPovo = J => { const d = el('div', null, 'nossa'); if (J.quantos !== null) d.append(el('b', `População: ${populacao.opcoes[J.quantos][0].toLowerCase()}`)); if (J.relacao !== null) d.append(el('p', `Com o Povo da Costa: ${encontro.relacao.opcoes[J.relacao][0].toLowerCase()}.`)); return d; };
export const diario3 = J => new Promise(fim => ui.livre(c => {
  const p = (t, cl) => c.append(el('p', t, cl)); c.append(el('h2', 'Diário do povo')); if (J.povo) c.append(ui.ficha({ povo: J.povo, simbolo: J.simbolo, regiao: J.regiao, regiaoPorque: J.regiaoPorque })); if (J.quantos !== null || J.relacao !== null) c.append(nossoPovo(J));
  c.append(el('h3', `Por que partir: ${J.lidos.length} de 3 sinais`)); if (J.lidos.length) { const l = el('ul', null, 'vistos'); J.lidos.forEach(i => { const li = el('li'); li.append(el('b', `${sinais3[i].causa}: ${sinais3[i].nome.toLowerCase()}`), el('span', sinais3[i].explicacao)); l.append(li); }); c.append(l); } else p('Sigam a luz até o primeiro sinal.', 'nota');
  if (J.rota.length) c.append(el('h3', 'Mapa digital'), mapaNaTela(J)); c.append(el('h3', 'Colar do conhecimento'), ui.colar(J.contas)); p('Cada conta é um saber que vocês conquistaram.', 'nota'); c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(ui.selos(J.selos)); else p('O primeiro selo desta jornada chega no fim da etapa 1.', 'nota');
  c.append(el('h3', 'Descobertas')); if (!J.album.length) p('Ainda não há nenhuma.', 'nota'); [...J.album].reverse().forEach(id => c.append(ui.carta(id, CARTAS[id]))); const b = el('button', 'Voltar ao jogo', 'cheio'); b.onclick = () => { ui.fecharPainel(); fim(); }; c.append(b);
}));
