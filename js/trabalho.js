// Etapa 2 da Jornada 5: quem pode deixar a roça, onde cada ofício trabalha e um pote moldado com o dedo
import * as T from '../vendor/three.min.js';
import { altura, peca } from './mundo.js';
import { mancha } from './texturas.js';
import { malha } from './parada.js';
import { J, cam, cena, voar, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { circulos, tocarTodos, bandeja, gesto, repetir, animar } from './nacena.js';
import { pecas5 } from './conteudo5.js';
import { desenho } from './desenhos5.js';
import { noMundo, celulas, tipoDe, temRisco, quadrados, cabe5, simbolo, resolver5 } from './planta.js';
import { potePintado } from './aldeia.js';

const { el } = ui, V = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight, noChao = (x, z, h = 0) => V(x, altura(x, z) + h, z), limita = v => Math.max(0, Math.min(1, v)), calma = t => t * t * (3 - 2 * t), pausa = ms => espera(J.suave ? 60 : ms);
const tira = (...L) => L.forEach(o => { o.removeFromParent(); o.traverse?.(m => m.geometry?.dispose()); });

// fogo e fumaça feitos de manchas de luz; "forca" vai de 0 a 1
export function fogo(p, tam = 1) {
  const g = new T.Group(), faz = (cor, soma) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha(cor, .05), transparent: true, depthWrite: false, blending: soma ? T.AdditiveBlending : T.NormalBlending })); s.renderOrder = 6; g.add(s); return s; }, chamas = Array.from({ length: 6 }, (_, i) => faz(['255,150,40', '255,90,20', '255,210,110'][i % 3], true)), fumos = Array.from({ length: 4 }, () => faz('190,180,172', false)); let vivo = true, forca = 0; g.position.set(...p); cena.add(g);
  const q = () => { if (!vivo) return; const t = performance.now() / 1000; chamas.forEach((s, i) => { const f = (t * (1.1 + i * .13) + i * .37) % 1; s.position.set(Math.sin(i * 2.4 + t * 2) * .16 * tam, (.12 + f * .75) * tam, Math.cos(i * 2.4 + t) * .16 * tam); s.scale.setScalar(tam * (.75 - .5 * f) * (.35 + .65 * forca)); s.material.opacity = forca * (1 - f) * .95; }); fumos.forEach((s, i) => { const f = (t * .3 + i / 4) % 1; s.position.set(Math.sin(t + i) * .2 * tam, (.7 + f * 2.2) * tam, .1 * i); s.scale.setScalar(tam * (.4 + f * 1.3)); s.material.opacity = forca * .32 * Math.min(1, f * 5) * (1 - f); }); requestAnimationFrame(q); }; q();
  return { g, forca(v) { forca = v; }, fim() { vivo = false; g.removeFromParent(); g.traverse(m => { m.material?.map?.dispose(); m.material?.dispose(); }); } };
}

// ---------- há comida e sobra: quatro pessoas saem da roça, e a comida ainda basta
export async function deixarRoca(D, { contar, camp, mirante, sombra }) {
  const F = camp.campos()[0], P = camp.praca, [de, foco] = mirante(F, { de: { x: F.x * 2 - P.x, z: F.z * 2 - P.z }, D: largo() ? 6 : 8.4, h: largo() ? 2.4 : 3.4, alto: largo() ? 1.35 : 1.1, solto: 3 }), d = Math.hypot(F.x - de.x, F.z - de.z), fx = (F.x - de.x) / d, fz = (F.z - de.z) / d, k = largo() ? 1 : .72, em = (l, f) => [F.x - fz * l * k + fx * f, F.z + fx * l * k + fz * f];
  F.t.crescer(1); const nomes = Object.keys(D.falas), sai = nomes.map((n, i) => [camp.quem(n), ...em([-2.5, -.95, .75, 2.4][i], [-1.5, -2, -1.9, -1.4][i])]), ficam = camp.lavradores([em(-1.6, 1.2), em(1.5, 1)]); sai.forEach(([g, x, z]) => camp.mudar(g, x, z, [F.x, F.z])); ficam.forEach(g => { g.rotation.y = Math.atan2(F.x - g.position.x, F.z - g.position.z); }); sombra(); await voar(de, foco, 1.3);
  ui.medidor(D.medidor, 1, 'cena'); contar(D.fazer); let foram = 0;
  await tocarTodos(sai.map(([g, x, z], i) => ({ id: nomes[i], p: [x, altura(x, z) + g.userData.alturaOlhos + .42, z], texto: '', classe: 'anel-b', rotulo: D.oficios[i] })), n => { const [g, x, z] = sai[nomes.indexOf(n)]; camp.mudar(g, x, z, [de.x, de.z]); J.conversa = g; sombra(); contar(D.falas[n], n).then(() => { if (J.conversa === g) J.conversa = null; }); foram++; ui.medidor(D.medidor, 1 - foram * .13, 'cena'); }, D.pede);
  await pausa(700); ui.medidor(D.medidor, .48, 'cena fraco'); await contar(D.fim[0], nomes[2]); J.conversa = null; ui.medidor(D.medidor, .48, 'cena'); await contar(D.fim[1]); ui.medidor(''); camp.lavradores(null);
}

