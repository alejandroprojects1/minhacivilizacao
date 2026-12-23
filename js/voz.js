// Leitura em voz alta, feita pela voz do próprio aparelho: nenhum texto sai dele
import { abafar, som } from './som.js';
const S = window.speechSynthesis, GUARDA = 'minha-civilizacao-voz';
const DE_HOMEM = /daniel|ant[oô]nio|felipe|f[aá]bio|j[uú]lio|humberto|donato|nicolau|val[eé]rio|\bmale\b|masculin/i, DE_ROBO = /eddy|\bflo\b|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i;
// prefere o português do Brasil, depois uma voz mais natural e, por último, a que combina com quem fala
const nota = (v, anciao) => (/BR/i.test(v.lang) ? 4 : 0) + (DE_ROBO.test(v.name) ? 0 : 2) + (DE_HOMEM.test(v.name) === anciao ? 1 : 0);
const voz = (anciao = false) => (S?.getVoices() || []).filter(v => /^pt/i.test(v.lang) && v.localService).sort((a, b) => nota(b, anciao) - nota(a, anciao))[0];
S?.getVoices();   // a lista de vozes demora a chegar; o primeiro pedido já a deixa pronta
export const temVoz = () => !!voz();

// ---------- uma leitura por vez
let atual = null;
const acabar = a => { if (atual !== a) return; atual = null; clearTimeout(a.pausa); abafar(false); a.fim(); };
export const calar = () => { const a = atual; if (S?.speaking || S?.pending) S.cancel(); if (a) acabar(a); };
// devolve falso quando o aparelho não tem voz em português
function ler(texto, { anciao = false, ritmo = .95, espera = 0, fim = () => {} } = {}) {
  const v = voz(anciao); if (!v) return false; const ocupada = S.speaking || S.pending; calar();
  const f = new SpeechSynthesisUtterance(texto.replace(/[“”"]/g, '').replace(/…/g, '...')), a = atual = { f, fim }; f.voice = v; f.lang = v.lang.replace('_', '-'); f.rate = ritmo; f.pitch = anciao ? DE_HOMEM.test(v.name) ? .85 : .75 : 1; f.onend = f.onerror = () => acabar(a);
  // alguns aparelhos não avisam que a leitura acabou: por isso, a conferência de tempos em tempos
  const conferir = () => { if (atual === a) S.speaking || S.pending ? setTimeout(conferir, 1000) : acabar(a); }, falar = () => { abafar(true); S.speak(f); setTimeout(conferir, 4000); };
  const ms = Math.max(espera, ocupada ? 80 : 0); if (ms) a.pausa = setTimeout(falar, ms); else falar(); return true;
}

// ---------- a escolha de ouvir as falas vale para todas as jornadas
let ligada = false; try { ligada = localStorage.getItem(GUARDA) === '1'; } catch {}
export const vozLigada = () => ligada;
export function ligarVoz(v) { ligada = v; try { localStorage.setItem(GUARDA, v ? '1' : '0'); } catch {} if (!v) calar(); }
// alguns celulares só deixam o jogo falar depois de um toque: a primeira leitura, vazia, abre o caminho
if (S) addEventListener('click', () => { if (ligada && !atual && temVoz()) { const f = new SpeechSynthesisUtterance(' '); f.volume = 0; S.speak(f); } }, { once: true, capture: true });

// botão de uma fala: lê quando a dupla pede e, daí em diante, lê as próximas sozinho, até tocarem em Parar
let repintar = null; S?.addEventListener?.('voiceschanged', () => repintar?.());
export function ouvinte(b, { boca = () => {}, curto = false } = {}) {
  let texto = '', anciao = false, lendo = false, lido = false; b.type = 'button';
  const pintar = repintar = () => { const t = lendo ? 'Parar' : ligada && lido ? 'Ouvir de novo' : 'Ouvir'; b.hidden = !temVoz(); b.textContent = curto ? '' : t; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', lendo); };
  const comecar = espera => { lendo = ler(texto, { anciao, ritmo: anciao ? .9 : .97, espera, fim: () => { lendo = false; lido = true; boca(false); pintar(); } }); if (lendo) boca(true); pintar(); return lendo; };
  b.onclick = e => { e.stopPropagation(); if (lendo) return ligarVoz(false), pintar(); som.toque(); ligarVoz(true); comecar(); };
  return { lendo: () => lendo, nova(t, deAnciao, espera = 0) { calar(); texto = t; anciao = deAnciao; lido = false; if (ligada) return comecar(espera); pintar(); return false; } };
}
// botão que lê só o texto dele, ou null quando o aparelho não tem voz em português
export function botaoOuvir(texto, nome = 'Ouvir') {
  if (!temVoz()) return null; const b = document.createElement('button'); b.className = 'ouvir vazio'; let lendo = false; const pintar = () => { b.textContent = lendo ? 'Parar' : nome; b.setAttribute('aria-pressed', lendo); }; pintar();
  b.onclick = () => { if (lendo) return calar(); lendo = ler(texto, { fim: () => { lendo = false; pintar(); } }); pintar(); }; return b;
}
addEventListener('pagehide', calar); document.addEventListener('visibilitychange', () => { if (document.hidden) calar(); });
