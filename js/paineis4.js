// Painéis da Jornada 4: a colheita, os ritmos do mundo, a comparação dos lugares, a planta digital e o diário
import { som } from './som.js';
import { ui } from './interface.js';
import { CARTAS as ANTES } from './paineis3.js';
import { cartas4, espigas, balanca, ritmos, criterios, lugares4, comparar, riscos, PASSOS, pecas4, terrenos, naoDa, montagem, materiais, impactos } from './conteudo4.js';
import { mundoMapa } from './mapa-mundo.js';
import { AREAS, tipoDe, impede, conferir, desenharPlanta, rosaDosVentos, simbolo, SIMBOLOS } from './planta.js';
const { el } = ui, f1 = v => v.toFixed(1), TIPOS = Object.keys(pecas4);
export const CARTAS = { ...ANTES, ...cartas4 };
const tecla = (g, ir) => { g.onclick = ir; g.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; }, status = e => { e.setAttribute('role', 'status'); return e; };
const fechar = (b, fim, v) => { b.onclick = () => { som.toque(); ui.fecharPainel(); fim(v); }; };

// ---------- a colheita: as espigas que seguram os grãos vão para o cesto; as outras se desfazem
const GRAO = 'M0 0q-6-8 0-17 6 9 0 17z';
function espiga(firme, i) {
  const abre = firme ? 13 : 27, G = [[0, -86, 0]]; for (let k = 0; k < 4; k++) for (const l of [-1, 1]) G.push([l * (firme ? 5 : 7.5), -44 - k * 11.5, l * (abre + (firme ? 0 : 6 * ((k + i) % 2)))]);
  return `<g class="espiga" data-i="${i}" role="button" tabindex="0" aria-label="Espiga ${i + 1}" transform="translate(${52 + (i % 4) * 92} ${i < 4 ? 142 : 292})"><rect x="-44" y="-128" width="88" height="146" fill="transparent"/><path d="M0 16Q-3-20 0-84" fill="none" stroke="#b0a04a" stroke-width="4" stroke-linecap="round"/><path d="M0-4q-14-6-22-20 16 2 22 20z" fill="#9aa24c"/><g class="graos">${G.map(([x, y, a], k) => `<g class="grao" style="--k:${k}"><g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-14v-${firme ? 16 : 13}" stroke="#d9b860" stroke-width="1.600"/><path d="${GRAO}" fill="${firme ? '#eebd4e' : '#dba23e'}" stroke="#8a5a1e" stroke-width="1.600"/></g></g>`).join('')}</g></g>`;
}
export async function colherEspigas() {
  const E = espigas; for (const [n, r] of E.rodadas.entries()) await new Promise(fim => ui.livre(c => {
    const firmes = new Set([0, 1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - .5).slice(0, r.firmes)), d = el('div', null, 'trigal'), t = el('div', null, 'mapa-t'), tx = status(el('p', E.pedir)), conta = el('p', `${E.cesto}: 0 de ${r.cesto}`, 'conta-nos'), dica = el('p', E.olhar, 'nota'); let k = 0;
    d.innerHTML = `<svg viewBox="0 0 380 318" role="group" aria-label="Oito espigas de trigo"><rect width="380" height="318" rx="12" fill="#e9c98a"/><path d="M0 146q190-12 380 0v24q-190-10-380 0zM0 296q190-12 380 0v22H0z" fill="#a87443"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => espiga(firmes.has(i), i)).join('')}</svg>`; t.append(el('p', `${E.titulo}: ${n + 1} de ${E.rodadas.length}`, 'nota'), el('h2', r.quando), tx, conta, dica); c.append(d, t);
    d.querySelectorAll('.espiga').forEach(g => tecla(g, () => {
      if (g.classList.contains('foi') || k >= r.cesto) return; const boa = firmes.has(+g.dataset.i); g.classList.add('foi', boa ? 'cesto' : 'cai'); if (!boa) { som.escovar(); tx.textContent = E.caiu; return; }
      k++; som.colher(); tx.textContent = E.ficou; conta.textContent = `${E.cesto}: ${k} de ${r.cesto}`; if (k < r.cesto) return;
      setTimeout(() => { d.querySelectorAll('.espiga').forEach(x => { if (!x.classList.contains('foi') && !firmes.has(+x.dataset.i)) x.classList.add('solta'); }); const b = el('button', n < E.rodadas.length - 1 ? E.semear : E.continuar, 'cheio'); conta.textContent = `${r.firmes} de 8 ${E.conta}`; dica.remove(); tx.textContent = r.fim; fechar(b, fim); t.append(b); som.acerto(); b.focus({ preventScroll: true }); }, 620);
    }));
  }, true));
}

