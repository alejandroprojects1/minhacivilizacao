// O relevo entre o acampamento e a aldeia: traçar, conferir e desenhar o caminho dos visitantes
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { AREAS, LADO, noMundo, simbolo } from './planta.js';

// o pedaço do vale que aparece no mapa, em metros: [x do alto, x de baixo, z da esquerda, z da direita]. O norte é o lado -x.
export const QUADRO = { varzea: [-28, 6, 8, -28], encosta: [-6, 28, 24, -12] };
export const PARTIDA = { x: 0, z: 0 }, BREJO = .045, RAMPA = 1 / 12;   // abaixo do brejo, a chuva empoça; a rampa sobe no máximo 1 metro a cada 12
const CHEGADA = { varzea: { x: -16.6, dx: -1, z: [-14, -14.8, -13.2, -15.6, -16.4, -17.2, -18, -12.4] }, encosta: { x: 16.6, dx: 1, z: [8, 8.8, 7.2, 9.6, 10.4, 11.2, 12, 12.8, 6.4, 13.6, 14.4, 4.8, 16, 3.2, 1.6, 0] } };
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const curva = pts => new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p.x, 0, p.z)), false, 'centripetal');
// pontos do caminho, de meio em meio metro
export const passos = (pts, passo = .5) => { if (pts.length < 2) return []; const c = curva(pts), n = Math.max(2, Math.round(c.getLength() / passo)); return c.getSpacedPoints(n).map(p => ({ x: p.x, z: p.z })); };

// ---------- conferir o caminho desenhado: brejo, ladeira, obstáculos e tamanho
export function avaliar(pts, obstaculos, chegada) {
  const l = passos(pts), comp = l.reduce((s, p, i) => i ? s + dist(p, l[i - 1]) : 0, 0), h = l.map(p => altura(p.x, p.z)); let subida = 0;
  const trechos = l.map((p, i) => {
    const a = Math.max(0, i - 2), b = Math.min(l.length - 1, i + 2), d = dist(l[a], l[b]) || 1, perto = dist(p, PARTIDA) < 3; if (i) subida += Math.max(0, h[i] - h[i - 1]);
    const tipo = obstaculos.some(o => o.r > 0 && Math.hypot(o.x - p.x, o.z - p.z) < o.r + .35) && !perto ? 'pedra' : h[i] < BREJO && dist(p, PARTIDA) > 7 ? 'brejo' : Math.abs(h[b] - h[a]) / d > RAMPA ? 'ladeira' : null; return { ...p, h: h[i], tipo };
  });
  const tem = t => trechos.filter(q => q.tipo === t).length, reta = dist(PARTIDA, chegada); return { comp, subida, trechos, chegou: l.length > 1 && dist(l.at(-1), chegada) < .6, seco: tem('brejo') < 2, suave: tem('ladeira') < 2, livre: !tem('pedra'), curto: comp <= reta * 1.7 };
}
export const caminhoBom = a => a.chegou && a.seco && a.suave && a.livre && a.curto;

