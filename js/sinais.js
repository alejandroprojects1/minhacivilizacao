// As medidas dos sinais e da moeda, sem nada de tela: servem ao jogo e ao código da visita
export const COLS = 5, LINS = 7, N = 12;   // N: a face da moeda tem 12 por 12 pontos
export const FEITAS = ['barro', 'concha', 'cobre'], FORMAS = ['redonda', 'furada', 'quadrada'];
export const bonsNumeros = n => Array.isArray(n) && n.length === 10 && n.every(s => typeof s === 'string' && /^[01]{35}$/.test(s) && s.includes('1'));
export const boaMoeda = m => !!m && FEITAS.includes(m.feita) && FORMAS.includes(m.forma) && Array.isArray(m.face) && m.face.length === N && m.face.every(l => /^[01]{12}$/.test(l));
// onde cabe um ponto em cada forma de moeda: a furada não tem centro, e a redonda não tem cantos
export const podeNaFace = (forma, x, y) => x >= 0 && y >= 0 && x < N && y < N && !(forma === 'furada' && x > 3 && x < 8 && y > 3 && y < 8 && (x === 5 || x === 6 || y === 5 || y === 6)) && !(forma !== 'quadrada' && Math.hypot(x - 5.5, y - 5.5) > 6.6);
// do símbolo pintado ficam só os contornos, como em um carimbo; se sobrar pouco, vai o símbolo cheio
export function carimbo(simbolo, forma) { const cor = (x, y) => +(simbolo?.[y]?.[x] || 0), beira = (x, y) => cor(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => cor(x + a, y + b) < cor(x, y)), faz = f => Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => podeNaFace(forma, x, y) && f(x, y) ? 1 : 0).join('')), l = faz(beira); return l.join('').replace(/0/g, '').length < 8 ? faz(cor) : l; }
