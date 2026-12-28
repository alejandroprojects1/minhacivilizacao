// Ofícios da Jornada 2: pescar, acender o fogo e deixar a mão na pedra
import { som } from './som.js';
const L = 1000, A = 640, TAU = Math.PI * 2, sorteio = (a, b) => a + Math.random() * (b - a);
const semente = s => () => (s = s * 16807 % 2147483647) / 2147483647;

// prepara a tela comum: desenho de 1000 por 640, que perde altura em telas baixas e largas
function palco(raiz, dica, ajuda, quadro) {
  const cv = raiz.querySelector('canvas'), d = raiz.querySelector('.dica'), barra = raiz.querySelector('.barra i'), bt = raiz.querySelector('.ajuda'), k = 1.4; raiz.hidden = false; raiz.classList.add('oficio');
  const q = raiz.querySelector('.q').getBoundingClientRect(), largo = q.width / q.height > 1.9, y0 = largo ? 100 : 0, alt = largo ? 460 : A; cv.width = L * k; cv.height = alt * k; cv.style.aspectRatio = `${L}/${alt}`; cv.style.width = `min(100cqw,${L / alt * 100}cqh)`; cv.tabIndex = 0;
  const g = cv.getContext('2d'), P = { cv, g, d, barra, bt, y0, y1: y0 + alt, vivo: true, onde: e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * L, (e.clientY - b.top) / b.height * alt + y0]; }, medir: v => { barra.style.width = Math.min(100, v * 100) + '%'; } };
  d.textContent = dica; bt.textContent = ajuda; bt.hidden = false; P.medir(0); let antes = performance.now();
  const f = t => { if (!P.vivo) return; const dt = Math.min(.05, (t - antes) / 1000); antes = t; g.setTransform(k, 0, 0, k, 0, -y0 * k); quadro(dt, t / 1000); requestAnimationFrame(f); }; requestAnimationFrame(f);
  P.sair = () => { P.vivo = false; raiz.hidden = true; raiz.classList.remove('oficio'); cv.onpointerdown = cv.onpointermove = cv.onpointerup = cv.onpointercancel = cv.onkeydown = null; cv.removeAttribute('tabindex'); bt.textContent = 'Limpar um pouco'; };
  setTimeout(() => cv.focus({ preventScroll: true }), 50); return P;
}
const camadaNova = () => { const c = document.createElement('canvas'); c.width = L; c.height = A; return [c, c.getContext('2d')]; };

