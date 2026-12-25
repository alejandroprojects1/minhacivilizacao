// O portal das perguntas: três portas, uma em cada raia, pintadas à maneira dos templos do Egito Antigo. Os sinais das colunas são só enfeite.
// Existe um portal só: depois que a pessoa passa, ele vai para o lugar da próxima pergunta.
import * as T from '../vendor/three.min.js';
import { curvar } from './ceu.js';
import { LARGURA } from './percurso.js';

export const CORES = ['#1d5a8c', '#1f6f52', '#96520f'];   // lápis-lazúli, malaquita e ocre: a cor de cada porta, igual no painel
const PEDRA = '#d8b683', ESCURA = '#a97f4c', AZUL = '#23639a', VERDE = '#2b8462', RUBRO = '#a8371d', OURO = '#e8ab35', CLARO = '#f3e3c0', TINTA = '#3a1a10';

// ---------- os sinais, desenhados num quadrado de lado 1
const SINAIS = {
  ankh(g) { g.beginPath(); g.ellipse(.5, .27, .14, .19, 0, 0, 7); g.moveTo(.5, .46); g.lineTo(.5, .95); g.moveTo(.2, .54); g.lineTo(.8, .54); g.stroke(); },
  agua(g) { for (const y of [.3, .5, .7]) { g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(.08 + i * .105, y + (i % 2 ? .07 : -.07)); g.stroke(); } },
  sol(g) { g.beginPath(); g.arc(.5, .5, .32, 0, 7); g.stroke(); g.beginPath(); g.arc(.5, .5, .09, 0, 7); g.fill(); },
  olho(g) { g.beginPath(); g.moveTo(.06, .45); g.quadraticCurveTo(.45, .12, .92, .45); g.quadraticCurveTo(.5, .68, .06, .45); g.moveTo(.08, .26); g.quadraticCurveTo(.5, 0, .95, .26); g.moveTo(.42, .6); g.lineTo(.36, .92); g.moveTo(.6, .58); g.quadraticCurveTo(.68, .92, .92, .84); g.stroke(); g.beginPath(); g.arc(.47, .42, .11, 0, 7); g.fill(); },
  papiro(g) { g.beginPath(); g.moveTo(.5, .96); g.lineTo(.5, .42); g.stroke(); g.beginPath(); g.moveTo(.5, .46); g.quadraticCurveTo(.3, .34, .16, .08); g.lineTo(.84, .08); g.quadraticCurveTo(.7, .34, .5, .46); g.fill(); },
  pena(g) { g.beginPath(); g.moveTo(.42, .96); g.quadraticCurveTo(.34, .3, .5, .06); g.quadraticCurveTo(.86, .1, .7, .46); g.quadraticCurveTo(.62, .66, .46, .74); g.stroke(); g.beginPath(); for (const y of [.26, .4, .54]) { g.moveTo(.42, y + .06); g.lineTo(.7, y - .04); } g.stroke(); },
  besouro(g) { g.beginPath(); g.ellipse(.5, .58, .2, .28, 0, 0, 7); g.fill(); g.beginPath(); g.arc(.5, .24, .11, 0, 7); g.fill(); g.beginPath(); for (const s of [-1, 1]) for (const [a, b] of [[.42, .22], [.58, .56], [.74, .92]]) { g.moveTo(.5 + s * .16, a); g.lineTo(.5 + s * .4, b); } g.stroke(); },
  serpente(g) { g.beginPath(); g.moveTo(.06, .8); g.quadraticCurveTo(.3, .98, .42, .74); g.quadraticCurveTo(.54, .5, .72, .72); g.quadraticCurveTo(.96, .92, .84, .42); g.quadraticCurveTo(.78, .1, .56, .2); g.stroke(); }
};
const sinal = (g, nome, x, y, t, cor) => { g.save(); g.translate(x - t / 2, y - t / 2); g.scale(t, t); g.strokeStyle = g.fillStyle = cor; g.lineWidth = .085; g.lineCap = g.lineJoin = 'round'; SINAIS[nome](g); g.restore(); };

