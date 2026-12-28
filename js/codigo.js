// A civilização em um código: transforma o trabalho da dupla em um link e em quadradinhos (código QR), e lê de volta
// Tudo fica dentro do próprio link, depois do #: nada é enviado para a internet, e não há nome de estudante.
import { AREAS, COLS, LINS, OFICIOS, tipoDe, doModelo, crescer, resolver5 } from './planta.js';
import { atingidos, preparar } from './planta7.js';
import { desafios, ordemDesafios, vizinhos } from './desafios7.js';
import { paradas } from './conteudo3.js';
import { bonsNumeros, boaMoeda, carimbo, FEITAS, FORMAS, LETRAS, PALAVRA, letra, letrasDe, boasLetras, boaPalavra, escreve } from './sinais.js';

// ---------- textos e números viram uma fila de bytes
export const LIMITE = { povo: 24, porque: 140, mudou: 110, licao: 110, moeda: 14, gostei: 120, pergunta: 100, sugestao: 100 };   // letras de cada texto
const GOVERNOS = ['conselho', 'assembleia', 'lideranca'], FEITO = ['madeira', 'pedra', 'barro'], TIPOS = ['agua', 'casa', 'casa', 'casa', 'casa', 'casa', 'praca', 'roca', 'roca', 'curral'], NADA = 63, VERSAO = 1;
const TROCA = { '“': '"', '”': '"', '‘': "'", '’': "'", '–': '-', '—': '-', '…': '...' };
export const limparTexto = (t, max) => [...String(t || '').replace(/[“”‘’–—…]/g, c => TROCA[c])].map(c => { const n = c.codePointAt(0); return n < 32 || n > 126 && n < 160 ? ' ' : n > 255 ? '' : c; }).join('').replace(/\s+/g, ' ').trim().slice(0, max);
const bytesDe = (t, max) => { const s = limparTexto(t, max); return [s.length, ...[...s].map(c => c.charCodeAt(0))]; };
function leitor(b) { let i = 0; return { byte() { if (i >= b.length) throw new Error('curto'); return b[i++]; }, texto(max) { const n = this.byte(); if (n > max) throw new Error('longo'); let s = ''; for (let k = 0; k < n; k++) s += String.fromCharCode(this.byte()); return limparTexto(s, max); }, resto: () => b.slice(i) }; }
export const crc = b => { let c = 0xffff; for (const x of b) { c ^= x << 8; for (let i = 0; i < 8; i++) c = (c & 0x8000 ? c << 1 ^ 0x1021 : c << 1) & 0xffff; } return c; };

// ---------- dois bytes viram três letras de um alfabeto que cabe em qualquer endereço
const ALFA = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-+$/:';
function embrulhar(b) { if (b.length % 2) b = [...b, 0]; const c = crc(b); let s = ''; for (let l = [c >> 8, c & 255, ...b], i = 0; i < l.length; i += 2) { const v = l[i] * 256 + l[i + 1]; s += ALFA[v % 41] + ALFA[Math.floor(v / 41) % 41] + ALFA[Math.floor(v / 1681)]; } return s + 'Z'; }
function abrir(s) { if (!/Z$/.test(s) || (s.length - 1) % 3 || s.length > 1200) throw new Error('formato'); const b = []; for (let i = 0; i < s.length - 1; i += 3) { const [x, y, z] = [0, 1, 2].map(k => ALFA.indexOf(s[i + k])); if (x < 0 || y < 0 || z < 0) throw new Error('letra'); const v = x + y * 41 + z * 1681; if (v > 65535) throw new Error('valor'); b.push(v >> 8, v & 255); } const d = b.slice(2); if (b[0] * 256 + b[1] !== crc(d)) throw new Error('conferência'); return d; }