// ---------- pesca com arpão. A água desvia a luz: quem está na margem vê o peixe mais acima do que ele está
// Por isso, o arpão acerta um pouco abaixo da imagem. O primeiro erro mostra, tracejado, onde o peixe está de verdade
const DESVIO = 62;
export function pescar(raiz, t2, dizer = () => {}, meta = 3) {
  return new Promise(fim => {
    const [fundo, f] = camadaNova(), r = semente(37); let gr = f.createLinearGradient(0, 0, 0, A); gr.addColorStop(0, '#3f7f86'); gr.addColorStop(.55, '#6f9c8a'); gr.addColorStop(1, '#b99c6b'); f.fillStyle = gr; f.fillRect(0, 0, L, A);
    for (let i = 0; i < 230; i++) { const y = r() * A, s = 6 + r() * r() * 46; f.globalAlpha = .16 + r() * .3; f.fillStyle = ['#8a7a5c', '#5f6f62', '#a38d66', '#4c6460'][i % 4]; f.beginPath(); f.ellipse(r() * L, y, s, s * .6, r() * 3, 0, TAU); f.fill(); f.globalAlpha *= .7; f.fillStyle = '#e8dcb4'; f.beginPath(); f.ellipse(r() * L, y, s * .3, s * .12, 0, 0, TAU); f.fill(); } f.globalAlpha = 1;
    let n = 0, erros = 0, lance = null, feito = false, mostra = 0; const ondas = [], novo = (x = null) => { const e = Math.random() < .5 ? 1 : -1; return { x: x ?? (e > 0 ? -90 : L + 90), y: sorteio(150, 430), e, v: sorteio(75, 135), f: sorteio(0, 6), t: sorteio(.85, 1.2), vivo: true }; }, peixes = [novo(260), novo(560), novo(790), novo()];
    const pegou = p => { p.vivo = false; p.preso = 1; n++; som.colher(); P.medir(n / meta); P.d.textContent = n >= meta ? t2.fim : `${t2.pegou} ${n} de ${meta}`; mostra = 0; if (n >= meta) { feito = true; P.bt.hidden = true; som.acerto(); setTimeout(() => { P.sair(); fim(); }, 1900); } };
    const lancar = (x, y) => { if (lance || feito) return; lance = { x, y, t: 0, ok: false }; som.pincel(); };
    const P = palco(raiz, t2.dica, t2.ajuda, (dt, t) => {
      const g = P.g; g.drawImage(fundo, 0, 0);
      peixes.forEach((p, i) => {
        if (p.preso) { p.preso -= dt * .9; p.y -= dt * 190; if (p.preso <= 0) { peixes[i] = novo(); return; } } else { p.x += p.e * p.v * dt; p.y += Math.sin(t * 1.2 + p.f) * 14 * dt; if (p.x < -130 || p.x > L + 130) { peixes[i] = novo(); return; } }
        if (mostra > 0 && !p.preso) { g.save(); g.translate(p.x, p.y + DESVIO); g.scale(p.e * p.t, p.t); g.setLineDash([9, 8]); g.lineWidth = 4; g.strokeStyle = `rgba(255,217,138,${Math.min(1, mostra)})`; g.beginPath(); g.ellipse(-6, 0, 74, 25, 0, 0, TAU); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(0, -DESVIO + 26); g.lineTo(0, -30); g.moveTo(-9, -42); g.lineTo(0, -30); g.lineTo(9, -42); g.stroke(); g.restore(); }
        const c = Math.sin(t * 8 + p.f) * .22; g.save(); g.translate(p.x, p.y); g.scale(p.e * p.t, p.t);
        g.fillStyle = 'rgba(15,35,40,.28)'; g.beginPath(); g.ellipse(6, 26, 56, 13, 0, 0, TAU); g.fill(); g.globalAlpha = p.preso ? Math.max(0, p.preso) : .93; g.fillStyle = '#314d57';
        g.beginPath(); g.moveTo(62, 0); g.bezierCurveTo(40, -26, -12, -26, -46, -4); g.lineTo(-82, -24 + c * 60); g.lineTo(-70, c * 40); g.lineTo(-82, 24 + c * 60); g.lineTo(-46, 4); g.bezierCurveTo(-12, 26, 40, 26, 62, 0); g.fill();
        g.fillStyle = '#7fa0a2'; g.beginPath(); g.moveTo(56, 3); g.bezierCurveTo(36, 20, -8, 20, -40, 4); g.bezierCurveTo(-8, 8, 30, 8, 56, 3); g.fill(); g.fillStyle = '#263d46'; g.beginPath(); g.moveTo(10, -18); g.lineTo(-14, -34); g.lineTo(-20, -15); g.fill(); g.fillStyle = '#fdf1da'; g.beginPath(); g.arc(43, -5, 4.5, 0, TAU); g.fill(); g.fillStyle = '#101c20'; g.beginPath(); g.arc(44, -5, 2.3, 0, TAU); g.fill(); g.restore();
      });
      if (mostra > 0) mostra -= dt * .16;
      g.lineWidth = 2.5; for (let i = 0; i < 15; i++) { const y = 60 + i * 38 + Math.sin(t + i) * 8, x = (i * 173 + t * 26) % (L + 260) - 130; g.strokeStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(x - 70, y); g.quadraticCurveTo(x, y - 12, x + 70, y); g.stroke(); }
      for (let i = ondas.length - 1; i >= 0; i--) { const o = ondas[i]; o.v -= dt * 1.3; if (o.v <= 0) { ondas.splice(i, 1); continue; } g.strokeStyle = `rgba(255,255,255,${o.v * .7})`; g.beginPath(); g.ellipse(o.x, o.y, (1 - o.v) * 95 + 10, (1 - o.v) * 52 + 6, 0, 0, TAU); g.stroke(); }
      if (lance) {
        lance.t += dt; const q = Math.min(1, lance.t / .14), v = lance.t > .4 ? Math.max(0, 1 - (lance.t - .4) / .22) : 1, px = lance.x + (1 - q) * 210, py = lance.y + (1 - q) * 330;
        g.save(); g.globalAlpha = v; g.translate(px, py); g.rotate(-.57); g.strokeStyle = '#7a5638'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 34); g.lineTo(0, 700); g.stroke(); g.strokeStyle = '#a57c55'; g.lineWidth = 3; g.beginPath(); g.moveTo(-2, 40); g.lineTo(-2, 700); g.stroke();
        g.fillStyle = '#f0e2c2'; g.strokeStyle = '#8a6a4e'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -12); g.lineTo(8, 14); g.lineTo(16, 20); g.lineTo(8, 24); g.lineTo(15, 34); g.lineTo(6, 36); g.lineTo(5, 52); g.lineTo(-5, 52); g.lineTo(-7, 14); g.closePath(); g.fill(); g.stroke(); g.restore();
        if (q === 1 && !lance.ok) { lance.ok = true; ondas.push({ x: lance.x, y: lance.y, v: 1 }); som.escovar(); const p = peixes.filter(p => p.vivo).sort((a, b) => Math.hypot(a.x - lance.x, a.y + DESVIO - lance.y) - Math.hypot(b.x - lance.x, b.y + DESVIO - lance.y))[0]; if (p && Math.abs(p.x - lance.x) < 96 && lance.y - p.y > 24 && lance.y - p.y < 118) pegou(p); else { erros++; mostra = 1.6; P.d.textContent = erros > 1 ? t2.mire : t2.engano; if (erros < 3) dizer(erros > 1 ? t2.mire : t2.engano); } }
        if (lance.t > .62) lance = null;
      }
    });
    P.cv.onpointerdown = e => lancar(...P.onde(e)); P.cv.onkeydown = e => { if (/Space|Enter/.test(e.code) && !e.repeat) { e.preventDefault(); const p = peixes.filter(p => p.vivo && p.x > 120 && p.x < 880).sort((a, b) => Math.abs(a.x - 500) - Math.abs(b.x - 500))[0]; lancar(500, p ? p.y + DESVIO : 320); } };
    P.bt.onclick = () => { if (feito) return; const p = peixes.find(p => p.vivo && p.x > 40 && p.x < 960) || peixes.find(p => p.vivo); if (p) { p.x = Math.max(80, Math.min(920, p.x)); ondas.push({ x: p.x, y: p.y, v: 1 }); pegou(p); } };
  });
}

