// A planta da comunidade: o que há em cada quadrado, as regras e o desenho visto de cima
// Cada área tem 7 linhas (do norte para o sul) e 9 colunas (do oeste para o leste). Um quadrado vale 5 passos.
import { terrenos, naoDa, conferencia, pecas4 } from './conteudo4.js';
import { pecas5, oficinas } from './conteudo5.js';
export const OUTRAS = {};   // peças de outras jornadas, com o nome de cada uma
const nomeDa = t => (pecas4[t] || pecas5[t] || OUTRAS[t]).nome;

export const LADO = 4, COLS = 9, LINS = 7;   // tamanho do quadrado no cenário, em metros
// r rio, n nascente, b beira, f terra fértil, g fértil que alaga, t terra firme, a mata, p pedras, i muito inclinado, s sulco
export const AREAS = {
  varzea: { x0: -46, z0: 2, mapa: ['atttfgbrr', 'tattfgbrr', 'ttptfgbrr', 'ttttfgbrr', 'ptttfgbrr', 'atttfgbrr', 'aattfgbrr'], arvores: [0, 1, 2, 3, 4] },
  encosta: { x0: 18, z0: 22, mapa: ['ttstfffta', 'tastffftt', 'ptstffntt', 'atstffftp', 'aasttpttt', 'iisiiiiia', 'iiipiiiii'], arvores: [5, 6, 7, 8, 9, 10] }
};
export const tipoDe = (terra, c, l) => AREAS[terra].mapa[l]?.[c];
// centro do quadrado no cenário: o norte da planta é o lado -x, e o leste, o lado -z
export const noMundo = (terra, c, l) => ({ x: AREAS[terra].x0 + (l + .5) * LADO, z: AREAS[terra].z0 - (c + .5) * LADO });
export const celulas = f => { const o = []; for (let l = 0; l < LINS; l++) for (let c = 0; c < COLS; c++) if (f(c, l)) o.push([c, l]); return o; };
export const quadrados = (a, b) => Math.abs(a.c - b.c) + Math.abs(a.l - b.l);   // andando pelos lados dos quadrados
export const pertoDaAgua = (terra, c, l) => [-1, 0, 1].some(i => [-1, 0, 1].some(j => /[rn]/.test(tipoDe(terra, c + i, l + j) || '')));
// diz por que uma peça não cabe em um quadrado; vazio quer dizer que cabe
export function impede(terra, tipo, c, l) { const t = tipoDe(terra, c, l); if (/[rnpa]/.test(t)) return naoDa[t]; if (tipo === 'agua' && !pertoDaAgua(terra, c, l)) return naoDa.agua; return ''; }
const RISCO = { varzea: /[bg]/, encosta: /[is]/ };
export const temRisco = (terra, c, l) => RISCO[terra].test(tipoDe(terra, c, l));
// confere a planta ponto por ponto; "onde" são os quadrados que pedem atenção
export function conferir(terra, pecas) {
  const de = t => pecas.filter(p => p.t === t), casas = de('casa'), [agua] = de('agua'), [praca] = de('praca'), [curral] = de('curral'), rocas = de('roca'), C = conferencia;
  const item = (textos, ruins) => ({ ok: !ruins.length, texto: textos[ruins.length ? 1 : 0], onde: ruins.map(p => [p.c, p.l]) });
  return [item(C[terra].risco, casas.filter(p => temRisco(terra, p.c, p.l))), item(C.perto, casas.filter(p => quadrados(p, agua) > 6)), item(C.praca, casas.filter(p => quadrados(p, praca) > 3)), item(C.roca, rocas.filter(p => !/[fg]/.test(tipoDe(terra, p.c, p.l)))), item(C.curral, quadrados(curral, agua) < 3 || rocas.some(r => quadrados(r, curral) < 2) ? [curral] : [])];
}
// uma planta que funciona, para quem retoma o jogo sem ela e para os testes
export const MODELO = {
  varzea: [['agua', 6, 3], ['casa', 3, 2], ['casa', 3, 4], ['casa', 2, 5], ['praca', 3, 3], ['roca', 4, 1], ['roca', 5, 5], ['curral', 1, 2]],
  encosta: [['agua', 7, 2], ['casa', 3, 1], ['casa', 3, 3], ['casa', 4, 4], ['praca', 3, 2], ['roca', 5, 0], ['roca', 5, 3], ['curral', 0, 1]]
};
export const doModelo = terra => MODELO[terra].map(([t, c, l]) => ({ t, c, l }));