// o símbolo do povo tem 144 quadradinhos, com cinco tintas possíveis
const daPintura = l => { let n = 0n; for (const c of l.join('')) n = n * 5n + BigInt(c); const b = []; for (let i = 0; i < 42; i++) { b.unshift(Number(n & 255n)); n >>= 8n; } return b; };
const paraPintura = b => { let n = 0n; for (const x of b) n = n << 8n | BigInt(x); let s = ''; for (let i = 0; i < 144; i++) { s = n % 5n + s; n /= 5n; } return s.match(/.{12}/g); };

// a rota da Jornada 3: até oito paradas, cada uma em meio byte. A ordem desta lista não pode mudar
const ROTA = ['arabia', 'india', 'sudeste', 'australia', 'europa', 'china', 'siberia', 'beringia', 'norte', 'brasil', 'chile'], rotaCerta = r => Array.isArray(r) && r.length > 0 && r.length <= 8 && r.every((id, i) => paradas[id] && (!i || paradas[r[i - 1]].segue.includes(id)));
const daRota = r => { const n = rotaCerta(r) ? [r.length, ...r.map(id => ROTA.indexOf(id))] : []; return Array.from({ length: 5 }, (_, i) => (n[i * 2] ?? 0) << 4 | (n[i * 2 + 1] ?? 0)); };
const paraRota = b => { const n = b.flatMap(x => [x >> 4, x & 15]), r = n.slice(1, 1 + n[0]).map(i => ROTA[i]); return rotaCerta(r) ? r : []; };
export const LICENCAS = ['livre', 'credito', 'perguntar'];   // como outras pessoas podem usar o trabalho; escolhida na Jornada 8

// os dez sinais e a face da moeda são pontos marcados ou vazios: oito pontos cabem em um byte
const daGrade = t => (t.padEnd(Math.ceil(t.length / 8) * 8, '0').match(/.{8}/g)).map(x => parseInt(x, 2)), paraGrade = (b, n) => b.map(x => x.toString(2).padStart(8, '0')).join('').slice(0, n);
const daMoeda = D => [...(bonsNumeros(D.numeros) ? daGrade(D.numeros.join('')) : []), ...(boaMoeda(D.moeda) ? [FEITAS.indexOf(D.moeda.feita) | FORMAS.indexOf(D.moeda.forma) << 2, ...daGrade(D.moeda.face.join('')), ...bytesDe(D.moeda.nome, LIMITE.moeda)] : [])];

// do alfabeto vão só as letras do nome do povo e da palavra: 26 marcas dizem quais são, e cada uma ocupa 35 pontos
const levaLetras = D => boasLetras(D.letras) && escreve(D.letras, D.povo), palavraDe = D => boaPalavra(D.palavra) && escreve(D.letras, D.palavra) ? D.palavra : '';
const daLetras = D => { if (!levaLetras(D)) return []; const p = palavraDe(D), u = letrasDe(D.povo + ' ' + p); return [...daGrade([...LETRAS].map(c => +u.includes(c)).join('')), ...(u.length ? daGrade([...LETRAS].filter(c => u.includes(c)).map(c => letra(D.letras, c)).join('')) : []), ...bytesDe(p, PALAVRA)]; };
const paraLetras = r => { const bytes = n => Array.from({ length: n }, () => r.byte()), tem = paraGrade(bytes(4), 26), n = tem.replace(/0/g, '').length, l = n ? paraGrade(bytes(Math.ceil(n * 35 / 8)), n * 35).match(/.{35}/g) : []; let k = 0; const letras = [...tem].map(c => c === '1' ? l[k++] : ''), palavra = r.texto(PALAVRA); if (n && !boasLetras(letras) || palavra && !(boaPalavra(palavra) && escreve(letras, palavra))) throw new Error('letras'); return { letras: n ? letras : null, palavra }; };

