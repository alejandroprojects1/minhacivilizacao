// Minijogo de História: limpar a terra com o dedo e revelar o achado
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

function achados(g) {
  terra(g, ['#6b4028', '#5a3320', '#7d4d31', '#4d2b1b', '#8b5a3b'], 420);
  // camadas do solo
  [[90, '#7f5033'], [520, '#4a2918']].forEach(([y, c]) => { g.globalAlpha = .5; g.fillStyle = c; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= L; x += 50) g.lineTo(x, y + Math.sin(x * .013) * 14 + rnd() * 8); g.lineTo(L, y < 300 ? 0 : A); g.lineTo(0, y < 300 ? 0 : A); g.fill(); }); g.globalAlpha = 1;
  const C = cranio(), B = biface();
  for (const p of [C, B]) { g.save(); g.shadowColor = 'rgba(25,8,4,.75)'; g.shadowBlur = 26; g.shadowOffsetY = 12; g.fillStyle = '#d9c199'; g.fill(p); g.restore(); }
  // crânio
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
  // pedra lascada nos dois lados
  g.save(); g.clip(B); const f = [[[812, 262], [776, 330], [806, 352]], [[812, 262], [806, 352], [846, 330]], [[776, 330], [738, 396], [782, 404]], [[776, 330], [806, 352], [782, 404]], [[806, 352], [846, 330], [834, 402]], [[806, 352], [834, 402], [782, 404]], [[846, 330], [874, 404], [834, 402]], [[738, 396], [742, 466], [782, 404]], [[742, 466], [796, 492], [782, 404]], [[782, 404], [834, 402], [796, 492]], [[834, 402], [874, 404], [858, 470]], [[834, 402], [858, 470], [796, 492]], [[700, 420], [742, 466], [738, 396]], [[846, 330], [890, 340], [874, 404]]], k = ['#8d8279', '#6d625b', '#a3978b', '#857a71', '#5f544e', '#b0a497', '#544a45', '#93877c', '#74695f', '#9c9084', '#4e4540', '#665b54', '#8d8279', '#5a504a'];
  g.fillStyle = '#7a6f66'; g.fillRect(700, 240, 200, 270); f.forEach((t, i) => { g.fillStyle = k[i]; g.beginPath(); t.forEach((q, j) => g[j ? 'lineTo' : 'moveTo'](...q)); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,240,215,.28)'; g.lineWidth = 1.6; g.stroke(); }); g.restore();
  g.strokeStyle = 'rgba(30,18,14,.6)'; g.lineWidth = 3; g.stroke(B);
  for (let i = 0; i < 12; i++) pedrinha(g, 40 + rnd() * 920, i % 2 ? 540 + rnd() * 80 : 30 + rnd() * 60, 6 + rnd() * 14, ['#8f6a4c', '#a5805c', '#715039'][i % 3]);
  return [C, B];
}