// ---------- Jornada 5: a aldeia cresce, e quatro ofícios ganham lugar na planta
export const OFICIOS = Object.keys(pecas5), naBorda = (c, l) => c === 0 || l === 0 || c === COLS - 1 || l === LINS - 1;
export const cabe5 = (terra, pecas, tipo, c, l) => {
  const p = { c, l }, de = t => pecas.filter(q => q.t === t); if (/[rnpa]/.test(tipoDe(terra, c, l))) return false;
  if (tipo === 'olaria') return quadrados(p, de('agua')[0]) <= 4 && de('casa').every(q => quadrados(p, q) >= 2);
  if (tipo === 'tear') return quadrados(p, de('curral')[0]) <= 3;
  if (tipo === 'celeiro') return !temRisco(terra, c, l) && quadrados(p, de('praca')[0]) <= 4;
  return naBorda(c, l) && !temRisco(terra, c, l);
};
export const conferir5 = (terra, pecas, novas) => OFICIOS.map(t => { const p = novas.find(q => q.t === t), ok = cabe5(terra, pecas, t, p.c, p.l); return { t, ok, texto: oficinas.confere[t][ok ? 0 : 1], onde: ok ? [] : [[p.c, p.l]] }; });
const vazios = (terra, pecas) => celulas((c, l) => !/[rnpa]/.test(tipoDe(terra, c, l)) && !pecas.some(p => p.c === c && p.l === l));
// uma solução para os quatro ofícios, ou null; serve para conferir a aldeia, retomar o jogo e testar
export function resolver5(terra, pecas) {
  const L = vazios(terra, pecas), op = OFICIOS.map(t => L.filter(([c, l]) => cabe5(terra, pecas, t, c, l))), usa = [];
  const tenta = i => i === 4 || op[i].some(q => { if (usa.includes(q)) return false; usa[i] = q; if (tenta(i + 1)) return true; usa.length = i; return false; });
  return tenta(0) ? OFICIOS.map((t, i) => ({ t, c: usa[i][0], l: usa[i][1] })) : null;
}
// duas casas novas, perto da área coletiva, em terra firme e sem atrapalhar os ofícios
export function crescer(terra, pecas) {
  const praca = pecas.find(p => p.t === 'praca'), novas = [];
  for (const [c, l] of vazios(terra, pecas).filter(([c, l]) => tipoDe(terra, c, l) === 't').sort((a, b) => quadrados({ c: a[0], l: a[1] }, praca) - quadrados({ c: b[0], l: b[1] }, praca))) { const n = { t: 'casa', c, l }; if (quadrados(n, praca) > 1 && resolver5(terra, [...pecas, ...novas, n])) novas.push(n); if (novas.length === 2) break; }
  return novas;
}