// ---------- a civilização inteira: povo, símbolo, planta, desafio, decisão e textos
export function guardarCivilizacao(D) {
  const casa = p => p ? p.c + p.l * COLS : NADA, fila = t => { const l = D.pecas.filter(p => p.t === t); return l; }, usadas = {}, C = desafios[D.carta], lisa = Array.isArray(D.simbolo) && D.simbolo.length === 12 && D.simbolo.every(l => /^[0-4]{12}$/.test(l));
  const b = [VERSAO, (D.terra === 'encosta' ? 1 : 0) | (D.material === 'pedra' ? 2 : 0) | GOVERNOS.indexOf(D.governo) << 2 | D.cuidado << 4 | D.afetado << 5, ordemDesafios.indexOf(D.carta) | Object.keys(C.saidas).indexOf(D.saida) << 3 | FEITO.indexOf(D.feitoDe) << 5 | (lisa ? 128 : 0), D.portal.x | D.portal.y << 3 | (levaLetras(D) ? 64 : 0), D.portal.z | (LICENCAS.indexOf(D.licenca) + 1) << 3 | (D.definitiva ? 32 : 0) | (bonsNumeros(D.numeros) ? 64 : 0) | (boaMoeda(D.moeda) ? 128 : 0), ...daRota(D.rota)];
  for (const t of TIPOS) { const k = usadas[t] = (usadas[t] ?? -1) + 1; b.push(casa(fila(t)[k])); } for (const t of OFICIOS) b.push(casa(D.oficinas.find(p => p.t === t))); for (const p of D.novas) b.push(casa(p)); if (lisa) b.push(...daPintura(D.simbolo));
  return 'V' + embrulhar([...b, ...bytesDe(D.povo, LIMITE.povo), ...bytesDe(D.porque, LIMITE.porque), ...bytesDe(D.mudou, LIMITE.mudou), ...bytesDe(D.licao, LIMITE.licao), ...daMoeda(D), ...daLetras(D)]);
}
// devolve a civilização, ou null se o código estiver cortado ou estragado
export function lerCivilizacao(s) {
  try {
    s = String(s || '').trim(); if (s[0] !== 'V') return null; const b = abrir(s.slice(1)), r = leitor(b); if (r.byte() !== VERSAO) return null; const a = r.byte(), e = r.byte(), p1 = r.byte(), p2 = r.byte(), rota = paraRota([0, 1, 2, 3, 4].map(() => r.byte())), terra = a & 1 ? 'encosta' : 'varzea', carta = ordemDesafios[e & 7], saida = Object.keys(desafios[carta].saidas)[e >> 3 & 3], S = desafios[carta].saidas[saida]; const portal = { x: p1 & 7, y: p1 >> 3 & 7, z: p2 & 7 };
    if (!S || !GOVERNOS[a >> 2 & 3] || !FEITO[e >> 5 & 3] || (a >> 5 & 3) > 2 || Object.values(portal).some(v => v < 1 || v > 5)) return null;
    const lugar = t => { const i = r.byte(); if (i === NADA) return null; const c = i % COLS, l = Math.floor(i / COLS); if (l >= LINS || /[rnpa]/.test(tipoDe(terra, c, l))) throw new Error('lugar'); return { t, c, l }; };
    const pecas = TIPOS.map(lugar), oficinas = OFICIOS.map(lugar), novas = S.constroi.map(lugar); if (pecas.some((p, i) => !p && (i < 3 || i > 5)) || [...oficinas, ...novas].some(p => !p)) return null; const de = [...pecas.filter(Boolean), ...oficinas], unico = l => new Set(l.map(p => p.c + p.l * COLS)).size === l.length; if (!unico(de) || !unico(novas) || !AREAS[terra]) return null;
    const simbolo = e & 128 ? paraPintura(Array.from({ length: 42 }, () => r.byte())) : null, povo = r.texto(LIMITE.povo), porque = r.texto(LIMITE.porque), mudou = r.texto(LIMITE.mudou), licao = r.texto(LIMITE.licao), bytes = n => Array.from({ length: n }, () => r.byte()), numeros = p2 & 64 ? paraGrade(bytes(44), 350).match(/.{35}/g) : null; let moeda = null; if (p2 & 128) { const f = r.byte(); moeda = { feita: FEITAS[f & 3], forma: FORMAS[f >> 2 & 3], face: paraGrade(bytes(18), 144).match(/.{12}/g), nome: r.texto(LIMITE.moeda) }; } const alfa = p1 & 64 ? paraLetras(r) : { letras: null, palavra: '' }; if (numeros && !bonsNumeros(numeros) || moeda && !boaMoeda(moeda) || povo.length < 2 || r.resto().some(x => x)) return null;
    return { terra, material: a & 2 ? 'pedra' : 'barro', governo: GOVERNOS[a >> 2 & 3], cuidado: a >> 4 & 1, afetado: a >> 5 & 3, carta, saida, feitoDe: FEITO[e >> 5 & 3], portal, pecas: pecas.filter(Boolean), oficinas, novas, simbolo, povo, porque, mudou, licao, rota, licenca: LICENCAS[(p2 >> 3 & 3) - 1] || null, definitiva: !!(p2 & 32), numeros, moeda, ...alfa, marca: crc(b) };
  } catch { return null; }
}
export const marcaDe = s => { try { return crc(abrir(s.slice(1))); } catch { return 0; } };
// a moeda e o alfabeto podem ter chegado depois do primeiro código; os comentários feitos para o código antigo continuam valendo
export const marcasDe = D => [D, { ...D, letras: null }, { ...D, numeros: null, moeda: null }, { ...D, letras: null, numeros: null, moeda: null }].map(d => marcaDe(guardarCivilizacao(d)));