// ---------- cada ofício pede um lugar: a dupla testa e vê o que acontece
// devolve um lugar bom e dois que ensinam pelo erro, longe uns dos outros
export function candidatos(terra, pecas, postas, t) {
  const tudo = [...pecas, ...postas], um = k => pecas.find(p => p.t === k), casas = pecas.filter(p => p.t === 'casa'), L = celulas((c, l) => !/[rnpa]/.test(tipoDe(terra, c, l)) && !tudo.some(p => p.c === c && p.l === l)).map(([c, l]) => ({ c, l })), ate = (p, k) => quadrados(p, um(k)), daCasa = p => Math.min(...casas.map(q => quadrados(p, q))), G = t === 'olaria'
    ? [['certo', p => cabe5(terra, tudo, t, p.c, p.l) && ate(p, 'agua') <= 3 && depois(p)], ['casas', p => ate(p, 'agua') <= 4 && daCasa(p) === 1], ['longe', p => ate(p, 'agua') >= 5]]
    : [['certo', p => cabe5(terra, tudo, t, p.c, p.l) && ate(p, 'curral') <= 2], ['longe', p => ate(p, 'curral') >= 5], ['longe', p => ate(p, 'curral') >= 5]], S = [];
  // a olaria não pode tomar o último lugar que serve ao tear
  function depois(p) { return L.some(q => (q.c !== p.c || q.l !== p.l) && cabe5(terra, tudo, 'tear', q.c, q.l)); }
  for (const [tipo, serve] of G) { let C = L.filter(p => serve(p) && !S.some(q => q.c === p.c && q.l === p.l)); if (!C.length && tipo === 'certo') C = L.filter(p => cabe5(terra, tudo, t, p.c, p.l) && (t === 'tear' || depois(p))); if (!C.length) C = tipo === 'longe' ? L.filter(p => !cabe5(terra, tudo, t, p.c, p.l)) : []; if (!C.length) continue; const nota = p => Math.min(4, ...S.map(q => quadrados(p, q))) * 2 - (temRisco(terra, p.c, p.l) ? 1.5 : 0) - Math.abs(p.c - 4) * .12 + (tipo === 'longe' ? -Math.abs(ate(p, t === 'olaria' ? 'agua' : 'curral') - 6) * .5 : 0); S.push({ tipo, ...C.sort((a, b) => nota(b) - nota(a))[0] }); }
  return S.sort((a, b) => a.c - b.c || a.l - b.l);
}
const pecaLevada = t => malha(t === 'olaria' ? [peca(new T.SphereGeometry(.34, 18, 12), '#c98a3a', { p: [0, .36, 0], s: [1, 1.05, 1], liso: true }), peca(new T.CylinderGeometry(.17, .13, .2, 16, 1, true), '#b87a30', { p: [0, .76, 0], liso: true }), peca(new T.CircleGeometry(.14, 16).rotateX(-Math.PI / 2), '#6fa8bd', { p: [0, .83, 0], liso: true })] : [0, 1, 2, 3, 4].map(i => peca(new T.SphereGeometry(.26, 12, 9), ['#e9dcc4', '#d8c6a5', '#f3ead8'][i % 3], { p: [Math.sin(i * 2.4) * .2, .26 + (i % 2) * .16, Math.cos(i * 2.4) * .2], var: .03 })));
export async function testarLugar(t, D, O, { contar, camp, terra, pecas, postas, pintar, doAlto, sombra }) {
  const C = candidatos(terra, pecas, postas, t), deOnde = pecas.find(p => p.t === (t === 'olaria' ? 'agua' : 'curral')), W = p => noMundo(terra, p.c, p.l), A = t === 'olaria' ? camp.fonte : camp.curral, [alto, chao] = doAlto(terra), quem = D.quem, casas = pecas.filter(p => p.t === 'casa').map(W), prontas = l => l.forEach(x => { if (/olaria|tear/.test(x.t)) x.erguer(1); });
  await voar(alto, chao, 1.2); contar(D.fazer, quem); const foram = new Set(); let achou = null;
  while (!achou) {
    const pede = bandeja([], () => {}, { texto: D.pedir }), ref = { id: 'ref', p: [A.x, altura(A.x, A.z) + .4, A.z], icone: desenho(t === 'olaria' ? 'gota' : 'cabra'), rotulo: O.ref[t], aberto: true, classe: 'peca-b' };
    const i = await new Promise(ok => { const R = circulos([ref, ...C.map((p, i) => { const { x, z } = W(p); return { id: String(i), p: [x, altura(x, z) + .5, z], icone: simbolo(t, 0, 34), classe: 'peca-b' }; })], id => { som.colher(); R.fim(); pede.fim(); ok(+id); }, 90); R.marcar('ref', true); foram.forEach(k => R.marcar(String(k), false)); });
    // a oficina aparece no lugar escolhido, e a dupla faz o caminho do trabalho
    const p = C[i], q = W(p), N = quadrados(p, deOnde), novas = camp.montarOficinas(terra, [...postas, { t, c: p.c, l: p.l }], pintar), n = novas.pop(); prontas(novas); camp.forno(t === 'tear'); som.bater(); setTimeout(som.bater, 220); animar(700, n.erguer).then(sombra);
    const m = V((A.x + q.x) / 2, 0, (A.z + q.z) / 2), D0 = Math.max(12, Math.hypot(A.x - q.x, A.z - q.z) * (largo() ? .95 : 1.35) + 5), dir = alto.clone().sub(chao).normalize(), meio = noChao(m.x, m.z, .3); await voar(meio.clone().addScaledVector(dir, D0), meio, 1.1);
    const G = new T.Group(), L = pecaLevada(t), de = V(A.x, 0, A.z), ate = V(q.x + (A.x - q.x) * .28, 0, q.z + (A.z - q.z) * .28), pingos = []; L.scale.setScalar(1.7); G.add(L); cena.add(G); const por = k => { const x = de.x + (ate.x - de.x) * k, z = de.z + (ate.z - de.z) * k; G.position.set(x, altura(x, z) + .15 + .35 * Math.abs(Math.sin(k * N * 3.14)), z); }, fica = 1 - N * (t === 'olaria' ? .1 : .13); por(0); ui.medidor(O[t === 'olaria' ? 'agua' : 'pelo'], 1, 'cena');
    await repetir(D.gesto, 3, async v => { for (let j = 0; j < N; j += 2) setTimeout(som.passo, j * 90); await animar(620, k => { const e = (v + calma(k)) / 3; por(e); const f = 1 - (1 - fica) * e; ui.medidor(O[t === 'olaria' ? 'agua' : 'pelo'], f, f < .56 ? 'cena fraco' : 'cena'); }); if (t === 'olaria') for (let j = 0; j < (N > 4 ? 3 : 1); j++) { const w = new T.Mesh(new T.CircleGeometry(.3 + .1 * j, 14).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#4d3626', transparent: true, opacity: .55, depthWrite: false })); w.position.set(G.position.x + .5 * (j - 1), altura(G.position.x + .5 * (j - 1), G.position.z + .35 * j) + .07, G.position.z + .35 * j); w.renderOrder = 3; cena.add(w); pingos.push(w); som.agua(); } });
    let falha = p.tipo === 'longe' || !cabe5(terra, [...pecas, ...postas], t, p.c, p.l) && N > (t === 'olaria' ? 4 : 3) ? 'longe' : null; if (falha) { som.erro(); await contar(D.longe, quem); }
    else if (t === 'olaria') {
      const f = fogo([q.x, altura(q.x, q.z) + .5, q.z], 1.7); await repetir(D.gesto2, 1, async () => { som.batida(0); await animar(700, k => f.forca(k)); }); camp.forno(true); const casa = casas.map(c => [Math.hypot(c.x - q.x, c.z - q.z), c]).sort((a, b) => a[0] - b[0])[0];
      if (p.tipo === 'casas') { falha = 'casas'; const c = casa[1], y = altura(c.x, c.z) + 2.5, S = Array.from({ length: 7 }, (_, j) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('255,170,60'), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.scale.setScalar(.55); s.renderOrder = 7; cena.add(s); return s; }); som.lasca(); await animar(1100, k => S.forEach((s, j) => { const e = limita(k * 1.5 - j * .07); s.position.set(q.x + (c.x - q.x) * e + .3 * Math.sin(j * 2), altura(q.x, q.z) + 1.6 + (y - altura(q.x, q.z) - 1.6) * e + 2.2 * e * (1 - e) * (1 + .3 * (j % 3)), q.z + (c.z - q.z) * e + .3 * Math.cos(j * 2)); s.material.opacity = e > 0 && e < 1 ? 1 : 0; })); tira(...S); const inc = fogo([c.x, y - .35, c.z], 1.5); som.alerta(); await animar(500, k => inc.forca(k)); await contar(D.casas, quem); await animar(500, k => inc.forca(1 - k)); inc.fim(); }
      await animar(300, k => f.forca(1 - k)); f.fim();
    }
    ui.medidor(''); if (!falha) { som.acerto(); som.estrela(); await contar(D.certo, quem); achou = { t, c: p.c, l: p.l }; } else { foram.add(i); J.erros5 = (J.erros5 || 0) + 1; }
    tira(G, ...pingos); if (!achou) { prontas(camp.montarOficinas(terra, postas, pintar)); sombra(); await voar(alto, chao, .9); }
  }
  return achou;
}
// o celeiro e o lugar das trocas sobem com um toque
export async function erguerResto(O, lista, { contar, doAlto, terra, sombra }) {
  await voar(...doAlto(terra), 1); contar(O.resto); const resto = lista.filter(p => /celeiro|feira/.test(p.t)); await tocarTodos(resto.map(p => ({ id: p.t, p: [p.x, altura(p.x, p.z) + .6, p.z], icone: simbolo(p.t, 0, 34), rotulo: pecas5[p.t].nome, classe: 'peca-b' })), id => { const p = resto.find(q => q.t === id); som.bater(); setTimeout(som.bater, 220); animar(760, p.erguer).then(sombra); }, O.erguer); som.tambores();
}
export const dadas = (terra, pecas) => (resolver5(terra, pecas) || []).filter(p => /celeiro|feira/.test(p.t));

// ---------- o pote: a dupla puxa as beiradas, enche, anda e queima
const ALCA = { boca: { y: .6, r: v => .061 + v * .026, v: r => (r - .061) / .026 }, barriga: { y: .27, r: v => .1 + v * .034, v: r => (r - .1) / .034 }, base: { y: .02, r: v => .05 + v * .022, v: r => (r - .05) / .022 } };
export async function moldarPote(D, simboloDoPovo, pintura, { contar, lugar: [bx, by, bz], lado: [ux, uz], sombra, quem }) {
  const f = { base: 1, barriga: 2, boca: 4.4 }, B = potePintado(f, simboloDoPovo, pintura, 1), longe = largo() ? 1.18 : 1.62, cg = Math.cos(.5), sg = Math.sin(.5), olho = V(bx + (ux * cg - uz * sg) * longe, by + (largo() ? .5 : .62), bz + (uz * cg + ux * sg) * longe), foco = V(bx, by + (largo() ? .2 : .16), bz); B.position.set(bx, by, bz); cena.add(B); sombra(); await voar(olho, foco, 1.1);
  const dir = foco.clone().sub(olho).setY(0).normalize(), dl = V(-dir.z, 0, dir.x), tela = (y, r) => { const p = V(bx, by + y, bz).addScaledVector(dl, r).project(cam); return [(p.x * .5 + .5) * innerWidth, (-p.y * .5 + .5) * innerHeight]; };
  const agua = Array.from({ length: 14 }, () => { const s = new T.Mesh(new T.SphereGeometry(.014, 8, 6), new T.MeshBasicMaterial({ color: '#9fd0e0' })); s.visible = false; cena.add(s); return s; }), jorrar = (y, r) => { som.agua(); return animar(620, k => agua.forEach((s, i) => { const a = i * 2.4, e = limita(k * 1.35 - i * .02); s.visible = e > 0 && e < 1; s.position.set(bx + Math.cos(a) * (r + .22 * e), by + y + .16 * e - .75 * e * e, bz + Math.sin(a) * (r + .22 * e)); })); };
  const raiz = el('div', null, 'na-cena moldar'), H = Object.entries(ALCA).map(([k, A]) => { const b = el('button', null, 'alca'), n = el('span', D.partes[k]); b.append(n); b.dataset.k = k; b.setAttribute('role', 'slider'); b.setAttribute('aria-label', D.partes[k]); b.setAttribute('aria-valuemin', 1); b.setAttribute('aria-valuemax', 5);
    const mudar = v => { f[k] = Math.max(1, Math.min(5, v)); b.setAttribute('aria-valuenow', Math.round(f[k])); b.classList.add('usada'); B.userData.mudar(f); sombra(); som.escovar(); };
    b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('puxa'); }; b.onpointermove = e => { if (!b.classList.contains('puxa')) return; const [x0] = tela(A.y, 0), [x1] = tela(A.y, .1), px = Math.abs(x1 - x0) / .1; mudar(A.v((Math.abs(e.clientX - x0) - 16) / px)); }; b.onpointerup = b.onpointercancel = () => b.classList.remove('puxa'); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.code]; if (d) { e.preventDefault(); mudar(f[k] + d * .5); } }; raiz.append(b); return { b, k, A }; }); document.body.append(raiz);
  let vivo = true; (function seguir() { if (!vivo) return; H.forEach(({ b, k, A }) => { const [x, y] = tela(A.y, A.r(f[k])); b.style.transform = `translate(${x - 8}px,${y - 26}px)`; b.classList.toggle('esq', x > innerWidth - 124); }); requestAnimationFrame(seguir); })(); contar(D.mestra, quem); const casa = B.position.clone(); let bom = false, tentou = 0;
  while (!bom) {
    raiz.classList.remove('travada'); await new Promise(ok => { const b = gesto(D.testar, () => { b.fim(); ok(); }); }); ui.calarLegenda(); raiz.classList.add('travada'); tentou++;
    // encher: a barriga diz quanto cabe
    const cabe = limita(.12 + (f.barriga - 1) * .22); som.agua(); await animar(1000, k => ui.medidor(D.medidor, cabe * k, cabe < .68 ? 'cena fraco canto' : 'cena canto')); let erro = f.barriga < 3.5 ? 'barriga' : null;
    // andar: a boca larga derrama
    if (!erro) { const v = f.boca > 2.6; let nivel = cabe; for (let p = 0; p < 4; p++) { som.passo(); if (v && p % 2) { jorrar(.6, ALCA.boca.r(f.boca)); nivel -= .32; ui.medidor(D.medidor, nivel, 'cena fraco canto'); } await animar(360, k => { B.position.y = casa.y + .16 * Math.min(1, p + k) + .035 * Math.sin(k * 3.14); B.rotation.z = .05 * Math.sin((p + k) * 3.14); }); } await animar(300, k => { B.position.y = casa.y + .16 * (1 - k); }); B.rotation.z = 0; if (v) erro = 'boca'; }
    // pousar: a base estreita tomba
    if (!erro && f.base < 2.5) { erro = 'base'; await animar(900, k => { B.rotation.z = k < .5 ? .14 * Math.sin(k * 25) : .14 * Math.sin(12.5) + (k - .5) * 2.3; }); som.bater(); jorrar(.35, .2); ui.medidor(D.medidor, 0, 'cena fraco canto'); await pausa(500); }
    if (erro) { som.erro(); H.forEach(h => h.b.classList.toggle('pede', h.k === erro)); await contar(D[erro], quem); await animar(350, k => { B.rotation.z *= 1 - k; }); B.position.copy(casa); ui.medidor(''); } else bom = true;
  }
  vivo = false; raiz.remove(); ui.medidor(''); som.acerto(); await contar(D.certo, quem);
  // o fogo: cada sopro deixa o barro mais vermelho
  const F = [-.3, .3, 0].map((a, i) => fogo([bx + dl.x * a - dir.x * (i === 2 ? .3 : -.06), by - .06, bz + dl.z * a - dir.z * (i === 2 ? .3 : -.06)], .62)); contar(D.forno, quem); F.forEach(x => x.forca(.3)); await repetir(D.soprar, 5, async n => { som.batida(0); await animar(520, k => { F.forEach(x => x.forca(.35 + .5 * Math.sin(k * 3.14) + .08 * n)); B.userData.queimar((n + calma(k)) / 5); }); }); await animar(600, k => F.forEach(x => x.forca(.6 * (1 - k)))); F.forEach(x => x.fim()); tira(...agua);
  som.tambores(); B.userData.enfeitar(); await animar(1500, k => { B.rotation.y = 6.28 * calma(k); }); await contar(D.depois, quem);
  return { pote: { base: Math.max(3, Math.round(f.base)), barriga: Math.max(4, Math.round(f.barriga)), boca: Math.min(2, Math.round(f.boca)) }, tentou, fim: () => { B.visible = false; } };
}
