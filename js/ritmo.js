// Trabalho no ritmo do tambor: a dupla toca quando o círculo fecha.
// Ninguém perde: fora do ritmo, a obra também anda, só que mais devagar.
import { som } from './som.js';
import { ui } from './interface.js';
const { el } = ui, FOLGA = 250;   // quantos milésimos de segundo antes ou depois da batida ainda valem

// meta: batidas certas para terminar; tempo: milésimos entre uma batida e outra
// aoQuadro recebe quanto falta para a batida (0 é na hora); aoAvancar recebe de 0 a 1. Devolve quantas batidas foram no ritmo
export const noRitmo = ({ nome, textos, meta = 4, tempo = 1100, suave = false, aoQuadro, aoAvancar }) => new Promise(fim => {
  const c = el('div'), t = el('div', null, 'ritmo-t'), av = el('p', textos.dica), pontos = el('div', null, 'ritmo-p'), b = el('button', null, 'tambor'), aro = el('i'), t0 = performance.now() + 500; let feito = 0, juntas = 0, ultima = -1, tocou = 0, fechou = false, sinal = 0;
  c.id = 'ritmo'; c.classList.toggle('suave', suave); av.setAttribute('role', 'status'); pontos.setAttribute('aria-hidden', 'true'); for (let i = 0; i < meta; i++) pontos.append(el('i')); b.setAttribute('aria-label', textos.rotulo); b.append(aro, el('b', textos.botao)); t.append(el('strong', nome), pontos, av); c.append(t, b); document.body.append(c);
  const fase = () => (performance.now() - t0) / tempo, mostrar = () => [...pontos.children].forEach((p, i) => p.style.setProperty('--q', Math.max(0, Math.min(1, feito - i))));
  const bater = () => {
    if (fechou) return; const f = fase(), n = Math.round(f), certo = n >= 0 && Math.abs(f - n) * tempo <= FOLGA; if (n === tocou) return; tocou = n;   // cada batida vale uma vez
    feito = Math.min(meta, feito + (certo ? 1 : .5)); if (certo) { juntas++; som.batida(Math.min(4, 1 + Math.floor(feito))); av.textContent = textos.juntos[(juntas - 1) % textos.juntos.length]; } else { som.bater(); av.textContent = textos.fora; } av.className = certo ? 'certo' : 'tente'; mostrar(); b.classList.remove('bateu', 'torto'); void b.offsetWidth; b.classList.add(certo ? 'bateu' : 'torto'); aoAvancar?.(feito / meta, certo);
    if (feito >= meta) { fechou = true; removeEventListener('keydown', tecla); setTimeout(() => { cancelAnimationFrame(sinal); aoQuadro?.(.5); c.remove(); fim(juntas); }, 420); }
  };
  const tecla = e => { if (/^(KeyE|Space|Enter)$/.test(e.code)) { e.preventDefault(); if (!e.repeat) bater(); } };
  b.onpointerdown = e => { e.preventDefault(); bater(); }; b.onclick = e => { if (!e.detail) bater(); }; addEventListener('keydown', tecla); tocou = -9; mostrar();
  (function quadro() { sinal = requestAnimationFrame(quadro); const f = fase(), n = Math.floor(f), r = f - n; if (n !== ultima && n >= 0) { ultima = n; som.batida(0); } aro.style.setProperty('--r', f < 0 ? 0 : r); aoQuadro?.(f < -.5 ? .5 : Math.min(r, 1 - r)); })();
});
