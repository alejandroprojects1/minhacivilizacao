// Etapa 3 da Jornada 6: o celeiro em perigo, o dique ou as muretas à prova da chuva grande, o posto de vigia e as luzes na noite
import * as T from '../vendor/three.min.js';
import { altura, peca, haste, bola, pedraGeo } from './mundo.js';
import { J, cena, voar, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { malha } from './parada.js';
import { faixa } from './vale.js';
import { animar, circulos, repetir, bandeja } from './nacena.js';
import { AREAS } from './planta.js';
import { QUADRO, OLHO, noMapa, doMapa, desenharRelevo, vePonto, oQueTapa, podeVigia } from './caminho.js';
import { desenho6 } from './desenhos6.js';
import { vigia } from './conteudo6.js';

const { el } = ui, NS = 'http://www.w3.org/2000/svg', pausa = ms => espera(J.suave ? 60 : ms), calma = t => t * t * (3 - 2 * t), arco = t => Math.sin(Math.PI * t), P3 = (x, y, z) => new T.Vector3(x, y, z), O2 = tex => ({ tex, liso: true });
const tira = o => { o.removeFromParent(); o.traverse(m => { m.geometry?.dispose(); }); }, na = o => { cena.add(o); return o; };

// ---------- o celeiro: três perigos, e cada parte protege de um deles
export async function salvarCeleiro(Q, { contar, C, mirante, sombra, clima, largo }) {
  const { em, piso, escada } = C, TETO = [-.62, 0, .62].map((a, i) => { const r = 1.0 + .05 * i, x = Math.sin(a) * r, z = -.35 + Math.cos(a) * r; return em(x, 0, z).map((v, k) => k === 1 ? piso + 2.03 - .02 * i : v); }), [bx, , bz] = em(0, 0, -.35), n = P3(...em(0, 0, 1)).sub(P3(...em(0, 0, 0))).normalize(), dl = P3(n.z, 0, -n.x);
  // os três perigos, cada um com as suas marcas
  const furos = TETO.map((p, i) => { const m = na(new T.Mesh(new T.CircleGeometry(.2, 18), new T.MeshBasicMaterial({ color: '#1c100a', transparent: true, opacity: .92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 }))), d = P3(p[0] - bx, .95, p[2] - bz).normalize(); m.position.set(...p).addScaledVector(d, .06); m.lookAt(m.position.clone().add(d)); m.scale.y = 1.3; m.renderOrder = 3; m.userData.d = d; return m; });
  const pingos = Array.from({ length: 18 }, (_, i) => { const m = na(new T.Mesh(new T.SphereGeometry(.03, 7, 6), new T.MeshBasicMaterial({ color: '#a9d8ea' }))); m.scale.y = 1.9; m.userData.i = i; return m; }), lama = [-.62, 0, .62].map((a, i) => { const p = em(a, .1, .62 + (i === 1 ? .12 : 0)); return na(malha([0, 1, 2, 3].map(k => bola([(k - 1.5) * .15, .03 * (k % 2), .06 * Math.sin(k * 2)], .17, ['#5b4029', '#6b4c33', '#4c3421'][(k + i) % 3], [1.1, .8, 1], 1, { tex: 'terra' })))).translateX(p[0]).translateY(p[1]).translateZ(p[2]); });
  const poca = na(new T.Mesh(new T.CircleGeometry(1.7, 40).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ color: '#5f4a36', transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5 }))); poca.position.set(...em(0, .05, .2)); poca.renderOrder = 2;
  const pe = P3(...em(0, 0, 1.5)), topo = P3(...em(0, 1.2, .86)), rato = () => na(malha([bola([0, .06, 0], .075, '#4a3a30', [.8, .8, 1.6], 1), bola([0, .09, .12], .045, '#57463a', [.9, .9, 1.2], 1), bola([.03, .13, .11], .018, '#7a5f50', [1, 1, .5], 0), bola([-.03, .13, .11], .018, '#7a5f50', [1, 1, .5], 0), haste([0, .05, -.11], [.03, .03, -.36], .012, .004, '#7a5f50', 5)])), ratos = [0, 1, 2].map(i => { const m = rato(); m.userData.s = -.25 - i * .3; m.rotation.order = 'YXZ'; return m; });
  // a escada gira pelo pé até deitar no chão
  const eixo = new T.Group(), casa = escada.parent, base = P3(...C.pe); eixo.position.copy(base); escada.position.copy(base).negate(); eixo.add(escada); casa.add(eixo);
  let grao = 1, vivo = true, perigo = '', ant = performance.now(); const vaza = [true, true, true], sobem = { v: false };
  [furos, lama, ratos].flat().forEach(m => { m.visible = false; }); poca.visible = false; pingos.forEach(m => { m.visible = false; });
  (function quadro() {
    if (!vivo) return; const agora = performance.now(), dt = Math.min(.05, (agora - ant) / 1000), t = agora / 1000; ant = agora; if (perigo) { grao = Math.max(.35, grao - dt * .022); ui.medidor(Q.medidor, grao, grao < .6 ? 'cena fraco canto' : 'cena canto'); }
    if (perigo === 'chuva') pingos.forEach(m => { const i = m.userData.i % 3, k = (t * 1.1 + m.userData.i * .173) % 1, f = furos[i]; m.visible = vaza[i]; m.position.copy(f.position).addScaledVector(f.userData.d, .05 + .5 * k); m.position.y -= .25 * k + 2.1 * k * k; });
    if (perigo === 'ratos') ratos.forEach((m, i) => { if (sobem.v) return; m.userData.s = Math.min(.86 - i * .24, m.userData.s + dt * .28); const s = m.userData.s; if (s < 0) { m.position.copy(pe).addScaledVector(n, -s * 1.8).setY(altura(pe.x - n.x * s * 1.8, pe.z - n.z * s * 1.8)); m.rotation.set(0, Math.atan2(-n.x, -n.z), 0); } else { m.position.lerpVectors(pe, topo, s); m.rotation.set(-1.05, Math.atan2(-n.x, -n.z), 0); } m.position.y += .015 * Math.abs(Math.sin(t * 14 + i)); });
    requestAnimationFrame(quadro);
  })();
  const vista = mirante(C.foco, { D: largo() ? 4.5 : 6.6, h: 2.3, alto: 1.4, giro: .7, de: { x: bx + n.x * 9 + dl.x * 2.5, z: bz + n.z * 9 + dl.z * 2.5 } }); await voar(...vista, 1.4);
  const onde = { telhado: [TETO[1][0], piso + 2.65, TETO[1][2]], pes: em(-.95, .3, .75), escada: em(.35, .75, 1.3) }, ARRUMA = {
    // palha nova por cima de cada furo
    async chuva(i) { const f = furos[i], g = na(malha([0, 1, 2, 3, 4, 5, 6].map(k => haste([(k - 3) * .075, .2, -.02], [(k - 3) * .085, -.34, .06], .06, .03, ['#d9b468', '#c39a4e', '#e2c47e'][k % 3], 5, { tex: 'palha' })))); g.quaternion.copy(f.quaternion); const ate = f.position.clone().addScaledVector(f.userData.d, .05), de = ate.clone().add(P3(0, 1.3, 0)); await animar(360, k => g.position.lerpVectors(de, ate, calma(k))); som.bater(); som.escovar(); f.visible = false; vaza[i] = false; pingos.forEach(m => { if (m.userData.i % 3 === i) m.visible = false; }); return g; },
    async umidade(i) { const m = lama[i], p0 = m.position.clone(); som.escovar(); som.bater(); await animar(420, k => { m.position.copy(p0).addScaledVector(n, 1.5 * k).addScaledVector(dl, (i - 1) * 1.2 * k); m.position.y = p0.y + .7 * arco(k) - .1 * k; m.scale.setScalar(1 - .6 * k); }); m.visible = false; poca.material.opacity = .8 - .27 * (i + 1); },
    // a escada vem para o chão, e os ratos fogem
    async ratos(i) { sobem.v = true; som.bater(); const a = [.35, .8, 1.36][i], a0 = [0, .35, .8][i]; ratos.forEach((m, j) => { m.userData.p = m.position.clone(); m.userData.j = j; }); await animar(420, k => { eixo.quaternion.setFromAxisAngle(dl, a0 + (a - a0) * calma(k)); ratos.forEach((m, j) => { if (i === 0) { const p = m.userData.p, y = altura(p.x + n.x * .5, p.z + n.z * .5); m.position.set(p.x + n.x * .5 * k, p.y + (y - p.y) * k * k, p.z + n.z * .5 * k); m.rotation.x = -1.05 * (1 - k); } else { const u = (j - 1) * 1.1, x = m.userData.p.x + (n.x * Math.cos(u) + dl.x * Math.sin(u)) * 1.6 * k, z = m.userData.p.z + (n.z * Math.cos(u) + dl.z * Math.sin(u)) * 1.6 * k; m.position.set(x, altura(x, z), z); m.rotation.y = Math.atan2(n.x * Math.cos(u) + dl.x * Math.sin(u), n.z * Math.cos(u) + dl.z * Math.sin(u)); } }); }); if (i === 2) ratos.forEach(m => { m.visible = false; }); }
  }, novas = [];
  clima(.85, .85);
  for (const [k, q] of Object.entries(Q.perigos)) {
    perigo = k; if (k === 'chuva') furos.forEach(m => { m.visible = true; }); if (k === 'umidade') { lama.forEach(m => { m.visible = true; }); poca.visible = true; } if (k === 'ratos') { ratos.forEach(m => { m.visible = true; }); som.tropeco(); } sombra(); contar(q.ver); const P = bandeja([], () => {}, { texto: q.ver });
    await new Promise(ok => { const R = circulos(Object.entries(Q.partes).map(([id, rotulo]) => ({ id, p: onde[id], rotulo, aberto: true, icone: desenho6(id) })), id => { if (id !== q.parte) { som.erro(); grao = Math.max(.35, grao - .07); return contar(Q.nao); } som.toque(); R.fim(); ok(); }); }); P.fim(); ui.calarLegenda();
    await repetir(q.gesto, 3, async i => { const g = await ARRUMA[k](i); if (g) novas.push(g); sombra(); }); perigo = ''; som.acerto(); await contar(q.certo);
  }
  await pausa(300); vivo = false; ui.medidor(''); clima(.85, .25); [...furos, ...lama, ...ratos, ...pingos, poca].forEach(tira); sombra(); return grao;
}