// ---------- busca em grade: serve para achar uma rota livre dentro da aldeia e uma boa resposta para o mapa
function buscar(de, ate, passo, custo, limite) {
  const no = (i, j) => ({ x: de.x + i * passo, z: de.z + j * passo }), G = new Map([['0,0', { g: 0, i: 0, j: 0, pai: null }]]), fila = [[0, '0,0']], feitos = new Set();
  while (fila.length) {
    let m = 0; for (let k = 1; k < fila.length; k++) if (fila[k][0] < fila[m][0]) m = k; const [, k] = fila.splice(m, 1)[0]; if (feitos.has(k)) continue; feitos.add(k); const q = G.get(k), p = no(q.i, q.j);
    if (dist(p, ate) < passo * .8) { const r = [{ ...ate }]; for (let c = q.pai; c; c = c.pai) r.unshift(no(c.i, c.j)); return r; } if (feitos.size > limite) return null;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [1, 2], [-2, 1], [-1, 2], [2, -1], [1, -2], [-2, -1], [-1, -2]]) { const i = q.i + a, j = q.j + b, n = no(i, j), c = custo(p, n); if (!isFinite(c)) continue; const g = q.g + c, id = i + ',' + j; if (!G.has(id) || G.get(id).g > g) { G.set(id, { g, i, j, pai: q }); fila.push([g + dist(n, ate), id]); } }
  }
  return null;
}
const folga = (p, obst) => { let m = 9; for (const o of obst) if (o.r > 0) m = Math.min(m, Math.hypot(o.x - p.x, o.z - p.z) - o.r); return m; };
const livreEntre = (a, b, obst, f) => { const n = Math.max(1, Math.ceil(dist(a, b) / .25)); for (let i = 0; i <= n; i++) if (folga({ x: a.x + (b.x - a.x) * i / n, z: a.z + (b.z - a.z) * i / n }, obst) < f) return false; return true; };
// rota entre as casas; quanto mais perto de um obstáculo, mais caro
export function rotaLivre(de, ate, obst, f = .5) {
  const perto = obst.filter(o => o.r > 0), r = buscar(de, ate, .5, (p, n) => { const v = folga(n, perto); if (v < f && dist(n, ate) > .5 || !livreEntre(p, n, perto, Math.min(f, .42)) && dist(n, ate) > 1) return Infinity; return dist(p, n) * (1 + Math.max(0, 1.1 - v) * .9); }, 9000);
  if (!r) return null; const s = [r[0]]; let i = 0; while (i < r.length - 1) { let j = Math.min(r.length - 1, i + 9); while (j > i + 1 && !livreEntre(r[i], r[j], perto, f + .06)) j--; s.push(r[j]); i = j; } return s;
}
// uma resposta boa para o mapa; usada para retomar o jogo e nos testes
export function resolverCaminho(chegada, obst) {
  const perto = obst.filter(o => o.r > 0 && dist(o, PARTIDA) > 2.6 && Math.hypot(o.x, o.z) < 40);
  const r = buscar(PARTIDA, chegada, 1, (p, n) => { if (Math.hypot(n.x, n.z) > 34) return Infinity; const h = altura(n.x, n.z), d = dist(p, n), s = Math.abs(h - altura(p.x, p.z)) / d, longe = dist(n, PARTIDA) > 6; return !livreEntre(p, n, perto, .75) && dist(n, chegada) > 1 ? Infinity : d * (1 + (longe && h < BREJO + .012 ? 14 : 0) + (s > RAMPA * .84 ? 14 : 0) + s * 6); }, 6000); if (!r) return null;
  // tira pontos enquanto o caminho continuar bom
  let l = r; const bom = q => caminhoBom(avaliar(q, obst, chegada)); if (!bom(l)) return l; for (let k = 0; k < 4; k++) for (let i = 1; i < l.length - 1; i++) { const q = l.filter((_, j) => j !== i); if (bom(q)) { l = q; i--; } } return l;
}
// a entrada da aldeia: o lugar da borda com boa ligação até a área coletiva e um caminho possível, que não seja a linha reta
export function acharEntrada(terra, praca, obst) {
  const C = CHEGADA[terra], L = []; for (const z of C.z) { const fora = { x: C.x - C.dx * 1.6, z }, meio = { x: C.x, z }, dentro = { x: C.x + C.dx * 1.6, z }; if (folga(fora, obst) < 1 || folga(meio, obst) < 1 || folga(dentro, obst) < .6) continue; const d = Math.hypot(praca.x - C.x, praca.z - z), ate = { x: praca.x - (praca.x - C.x) / d * 1.9, z: praca.z - (praca.z - z) / d * 1.9 }, r = rotaLivre(dentro, ate, obst) || rotaLivre(dentro, ate, obst, .36); if (!r) continue; L.push({ ...meio, fora, dentro, dx: C.dx, rota: r, nota: r.reduce((s, p, i) => i ? s + dist(p, r[i - 1]) : 0, 0) + C.z.indexOf(z) * .35 }); }
  L.sort((a, b) => a.nota - b.nota); let reserva = null;
  for (const e of L) { e.boa = resolverCaminho(e, obst); if (!e.boa || !caminhoBom(avaliar(e.boa, obst, e))) continue; if (!caminhoBom(avaliar([PARTIDA, e], obst, e))) return e; reserva ||= e; } if (reserva || L[0]) return reserva || L[0];
  // nunca deixa a aldeia sem entrada: ignora gente, bichos e pedras pequenas; em último caso, entra em linha reta
  const so = obst.filter(o => o.r >= .9); if (so.length < obst.length) return acharEntrada(terra, praca, so); const z = C.z[0], p = { x: C.x, z, fora: { x: C.x - C.dx * 1.6, z }, dentro: { x: C.x + C.dx * 1.6, z }, dx: C.dx, nota: 99 }; return { ...p, rota: [p.dentro, { x: praca.x, z: praca.z }], boa: resolverCaminho(p, obst) || [PARTIDA, { x: C.x, z }] };
}

