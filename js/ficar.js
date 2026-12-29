// Etapas 1 e 2 da Jornada 4: a dupla semeia, puxa os meses, arranca o mato, colhe por gerações e, no conselho, pesa ganhos e custos
import * as T from '../vendor/three.min.js';
import { altura, bola, haste, peca, juntar, matPadrao } from './mundo.js';
import { malha, cesto, graos } from './parada.js';
import { trigal } from './vale.js';
import { J, cam, cena, mundo, render, voar, espera, golpear } from './motor.js';
import { som, definirChuva } from './som.js';
import { ui } from './interface.js';
import { circulos, barraDoTempo, gesto, animar } from './nacena.js';
import { clarao } from './claro.js';
import { icone } from './motivos.js';
const { el } = ui, V = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight, noChao = (x, z, h = 0) => V(x, altura(x, z) + h, z), limita = v => Math.max(0, Math.min(1, v)), calma = t => t * t * (3 - 2 * t);

// ---------- semear: soltar os grãos e cobrir com terra
let punhado = null;
export async function semearCova(c, d) {
  punhado ||= malha(Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, r = .03 * Math.sqrt(i); return bola([Math.cos(a) * r, (i % 4) * .05, Math.sin(a) * r], .02, ['#e0b04a', '#c9953a'][i % 2], [.8, .7, 1.4], 0); }));
  await voar(noChao(c.x + .55, c.z + 1.05, 1.3), noChao(c.x, c.z, .06), .55); const y = altura(c.x, c.z); let etapa = 0;
  await new Promise(ok => { let livre = true; const b = gesto(d.soltar, async () => {
    if (!livre) return; livre = false;
    if (!etapa++) { cena.add(punhado); som.colher(); await animar(480, t => { punhado.position.set(c.x, y + .8 - .74 * t * t, c.z); punhado.scale.set(1 + 1.4 * t, 1 - .55 * t, 1 + 1.4 * t); }); som.passo(); b.texto(d.cobrir); livre = true; return; }
    golpear(); som.escovar(); cena.remove(punhado); c.semear(); render.shadowMap.needsUpdate = true; b.fim(); await espera(J.suave ? 80 : 420); ok();
  }); });
}

// ---------- meses em poucos segundos: a dupla puxa a barra, arranca o mato no meio do caminho e chega ao trigo dourado
export async function puxarMeses(R, roca, d, { contar, clima }) {
  const TUFOS = [[-1.3, 1.1], [.9, 1.5], [1.6, -.5], [-.5, -.7]].map(([a, b], i) => { const x = R.x + a, z = R.z + b, t = trigal(mundo.U, Array.from({ length: 11 }, (_, k) => { const g = k * 2.4 + i, r = .07 * Math.sqrt(k); return [x + Math.cos(g) * r, z + Math.sin(g) * r, .95]; })); t.crescer(0); t.cor(new T.Color('#4f7d2c')); cena.add(t.m); return { ...t, x, z, vivo: true }; });
  let ultimo = 0; const por = k => {
    roca.crescer(k < .1 ? 0 : (k - .1) / .9); TUFOS.forEach(t => { if (t.vivo) { t.crescer(limita((k - .24) / .24)); t.cor(new T.Color('#4f7d2c')); } }); if (performance.now() - ultimo < 60) return; ultimo = performance.now();
    const chove = limita(Math.min(k * 9, (.42 - k) * 9)); clima(.78 + .2 * chove, chove); mundo.definirHora(J.hora = J.horaAlvo = J.suave ? 1 : 1 - .75 * Math.max(0, Math.cos(k * 25.13)) ** 3);
  }, assentar = k => { ultimo = 0; por(k); mundo.definirHora(J.hora = J.horaAlvo = 1); render.shadowMap.needsUpdate = true; };
  await voar(noChao(R.x - (largo() ? 2.9 : 3.6), R.z + (largo() ? 3.3 : 4.1), 2.3), noChao(R.x + .2, R.z - .1, .15), 1.2); contar(d.pronto);
  let b = barraDoTempo({ de: d.de, ate: d.ate, valor: 0, pedir: d.chuvas, aoMudar: v => por(Math.min(v, .5)) }); await b.chegar(v => v >= .5); b.fim(); assentar(.5); ui.calarLegenda(); contar(d.mato);
  const bd = el('div', null, 'pede-b'); bd.textContent = d.tocar; document.body.append(bd);
  await new Promise(ok => circulos(TUFOS.map((t, i) => ({ id: String(i), p: [t.x, altura(t.x, t.z) + .3, t.z], texto: '', classe: 'anel-b' })), (id, R) => { const t = TUFOS[+id]; som.escovar(); golpear(); t.vivo = false; R.marcar(id, true); animar(380, k => { t.crescer(1 - k); t.cor(new T.Color('#4f7d2c')); t.m.position.y = k * .6; }).then(() => { t.m.visible = false; }); if (!R.faltam()) { bd.remove(); setTimeout(() => { R.fim(); ok(); }, 500); } }));
  som.acerto(); await contar(d.limpo);
  b = barraDoTempo({ de: d.de, ate: d.ate, valor: .5, pedir: d.dourar, aoMudar: v => por(Math.max(.5, v)) }); await b.chegar(v => v > .97); b.fim(); assentar(1); clima(.78); definirChuva(0); TUFOS.forEach(t => { cena.remove(t.m); t.m.dispose(); }); som.acerto();
}