// ---------- a pintura: um quadro só, dividido em coluna, capitel, viga, cornija e obelisco
const Q = 1024, R = { coluna: [0, 0, 320, 1024], capitel: [328, 0, 328, 224], obelisco: [328, 232, 160, 792], viga: [496, 232, 528, 200], cornija: [664, 0, 360, 224], ouro: [496, 440, 64, 64], pedra: [568, 440, 456, 584] };
function pintar() {
  const c = document.createElement('canvas'); c.width = c.height = Q; const g = c.getContext('2d'), nomes = Object.keys(SINAIS), em = (r, f) => { const [x, y, w, h] = R[r]; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); f(w, h); g.restore(); };
  g.fillStyle = PEDRA; g.fillRect(0, 0, Q, Q); const faixa = (y, h, cor, w = Q) => { g.fillStyle = cor; g.fillRect(0, y, w, h); };
  em('coluna', (w, h) => {
    // de cima para baixo: laços coloridos, sinais em azul e vermelho, folhas de papiro no pé
    [[0, 26, AZUL], [26, 10, CLARO], [36, 26, RUBRO], [62, 10, CLARO], [72, 26, VERDE], [98, 10, OURO]].forEach(([y, a, k]) => faixa(y, a, k));
    for (let i = 0; i < 6; i++) { const y = 176 + i * 104; for (const [j, x] of [.25, .75].entries()) sinal(g, nomes[(i * 3 + j * 5) % nomes.length], w * x, y, 82, [AZUL, RUBRO, VERDE][(i + j) % 3]); faixa(y + 50, 3, ESCURA); }
    g.fillStyle = ESCURA; for (const x of [0, .5]) g.fillRect(w * x, 108, 3, 660); faixa(782, 12, OURO); faixa(794, 8, CLARO);
    for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const x = (i + k * .5) * w / 8, l = w / 16, topo = 812 + k * 70; g.fillStyle = k ? AZUL : VERDE; g.beginPath(); g.moveTo(x - l, h); g.quadraticCurveTo(x - l, topo + 70, x, topo); g.quadraticCurveTo(x + l, topo + 70, x + l, h); g.fill(); g.strokeStyle = CLARO; g.lineWidth = 4; g.stroke(); }
  });
  em('capitel', (w, h) => { faixa(0, h, VERDE); for (let i = 0; i < 17; i++) { const x = i * w / 16; g.fillStyle = [AZUL, CLARO, RUBRO, OURO][i % 4]; g.beginPath(); g.moveTo(x - 9, 0); g.lineTo(x + 9, 0); g.lineTo(x, h * .86); g.fill(); } faixa(0, 16, OURO); faixa(h - 22, 22, RUBRO); });
  em('viga', (w, h) => { faixa(0, h, CLARO); faixa(0, 20, AZUL); faixa(h - 20, 20, RUBRO); for (let i = 0; i < 6; i++) sinal(g, nomes[(i * 3 + 1) % nomes.length], (i + .5) * w / 6, h / 2, 88, [RUBRO, AZUL, VERDE][i % 3]); });
  em('cornija', (w, h) => { for (let i = 0; i < 12; i++) { g.fillStyle = [AZUL, CLARO, RUBRO, CLARO, VERDE, CLARO][i % 6]; g.fillRect(i * w / 12, 0, w / 12 + 1, h); } faixa(0, 34, OURO); faixa(34, 8, TINTA); });
  em('obelisco', (w, h) => { faixa(0, h, '#c39a6a'); for (let i = 0; i < 8; i++) sinal(g, nomes[(i * 5 + 2) % nomes.length], w / 2, 60 + i * 94, 82, '#6d3f22'); g.strokeStyle = '#8c5f38'; g.lineWidth = 5; g.strokeRect(16, 12, w - 32, h - 24); });
  em('ouro', () => faixa(0, 99, OURO)); em('pedra', () => faixa(0, 999, PEDRA));
  // pedra de verdade tem manchas, grãos e tinta gasta
  for (let i = 0; i < 9000; i++) { g.fillStyle = Math.random() < .5 ? '#fff2d010' : '#3a1a1012'; const s = 1 + Math.random() * 4; g.fillRect(Math.random() * Q, Math.random() * Q, s, s); } for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(216,182,131,${.12 + Math.random() * .3})`; g.beginPath(); g.ellipse(Math.random() * Q, Math.random() * Q, 2 + Math.random() * 9, 1 + Math.random() * 5, Math.random() * 3, 0, 7); g.fill(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const porUv = (geo, r, vezes = 1) => { const [x, y, w, h] = R[r], u = geo.attributes.uv; for (let i = 0; i < u.count; i++) { let a = u.getX(i) * vezes; a -= Math.floor(a - (a >= 1 && Math.abs(a - Math.round(a)) < 1e-6 ? 1e-3 : 0)); u.setXY(i, (x + 3 + a * (w - 6)) / Q, 1 - (y + 3 + (1 - u.getY(i)) * (h - 6)) / Q); } return geo; };
function somar(lista) {
  const p = [], n = [], u = []; for (const g0 of lista) { const g = g0.index ? g0.toNonIndexed() : g0; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...g.attributes.uv.array); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); return g;
}
const ALTO = 4.2, VIGA = 1.0;   // a câmera passa por baixo da viga, mesmo com o celular em pé
function forma() {
  const L = [], caixa = (l, a, f, x, y, z, r, vezes) => L.push(porUv(new T.BoxGeometry(l, a, f).translate(x, y, z), r, vezes));
  for (const k of [-1.5, -.5, .5, 1.5]) {
    const x = k * LARGURA, fuste = new T.LatheGeometry([[.205, .16], [.235, .5], [.225, 1.4], [.2, ALTO - .62]].map(q => new T.Vector2(...q)), 14).translate(x, 0, 0), sino = new T.LatheGeometry([[.2, ALTO - .62], [.215, ALTO - .42], [.27, ALTO - .24], [.37, ALTO - .12]].map(q => new T.Vector2(...q)), 14).translate(x, 0, 0);
    L.push(porUv(fuste, 'coluna'), porUv(sino, 'capitel'), porUv(new T.CylinderGeometry(.32, .35, .16, 14).translate(x, .08, 0), 'pedra')); caixa(.52, .12, .52, x, ALTO - .06, 0, 'pedra');
  }
  const l = 3 * LARGURA + .56, y0 = ALTO, y1 = ALTO + VIGA; caixa(l, VIGA, .5, 0, y0 + VIGA / 2, 0, 'pedra');
  // cornija curva para a frente e para trás, como nos templos
  const perfil = [[.25, 0], [.26, .16], [.32, .3], [.46, .42], [.46, .52]], C = perfil.length, p = [], n = [], u = [], I = []; for (const s of [1, -1]) perfil.forEach(([z, a], i) => { for (const e of [-1, 1]) { p.push(e * (l / 2 + (z - .25) * .7), y1 + a, s * z); n.push(0, i > 1 ? -.5 : 0, s); u.push(e < 0 ? 0 : 1, a / .52); } }); for (const s of [0, 1]) for (let i = 0; i < C - 1; i++) { const a = s * C * 2 + i * 2; s ? I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const gc = new T.BufferGeometry(); gc.setAttribute('position', new T.Float32BufferAttribute(p, 3)); gc.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); gc.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); gc.setIndex(I); const gs = gc.toNonIndexed(); L.push(porUv(gs, 'cornija')); caixa(l + .3, .06, .92, 0, y1 + .55, 0, 'ouro'); for (const s of [-1, 1]) L.push(porUv(new T.PlaneGeometry(.62, .5).rotateY(s * Math.PI / 2).translate(s * (l / 2 + .05), y1 + .26, 0), 'pedra'));
  // dois obeliscos com a ponta dourada marcam o lugar de longe
  for (const s of [-1, 1]) { const x = s * 5.15; caixa(1.05, .3, 1.05, x, .13, 0, 'pedra'); L.push(porUv(new T.CylinderGeometry(.27 * 1.414, .43 * 1.414, 6.1, 4, 1).rotateY(Math.PI / 4).translate(x, 3.3, 0).toNonIndexed(), 'obelisco', 4), porUv(new T.ConeGeometry(.27 * 1.414, .62, 4).rotateY(Math.PI / 4).translate(x, 6.66, 0), 'ouro')); }
  const g = somar(L); return g;
}
// o disco do sol com asas, em cima da porta do meio
function asas() {
  const c = document.createElement('canvas'); c.width = 768; c.height = 192; const g = c.getContext('2d'); for (const s of [-1, 1]) { g.save(); g.translate(384, 92); g.scale(s, 1); for (const [r, y, k, cor] of [[360, 62, 13, AZUL], [290, 44, 11, VERDE], [214, 26, 9, RUBRO]]) for (let i = 0; i < k; i++) { const a = i / k; g.fillStyle = i % 2 ? CLARO : cor; g.beginPath(); g.moveTo(40, -16); g.lineTo(r * (1 - a * .62), -34 + y * a * 1.5); g.lineTo(r * (1 - (a + 1 / k) * .62), -34 + y * (a + 1 / k) * 1.5); g.fill(); } g.fillStyle = OURO; g.beginPath(); g.moveTo(40, -30); g.lineTo(366, -44); g.lineTo(372, -26); g.lineTo(40, -6); g.fill(); g.restore(); }
  g.fillStyle = '#c4381a'; g.strokeStyle = OURO; g.lineWidth = 9; g.beginPath(); g.arc(384, 86, 46, 0, 7); g.fill(); g.stroke(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}

export function criarPortal(cena) {
  const corpo = new T.Group(); corpo.visible = false; cena.add(corpo); const pintura = pintar(), por = (g, m, sombra) => { const o = new T.Mesh(g, m); o.frustumCulled = false; o.castShadow = !!sombra; corpo.add(o); return o; };
  const casa = por(forma(), curvar(new T.MeshLambertMaterial({ map: pintura, emissiveMap: pintura, emissive: '#ffffff', emissiveIntensity: .16 }), 'portal'), true); casa.receiveShadow = true;
  const sol = por(new T.PlaneGeometry(3.3, .82).translate(0, ALTO + VIGA + .36, .5), curvar(new T.MeshLambertMaterial({ map: asas(), alphaTest: .4, side: T.DoubleSide, emissive: '#40200c' }), 'portal-sol')); sol.renderOrder = 1;
  // as placas com as respostas: uma textura só, com três faixas
  const W = 768, A = 330, tela = document.createElement('canvas'); tela.width = W; tela.height = 1024; const g = tela.getContext('2d'), mapa = new T.CanvasTexture(tela); mapa.colorSpace = T.SRGBColorSpace; mapa.anisotropy = 8;
  const placas = [0, 1, 2].map(i => { const q = new T.PlaneGeometry(LARGURA - .18, (LARGURA - .18) * A / W).translate((i - 1) * LARGURA, ALTO + VIGA / 2, .27), u = q.attributes.uv; for (let k = 0; k < 4; k++) u.setY(k, 1 - (i * 340 + (1 - u.getY(k)) * A) / 1024); return q; });
  por(somar(placas), curvar(new T.MeshBasicMaterial({ map: mapa }), 'portal-placa'));
  // a luz de cada porta
  const luz = document.createElement('canvas'); luz.width = 8; luz.height = 128; { const q = luz.getContext('2d'), d = q.createLinearGradient(0, 0, 0, 128); d.addColorStop(0, '#fff0'); d.addColorStop(.35, '#ffffff40'); d.addColorStop(1, '#fff'); q.fillStyle = d; q.fillRect(0, 0, 8, 128); } const brilho = new T.CanvasTexture(luz);
  const veus = [0, 1, 2].map(i => { const o = por(new T.PlaneGeometry(LARGURA - .5, 2.6).translate((i - 1) * LARGURA, 1.32, 0), curvar(new T.MeshBasicMaterial({ map: brilho, color: CORES[i], transparent: true, opacity: .2, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false }), 'portal-veu')); o.renderOrder = 4; return o; });
  let portas = null, certa = -1, escolha = -1, ativa = -1;
  function escrever() {
    g.clearRect(0, 0, W, 1024); portas.forEach((t, i) => {
      const y = i * 340, revelou = escolha >= 0, boa = revelou && i === certa, ma = revelou && i === escolha && !boa; g.save(); g.translate(0, y); g.fillStyle = revelou && !boa ? '#54423a' : CORES[i]; g.fillRect(0, 0, W, A); g.strokeStyle = boa ? '#fff3c9' : ativa === i && !revelou ? '#ffe3a0' : OURO; g.lineWidth = boa || ativa === i && !revelou ? 30 : 16; g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, W - g.lineWidth, A - g.lineWidth);
      const L = t.split(' '), linhas = []; for (const p of L) { const u = linhas.length - 1; if (u >= 0 && (linhas[u] + ' ' + p).length <= Math.max(11, Math.ceil(t.length / 2) + 1) && linhas.length <= 2) linhas[u] += ' ' + p; else linhas.push(p); } let z = linhas.length > 2 ? 92 : linhas.length > 1 ? 124 : 158; g.font = `800 ${z}px Titulo,sans-serif`; const largo = Math.max(...linhas.map(x => g.measureText(x).width)), cabe = W - 76 - (revelou && (boa || ma) ? 96 : 0); if (largo > cabe) z *= cabe / largo; g.font = `800 ${z}px Titulo,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = revelou && !boa ? '#d9c8b4' : '#fff8e6'; const cx = W / 2 + (boa || ma ? 44 : 0); linhas.forEach((x, k) => g.fillText(x, cx, A / 2 + 6 + (k - (linhas.length - 1) / 2) * z * 1.02));
      if (boa || ma) { g.strokeStyle = boa ? '#fff3c9' : '#e9a48c'; g.lineWidth = 22; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (boa) { g.moveTo(44, A / 2 + 6); g.lineTo(70, A / 2 + 34); g.lineTo(118, A / 2 - 34); } else { g.moveTo(50, A / 2 - 30); g.lineTo(108, A / 2 + 30); g.moveTo(108, A / 2 - 30); g.lineTo(50, A / 2 + 30); } g.stroke(); } g.restore();
    }); mapa.needsUpdate = true;
  }
  return {
    corpo, get d() { return -corpo.position.z; },
    // põe o portal no lugar da próxima pergunta
    por(d, q) { corpo.position.set(0, 0, -d); portas = q.portas; certa = q.certa; escolha = ativa = -1; corpo.visible = true; escrever(); },
    esconder() { corpo.visible = false; portas = null; },
    escolher(i) { if (i === ativa || escolha >= 0) return; ativa = i; escrever(); },
    revelar(i) { escolha = i; escrever(); },
    atualizar(real, t, d) {
      if (!portas) return; const falta = this.d - d; corpo.visible = falta < 112 && falta > -9; casa.castShadow = falta < 36;
      veus.forEach((v, i) => { const alvo = escolha >= 0 ? i === certa ? .95 : .05 : ativa === i ? .62 + .12 * Math.sin(t * 5) : .2; v.material.opacity += (alvo - v.material.opacity) * (1 - Math.exp(-real * 8)); });
    }
  };
}