// ---------- ganhos e custos, depois de ouvir as pessoas
export function ganhosECustos(ouvidos) {
  const t = el('table', null, 'quadro ganhos'), h = el('tr'), l = el('tr'); h.append(el('th', 'Ganhos', 'chuva'), el('th', 'Custos', 'seca')); [0, 1].forEach(k => { const d = el('td', null, k ? 'seca' : 'chuva'), u = el('ul'); balanca.pessoas.filter(p => ouvidos.includes(p.quem) && (p.certa === k || p.certa === 2)).forEach(p => u.append(el('li', p.curto))); d.append(u); l.append(d); }); t.append(h, l); return t;
}
export const mostrarGanhos = ouvidos => new Promise(fim => ui.livre(c => { const b = el('button', 'Continuar', 'cheio'); fechar(b, fim); c.append(el('h2', 'Vale a pena ficar?'), ganhosECustos(ouvidos), el('p', 'Quem pergunta só pelos ganhos vê metade da história. O mesmo vale para quem só olha os custos.'), b); }));

// ---------- seis lugares, seis plantas, seis tempos
export const verRitmos = () => new Promise(fim => ui.livre(c => {
  c.classList.add('atlas', 'ritmos'); const M = mundoMapa, L = ritmos.lugares, ids = Object.keys(L), vistos = new Set(), d = el('div', null, 'mapa'), t = el('div', null, 'atlas-t'), h = el('h2', ritmos.titulo), tx = status(el('p', ritmos.pedir)), cx = el('div'), linha = el('div', null, 'tempos'), b = el('button', 'Continuar', 'cheio'); b.disabled = true;
  d.innerHTML = `<svg viewBox="0 0 ${M.largura} ${M.altura}" role="group" aria-label="Mapa do mundo com seis lugares"><rect width="${M.largura}" height="${M.altura}" fill="#86b8c2"/><path d="${M.terra}" fill="#d9c07c" stroke="#b79a58" stroke-width=".8"/>${ids.map(id => { const [x, y] = M.ponto(L[id].lon, L[id].lat); return `<g class="lugar" data-id="${id}" role="button" tabindex="0" aria-label="${L[id].nome}" transform="translate(${f1(x)} ${f1(y)})"><circle r="${/sudao|crescente/.test(id) ? 42 : 62}" fill="transparent"/><circle class="onda" r="15"/><circle class="b" r="14"/></g>`; }).join('')}</svg>`;
  const marcas = Object.fromEntries(ids.map((id, i) => { const m = el('div', null, 'tempo-m' + ({ amazonia: ' baixo', china: ' baixo dir' }[id] || '')); m.style.left = `${(12 - L[id].anos) / 12 * 100}%`; m.append(el('b', L[id].planta), el('i')); m.style.visibility = 'hidden'; linha.append(m); return [id, m]; })); [['0', '12 mil anos atrás', 'ini'], ['100%', 'Hoje', 'fim']].forEach(([x, s, k]) => { const e = el('span', s, k); linha.append(e); });
  cx.append(h, tx, el('p', ritmos.aviso, 'nota')); t.append(cx, b); c.append(d, linha, t); fechar(b, fim);
  d.querySelectorAll('.lugar').forEach(g => tecla(g, () => { const id = g.dataset.id, q = L[id]; som.conta(); vistos.add(id); d.querySelectorAll('.lugar').forEach(x => x.classList.toggle('sel', x === g)); g.classList.add('visto'); ids.forEach(i => marcas[i].classList.toggle('atual', i === id)); marcas[id].style.visibility = ''; h.textContent = `${q.nome}, há cerca de ${q.anos} mil anos`; tx.textContent = q.texto; if (vistos.size === ids.length) { b.disabled = false; } else b.textContent = `${vistos.size} de ${ids.length}`; if (vistos.size === ids.length) b.textContent = 'Continuar'; }));
  b.textContent = `0 de ${ids.length}`;
}, true));

