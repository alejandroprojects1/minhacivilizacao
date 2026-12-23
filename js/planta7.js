// A planta na Jornada 7: o que o desafio atingiu, onde cabem as construções novas e uma solução possível
import { SIMBOLOS, CORES, OUTRAS, COLS, LINS, Q, celulas, tipoDe, quadrados, temRisco, naBorda, noMundo } from './planta.js';
import { desafios, pecas7, textoDaPeca } from './desafios7.js';

const tr = (d, w = 3) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, ch = d => `<path d="${d}" fill="currentColor"/>`, oco = d => `<path d="${d}" fill="#fdf1da"/>`, bola = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
Object.assign(OUTRAS, pecas7);
Object.assign(SIMBOLOS, {
  silo: [ch('M20 2l12 11H8zM10 15h20v14H10z') + oco('M17 19h6v7h-6z') + tr('M12 31v6M20 31v6M28 31v6')],
  horta: [tr('M5 34h30M12 34V20M20 34V14M28 34V20') + bola(12, 16, 4) + bola(20, 9, 4.5) + bola(28, 16, 4)],
  pouso: [ch('M20 4l17 13H3z') + tr('M8 18v18M32 18v18M13 29h14M15 29v7M25 29v7')],
  tanque: [tr('M4 14v14q0 7 7 7h18q7 0 7-7V14', 4) + tr('M9 19q5-4 11 0t11 0M9 27q5-4 11 0t11 0')],
  arvores: [ch('M13 5q10 2 9 12-1 8-9 8T4 17Q3 7 13 5zM29 14q7 2 7 9t-7 7-7-7 7-9z') + tr('M13 22v14M29 28v8', 3.4)],
  palafita: [ch('M20 3l14 11h-3v10H9V14H6z') + tr('M4 26h32M9 27v10M20 27v10M31 27v10', 3)],
  novos: [ch('M20 4q15 14 15 30H5Q5 18 20 4z') + oco('M15 34q0-10 5-10t5 10z') + tr('M9 18h22', 2)],
  encontro: [tr('M5 7q15 9 30 0M6 6v30M34 6v30', 3.2) + bola(14, 28, 4) + bola(26, 28, 4) + bola(20, 21, 4)],
  cura: [ch('M20 34Q4 23 4 13q0-8 8-8 5 0 8 5 3-5 8-5 8 0 8 8 0 10-16 21z')],
  ervas: [tr('M20 36V12') + ch('M19 24Q6 24 6 12q13 0 13 12zM21 18Q21 6 34 5q0 13-13 13zM21 31q0-9 11-10 0 10-11 10z')],
  fossa: [ch('M3 14h34l-6 21H9z') + `<path d="M12 21q8-6 16 0-2 9-8 9t-8-9z" fill="#fdf1da"/>` + tr('M14 9l-3-5M20 9V3M26 9l3-5', 2.6)],
  cozinha: [ch('M6 19h28q0 15-14 15T6 19z') + tr('M4 17h32M14 11q-4-4 0-8M21 11q-4-4 0-8M28 11q-4-4 0-8', 2.8)],
  composto: [ch('M4 34q3-20 16-20t16 20z') + tr('M20 14V5M20 9q6 0 7-5M20 9q-6 0-7-5', 2.6)],
  lentilha: [bola(12, 27, 5.500) + bola(24, 29, 5.500) + bola(31, 20, 4.500) + bola(19, 18, 5) + tr('M8 14Q14 4 26 8M26 8q4 1 6-3', 3)]
});
Object.assign(CORES, { silo: '#6b5a10', horta: '#3f6126', pouso: '#7a4a1c', tanque: '#1f5f80', arvores: '#2f6a2c', palafita: '#7e2712', novos: '#1f6f63', encontro: '#1f6f63', cura: '#a5341a', ervas: '#4b7f2d', fossa: '#5b3f2a', cozinha: '#a5430f', composto: '#5b3f2a', lentilha: '#4b7f2d' });

// ---------- o que o desafio atingiu
// na cheia, "zona" é o conjunto de quadrados em que a água chegou: a parte mais baixa e perto da água, até as duas casas mais expostas
export function atingidos(carta, terra, todas) {
  const de = t => todas.filter(p => p.t === t), E = desafios[carta].perdas; if (carta !== 'cheia') return { zona: new Set(), onde: todas.filter(p => E[p.t]) };
  const v = terra === 'varzea', fundo = p => v ? p.c : -p.l, casas = de('casa').sort((a, b) => fundo(b) - fundo(a)).slice(0, 2), rocas = de('roca'), zona = new Set(), [agua] = de('agua'); const base = v ? Math.min(5, Math.max(...rocas.map(p => p.c))) : Math.max(0, Math.min(...rocas.map(p => p.l)));
  celulas((c, l) => v ? c >= base : l <= base).forEach(([c, l]) => zona.add(c + l * COLS)); for (const h of casas) celulas((c, l) => v ? l === h.l && c >= h.c : c === h.c && l <= h.l).forEach(([c, l]) => zona.add(c + l * COLS)); if (!v) celulas((c, l) => Math.abs(c - agua.c) <= 1 && Math.abs(l - agua.l) <= 1).forEach(([c, l]) => zona.add(c + l * COLS));
  return { zona, onde: todas.filter(p => zona.has(p.c + p.l * COLS) && E[p.t] && (p.t !== 'casa' || casas.includes(p))) };
}
export const naZona = (zona, c, l) => zona.has(c + l * COLS);
// a mancha de água, para desenhar por cima da planta
export const mancharZona = zona => `<g class="mancha">${[...zona].map(i => `<rect x="${(i % COLS) * Q - 1}" y="${Math.floor(i / COLS) * Q - 1}" width="${Q + 2}" height="${Q + 2}" fill="#2f7d9c"/>`).join('')}</g>`;