// ---------- o comentário que volta: quem visitou, o que chamou a atenção, uma pergunta e uma sugestão
export const guardarComentario = C => 'C' + embrulhar([VERSAO, C.para >> 8, C.para & 255, ...bytesDe(C.de, LIMITE.povo), ...bytesDe(C.gostei, LIMITE.gostei), ...bytesDe(C.pergunta, LIMITE.pergunta), ...bytesDe(C.sugestao, LIMITE.sugestao)]);
export function lerComentario(s) {
  try { s = String(s || '').trim(); if (s[0] !== 'C') return null; const r = leitor(abrir(s.slice(1))); if (r.byte() !== VERSAO) return null; const para = r.byte() * 256 + r.byte(), de = r.texto(LIMITE.povo), gostei = r.texto(LIMITE.gostei), pergunta = r.texto(LIMITE.pergunta), sugestao = r.texto(LIMITE.sugestao); return gostei && !r.resto().some(x => x) ? { para, de, gostei, pergunta, sugestao } : null; } catch { return null; }
}

// ---------- a galeria deste aparelho: os códigos das civilizações já abertas aqui. A versão nova de um povo troca a antiga
const GALERIA = 'minha-civilizacao-galeria', MAXIMO = 24;
export const lerGaleria = () => { try { const l = JSON.parse(localStorage.getItem(GALERIA)); return Array.isArray(l) ? l.filter(s => typeof s === 'string' && lerCivilizacao(s)) : []; } catch { return []; } };
export function porNaGaleria(...codigos) {
  const chave = d => d.povo + '|' + (d.simbolo || []).join(''); let l = lerGaleria(), n = 0; for (const s of codigos) { const d = lerCivilizacao(s); if (!d || vizinhoDe(d) >= 0 || l.includes(s)) continue; l = [...l.filter(x => chave(lerCivilizacao(x)) !== chave(d)), s]; n++; }
  if (n) try { localStorage.setItem(GALERIA, JSON.stringify(l.slice(-MAXIMO))); } catch { return 0; } return n;
}
export const tirarDaGaleria = s => { try { localStorage.setItem(GALERIA, JSON.stringify(lerGaleria().filter(x => x !== s))); } catch {} };