// ---------- fogo por atrito: esfregar de um lado para o outro
export function acenderFogo(raiz) {
  return new Promise(fim => {
    const [fundo, f] = camadaNova(), r = semente(11); let gr = f.createRadialGradient(500, 430, 60, 500, 380, 680); gr.addColorStop(0, '#7a4a30'); gr.addColorStop(1, '#24100f'); f.fillStyle = gr; f.fillRect(0, 0, L, A); for (let i = 0; i < 260; i++) { f.globalAlpha = .2; f.fillStyle = ['#a0673f', '#3b1d14', '#c08a57'][i % 3]; f.beginPath(); f.ellipse(r() * L, 420 + r() * 220, 3 + r() * 16, 2 + r() * 5, 0, 0, TAU); f.fill(); } f.globalAlpha = 1;
    f.strokeStyle = '#d3ad62'; for (let i = 0; i < 240; i++) { const a = r() * TAU, d = r() * 130; f.globalAlpha = .75; f.lineWidth = 2 + r() * 2.5; f.strokeStyle = ['#d3ad62', '#b58d45', '#ecd08a'][i % 3]; f.beginPath(); f.moveTo(620 + Math.cos(a) * d, 500 + Math.sin(a) * d * .3); f.lineTo(620 + Math.cos(a) * d + (r() - .5) * 90, 500 + Math.sin(a) * d * .3 - r() * 34); f.stroke(); } f.globalAlpha = 1;
    let calor = 0, giro = 0, ult = null, desce = 0, feito = false, chama = 0, tSom = 0, passo = 0; const fumo = [];
    const esfregar = dx => { if (feito) return; const m = Math.min(150, Math.abs(dx)); giro += dx * .035; desce = (desce + m * .0016) % 1; calor = Math.min(1, calor + m * .000155); const t = performance.now(); if (t - tSom > 110 && m > 3) { som.escovar(); tSom = t; }
      const e = calor > .72 ? 3 : calor > .38 ? 2 : calor > .1 ? 1 : 0; if (e > passo) { passo = e; P.d.textContent = ['', 'A madeira está esquentando. Continuem!', 'Já sai fumaça! Não parem agora.', 'A brasa está quase pronta!'][e]; }
      if (calor >= 1) { feito = true; P.bt.hidden = true; P.d.textContent = 'A brasa pegou na palha. Temos fogo!'; som.acerto(); setTimeout(() => { P.sair(); fim(); }, 2600); } };
    const P = palco(raiz, 'Deslizem o dedo de um lado para o outro, bem rápido.', 'Pedir ajuda', (dt, t) => {
      const g = P.g; if (!feito) calor = Math.max(0, calor - dt * .012); P.medir(calor); if (feito) chama = Math.min(1, chama + dt * .75); g.drawImage(fundo, 0, 0); const bx = 480, by = 486, yy = 250 + Math.sin(desce * Math.PI) * 90;
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(490, 520, 260, 26, 0, 0, TAU); g.fill(); g.fillStyle = '#8f6a48'; g.beginPath(); g.roundRect(270, 474, 420, 40, 12); g.fill(); g.fillStyle = '#a98058'; g.beginPath(); g.roundRect(270, 470, 420, 18, 9); g.fill(); g.strokeStyle = 'rgba(70,40,20,.5)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(286, 476 + i * 9); g.quadraticCurveTo(480, 470 + i * 11, 676, 478 + i * 9); g.stroke(); }
      g.fillStyle = '#1c0b08'; g.beginPath(); g.ellipse(bx, by - 9, 30, 9, 0, 0, TAU); g.fill(); if (calor > .1) { g.globalCompositeOperation = 'lighter'; const b = g.createRadialGradient(bx, by - 8, 2, bx, by - 8, 40 + calor * 70); b.addColorStop(0, `rgba(255,${110 + calor * 100},40,${calor * .95})`); b.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = b; g.fillRect(bx - 140, by - 140, 280, 280); g.globalCompositeOperation = 'source-over'; }
      if (Math.random() < dt * (4 + calor * 34) && calor > .15) fumo.push({ x: bx + sorteio(-12, 12), y: by - 14, r: sorteio(8, 16), v: 1, k: sorteio(-14, 26) }); for (let i = fumo.length - 1; i >= 0; i--) { const s = fumo[i]; s.v -= dt * .45; if (s.v <= 0) { fumo.splice(i, 1); continue; } s.y -= dt * 95; s.x += s.k * dt; s.r += dt * 26; g.fillStyle = `rgba(214,200,190,${s.v * .13 * (.4 + calor)})`; g.beginPath(); g.arc(s.x, s.y, s.r, 0, TAU); g.fill(); }
      if (!feito || chama < .35) { g.globalAlpha = feito ? 1 - chama * 2.8 : 1; g.strokeStyle = '#6b4630'; g.lineWidth = 19; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, 120); g.lineTo(bx, by - 12); g.stroke(); g.strokeStyle = '#a57a54'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx + Math.sin(giro) * 6, 124); g.lineTo(bx + Math.sin(giro) * 6, by - 18); g.stroke();
        for (const l of [-1, 1]) { const o = Math.sin(giro * .6) * 22 * l; g.save(); g.translate(bx + l * 13, yy + o * .5); g.scale(l, 1); g.fillStyle = l > 0 ? '#7a4a30' : '#6b3f28'; g.beginPath(); g.moveTo(-8, -72); g.bezierCurveTo(20, -80, 34, -36, 36, 4); g.bezierCurveTo(70, 40, 190, 110, 330, 170); g.lineTo(310, 232); g.bezierCurveTo(180, 170, 60, 110, 10, 66); g.bezierCurveTo(-12, 44, -14, -40, -8, -72); g.fill(); g.strokeStyle = 'rgba(40,18,10,.55)'; g.lineWidth = 2.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(1 + i * 9, -66 + i * 9); g.lineTo(4 + i * 9, -14 + i * 7); g.stroke(); } g.restore(); } g.globalAlpha = 1; }
      if (chama > 0) { g.globalCompositeOperation = 'lighter'; const b = g.createRadialGradient(540, 430, 20, 540, 400, 420); b.addColorStop(0, `rgba(255,170,70,${chama * .75})`); b.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = b; g.fillRect(0, 0, L, A); g.globalCompositeOperation = 'source-over';
        [['#e8601a', 1, 0], ['#ff9f2e', .72, 1], ['#ffe08a', .42, 2]].forEach(([c, s, j]) => { const h = 300 * s * chama * (1 + .06 * Math.sin(t * 9 + j)), w = 105 * s * (.6 + chama * .4), q = Math.sin(t * 6 + j) * 16; g.fillStyle = c; g.beginPath(); g.moveTo(560 - w, 494); g.bezierCurveTo(560 - w * 1.3, 494 - h * .45, 560 - w * .2 + q, 494 - h * .5, 560 + q * 1.4, 494 - h); g.bezierCurveTo(560 + w * .4 + q, 494 - h * .55, 560 + w * 1.3, 494 - h * .4, 560 + w, 494); g.closePath(); g.fill(); }); }
    });
    P.cv.onpointerdown = e => { try { P.cv.setPointerCapture(e.pointerId); } catch {} ult = P.onde(e)[0]; }; P.cv.onpointermove = e => { if (ult === null) return; const x = P.onde(e)[0]; esfregar(x - ult); ult = x; }; P.cv.onpointerup = P.cv.onpointercancel = () => ult = null;
    let lado = ''; P.cv.onkeydown = e => { if (/ArrowLeft|ArrowRight|KeyA|KeyD/.test(e.code) && e.code !== lado) { e.preventDefault(); lado = e.code; esfregar(150); esfregar(-110); } }; P.bt.onclick = () => { esfregar(150); for (let i = 0; i < 5; i++) esfregar(150 * (i % 2 ? 1 : -1)); };
  });
}