// ---------- os dois lugares, lado a lado
export function tabelaLugares(so = null) { const t = el('table', null, 'quadro lugares4'), h = el('tr'), ids = so ? [so] : Object.keys(lugares4); h.append(el('th', ''), ...ids.map(k => el('th', lugares4[k].nome, k === 'varzea' ? 'chuva' : 'seca'))); t.append(h); Object.entries(criterios).forEach(([k, nome]) => { const l = el('tr'); l.append(el('th', nome), ...ids.map(i => el('td', lugares4[i].tabela[k], i === 'varzea' ? 'chuva' : 'seca'))); t.append(l); }); return t; }
export const compararLugares = () => new Promise(fim => { let n = 0, erros = 0; ui.livre(c => {
  const t = el('div', null, 'mapa-t'), Q = comparar.perguntas, novo = () => { const q = Q[n], g = el('div', null, 'opcoes duas'), r = status(el('div', null, 'resposta')); t.replaceChildren(el('p', `${comparar.titulo}: ${n + 1} de ${Q.length}`, 'nota'), el('h2', q.p), g, r);
    Object.keys(lugares4).forEach(k => { const b = el('button', lugares4[k].nome, k === 'varzea' ? 'chuva' : 'seca'); b.onclick = () => { if (k !== q.r) { erros++; som.erro(); b.disabled = true; r.replaceChildren(el('p', comparar.errado, 'tente')); return; } som.acerto(); [...g.children].forEach(x => { if (x !== b) x.remove(); }); b.disabled = true; b.style.opacity = 1; g.classList.remove('duas'); const ok = el('button', n + 1 < Q.length ? 'Próxima' : 'Continuar', 'cheio'); r.replaceChildren(el('h3', comparar.certo, 'certo'), el('p', q.porque)); ok.onclick = () => { som.toque(); if (++n < Q.length) return novo(); ui.fecharPainel(); fim(erros); }; t.append(ok); ok.focus({ preventScroll: true }); }; g.append(b); }); };
  c.append(tabelaLugares(), t); novo();
}, true); });

// cada lugar visto de cima; devolve o nome do lugar escolhido
export const escolherLugar = () => new Promise(fim => ui.livre(c => { const g = el('div', null, 'dois-lugares'); Object.entries(lugares4).forEach(([k, q]) => { const b = el('button'); b.innerHTML = desenharPlanta(k, [], { norte: null }).replace('role="group" aria-label="Planta da comunidade, vista de cima"', 'aria-hidden="true"').replace('0 0 540 450', '0 0 540 420'); b.append(el('span', q.botao)); b.dataset.k = k; b.onclick = () => { som.toque(); fim(k); }; g.append(b); }); c.append(el('p', comparar.sobre, 'nota'), el('h2', comparar.escolher), g); }));