// ---------- símbolos da legenda: três desenhos para cada coisa
const tr = (d, w = 3) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, ch = d => `<path d="${d}" fill="currentColor"/>`;
export const SIMBOLOS = {
  agua: [ch('M20 5q12 15 12 21a12 11 0 0 1-24 0q0-6 12-21z'), tr('M5 13q5-5 10 0t10 0 10 0M5 21q5-5 10 0t10 0 10 0M5 29q5-5 10 0t10 0 10 0'), ch('M14 6h12v5q8 5 8 13 0 11-14 11T6 24q0-8 8-13z')],
  casa: [ch('M20 5l16 14h-5v15H9V19H4z'), ch('M20 4q15 8 15 26H5Q5 12 20 4z') + '<path d="M16 30v-7q4-4 8 0v7z" fill="#fdf1da"/>', '<circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" stroke-width="5"/>' + ch('M17 20h6v16h-6z')],
  praca: ['<circle cx="20" cy="20" r="5" fill="currentColor"/>' + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${(20 + 13 * Math.cos(i * 1.047)).toFixed(1)}" cy="${(20 + 13 * Math.sin(i * 1.047)).toFixed(1)}" r="3.600" fill="currentColor"/>`).join(''), ch('M20 5q10 10 9 20-2 10-9 10t-9-10q0-6 5-9 0 5 3 6 4-7 1-17z'), ch('M20 4l4.700 10.600 11.500 1.200-8.600 7.700 2.500 11.300L20 29l-10.100 5.800 2.500-11.300-8.600-7.700 11.500-1.200z')],
  roca: [tr('M20 36V12') + ch('M20 4q5 5 0 10-5-5 0-10zM19 20q-8 0-10-8 9 0 10 8zM21 20q8 0 10-8-9 0-10 8zM19 29q-8 0-10-8 9 0 10 8zM21 29q8 0 10-8-9 0-10 8z'), tr('M7 8v24M15.500 8v24M24.500 8v24M33 8v24', 4), tr('M20 35V17') + ch('M19 18Q4 18 5 5q14 0 14 13zM21 23q0-11 14-12 0 13-14 12z')],
  curral: [ch('M7 14l3-9 5 7h9q9 0 9 9v13h-4v-9H17v9h-4V21q-6 0-6-7z'), tr('M4 14h32M4 25h32M9 7v27M20 7v27M31 7v27', 3.4), '<circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="7 4"/><circle cx="20" cy="20" r="4" fill="currentColor"/>'],
  olaria: [ch('M14 5h12v4q9 6 9 14 0 9-8 13H13q-8-4-8-13 0-8 9-14z') + '<path d="M9 20q11 5 22 0" fill="none" stroke="#fdf1da" stroke-width="2.600"/>'],
  tear: [tr('M7 5v31M33 5v31M4 9h32M7 32h26', 3.4) + ch('M11 11h18v11H11z') + tr('M13 22v9M18 22v9M23 22v9M28 22v9', 1.8)],
  celeiro: [ch('M20 3l15 13H5zM8 18h24v15H8z') + '<path d="M16 23h8v7h-8z" fill="#fdf1da"/>'],
  feira: [tr('M5 14h26M25 7l7 7-7 7M35 27H9M15 20l-7 7 7 7', 3.6)]
};
export const CORES = { agua: '#1f5f80', casa: '#7e2712', praca: '#8a4a12', roca: '#3f6126', curral: '#5a3a6a', olaria: '#a5430f', tear: '#7a2f6a', celeiro: '#6b5a10', feira: '#14635a' };
export const simbolo = (t, i, tam = 40, x = 0, y = 0) => `<svg x="${x}" y="${y}" width="${tam}" height="${tam}" viewBox="0 0 40 40" color="${CORES[t]}">${SIMBOLOS[t][i]}</svg>`;

// ---------- desenho da planta: 540 por 450, com 60 para cada quadrado
export const Q = 60; const mao = (a, b) => { const v = Math.sin(a * 91.7 + b * 47.3) * 9301.7; return v - Math.floor(v); };
export const rosaDosVentos = (x, y, g = 0, r = 25) => `<g transform="translate(${x} ${y})"><circle r="${r + 3}" fill="#fdf1da" stroke="#7e2712" stroke-width="2"/><g class="rosa" style="transform:rotate(${g}deg)"><path d="M0 ${-r + 8}L6 3H-6z" fill="#a5341a"/><path d="M0 ${r - 3}L6 3H-6z" fill="#cdb08a"/><text y="${-r + 9}" text-anchor="middle" font-size="14" font-weight="800" fill="#7e2712">N</text></g></g>`;
export function desenharPlanta(terra, pecas = [], { simbolos = null, norte = 0, sol = false, avisos = [], tocar = false, atual = null, novas = [] } = {}) {
  const A = AREAS[terra], F = [], D = [], X = c => c * Q, Y = l => l * Q; const cor = { t: '#dcbf84', f: '#a06f45', g: '#8f6440', b: '#cdab70', r: '#5aa3ba', n: '#a06f45', a: '#a9b56a', p: '#d2b884', i: '#cda874', s: '#d6b67c' };
  for (let l = 0; l < LINS; l++) for (let c = 0; c < COLS; c++) {
    const t = A.mapa[l][c], x = X(c), y = Y(l), h = mao(c, l); F.push(`<rect x="${x}" y="${y}" width="${Q + .5}" height="${Q + .5}" fill="${cor[t]}"/>`);
    if (/[fg]/.test(t)) D.push(`<path d="M${x + 8} ${y + 18}h16M${x + 32} ${y + 30}h18M${x + 12} ${y + 44}h20" stroke="#5f3b20" stroke-width="2.500" stroke-linecap="round" opacity=".5"/>`);
    if (/[bg]/.test(t)) D.push(`<path d="M${x + 6} ${y + 10}q6-5 12 0t12 0 12 0 12 0M${x + 6} ${y + 52}q6-5 12 0t12 0 12 0 12 0" fill="none" stroke="#2f7d9c" stroke-width="2.500" opacity=".75"/>`);
    if (t === 'a') D.push([[18, 22, 13], [40, 26, 14], [27, 43, 13]].map(([a, b, r], i) => `<circle cx="${x + a}" cy="${y + b}" r="${r}" fill="${['#5d7f3a', '#4c6f32', '#6a8b44'][i]}"/><circle cx="${x + a - 3}" cy="${y + b - 4}" r="${r * .45}" fill="#86a557"/>`).join(''));
    if (t === 'p') D.push(`<g fill="#8f8478" stroke="#6b6056" stroke-width="1.500"><path d="M${x + 10} ${y + 38}l6-14 14-4 10 10-3 12-16 4z"/><path d="M${x + 34} ${y + 46}l5-9 10-1 5 9-7 6z"/></g>`);
    if (t === 'i') D.push(`<path d="M${x + 8} ${y + 12}l8 10M${x + 26} ${y + 12}l8 10M${x + 44} ${y + 12}l8 10M${x + 14} ${y + 36}l8 10M${x + 34} ${y + 36}l8 10" stroke="#8a6238" stroke-width="2.500" stroke-linecap="round"/>`);
    if (t === 's') D.push(`<path d="M${x + 30 + 8 * (h - .5)} ${y}l-7 15 12 14-10 15 6 16" fill="none" stroke="#8a5630" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>`);
    if (t === 'n') D.push(`<ellipse cx="${x + 30}" cy="${y + 30}" rx="23" ry="20" fill="#5aa3ba" stroke="#8f8478" stroke-width="4" stroke-dasharray="9 5"/><path d="M${x + 17} ${y + 29}q6-5 12 0t12 0" fill="none" stroke="#d6eef0" stroke-width="2.500"/>`);
  }
  if (terra === 'varzea') { const m = []; for (let l = 0; l < 6; l++) m.push(`<path d="M${X(7) + 20 + 26 * mao(l, 3)} ${Y(l) + 74}q9-6 18 0t18 0" fill="none" stroke="#c7e6ea" stroke-width="2.500" stroke-linecap="round"/>`); D.push(m.join(''), `<text x="${X(8)}" y="${Y(4) + 6}" text-anchor="middle" font-size="19" font-weight="700" fill="#123f52" transform="rotate(90 ${X(8)} ${Y(4)})">Rio</text>`); }
  const linhas = [...Array(COLS - 1)].map((_, i) => `M${X(i + 1)} 0V${LINS * Q}`).join('') + [...Array(LINS - 1)].map((_, i) => `M0 ${Y(i + 1)}H${COLS * Q}`).join('');
  const P = [...pecas, ...novas].map(p => `<g class="peca"${novas.length || tocar === 'novas' ? ` opacity="${novas.includes(p) ? 1 : .62}"` : ''}><rect x="${X(p.c) + 4}" y="${Y(p.l) + 4}" width="${Q - 8}" height="${Q - 8}" rx="9" fill="#fdf1da" stroke="${CORES[p.t]}" stroke-width="3"/>${simbolo(p.t, simbolos?.[p.t] ?? 0, 42, X(p.c) + 9, Y(p.l) + 9)}</g>`).join('');
  const W = avisos.map(([c, l]) => `<rect class="erro" x="${X(c) + 1}" y="${Y(l) + 1}" width="${Q - 2}" height="${Q - 2}" rx="10" fill="none" stroke="#e0321a" stroke-width="5"/>`).join('');
  const toques = tocar ? celulas(() => true).map(([c, l]) => { const p = [...pecas, ...novas].find(p => p.c === c && p.l === l); return `<rect class="quadrado${atual && atual[0] === c && atual[1] === l ? ' atual' : ''}" data-c="${c}" data-l="${l}" x="${X(c)}" y="${Y(l)}" width="${Q}" height="${Q}" fill="transparent" role="button" tabindex="0" aria-label="Linha ${l + 1}, coluna ${c + 1}: ${p ? nomeDa(p.t) : terrenos[A.mapa[l][c]]}"/>`; }).join('') : '';
  const S = sol ? `<g transform="translate(${COLS * Q - 34} ${3.5 * Q})"><circle r="19" fill="#ffd35c" stroke="#b5651d" stroke-width="3"/>${[...Array(8)].map((_, i) => `<path d="M0-24v-7" stroke="#b5651d" stroke-width="4" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join('')}</g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 450" class="planta" role="group" aria-label="Planta da comunidade, vista de cima" font-family="Texto,Arial,Helvetica,sans-serif"><rect width="540" height="450" fill="#fdf1da"/>${F.join('')}${D.join('')}<path d="${linhas}" stroke="#5a3a26" stroke-width="1" opacity=".38"/>${P}${W}${S}${norte === null ? '' : rosaDosVentos(COLS * Q - 30, 30, norte)}<rect x="1" y="1" width="538" height="418" fill="none" stroke="#7e2712" stroke-width="2"/><g transform="translate(6 428)"><path d="M0 0v12M0 6h60M60 0v12" stroke="#2a0e10" stroke-width="3" fill="none"/><text x="70" y="12" font-size="18" font-weight="700" fill="#2a0e10">5 passos</text></g>${toques}</svg>`;
}