// ---------- mão na pedra: soprar tinta em volta da mão e deixar o contorno
export const TINTAS_MAO = [['Ocre vermelho', '#a5341a'], ['Ocre amarelo', '#d08a22'], ['Carvão', '#33211c']];
function formaMao(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.roundRect(-46, -44, 90, 104, 34); g.fill(); g.beginPath(); g.moveTo(-32, 40); g.lineTo(-26, 220); g.lineTo(30, 220); g.lineTo(34, 40); g.fill();
  for (const [a, b, c, d, w] of [[-34, -30, -50, -112, 21], [-12, -36, -17, -142, 23], [11, -36, 15, -138, 22], [32, -28, 45, -108, 19], [-34, 30, -92, -22, 23]]) { g.lineWidth = w; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } g.restore();
}
function salpico(g, x, y, r, cor, n, al = np => .25 + np() * .5, np = Math.random) { g.fillStyle = cor; for (let i = 0; i < n; i++) { const a = np() * TAU, d = Math.pow(np(), .7) * r, q = 1.2 + np() * np() * 7; g.globalAlpha = al(np); g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, q, 0, TAU); g.fill(); } g.globalAlpha = 1; }
function estampa(cor, s, rot, seed, dens = 1) { const c = document.createElement('canvas'); c.width = c.height = 360; const g = c.getContext('2d'), r = semente(seed); g.fillStyle = g.strokeStyle = cor; g.save(); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU, x = 180 + Math.cos(a) * (84 + r() * 20) * s, y = 180 + Math.sin(a) * (104 + r() * 18) * s, q = (46 + r() * 16), d = g.createRadialGradient(x, y, 2, x, y, q); d.addColorStop(0, cor); d.addColorStop(1, cor + '00'); g.fillStyle = d; g.globalAlpha = .34; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); } g.restore(); for (let i = 0; i < 46 * dens; i++) { const a = r() * TAU, d = 60 + r() * 62; salpico(g, 180 + Math.cos(a) * d, 176 + Math.sin(a) * d * 1.08, 42, cor, 20, undefined, r); } g.globalCompositeOperation = 'destination-out'; g.fillStyle = g.strokeStyle = '#000'; formaMao(g, 180, 200, s, rot); return c; }
function gazela(g, x, y, s, cor) { g.save(); g.translate(x, y); g.scale(s, Math.abs(s)); g.strokeStyle = g.fillStyle = cor; g.lineCap = 'round'; g.beginPath(); g.moveTo(-60, -6); g.bezierCurveTo(-30, -26, 20, -22, 46, -16); g.lineTo(76, -62); g.lineTo(98, -54); g.lineTo(80, -40); g.bezierCurveTo(68, -6, 52, 12, 30, 12); g.bezierCurveTo(0, 6, -30, 10, -56, 14); g.closePath(); g.fill(); g.lineWidth = 6; for (const [a, b, c, d] of [[-52, 8, -76, 62], [-44, 8, -30, 64], [30, 8, 58, 60], [40, 6, 18, 64]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } g.lineWidth = 4; g.beginPath(); g.moveTo(78, -62); g.quadraticCurveTo(66, -92, 50, -100); g.moveTo(84, -62); g.quadraticCurveTo(78, -94, 66, -108); g.stroke(); g.restore(); }
// pintura que aparece na rocha do cenário: a do grupo antigo e, depois, a mão da dupla
export function rochaPintada(c, t, nossa = null) {
  const k = t / 512; c.save(); c.scale(k, k); c.globalAlpha = .95; c.drawImage(estampa('#8d2f18', 1, -.16, 5, 1.7), -4, 40, 262, 262); c.drawImage(estampa('#7a2614', .96, .2, 9, 1.6), 292, 30, 222, 222); c.globalAlpha = .8; gazela(c, 118, 372, .92, '#8d3a22'); gazela(c, 250, 446, .58, '#7a2f1c'); gazela(c, 418, 420, -.62, '#8d3a22'); c.globalAlpha = 1;
  if (nossa) c.drawImage(estampa(nossa, .95, .02, 21, 2.4), 112, 118, 290, 290); c.restore();
}
export function deixarMao(raiz) {
  return new Promise(fim => {
    const [fundo, f] = camadaNova(), [tinta, h] = camadaNova(), r = semente(71); let cor = 0, feito = false, sai = 0, soprando = null, tSom = 0; const cx = 520, cy = 400, S = 1.55;
    f.fillStyle = '#c9a784'; f.fillRect(0, 0, L, A); for (let i = 0; i < 520; i++) { f.globalAlpha = .05 + r() * .13; f.fillStyle = ['#8f6a4c', '#e8cda8', '#a97f5c', '#6e5140'][i % 4]; const q = 4 + r() * r() * 90; f.beginPath(); f.ellipse(r() * L, r() * A, q, q * (.3 + r() * .5), r() * 3, 0, TAU); f.fill(); } f.globalAlpha = .35; f.strokeStyle = '#6b4a38'; f.lineWidth = 2; for (let i = 0; i < 8; i++) { let x = r() * L, y = r() * A; f.beginPath(); f.moveTo(x, y); for (let j = 0; j < 7; j++) f.lineTo(x += (r() - .4) * 90, y += (r() - .35) * 60); f.stroke(); }
    f.globalAlpha = .5; f.drawImage(estampa('#8d3a22', .9, -.25, 5, .9), 60, 150, 270, 270); f.drawImage(estampa('#7a2f1c', .7, .2, 9, .8), 740, 120, 230, 230); gazela(f, 850, 470, .9, '#8d3a22'); f.globalAlpha = 1;
    const pts = []; for (let i = 0; i < 40; i++) { const a = -Math.PI * 1.18 + i / 39 * Math.PI * 1.36; pts.push({ x: cx + Math.cos(a) * 205, y: cy - 62 + Math.sin(a) * 215, n: 0 }); } const cheio = () => pts.filter(p => p.n >= 5).length / pts.length;
    const soprar = (x, y) => { if (feito) return; salpico(h, x, y, 74, TINTAS_MAO[cor][1], 26); pts.forEach(p => { if (Math.hypot(p.x - x, p.y - y) < 92) p.n++; }); const v = cheio(); P.medir(v / .92); if (performance.now() - tSom > 120) { som.pincel(); tSom = performance.now(); } if (v > .5 && v < .9) P.d.textContent = 'Continuem até contornar todos os dedos.'; if (v >= .92) { feito = true; P.bt.hidden = true; P.d.textContent = 'Agora, tirem a mão... Ela ficou na pedra!'; som.acerto(); setTimeout(() => { P.sair(); fim(TINTAS_MAO[cor][1]); }, 3200); } };
    const paleta = [[70, 250], [70, 340], [70, 430]];
    const P = palco(raiz, 'Escolham a cor. Depois, arrastem em volta da mão para soprar a tinta.', 'Soprar mais', (dt, t) => {
      const g = P.g; if (soprando && !feito) soprar(...soprando); if (feito) sai = Math.min(1, sai + dt * .55); g.drawImage(fundo, 0, 0); if (feito && !tinta.cortada) { tinta.cortada = true; h.globalCompositeOperation = 'destination-out'; h.fillStyle = h.strokeStyle = '#000'; formaMao(h, cx, cy, S); }
      g.drawImage(tinta, 0, 0); const q = Math.max(0, sai - .2) / .8; if (q < 1) { g.save(); g.translate(0, q * q * 620); g.shadowColor = 'rgba(30,10,5,.5)'; g.shadowBlur = 22; g.shadowOffsetY = 10; g.fillStyle = g.strokeStyle = '#7a4a30'; formaMao(g, cx, cy, S); g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(50,24,14,.45)'; g.lineWidth = 3; for (const [a, b, c, d] of [[-24, -48, -22, -16], [0, -50, 0, -16], [23, -48, 22, -14]]) { g.beginPath(); g.moveTo(cx + a * S, cy + b * S); g.lineTo(cx + c * S, cy + d * S); g.stroke(); } g.fillStyle = 'rgba(240,200,170,.5)'; for (const [a, b] of [[-49, -112], [-17, -143], [15, -139], [45, -108]]) { g.beginPath(); g.ellipse(cx + a * S, cy + b * S, 9, 11, 0, 0, TAU); g.fill(); } g.restore(); }
      if (!feito) paleta.forEach(([x, y], i) => { g.fillStyle = 'rgba(40,16,10,.55)'; g.beginPath(); g.arc(x, y, 39, 0, TAU); g.fill(); g.fillStyle = TINTAS_MAO[i][1]; g.beginPath(); g.arc(x, y, 30, 0, TAU); g.fill(); if (i === cor) { g.strokeStyle = '#fdf1da'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 36, 0, TAU); g.stroke(); } });
      if (feito) { const s = Math.sin(sai * Math.PI); g.globalCompositeOperation = 'lighter'; const b = g.createRadialGradient(cx, cy - 40, 30, cx, cy - 40, 420); b.addColorStop(0, `rgba(255,200,120,${.25 * s})`); b.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = b; g.fillRect(0, 0, L, A); g.globalCompositeOperation = 'source-over'; }
    });
    const trocar = i => { cor = i; som.toque(); P.d.textContent = `${TINTAS_MAO[i][0]}. Agora, soprem a tinta em volta da mão.`; };
    P.cv.onpointerdown = e => { try { P.cv.setPointerCapture(e.pointerId); } catch {} const [x, y] = P.onde(e), i = paleta.findIndex(p => Math.hypot(p[0] - x, p[1] - y) < 45); if (i >= 0) return trocar(i); soprando = [x, y]; }; P.cv.onpointermove = e => { if (soprando) soprando = P.onde(e); }; P.cv.onpointerup = P.cv.onpointercancel = () => soprando = null;
    const mais = () => pts.filter(p => p.n < 5).slice(0, 6).forEach(p => { for (let i = 0; i < 4; i++) soprar(p.x, p.y); }); P.bt.onclick = mais; P.cv.onkeydown = e => { if (/Digit[123]/.test(e.code)) trocar(+e.code.at(-1) - 1); if (e.code === 'Space') { e.preventDefault(); mais(); } };
  });
}