// ---------- a planta digital: legenda, orientação e peças
export const fazerLegenda = (terra, escolhidos) => new Promise(fim => ui.livre(c => {
  const L = montagem.legenda, S = { ...Object.fromEntries(TIPOS.map(t => [t, 0])), ...escolhidos }, d = el('div', null, 'mapa-t'), t = el('div', null, 'legendas'), av = status(el('p', L.texto)), b = el('button', L.botao, 'cheio');
  TIPOS.forEach(k => { const f = el('fieldset'); f.append(el('legend', pecas4[k].nome)); SIMBOLOS[k].forEach((_, i) => { const x = el('button'); x.innerHTML = simbolo(k, i, 38); x.setAttribute('aria-label', `${pecas4[k].nome}, símbolo ${i + 1}`); x.setAttribute('aria-pressed', S[k] === i); x.onclick = () => { som.toque(); S[k] = i; [...f.querySelectorAll('button')].forEach((y, j) => y.setAttribute('aria-pressed', j === i)); av.textContent = L.texto; av.className = ''; }; f.append(x); }); t.append(f); });
  b.onclick = () => { if (S.casa === 2 && S.curral === 2) { som.erro(); av.textContent = L.parecidos; av.className = 'pista'; av.scrollIntoView({ block: 'nearest' }); return; } som.acerto(); ui.fecharPainel(); fim(S); }; d.append(el('p', montagem.titulo, 'nota'), el('h2', L.titulo), av, b); c.append(d, t);
}, true));
export const acharNorte = terra => new Promise(fim => ui.livre(c => {
  const N = montagem.norte, d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t'), av = status(el('p', N.texto[terra])), g = el('div', null, 'opcoes duas'), b = el('button', N.botao, 'cheio'); let a = [90, 180, 270][Math.floor(Math.random() * 3)], erros = 0;
  d.innerHTML = desenharPlanta(terra, [], { norte: null, sol: true }).replace('</svg>', `<g transform="translate(270 210) scale(3)">${rosaDosVentos(0, 0, a, 28)}</g></svg>`); const rosa = d.querySelector('.rosa'); [['Girar para a esquerda', -90], ['Girar para a direita', 90]].forEach(([n, v]) => { const x = el('button', v < 0 ? '↺' : '↻', 'gira'); x.setAttribute('aria-label', n); x.onclick = () => { a += v; som.passo(); rosa.style.transform = `rotate(${a}deg)`; }; g.append(x); });
  b.onclick = () => { if ((a % 360 + 360) % 360) { erros++; som.erro(); av.textContent = N.dica; av.className = 'pista'; return; } som.acerto(); av.textContent = N.certo; av.className = 'pista'; g.remove(); b.textContent = 'Continuar'; fechar(b, fim, erros); }; t.append(el('p', montagem.titulo, 'nota'), el('h2', N.titulo), av, g, b); c.append(d, t);
}, true));
// a dupla põe e tira peças até a planta funcionar; "guardar" é chamado a cada mudança
export const montarPlanta = (J, guardar) => new Promise(fim => ui.livre(c => {
  const terra = J.terra, P = J.pecas, d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t planta-t'), g = el('div', null, 'fichas'), av = status(el('p', null, 'guia')), ok = el('button', montagem.conferir, 'cheio'), quantos = k => P.filter(p => p.t === k).length, falta = k => pecas4[k].n - quantos(k), proxima = () => TIPOS.find(k => falta(k) > 0) || null;
  let sel = proxima(), avisos = [], foco = null; const guia = () => sel ? pecas4[sel].guia[terra] : 'Está tudo no lugar. Toquem em uma peça para tirar, ou confiram a planta.';
  const desenhar = () => { d.innerHTML = desenharPlanta(terra, P, { simbolos: J.simbolos, avisos, tocar: true }); d.querySelectorAll('.quadrado').forEach(q => tecla(q, () => tocar(+q.dataset.c, +q.dataset.l))); if (foco) d.querySelector(`[data-c="${foco[0]}"][data-l="${foco[1]}"]`)?.focus({ preventScroll: true }); fichas(); ok.disabled = !!proxima(); };
  const fichas = () => { g.replaceChildren(...TIPOS.map(k => { const b = el('button'); b.innerHTML = simbolo(k, J.simbolos[k] ?? 0, 30); b.append(el('span', pecas4[k].n > 1 ? pecas4[k].plural : pecas4[k].nome), el('b', falta(k) ? `${quantos(k)}/${pecas4[k].n}` : '✓')); b.setAttribute('aria-pressed', sel === k); b.title = pecas4[k].nome; b.dataset.k = k; b.onclick = () => { som.toque(); if (!falta(k)) { av.textContent = naoDa.cheio; return; } sel = k; av.textContent = guia(); av.className = 'guia'; fichas(); }; return b; })); };
  const tocar = (col, l) => {
    foco = document.activeElement?.classList.contains('quadrado') ? [col, l] : null; const i = P.findIndex(p => p.c === col && p.l === l); avisos = []; av.className = 'guia';
    if (i >= 0) { const [p] = P.splice(i, 1); som.toque(); sel = p.t; av.textContent = `${pecas4[p.t].nome} fora da planta. ${guia()}`; guardar(); return desenhar(); }
    if (!sel) { av.textContent = naoDa.cheio; return; } const nao = impede(terra, sel, col, l); if (nao) { som.erro(); av.textContent = nao; av.className = 'guia tente'; return; }
    P.push({ t: sel, c: col, l }); som.colher(); const onde = terrenos[tipoDe(terra, col, l)].toLowerCase(), nome = pecas4[sel].nome; if (!falta(sel)) sel = proxima(); av.replaceChildren(el('b', `${nome}: ${onde}. `), guia()); guardar(); desenhar();
  };
  ok.onclick = () => { const r = conferir(terra, P), bom = r.every(x => x.ok), ruins = r.flatMap(x => x.onde); J.conferidas = (J.conferidas || 0) + 1; bom ? som.acerto() : som.erro(); avisos = ruins; sel = null; desenhar(); d.querySelectorAll('.quadrado').forEach(q => { q.onclick = q.onkeydown = null; });
    const l = el('ul', null, 'conferir'); r.forEach(x => l.append(el('li', `${x.ok ? '✓' : '✗'} ${x.texto}`, x.ok ? 'feita' : 'falta'))); const b = el('button', bom ? montagem.usar : montagem.ajustar, 'cheio'); t.replaceChildren(el('h2', bom ? montagem.ok : montagem.falta, bom ? 'certo' : 'tente'), l, b); if (bom) { const m = el('button', montagem.ajustar, 'vazio'); m.onclick = voltar; t.append(m); fechar(b, fim); } else b.onclick = voltar; c.scrollTop = 0; b.focus({ preventScroll: true }); };
  const voltar = () => { som.toque(); sel = null; av.textContent = avisos.length ? 'Toquem em uma peça para tirar. Depois, escolham outro quadrado.' : guia(); av.className = 'guia'; montar(); desenhar(); c.scrollTop = 0; }, montar = () => t.replaceChildren(el('p', `${montagem.titulo}. ${montagem.escala}`, 'nota'), av, g, ok);
  av.textContent = guia(); c.classList.add('com-planta'); c.append(d, t); montar(); desenhar();
}, true));
// a casa usa o que o lugar oferece; couro serve para quem viaja, e a pergunta volta
export async function escolherMaterial(terra) {
  const fora = [], ids = Object.keys(materiais.opcoes); while (true) { const id = ids[await ui.escolher(materiais.pergunta, Object.values(materiais.opcoes), { sobre: materiais.sobre, fora })], [t, x] = materiais.resposta[terra][id]; await ui.retorno(id !== 'couro', t, x, id === 'couro' ? 'Escolher outro' : 'Construir'); if (id !== 'couro') return id; fora.push(ids.indexOf(id)); }
}