// um lençol de água barrenta que sobe na horizontal, como a de uma cheia de verdade, com a beira macia
export function aguaTurva({ x, z, larg, fundo, y0, y1 }) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64; const k = c.getContext('2d'); k.fillStyle = '#7a6242'; k.fillRect(0, 0, 128, 64); for (let n = 0; n < 60; n++) { k.strokeStyle = `rgba(214,190,150,${.12 + (n % 5) * .05})`; k.beginPath(); const x = (n * 37) % 128, y = (n * 23) % 64; k.moveTo(x, y); k.quadraticCurveTo(x + 8, y - 3, x + 18, y); k.stroke(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(larg / 15, fundo / 8); const b = document.createElement('canvas'); b.width = b.height = 64; const kb = b.getContext('2d'), im = kb.createImageData(64, 64); for (let i = 0; i < 4096; i++) { const u = Math.min(i % 64, 63 - i % 64) / 13, w = Math.min(i >> 6, 63 - (i >> 6)) / 9, a = 255 * calma(Math.min(1, u)) * calma(Math.min(1, w)); im.data.set([a, a, a, 255], i * 4); } kb.putImageData(im, 0, 0); const borda = new T.CanvasTexture(b);
  const m = na(new T.Mesh(new T.PlaneGeometry(larg, fundo).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ map: t, alphaMap: borda, transparent: true, opacity: .93, depthWrite: false }))); m.position.set(x, y0, z); m.renderOrder = 3; m.visible = false;
  return { ver(k) { m.visible = k > .01; m.position.y = y0 + (y1 - y0) * k; t.offset.x = performance.now() / 9000; }, fim() { t.dispose(); borda.dispose(); tira(m); } };
}
// ---------- o dique ou as muretas: a dupla escolhe a linha, ergue, e a chuva mostra se funciona
export async function segurarAgua(Q, terra, { contar, camp, casas, deLado, dePerto, sombra, clima }) {
  const v = terra === 'varzea', A = AREAS[terra], certo = v ? A.z0 - 20 : A.x0 + 20, u0 = v ? A.x0 - .5 : A.z0 - 33, u1 = v ? A.x0 + 27 : A.z0 - 1, em = (u, w) => v ? [u, w] : [w, u], extremo = f => f(...casas.map(p => v ? p.z : p.x)), mu = v ? camp.praca.x : camp.praca.z;
  // a linha morro abaixo passa longe das casas; as outras, um pouco antes ou depois delas
  const desce = v ? 0 : Array.from({ length: 13 }, (_, i) => camp.praca.z - 6 + i).sort((a, b) => Math.min(...casas.map(p => Math.abs(p.z - b))) - Math.min(...casas.map(p => Math.abs(p.z - a))))[0], LINHA = v ? [A.z0 - 25, certo, extremo(Math.max) + 3.4] : [extremo(Math.min) - 3.4, null, certo];
  const centro = i => { const [x, z] = LINHA[i] === null ? [A.x0 + 15, desce] : em(mu, LINHA[i]); return [x, altura(x, z) + .5, z]; };
  // pedras e terra empilhadas às pressas, para as linhas que não funcionam
  const provisoria = i => { const L = [], ponta = LINHA[i] === null ? [[A.x0 + 3, desce], [A.x0 + 22, desce]] : [em(u0 + 2, LINHA[i]), em(u1 - 2, LINHA[i])], [[xa, za], [xb, zb]] = ponta, n = Math.round(Math.hypot(xb - xa, zb - za) / .62); for (let k = 0; k <= n; k++) { const x = xa + (xb - xa) * k / n + .1 * Math.sin(k * 2.1), z = za + (zb - za) * k / n + .1 * Math.cos(k * 1.7); L.push(v ? bola([x, altura(x, z) + .1, z], .48, ['#9a6d47', '#8a5f3c', '#a5784f'][k % 3], [1.05, .9, 1], 1, { tex: 'terra' }) : peca(pedraGeo(k % 9 + 1, 0), ['#a89a8a', '#8d7f71', '#bcae9d'][k % 3], { p: [x, altura(x, z) + .16, z], s: [.34, .3, .36], r: [0, k, 0], ...O2('rocha') })); } const g = na(malha(L)); g.visible = false; return k => { g.visible = k > .01; g.position.y = -.55 * (1 - k); g.userData.g = g; return g; }; };
  // a água que passa pelas casas quando a linha está no lugar errado
  const inundar = i => {
    if (v) { const z0 = A.z0 - 34, z1 = LINHA[i] === LINHA[2] ? LINHA[2] : extremo(Math.max) + 3; return aguaTurva({ x: A.x0 + 13, z: (z0 + z1) / 2, larg: 60, fundo: z1 - z0 + 5, y0: altura(mu, A.z0 - 25) - .5, y1: Math.max(...casas.map(p => altura(p.x, p.z))) + .16 }); }
    const alvo = LINHA[i] === null ? [desce, desce + 1.1, desce - 1.1] : [0, 1, 2, 3].map(n => casas[n % casas.length].z + (n - 1.5) * .9), F = alvo.map((z, n) => { const m = faixa([[56, z + 3 - n], [49, z - 1 + n % 2], [42, z + .7], [36, z - .4], [30, z + .5], [24, z], [A.x0 + 2, z + .4]], LINHA[i] === null ? 1.7 : 1.3, '#8a6238', .92, .08); m.renderOrder = 3; m.visible = false; na(m); return [m, m.geometry.index?.count ?? m.geometry.attributes.position.count]; }); return { ver(k) { F.forEach(([m, n], j) => { m.visible = k > .01; m.geometry.setDrawRange(0, Math.floor(n / 6 * Math.min(1, k * 1.15)) * 6); m.material.opacity = .72 + .2 * Math.sin(performance.now() / 190 + j * 2); }); }, fim() { F.forEach(([m]) => tira(m)); } };
  };
  const doAlto = deLado([0, 1, 2].map(centro)); await voar(...doAlto, 1.5); contar(Q.pede); const P = bandeja([], () => {}, { texto: Q.pede });
  await new Promise(ok => {
    const R = circulos(Q.lugares.map(([nome], i) => ({ id: String(i), p: centro(i), rotulo: nome, aberto: true, icone: desenho6('muro') })), async id => {
      const i = +id, bom = i === Q.certa; R.raiz.hidden = P.raiz.hidden = true; som.toque(); ui.calarLegenda(); let ergue, ruim = null, g = null; if (bom) { ergue = camp.construirObra(terra); ergue(0); } else { ergue = provisoria(i); g = ergue(0); ruim = inundar(i); }
      // de perto, para ver a linha subir e a água chegar às casas
      await voar(...dePerto(centro(i), bom ? .8 : .46), 1.1);
      await repetir(Q.gesto, 3, async n => { som.bater(); som.escovar(); await animar(380, k => ergue(Math.min(1, (n + calma(k)) / 3))); sombra(); }); ui.aviso(Q.chove, 1700, true); som.tambores();
      const cai = k => { clima(.85 + .15 * k, k * .9); if (bom) camp.cheia(k, performance.now() / 1000); else { ruim.ver(k); if (k > .55) { g.position.y = -.5 * (k - .55); } } }; await animar(3000, cai); let chove = true; (function pinga() { if (!chove) return; if (bom) camp.cheia(1, performance.now() / 1000); else ruim.ver(1); requestAnimationFrame(pinga); })();
      bom ? som.acerto() : som.erro(); await contar(bom ? [Q.lugares[i][1], Q.fim] : Q.lugares[i][1]); chove = false; await animar(1300, k => cai(1 - k)); clima(.85); if (bom) { camp.cheia(0); R.fim(); P.fim(); return ok(); }
      ruim.fim(); tira(g); sombra(); R.marcar(id, false); await voar(...doAlto, 1); R.raiz.hidden = P.raiz.hidden = false; contar(Q.outro);
    }, 140);
  });
}

