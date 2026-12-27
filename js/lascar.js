// Lascar a pedra: a dupla puxa o batedor para trás, como em um estilingue, e solta.
// A direção é o ângulo da batida, e a distância é a força. A parte clara mostra onde a batida serve. Ninguém perde.
import * as T from '../vendor/three.min.js';
import { altura, peca, haste, juntar, pedraGeo, matPadrao } from './mundo.js';
import { J, cam, cena, voar, fixarCamera, espera, render } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';

const { el } = ui, V = (x, y, z) => new T.Vector3(x, y, z), rad = g => g * Math.PI / 180, lim = (x, a, b) => Math.max(a, Math.min(b, x));
// cada batida pede um ângulo e uma força um pouco diferentes: [ângulo, folga, força, folga]
const BATIDAS = [[42, 19, .66, .2], [54, 17, .76, .18], [30, 16, .6, .17], [47, 15, .82, .16], [58, 14, .64, .15], [36, 14, .74, .15]];
// o que cada lasca tira da pedra: a direção da face que fica e a distância dela até o centro
const CORTES = [
  [[.86, .38, .36, .058], [.42, .86, .3, .092]], [[-.84, .4, .38, .057], [-.4, .86, .32, .091]], [[.8, -.3, .52, .056], [-.12, .12, .98, .041]],
  [[.84, .36, -.42, .054], [.3, .84, -.46, .084]], [[-.84, .34, -.42, .054], [-.3, .84, -.46, .084]], [[-.72, -.34, -.6, .055], [.1, .08, -.99, .036], [.78, .62, 0, .074], [-.78, .62, 0, .074]]
];
const CASCA = ['#b08a66', '#a37d5a', '#bd9874'], MIOLO = ['#cdc1b1', '#b7ab9c', '#dbd0c1', '#a69b8d'].map(c => new T.Color(c));

// um seixo redondo, com malha fina o bastante para as faces ficarem retas depois de cada batida
function criarSeixo() {
  const g = new T.IcosahedronGeometry(1, 15), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = 1 + .035 * Math.sin(x * 3.1 + 1) * Math.sin(y * 2.7) + .02 * Math.sin(z * 6 + x * 4); p.setXYZ(i, x * .082 * q * (1 - .12 * y), y * .122 * q, z * .058 * q); }
  const n0 = new Float32Array(p.count * 3), e = V(1 / .082, 1 / .122, 1 / .058), v = V(0, 0, 0); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).multiply(e).multiply(e).normalize(); n0.set([v.x, v.y, v.z], i * 3); }
  const geo = peca(g, CASCA, { tex: 'rocha', var: .05 }); geo.attributes.normal.array.set(n0); const m = new T.Mesh(geo, matPadrao), P = geo.attributes.position, N = geo.attributes.normal, C = geo.attributes.color, a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0); m.castShadow = true;
  m.userData.cortar = lista => {
    for (const [nx, ny, nz, d] of lista) { const n = V(nx, ny, nz).normalize(), cor = MIOLO[Math.floor(Math.random() * MIOLO.length)];
      for (let i = 0; i < P.count; i += 3) { let mexeu = false; for (let k = i; k < i + 3; k++) { a.fromBufferAttribute(P, k); const fora = a.dot(n) - d; if (fora > 0) { const onda = .0011 * Math.sin((a.y * 1.4 + a.x) * 210) + .0012; a.addScaledVector(n, -fora - onda * Math.min(1, fora * 90)); P.setXYZ(k, a.x, a.y, a.z); mexeu = true; } }
        if (mexeu) { a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1).sub(a); c.fromBufferAttribute(P, i + 2).sub(a); b.cross(c); if (b.lengthSq() > 1e-14) b.normalize(); else b.copy(n); const l = .94 + Math.random() * .1; for (let k = i; k < i + 3; k++) { N.setXYZ(k, b.x, b.y, b.z); C.setXYZ(k, cor.r * l, cor.g * l, cor.b * l); } } } }
    P.needsUpdate = N.needsUpdate = C.needsUpdate = true;
  };
  return m;
}

