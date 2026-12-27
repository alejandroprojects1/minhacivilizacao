// Pegadas pequenas no chão: elas aparecem conforme a dupla se aproxima e levam até a menina
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';

// um pé descalço: calcanhar, planta e cinco dedos
function pe() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 192; const g = c.getContext('2d'), h = g.createRadialGradient(0, 0, 8, 0, 0, 62); h.addColorStop(0, 'rgba(255,214,120,.95)'); h.addColorStop(.55, 'rgba(255,190,80,.6)'); h.addColorStop(1, 'rgba(255,180,60,0)'); g.save(); g.translate(64, 96); g.scale(1, 1.5); g.fillStyle = h; g.fillRect(-64, -64, 128, 128); g.restore();
  g.translate(29, 26); g.scale(1.1, 1.1); g.fillStyle = '#4a1b0c'; g.beginPath(); g.ellipse(31, 98, 13, 17, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(20, 96); g.bezierCurveTo(18, 74, 12, 60, 14, 46); g.bezierCurveTo(16, 32, 46, 30, 50, 46); g.bezierCurveTo(52, 60, 40, 76, 42, 96); g.closePath(); g.fill();
  [[17, 24, 6.8], [28, 17, 5], [37, 18, 4.6], [45, 23, 4.2], [51, 30, 3.8]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r * .9, r * 1.15, 0, 0, 7); g.fill(); }); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
// trechos: listas de pontos do caminho; cada parada tem o seu trecho
export function criarPegadas(cena, trechos) {
  const mapa = pe(), L = trechos.map(t => {
    const c = new T.CatmullRomCurve3(t.map(([x, z]) => new T.Vector3(x, 0, z))), n = Math.max(3, Math.round(c.getLength() / .56)), P = [], v = new T.Vector3(); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, v); const d = c.getTangentAt(i / n), l = i % 2 ? 1 : -1; P.push({ x: v.x - d.z * .13 * l, z: v.z + d.x * .13 * l, giro: Math.atan2(-d.x, -d.z), l, k: 0 }); }
    const m = new T.InstancedMesh(new T.PlaneGeometry(.4, .6).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mapa, transparent: true, toneMapped: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, fog: false }), P.length); m.frustumCulled = false; m.renderOrder = 3; m.visible = false; cena.add(m); return { m, P };
  }); const o = new T.Object3D(); let atual = -1;
  return {
    mostrar(i) { atual = i; L.forEach((t, j) => { t.m.visible = i >= 0 && j <= i; }); }, atual: () => atual,
    // distância até o trecho de agora, e o ponto um pouco adiante de quem anda
    distancia(j) { return atual < 0 ? 0 : Math.min(...L[atual].P.map(p => Math.hypot(p.x - j.x, p.z - j.z))); },
    adiante(j) { const P = L[atual].P; let m = 0, d = 1e9; P.forEach((p, i) => { const q = Math.hypot(p.x - j.x, p.z - j.z); if (q < d) { d = q; m = i; } }); const p = P[Math.min(P.length - 1, m + 8)]; return { x: p.x, z: p.z }; },
    quadro(dt, t, j) { if (atual < 0) return; L.forEach((q, i) => { if (!q.m.visible) return; const velho = i < atual; q.P.forEach((p, n) => { const perto = Math.hypot(p.x - j.x, p.z - j.z) < 8.5 || n < 6; p.k += ((perto || p.k > .5 ? velho ? .55 : 1 : 0) - p.k) * Math.min(1, dt * 5); const s = p.k * (velho ? 1 : 1 + .1 * Math.sin(t * 5 - n * .7)); o.position.set(p.x, altura(p.x, p.z) + .035, p.z); o.rotation.set(0, p.giro, 0); o.scale.set(s * p.l, 1, s); o.updateMatrix(); q.m.setMatrixAt(n, o.matrix); }); q.m.material.opacity = velho ? .28 : .95; q.m.instanceMatrix.needsUpdate = true; }); }
  };
}
