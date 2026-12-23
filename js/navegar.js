// A viagem de canoa da Jornada 7: o rio, as passagens entre as pedras escondidas e a aldeia vizinha
// O desenho da água é o que os canoeiros leem de verdade: a ponta do V para longe é passagem; a ponta do V para quem chega é pedra.
import * as T from '../vendor/three.min.js';
import { peca, altura, rioZ, suave } from './mundo.js';
import { montarCanoa, criarRemo } from './canoa.js';
import { pessoa } from './figuras.js';
import { mancha } from './texturas.js';
import { malha } from './parada.js';
import { rocha } from './gente.js';
import { som } from './som.js';

// s: metros desde a partida; boa: o meio da passagem; pedras: o meio de cada pedra escondida (negativo é a esquerda de quem rema)
export const PASSAGENS = [{ s: 27, boa: 2.7, pedras: [-2.4], altas: [.45, 5] }, { s: 51, boa: -2.9, pedras: [2.2] }, { s: 75, boa: .3, pedras: [-3.7, 4.1] }], CHEGADA = 97, LARGURA = 5.4, VAO = 1.65;

// espuma: riscos brancos que correm com a água
function texturaDeEspuma() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d'); for (let i = 0; i < 260; i++) { const x = Math.random() * 64, k = 1 - Math.abs(x / 32 - 1), y = Math.random() * 256, h = 8 + Math.random() * 34; g.globalAlpha = (.15 + .6 * Math.random()) * k; g.fillStyle = '#fff'; for (const d of [0, -256]) { g.beginPath(); g.ellipse(x, y + d, 1 + Math.random() * 3.2, h / 2, 0, 0, 7); g.fill(); } }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return t;
}
export function criarViagem(cena, mundo, { pintar, tinta = 0, faixa = 0, sentido = 1, espelho = 1 }) {
  const G = new T.Group(), d = sentido, x0 = -50 * d, nivel = () => mundo.rio.position.y, X = s => x0 + d * s, curva = x => (rioZ(x + .5) - rioZ(x - .5)), onde = (s, l, h = 0) => new T.Vector3(X(s), h, rioZ(X(s)) + d * l), gates = PASSAGENS.map(p => ({ ...p, boa: p.boa * espelho, pedras: p.pedras.map(l => l * espelho), altas: (p.altas || []).map(l => l * espelho), lida: null })); cena.add(G);
  const agua = new T.Group(), esp = texturaDeEspuma(), mEsp = new T.MeshBasicMaterial({ map: esp, transparent: true, depthWrite: false, side: T.DoubleSide }), mCalma = new T.MeshBasicMaterial({ color: '#123f50', transparent: true, opacity: .55, depthWrite: false, side: T.DoubleSide, vertexColors: true }), mPedra = new T.MeshBasicMaterial({ map: mancha('30,22,18', .35), transparent: true, opacity: .8, depthWrite: false }); G.add(agua);
  const poe = (geo, mat, ordem) => { const m = new T.Mesh(geo, mat); m.renderOrder = ordem; m.frustumCulled = false; agua.add(m); return m; };
  // uma faixa de espuma que acompanha uma lista de pontos [s, l, largura]
  const risco = L => { const pos = [], uv = [], ix = []; L.forEach(([s, l, w], i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], ds = b[0] - a[0], dl = b[1] - a[1], n = Math.hypot(ds, dl) || 1; for (const k of [-1, 1]) { const p = onde(s - k * dl / n * w / 2, l + k * ds / n * w / 2); pos.push(p.x, .03, p.z); uv.push((k + 1) / 2, -s * .22); } if (i) { const q = i * 2; ix.push(q - 2, q - 1, q, q, q - 1, q + 1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix); poe(g, mEsp, 3); };
  const reta = (a, b, w1, w2, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, w1 + (w2 - w1) * k]; });
  const R = [], pedrinhas = []; for (const g of gates) {
    const { s, boa } = g; for (const k of [-1, 1]) risco(reta([s - 1, boa + k * 2.15], [s + 7.5, boa + k * .12], .95, .5));
    { const p = [], cor = [], n = 10; for (let i = 0; i <= n; i++) { const k = i / n, a = .1 + .9 * suave(0, .35, k) * (1 - .5 * k); cor.push(1, 1, 1, a, 1, 1, 1, a); const w = 1.75 * (1 - k) + .04; for (const q of [-1, 1]) { const v = onde(s - 1 + 8.2 * k, boa + q * w); p.push(v.x, .02, v.z); } } const ix = []; for (let i = 0; i < n; i++) { const q = i * 2; ix.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); } const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); geo.setAttribute('color', new T.BufferAttribute(new Float32Array(cor), 4)); geo.setIndex(ix); poe(geo, mCalma, 2); }
    for (const r of g.pedras) { for (const k of [-1, 1]) risco(reta([s - 2.6, r + k * .12], [s + 5.4, r + k * 2.25], 1, .8)); risco(reta([s + .6, r], [s + 2.6, r], .8, 1.3)); const v = onde(s - .3, r), m = poe(new T.PlaneGeometry(3.4, 2.1).rotateX(-Math.PI / 2), mPedra, 2); m.position.set(v.x, .015, v.z); }
    for (const l of g.altas) R.push({ s, l, r: .55 }); R.push({ s: s + .5, l: -6.9, r: .8 }, { s: s - .4, l: 7, r: .8 });
  }
  R.forEach((p, i) => { const v = onde(p.s, p.l); pedrinhas.push(rocha([v.x, -.12, v.z], [p.r * 1.15, p.r * .85, p.r], ['#7f7468', '#8f8274', '#6d645b'][i % 3], i + 3, { r: [0, i * 1.7, 0] })); }); agua.add(malha(pedrinhas));
  // a canoa, com duas pessoas do povo remando
  const canoa = montarCanoa({ tinta, faixa, pintar }), gente = [pessoa({ pose: 'banco', tom: 2, roupa: '#a5562d', cabelo: 'curto' }), pessoa({ pose: 'banco', tom: 0, roupa: '#c08a3a', cabelo: 'trancas' })], remos = [criarRemo(), criarRemo()]; canoa.rotation.order = 'YXZ'; G.add(canoa); [[0, .82], [1, -1.12]].forEach(([i, z]) => { gente[i].position.set(0, -.5, z); canoa.add(gente[i]); remos[i].position.set(i ? -.5 : .5, .62, z + .42); remos[i].rotation.order = 'ZXY'; canoa.add(remos[i]); });
  // a aldeia vizinha, na outra ponta do rio
  { const L = []; [[7, 13.5, 1], [13, 17, .9], [16, 12, .8], [22, 16, 1]].forEach(([s, l, k], i) => { const x = X(CHEGADA + s), z = rioZ(x) + l, y = altura(x, z); mundo.capinar(x, z, 3); mundo.podar(x, z, 5); L.push(peca(new T.CylinderGeometry(1.5 * k, 1.6 * k, 1.9, 22), ['#b9774a', '#c98a55'][i % 2], { p: [x, y + .8, z], tex: 'terra', liso: true }), peca(new T.ConeGeometry(2.5 * k, 2, 24, 3), '#d3ad62', { p: [x, y + 2.6, z], tex: 'palha', liso: true }), peca(new T.BoxGeometry(.9, 1.35, .3), '#2c1712', { p: [x - d * .75, y + .62, z - 1.35 * k], r: [0, d * .5, 0] })); }); G.add(malha(L)); for (const [s, l, cfg] of [[4.5, 11.2, { tom: 1, roupa: '#7d8f4a', cabelo: 'curto' }], [6, 10.8, { tom: 2, roupa: '#a5341a', cabelo: 'trancas' }]]) { const x = X(CHEGADA + s), z = rioZ(x) + l, g = pessoa({ pose: 'em pe', ...cfg }); g.position.set(x, altura(x, z), z); g.rotation.y = -d * Math.PI / 2; G.add(g); } }
  const fumos = Array.from({ length: 7 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('235,228,220'), transparent: true, depthWrite: false })); s.renderOrder = 2; s.userData.v = i / 7; G.add(s); return s; }), fx = X(CHEGADA + 10), fz = rioZ(fx) + 12, fy = altura(fx, fz);

  const V = { s: 0, l: 0, v: 0, vl: 0, giro: 0, tremor: 0, gates, lidas: 0, fim: false, grupo: G, canoa, porto: { x: X(CHEGADA + 3), z: rioZ(X(CHEGADA + 3)) + 9.6 }, aoLer: null, aoAvisar: null, aoChegar: null,
    // lateral e força vêm dos controles; anda é falso enquanto há um painel aberto
    mover(dt, lateral, forca, anda, calma) {
      const g = gates.find(q => q.lida === null), falta = g ? g.s - V.s : 99, perto = falta < 15 && falta > 2, solta = anda && !V.fim; if (g && falta < 16 && !g.aviso && solta) { g.aviso = true; V.aoAvisar?.(gates.indexOf(g)); }
      const alvo = solta ? (perto ? 1.75 : 2.5) + (forca > 0 ? .9 : .9 * forca) * Math.abs(forca) : 0; V.v += (alvo - V.v) * Math.min(1, dt * 1.5); V.vl += ((solta ? lateral * 2.9 + .35 * Math.sin(V.s * .13) : 0) - V.vl) * Math.min(1, dt * 3);
      for (const p of R) if (Math.abs(p.s - V.s) < p.r + 2.3 && Math.abs(p.l - V.l) < p.r + .6) { V.vl = Math.sign(V.l - p.l || 1) * 1.8; V.v *= 1 - Math.min(1, dt * 2); }
      V.s += V.v * dt; V.l = Math.max(-LARGURA, Math.min(LARGURA, V.l + V.vl * dt)); if (Math.abs(V.l) === LARGURA) V.vl = 0;
      if (g && V.s >= g.s) { g.lida = Math.abs(V.l - g.boa) < VAO; if (g.lida) V.lidas++; else { V.v *= .2; V.tremor = 1; som.bater(); } V.aoLer?.(gates.indexOf(g), g.lida); }
      if (!V.fim && V.s >= CHEGADA) { V.fim = true; V.aoChegar?.(); } V.tremor = Math.max(0, V.tremor - dt * 1.4);
      const o = calma ? .2 : 1, t = performance.now() / 1000, x = X(V.s), a = Math.atan(curva(x)) + Math.atan2(V.vl, 5); V.giro += (a - V.giro) * Math.min(1, dt * 4); const p = onde(V.s, V.l), y = nivel(); canoa.position.set(p.x, y + .25 + .025 * o * Math.sin(t * 1.5), p.z); canoa.rotation.set(.02 * o * Math.sin(t * 1.2) - .06 * V.tremor * o, d * Math.PI / 2 - V.giro, .03 * o * Math.sin(t * 1.05) + V.vl * .02 + .16 * V.tremor * Math.sin(t * 22) * o); return { x: p.x, z: p.z, y: y + 1.3 };
    },
    camera(cam, dt, t, calma) { const k = innerWidth < innerHeight ? 1.2 : 1, p = onde(V.s - 5.2 * k, V.l * .9), a = Math.atan(curva(X(V.s))) * .8 + V.vl * .012; cam.position.set(p.x, nivel() + 3.15 * k + .03 * (calma ? 0 : 1) * Math.sin(t * 1.2), p.z); cam.rotation.set(-.3, -d * Math.PI / 2 - a, 0); },
    atualizar(dt, t, calma) {
      agua.position.y = nivel(); esp.offset.y = (esp.offset.y + dt * .5) % 1; mEsp.opacity = .92 + .08 * Math.sin(t * 5); const f = t * (1.6 + V.v * .55), rema = V.v > .4; remos.forEach((r, i) => { const a = f + i * 3.14, l = i ? -1 : 1; r.rotation.set(rema ? .55 * Math.sin(a) : .1, 0, l * .16); r.position.y = .62 + (rema ? .22 * Math.max(0, Math.cos(a)) * (Math.cos(a) > 0 ? 1 : 0) : .1); const n = Math.floor(a / 6.2832); if (rema && r.userData.n !== n) { r.userData.n = n; som.remo(); } }); if (!calma) gente.forEach((g, i) => { g.rotation.x = rema ? .07 * Math.sin(f + i * 3.14) : 0; });
      fumos.forEach(s => { const v = s.userData.v = (s.userData.v + dt * .07) % 1; s.position.set(fx + v * v * 3, fy + 1 + v * 9, fz - v * 1.5); s.scale.setScalar(.9 + v * 4); s.material.opacity = .42 * suave(0, .15, v) * (1 - v); });
    },
    sair() { cena.remove(G); G.traverse(m => { m.geometry?.dispose?.(); }); }
  }; return V;
}
