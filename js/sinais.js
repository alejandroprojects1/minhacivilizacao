// As medidas dos sinais, das letras e da moeda, sem nada de tela: servem ao jogo e ao código da visita
export const COLS = 5, LINS = 7, N = 12;   // N: a face da moeda tem 12 por 12 pontos
export const FEITAS = ['barro', 'concha', 'cobre'], FORMAS = ['redonda', 'furada', 'quadrada'];
export const bonsNumeros = n => Array.isArray(n) && n.length === 10 && n.every(s => typeof s === 'string' && /^[01]{35}$/.test(s) && s.includes('1'));
export const boaMoeda = m => !!m && FEITAS.includes(m.feita) && FORMAS.includes(m.forma) && Array.isArray(m.face) && m.face.length === N && m.face.every(l => /^[01]{12}$/.test(l));
// onde cabe um ponto em cada forma de moeda: a furada não tem centro, e a redonda não tem cantos
export const podeNaFace = (forma, x, y) => x >= 0 && y >= 0 && x < N && y < N && !(forma === 'furada' && x > 3 && x < 8 && y > 3 && y < 8 && (x === 5 || x === 6 || y === 5 || y === 6)) && !(forma !== 'quadrada' && Math.hypot(x - 5.5, y - 5.5) > 6.6);
// do símbolo pintado ficam só os contornos, como em um carimbo; se sobrar pouco, vai o símbolo cheio
export function carimbo(simbolo, forma) { const cor = (x, y) => +(simbolo?.[y]?.[x] || 0), beira = (x, y) => cor(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => cor(x + a, y + b) < cor(x, y)), faz = f => Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => podeNaFace(forma, x, y) && f(x, y) ? 1 : 0).join('')), l = faz(beira); return l.join('').replace(/0/g, '').length < 8 ? faz(cor) : l; }

// ---------- o alfabeto do povo: 26 letras, cada uma com um sinal na mesma grade de 5 por 7 pontos dos números
export const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', PALAVRA = 10;   // PALAVRA: quantas letras cabem na palavra do povo
export const sinalBom = s => typeof s === 'string' && /^[01]{35}$/.test(s) && s.includes('1');
// as letras do povo não usam acento: "ÁGUA" vira "AGUA". O que não é letra nem número vira um espaço
export const semAcento = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
export const letrasDe = t => [...new Set(semAcento(t).replace(/[^A-Z]/g, ''))];
export const letra = (L, c) => L?.[LETRAS.indexOf(c)] || '';
// um alfabeto pode vir incompleto: o código da visita leva só as letras que o povo usou
export const boasLetras = L => Array.isArray(L) && L.length === LETRAS.length && L.every(s => s === '' || sinalBom(s)) && L.some(Boolean), alfabetoInteiro = L => boasLetras(L) && L.every(Boolean);
export const boaPalavra = p => typeof p === 'string' && p.length >= 2 && p.length <= PALAVRA && /^[A-Z]+$/.test(p);
export const escreve = (L, t) => boasLetras(L) && letrasDe(t).every(c => letra(L, c));
// o mesmo desenho em outro canto da grade continua sendo o mesmo sinal
export const formaDe = s => { const p = [...s].flatMap((c, i) => c === '1' ? [[i % COLS, Math.floor(i / COLS)]] : []), x = Math.min(...p.map(q => q[0])), y = Math.min(...p.map(q => q[1])); return p.map(q => `${q[0] - x},${q[1] - y}`).join(' '); };

// quanto dois sinais parecem diferentes para quem olha: um ponto fora do lugar por uma casa pesa pouco; um ponto longe de tudo pesa muito
const VISTOS = new Map(), pontosDe = s => { if (!VISTOS.has(s)) VISTOS.set(s, formaDe(s).split(' ').map(q => q.split(',').map(Number))); return VISTOS.get(s); };
export function diferenca(a, b) {
  const A = pontosDe(a), B = pontosDe(b), falta = (P, Q, dx, dy) => P.reduce((n, [x, y]) => { const d = Math.min(...Q.map(([u, v]) => Math.max(Math.abs(x + dx - u), Math.abs(y + dy - v)))); return n + (d ? d > 1 ? 3 : .4 : 0); }, 0); let m = Infinity;
  for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) m = Math.min(m, falta(A, B, dx, dy) + falta(B, A, -dx, -dy)); return m;
}

// completa o alfabeto com os traços da própria dupla: um sinal pode virar, espelhar, ganhar um ponto ou uma barra. Nenhum se repete
export function completarLetras(L, fora = []) {
  const base = L.filter(sinalBom), usados = new Set([...base, ...fora.filter(sinalBom)].map(formaDe)), S = L.map(s => sinalBom(s) ? s : ''); if (!base.length) return S;
  const le = s => (x, y) => x >= 0 && y >= 0 && x < COLS && y < LINS && s[y * COLS + x] === '1', faz = f => { let t = ''; for (let y = 0; y < LINS; y++) for (let x = 0; x < COLS; x++) t += f(x, y) ? 1 : 0; return t; };
  const gira = s => { const v = le(s); return [faz((x, y) => v(COLS - 1 - x, y)), faz((x, y) => v(x, LINS - 1 - y)), faz((x, y) => v(COLS - 1 - x, LINS - 1 - y))]; };
  // um ponto só aparece bem quando não encosta em nenhum traço
  const livre = (v, x, y) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (v(x + a, y + b)) return false; return true; }, PONTOS = [[2, 0], [2, 6], [4, 3], [0, 3], [4, 0], [0, 6], [4, 6], [0, 0], [2, 3]];
  const comPonto = s => { const v = le(s); return PONTOS.filter(([x, y]) => livre(v, x, y)).map(([a, b]) => faz((x, y) => v(x, y) || x === a && y === b)); }, comBarra = s => { const v = le(s); return [[3, 1], [6, 0], [0, 0], [1, 1], [5, 1]].map(([l, m]) => faz((x, y) => v(x, y) || y === l && x >= m && x <= COLS - 1 - m)).filter(t => [...t].filter((c, i) => c !== s[i]).length > 1); };
  // cada traço da dupla tem a sua fila de variações; as letras que faltam tiram uma de cada fila, por vez
  const filas = base.map((s, i) => { const g = [s, ...gira(s)], p = g.map(comPonto), b = g.map(comBarra), l = [...g.slice(1)]; for (let k = 0; k < 9; k++) for (let j = 0; j < 4; j++) { const q = (j + i) % 4; if (p[q][k]) l.push(p[q][k]); if (b[q][k]) l.push(b[q][k]); } return l; });
  // primeiro entram as variações bem diferentes; as parecidas só servem se faltar
  let n = 0, giro = 7, nivel = 0; const NIVEIS = [3, 1.5, 0], postos = [...base]; let vez = filas.map(f => [...f]);
  const nova = () => { for (; nivel < NIVEIS.length; nivel++, vez = filas.map(f => [...f])) for (let t = 0; t < vez.length; t++) { const f = vez[n++ % vez.length]; while (f.length) { const s = f.shift(), q = formaDe(s); if (!usados.has(q) && postos.every(p => diferenca(p, s) >= NIVEIS[nivel])) { usados.add(q); postos.push(s); return s; } } } for (;;) { const s = [...base[n++ % base.length]]; for (let k = 0; k < 2; k++) { giro = giro * 16807 % 2147483647; const i = giro % 35; s[i] = s[i] === '1' ? '0' : '1'; } const t = s.join(''); if (t.includes('1') && !usados.has(formaDe(t))) { usados.add(formaDe(t)); return t; } } };
  return S.map(s => s || nova());
}
