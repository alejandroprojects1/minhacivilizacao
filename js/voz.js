// Leitura em voz alta, feita pela voz do próprio aparelho: nenhum texto sai dele
import { ui } from './interface.js';
const S = window.speechSynthesis, voz = () => { const l = (S?.getVoices() || []).filter(v => /^pt/i.test(v.lang) && v.localService); return l.find(v => /BR/i.test(v.lang)) || l[0]; };
S?.getVoices();   // a lista de vozes demora a chegar; o primeiro pedido já a deixa pronta
export const calar = () => { if (S?.speaking || S?.pending) S.cancel(); };
// devolve um botão que lê o texto, ou null quando o aparelho não tem voz em português
export function botaoOuvir(texto, nome = 'Ouvir') {
  if (!voz()) return null; const b = ui.el('button', nome, 'ouvir vazio'); let lendo = false; const parar = () => { lendo = false; b.textContent = nome; b.setAttribute('aria-pressed', false); }; parar();
  b.onclick = () => { if (lendo) { calar(); return parar(); } calar(); const f = new SpeechSynthesisUtterance(texto); f.voice = voz(); f.lang = f.voice.lang; f.rate = .95; f.onend = f.onerror = parar; lendo = true; b.textContent = 'Parar'; b.setAttribute('aria-pressed', true); S.speak(f); }; return b;
}
addEventListener('pagehide', calar);