// textos: o bloco "lascas" de conteudo.js; onde: o centro da oficina. Devolve quantas batidas não serviram
export async function lascar(onde, textos) {
  const y = altura(onde.x, onde.z), centro = V(onde.x + .05, y + .47, onde.z - .28), G = new T.Group(), pedra = criarSeixo(), batedor = new T.Mesh(peca(pedraGeo(7, 2), ['#a9a39c', '#b8b1a9', '#99938c'], { tex: 'rocha', s: [.036, .044, .034], liso: true }), matPadrao); batedor.castShadow = true;
  // duas pedras chatas seguram o seixo em pé, na altura das mãos
  const base = new T.Mesh(juntar([peca(pedraGeo(21, 2), '#a5917f', { tex: 'rocha', liso: true, s: [.2, .11, .15], p: [0, -.225, .01] }), peca(pedraGeo(4, 1), '#8f7c6c', { tex: 'rocha', liso: true, s: [.07, .05, .06], p: [-.085, -.115, .04] }), peca(pedraGeo(9, 1), '#978473', { tex: 'rocha', liso: true, s: [.065, .045, .06], p: [.09, -.12, .035] })]), matPadrao); base.receiveShadow = true;
  G.position.copy(centro); G.add(pedra, base); cena.add(G, batedor); render.shadowMap.needsUpdate = true;
  // a câmera fica de costas para o sol: a luz bate na frente da pedra
  const pe = innerWidth < innerHeight, olho = centro.clone().add(V(-.07, .13, pe ? -.52 : -.4)); G.rotation.y = Math.PI; batedor.position.copy(centro).add(V(-.2, .2, -.05)); const mira = centro.clone().add(V(pe ? 0 : -.02, .03, 0)), giro = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(olho, mira, V(0, 1, 0))); await voar(olho, mira, 1.1); fixarCamera(olho, mira);
  document.body.classList.add('agindo');
  const cx = el('div'), NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), alvo = document.createElementNS(NS, 'path'), fio = document.createElementNS(NS, 'line'), topo = el('div', null, 'lascar-t'), dica = el('p', textos.comeco), pontos = el('div'), ajuda = el('button', textos.ajuda, 'ajuda'); cx.id = 'lascar'; cx.tabIndex = 0; cx.setAttribute('aria-label', 'Pedra para lascar. Use as setas para mudar o ângulo e a força, e a barra de espaço para bater.');
  alvo.setAttribute('class', 'alvo-l'); fio.setAttribute('class', 'fio-l'); dica.setAttribute('role', 'status'); svg.append(alvo, fio); BATIDAS.forEach(() => pontos.append(el('i'))); topo.append(dica, pontos); ajuda.hidden = true; cx.append(svg, topo, ajuda); document.body.append(cx); cx.focus({ preventScroll: true });
  const dir = V(1, 0, 0).applyQuaternion(giro), cima = V(0, 1, 0).applyQuaternion(giro), bate = centro.clone().addScaledVector(dir, .05).addScaledVector(cima, .072), v = V(0, 0, 0);
  let n = 0, a = 45, f = .3, solto = true, ini = null, seguidas = 0, erros = 0, golpe = 0, ocupado = false, vivo = true, alvoGiro = 0; const lascas = [], tela = { x: 0, y: 0, R: 160, px: .001 };
  const medir = () => { v.copy(bate).project(cam); const w = innerWidth, h = innerHeight; tela.x = (v.x * .5 + .5) * w; tela.y = (-v.y * .5 + .5) * h; tela.R = lim(Math.min(w, h) * .46, 130, 260); tela.px = 2 * bate.distanceTo(olho) * Math.tan(rad(cam.fov / 2)) / h; };
  const ponto = (g, r) => [tela.x + Math.cos(rad(g)) * r * tela.R, tela.y - Math.sin(rad(g)) * r * tela.R], serve = () => { const [A, dA, F, dF] = BATIDAS[n]; return Math.abs(a - A) <= dA && Math.abs(f - F) <= dF; };
  const desenhar = () => { const [A, dA, F, dF] = BATIDAS[n] || BATIDAS[0], r1 = (F - dF) * tela.R, r2 = (F + dF) * tela.R, p = [ponto(A - dA, F - dF), ponto(A - dA, F + dF), ponto(A + dA, F + dF), ponto(A + dA, F - dF)]; alvo.setAttribute('d', `M${p[0]}L${p[1]}A${r2} ${r2} 0 0 0 ${p[2]}L${p[3]}A${r1} ${r1} 0 0 1 ${p[0]}Z`); alvo.style.display = ocupado ? 'none' : ''; alvo.classList.toggle('boa', !ocupado && serve()); const b = ponto(a, f); fio.setAttribute('x1', tela.x); fio.setAttribute('y1', tela.y); fio.setAttribute('x2', b[0]); fio.setAttribute('y2', b[1]); fio.style.display = ocupado ? 'none' : ''; };
  const falar = (t, c = '') => { dica.textContent = t; dica.className = c; };
  // a lasca salta para fora, com farelo de pedra
  const saltar = () => { for (let i = 0; i < 9; i++) { const m = new T.Mesh(peca(new T.TetrahedronGeometry(1, 0), '#c9bcac', { tex: 'rocha', s: i ? [.006, .004, .009].map(x => x * (.6 + Math.random())) : [.036, .012, .05] }), matPadrao); m.position.copy(bate); cena.add(m); lascas.push({ m, t: 0, v: dir.clone().multiplyScalar(.5 + Math.random() * .9).addScaledVector(cima, .4 + Math.random() * .8).add(V(0, 0, -Math.random() * .5)), g: V(Math.random() * 14, Math.random() * 14, Math.random() * 9) }); } };
  return new Promise(fim => {
    const bater = () => {
      if (ocupado || golpe) return; ocupado = true; const ok = serve(), [, , F, dF] = BATIDAS[n], porque = f < F - dF ? textos.fraco : f > F + dF ? textos.forte : textos.torto; golpe = .0001; const f0 = f;
      setTimeout(() => {
        if (ok) { pedra.userData.cortar(CORTES[n]); som.lasca(); saltar(); pontos.children[n].classList.add('on'); n++; seguidas = 0; falar(textos.boas[(n - 1) % textos.boas.length], 'boa'); render.shadowMap.needsUpdate = true; if (n === 3) { setTimeout(() => falar(textos.virar), 700); alvoGiro = Math.PI; } } else { som.choque(); erros++; seguidas++; falar(porque, 'ma'); if (seguidas > 1) ajuda.hidden = false; }
        if (n >= BATIDAS.length) return acabar(); setTimeout(() => { golpe = 0; a = 45; f = .3; solto = true; ocupado = false; if (!ok) falar(porque, 'ma'); else ajuda.hidden = true; }, ok && n === 3 ? 1300 : 520);
      }, 90 + f0 * 30);
    };
    const mover = e => { if (!ini) return; const dx = e.clientX - ini.x, dy = ini.y - e.clientY, bx = Math.cos(rad(45)) * .3 * tela.R + dx, by = Math.sin(rad(45)) * .3 * tela.R + dy; a = lim(Math.atan2(by, bx) * 180 / Math.PI, -20, 115); f = lim(Math.hypot(bx, by) / tela.R, .08, 1.12); solto = Math.hypot(dx, dy) < 12; };
    cx.onpointerdown = e => { if (e.target === ajuda || ocupado) return; try { cx.setPointerCapture(e.pointerId); } catch {} ini = { x: e.clientX, y: e.clientY }; }; cx.onpointermove = mover; cx.onpointerup = () => { if (!ini) return; ini = null; if (!solto) bater(); }; cx.onpointercancel = () => { ini = null; a = 45; f = .3; };
    ajuda.onclick = () => { if (ocupado) return; const [A, , F] = BATIDAS[n]; a = A; f = F; setTimeout(bater, 260); };
    const tecla = e => { const d = { ArrowLeft: [4, 0], ArrowRight: [-4, 0], ArrowUp: [0, .04], ArrowDown: [0, -.04] }[e.code]; if (d && !ocupado) { a = lim(a + d[0], -20, 115); f = lim(f + d[1], .08, 1.12); e.preventDefault(); } else if (/^(Space|Enter|KeyE)$/.test(e.code) && !e.repeat && e.target !== ajuda) { e.preventDefault(); bater(); } }; addEventListener('keydown', tecla);
    let antes = performance.now();
    const quadro = t => {
      if (!vivo) return; requestAnimationFrame(quadro); const dt = Math.min(.05, (t - antes) / 1000); antes = t; medir(); desenhar(); pedra.rotation.y += (alvoGiro - pedra.rotation.y) * (1 - Math.exp(-dt * 6));
      if (golpe) golpe = Math.min(1, golpe + dt * 11); const r = golpe ? (golpe < 1 ? f * (1 - golpe) + .02 : .16) : f, q = r * tela.R * tela.px; batedor.position.copy(bate).addScaledVector(dir, Math.cos(rad(a)) * q + .025).addScaledVector(cima, Math.sin(rad(a)) * q + .035); batedor.rotation.z = rad(a) - .8;
      for (const l of lascas) if (l.t < 1.6) { l.t += dt; l.v.y -= 5.4 * dt; l.m.position.addScaledVector(l.v, dt); l.m.rotation.x += l.g.x * dt; l.m.rotation.y += l.g.y * dt; if (l.m.position.y < y + .05) { l.m.position.y = y + .05; l.v.set(0, 0, 0); l.g.set(0, 0, 0); } }
    }; requestAnimationFrame(quadro);
    // a ferramenta pronta gira diante da dupla e vai para a mão
    async function acabar() {
      cx.classList.add('fim'); ajuda.hidden = true; batedor.visible = false; await espera(650); falar(textos.fim, 'boa'); som.acerto(); alvoGiro = J.suave ? Math.PI * 2 : Math.PI * 4; const t0 = performance.now(), y0 = pedra.position.y, alto = centro.distanceTo(olho) * .2;
      await new Promise(ok => { const s = () => { const k = Math.min(1, (performance.now() - t0) / 1900), e = 1 - (1 - k) ** 3; pedra.position.y = y0 + e * .05; pedra.position.z = e * alto; k < 1 ? requestAnimationFrame(s) : ok(); }; s(); });
      vivo = false; removeEventListener('keydown', tecla); cx.remove(); document.body.classList.remove('agindo'); cena.remove(G, batedor); lascas.forEach((l, i) => { if (i % 9) cena.remove(l.m); }); render.shadowMap.needsUpdate = true; J.mao = true; fim(erros);
    }
  });
}