// ---------- o posto de vigia: arrastar pelo mapa, com a vista da noite sempre à mostra
export const arrastarVigia = (terra, { entrada, obst, pecas, trajeto, alvos, meta }) => new Promise(fim => ui.livre(c => {
  const Q = vigia, K = 15, [x0, x1, z0, z1] = QUADRO[terra], d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t planta-t'), av = el('p', Q.guia, 'guia'), n = el('p', null, 'conta-v'), b = el('button', Q.botao, 'cheio'), tapam = oQueTapa(obst); let p = { x: (x0 + x1) / 2 + (terra === 'varzea' ? 4 : -5), z: (z0 + z1) / 2 }, puxa = false, pede = false, viu = 0, falou = ''; av.setAttribute('role', 'status'); b.disabled = true;
  d.innerHTML = desenharRelevo(terra, { pecas, obstaculos: obst, entrada, rotulo: Q.teclas }); const s = d.firstChild, G = document.createElementNS(NS, 'g'); s.style.touchAction = 'none'; s.classList.add('com-dedo'); s.insertBefore(G, s.querySelector('.alvo-m')); const trilha = trajeto.map((q, i) => { const m = noMapa(terra, q); return `${i ? 'L' : 'M'}${m.u.toFixed(1)} ${m.v.toFixed(1)}`; }).join('');
  const dizer = (x, cl) => { if (x !== falou) { falou = x; av.textContent = x; av.className = 'guia ' + cl; if (cl === 'certo') som.acerto(); } };
  const desenhar = () => {
    pede = false; const ruim = podeVigia(terra, p, obst, trajeto, pecas), e = puxa ? 2 : 1, luz = [], olho = altura(p.x, p.z) + OLHO, q = noMapa(terra, p); if (!ruim) for (let x = x0 + e / 2; x < x1; x += e) for (let z = z0 - e / 2; z > z1; z -= e) if (vePonto(p, { x, z }, tapam, olho)) { const { u, v } = noMapa(terra, { x, z }); luz.push(`M${u - K * e / 2} ${v - K * e / 2}h${K * e}v${K * e}h-${K * e}z`); }
    const ve = alvos.map(a => !ruim && vePonto(p, a, tapam, olho)); viu = ve.filter(Boolean).length; const ok = !ruim && viu >= meta, cor = ruim ? '#ff9a7a' : '#ffb15c';
    G.innerHTML = `<rect width="540" height="510" fill="#150a1e" opacity=".52"/><path d="${luz.join('')}" fill="#ffe08a" opacity=".6"/><path d="${trilha}" fill="none" stroke="#fdf1da" stroke-width="6" stroke-linejoin="round"/>${alvos.map((a, i) => { const m = noMapa(terra, a); return `<circle cx="${m.u}" cy="${m.v}" r="9" fill="${ve[i] ? '#5f9a3c' : '#fdf1da'}" stroke="${ve[i] ? '#fff' : '#7e2712'}" stroke-width="3"/>`; }).join('')}<circle class="ponta-m" cx="${q.u}" cy="${q.v}" r="27" fill="#2a0e10" fill-opacity=".55" stroke="${cor}" stroke-width="4"/><path d="M${q.u - 13} ${q.v + 15}l5-30h16l5 30M${q.u - 11} ${q.v + 2}h22" fill="none" stroke="${cor}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`;
    n.textContent = Q.conta.replace('{n}', viu).replace('{t}', alvos.length); if (!puxa || ok) !falou ? dizer(Q.guia, '') : ruim ? dizer(Q.ruim[ruim], 'tente') : ok ? dizer(Q.pronto, 'certo') : dizer(Q.falta, ''); b.disabled = !ok;
  };
  const por = q => { p = { x: Math.min(x1 - 1.2, Math.max(x0 + 1.2, q.x)), z: Math.max(z1 + 1.2, Math.min(z0 - 1.2, q.z)) }; if (!pede) { pede = true; requestAnimationFrame(desenhar); } }, dedo = e => { const m = s.createSVGPoint(); m.x = e.clientX; m.y = e.clientY; const w = m.matrixTransform(s.getScreenCTM().inverse()); return doMapa(terra, w.x, w.y); };
  s.onpointerdown = e => { e.preventDefault(); s.setPointerCapture(e.pointerId); puxa = true; som.toque(); por(dedo(e)); }; s.onpointermove = e => { if (puxa) por(dedo(e)); }; s.onpointerup = s.onpointercancel = () => { if (!puxa) return; puxa = false; desenhar(); }; s.onkeydown = e => { const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, 1], ArrowRight: [0, -1] }[e.key]; if (m) { e.preventDefault(); por({ x: p.x + m[0], z: p.z + m[1] }); } };
  b.onclick = () => { som.bater(); ui.fecharPainel(); fim({ x: +p.x.toFixed(2), z: +p.z.toFixed(2), viu }); }; c.classList.add('com-planta', 'com-relevo'); t.append(el('h2', Q.titulo), av, n, b); c.append(d, t); desenhar(); s.focus({ preventScroll: true });
}, true));

// ---------- a noite: três gestos, e cada um muda o que as luzes fazem
export const decidirNaNoite = (Q, { contar, mover, luzes }) => new Promise(ok => {
  contar(Q.ver); let ocupado = false; const R = bandeja(Object.entries(Q.gestos).map(([id, [nome]]) => ({ id, nome, icone: desenho6(id) })), async id => {
    if (ocupado) return; ocupado = true; R.esconder(true); ui.calarLegenda(); som.toque(); if (id === Q.certa) { luzes('nossas'); som.acerto(); mover(.95); await contar(Q.gestos[id][1]); R.fim(); return ok(); }
    if (id === 'apagar') { luzes('sem'); som.erro(); mover(0); } else { som.tambores(); som.alerta(); mover(-1.6); } await contar(Q.gestos[id][1]); luzes('deles'); mover(.62); R.riscar(id); R.esconder(false); ocupado = false;
  }, { texto: Q.ver });
});