// ---------- o link: usa o endereço em que o jogo está aberto, se outra pessoa também puder abrir
const SITE = 'https://alejandroprojects1.github.io/minhacivilizacao/';
export const endereco = () => { const { protocol, hostname, origin, pathname } = location; return protocol === 'https:' && /\.github\.io$/.test(hostname) || /^(localhost|127\.0\.0\.1)$/.test(hostname) ? origin + pathname.replace(/index\.html$/, '') : SITE; };
export const linkDe = s => `${endereco()}#${s}`;
// acha o código em um link colado ou no próprio texto
export const acharCodigo = t => (String(t || '').match(/(?:^|#|\s)([VC][0-9A-Z+$/:-]{20,}Z)(?=\s|$)/) || [])[1] || '';

// ---------- código QR, nível L: um pedaço comum para o endereço e outro, mais compacto, para as letras maiúsculas
const QRL = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:', ECC = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], BLOCOS = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25];
const modulos = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return r; }, cabem = v => Math.floor(modulos(v) / 8) - ECC[v] * BLOCOS[v];
const vezes = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = z << 1 ^ (z >>> 7) * 0x11d; z ^= (y >>> i & 1) * x; } return z & 255; };
function correcao(dados, n) { const g = Array(n).fill(0); g[n - 1] = 1; let r = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { g[j] = vezes(g[j], r); if (j + 1 < n) g[j] ^= g[j + 1]; } r = vezes(r, 2); } const o = Array(n).fill(0); for (const b of dados) { const f = b ^ o.shift(); o.push(0); g.forEach((k, i) => { o[i] ^= vezes(k, f); }); } return o; }
export function quadradinhos(texto) {
  const corte = texto.indexOf('#') + 1, inicio = [...new TextEncoder().encode(texto.slice(0, corte))], fim = texto.slice(corte); if ([...fim].some(c => !QRL.includes(c))) throw new Error('letra fora do código');
  const montar = v => { const B = [], por = (x, n) => { for (let i = n - 1; i >= 0; i--) B.push(x >>> i & 1); }; if (inicio.length) { por(4, 4); por(inicio.length, v < 10 ? 8 : 16); inicio.forEach(x => por(x, 8)); } por(2, 4); por(fim.length, v < 10 ? 9 : v < 27 ? 11 : 13); for (let i = 0; i + 1 < fim.length; i += 2) por(QRL.indexOf(fim[i]) * 45 + QRL.indexOf(fim[i + 1]), 11); if (fim.length % 2) por(QRL.indexOf(fim.at(-1)), 6); return B; };
  let v = 1, B; for (; ; v++) { if (v > 40) throw new Error('texto longo demais'); B = montar(v); if (B.length <= cabem(v) * 8) break; } const total = cabem(v) * 8; for (let i = 0; i < 4 && B.length < total; i++) B.push(0); while (B.length % 8) B.push(0); const D = []; for (let i = 0; i < B.length; i += 8) D.push(parseInt(B.slice(i, i + 8).join(''), 2)); for (let p = 0xec; D.length < total / 8; p ^= 0xfd) D.push(p);
  // os dados vão em blocos, com a correção de erros de cada um
  const nb = BLOCOS[v], ne = ECC[v], bruto = Math.floor(modulos(v) / 8), curtos = nb - bruto % nb, tam = Math.floor(bruto / nb), bl = []; for (let i = 0, k = 0; i < nb; i++) { const d = D.slice(k, k + tam - ne + (i < curtos ? 0 : 1)); k += d.length; const c = correcao(d, ne); if (i < curtos) d.push(-1); bl.push([...d, ...c]); } const F = []; for (let i = 0; i < bl[0].length; i++) for (const b of bl) if (b[i] >= 0) F.push(b[i]);
  const n = v * 4 + 17, M = Array.from({ length: n }, () => Array(n).fill(false)), fixo = Array.from({ length: n }, () => Array(n).fill(false)), pr = (x, y, k) => { M[y][x] = !!k; fixo[y][x] = true; };
  for (let i = 0; i < n; i++) { pr(6, i, i % 2 === 0); pr(i, 6, i % 2 === 0); } for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)), X = cx + x, Y = cy + y; if (X >= 0 && Y >= 0 && X < n && Y < n) pr(X, Y, d !== 2 && d !== 4); }
  if (v > 1) { const q = Math.floor(v / 7) + 2, passo = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (q * 2 - 2)) * 2, A = [6]; for (let p = n - 7; A.length < q; p -= passo) A.splice(1, 0, p); A.forEach((x, i) => A.forEach((y, j) => { if (!i && !j || !i && j === q - 1 || i === q - 1 && !j) return; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) pr(x + a, y + b, Math.max(Math.abs(a), Math.abs(b)) !== 1); })); }
  const formato = m => { const d = 1 << 3 | m; let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 0x537; const b = (d << 10 | r) ^ 0x5412, bit = i => b >>> i & 1; for (let i = 0; i <= 5; i++) pr(8, i, bit(i)); pr(8, 7, bit(6)); pr(8, 8, bit(7)); pr(7, 8, bit(8)); for (let i = 9; i < 15; i++) pr(14 - i, 8, bit(i)); for (let i = 0; i < 8; i++) pr(n - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) pr(8, n - 15 + i, bit(i)); pr(8, n - 8, 1); };
  formato(0); if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 0x1f25; const b = v << 12 | r; for (let i = 0; i < 18; i++) { const x = n - 11 + i % 3, y = Math.floor(i / 3), k = b >>> i & 1; pr(x, y, k); pr(y, x, k); } }
  let i = 0; for (let d = n - 1; d >= 1; d -= 2) { if (d === 6) d = 5; for (let s = 0; s < n; s++) for (let j = 0; j < 2; j++) { const x = d - j, y = (d + 1 & 2) === 0 ? n - 1 - s : s; if (!fixo[y][x] && i < F.length * 8) { M[y][x] = !!(F[i >>> 3] >>> 7 - (i & 7) & 1); i++; } } }
  // oito máscaras; fica a que deixa o desenho mais fácil de ler
  const MASC = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2], aplicar = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixo[y][x] && MASC[m](x, y) === 0) M[y][x] = !M[y][x]; };
  const pena = () => { let p = 0, esc = 0; const linha = g => { let r = 0, a = null, s = ''; for (let i = 0; i < n; i++) { const k = g(i); s += k ? 1 : 0; if (k === a) { if (++r === 5) p += 3; else if (r > 5) p++; } else { a = k; r = 1; } } for (const q of ['00001011101', '10111010000']) for (let i = s.indexOf(q); i >= 0; i = s.indexOf(q, i + 1)) p += 40; }; for (let k = 0; k < n; k++) { linha(i => M[k][i]); linha(i => M[i][k]); } for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (M[y][x]) esc++; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) p += 3; } return p + Math.floor(Math.abs(esc * 20 - n * n * 10) / (n * n)) * 10; };
  let melhor = 0, menor = Infinity; for (let m = 0; m < 8; m++) { aplicar(m); formato(m); const p = pena(); if (p < menor) { menor = p; melhor = m; } aplicar(m); } aplicar(melhor); formato(melhor); return M;
}
// desenha os quadradinhos em um canvas, com a margem branca que a câmera precisa
export function desenharCodigo(texto, tam = 900) { const M = quadradinhos(texto), n = M.length + 8, q = Math.max(4, Math.round(tam / n)), c = document.createElement('canvas'); c.width = c.height = n * q; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#1a0a08'; M.forEach((l, y) => l.forEach((v, x) => { if (v) g.fillRect((x + 4) * q, (y + 4) * q, q, q); })); return c; }

// ---------- os três povos vizinhos têm um código pronto, igual ao de uma dupla
const DESENHOS = [
  ['000002', '000022', '000220', '002200', '022001', '220011', '022001', '000000', '110110', '011011', '000000', '111111'],
  ['000000', '000001', '000011', '000112', '001122', '001222', '011222', '011233', '112333', '112333', '111111', '000000'],
  ['000001', '010001', '001000', '000011', '000111', '101111', '001111', '222222', '000000', '033333', '000000', '004444']
], espelho = l => l + [...l].reverse().join('');
// cada povo vizinho também tem os seus sinais e a sua moeda. Um traço vai de ponto em ponto: "2026" liga (2, 0) a (2, 6).
// Os do Povo do Sol Poente somam pontos e barras, em que cada barra vale cinco, como nos números dos maias
const SINAIS = [
  ['1131331311', '2026', '1016 3036', '0006 2026 4046', '0343 2026', '2143250321', '2143250321 2526', '0040 4026', '0145 4105', '0600 0040 4046'],
  ['0141450501', '0343', '0242 0444', '0141 0343 0545', '052145', '052145 0545', '012541', '012541 0141', '0141054501', '0600 0042 4204'],
  ['2132231221', '2323', '1313 3333', '2222 0505 4545', '1111 3131 1515 3535', '0343', '0343 2121', '0343 1111 3131', '0343 0101 2121 4141', '0343 1111 3131 1515 3535']
], MOEDAS = [['concha', 'furada', 'Pena'], ['cobre', 'quadrada', 'Lasca'], ['barro', 'redonda', 'Raio']];
// e escreve com as próprias letras: as da Garça lembram asas e ondas; as da Pedra Alta, blocos e degraus; as do Sol Poente, raios e o horizonte
const ESCRITAS = [
  { P: '2026 2042', O: '1221322312', V: '012341', D: '0232 0434 3234', A: '2003 2043 1535', G: '4031133546', R: '2026 0213 1342', C: '0112 1231 0415 1534' },
  { P: '0620 2046', O: '0141450501', V: '2126 0646', D: '4046 4013 1346', A: '0626 2622 2242', E: '0343 0646', R: '0040 4046', L: '0040 0006', T: '0242 1216 3236' },
  { P: '0444 132233', O: '1232341412', V: '0004 2026 4044', D: '0145 4105', S: '0622 2246', L: '2026 0426 4426', E: '0040 0343 0646', N: '0343 2020 2626', T: '1016 3036' }
], PALAVRAS = ['VOAR', 'TERRA', 'VENTO'];
const tracar = t => { const M = Array(35).fill(0); for (const q of t.split(' ')) { const p = q.match(/../g).map(([x, y]) => [+x, +y]); p.slice(1).forEach(([x, y], i) => { const [a, b] = p[i], d = Math.max(Math.abs(x - a), Math.abs(y - b), 1); for (let k = 0; k <= d; k++) M[Math.round(b + (y - b) * k / d) * 5 + Math.round(a + (x - a) * k / d)] = 1; }); } return M.join(''); };
export function codigoDoVizinho(i) {
  const v = vizinhos[i], simbolo = DESENHOS[i].map(espelho), [feita, forma, nome] = MOEDAS[i], base = doModelo(v.terra), pecas = [...base, ...crescer(v.terra, base)], oficinas = resolver5(v.terra, pecas), { zona, onde } = atingidos(v.carta, v.terra, [...pecas, ...oficinas]), dePe = [...pecas, ...oficinas].filter(p => v.carta !== 'cheia' || p.t !== 'casa' || !onde.includes(p)), { solucao } = preparar({ carta: v.carta, terra: v.terra, pecas: dePe, zona, ocupado: null }, desafios[v.carta].saidas[v.saida].constroi);
  return guardarCivilizacao({ ...v, material: v.terra === 'varzea' ? 'barro' : 'pedra', pecas, oficinas, novas: solucao, portal: { x: 3, y: 3, z: 2 + i % 2 }, feitoDe: FEITO[i % 3], simbolo, numeros: SINAIS[i].map(tracar), moeda: { feita, forma, nome, face: carimbo(simbolo, forma) }, letras: [...LETRAS].map(c => ESCRITAS[i][c] ? tracar(ESCRITAS[i][c]) : ''), palavra: PALAVRAS[i] });
}
export const vizinhoDe = D => vizinhos.findIndex(v => v.povo === D.povo && limparTexto(v.porque, LIMITE.porque) === D.porque);
