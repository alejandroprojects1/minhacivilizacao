// Etapa 5 da Jornada 6: a dupla arruma a placa e a rampa com o dedo até a visitante conseguir, e conta a planta com palavras a quem não enxerga
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { J, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { puxadores } from './nacena.js';
import { RAMPA_H } from './visita.js';
import { desenharPlanta, tipoDe } from './planta.js';

const { el } = ui, V = (x, y, z) => new T.Vector3(x, y, z), pausa = ms => espera(J.suave ? 60 : ms);
// espera a dupla soltar a bolinha em um ponto que serve; "reagir" mostra o que a visitante consegue a cada tentativa
const ateServir = (puxador, serve, reagir) => new Promise(ok => { let vez = 0; const H = puxadores([puxador], { aoMudar: puxador.aoMudar, async aoSoltar(_, v) { const n = ++vez, bom = serve(v); if (bom) H.travar(true); await reagir(bom, v); if (bom && n === vez) { H.fim(); ok(v); } } }); });

// a letra cresce e o texto encurta conforme a bolinha anda
export async function aumentarLetra(Q, { contar, quem, camp }) {
  const p = camp.paradas[1], c = Math.cos(p.giro), n = Math.sin(p.giro), y = altura(p.x, p.z) + .8, ponta = l => V(p.x + c * l + n * .12, y, p.z - n * l + c * .12); let pede = false, k0 = 0; contar(Q.pede);
  const k = await ateServir({ id: 'letra', nome: Q.alca, de: () => ponta(-.62), dir: () => V(c, 0, -n).multiplyScalar(1.24), valor: 0, min: 0, max: 1, aoMudar(_, v) { k0 = v; som.pincel(); if (!pede) { pede = true; requestAnimationFrame(() => { pede = false; p.pinta(Math.min(.89, k0)); }); } } }, v => v > .7, async (bom, v) => { if (!bom) { if (v > .06) contar(Q.ruim, quem); return; } som.acerto(); await contar(Q.certo, quem); });
  await pausa(200); p.pinta(1); som.estrela(); return k;
}
// quanto mais comprida a rampa, mais suave a subida
export async function esticarRampa(Q, { contar, quem, camp, refazer, subir, sombra }) {
  const E = camp.entrada, F = camp.portal, base = () => V(E.x - E.dx * (F.fundo / 2 - .3), 0, E.z), de = 2 * RAMPA_H; let pede = false, c0 = de; refazer({ c: de }); contar(Q.pede); const zl = -F.vao / 2 + .1;
  const c = await ateServir({ id: 'rampa', nome: 'Rampa', de: () => base().setZ(E.z + zl).setY(altura(E.x - E.dx * 1.4, E.z) + .12), dir: () => V(-E.dx, 0, 0), valor: de, min: de, max: 13.4 * RAMPA_H, rotulo: v => Q.alca.replace('{n}', Math.round(v / RAMPA_H)), aoMudar(_, v) { c0 = v; som.escovar(); if (!pede) { pede = true; requestAnimationFrame(() => { pede = false; refazer({ c: c0 }); }); } } }, v => v / RAMPA_H >= 11.5, async (bom, v) => { sombra(); if (!bom) { if (v > de + .05) { contar(Q.ruim, quem); await subir(false); } return; } som.acerto(); await subir(true); await contar(Q.certo, quem); });
  refazer('rampa'); sombra(); return c;
}

// ---------- a planta contada com palavras: o filho pergunta, a dupla toca, e a resposta vira uma frase
export const contarPlanta = (Q, { terra, pecas, simbolos, frases, falar }) => new Promise(fim => ui.livre(c => {
  const d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t planta-t'), h = el('h2'), av = el('p', null, 'guia'), l = el('ul', null, 'frases-d'), ordem = Object.keys(Q.perguntas); let n = -1, erros = 0, livre = true; av.setAttribute('role', 'status'); d.innerHTML = desenharPlanta(terra, pecas, { simbolos, tocar: true }); l.append(el('li', frases.planta));
  const serve = (k, x, y) => k === 'agua' ? /[rn]/.test(tipoDe(terra, x, y) || '') || pecas.some(p => p.t === 'agua' && p.c === x && p.l === y) : pecas.some(p => p.t === k && p.c === x && p.l === y);
  const proxima = () => { livre = true; if (++n < ordem.length) { h.textContent = Q.perguntas[ordem[n]]; av.textContent = ''; return falar(h.textContent); } h.textContent = Q.sobre; av.textContent = Q.nota; av.className = 'nota'; const b = el('button', Q.botao, 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(erros); }; t.append(b); b.focus({ preventScroll: true }); };
  d.querySelectorAll('.quadrado').forEach(q => { const ir = async () => {
    if (!livre || n >= ordem.length) return; const k = ordem[n], x = +q.dataset.c, y = +q.dataset.l; if (!serve(k, x, y)) { erros++; som.erro(); av.textContent = Q.nao; av.className = 'guia tente'; return; } livre = false; som.conta(); av.textContent = '';
    // todos os lugares da resposta acendem de uma vez
    d.querySelectorAll('.quadrado').forEach(z => { if (serve(k, +z.dataset.c, +z.dataset.l)) { z.setAttribute('fill', '#ffe08a'); z.setAttribute('fill-opacity', .45); z.setAttribute('stroke', '#a5341a'); z.setAttribute('stroke-width', 4); } }); l.append(el('li', frases[k])); await Promise.race([falar(frases[k]), pausa(5200)]); await pausa(350); proxima();
  }; q.onclick = ir; q.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; });
  c.classList.add('com-planta', 'com-conta'); t.append(h, av, l); c.append(d, t); proxima();
}, true));
