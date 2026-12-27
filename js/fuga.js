// A fuga: o leão ataca, e a dupla corre de volta para o fogo por uma trilha de três faixas. Deslizar para os lados desvia; para cima, pula.
// De tempos em tempos, o leão ultrapassa a dupla e salta para a faixa em que ela está. Tropeçar o traz para perto, mas alguém do grupo sempre o afasta: ninguém perde.
import * as T from '../vendor/three.min.js';
import { altura, peca, haste, juntar, pedraGeo, matPadrao } from './mundo.js';
import { mancha } from './texturas.js';
import { M, J, jog, cam, cena, mundo, ctl, mao, lente, toque, controle, olharPara, espera, render } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';

const { el } = ui, FAIXA = 1.55, mix = (a, b, k) => a + (b - a) * k, lim = (x, a, b) => Math.max(a, Math.min(b, x)), suave = x => { x = lim(x, 0, 1); return x * x * (3 - 2 * x); };

// um caminho liso que passa pelos pontos e contorna árvores, pedras e animais
export function tracar(pontos) {
  const c = new T.CatmullRomCurve3(pontos.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'), n = Math.ceil(c.getLength() / .6), P = c.getSpacedPoints(n).map(p => ({ x: p.x, z: p.z })), obs = mundo.obstaculos;
  for (let v = 0; v < 90; v++) for (let i = 2; i < n - 1; i++) { const p = P[i], a = P[i - 1], b = P[i + 1], folga = (n - i) * .6 < 13 ? .75 : 3.3; p.x = mix(p.x, (a.x + b.x) / 2, .35); p.z = mix(p.z, (a.z + b.z) / 2, .35); for (const o of obs) { const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz) || .01, m = o.r + folga; if (d < m) { p.x += dx / d * (m - d) * .5; p.z += dz / d * (m - d) * .5; } } }
  let s = 0; P.forEach((p, i) => { if (i) s += Math.hypot(p.x - P[i - 1].x, p.z - P[i - 1].z); p.s = s; const a = P[Math.max(0, i - 2)], b = P[Math.min(n, i + 2)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1; p.tx = (b.x - a.x) / d; p.tz = (b.z - a.z) / d; }); P.total = s;
  P.em = q => { q = lim(q, 0, s - .001); let i = Math.min(n - 1, Math.floor(q / s * n)); while (i > 0 && P[i].s > q) i--; while (i < n - 1 && P[i + 1].s <= q) i++; const a = P[i], b = P[i + 1], k = (q - a.s) / (b.s - a.s || 1); return { x: mix(a.x, b.x, k), z: mix(a.z, b.z, k), tx: mix(a.tx, b.tx, k), tz: mix(a.tz, b.tz, k) }; };
  return P;
}

// o que há no caminho: tronco (pular), pedra e espinheiro (desviar)
const criar = {
  tronco() { const L = [haste([-2.7, .24, .1], [2.7, .27, -.12], .27, .21, '#8a6a52', 14), haste([-1.2, .3, 0], [-1.55, .82, .3], .07, .03, '#7d5f48', 7), haste([1.5, .3, 0], [1.9, .72, -.35], .06, .025, '#7d5f48', 7), haste([.5, .34, 0], [.62, .62, .25], .045, .02, '#7d5f48', 6)]; return L; },
  pedra(i) { return [peca(pedraGeo(11 + i, 2), ['#a08d7a', '#93806d', '#ab9885'], { tex: 'rocha', liso: true, s: [.72, .8, .66], p: [0, .3, 0], r: [0, i * 1.7, 0] }), peca(pedraGeo(3 + i, 1), '#93806d', { tex: 'rocha', liso: true, s: [.3, .28, .32], p: [.55, .1, .35] })]; },
  espinho(i) { const L = []; for (let k = 0; k < 46; k++) { const a = k * 2.4 + i, e = .12 + (k * .37 % 1) * 1.15, r = .75 + (k * .61 % 1) * .35, q = [Math.cos(a) * Math.cos(e) * r * .85, .12 + Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r * .85]; L.push(haste([Math.cos(a) * .12, .02, Math.sin(a) * .12], q, .02, .007, ['#6f5a45', '#84705a', '#5d4a38'][k % 3], 4)); for (let h = 1; h < 4; h++) { const w = h / 4 + .1, c = q.map((x, j) => x * w + (j === 1 ? .02 : 0)); L.push(haste(c, [c[0] + Math.cos(a + h * 2) * .13, c[1] + .1, c[2] + Math.sin(a + h * 2) * .13], .006, .001, '#d9ccb2', 3)); } } return L; }
};
// a ordem do que aparece e a que distância do começo. Faixas: esquerda (-1), meio (0) e direita (1). Cada fileira pede um gesto a quem passou bem pela anterior.
// "leao" é a investida: ele vem pelo lado em que a dupla está e salta para a faixa dela; o número é o lado de quem está no meio
const FILEIRAS = [[14, 'pedra', 0], [25, 'tronco'], [40, 'leao', -1], [51, 'espinho', -1, 0], [61.5, 'tronco'], [76, 'leao', 1], [87, 'pedra', 0, 1], [101, 'leao', -1]], COMPRIDO = 116, ANTES = 18, BOTE = 9;

// a trilha: uma faixa de terra batida que mostra por onde correr
function pisada() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d'); let k = 7; const r = () => (k = (k * 16807) % 2147483647) / 2147483647;
  const l = g.createLinearGradient(0, 0, 256, 0); [[0, 0], [.1, .5], [.2, .8], [.5, .9], [.8, .8], [.9, .5], [1, 0]].forEach(([p, a]) => l.addColorStop(p, `rgba(226,178,118,${a})`)); g.fillStyle = l; g.fillRect(0, 0, 256, 512);
  for (const x of [85, 171]) for (let y = -10; y < 520; y += 9) { g.fillStyle = `rgba(96,48,22,${.1 + r() * .16})`; g.beginPath(); g.ellipse(x + (r() - .5) * 9, y, 3 + r() * 4, 5 + r() * 6, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 520; i++) { const x = 24 + r() * 208, y = r() * 512, m = r(); g.fillStyle = m > .5 ? `rgba(255,226,176,${.1 + r() * .22})` : `rgba(92,44,20,${.08 + r() * .2})`; g.beginPath(); g.ellipse(x, y, 1 + r() * 5, 1 + r() * 7, r() * 3, 0, 7); g.fill(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
}
function trilha(P) {
  const C = 9, L = FAIXA * 1.72, pos = [], uv = [], ix = [], cor = []; P.forEach((p, i) => { const some = lim(Math.min(p.s / 5, (P.total - p.s) / 7), 0, 1); for (let j = 0; j < C; j++) { const u = j / (C - 1), d = (u * 2 - 1) * L, x = p.x - p.tz * d, z = p.z + p.tx * d; pos.push(x, altura(x, z) + .045, z); uv.push(u, p.s / 5.2); cor.push(1, 1, 1, some); if (i && j) { const a = i * C + j; ix.push(a - C - 1, a - 1, a - C, a - C, a - 1, a); } } });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new T.Float32BufferAttribute(cor, 4)); g.setIndex(ix); g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ map: pisada(), vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = true; m.frustumCulled = false; m.renderOrder = 1; return m;
}
// marcas douradas no chão, antes de cada obstáculo
function marcas(P, fileiras) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; const seta = (w, cor) => { g.strokeStyle = cor; g.lineWidth = w; g.beginPath(); g.moveTo(26, 84); g.lineTo(64, 42); g.lineTo(102, 84); g.stroke(); }; seta(34, 'rgba(255,190,70,.28)'); seta(19, '#ffd27a'); const mapa = new T.CanvasTexture(c); mapa.colorSpace = T.SRGBColorSpace; mapa.anisotropy = 4;
  // em coluna: a faixa está livre; em linha, de lado a lado: é hora de pular
  const L = [], o = new T.Object3D(); for (const f of fileiras) { if (f.tipo === 'tronco') for (const l of [-1, 0, 1]) L.push([f.s - 2.7, l]); else if (f.tipo !== 'leao') for (const l of [-1, 0, 1]) if (!f.onde.includes(l)) for (let i = 0; i < 3; i++) L.push([f.s - 4.8 + i * 1.5, l]); }
  const m = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mapa, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), Math.max(1, L.length)); m.count = L.length; m.frustumCulled = false; m.renderOrder = 3;
  L.forEach(([q, l], i) => { const p = P.em(q), x = p.x - p.tz * l * FAIXA, z = p.z + p.tx * l * FAIXA; o.position.set(x, altura(x, z) + .07, z); o.rotation.set(0, Math.atan2(-p.tx, -p.tz), 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); return m;
}
// poeira que sobe das patas do leão
function criarPoeira(n = 14) {
  const L = Array.from({ length: n }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('214,164,108'), transparent: true, opacity: 0, depthWrite: false })); s.visible = false; cena.add(s); return { s, t: 1 }; }); let i = 0;
  return { solta(x, y, z, k = 1) { const q = L[i++ % n]; q.t = 0; q.k = k; q.s.visible = true; q.s.position.set(x + (Math.random() - .5) * .5, y + .18, z + (Math.random() - .5) * .5); }, quadro(dt) { L.forEach(q => { if (q.t >= 1) { q.s.visible = false; return; } q.t += dt * 1.5; q.s.scale.setScalar((.5 + q.t * 1.7) * q.k); q.s.position.y += dt * .45; q.s.material.opacity = .5 * (1 - q.t); }); }, fim() { L.forEach(q => { cena.remove(q.s); q.s.material.dispose(); }); } };
}

