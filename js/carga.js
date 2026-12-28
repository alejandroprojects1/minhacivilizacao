// A mochila da partida: quem vive andando só leva o que cabe nas costas
import { som } from './som.js';
import { ui } from './interface.js';
import { narrar } from './voz.js';
const { el } = ui;
const DES = {
  agua: '<ellipse cx="50" cy="56" rx="27" ry="32" fill="#f1e4c8"/><path d="M44 18h12v9H44z" fill="#7a5638"/><path d="M25 48q25 9 50 0M25 60q25 9 50 0" fill="none" stroke="#a5341a" stroke-width="3" stroke-dasharray="6 5"/><path d="M38 40q-6 8-5 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  brasa: '<path d="M18 52q32 16 64 0l-8 26q-24 14-48 0z" fill="#7a4a30"/><ellipse cx="50" cy="52" rx="32" ry="11" fill="#4a2a1a"/><path d="M34 50l8-9 9 6 8-8 9 11q-17 9-34 0z" fill="#f2801f"/><path d="M42 49l6-5 9 4" stroke="#ffe08a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M44 32q-6-8 1-15M58 30q6-7 0-14" fill="none" stroke="#cdbfb2" stroke-width="3" stroke-linecap="round"/>',
  lascas: '<path d="M52 12q20 22 20 46-2 26-22 30-20-6-22-30 2-26 24-46z" fill="#8d8279"/><path d="M52 12L38 44l12 12 14-14zM38 44l-8 18 16 6zM64 42l7 18-15 8z" fill="#b9ada0"/><path d="M50 56l-4 12 10 18" fill="none" stroke="#5f554d" stroke-width="2.500"/>',
  arpao: '<path d="M14 90L70 32" stroke="#7a5638" stroke-width="7" stroke-linecap="round"/><path d="M62 40L90 8l-7 15 3 6-8 2 1 7-8 1z" fill="#f0e2c2" stroke="#8a6a4e" stroke-width="2"/><path d="M58 38l9 9" stroke="#a5341a" stroke-width="4"/>',
  peixe: '<path d="M8 20h84" stroke="#7a5638" stroke-width="5" stroke-linecap="round"/><g fill="#8f9d9a"><path d="M30 22q14 24 0 46-14-22 0-46zM30 66l9 12H21zM66 22q14 24 0 46-14-22 0-46zM66 66l9 12H57z"/></g><path d="M30 30v30M66 30v30" stroke="#5c6a68" stroke-width="2"/>',
  galhos: '<g stroke-linecap="round" stroke-width="9"><path d="M10 70L88 44" stroke="#7d5f48"/><path d="M12 56L90 62" stroke="#8f6d50"/><path d="M14 82L84 70" stroke="#6b4f3a"/><path d="M16 42L86 78" stroke="#977453"/></g><path d="M44 36q10 24 4 54" fill="none" stroke="#d8b26a" stroke-width="6"/>',
  pedrona: '<path d="M14 78Q8 44 36 28q34-14 50 14 10 26 0 38-36 10-72-2z" fill="#9a8c7e"/><path d="M36 28q-6 24 8 34 22 6 42-20" fill="none" stroke="#7c7066" stroke-width="3"/><path d="M30 44l12-9" stroke="#cbbfb2" stroke-width="6" stroke-linecap="round"/>',
  frutos: '<path d="M18 50h64l-8 34q-24 9-48 0z" fill="#b08a4c"/><path d="M20 60q30 8 60 0M22 72q28 8 56 0" fill="none" stroke="#7f5f2e" stroke-width="3"/><g fill="#b2321c"><circle cx="32" cy="44" r="10"/><circle cx="50" cy="38" r="11"/><circle cx="68" cy="44" r="10"/></g><circle cx="46" cy="34" r="3" fill="#fff" opacity=".6"/>'
};
// termina quando a carga cabe e tem o essencial; devolve o que foi levado
export const fazerCarga = t => new Promise(fim => ui.livre(c => {
  c.classList.add('com-carga'); const leva = new Set(), g = el('div', null, 'mochila'), b = el('button', t.botao, 'cheio'), r = el('p', '', 'pista'), barra = el('div', null, 'peso'), v = el('i'), q = el('b'), topo = el('div', null, 'topo-r'); r.setAttribute('role', 'status'); r.hidden = true; barra.append(v); topo.append(el('h2', t.titulo), q);
  const dizer = x => { r.textContent = x; r.hidden = !x; if (x) narrar(x, { anciao: true }); }, peso = () => [...leva].reduce((s, i) => s + t.coisas[i][1], 0), ver = () => { const p = peso(); v.style.width = Math.min(100, p / t.limite * 100) + '%'; barra.classList.toggle('cheia', p > t.limite); q.textContent = `Peso: ${p} de ${t.limite}`; q.classList.toggle('ruim', p > t.limite); b.disabled = !leva.size; };
  Object.entries(t.coisas).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).forEach(([, [id, [nome, p, nao]]]) => { const k = el('button'); k.dataset.id = id; k.setAttribute('aria-pressed', 'false'); k.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${DES[id]}</svg>`; const pts = el('span'); for (let i = 0; i < p; i++) pts.append(el('i')); pts.setAttribute('aria-label', `peso ${p}`); k.append(el('b', nome), pts);
    k.onclick = () => { const tem = leva.has(id); tem ? leva.delete(id) : leva.add(id); k.setAttribute('aria-pressed', !tem); if (!tem && peso() > t.limite) { som.erro(); dizer(nao || t.pesado); if (nao) { leva.delete(id); k.setAttribute('aria-pressed', 'false'); } } else { tem ? som.toque() : som.colher(); dizer(''); } ver(); }; g.append(k); });
  b.onclick = () => { const p = peso(); if (p > t.limite) { som.erro(); return dizer(t.pesado); } const falta = Object.keys(t.faltam).find(i => !leva.has(i)); if (falta) { som.erro(); return dizer(t.faltam[falta]); } som.acerto(); ui.fecharPainel(); fim([...leva]); };
  c.append(topo, barra, g, r, b); ver();
})); 
