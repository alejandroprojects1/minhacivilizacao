// Falas em voz alta: a voz gravada para o jogo e, quando um texto não foi gravado, a voz do próprio aparelho. Nenhum texto sai dele.
import { abafar, som, saida } from './som.js';
const S = window.speechSynthesis, GUARDA = 'minha-civilizacao-voz', limita = x => Math.max(0, Math.min(1, x));

// ---------- voz do aparelho
const DE_HOMEM = /daniel|ant[oô]nio|felipe|f[aá]bio|j[uú]lio|humberto|donato|nicolau|val[eé]rio|\bmale\b|masculin/i, DE_ROBO = /eddy|\bflo\b|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i;
// prefere o português do Brasil, depois uma voz mais natural e, por último, a que combina com quem fala
const nota = (v, anciao) => (/BR/i.test(v.lang) ? 4 : 0) + (DE_ROBO.test(v.name) ? 0 : 2) + (DE_HOMEM.test(v.name) === anciao ? 1 : 0);
const voz = (anciao = false) => (S?.getVoices() || []).filter(v => /^pt/i.test(v.lang) && v.localService).sort((a, b) => nota(b, anciao) - nota(a, anciao))[0];
S?.getVoices();   // a lista de vozes demora a chegar; o primeiro pedido já a deixa pronta

