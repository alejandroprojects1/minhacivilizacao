// Vigiar a roça: a dupla toca nos pássaros que descem para comer os grãos.
// Ninguém perde: um pássaro que come vai embora sozinho, e sempre sobra trigo.
import * as T from '../vendor/three.min.js';
import { peca, juntar, bola, matPadrao, altura } from './mundo.js';
import { som } from './som.js';
import { ui } from './interface.js';
const { el } = ui, COMER = 4.2, DESCER = 1.5;   // segundos no trigo e segundos de voo

let corpo = null, asa = null;
function criarPassaro() {
  corpo ||= juntar([bola([0, 0, 0], .1, '#2f2630', [.95, .85, 1.9], 1), bola([0, -.035, .03], .085, '#e9dcc4', [.9, .7, 1.5], 1), bola([0, .075, .17], .068, '#2f2630', [1, .95, 1.05], 1), peca(new T.ConeGeometry(.022, .1, 6), '#e2912e', { p: [0, .065, .27], r: [Math.PI / 2, 0, 0], var: 0 }), ...[-1, 1].map(l => bola([l * .05, .095, .205], .012, '#fff4d8', [1, 1, 1], 0)), peca(new T.BoxGeometry(.09, .012, .2), '#241c26', { p: [0, .01, -.27], r: [.12, 0, 0], var: 0 })]);
  asa ||= (() => { const g = peca(new T.SphereGeometry(.16, 10, 6), '#3c313d', { s: [1.15, .1, .62], var: 0 }); g.translate(.17, 0, 0); return juntar([g]); })();
  const g = new T.Group(), asas = [1, -1].map(l => { const m = new T.Mesh(asa, matPadrao); m.position.set(l * .06, .03, 0); if (l < 0) m.rotation.y = Math.PI; m.userData.l = l; g.add(m); return m; }), c = new T.Mesh(corpo, matPadrao); c.castShadow = true; g.add(c); g.userData = { asas, c }; return g;
}
const bater = (g, v) => g.userData.asas.forEach(a => { a.rotation.z = a.userData.l > 0 ? v : -v; });

// quando cada pássaro aparece, em segundos: um, depois dois, depois três e quatro juntos
const CHEGADA = [.4, 3, 3.9, 7.2, 7.9, 8.6, 12.4, 12.8, 13.3, 13.8];
export const espantarPassaros = ({ cena, cam, centro, raio = 1.7, alto = .82, textos, suave = false, toque = true }) => new Promise(fim => {
  const c = el('div'), t = el('div', null, 'vigiar-t'), n = el('b'), av = el('p', toque ? textos.toque : textos.tecla), total = CHEGADA.length, t0 = performance.now(), v = new T.Vector3(); let foram = 0, comeram = 0, sinal = 0, fechou = false;
  c.id = 'vigiar'; av.setAttribute('role', 'status'); t.append(el('strong', textos.titulo), n, av); c.append(t); document.body.append(c);
  const P = CHEGADA.map((em, i) => { const g = criarPassaro(), a = i * 2.4 + .6, d = raio * Math.sqrt((i % 5 + .6) / 5), x = centro.x + Math.cos(a) * d, z = centro.z + Math.sin(a) * d, chao = new T.Vector3(x, altura(x, z) + alto, z), de = new T.Vector3(x + Math.cos(a) * 9 - 3, chao.y + 8, z + Math.sin(a) * 7 - 5); g.position.copy(de); g.visible = false; g.scale.setScalar(1.35); g.rotation.y = Math.atan2(x - de.x, z - de.z); cena.add(g); return { g, em, chao, de, giro: a * 1.7, estado: 'espera', t: 0 }; });
  const contar = () => { n.textContent = `${foram} de ${total}`; }, dizer = (s, k = '') => { av.textContent = s; av.className = k; };
  const espantar = p => { if (!p || p.estado === 'foge' || p.estado === 'fim') return false; p.estado = 'foge'; p.t = 0; p.sai = p.g.position.clone(); p.bom = true; foram++; contar(); som.asas(); dizer(textos.foi[(foram - 1) % textos.foi.length], 'certo'); return true; };
  const naTela = p => { v.copy(p.g.position).project(cam); return [(v.x * .5 + .5) * innerWidth, (-v.y * .5 + .5) * innerHeight, v.z < 1]; }, vivos = () => P.filter(p => p.estado === 'come' || p.estado === 'desce' && p.t > DESCER * .35);
  c.onpointerdown = e => {
    e.preventDefault(); let m = null, md = Math.max(52, Math.min(80, innerHeight * .13)); for (const p of vivos()) { const [x, y, frente] = naTela(p), d = Math.hypot(x - e.clientX, y - e.clientY); if (frente && d < md) { md = d; m = p; } }
    const o = el('i', null, m ? 'sim' : ''); o.style.left = e.clientX + 'px'; o.style.top = e.clientY + 'px'; c.append(o); setTimeout(() => o.remove(), 420); if (!espantar(m)) som.passo();
  };
  const tecla = e => { if (!/^(KeyE|Space|Enter)$/.test(e.code)) return; e.preventDefault(); if (!e.repeat) espantar(vivos().sort((a, b) => b.t - a.t || a.em - b.em)[0]); }; addEventListener('keydown', tecla); contar();
  const acabar = () => { fechou = true; cancelAnimationFrame(sinal); removeEventListener('keydown', tecla); P.forEach(p => p.g.removeFromParent()); c.remove(); fim({ foram, comeram, total }); };
  let ant = t0; (function quadro() {
    if (fechou) return; sinal = requestAnimationFrame(quadro); const agora = performance.now(), dt = Math.min(.1, (agora - ant) / 1000), s = (agora - t0) / 1000; ant = agora;
    for (const p of P) {
      const g = p.g; p.t += dt;
      if (p.estado === 'espera') { if (s < p.em) continue; p.estado = 'desce'; p.t = suave ? DESCER : 0; g.visible = true; }
      if (p.estado === 'desce') { const k = Math.min(1, p.t / DESCER), q = 1 - (1 - k) ** 2; g.position.lerpVectors(p.de, p.chao, q); g.position.y += Math.sin(k * 3.14) * .5; bater(g, Math.sin(s * 26) * .8 * (1 - k * .5)); if (k >= 1) { p.estado = 'come'; p.t = 0; g.rotation.y = p.giro; som.pio(); } }
      else if (p.estado === 'come') { bater(g, -.18); g.userData.c.rotation.x = suave ? .3 : .28 + .32 * Math.max(0, Math.sin(p.t * 7)); g.position.y = p.chao.y + (suave ? 0 : .02 * Math.sin(p.t * 5)); if (p.t > COMER) { p.estado = 'foge'; p.t = 0; p.sai = g.position.clone(); comeram++; dizer(textos.comeu, 'tente'); } }
      else if (p.estado === 'foge') { const k = Math.min(1, p.t / (suave ? .15 : 1.5)); g.userData.c.rotation.x = -.35; g.position.set(p.sai.x + (p.de.x - p.sai.x) * k, p.sai.y + 7 * k ** .8, p.sai.z + (p.de.z - p.sai.z) * k); g.rotation.y = Math.atan2(p.de.x - p.sai.x, p.de.z - p.sai.z); bater(g, Math.sin(s * 34) * .95); if (k >= 1) { p.estado = 'fim'; g.visible = false; } }
    }
    if (P.every(p => p.estado === 'fim')) acabar();
  })();
  espantarPassaros.agora = { P, naTela, vivos };   // para testes
});