// ---------- a colheita: as espigas que seguram os grãos vão para o cesto; as outras se desfazem ao toque
let pecasE = null;
function moldes() {
  if (pecasE) return pecasE; const T0 = { liso: true, var: .05 }, grao = (cor, aba) => juntar([bola([0, .05, 0], .036, cor, [.95, 1.75, .8], 1, T0), haste([0, .1, 0], [aba, .3, 0], .0045, .0016, '#e8cf86', 4, T0)]);
  return pecasE = { firme: grao('#e3a93a', .02), solto: grao('#c98f35', .05), talo: juntar([haste([.05, -.95, 0], [.015, -.4, 0], .013, .011, '#9a9a48', 6, T0), haste([.015, -.4, 0], [0, .02, 0], .011, .008, '#b7a552', 6, T0), haste([0, .02, 0], [0, .42, 0], .008, .004, '#c9a24a', 5, T0), peca(new T.ConeGeometry(.022, .5, 4), '#a3a34c', { p: [.12, -.42, .02], r: [0, 0, -.62], s: [1, 1, .25], ...T0 }), peca(new T.ConeGeometry(.02, .42, 4), '#8f9a45', { p: [-.09, -.6, 0], r: [0, 0, .55], s: [1, 1, .25], ...T0 })]) };
}
function criarEspiga(firme) {
  const M = moldes(), g = new T.Group(), talo = new T.Mesh(M.talo, matPadrao), G = []; g.add(talo);
  for (let k = 0; k < 6; k++) for (const l of [-1, 1, 0]) { if (!firme && (l === 0 || k === 5)) continue; const m = new T.Mesh(firme ? M.firme : M.solto, matPadrao), abre = firme ? .3 : .72 + .16 * ((k + (l > 0 ? 1 : 0)) % 2); m.position.set(l * (firme ? .03 : .045), .02 + k * .066 + (l ? 0 : .03), l ? 0 : .03); m.rotation.z = -l * abre; if (!l) m.rotation.x = .3; g.add(m); G.push(m); }
  if (!firme) { const m = new T.Mesh(M.solto, matPadrao); m.position.set(0, .4, 0); g.add(m); G.push(m); } return { g, talo, G, firme };
}
export async function colherEspigas(R, d, { contar }) {
  const pe = !largo(), Z = pe ? -2.6 : -1.75, palco = new T.Group(), C = new T.Group(), cheio = malha([graos([0, 0, 0], .2)]); C.add(malha(cesto([0, 0, 0], .23)), cheio); cheio.position.y = .2; cheio.visible = false; palco.add(C); palco.visible = false; cam.add(palco);
  const meia = Math.tan(33 * Math.PI / 180) * -Z, lado = meia * innerWidth / innerHeight; C.position.set(pe ? lado - .32 : Math.min(lado - .42, 2.05), -meia + (pe ? .52 : .1), Z + .25); C.rotation.x = .34;
  await voar(noChao(R.x - 3.3, R.z + 3.4, 1.35), noChao(R.x + .3, R.z - .4, .72), 1); palco.visible = true;
  let E = [], vivo = true; const vento = () => { if (!vivo) return; const t = performance.now() / 1000; E.forEach((e, i) => { if (!e.foi) e.g.rotation.z = .035 * Math.sin(t * 1.5 + i * .7) + .02 * Math.sin(t * 3.7 + i); }); requestAnimationFrame(vento); }; vento();
  const passo = pe ? Math.min(.46, lado * 2 / 4.3) : Math.min(.5, (lado * 2 - 1) / 8), plantar = r => {
    E.forEach(e => palco.remove(e.g)); const F = new Set([0, 1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - .5).slice(0, r.firmes));
    E = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const e = criarEspiga(F.has(i)), col = pe ? i % 4 : i, x = pe ? (col - 1.5) * passo : (col - 3.5) * passo - .22, y = pe ? (i < 4 ? .42 : -.62) : .08 + .1 * (i % 2); e.g.position.set(x, y, Z + (pe ? 0 : .12 * (i % 2))); e.g.scale.setScalar(pe ? .82 : 1); palco.add(e.g); e.casa = e.g.position.clone(); return e; }); cheio.visible = false;
  };
  let disse = 0; const p = V(0, 0, 0);
  for (const [n, r] of d.rodadas.entries()) {
    const montar = () => { plantar(r); palco.updateWorldMatrix(true, true); }; if (n) { som.tambores(); await clarao(montar); } else { montar(); animar(500, t => E.forEach(e => { e.g.scale.y = (pe ? .82 : 1) * (.2 + .8 * calma(t)); })); }
    ui.aviso(r.quando, 3200, true); if (!n) contar(d.pedir); let k = 0;
    await new Promise(ok => circulos(E.map((e, i) => ({ id: String(i), p: e.g.localToWorld(p.set(0, .2, 0)).toArray(), texto: '', classe: 'espiga-b' })), (id, B) => {
      const e = E[+id]; if (e.foi || k >= r.cesto) return; e.foi = true; B.marcar(id, false);
      if (!e.firme) { som.escovar(); som.passo(); const G = e.G.map(m => [m, m.position.clone(), m.rotation.z, Math.random()]); animar(720, t => G.forEach(([m, q, a, s]) => { m.position.set(q.x + (s - .5) * .5 * t, q.y - 1.5 * t * t * (1 + s * .3), q.z); m.rotation.z = a + (s - .5) * 6 * t; if (t === 1) m.visible = false; })); e.g.rotation.z = 0; if (!(disse & 1)) { disse |= 1; contar(d.caiu); } return; }
      k++; som.colher(); const de = e.g.position.clone(), ate = C.position.clone().add(V(0, .25, 0)); animar(520, t => { const q = calma(t); e.g.position.lerpVectors(de, ate, q); e.g.position.y += .35 * Math.sin(Math.PI * q); e.g.rotation.z = -1.1 * q; e.g.scale.setScalar((pe ? .82 : 1) * (1 - .72 * q)); if (t === 1) { e.g.visible = false; cheio.visible = true; cheio.scale.set(1, .35 + .65 * k / r.cesto, 1); cheio.position.y = .1 + .1 * k / r.cesto; som.conta(); } }); if (!(disse & 2)) { disse |= 2; contar(d.ficou); }
      if (k >= r.cesto) { B.travar(true); setTimeout(() => { B.fim(); ok(); }, 900); }
    }));
    som.acerto(); ui.medidor(d.medidor.replace('{n}', r.firmes), r.firmes / 8, 'cena'); await contar(r.fim);
    if (n === 2) await contar(d.fim); await new Promise(ok => { const b = gesto(n < 2 ? d.semear : d.guardar, () => { b.fim(); som.colher(); ok(); }); }); ui.medidor('');
  }
  vivo = false; cam.remove(palco); palco.traverse(m => { if (m.isMesh && !Object.values(pecasE).includes(m.geometry)) m.geometry.dispose(); });
}