// ---------- onde cada construção nova pode ficar. "f" afrouxa as distâncias quando a planta da dupla é apertada demais
const REGRA = {
  silo: x => !x.risco && x.ate('praca') <= 4 + x.f,
  horta: x => x.carta === 'cheia' ? x.zona : x.ate('agua') <= 4 + x.f && x.ate('curral') >= 2,
  pouso: x => x.borda && !x.risco,
  tanque: x => !x.ladeira && (x.carta === 'doenca' ? x.ate('curral') >= Math.max(2, 3 - x.f) && x.ate('praca') <= 3 + x.f : x.ate('roca') <= 2 + x.f),
  arvores: x => x.ate('roca') <= 2 + x.f,
  palafita: x => x.zona,
  casa: x => !x.risco && !x.zona && (x.carta === 'doenca' ? x.ate('casa') >= Math.max(1, 2 - Math.floor(x.f / 2)) : x.ate('praca') <= 4 + x.f),
  novos: x => x.borda && !x.risco && x.ate('agua') <= 6 + x.f,
  encontro: x => x.ate('praca') <= 3 + x.f,
  cura: x => !x.risco && x.ate('casa') >= Math.max(1, 2 - Math.floor(x.f / 2)) && x.ate('praca') <= 5 + x.f,
  ervas: x => x.ate('agua') <= 4 + x.f,
  fossa: x => x.ate('agua') >= Math.max(2, 3 - x.f) && x.ate('casa') >= Math.max(1, 2 - Math.floor(x.f / 2)),
  cozinha: x => x.ate('praca') <= 3 + x.f,
  composto: x => x.ate('curral') <= 3 + x.f && x.ate('agua') >= Math.max(2, 3 - x.f),
  lentilha: x => x.ate('roca') <= 2 + x.f
};
// "ctx": { carta, terra, pecas (o que ficou de pé), zona, ocupado(c, l) que diz por que um quadrado não serve, f }
export const livre7 = (ctx, c, l) => !/[rnpa]/.test(tipoDe(ctx.terra, c, l)) && !ctx.pecas.some(p => p.c === c && p.l === l) && !ctx.ocupado?.(c, l);
export function cabe7(ctx, t, c, l, novas = []) {
  if (!livre7(ctx, c, l)) return false; const p = { c, l }, todas = [...ctx.pecas, ...novas.filter(n => n.c !== c || n.l !== l)];
  return REGRA[t]({ carta: ctx.carta, f: ctx.f || 0, risco: temRisco(ctx.terra, c, l), ladeira: /[is]/.test(tipoDe(ctx.terra, c, l)), zona: naZona(ctx.zona, c, l), borda: naBorda(c, l), ate: k => Math.min(99, ...todas.filter(q => q.t === k).map(q => quadrados(p, q))) });
}
// uma solução para as duas construções, ou null
export function resolver7(ctx, lista) {
  const L = celulas((c, l) => livre7(ctx, c, l)), centro = ctx.pecas.find(p => p.t === 'praca'), op = lista.map(t => L.filter(([c, l]) => cabe7(ctx, t, c, l)).sort((a, b) => quadrados({ c: a[0], l: a[1] }, centro) - quadrados({ c: b[0], l: b[1] }, centro)));
  for (const a of op[0]) for (const b of op[1]) { if (a === b) continue; const n = [{ t: lista[0], c: a[0], l: a[1] }, { t: lista[1], c: b[0], l: b[1] }]; if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) > 1 && n.every(p => cabe7(ctx, p.t, p.c, p.l, n))) return n; }
  for (const a of op[0]) for (const b of op[1]) { const n = [{ t: lista[0], c: a[0], l: a[1] }, { t: lista[1], c: b[0], l: b[1] }]; if (a !== b && n.every(p => cabe7(ctx, p.t, p.c, p.l, n))) return n; } return null;
}
// afrouxa as regras só até existir uma solução; se nem assim couber, deixa de lado os caminhos e as obras
export function preparar(ctx, lista) { for (const livre of [false, true]) for (let f = 0; f < 7; f++) { const x = { ...ctx, f, ocupado: livre ? null : ctx.ocupado }, s = resolver7(x, lista); if (s) return { ...x, solucao: s }; } return { ...ctx, f: 9, ocupado: null, solucao: null }; }
export const conferir7 = (ctx, novas) => novas.map(p => { const ok = cabe7(ctx, p.t, p.c, p.l, novas); return { t: p.t, ok, texto: textoDaPeca(ctx.carta, p.t).confere[ok ? 0 : 1], onde: ok ? [] : [[p.c, p.l]] }; });
export { noMundo, LINS };