export function escavar(raiz) {
  return new Promise(fim => {
    const cv = raiz.querySelector('canvas'), barra = raiz.querySelector('.barra i'), dica = raiz.querySelector('.dica'), ajuda = raiz.querySelector('.ajuda');
    raiz.hidden = false; const k = 1.4, q = raiz.querySelector('.q').getBoundingClientRect();
    // em telas baixas, mostra só a faixa do achado, para ela ficar maior
    const largo = q.width / q.height > 1.9, y0 = largo ? 92 : 0, alt = largo ? 440 : A; cv.width = L * k; cv.height = alt * k; cv.style.aspectRatio = `${L}/${alt}`; cv.style.width = `min(100cqw,${L / alt * 100}cqh)`;
    const g = cv.getContext('2d'), novo = () => { const c = document.createElement('canvas'); c.width = L * k; c.height = A * k; const x = c.getContext('2d'); x.scale(k, k); return [c, x]; };
    const [fundo, gf] = novo(), [capa, gc] = novo(), formas = achados(gf);
    terra(gc, ['#a87245', '#96623a', '#b98352', '#8a5833', '#c39162'], 620); for (let i = 0; i < 46; i++) pedrinha(gc, rnd() * L, rnd() * A, 5 + rnd() * rnd() * 26, ['#8f6a4c', '#c7a27a', '#7c5a42', '#ab8560'][i % 4]);
    gc.strokeStyle = 'rgba(70,35,15,.4)'; gc.lineWidth = 2.5; for (let i = 0; i < 9; i++) { let x = rnd() * L, y = rnd() * A; gc.beginPath(); gc.moveTo(x, y); for (let j = 0; j < 6; j++) gc.lineTo(x += (rnd() - .5) * 90, y += rnd() * 34); gc.stroke(); }
    // pontos que precisam ficar limpos
    const pts = []; for (let y = 130; y < 500; y += 26) for (let x = 180; x < 890; x += 26) if (formas.some(p => gf.isPointInPath(p, x * k, y * k))) pts.push({ x, y, ok: false });
    let po = [], ult = null, feito = false, sumir = 0, tSom = 0, vivo = true, foco = null;
    const progresso = () => pts.filter(p => p.ok).length / pts.length;
    const limpar = (x, y) => {
      gc.globalCompositeOperation = 'destination-out'; const r = 44;
      for (let i = 0; i < 5; i++) { const a = Math.random() * 6.28, d = Math.random() * 17, q = r * (.55 + Math.random() * .45), gr = gc.createRadialGradient(x + Math.cos(a) * d, y + Math.sin(a) * d, q * .3, x + Math.cos(a) * d, y + Math.sin(a) * d, q); gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); gc.fillStyle = gr; gc.beginPath(); gc.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, q, 0, 7); gc.fill(); }
      gc.globalCompositeOperation = 'source-over'; pts.forEach(p => { if ((p.x - x) ** 2 + (p.y - y) ** 2 < 38 ** 2) p.ok = true; });
      for (let i = 0; i < 2 && po.length < 90; i++) po.push({ x: x + (Math.random() - .5) * 60, y: y + (Math.random() - .5) * 60, vx: (Math.random() - .5) * 190, vy: -60 - Math.random() * 130, r: 2 + Math.random() * 5, v: 1 });
      const p = progresso(); barra.style.width = Math.min(100, p / .86 * 100) + '%'; if (p > .3) dica.textContent = p > .62 ? 'Falta pouco. Limpe em volta com calma.' : 'Está aparecendo! Continue limpando.';
      if (performance.now() - tSom > 90) { som.escovar(); tSom = performance.now(); }
      if (p >= .86 && !feito) { feito = true; dica.textContent = 'Um crânio muito antigo e uma pedra lascada!'; ajuda.hidden = true; som.acerto(); setTimeout(terminar, 3000); }
    };
    const onde = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * L, (e.clientY - b.top) / b.height * alt + y0]; };
    const traco = (x, y) => { if (!ult) ult = [x, y]; const d = Math.hypot(x - ult[0], y - ult[1]), n = Math.min(24, Math.ceil(d / 20)) || 1; for (let i = 1; i <= n; i++) limpar(ult[0] + (x - ult[0]) * i / n, ult[1] + (y - ult[1]) * i / n); ult = [x, y]; foco = [x, y]; };
    cv.onpointerdown = e => { if (feito) return; try { cv.setPointerCapture(e.pointerId); } catch {} ult = null; traco(...onde(e)); };
    cv.onpointermove = e => { if (feito) return; if (ult && (e.buttons || e.pointerType === 'touch')) traco(...onde(e)); else foco = onde(e); };
    cv.onpointerup = cv.onpointercancel = () => ult = null;
    ajuda.hidden = false; ajuda.onclick = () => { const r = pts.filter(p => !p.ok); for (let i = 0; i < 5 && r.length; i++) { const p = r.splice(Math.floor(Math.random() * r.length), 1)[0]; if (!feito) limpar(p.x, p.y); } };
    barra.style.width = '0'; dica.textContent = 'Passe o dedo ou o mouse para tirar a terra.';
    let antes = performance.now();
    const quadro = t => {
      if (!vivo) return; const dt = Math.min(.05, (t - antes) / 1000); antes = t; if (feito) sumir = Math.min(1, sumir + dt * .9);
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(fundo, 0, -y0 * k); g.globalAlpha = 1 - sumir; g.drawImage(capa, 0, -y0 * k); g.globalAlpha = 1; g.setTransform(k, 0, 0, k, 0, -y0 * k);
      po = po.filter(p => (p.v -= dt * 1.7) > 0); g.fillStyle = '#c0895a'; for (const p of po) { p.vy += 460 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = p.v; g.fillRect(p.x, p.y, p.r, p.r); } g.globalAlpha = 1;
      if (foco && !feito) { g.strokeStyle = 'rgba(255,240,210,.75)'; g.lineWidth = 2.5; g.setLineDash([7, 7]); g.beginPath(); g.arc(...foco, 40, 0, 7); g.stroke(); g.setLineDash([]); }
      if (feito) { const s = Math.sin(sumir * 3.1); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(500, 300, 20, 500, 300, 480); gr.addColorStop(0, `rgba(255,200,110,${.32 * s})`); gr.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, L, A); g.globalCompositeOperation = 'source-over'; }
      requestAnimationFrame(quadro);
    }; requestAnimationFrame(quadro);
    const terminar = () => { vivo = false; raiz.hidden = true; fim(); };
  });
}