// ---------- o fim do conselho: a dupla diz que ganho pesa mais, que custo preocupa mais e para que lado a balança pende
export const pesarMais = (B, d, contar) => async ({ raiz, p, bs, ver }) => {
  const R = { g: null, c: null, p: null }, maior = [null, null], g = el('div', null, 'tres-p'), lista = k => B.pessoas.filter(q => q.certa === k || q.certa === 2); raiz.classList.add('escolhe'); bs.forEach(b => b.remove()); raiz.append(g); p.hidden = false;
  const pedir = (texto, itens) => new Promise(ok => { p.textContent = texto; contar(texto); g.replaceChildren(...itens.map(([nome, ic], i) => { const b = el('button'); if (ic) b.innerHTML = icone(ic); b.append(el('span', nome)); b.dataset.i = i; b.onclick = () => { ui.calarLegenda(); som.bater(); ok(i); }; return b; })); });
  for (const [k, chave, texto] of [[0, 'g', d.ganho], [1, 'c', d.custo]]) { const L = lista(k), q = L[await pedir(texto, L.map(q => [q.curto, q.icone]))]; R[chave] = q.quem; maior[k] = q.icone; ver({ maior, g: k ? 0 : -6 }); await espera(J.suave ? 150 : 600); }
  R.p = await pedir(d.conta, d.opcoes.map(o => [o])); ver({ maior, g: [-12, 12, 0][R.p] }); g.remove(); p.hidden = true; som.acerto(); await contar(d.fim[R.p]); J.pesa = R;
};