// ---------- a imagem da planta, para salvar e mostrar
const quebrar = (g, txt, larg) => { const l = []; let a = ''; for (const w of txt.split(' ')) { const b = a ? a + ' ' + w : w; if (g.measureText(b).width > larg && a) { l.push(a); a = w; } else a = b; } l.push(a); return l; };
const imagem = svg => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('imagem da planta')); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
const CHAO = { varzea: [['r', 'Rio'], ['f', 'Terra escura e fértil'], ['b', 'Parte que alaga na cheia'], ['t', 'Terra firme'], ['a', 'Mata'], ['p', 'Pedras']], encosta: [['n', 'Nascente'], ['f', 'Terra escura e fértil'], ['s', 'Sulco da chuva'], ['i', 'Terreno inclinado'], ['t', 'Terra firme'], ['a', 'Mata'], ['p', 'Pedras']] };
// um quadrado de exemplo de cada tipo de chão, recortado da própria planta
const amostra = (terra, t) => { let q = null; AREAS[terra].mapa.forEach((l, j) => [...l].forEach((v, i) => { if (v === t && !q) q = [i, j]; })); return desenharPlanta(terra, [], { norte: null }).replace('viewBox="0 0 540 450"', `width="104" height="104" viewBox="${q[0] * 60 + 2} ${q[1] * 60 + 2} 56 56"`); };
export async function comporPlanta(J) {
  await Promise.all([document.fonts.load('800 30px Titulo'), document.fonts.load('400 24px Texto'), document.fonts.load('700 24px Texto')]).catch(() => {});
  const W = 1200, M = 40, L = 790, A = L * 450 / 540, x0 = M + L + 34, c = document.createElement('canvas'), g = c.getContext('2d'), chao = CHAO[J.terra], [mapa, simb, am] = await Promise.all([imagem(desenharPlanta(J.terra, J.pecas, { simbolos: J.simbolos }).replace('<svg ', `<svg width="${L * 2}" height="${A * 2}" `)), Promise.all(TIPOS.map(t => imagem(simbolo(t, J.simbolos[t] ?? 0, 96).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')))), Promise.all(chao.map(([t]) => imagem(amostra(J.terra, t))))]);
  g.font = '400 25px Texto,sans-serif'; const porque = quebrar(g, J.justifica || lugares4[J.terra].motivos[J.ficar ?? 0] + '.', W - M * 2), H = 96 + A + 34 + 36 + porque.length * 34 + 62; c.width = W; c.height = H; g.fillStyle = '#fdf1da'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#7e2712'; g.font = '800 40px Titulo,sans-serif'; g.fillText(`Planta da comunidade: ${J.povo}`, M, 62); g.drawImage(mapa, M, 96, L, A); let y = 122; const titulo = s => { g.fillStyle = '#7e2712'; g.font = '800 25px Titulo,sans-serif'; g.fillText(s, x0, y); y += 14; }, item = (im, s, k) => { g.drawImage(im, x0, y, k, k); g.fillStyle = '#2a0e10'; g.font = '400 23px Texto,sans-serif'; g.fillText(s, x0 + k + 14, y + k / 2 + 8); y += k + 9; };
  titulo('Legenda'); TIPOS.forEach((t, i) => item(simb[i], pecas4[t].n > 1 ? pecas4[t].plural : pecas4[t].nome, 44)); y += 26; titulo('O lugar'); chao.forEach(([, s], i) => item(am[i], s, 32)); y += 26; titulo('Escala'); g.fillStyle = '#2a0e10'; g.font = '400 23px Texto,sans-serif'; g.fillText(montagem.escala, x0, y + 16);
  y = 96 + A + 34; g.fillStyle = '#7e2712'; g.font = '800 27px Titulo,sans-serif'; g.fillText(`${montagem.justificar} (${lugares4[J.terra].nome})`, M, y + 10); g.fillStyle = '#2a0e10'; g.font = '400 25px Texto,sans-serif'; porque.forEach((l, i) => g.fillText(l, M, y + 48 + i * 34));
  g.font = '400 18px Texto,sans-serif'; g.fillStyle = '#7a4a3a'; g.fillText(`Casas de ${materiais.opcoes[J.material]?.toLowerCase() || 'barro e palha'}. Feito no jogo Minha Civilização, Jornada 4.`, M, H - 22); return c.toDataURL('image/jpeg', .86);
}
export function plantaNaTela(J) { const f = el('figure', null, 'foto'); if (J.planta) { const i = el('img'); i.src = J.planta; i.alt = `Planta da comunidade na ${lugares4[J.terra].nome.toLowerCase()}, com legenda, escala e norte. ${J.justifica}`; f.append(i); } else { f.innerHTML = desenharPlanta(J.terra, J.pecas, { simbolos: J.simbolos }); if (J.justifica) f.append(el('p', J.justifica, 'nota')); } return f; }
export function salvarPlanta(J) { const a = el('a', 'Salvar a planta', 'botao vazio'); a.href = J.planta; a.download = 'planta-da-comunidade.jpg'; return a; }
export const mostrarPlanta = J => new Promise(fim => ui.livre(c => { const b = el('button', 'Continuar', 'cheio'); fechar(b, fim); c.append(el('h2', 'A planta da comunidade está pronta!', 'certo'), plantaNaTela(J), el('p', 'Quem abrir esta imagem sabe o que há no lugar, para que lado fica o norte e qual é a distância.', 'nota')); if (J.planta) c.append(salvarPlanta(J)); c.append(b); som.acerto(); }));

// ---------- o que o povo combinou, ficha e diário
export const combinados = J => { const l = el('ul', null, 'vistos'); Object.entries(J.combinados).forEach(([k, i]) => { const [t, x] = impactos[k].opcoesCuidado[i], li = el('li'); li.append(el('b', t), el('span', x)); l.append(li); }); return l; };
export const mostrarCombinados = J => new Promise(fim => ui.livre(c => { const b = el('button', 'Continuar', 'cheio'), f = el('div', null, 'titulo-selo'), t = el('div'); fechar(b, fim); t.append(el('p', 'Um selo novo', 'nota'), el('h2', 'O que o povo combinou', 'certo')); f.append(t, ui.selos(['ambiente'], true)); c.append(f, combinados(J), b); som.acerto(); }));
export const nossoLugar = J => { const d = el('div', null, 'nossa'), q = lugares4[J.terra]; d.append(el('b', `Onde ficamos: ${q.nome.toLowerCase()}`)); if (J.ficar !== null) d.append(el('p', `${q.motivos[J.ficar]}.`)); d.append(el('p', `Para lidar com o risco: ${riscos[J.terra].curto[0].toLowerCase()}${riscos[J.terra].curto.slice(1)}`)); if (J.material) d.append(el('p', `Casas de ${materiais.opcoes[J.material].toLowerCase()}.`)); return d; };
export const diario4 = J => new Promise(fim => ui.livre(c => {
  const p = (t, cl) => c.append(el('p', t, cl)); c.append(el('h2', 'Diário do povo')); if (J.povo) c.append(ui.ficha({ povo: J.povo, simbolo: J.simbolo, regiao: J.regiao, regiaoPorque: J.regiaoPorque })); if (J.terra) c.append(nossoLugar(J));
  c.append(el('h3', `Ganhos e custos: ${J.ouvidos.length} de ${balanca.pessoas.length} pessoas ouvidas`)); J.ouvidos.length ? c.append(ganhosECustos(J.ouvidos)) : p('Na etapa 2, vocês vão ouvir o que o grupo pensa.', 'nota');
  if (J.visitados.length) c.append(el('h3', 'Os lugares visitados'), J.visitados.length > 1 ? tabelaLugares() : tabelaLugares(J.visitados[0])); if (J.material) c.append(el('h3', 'Planta da comunidade'), plantaNaTela(J)); if (Object.keys(J.combinados).length) c.append(el('h3', 'O que o povo combinou'), combinados(J));
  c.append(el('h3', 'Colar do conhecimento'), ui.colar(J.contas)); p('Cada conta é um saber que vocês mostraram ao ancião.', 'nota'); c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(ui.selos(J.selos)); else p('O primeiro selo desta jornada chega no fim da etapa 3.', 'nota');
  c.append(el('h3', 'Descobertas')); if (!J.album.length) p('Ainda não há nenhuma.', 'nota'); [...J.album].reverse().forEach(id => c.append(ui.carta(id, CARTAS[id]))); const b = el('button', 'Voltar ao jogo', 'cheio'); fechar(b, fim); c.append(b);
}));
export const passosReais = n => n * PASSOS;