// ---------- voz gravada: os trechos ficam em pacotes, e o índice diz em qual pacote, onde começa e quanto ocupa
let indice = null, povo = () => ''; const inteiros = new Map(), prontos = new Map(), MAX = 60;
export const nomear = f => { povo = f; };   // o nome do povo é inventado pela dupla: na gravação, ele vira "nosso povo"
export const faltas = [];   // o que ninguém gravou, para os testes
const pasta = nome => new URL('../voz/' + nome, import.meta.url).href;
export const prepararVoz = async () => {
  try { const d = await (await fetch(pasta('indice.json'))).json(), m = new Map(); d.forEach((lista, p) => { let o = 0; lista.split(' ').forEach(x => { const [k, n] = x.split(':'); m.set(k, { p, o, n: +n }); o += +n; }); }); indice = m; repintar?.(); } catch { indice = null; }
};
// o mesmo texto, com ou sem pontuação e acentos, dá sempre a mesma chave
const simples = t => t.toLowerCase().normalize('NFD').replace(/[^\x00-\x7f]/g, '').replace(/[^a-z0-9{}]+/g, ' ').trim();
const chave = t => { let a = 0xdeadbeef, b = 0x41c6ce57; const s = simples(t); for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
const achar = t => { if (!indice) return null; const c = indice.get(chave(t)); if (c) return c; const n = povo(); return n && t.includes(n) ? indice.get(chave(t.split(n).join('{povo}'))) || null : null; };
// uma fala montada com pedaços gravados à parte: procura, frase a frase, os maiores trechos que existem
function separar(t) {
  if (!indice || achar(t)) return [t]; const F = t.match(/[^.!?…]+[.!?…]+["”]?\s*|[^.!?…]+$/g) || [t], L = [];
  for (let i = 0; i < F.length;) { let j = F.length; while (j > i && !achar(F.slice(i, j).join('').trim())) j--; if (j === i) return [t]; L.push(F.slice(i, j).join('').trim()); i = j; } return L;
}
const lugar = c => c.p + ':' + c.o;
// traz só o pedaço do pacote que será ouvido; se o servidor mandar o pacote todo, ele fica guardado
async function pedaco(p, de, ate) {
  if (!inteiros.has(p)) { const r = await fetch(pasta(String(p).padStart(3, '0') + '.mp3'), { headers: { Range: `bytes=${de}-${ate - 1}` } }); if (!r.ok) throw new Error('voz ' + r.status); const b = await r.arrayBuffer(); if (r.status === 206 && b.byteLength === ate - de) return b; inteiros.set(p, b); }
  return inteiros.get(p).slice(de, ate);
}
// a força da voz a cada 25 milésimos de segundo: é ela que abre a boca de quem fala
const medir = b => { const d = b.getChannelData(0), n = Math.round(b.sampleRate * .025), o = new Float32Array(Math.ceil(d.length / n)); for (let i = 0; i < o.length; i++) { let s = 0, k = 0; for (let j = i * n; j < Math.min(d.length, (i + 1) * n); j += 3, k++) s += d[j] * d[j]; o[i] = limita(Math.sqrt(s / k) / .2); } return o; };
function trazer(ctx, clipes) {
  const pacotes = new Map(); for (const c of clipes) if (!prontos.has(lugar(c))) { if (!pacotes.has(c.p)) pacotes.set(c.p, []); if (!pacotes.get(c.p).includes(c)) pacotes.get(c.p).push(c); }
  for (const [p, L] of pacotes) { const de = Math.min(...L.map(c => c.o)), ate = Math.max(...L.map(c => c.o + c.n)), veio = pedaco(p, de, ate); for (const c of L) { const q = veio.then(b => ctx.decodeAudioData(b.slice(c.o - de, c.o - de + c.n))).then(b => ({ b, onda: medir(b) })); q.catch(() => prontos.delete(lugar(c))); prontos.set(lugar(c), q); } }
  const r = Promise.all(clipes.map(c => prontos.get(lugar(c)))); for (const k of prontos.keys()) { if (prontos.size <= MAX) break; if (!clipes.some(c => lugar(c) === k)) prontos.delete(k); } return r;
}
// deixa pronta a próxima fala enquanto a dupla ouve esta
export const adiantar = textos => { const s = saida(), L = ligada && s ? textos.filter(Boolean).flatMap(separar).map(achar).filter(Boolean) : []; if (L.length) trazer(s.ctx, L).catch(() => {}); };
export const temVoz = () => !!indice || !!voz();

// ---------- uma leitura por vez
let atual = null;
const acabar = a => { if (atual !== a) return; atual = null; clearTimeout(a.pausa); a.fontes?.forEach(f => { f.onended = null; try { f.stop(); } catch {} f.disconnect(); }); abafar(false); a.fim(); };
export const calar = () => { const a = atual; if (a?.f && (S?.speaking || S?.pending)) S.cancel(); if (a) acabar(a); };
// quanto a boca se abre agora: de 0 a 1; sem gravação tocando, devolve nulo
export function forcaDaVoz() { const a = atual; if (!a?.ctx) return null; const t = a.ctx.currentTime, k = a.trechos?.find(k => t >= k.t && t < k.t + k.b.duration); return k ? k.onda[Math.min(k.onda.length - 1, Math.floor((t - k.t) / .025))] : 0; }
function tocar(clipes, partes, { espera = 0, fim }, senao) {
  const { ctx } = saida(), a = atual = { ctx, fim, trechos: null }, vem = trazer(ctx, clipes), sai = () => vem.then(L => {
    if (atual !== a) return; let t = ctx.currentTime + .03; a.trechos = []; abafar(true);
    a.fontes = L.map(({ b, onda }, i) => { const f = ctx.createBufferSource(); f.buffer = b; f.connect(ctx.destination); f.start(t); a.trechos.push({ t, b, onda }); t += b.duration + (/:$/.test(partes[i]) ? 0 : .16); return f; }); a.fontes.at(-1).onended = () => acabar(a);
  }).catch(() => { if (atual !== a) return; atual = null; if (!senao()) { atual = a; acabar(a); } });
  if (espera) a.pausa = setTimeout(sai, espera); else sai(); return true;
}
function falar(texto, { anciao, ritmo, espera, fim }) {
  const v = voz(anciao); if (!v) return false; const ocupada = S.speaking || S.pending;
  const f = new SpeechSynthesisUtterance(texto.replace(/[“”"]/g, '').replace(/…/g, '...')), a = atual = { f, fim }; f.voice = v; f.lang = v.lang.replace('_', '-'); f.rate = ritmo; f.pitch = anciao ? DE_HOMEM.test(v.name) ? .85 : .75 : 1; f.onend = f.onerror = () => acabar(a);
  // alguns aparelhos não avisam que a leitura acabou: por isso, a conferência de tempos em tempos
  const conferir = () => { if (atual === a) S.speaking || S.pending ? setTimeout(conferir, 1000) : acabar(a); }, dizer = () => { abafar(true); S.speak(f); setTimeout(conferir, 4000); };
  const ms = Math.max(espera, ocupada ? 80 : 0); if (ms) a.pausa = setTimeout(dizer, ms); else dizer(); return true;
}
// "texto" pode ser uma lista de trechos; devolve falso quando não há como ler
function ler(texto, { anciao = false, ritmo = .95, espera = 0, fim = () => {} } = {}) {
  const partes = (Array.isArray(texto) ? texto : [texto]).filter(Boolean).flatMap(separar), clipes = partes.map(achar), tudo = clipes.every(Boolean), ultimo = { anciao, ritmo, espera: 0, fim }; if (indice) partes.forEach((t, i) => { if (!clipes[i] && !faltas.includes(t)) faltas.push(t); });
  calar(); const inteiro = partes.map(t => /[.!?…:]$/.test(t) ? t : t + '.').join(' '), gravada = () => tocar(clipes.filter(Boolean), partes.filter((_, i) => clipes[i]), { espera, fim }, () => falar(inteiro, ultimo));
  if (tudo && partes.length && saida()) return gravada(); if (falar(inteiro, { anciao, ritmo, espera, fim })) return true; return clipes.some(Boolean) && saida() ? gravada() : false;
}

// ---------- a escolha de ouvir as falas vale para todas as jornadas; quem joga pode desligar
let ligada = true; try { ligada = localStorage.getItem(GUARDA) !== '0'; } catch {}
export const vozLigada = () => ligada;
export function ligarVoz(v) { ligada = v; try { localStorage.setItem(GUARDA, v ? '1' : '0'); } catch {} if (!v) calar(); }
// alguns celulares só deixam o aparelho falar depois de um toque: a primeira leitura, vazia, abre o caminho
if (S) addEventListener('click', () => { if (ligada && !atual && voz()) { const f = new SpeechSynthesisUtterance(' '); f.volume = 0; S.speak(f); } }, { once: true, capture: true });

// botão de uma fala: lê quando a dupla pede e, daí em diante, lê as próximas sozinho, até tocarem em Parar
let repintar = null; S?.addEventListener?.('voiceschanged', () => repintar?.());
export function ouvinte(b, { boca = () => {}, curto = false } = {}) {
  let texto = '', anciao = false, lendo = false, lido = false; b.type = 'button';
  const pintar = repintar = () => { const t = lendo ? 'Parar' : ligada && lido ? 'Ouvir de novo' : 'Ouvir'; b.hidden = !temVoz(); b.textContent = curto ? '' : t; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', lendo); };
  const comecar = espera => { lendo = ler(texto, { anciao, ritmo: anciao ? .9 : .97, espera, fim: () => { lendo = false; lido = true; boca(false); pintar(); } }); if (lendo) boca(true); pintar(); return lendo; };
  b.onclick = e => { e.stopPropagation(); if (lendo) return ligarVoz(false), pintar(); som.toque(); ligarVoz(true); comecar(); };
  return { lendo: () => lendo, nova(t, deAnciao, espera = 0) { calar(); texto = t; anciao = deAnciao; lido = false; if (ligada) return comecar(espera); pintar(); return false; } };
}
// lê uma legenda enquanto a dupla joga; devolve falso quando a voz está desligada ou não existe
export const narrar = (texto, { anciao = false, fim = () => {} } = {}) => ligada && ler(texto, { anciao, ritmo: anciao ? .9 : .97, fim });
// botão que lê só o texto dele, escrito pela dupla: aqui só serve a voz do aparelho; sem ela, devolve null
export function botaoOuvir(texto, nome = 'Ouvir') {
  if (!voz()) return null; const b = document.createElement('button'); b.className = 'ouvir vazio'; let lendo = false; const pintar = () => { b.textContent = lendo ? 'Parar' : nome; b.setAttribute('aria-pressed', lendo); }; pintar();
  b.onclick = () => { if (lendo) return calar(); lendo = ler(texto, { fim: () => { lendo = false; pintar(); } }); pintar(); }; return b;
}
addEventListener('pagehide', calar); document.addEventListener('visibilitychange', () => { if (document.hidden) calar(); });