// ---------- o que se vê do posto de vigia à noite: até 20 metros, sem casa, árvore ou morro no meio
export const ALCANCE = 20, OLHO = 3.45;
export function vePonto(de, p, tapam, olho = altura(de.x, de.z) + OLHO) {
  const d = dist(de, p); if (d > ALCANCE) return false; const y1 = altura(p.x, p.z) + 1.1, n = Math.ceil(d / .8);
  for (let i = 1; i < n; i++) { const k = i / n, x = de.x + (p.x - de.x) * k, z = de.z + (p.z - de.z) * k, y = olho + (y1 - olho) * k; if (altura(x, z) > y) return false; for (const o of tapam) if (y < altura(o.x, o.z) + o.topo && y > altura(o.x, o.z) + o.pe && Math.hypot(o.x - x, o.z - z) < o.raio) return false; } return true;
}
// casas tapam do chão ao telhado; árvores, só na copa
export const oQueTapa = obst => obst.filter(o => o.r > 0 && (o.arvore || o.r >= .9)).map(o => o.arvore ? { x: o.x, z: o.z, raio: o.r * 3.2, pe: 2.1, topo: 7 } : { x: o.x, z: o.z, raio: Math.min(o.r, 1.9), pe: -1, topo: 2.7 });
export function podeVigia(terra, p, obst, trajeto, pecas) { const m = pecas.some(q => { const c = noMundo(terra, q.c, q.l); return Math.abs(c.x - p.x) < LADO / 2 && Math.abs(c.z - p.z) < LADO / 2; }); if (m) return 'casa'; if (altura(p.x, p.z) < BREJO) return 'brejo'; if (trajeto.some(q => dist(q, p) < (q.porta ? 3.1 : 1.9))) return 'caminho'; if (folga(p, obst) < 1.05) return 'arvore'; return ''; }
// o maior número de pontos que um só posto alcança, e onde ele fica
export function melhorVigia(terra, alvos, obst, trajeto, pecas) { const [x0, x1, z0, z1] = QUADRO[terra], T = oQueTapa(obst); let m = { n: 0 }; for (let x = x0 + 1; x < x1; x += 2) for (let z = z0 - 1; z > z1; z -= 2) { const p = { x, z }; if (podeVigia(terra, p, obst, trajeto, pecas)) continue; const olho = altura(x, z) + OLHO, n = alvos.filter(q => vePonto(p, q, T, olho)).length; if (n > m.n) m = { n, x, z }; } return m; }

