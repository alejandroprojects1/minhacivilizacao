// Etapa 2 da Jornada 6: o caminho puxado com o dedo sobre o relevo, os marcos de pedra, o poço ou o canal e a canoa
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { J, cena, voar, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { animar, circulos, acharNaCena, repetir, bandeja, escolherComCalma } from './nacena.js';
import { criarBuraco } from './motivos.js';
import { PARTIDA, BREJO, SECO, RAMPA, avaliar, caminhoBom, passos, noMapa, doMapa, desenharRelevo, desenharPerfil, QUADRO } from './caminho.js';
import { desenho6 } from './desenhos6.js';
import { aguaTurva } from './protecao.js';
import { traco, canal } from './conteudo6.js';

const { el } = ui, dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), NS = 'http://www.w3.org/2000/svg', foco = b => b.focus({ preventScroll: true }), pausa = ms => espera(J.suave ? 60 : ms);
const guiar = (av, t, cl = '') => { av.textContent = t; av.className = 'guia ' + cl; }, noDesenho = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; };

// some sem mudar o tamanho do painel: assim o mapa não anda debaixo do dedo
const sumir = (e, v) => { e.style.visibility = v ? 'hidden' : ''; };
// ---------- o caminho cresce atrás do dedo e para onde não dá para passar
const PASSO = .5, bom = (l, obst, E) => caminhoBom(avaliar(l, obst, E));
// guarda só os pontos que fazem falta, sem mudar o desenho da dupla
export function enxugar(P, obst, E) {
  let l = [4, 2, 1].map(n => P.filter((_, i) => i % n === 0 || i === P.length - 1)).find(q => bom(q, obst, E)) || P; const perto = q => { const c = passos(q); return P.every(p => c.some(x => dist(p, x) < .8)); };
  if (bom(l, obst, E)) for (let k = 0; k < 2; k++) for (let i = 1; i < l.length - 1; i++) { const q = l.filter((_, j) => j !== i); if (bom(q, obst, E) && perto(q)) { l = q; i--; } } return l.map(p => ({ x: +p.x.toFixed(2), z: +p.z.toFixed(2) }));
}
export const tracarNoMapa = (terra, { entrada: E, obst, pecas, boa }) => new Promise(fim => ui.livre(c => {
  const Q = traco, d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t planta-t'), av = el('p', Q.guia, 'guia'), lado = el('div'), med = el('p', null, 'conta-v'), g = el('div', null, 'fer'), idb = el('button', Q.ideia), lim = el('button', Q.limpar), b = el('button', Q.usar, 'cheio'), reta = dist(PARTIDA, E); av.setAttribute('role', 'status');
  let P = [{ ...PARTIDA }], puxa = false, erros = 0, preso = null, pronto = null, pede = false; sumir(idb, true); sumir(lim, true); b.disabled = true;
  d.innerHTML = desenharRelevo(terra, { pecas, obstaculos: obst, entrada: E, rotulo: Q.teclas }); const s = d.firstChild, G = document.createElementNS(NS, 'g'); s.style.touchAction = 'none'; s.append(G); s.classList.add('com-dedo');
  const linha = l => l.map((p, i) => { const q = noMapa(terra, p); return `${i ? 'L' : 'M'}${q.u.toFixed(1)} ${q.v.toFixed(1)}`; }).join(''), ponta = () => P.at(-1); let dica = '';
  const desenhar = () => { pede = false; const q = noMapa(terra, ponta()), x = preso && noMapa(terra, preso), k = P.length > 1 ? linha(P) : '';
    G.innerHTML = `${dica}${k ? `<path d="${k}" fill="none" stroke="#fdf1da" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${k}" fill="none" stroke="${pronto ? '#2f7a3c' : '#a5341a'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${x ? `<path class="erro" d="M${x.u - 10} ${x.v - 10}l20 20M${x.u + 10} ${x.v - 10}l-20 20" stroke="#fdf1da" stroke-width="10" stroke-linecap="round"/><path class="erro" d="M${x.u - 10} ${x.v - 10}l20 20M${x.u + 10} ${x.v - 10}l-20 20" stroke="#c8281a" stroke-width="5" stroke-linecap="round"/>` : ''}${pronto ? '' : `<circle class="ponta-m" cx="${q.u}" cy="${q.v}" r="17" fill="#ffd98a" stroke="#43170d" stroke-width="4"/><path d="M${q.u - 8} ${q.v}h16M${q.u} ${q.v - 8}v16" stroke="#43170d" stroke-width="3.500" stroke-linecap="round"/>`}`;
    const a = avaliar(P.length > 1 ? P : [P[0], { x: P[0].x + .1, z: P[0].z }], obst, E); lado.innerHTML = desenharPerfil(terra, a, true); med.textContent = Q.medida.replace('{m}', Math.round((P.length - 1) * PASSO)); sumir(lim, P.length < 2 || pronto); };
  const pedir = () => { if (!pede) { pede = true; requestAnimationFrame(desenhar); } };
  // tenta avançar meio metro; devolve o motivo de não dar, ou vazio. Só o pedaço novo é conferido: o caminho inteiro é conferido na chegada
  const duros = obst.filter(o => o.r > 0), tentar = q => { const [x0, x1, z0, z1] = QUADRO[terra]; if (q.x < x0 + .6 || q.x > x1 - .6 || q.z > z0 - .6 || q.z < z1 + .6) return 'fora'; const u = P[Math.max(0, P.length - 4)], longe = dist(q, PARTIDA); return longe >= 3 && duros.some(o => dist(o, q) < o.r + .55) ? 'pedra' : longe > SECO && altura(q.x, q.z) < BREJO ? 'brejo' : dist(q, u) > .9 && Math.abs(altura(q.x, q.z) - altura(u.x, u.z)) / dist(q, u) > RAMPA ? 'ladeira' : P.length * PASSO > reta * 1.68 ? 'longo' : ''; };
  const ate = m => {
    if (pronto) return; for (let n = 0; n < 90 && dist(ponta(), m) > PASSO * .9; n++) {
      const p = ponta(), a = Math.atan2(m.z - p.z, m.x - p.x); let foi = false, motivo = ''; for (const g of [0, .4, -.4, .75, -.75]) { const q = { x: p.x + Math.cos(a + g) * PASSO, z: p.z + Math.sin(a + g) * PASSO }, r = tentar(q); if (!g) motivo = r; if (!r) { P.push(q); foi = true; break; } if (r === 'longo') break; }
      if (!foi) { if (motivo && motivo !== 'fora') { if (!preso) { erros++; som.erro(); guiar(av, Q[motivo], 'tente'); if (erros > 2) sumir(idb, false); } preso = { x: p.x + Math.cos(a) * 1.3, z: p.z + Math.sin(a) * 1.3 }; } break; }
      if (preso) { preso = null; guiar(av, Q.mais); } if (n % 3 === 0) som.pincel(); if (dist(ponta(), E) < 1.05) { chegou(); break; }
    } pedir();
  };
  const chegou = () => { const l = enxugar([...P, { x: E.x, z: E.z }], obst, E); if (!bom(l, obst, E)) return recuar(avaliar(l, obst, E).trechos.find(q => q.tipo)); P = passos(l); pronto = l; preso = null; puxa = false; som.acerto(); som.tambores(); guiar(av, Q.ok, 'certo'); b.disabled = false; sumir(idb, true); foco(b); };
  // na chegada, um pedaço ainda passa rente demais: o caminho volta até antes dele, com o motivo à vista
  const recuar = q => { const i = q ? P.findIndex(p => dist(p, q) < 1.2) : P.length - 5; P.length = Math.max(1, i > 1 ? i - 1 : P.length - 5); preso = q ? { x: q.x, z: q.z } : null; puxa = false; som.erro(); guiar(av, Q[q?.tipo] || Q.mais, 'tente'); };
  // voltar com o dedo por cima do caminho apaga o fim dele
  const voltar = m => { const i = P.findIndex((p, k) => k < P.length - 4 && dist(p, m) < .75); if (i >= 0) { P.length = i + 1; preso = null; guiar(av, Q.mais); pedir(); } };
  s.onpointerdown = e => { if (pronto) return; e.preventDefault(); const m = doMapa(terra, ...noDesenho(s, e)); let i = -1, m0 = 2.6; P.forEach((p, k) => { const x = dist(p, m) - (k === P.length - 1 ? .9 : 0); if (x < m0) { m0 = x; i = k; } }); if (i < 0) { guiar(av, P.length > 1 ? Q.mais : Q.guia, 'tente'); return; } s.setPointerCapture(e.pointerId); P.length = i + 1; preso = null; puxa = true; som.toque(); pedir(); };
  s.onpointermove = e => { if (!puxa) return; const m = doMapa(terra, ...noDesenho(s, e)); voltar(m); ate(m); }; s.onpointerup = s.onpointercancel = () => { puxa = false; };
  s.onkeydown = e => { const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, 1], ArrowRight: [0, -1] }[e.key]; if (m) { e.preventDefault(); ate({ x: ponta().x + m[0], z: ponta().z + m[1] }); } else if (e.key === 'Backspace') { e.preventDefault(); if (P.length > 1 && !pronto) { P.length = Math.max(1, P.length - 3); preso = null; pedir(); } } };
  lim.onclick = () => { som.toque(); P = [{ ...PARTIDA }]; preso = null; guiar(av, Q.guia); desenhar(); }; idb.onclick = () => { som.toque(); dica = `<path d="${linha(passos(boa))}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 17"/>`; guiar(av, Q.verIdeia); sumir(idb, true); desenhar(); };
  b.onclick = () => { som.toque(); ui.fecharPainel(); fim(pronto); }; g.append(idb, lim); c.classList.add('com-planta', 'com-relevo'); t.append(el('h2', Q.titulo), av, el('p', Q.legenda[terra], 'nota leg-r'), lado, med, g, b); c.append(d, t); desenhar(); foco(s);
}, true));

// ---------- o poço: cavar em um lugar mostra a água que ele dá
export async function cavarPoco(Q, { contar, camp, lugares, deCima, mirante, sombra, clima }) {
  camp.construirAgua('varzea'); const G = camp.grupos.agua, W = G.children[0], onde = lugares(); G.visible = false; await voar(...deCima(onde), 1.4); contar(Q.pede); const P = bandeja([], () => {}, { texto: Q.pede });
  const feito = await new Promise(ok => {
    const R = circulos(Object.entries(Q.lugares).map(([id, [nome]]) => ({ id, p: [onde[id].x, altura(onde[id].x, onde[id].z) + .3, onde[id].z], rotulo: nome, aberto: true, icone: desenho6(id) })), async id => {
      const o = onde[id], certo = id === 'firme'; R.raiz.hidden = P.raiz.hidden = true; som.toque(); await voar(...mirante(o, { D: 3.5, h: 2.3, alto: .05, giro: 3 }), 1.2); const B = criarBuraco(o);
      await repetir(Q.gesto, 3, async n => { som.bater(); som.escovar(); const de = B.g.scale.x, k1 = .4 + .2 * (n + 1); await animar(260, k => { const e = de + (k1 - de) * k; B.g.scale.set(e, .4 + .6 * e, e); }); });
      B.agua.material.color.set(id === 'curral' ? '#6b5a2c' : certo ? '#3f8ea3' : '#6b5137'); som.agua(); await animar(900, k => { B.agua.material.opacity = .92 * k; B.agua.scale.setScalar(1 + .5 * k); });
      if (certo) { som.acerto(); await contar(Q.lugares[id][1]); B.fim(); G.visible = true; for (let i = 0; i < 3; i++) setTimeout(som.bater, i * 200); await animar(800, k => W.scale.set(1, Math.max(.01, k), 1)); sombra(); R.fim(); return ok(id); }
      // o rio cobre o poço, ou o esterco escorre até ele
      som.erro(); contar(Q.lugares[id][1]); let limpa;
      if (id === 'rio') { const w = aguaTurva({ x: o.x, z: o.z - 7, larg: 46, fundo: 21, y0: altura(o.x, o.z - 1) - .25, y1: altura(o.x, o.z) + .24 }), t0 = performance.now(); let vivo = true; clima(.85, .5); som.agua(); (function sobe() { if (!vivo) return; const k = Math.min(1, (performance.now() - t0) / 2400); w.ver(k * k * (3 - 2 * k)); requestAnimationFrame(sobe); })(); await espera(J.suave ? 400 : 2400); limpa = () => { vivo = false; w.fim(); }; }
      else { const m = new T.Mesh(new T.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ color: '#59601f', transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8 })), u = Math.atan2(camp.curral.x - o.x, camp.curral.z - o.z); m.renderOrder = 4; cena.add(m); await animar(1900, k => { const e = 1.9 * (1 - k); m.position.set(o.x + Math.sin(u) * e, altura(o.x + Math.sin(u) * e, o.z + Math.cos(u) * e) + .06, o.z + Math.cos(u) * e); m.scale.setScalar(.34 + .16 * k); m.material.opacity = .85 * Math.min(1, k * 3); }); limpa = () => { cena.remove(m); m.geometry.dispose(); m.material.dispose(); }; }
      await pausa(1700); await contar(Q.outro); clima(.85); limpa(); B.fim(); R.marcar(id, false); await voar(...deCima(onde), 1.1); R.raiz.hidden = P.raiz.hidden = false;
    });
  }); P.fim(); return feito;
}

// ---------- o canal: a água segue o dedo, e só desce
const CABRA = '<path d="M2 24v-9q0-4 5-4h9l4-6 6 1 1 5-5 3v10h-3v-7H9v7H6v-5z" fill="#5a4632"/><path d="M21 5q-4-4-7-3M24 5q0-4 3-5" fill="none" stroke="#5a4632" stroke-width="2"/>';
export const puxarAgua = () => new Promise(fim => ui.livre(c => {
  const Q = canal, H = Q.alturas, num = v => +String(v).replace(/\D/g, ''), tipo = v => String(v).replace(/\d/g, ''), C = 5, R = 4, K = 72, d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t planta-t'), av = el('p', Q.guia, 'guia'), volta = el('button', Q.voltar), b = el('button', Q.botao, 'cheio'), rota = [[0, 0]]; let livre = true, puxa = false, ult = '0,0'; av.setAttribute('role', 'status'); b.hidden = true;
  const cor = h => ['#cfe0a6', '#d3d79a', '#d9cf8d', '#dcc283', '#d9b276', '#cfa069', '#c18d5a', '#b27b4c'][Math.min(7, Math.floor((h - 2) / 1.35))], cel = (i, j) => [i * K + K / 2, j * K + K / 2];
  d.innerHTML = `<svg xmlns="${NS}" viewBox="0 0 ${C * K} ${R * K}" font-family="Texto,Arial,Helvetica,sans-serif" role="group" aria-label="Alturas do terreno entre a nascente e o tanque" style="touch-action:none"><rect width="${C * K}" height="${R * K}" fill="#8a6238"/>${H.map((l, j) => l.map((v, i) => { const [x, y] = cel(i, j), k = tipo(v); return `<g class="celula" data-i="${i}" data-j="${j}" role="button" tabindex="0" aria-label="Linha ${j + 1}, coluna ${i + 1}: ${{ N: 'nascente, ', C: 'curral, ', T: 'tanque, ' }[k] || ''}altura ${num(v)}"><rect x="${i * K + 2}" y="${j * K + 2}" width="${K - 4}" height="${K - 4}" rx="7" fill="${cor(num(v))}"/>${k === 'T' ? `<circle cx="${x}" cy="${y}" r="29" fill="#8d8072"/><circle class="tanque-c" cx="${x}" cy="${y}" r="21" fill="#5a4632"/>` : ''}${k === 'C' ? `<g transform="translate(${x - 14} ${y - 6})">${CABRA}</g>` : ''}</g>`; }).join('')).join('')}<g class="agua-c" pointer-events="none"></g><g pointer-events="none">${H.flatMap((l, j) => l.map((v, i) => { const [x, y] = cel(i, j), k = tipo(v) === 'C'; return `<text x="${x + (k ? 20 : 0)}" y="${y + (k ? 28 : 9)}" text-anchor="middle" font-size="26" font-weight="800" fill="#2a0e10" stroke="#fdf1da" stroke-width="5" paint-order="stroke">${num(v)}</text>`; })).join('')}</g></svg>`;
  const s = d.firstChild, A = s.querySelector('.agua-c'), desenhar = () => { const p = rota.map(([i, j], n) => `${n ? 'L' : 'M'}${cel(i, j).join(' ')}`).join(''), [x, y] = cel(...rota.at(-1)); A.innerHTML = `<path d="${p}" fill="none" stroke="#5b3a26" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${p}" fill="none" stroke="#4fb3cf" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>${livre ? `<circle class="ponta-m" cx="${x}" cy="${y}" r="21" fill="#4fb3cf" stroke="#fdf1da" stroke-width="5"/>` : ''}`; if (!livre) s.querySelector('.tanque-c').setAttribute('fill', '#4fb3cf'); volta.disabled = rota.length < 2 || !livre; };
  const viz = ([i, j]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [i + a, j + b]).filter(([a, b]) => H[b]?.[a] !== undefined), ruim = x => { som.erro(); guiar(av, x, 'tente'); };
  const ir = (i, j) => {
    if (!livre) return; const de = rota.at(-1), a = num(H[de[1]][de[0]]), v = H[j][i], n = num(v), antes = rota.at(-2); if (i === de[0] && j === de[1]) return; if (antes && antes[0] === i && antes[1] === j) { rota.pop(); som.toque(); guiar(av, Q.guia); return desenhar(); } if (!viz(de).some(([x, y]) => x === i && y === j)) return ruim(Q.longe); if (tipo(v) === 'C') return ruim(Q.sujo); if (n >= a) return ruim(Q.sobe.replace('{a}', a).replace('{b}', n)); rota.push([i, j]); som.agua();
    if (tipo(v) === 'T') { livre = puxa = false; desenhar(); som.acerto(); guiar(av, Q.certo, 'certo'); volta.hidden = true; b.hidden = false; return foco(b); } desenhar(); viz([i, j]).some(([x, y]) => num(H[y][x]) < n && tipo(H[y][x]) !== 'C') ? guiar(av, `${a} → ${n}`, 'certo') : ruim(Q.preso);
  };
  const celula = e => { const [x, y] = noDesenho(s, e), i = Math.floor(x / K), j = Math.floor(y / K); return H[j]?.[i] === undefined || Math.hypot(x - cel(i, j)[0], y - cel(i, j)[1]) > K * .47 ? null : [i, j]; };
  s.onpointerdown = e => { const q = celula(e); if (!q || !livre) return; e.preventDefault(); s.setPointerCapture(e.pointerId); puxa = true; ult = q.join(); ir(...q); }; s.onpointermove = e => { if (!puxa) return; const q = celula(e); if (!q || q.join() === ult) return; ult = q.join(); ir(...q); }; s.onpointerup = s.onpointercancel = () => { puxa = false; };
  d.querySelectorAll('.celula').forEach(g => { g.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(+g.dataset.i, +g.dataset.j); } }; });
  volta.onclick = () => { if (rota.length < 2) return; rota.pop(); som.toque(); guiar(av, Q.guia); desenhar(); }; b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.classList.add('com-planta', 'com-canal'); t.append(el('h2', Q.titulo), av, volta, b); c.append(d, t); desenhar();
}, true));
// a água corre pelo canal que a dupla abriu, da nascente até o tanque
export async function correrAgua(camp) { const L = camp.grupos.agua.children.slice(1), n = L.map(m => m.geometry.index?.count ?? m.geometry.attributes.position.count), corre = (m, i, k) => m.geometry.setDrawRange(0, Math.floor(n[i] / 6 * Math.min(1, k)) * 6); L.forEach((m, i) => corre(m, i, 0)); const bate = setInterval(som.escovar, 260); await animar(1300, k => corre(L[0], 0, k)); clearInterval(bate); som.agua(); await animar(2200, k => L.slice(1).forEach((m, i) => corre(m, i + 1, k))); L.forEach(m => m.geometry.setDrawRange(0, Infinity)); }

