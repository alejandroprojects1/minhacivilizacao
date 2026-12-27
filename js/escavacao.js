// Minijogo de História: cavar camada por camada, com o dedo, e depois pôr os achados na ordem do tempo
import { som } from './som.js';
const L = 1000, A = 640;
const rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(91);

function terra(g, cores, n) {
  g.fillStyle = cores[0]; g.fillRect(0, 0, L, A);
  for (let i = 0; i < n; i++) { g.globalAlpha = .12 + rnd() * .3; g.fillStyle = cores[1 + Math.floor(rnd() * (cores.length - 1))]; g.beginPath(); const r = 2 + rnd() * rnd() * 34; g.ellipse(rnd() * L, rnd() * A, r, r * (.4 + rnd() * .5), rnd() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
}
function pedrinha(g, x, y, r, c) { g.fillStyle = 'rgba(40,18,10,.35)'; g.beginPath(); g.ellipse(x + 3, y + 5, r, r * .7, 0, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, k = r * (.8 + rnd() * .35); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * k, y + Math.sin(a) * k * .8); } g.closePath(); g.fill(); g.fillStyle = 'rgba(255,235,200,.22)'; g.beginPath(); g.ellipse(x - r * .25, y - r * .3, r * .45, r * .25, -.4, 0, 7); g.fill(); }

const cranio = () => { const p = new Path2D(); p.moveTo(222, 352); p.bezierCurveTo(176, 300, 190, 214, 262, 172); p.bezierCurveTo(334, 132, 442, 132, 502, 172); p.bezierCurveTo(526, 188, 540, 204, 548, 222); p.bezierCurveTo(574, 224, 590, 240, 584, 262); p.bezierCurveTo(582, 272, 574, 278, 570, 288); p.lineTo(578, 316); p.bezierCurveTo(592, 332, 612, 352, 622, 376); p.lineTo(626, 408); p.bezierCurveTo(596, 420, 552, 420, 520, 412); p.bezierCurveTo(508, 392, 496, 380, 470, 380); p.bezierCurveTo(452, 392, 436, 398, 412, 394); p.lineTo(398, 418); p.lineTo(378, 392); p.bezierCurveTo(330, 398, 262, 392, 222, 352); p.closePath(); return p; };
const biface = () => { const p = new Path2D(); p.moveTo(812, 262); p.bezierCurveTo(846, 300, 880, 372, 872, 428); p.bezierCurveTo(866, 474, 826, 496, 790, 488); p.bezierCurveTo(746, 478, 726, 440, 736, 392); p.bezierCurveTo(744, 344, 780, 296, 812, 262); p.closePath(); return p; };

// o carvão fica no meio de pedras queimadas, com pedaços de casca de ovo de avestruz
const carvao = () => { const p = new Path2D(); p.ellipse(500, 316, 172, 112, 0, 0, 7); return p; };

const sombraDe = (g, p) => { g.save(); g.shadowColor = 'rgba(25,8,4,.75)'; g.shadowBlur = 26; g.shadowOffsetY = 12; g.fillStyle = '#d9c199'; g.fill(p); g.restore(); };
function pintarCranio(g) {
  const C = cranio(); sombraDe(g, C);
  g.save(); g.clip(C);
  let gr = g.createRadialGradient(350, 200, 30, 380, 300, 330); gr.addColorStop(0, '#f3e4c3'); gr.addColorStop(.55, '#d8bd8f'); gr.addColorStop(1, '#94693f'); g.fillStyle = gr; g.fillRect(150, 100, 520, 360);
  for (let i = 0; i < 90; i++) { g.globalAlpha = .1; g.fillStyle = rnd() < .5 ? '#7a4f2d' : '#fff3d6'; g.beginPath(); g.ellipse(190 + rnd() * 440, 140 + rnd() * 280, 4 + rnd() * 22, 3 + rnd() * 9, rnd() * 3, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = 'rgba(92,54,28,.42)'; g.beginPath(); g.moveTo(486, 214); g.bezierCurveTo(450, 236, 440, 300, 462, 332); g.bezierCurveTo(480, 326, 494, 300, 500, 262); g.closePath(); g.fill();
  // arcada acima dos olhos
  g.strokeStyle = 'rgba(255,240,208,.75)'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(506, 226); g.bezierCurveTo(530, 220, 556, 226, 574, 240); g.stroke();
  // arco do rosto
  g.strokeStyle = '#ead4a8'; g.lineWidth = 19; g.beginPath(); g.moveTo(542, 338); g.bezierCurveTo(500, 352, 452, 344, 404, 338); g.stroke(); g.strokeStyle = 'rgba(100,60,30,.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(540, 350); g.bezierCurveTo(500, 364, 452, 356, 404, 349); g.stroke();
  g.restore();
  gr = g.createRadialGradient(536, 282, 4, 530, 278, 40); gr.addColorStop(0, '#1c0b06'); gr.addColorStop(1, '#4d2b19'); g.fillStyle = gr; g.beginPath(); g.moveTo(502, 262); g.bezierCurveTo(516, 240, 558, 242, 566, 264); g.bezierCurveTo(564, 296, 548, 318, 526, 314); g.bezierCurveTo(504, 308, 496, 284, 502, 262); g.fill();
  g.fillStyle = '#2c140b'; g.beginPath(); g.moveTo(574, 314); g.bezierCurveTo(566, 332, 566, 352, 578, 362); g.bezierCurveTo(592, 362, 600, 354, 602, 346); g.closePath(); g.fill(); g.beginPath(); g.ellipse(386, 362, 9, 12, 0, 0, 7); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = ['#f4e6c6', '#e6d0a4'][i % 2]; g.strokeStyle = 'rgba(80,45,22,.65)'; g.lineWidth = 2; g.beginPath(); g.roundRect(522 + i * 17, 408 + Math.sin(i / 5 * 3.1) * 4, 16, i > 3 ? 27 : 22, 5); g.fill(); g.stroke(); }
  g.strokeStyle = 'rgba(70,38,18,.7)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(330, 146); g.lineTo(342, 184); g.lineTo(328, 212); g.lineTo(350, 248); g.lineTo(344, 276); g.moveTo(342, 184); g.lineTo(374, 200); g.moveTo(232, 236); g.lineTo(262, 250); g.lineTo(270, 282); g.stroke();
  g.strokeStyle = 'rgba(60,30,14,.55)'; g.lineWidth = 3; g.stroke(C);
}
function pintarBiface(g) {
  const B = biface(); sombraDe(g, B);
  g.save(); g.clip(B); const f = [[[812, 262], [776, 330], [806, 352]], [[812, 262], [806, 352], [846, 330]], [[776, 330], [738, 396], [782, 404]], [[776, 330], [806, 352], [782, 404]], [[806, 352], [846, 330], [834, 402]], [[806, 352], [834, 402], [782, 404]], [[846, 330], [874, 404], [834, 402]], [[738, 396], [742, 466], [782, 404]], [[742, 466], [796, 492], [782, 404]], [[782, 404], [834, 402], [796, 492]], [[834, 402], [874, 404], [858, 470]], [[834, 402], [858, 470], [796, 492]], [[700, 420], [742, 466], [738, 396]], [[846, 330], [890, 340], [874, 404]]], k = ['#8d8279', '#6d625b', '#a3978b', '#857a71', '#5f544e', '#b0a497', '#544a45', '#93877c', '#74695f', '#9c9084', '#4e4540', '#665b54', '#8d8279', '#5a504a'];
  g.fillStyle = '#7a6f66'; g.fillRect(700, 240, 200, 270); f.forEach((t, i) => { g.fillStyle = k[i]; g.beginPath(); t.forEach((q, j) => g[j ? 'lineTo' : 'moveTo'](...q)); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,240,215,.28)'; g.lineWidth = 1.6; g.stroke(); }); g.restore();
  g.strokeStyle = 'rgba(30,18,14,.6)'; g.lineWidth = 3; g.stroke(B);
}
function pintarCarvao(g) {
  const r = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(37), gr = g.createRadialGradient(500, 316, 20, 500, 316, 178); gr.addColorStop(0, '#1b1210'); gr.addColorStop(.62, '#33211a'); gr.addColorStop(1, 'rgba(70,40,26,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(500, 316, 182, 122, 0, 0, 7); g.fill();
  for (let i = 0; i < 60; i++) { const a = r() * 6.28, d = Math.sqrt(r()); g.globalAlpha = .4; g.fillStyle = ['#8d8278', '#6d625a', '#b4a89a'][i % 3]; g.beginPath(); g.ellipse(500 + Math.cos(a) * d * 150, 316 + Math.sin(a) * d * 96, 3 + r() * 12, 2 + r() * 5, r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1;
  for (let i = 0; i < 13; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * .82, x = 500 + Math.cos(a) * d * 140, y = 316 + Math.sin(a) * d * 88, w = 20 + r() * 34, h = 10 + r() * 9; g.save(); g.translate(x, y); g.rotate(r() * 3); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(-w / 2 + 3, -h / 2 + 6, w, h); g.fillStyle = '#120c0b'; g.beginPath(); g.moveTo(-w / 2, -h * .4); g.lineTo(w * .3, -h / 2); g.lineTo(w / 2, h * .2); g.lineTo(-w * .2, h / 2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(190,190,205,.5)'; g.lineWidth = 1.6; for (let q = -1; q < 2; q++) { g.beginPath(); g.moveTo(-w * .35, q * h * .26); g.lineTo(w * .3, q * h * .22 - 1); g.stroke(); } g.restore(); }
  for (let i = 0; i < 4; i++) { const x = [430, 560, 512, 590][i], y = [286, 274, 372, 346][i]; g.save(); g.translate(x, y); g.rotate(i * 1.3); g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(2, 6, 25, 16, 0, 0, 7); g.fill(); g.fillStyle = ['#efe2c4', '#dcc79d', '#e8d8b4', '#c9ad82'][i]; g.beginPath(); g.moveTo(-26, 4); g.quadraticCurveTo(-8, -24, 24, -12); g.lineTo(14, 6); g.lineTo(20, 14); g.quadraticCurveTo(-4, 6, -20, 14); g.closePath(); g.fill(); g.restore(); }
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.28 + .2, q = 25 + r() * 11; pedrinha(g, 500 + Math.cos(a) * 170, 316 + Math.sin(a) * 110, q, ['#7d6a5c', '#97806c', '#675549'][i % 3]); }
}
// cada achado: a forma, o desenho e como ele fica no meio do quadro
const ACHADOS = {
  cinzas: { forma: carvao, pintar: pintarCarvao, x: 500, y: 316, k: 1.12, larg: 440 },
  biface: { forma: biface, pintar: pintarBiface, x: 805, y: 376, k: 1.42, larg: 340 },
  cranio: { forma: cranio, pintar: pintarCranio, x: 402, y: 276, k: .98, larg: 500 }
};
const MEIO = [500, 312], centrar = (g, A) => { g.translate(...MEIO); g.scale(A.k, A.k); g.translate(-A.x, -A.y); };
// o mesmo desenho, solto, para a coluna do solo e para as cartas da ordem
export function miniatura(id, lado = 200) { const c = document.createElement('canvas'), g = c.getContext('2d'), A = ACHADOS[id], k = lado / A.larg; c.width = lado; c.height = Math.round(lado * .78); g.translate(lado / 2, c.height / 2); g.scale(k, k); g.translate(-A.x, -A.y); A.pintar(g); return c; }

// as três camadas, de cima para baixo: a terra que cobre e a terra em volta do achado
const TERRA = [
  { capa: ['#b98352', '#a4703f', '#cb9866', '#95643a', '#d6a878'], fundo: ['#9a6a42', '#85582f', '#ad7a4e', '#744b29', '#b98a5e'], pedra: ['#8f6a4c', '#c7a27a', '#7c5a42', '#ab8560'] },
  { capa: ['#94603a', '#7f4e2c', '#a87046', '#6f4326', '#b37e52'], fundo: ['#754a2e', '#623b23', '#865739', '#52301c', '#94643f'], pedra: ['#7a5a45', '#a07a5c', '#694937', '#8f6c52'] },
  { capa: ['#6b4530', '#593626', '#7c5339', '#4a2b1d', '#8a6044'], fundo: ['#533322', '#43271a', '#644029', '#371e14', '#744b31'], pedra: ['#5f4838', '#80634e', '#4f3a2d', '#71543f'] }
];

// textos: o bloco "escavacao" de conteudo.js. Devolve quantas vezes a dupla errou a ordem.
export function escavar(raiz, textos) {
  return new Promise(fim => {
    const cv = raiz.querySelector('canvas'), q0 = raiz.querySelector('.q'), barra = raiz.querySelector('.barra i'), dica = raiz.querySelector('.dica'), ajuda = raiz.querySelector('.ajuda'), N = textos.camadas.length;
    raiz.hidden = false; const k = 1.3, q = q0.getBoundingClientRect(), largo = q.width / q.height > 1.9, y0 = largo ? 92 : 0, alt = largo ? 440 : A; cv.width = L * k; cv.height = alt * k; cv.style.aspectRatio = `${L}/${alt}`; cv.style.width = `min(100cqw,${L / alt * 100}cqh)`;
    const g = cv.getContext('2d'), novo = () => { const c = document.createElement('canvas'); c.width = L * k; c.height = A * k; const x = c.getContext('2d'); x.scale(k, k); return [c, x]; };
    // a camada n: a terra de cima, que sai com o dedo, e o que ela esconde
    const criar = n => {
      const T = TERRA[n], O = ACHADOS[textos.camadas[n].id], [fundo, gf] = novo(), [capa, gc] = novo(); terra(gf, T.fundo, 320); for (let i = 0; i < 12; i++) pedrinha(gf, 160 + rnd() * 800, i % 2 ? 540 + rnd() * 80 : 24 + rnd() * 60, 6 + rnd() * 14, T.pedra[i % 4]);
      const [obj, go] = novo(); go.save(); centrar(go, O); O.pintar(go); go.restore(); { const gr = gf.createRadialGradient(...MEIO, 30, ...MEIO, O.larg * O.k * .42); gr.addColorStop(0, 'rgba(24,10,5,.55)'); gr.addColorStop(1, 'rgba(24,10,5,0)'); gf.fillStyle = gr; gf.fillRect(0, 0, L, A); }
      gf.save(); centrar(gf, O); const f = O.forma(), pts = []; for (let y = 100; y < 530; y += 26) for (let x = 190; x < 900; x += 26) if (gf.isPointInPath(f, x * k, y * k)) pts.push({ x, y, ok: false }); gf.restore();
      terra(gc, T.capa, 460); for (let i = 0; i < 40; i++) pedrinha(gc, rnd() * L, rnd() * A, 5 + rnd() * rnd() * 26, T.pedra[i % 4]); gc.strokeStyle = 'rgba(50,25,12,.4)'; gc.lineWidth = 2.5; for (let i = 0; i < 8; i++) { let x = rnd() * L, y = rnd() * A; gc.beginPath(); gc.moveTo(x, y); for (let j = 0; j < 6; j++) gc.lineTo(x += (rnd() - .5) * 90, y += rnd() * 34); gc.stroke(); }
      return { fundo, obj, capa, gc, pts };
    };
    let n = 0, C = criar(0), prox = null, po = [], ult = null, foco = null, achou = 0, desce = 0, tSom = 0, vivo = true; const mini = textos.camadas.map(c => miniatura(c.id, 420));
    setTimeout(() => { prox = N > 1 ? criar(1) : null; }, 400);
    const progresso = () => C.pts.filter(p => p.ok).length / C.pts.length, total = () => (n + Math.min(1, progresso() / .74)) / N;
    const limpar = (x, y) => {
      const c = C.gc; c.globalCompositeOperation = 'destination-out'; const r = 66;
      for (let i = 0; i < 5; i++) { const a = Math.random() * 6.28, d = Math.random() * 22, q = r * (.55 + Math.random() * .45), X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d, gr = c.createRadialGradient(X, Y, q * .3, X, Y, q); gr.addColorStop(0, 'rgba(0,0,0,.72)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.beginPath(); c.arc(X, Y, q, 0, 7); c.fill(); }
      c.globalCompositeOperation = 'source-over'; C.pts.forEach(p => { if ((p.x - x) ** 2 + (p.y - y) ** 2 < 58 ** 2) p.ok = true; });
      for (let i = 0; i < 3 && po.length < 110; i++) po.push({ x: x + (Math.random() - .5) * 90, y: y + (Math.random() - .5) * 90, vx: (Math.random() - .5) * 240, vy: -80 - Math.random() * 170, r: 2 + Math.random() * 6, v: 1, c: TERRA[n].capa[2] });
      const p = progresso(); barra.style.width = total() * 100 + '%'; if (p > .25) dica.textContent = p > .55 ? textos.perto : textos.meio; if (performance.now() - tSom > 90) { som.escovar(); tSom = performance.now(); }
      if (p >= .74 && !achou) { achou = performance.now(); ult = null; dica.textContent = textos.camadas[n].achou; ajuda.hidden = true; som.colher(); }
    };
    const onde = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * L, (e.clientY - b.top) / b.height * alt + y0]; };
    const traco = (x, y) => { if (!ult) ult = [x, y]; const d = Math.hypot(x - ult[0], y - ult[1]), m = Math.min(24, Math.ceil(d / 30)) || 1; for (let i = 1; i <= m && !achou; i++) limpar(ult[0] + (x - ult[0]) * i / m, ult[1] + (y - ult[1]) * i / m); if (!achou) ult = [x, y]; foco = [x, y]; };
    cv.onpointerdown = e => { if (achou) return; try { cv.setPointerCapture(e.pointerId); } catch {} ult = null; traco(...onde(e)); };
    cv.onpointermove = e => { if (achou) return; if (ult && (e.buttons || e.pointerType === 'touch')) traco(...onde(e)); else foco = onde(e); };
    cv.onpointerup = cv.onpointercancel = () => ult = null;
    ajuda.hidden = false; ajuda.onclick = () => { const r = C.pts.filter(p => !p.ok); for (let i = 0; i < 5 && r.length; i++) { const p = r.splice(Math.floor(Math.random() * r.length), 1)[0]; if (!achou) limpar(p.x, p.y); } };
    barra.style.width = '0'; dica.textContent = textos.comeco;
    // o corte do solo, à esquerda: mostra em que camada a dupla está e guarda o lugar de cada achado
    const X0 = 14, LC = 112, corte = (x, ate, com) => {
      const topo = y0 + 14, H = (alt - 28) / N; g.save(); g.beginPath(); g.roundRect(X0, topo, LC, H * N, 14); g.clip(); for (let i = 0; i < N; i++) { g.fillStyle = TERRA[i].capa[0]; g.fillRect(X0, topo + H * i, LC, H + 1); g.fillStyle = TERRA[i].capa[3]; for (let j = 0; j < 7; j++) g.fillRect(X0 + (j * 37 + i * 21) % LC, topo + H * i + (j * 29 + 11) % H, 9, 5); if (i > ate) { g.fillStyle = 'rgba(20,8,6,.45)'; g.fillRect(X0, topo + H * i, LC, H + 1); } } g.restore();
      for (let i = 0; i < N; i++) if (com(i)) { const m = mini[i], w = Math.min(96, H * 1.05); g.drawImage(m, X0 + LC / 2 - w / 2, topo + H * (i + .5) - w * .39, w, w * .78); }
      g.strokeStyle = '#ffd98a'; g.lineWidth = 5; g.beginPath(); g.roundRect(X0, topo + H * x, LC, H, 14); g.stroke();
    };
    let antes = performance.now();
    const quadro = t => {
      if (!vivo) return; requestAnimationFrame(quadro); const dt = Math.min(.05, (t - antes) / 1000); antes = t; const ha = achou ? (t - achou) / 1000 : 0, some = Math.min(1, ha * 2.2);
      // achou: o objeto brilha, voa para o corte do solo e a terra desce uma camada
      if (achou && !desce && ha > 1.5) { desce = .0001; if (n + 1 < N) { dica.textContent = textos.descer; som.bater(); } }
      if (desce) desce = Math.min(1, desce + dt * 1.5); const e = desce * desce * (3 - 2 * desce), sobe = n + 1 < N ? e * A : 0;
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(C.fundo, 0, (-y0 - sobe) * k); if (!desce) g.drawImage(C.obj, 0, -y0 * k); g.globalAlpha = 1 - some; if (some < 1) g.drawImage(C.capa, 0, (-y0 - sobe) * k); g.globalAlpha = 1; if (sobe && prox) { g.drawImage(prox.capa, 0, (A - y0 - sobe) * k); } g.setTransform(k, 0, 0, k, 0, -y0 * k);
      if (achou && !desce) { const s = Math.sin(Math.min(1, ha / 1.5) * 3.14); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(...MEIO, 20, ...MEIO, 420); gr.addColorStop(0, `rgba(255,200,110,${.4 * s})`); gr.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, L, A); g.globalCompositeOperation = 'source-over'; }
      po = po.filter(p => (p.v -= dt * 1.7) > 0); for (const p of po) { p.vy += 460 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = p.v; g.fillStyle = p.c; g.fillRect(p.x, p.y, p.r, p.r); } g.globalAlpha = 1;
      if (foco && !achou) { g.strokeStyle = 'rgba(255,240,210,.75)'; g.lineWidth = 2.5; g.setLineDash([7, 7]); g.beginPath(); g.arc(...foco, 58, 0, 7); g.stroke(); g.setLineDash([]); }
      corte(n + (n + 1 < N ? e : 0), n, i => i < n || i === n && desce > .55);
      if (desce && desce < .62) { const f = desce / .62, m = mini[n], H = (alt - 28) / N, w0 = ACHADOS[textos.camadas[n].id].larg * ACHADOS[textos.camadas[n].id].k, u = f * f * (3 - 2 * f), w = w0 + (Math.min(96, H * 1.05) - w0) * u, x = MEIO[0] + (X0 + LC / 2 - MEIO[0]) * u, y = MEIO[1] + (y0 + 14 + H * (n + .5) - MEIO[1]) * u; g.drawImage(m, x - w / 2, y - w * .39, w, w * .78); }
      if (desce >= 1) { if (n + 1 < N) { n++; C = prox || criar(n); prox = null; achou = desce = 0; po = []; dica.textContent = textos.comeco; ajuda.hidden = false; if (n + 1 < N) setTimeout(() => { prox = criar(n + 1); }, 250); } else { vivo = false; ordenar(); } }
    }; requestAnimationFrame(quadro);

    // ---------- do mais antigo ao mais novo: quem estava mais fundo vem primeiro
    function ordenar() {
      const el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; }, cx = el('div', null, 'ordem'), solo = el('div', null, 'solo'), linha = el('div', null, 'linha'), cartas = el('div', null, 'soltos'), vagas = [], certa = [...Array(N).keys()].reverse(); let feitos = 0, erros = 0;
      raiz.classList.add('ordenando'); dica.textContent = textos.ordem; for (let i = 0; i < N; i++) { const c = el('div'); c.style.background = TERRA[i].capa[0]; c.append(miniatura(textos.camadas[i].id, 120)); solo.append(c); const v = el('div', null, 'vaga'); vagas.push(v); }
      linha.append(el('b', textos.antigo), ...vagas, el('b', textos.novo)); const ordem = [0, 2, 1].filter(i => i < N);
      ordem.forEach(i => { const b = el('button'), c = textos.camadas[i]; b.append(miniatura(c.id, 200), el('b', c.nome)); cartas.append(b); b.onclick = () => {
        if (certa[feitos] === i) { vagas[feitos].append(b.firstChild); vagas[feitos].classList.add('cheia'); b.classList.add('foi'); b.disabled = true; feitos++; som.junta(feitos * 2); dica.textContent = feitos === N ? textos.certo : textos.ordem; if (feitos === N) { solo.classList.add('ver'); som.acerto(); setTimeout(sair, 2600); } }
        else { erros++; som.erro(); dica.textContent = textos.raso; solo.classList.add('ver'); b.classList.remove('errou'); void b.offsetWidth; b.classList.add('errou'); }
      }; });
      const dir = el('div', null, 'mesa'); dir.append(linha, cartas); cx.append(solo, dir); q0.hidden = true; raiz.append(cx);
      const sair = () => { cx.remove(); q0.hidden = false; raiz.hidden = true; raiz.classList.remove('ordenando'); fim(erros); };
    }
  });
}