// ---------- o mapa: cores do relevo, curvas de nível, brejo, pedras, árvores e o que já existe na aldeia
const K = 15, TONS = { varzea: [[-.9, '#5aa3ba'], [-.3, '#8fbfa8'], [.045, '#a9c98f'], [.12, '#d3cf8c'], [.22, '#dcbf84'], [9, '#cfa56b']], encosta: [[.1, '#b9cf94'], [.4, '#d3cf8c'], [.8, '#dcc083'], [1.2, '#d3a96d'], [1.6, '#c4915a'], [9, '#ad7848']] };
const PASSO_CURVA = { varzea: .15, encosta: .2 };
export const noMapa = (terra, p) => { const [x0, , z0] = QUADRO[terra]; return { u: (z0 - p.z) * K, v: (p.x - x0) * K }; }, doMapa = (terra, u, v) => { const [x0, , z0] = QUADRO[terra]; return { x: x0 + v / K, z: z0 - u / K }; };
export const TAMANHO = 36 * K, ALTO = 34 * K, vb = `0 0 ${TAMANHO} ${ALTO}`;
function curvasDeNivel(terra) {
  const [x0, x1, z0, z1] = QUADRO[terra], cel = 1, d = PASSO_CURVA[terra], L = []; for (let x = x0; x < x1; x += cel) for (let z = z0; z > z1; z -= cel) {
    const q = [[x, z], [x, z - cel], [x + cel, z - cel], [x + cel, z]], h = q.map(([a, b]) => altura(a, b)), lo = Math.min(...h), hi = Math.max(...h); for (let n = Math.ceil(lo / d); n * d < hi; n++) { const y = n * d + 1e-6; if (terra === 'varzea' && y < -.5) continue; const c = []; for (let i = 0; i < 4; i++) { const a = h[i], b = h[(i + 1) % 4]; if ((a < y) !== (b < y)) { const t = (y - a) / (b - a), m = noMapa(terra, { x: q[i][0] + (q[(i + 1) % 4][0] - q[i][0]) * t, z: q[i][1] + (q[(i + 1) % 4][1] - q[i][1]) * t }); c.push(m); } } for (let i = 0; i + 1 < c.length; i += 2) L.push(`M${c[i].u.toFixed(1)} ${c[i].v.toFixed(1)}L${c[i + 1].u.toFixed(1)} ${c[i + 1].v.toFixed(1)}`); }
  } return L.join('');
}
const guardado = {};
function fundo(terra, obstaculos) {
  if (guardado[terra]) return guardado[terra]; const [x0, , z0] = QUADRO[terra], P = 6, B = [], F = TONS[terra], cor = h => F.find(([y]) => h < y)[1]; const D = {};
  // faixas de cor, juntando quadradinhos vizinhos de mesma cor em cada linha
  for (let v = 0; v < ALTO; v += P) { let a = 0, c0 = null; for (let u = 0; u <= TAMANHO; u += P) { const c = u < TAMANHO ? cor(altura(x0 + (v + P / 2) / K, z0 - (u + P / 2) / K)) : null; if (c !== c0) { if (c0) (D[c0] ||= []).push(`M${a} ${v}H${u}V${v + P + .4}H${a}z`); a = u; c0 = c; } } }
  for (const c in D) B.push(`<path d="${D[c].join('')}" fill="${c}"/>`); if (terra === 'varzea') { const m = []; for (let x = x0 + .8; x < 6; x += 1.7) for (let z = z0 - .8, i = 0; z > -12; z -= 2.1, i++) { const p = { x, z: z - (Math.round(x * 10) % 2 ? .8 : 0) }; if (altura(p.x, p.z) < BREJO && Math.hypot(p.x, p.z) > 6.4) { const { u, v } = noMapa(terra, p); m.push(`M${u - 9} ${v}h18M${u - 3} ${v - 2}l-3-7M${u} ${v - 2}v-9M${u + 3} ${v - 2}l3-7`); } } B.push(`<path d="${m.join('')}" fill="none" stroke="#2f6f7f" stroke-width="2.200" stroke-linecap="round" opacity=".8"/>`); }
  B.push(`<path d="${curvasDeNivel(terra)}" fill="none" stroke="#6b3f1f" stroke-width="1.700" opacity=".62"/>`); const [a, b, c, d] = QUADRO[terra], A = AREAS[terra], cid = { x: A.x0, z: A.z0 };
  for (const o of obstaculos) if (o.r > 0 && o.x > a + 1 && o.x < b - 1 && o.z < c - 1 && o.z > d + 1 && !o.casa) { const { u, v } = noMapa(terra, o), naVila = o.x > cid.x && o.x < cid.x + 28 && o.z < cid.z && o.z > cid.z - 36; if (o.arvore) B.push(`<circle cx="${u}" cy="${v}" r="15" fill="#5d7f3a"/><circle cx="${u - 4}" cy="${v - 4}" r="7" fill="#86a557"/>`); else if (!naVila && o.r > .35 && Math.hypot(o.x, o.z) > 9) B.push(`<path d="M${u - 9} ${v + 6}l3-11 9-3 7 7-2 8z" fill="#8f8478" stroke="#6b6056" stroke-width="1.500"/>`); }
  return guardado[terra] = B.join('');
}
// pts: pontos marcados; trechos: resultado da conferência, para pintar os problemas
export function desenharRelevo(terra, { pecas = [], pts = [], trechos = null, obstaculos = [], entrada, estacoes = null, cursor = null, camp = true, meio = '', ideia = null, rotulo = 'Mapa do relevo entre o acampamento e a aldeia. Use as setas para mover a cruz e Enter para marcar um ponto.' } = {}) {
  const u = p => noMapa(terra, p), R = Object.keys(QUADRO).includes(terra) ? QUADRO[terra] : QUADRO.varzea, dentro = p => p.x > R[0] + 1 && p.x < R[1] - 1 && p.z < R[2] - 1 && p.z > R[3] + 1, linha = l => l.map((p, i) => { const q = u(p); return `${i ? 'L' : 'M'}${q.u.toFixed(1)} ${q.v.toFixed(1)}`; }).join(''), E = u(entrada), C = u(PARTIDA), S = [];
  for (const p of pecas) { const m = noMundo(terra, p.c, p.l); if (!dentro(m)) continue; const q = u(m); S.push(`<rect x="${q.u - 22}" y="${q.v - 22}" width="44" height="44" rx="8" fill="#fdf1da" opacity=".92"/>${simbolo(p.t, 0, 36, q.u - 18, q.v - 18)}`); }
  S.push(meio); if (ideia) S.push(`<path d="${linha(passos(ideia))}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 17"/>`);
  if (pts.length > 1) S.push(`<path d="${linha(passos(pts))}" fill="none" stroke="#fdf1da" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${linha(passos(pts))}" fill="none" stroke="#7e2712" stroke-width="5" stroke-linecap="round" stroke-dasharray="11 9"/>`);
  const COR = { brejo: '#1f6f93', ladeira: '#d3301a', pedra: '#3a2a22' }; if (trechos) for (let i = 1; i < trechos.length; i++) if (trechos[i].tipo) S.push(`<path class="erro" d="${linha([trechos[i - 1], trechos[i]])}" stroke="${COR[trechos[i].tipo]}" stroke-width="11" stroke-linecap="round"/>`);
  pts.slice(1).forEach(p => { const q = u(p); S.push(`<circle cx="${q.u}" cy="${q.v}" r="7" fill="#fdf1da" stroke="#7e2712" stroke-width="4"/>`); }); const placa = (q, t, cor, baixo) => `<g transform="translate(${Math.min(TAMANHO - 62, Math.max(62, q.u))} ${q.v + (baixo ? 40 : -34)})"><rect x="-58" y="-15" width="116" height="26" rx="8" fill="${cor}"/><text y="5" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${t}</text></g>`;
  if (camp) S.push(`<path d="M${C.u - 17} ${C.v + 13}L${C.u} ${C.v - 17}l17 30z" fill="#7e2712" stroke="#fdf1da" stroke-width="3" stroke-linejoin="round"/>`, placa(C, 'Partida', '#7e2712', terra === 'varzea')); S.push(`<g class="alvo-m"><path d="M${E.u - 17} ${E.v + 13}v-27h34v27" fill="none" stroke="#fdf1da" stroke-width="12"/><path d="M${E.u - 17} ${E.v + 13}v-27h34v27" fill="none" stroke="#a5341a" stroke-width="7"/></g>`, estacoes ? '' : placa(E, 'Chegada', '#a5341a', terra === 'encosta'));
  (estacoes || []).forEach((p, i) => { const q = u(p); q.u = Math.min(TAMANHO - 20, Math.max(20, q.u)); q.v = Math.min(ALTO - 42, Math.max(20, q.v)); S.push(`<circle cx="${q.u}" cy="${q.v}" r="16" fill="#f3b65c" stroke="#2a0e10" stroke-width="3"/><text x="${q.u}" y="${q.v + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#2a0e10">${i + 1}</text>`); }); if (cursor) { const q = u(cursor); S.push(`<path d="M${q.u - 16} ${q.v}h32M${q.u} ${q.v - 16}v32" stroke="#fff" stroke-width="7"/><path d="M${q.u - 16} ${q.v}h32M${q.u} ${q.v - 16}v32" stroke="#2a0e10" stroke-width="3"/>`); }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="relevo" role="application" tabindex="0" aria-label="${rotulo}" font-family="Texto,Arial,Helvetica,sans-serif">${fundo(terra, obstaculos)}${S.join('')}<g transform="translate(${TAMANHO - 28} ${terra === 'varzea' ? 30 : ALTO - 34})"><circle r="21" fill="#fdf1da" stroke="#7e2712" stroke-width="2"/><path d="M0-14L5 2H-5z" fill="#a5341a"/><text y="16" text-anchor="middle" font-size="13" font-weight="800" fill="#7e2712">N</text></g><g transform="translate(10 ${ALTO - 18})"><path d="M0 0v10M0 5h${K * 5}M${K * 5} 0v10" stroke="#2a0e10" stroke-width="3" fill="none"/><text x="${K * 5 + 8}" y="11" font-size="17" font-weight="700" fill="#2a0e10" stroke="#fdf1da" stroke-width="4" paint-order="stroke">5 metros</text></g><rect x="1" y="1" width="${TAMANHO - 2}" height="${ALTO - 2}" fill="none" stroke="#7e2712" stroke-width="2"/></svg>`;
}
// o perfil: o caminho visto de lado, com a altura aumentada para dar para ver
export function desenharPerfil(terra, a, pintar) {
  const W = 300, H = 74, t = a.trechos, [lo, hi] = terra === 'varzea' ? [-.35, .5] : [-.35, 1.9], X = i => 6 + i / Math.max(1, t.length - 1) * (W - 12), Y = h => H - 8 - (Math.min(hi, Math.max(lo, h)) - lo) / (hi - lo) * (H - 18), COR = { brejo: '#2f93bd', ladeira: '#e0502f', pedra: '#3a2a22' };
  if (t.length < 2) return `<svg viewBox="0 0 ${W} ${H}" class="perfil" aria-hidden="true"><rect width="${W}" height="${H}" rx="8" fill="#fdf1da"/></svg>`; const top = t.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(p.h).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="perfil" role="img" aria-label="Perfil do caminho, visto de lado: sobe ${a.subida.toFixed(1).replace('.', ',')} metro em ${Math.round(a.comp)} metros."><rect width="${W}" height="${H}" rx="8" fill="#fdf1da"/><path d="${top}V${H - 3}H6z" fill="#cfa56b"/><path d="${top}" fill="none" stroke="#7e2712" stroke-width="3" stroke-linejoin="round"/>${pintar ? t.map((p, i) => i && p.tipo ? `<path d="M${X(i - 1).toFixed(1)} ${Y(t[i - 1].h).toFixed(1)}L${X(i).toFixed(1)} ${Y(p.h).toFixed(1)}" stroke="${COR[p.tipo]}" stroke-width="7" stroke-linecap="round"/>` : '').join('') : ''}</svg>`;
}