// P: o caminho traçado. textos: o bloco "corrida1" de conteudo.js; dizer(texto) mostra uma legenda. Devolve quantos tropeços houve
export async function fugir({ leao, P, textos, dizer }) {
  const fim = P.total, V0 = J.suave ? 5.6 : 6.4, V1 = J.suave ? 5.6 : 7.4, itens = [], fileiras = [], K = (fim - 15) / (COMPRIDO - 15);
  FILEIRAS.forEach(([em, tipo, ...onde], i) => { const f = { tipo, onde: tipo === 'leao' ? [] : onde, vem: onde[0], s: em * K, passou: false }; fileiras.push(f); if (tipo === 'leao') return; const p = P.em(f.s); for (const l of tipo === 'tronco' ? [0] : onde) { const m = new T.Mesh(juntar(criar[tipo](i + l)), matPadrao), x = p.x - p.tz * l * FAIXA, z = p.z + p.tx * l * FAIXA; m.position.set(x, altura(x, z) - .04, z); m.rotation.y = Math.atan2(p.tx, p.tz); m.castShadow = m.receiveShadow = true; cena.add(m); itens.push(m); } });
  const chao = trilha(P), setas = marcas(P, fileiras), po = criarPoeira(); cena.add(chao, setas); render.shadowMap.needsUpdate = true;
  // o alto da tela: a savana em miniatura, com a dupla na frente, o leão atrás e o fogo no fim
  const cx = el('div'), topo = el('div', null, 'fuga-t'), gente = el('span', null, 'fuga-g'), fera = el('span', null, 'fuga-l'), fogo = el('span', null, 'fuga-f'), dica = el('div', null, 'fuga-d'), verm = el('div', null, 'perigo'); cx.id = 'fuga'; topo.setAttribute('role', 'progressbar'); topo.setAttribute('aria-label', textos.ate); fogo.innerHTML = '<svg viewBox="0 0 32 40" aria-hidden="true"><path d="M16 2c3 8 12 12 12 23a12 13 0 0 1-24 0c0-6 4-8 5-13 3 2 4 4 4 7 3-4 4-10 3-17z" fill="#ff8a2a"/><path d="M16 18c2 4 6 6 6 11a6 7 0 0 1-12 0c0-4 4-6 6-11z" fill="#ffe08a"/></svg>'; topo.append(fera, gente, fogo);
  dica.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l14 16h-8v15H14V20H6z" fill="#2a0e10"/></svg><b></b>'; dica.setAttribute('role', 'status'); cx.append(verm, topo, dica);
  // ---------- o leão aparece e ruge; depois, a dupla se vira e corre
  controle(false); document.body.classList.add('agindo'); leao.olhar = leao.olharAlto = 0; leao.jeito = 'parado'; let lg = leao.para(jog.x, jog.z), lx = leao.x(), lz = leao.z(), lv = 0, cena0 = true; const perto = Math.hypot(lx - jog.x, lz - jog.z); if (perto > 9.5) { lx = jog.x + (lx - jog.x) / perto * 9.5; lz = jog.z + (lz - jog.z) / perto * 9.5; }
  let s = 0, v = 0, raia = 0, lat = 0, alto = 0, vy = 0, tropeco = 0, perigo = .1, lento = 1, tremor = 0, quedas = 0, chama = 0, correndo = false, pulsos = 0, gesto = '', bs = -5, bl = 0, rola = 0, tempo = 0, bote = null, mostrada = null, pressa = 0, ameaca = 0; const LADO = cam.aspect < 1 ? 2.7 : 3.4; const ensinou = { lado: false, pular: false, leao: false };
  const atras = q => { const p = P.em(Math.max(0, q)); if (q >= 0) return p; return { ...p, x: p.x + p.tx * q, z: p.z + p.tz * q }; };   // no começo, o leão ainda está antes do caminho
  const mostrar = (t, g = '', ms = 1100, dedo = false) => { dica.lastChild.textContent = t; dica.classList.toggle('so', !t); dica.classList.toggle('dedo', dedo && toque); g ? dica.dataset.g = g : delete dica.dataset.g; dica.classList.add('on'); clearTimeout(chama); if (ms) chama = setTimeout(() => dica.classList.remove('on'), ms); }, calar = () => { clearTimeout(chama); dica.classList.remove('on'); };
  const mover = d => { if (!correndo) return; const n = lim(raia + d, -1, 1); if (n !== raia) { raia = n; som.deslize(); } gesto = 'lado'; }, pular = () => { if (!correndo) return; gesto = 'pular'; if (alto < .05) { vy = 4.9; som.pulo(); } };
  // deslizar o dedo ou tocar num canto da tela: os dois valem
  let ini = null; cx.onpointerdown = e => { ini = { x: e.clientX, y: e.clientY }; }; cx.onpointermove = e => { if (!ini) return; const dx = e.clientX - ini.x, dy = e.clientY - ini.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return; Math.abs(dx) > Math.abs(dy) ? mover(Math.sign(dx)) : dy < 0 && pular(); ini = null; }; cx.onpointerup = e => { if (ini) { const k = e.clientX / innerWidth; k < .33 ? mover(-1) : k > .67 ? mover(1) : pular(); } ini = null; }; cx.onpointercancel = () => { ini = null; };
  const tecla = e => { const d = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code]; if (d) { e.preventDefault(); if (!e.repeat) mover(d); } else if (/^(ArrowUp|KeyW|Space)$/.test(e.code)) { e.preventDefault(); if (!e.repeat) pular(); } }; addEventListener('keydown', tecla);
  const cair = porque => { quedas++; tropeco = 1; v = Math.min(v, 2.8); tremor = 1; som.tropeco(); perigo += .42; mostrar(porque); if (perigo >= 1) { perigo = .15; setTimeout(() => { mostrar(textos.recuo, '', 1700); som.rugido(.5); }, 650); } };
  const passos = i => { if (leao.jeito === 'galope') po.solta(leao.x(), altura(leao.x(), leao.z()), leao.z(), bote ? 1.2 : .9); }; const pisava = leao.aoPisar; leao.aoPisar = passos;
  let ok; const acabou = new Promise(r => { ok = r; });
  M.mover = dt0 => {
    tempo += dt0; po.quadro(dt0); if (cena0) { leao.em(lx, lz, lg); leao.atualizar(dt0, tempo, lv); return; } if (!correndo) return; const prox = fileiras.find(f => !f.passou), falta = prox ? prox.s - s : 99, fera0 = prox?.tipo === 'leao';
    // a investida: ele passa à frente por um lado, olha para a dupla e salta para a faixa em que ela está
    if (fera0 && !bote && falta < ANTES) { bote = { f: prox, lado: raia || prox.vem, fase: 'passa', alvo: 0 }; bl = bote.lado * LADO; som.rugido(.8); som.coracao(); mostrar(textos.perto); }
    if (bote?.fase === 'passa' && falta < BOTE) { bote.fase = 'salta'; bote.de = { s: bs, l: bl }; bote.lado = raia || bote.lado; bote.alvo = raia; bote.f.onde = raia ? [raia] : [bote.lado, 0]; som.rugido(1); }
    const mau = prox && (prox.tipo === 'tronco' || prox.onde.includes(raia)), tipo = prox?.tipo === 'tronco' ? 'pular' : fera0 ? 'leao' : 'lado', para = tipo === 'pular' ? 'cima' : (raia > 0 || !raia && prox?.onde.includes(1)) ? 'esq' : 'dir';
    // a primeira vez de cada gesto ensina: o tempo quase para até a dupla fazer o movimento. No salto do leão, ele sempre fica um pouco mais lento
    const licao = mau && !ensinou[tipo] && falta < (tipo === 'pular' ? 4.6 : 6.4); if (licao) { if (mostrada !== prox) { mostrada = prox; gesto = ''; mostrar(tipo === 'pular' ? (toque ? textos.pular : textos.pularTecla) : tipo === 'leao' ? textos.fugir : toque ? textos.lado : textos.ladoTecla, para, 0, true); } if (gesto === (tipo === 'pular' ? 'pular' : 'lado')) { ensinou[tipo] = true; calar(); } }
    else if (mau && ensinou[tipo] && mostrada !== prox && falta < (tipo === 'pular' ? 5.6 : 7.4)) { mostrada = prox; mostrar('', para, 0); } else if (mostrada && mostrada === prox && !mau) { calar(); mostrada = 'ok'; }
    lento = mix(lento, licao ? .07 : bote?.fase === 'salta' && !J.suave ? .62 : 1, .25);
    const dt = dt0 * lento; tropeco = Math.max(0, tropeco - dt * 1.4); tremor = Math.max(0, tremor - dt0 * 2.2); pressa = s / fim; v += ((tropeco > 0 ? 3.4 : mix(V0, V1, pressa)) - v) * (1 - Math.exp(-dt * 2.6)); s += v * dt; perigo = Math.max(.08, perigo - dt * .035); lat += (raia * FAIXA * (s > fim - 11 ? Math.max(0, (fim - 4 - s) / 7) : 1) - lat) * (1 - Math.exp(-dt * 9)); if (alto > 0 || vy > 0) { alto += vy * dt; vy -= 12.5 * dt; if (alto <= 0) { alto = vy = 0; som.pousar(); } }
    for (const f of fileiras) if (!f.passou && s >= f.s - .25) { f.passou = true; if (mostrada === f) calar(); if (f.tipo === 'tronco') { if (alto < .3) cair(textos.tropeco); } else if (f.tipo === 'leao') { bote = { ...bote, fase: 'sobra' }; if (f.onde.includes(raia)) cair(textos.pego); else { som.rugido(.5); som.acerto(); mostrar(textos.escapou, '', 1000); } } else if (f.onde.includes(raia) && Math.abs(lat - raia * FAIXA) < .85) cair(textos.tropeco); }
    const p = P.em(s), a = P.em(s + 3.2); jog.x = p.x - p.tz * lat; jog.z = p.z + p.tx * lat; let g = Math.atan2(-(a.tx + p.tx), -(a.tz + p.tz)) - jog.yaw; g = Math.atan2(Math.sin(g), Math.cos(g)); jog.yaw += g * (1 - Math.exp(-dt * 7)); jog.pit += (-.1 - jog.pit) * (1 - Math.exp(-dt * 5)); jog.vx = v * .6; jog.vz = 0; const antes = Math.floor(jog.passo); if (alto <= 0) jog.passo += v * dt / 1.5; if (Math.floor(jog.passo) !== antes) som.passo(); jog.y = altura(jog.x, jog.z) + 1.5 + alto;
    // onde ele está: "bs" é quanto está à frente da dupla, e "bl", quanto está para o lado do meio da trilha
    let salto = 0, vira = 0;
    if (bote?.fase === 'passa') { bs = mix(bs, 7.6, 1 - Math.exp(-dt * 3.8)); bl = mix(bl, bote.lado * LADO, 1 - Math.exp(-dt * 6)); }
    // ele freia, vira para a dupla e salta; se a pega, passa raspando
    else if (bote?.fase === 'salta') { const k = lim(1 - falta / BOTE, 0, 1), q = lim((k - .3) / .7, 0, 1); bs = mix(bote.de.s, 1, k); bl = mix(bote.de.l, bote.alvo * FAIXA + bote.lado * .35, suave(q * 1.1)); salto = Math.sin(Math.PI * q) * .8; vira = bote.lado * 2.75 * suave(k / .38); if (k > .3 && !bote.ruge) { bote.ruge = true; leao.rugir(1.4); } }
    else if (bote) { bs -= v * dt * .8; bl = mix(bl, bote.alvo * FAIXA + bote.lado * 1.7, 1 - Math.exp(-dt * 9)); vira = bote.lado * 2.75; if (bs < -4) bote = null; } else { bs = mix(bs, mix(-6, -2.6, perigo), 1 - Math.exp(-dt * 2)); bl = mix(bl, 0, 1 - Math.exp(-dt * 2)); }
    const l = atras(s + bs); leao.jeito = 'galope'; leao.em(l.x - l.tz * bl, l.z + l.tx * bl, Math.atan2(l.tx, l.tz) + vira); leao.corpo.position.y += salto; leao.olhar = bote?.fase === 'passa' ? lim(bote.lado * -.9, -1, 1) : 0; leao.atualizar(dt, tempo, Math.max(6, v + 1));
    ameaca = mix(ameaca, bote && bote.fase !== 'sobra' ? 1 : 0, 1 - Math.exp(-dt0 * 6)); if ((pulsos -= dt0) < 0) { pulsos = bote ? .62 : 1.24; bote ? som.coracao() : som.tambores(); }
    topo.style.setProperty('--p', lim(s / fim, 0, 1).toFixed(3)); topo.style.setProperty('--l', Math.round(lim(30 + (-bs) * 7, 4, 74)) + 'px'); topo.classList.toggle('perto', !!bote); topo.setAttribute('aria-valuenow', Math.round(lim(s / fim, 0, 1) * 100)); verm.style.opacity = lim(ameaca * .55 + (perigo - .1) * .8, 0, .9); rola = mix(rola, (raia * FAIXA - lat) * -.05, .2); if (s > fim - 13 && !ensinou.fim) { ensinou.fim = true; mostrar(textos.chegando, '', 1500); } if (s >= fim - .4) { correndo = false; ok(); }
  };
  // quem corre balança os braços, e a lente abre um pouco: dá a sensação de velocidade
  const quadroAntes = M.aoQuadro, base = () => innerWidth < innerHeight ? 78 : 66, solta = () => { mao.position.y = -.27; mao.position.z = -.58; mao.rotation.x = 0; lente.base = base(); lente.suja = true; };
  M.aoQuadro = (dt, t) => { quadroAntes(dt, t); if (!correndo) return; const f = jog.passo * 3.14, S = Math.sin(f); mao.position.y = -.4 + (J.suave ? 0 : .1 * S); mao.position.z = -.6 - (J.suave ? 0 : .13 * S); mao.rotation.x = J.suave ? 0 : .2 + .3 * S; if (J.suave) return; lente.base = mix(lente.base, base() + 9 * lim(v / 7, 0, 1), .12); lente.suja = true; cam.position.y += Math.abs(S) * .075 - .035; cam.rotation.z = rola + S * .011 + Math.sin(t * 47) * tremor * .035; cam.rotation.x += Math.sin(t * 39) * tremor * .02 - tremor * .06; };
  leao.mostrar(true); leao.rugir(1.8); som.rugido(1); lente.alvo = J.suave ? 0 : .7; olharPara(lx, altura(lx, lz) + .75, lz, 420); await espera(700); dizer(); await espera(900); lente.alvo = .25; lv = 7; leao.jeito = 'galope'; { const t0 = performance.now(), x0 = lx, z0 = lz; await new Promise(r => { const f = () => { const k = Math.min(1, (performance.now() - t0) / 620); lx = mix(x0, jog.x, k * .5); lz = mix(z0, jog.z, k * .5); k < 1 ? requestAnimationFrame(f) : r(); }; f(); }); }
  lente.alvo = 0; const p0 = P.em(0), p1 = P.em(5); await olharPara(jog.x + p0.tx * 6 + (p1.x - p0.x), altura(p1.x, p1.z) + 1.2, jog.z + p0.tz * 6 + (p1.z - p0.z), 420); { const x0 = jog.x, z0 = jog.z, t0 = performance.now(); await new Promise(r => { const f = () => { const k = suave((performance.now() - t0) / 260); jog.x = mix(x0, p0.x, k); jog.z = mix(z0, p0.z, k); k < 1 ? requestAnimationFrame(f) : r(); }; f(); }); } document.body.append(cx); topo.classList.add('anda'); cena0 = false; correndo = true;
  M.fuga = () => { const f = fileiras.find(f => !f.passou); return { bote: bote?.fase, bs, bl, passo: s, s: Math.round(f?.s ?? 0), falta: f ? f.s - s : 99, tipo: f?.tipo, onde: f?.onde || [], raia, quedas, licao: lento < .3 }; };   // para testes
  await acabou; M.fuga = null;
  // ---------- a salvo: o leão para onde a luz do fogo alcança, ruge e vai embora
  som.tambores(); cx.remove(); removeEventListener('keydown', tecla); clearTimeout(chama); solta(); jog.vx = 0; M.camp.brilho = 1.7; lv = 5; leao.jeito = 'galope'; leao.olhar = 0; const S0 = fim - 15, S1 = fim - 8.6; let ls = S0, saiu = 0, fase = 0; M.mover = dt => { tempo += dt; po.quadro(dt); jog.y = altura(jog.x, jog.z) + jog.olhos; jog.olhos += (1.56 - jog.olhos) * .1; if (!saiu) { ls = Math.min(S1, ls + dt * 5.2); if (ls >= S1 && !fase) { fase = 1; leao.jeito = 'parado'; lv = 0; } const l = P.em(ls); leao.em(l.x, l.z, leao.para(jog.x, jog.z)); } else { const g = leao.giro(), quer = Math.atan2(-P.em(S1).tx - .5, -P.em(S1).tz), d = Math.atan2(Math.sin(quer - g), Math.cos(quer - g)), n = g + lim(d, -2 * dt, 2 * dt); leao.jeito = 'andar'; lv = 1.5; leao.em(leao.x() + Math.sin(n) * lv * dt, leao.z() + Math.cos(n) * lv * dt, n); } leao.atualizar(dt, tempo, lv); };
  if (!J.suave) lente.alvo = .62; { const l = P.em(S1); await olharPara(l.x, altura(l.x, l.z) + .7, l.z, 700); } await espera(500); leao.rugir(1.5); som.rugido(.8); await espera(1500); saiu = 1; await espera(1300); lente.alvo = 0; await espera(800);
  M.aoQuadro = quadroAntes; M.mover = null; M.camp.brilho = 1; leao.aoPisar = pisava; po.fim(); [...itens, chao, setas].forEach(m => { cena.remove(m); m.geometry.dispose(); }); [chao, setas].forEach(m => { m.material.map.dispose(); m.material.dispose(); }); render.shadowMap.needsUpdate = true; document.body.classList.remove('agindo'); jog.vx = jog.vz = 0; ctl.olharX = ctl.olharY = 0; leao.mostrar(false); return quedas;
}