// ---------- a canoa: escolher o tronco, equilibrar a carga e pintar, tudo sobre a cena
// só o número aparece: quem olha o tronco descobre o defeito
export const escolherTronco = (Q, est, contar) => { contar(Q.pede); const p = bandeja([], () => {}, { texto: Q.pede }); return acharNaCena(est.LUGAR.map(([x, z], i) => ({ id: String(i), p: [x, altura(x, z + 3.3) + .05, z + 3.3], rotulo: Q.lista[i][0], texto: i + 1, certo: i === Q.certo, diz: Q.lista[i][1] })), contar).then(() => p.fim()); };
export const equilibrar = (Q, est, contar) => new Promise(ok => {
  const lados = { ...Q.comeco }, ids = Object.keys(Q.cargas), soma = l => ids.reduce((s, k) => s + (lados[k] === l ? Q.cargas[k][1] : 0), 0), P = bandeja([], () => {}, { texto: Q.pede }), v = new T.Vector3(), onde = k => est.canoa.localToWorld(v.set(-lados[k] * .34, .12, est.ondeCarga[k])).toArray(), L = ids.map(id => ({ id, p: onde(id), texto: Q.cargas[id][1], rotulo: Q.cargas[id][0], aberto: true, classe: 'peca-b' })); let vivo = true;
  const mostrar = () => { est.carregar(lados); const a = soma(-1), b = soma(1); est.pender((b - a) * .085); return [a, b]; }; mostrar(); contar(Q.pede); (function seguir() { if (!vivo) return; L.forEach(c => { const q = onde(c.id); for (let i = 0; i < 3; i++) c.p[i] += (q[i] - c.p[i]) * .2; }); requestAnimationFrame(seguir); })();
  const R = circulos(L, async id => { lados[id] *= -1; som.colher(); som.bater(); const [a, b] = mostrar(); P.texto(Q.conta.replace('{a}', a).replace('{b}', b)); if (a !== b) return; R.travar(true); await pausa(900); som.acerto(); await contar(Q.certo.replace('{n}', a)); vivo = false; R.fim(); P.fim(); ok(); }, 150);
});
export async function pintarCanoa(Q, f, ver) {
  const uma = (campo, nomes, texto) => escolherComCalma(nomes.map((nome, i) => ({ id: i, icone: desenho6(campo + i), nome })), { texto, botao: Q.botao, aoVer: i => { f[campo] = i; som.pincel(); ver(f); } }); ver(f); f.tinta = await uma('tinta', Q.tintas, Q.tinta); f.faixa = await uma('faixa', Q.faixas, Q.faixa); return { tinta: f.tinta, faixa: f.faixa };
}
