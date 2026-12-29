// As pedras de luz da Jornada 5: um círculo de pedras onde figuras luminosas mostram como cada povo se reunia
import * as T from '../vendor/three.min.js';
import { peca, juntar, haste, bola, altura } from './mundo.js';
import { malha } from './parada.js';
import { rocha, couroNoChao } from './gente.js';

const TAU = Math.PI * 2, N = 30, RAIO = 6, CENTRO = { x: 0, z: -1.6 }, P = (x, z, y = 0) => [x, altura(x, z) + y, z];
export const CIRCULO = { centro: CENTRO, raio: RAIO, fogo: { x: .7, z: 6.2 }, anciao: { x: -1.25, z: 5.7 }, inicio: { x: .1, z: 9.3 } };
const ANG = { egito: .8, roma: 2.35, atenas: -2.35, tupinamba: -.8 };   // de que lado do círculo fica cada pedra
export const PEDRAS = Object.fromEntries(Object.entries(ANG).map(([k, a]) => [k, { a, x: CENTRO.x + Math.sin(a) * RAIO, z: CENTRO.z + Math.cos(a) * RAIO }]));

// ---------- como as pessoas ficam em cada reunião: [x, z, altura, postura, papel]. Quem olha está no lado +z.
// papel: 2 decide, 1 participa ou escuta, 0 ficou de fora
const arco = (n, r, de, ate, f, x0 = 0, z0 = 0) => Array.from({ length: n }, (_, i) => { const a = n > 1 ? de + (ate - de) * i / (n - 1) : (de + ate) / 2; return f(x0 + Math.sin(a) * r, z0 + Math.cos(a) * r, a, i); });
const FORMAS = {
  egito: () => [[0, -2.7, 1.3, 'sentado', 2], [-1.35, -2.2, 0, 'pe', 1], [1.35, -2.2, 0, 'pe', 1], ...Array.from({ length: 27 }, (_, i) => { const l = Math.floor(i / 7), n = l === 3 ? 6 : 7, k = i - l * 7; return [(k - (n - 1) / 2) * .92, -.5 + l * 1.05, 0, 'sentado', 1]; })],
  roma: () => [...arco(5, 2.1, Math.PI - 1.15, Math.PI + 1.15, (x, z) => [x, z, .34, 'sentado', 2], 0, -.6), ...arco(4, 2.9, Math.PI - .75, Math.PI + .75, (x, z) => [x, z, .72, 'sentado', 2], 0, -.6), ...arco(10, 3.9, -1.25, 1.25, (x, z) => [x, z, 0, 'pe', 0], 0, -.7), ...arco(11, 4.75, -1.15, 1.15, (x, z) => [x, z, 0, 'pe', 0], 0, -.7)],
  // cidadãos no meio; mulheres à esquerda, pessoas escravizadas à direita e estrangeiros de costas para quem olha
  atenas: () => [[0, -3, .62, 'pe', 2], ...arco(5, 1.7, -1.1, 1.1, (x, z) => [x, z, 0, 'pe', 2], 0, -2.2), ...arco(6, 2.6, -1.05, 1.05, (x, z) => [x, z, 0, 'pe', 2], 0, -2.2), ...arco(7, 3.5, -.95, .95, (x, z) => [x, z, 0, 'pe', 2], 0, -2.2), ...arco(4, 5.2, -1.62, -1.08, (x, z) => [x, z, 0, 'pe', 0], 0, -1.6), ...arco(3, 5.5, -.2, .2, (x, z) => [x, z, 0, 'pe', 0], 0, -1.6), ...arco(4, 5.2, 1.08, 1.62, (x, z) => [x, z, 0, 'pe', 0], 0, -1.6)],
  tupinamba: () => [...arco(9, 1.65, .35, TAU - .35, (x, z) => [x, z, 0, 'sentado', 2]), [0, 1.75, 0, 'pe', 2], ...arco(20, 3.7, .12, TAU - .19, (x, z, a, i) => [x, z, 0, i % 3 ? 'sentado' : 'pe', 1])],
  conselho: () => [...arco(9, 1.65, .35, TAU - .35, (x, z) => [x, z, 0, 'sentado', 2]), [0, 1.75, 0, 'pe', 2], ...arco(20, 3.7, .12, TAU - .19, (x, z, a, i) => [x, z, 0, i % 3 ? 'sentado' : 'pe', 1])],
  // dezoito pessoas de um lado e doze do outro
  assembleia: () => [...[[4, 1.8], [6, 2.9], [8, 4]].flatMap(([n, r]) => arco(n, r, -2.75, -.4, (x, z) => [x, z, 0, 'pe', 2])), ...[[3, 1.8], [4, 2.9], [5, 4]].flatMap(([n, r]) => arco(n, r, .6, 2.5, (x, z) => [x, z, 0, 'pe', 2]))],
  lideranca: () => [[0, -1.9, .3, 'pe', 2], ...arco(7, 1.9, -1.2, 1.2, (x, z) => [x, z, 0, 'sentado', 1], 0, -1.7), ...arco(9, 3, -1.25, 1.25, (x, z) => [x, z, 0, 'sentado', 1], 0, -1.7), ...arco(13, 4.2, -1.3, 1.3, (x, z) => [x, z, 0, 'pe', 1], 0, -1.7)]
};
// para onde cada reunião está voltada
const FOCO = { egito: [0, -2.7], roma: [0, -.4], atenas: [0, -3], tupinamba: [0, 0], conselho: [0, 0], assembleia: [0, 0], lideranca: [0, -1.9] };

// ---------- figuras feitas de luz: contorno claro e miolo quase transparente
const VERT = `varying float vB;varying float vY;varying vec3 vC;uniform vec3 uCor;void main(){vec4 q=vec4(position,1.);vec3 n=normal;vC=uCor;
#ifdef USE_INSTANCING
q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
#endif
#ifdef USE_INSTANCING_COLOR
vC=instanceColor;
#endif
vec4 p=modelViewMatrix*q;vB=1.-abs(dot(normalize(normalMatrix*n),normalize(-p.xyz)));vY=position.y;gl_Position=projectionMatrix*p;}`;
const FRAG = `varying float vB;varying float vY;varying vec3 vC;uniform float uA,uT;void main(){float f=.34+.95*pow(vB,1.5);float r=.93+.07*sin(uT*3.+vY*9.);float a=clamp(f,0.,1.)*uA*r;gl_FragColor=vec4(vC*(.55+.75*f)*r,a);
#include <colorspace_fragment>
}`;
const luz = cor => new T.ShaderMaterial({ transparent: true, depthWrite: true, uniforms: { uCor: { value: new T.Color(cor) }, uA: { value: 0 }, uT: { value: 0 } }, vertexShader: VERT, fragmentShader: FRAG });
const torno = (pts, n = 14) => new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), n);
function figura(postura) {
  const h = (a, b, r1, r2) => haste(a, b, r1, r2, '#fff', 6), L = postura === 'sentado'
    ? [peca(torno([[.02, .08], [.15, .1], [.145, .3], [.17, .5], [.185, .58], [.08, .67], [.052, .74]]), '#fff', { s: [1.12, 1, .74] }), peca(new T.SphereGeometry(.17, 12, 8), '#fff', { p: [0, .13, 0], s: [1.25, .75, 1] }), bola([0, .86, .01], .112, '#fff', [.9, 1.12, 1], 1), ...[1, -1].flatMap(l => [h([l * .12, .13, .02], [l * .33, .12, .24], .085, .065), h([l * .33, .11, .24], [l * -.03, .06, .32], .06, .045), h([l * .2, .57, 0], [l * .27, .32, .06], .045, .036), h([l * .27, .32, .06], [l * .24, .2, .24], .036, .03)])]
    : [peca(torno([[.02, .3], [.2, .31], [.18, .6], [.145, .88], [.15, 1.06], [.19, 1.3], [.08, 1.4], [.052, 1.47]]), '#fff', { s: [1.14, 1, .72] }), ...[1, -1].map(l => h([l * .09, .02, .01], [l * .09, .5, 0], .045, .07)), ...[1, -1].map(l => bola([l * .09, .035, .06], .06, '#fff', [.8, .6, 1.6], 0)), bola([0, 1.6, .01], .115, '#fff', [.9, 1.14, 1], 1), h([-.21, 1.31, 0], [-.27, 1.03, .01], .046, .037), h([-.27, 1.03, .01], [-.25, .76, .09], .036, .03), ...(postura === 'braco' ? [h([.2, 1.31, 0], [.32, 1.56, .03], .046, .037), h([.32, 1.56, .03], [.27, 1.9, .07], .036, .03), bola([.268, 1.95, .075], .042, '#fff', [1, 1.3, .7], 0)] : [h([.21, 1.31, 0], [.27, 1.03, .01], .046, .037), h([.27, 1.03, .01], [.25, .76, .09], .036, .03)])];
  const g = juntar(L); for (const k of Object.keys(g.attributes)) if (!/position|normal/.test(k)) g.deleteAttribute(k); return g;
}
const caixa = (l, a, c, p, r = 0) => peca(new T.BoxGeometry(l, a, c), '#fff', { p, r: [0, r, 0] });
// o que sustenta cada reunião: trono, degraus, tribuna e fogo
const APOIO = {
  egito: () => [caixa(2.7, .34, 2.1, [0, .17, -2.75]), caixa(2, .34, 1.6, [0, .51, -2.8]), caixa(1.3, .42, 1.1, [0, .89, -2.8]), caixa(.8, 1.1, .12, [0, 1.6, -3.2]), caixa(.1, .3, .7, [-.42, 1.22, -2.75]), caixa(.1, .3, .7, [.42, 1.22, -2.75])],
  roma: () => [[2.1, .34], [2.9, .72]].flatMap(([r, h]) => Array.from({ length: 9 }, (_, i) => { const a = Math.PI - 1.3 + 2.6 * i / 8; return caixa(r * .34, h, .62, [Math.sin(a) * r, h / 2, -.6 + Math.cos(a) * r], a); })),
  atenas: () => [caixa(1.7, .3, 1.2, [0, .15, -3]), caixa(1.2, .32, .85, [0, .46, -3.05])],
  tupinamba: () => [peca(torno([[.02, 0], [.3, .05], [.2, .35], [.02, .9]], 9), '#fff')], conselho: () => [peca(torno([[.02, 0], [.3, .05], [.2, .35], [.02, .9]], 9), '#fff')],
  assembleia: () => [], lideranca: () => [peca(new T.CylinderGeometry(.75, .85, .3, 12), '#fff', { p: [0, .15, -1.9] })]
};
// ---------- sinal gravado em cada pedra
const SINAL = {
  egito: 'M64 26l44 72H20z M64 26v72', roma: 'M22 98h84M28 88h72M36 86V48M54 86V48M74 86V48M92 86V48M24 44h80L64 22z', atenas: 'M46 104V58M58 104V30M70 104V26M82 104V34M46 58q-10 8-8 22t16 24M94 104V56q0-8-6-8t-6 8M46 104h48', tupinamba: 'M64 64m-34 0a34 34 0 1 0 68 0a34 34 0 1 0-68 0'
};
function sinal(id) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.scale(2, 2); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; g.shadowColor = '#fff'; g.shadowBlur = 10;
  if (id === 'tupinamba') for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(64 + 34 * Math.cos(i * TAU / 9), 64 + 34 * Math.sin(i * TAU / 9), 6.5, 0, 7); g.fill(); } else g.stroke(new Path2D(SINAL[id])); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}

// a luz que passa de pessoa em pessoa: um pedido, uma ordem ou a palavra
function brilhar() { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, '#ffffff'); r.addColorStop(.22, 'rgba(255,240,200,.95)'); r.addColorStop(.5, 'rgba(255,190,90,.35)'); r.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.renderOrder = 7; s.scale.setScalar(.62); s.visible = false; return s; }

const CORES = [new T.Color('#8f7fc0'), new T.Color('#8fc3ff'), new T.Color('#ffc14d')], IGUAL = new T.Color('#a9cfff');
export function criarVisoes(cena, mundo) {
  const grupo = new T.Group(), M = Object.fromEntries(['pe', 'braco', 'sentado'].map(k => { const m = new T.InstancedMesh(figura(k), luz('#fff'), N); m.frustumCulled = false; m.renderOrder = 5; for (let i = 0; i < N; i++) m.setColorAt(i, IGUAL); grupo.add(m); return [k, m]; })), base = new T.Group(); grupo.add(base); cena.add(grupo); grupo.visible = false;
  const pes = Array.from({ length: N }, (_, i) => ({ x: Math.sin(i * 2.4) * 4, z: CENTRO.z + Math.cos(i * 2.4) * 4, h: 0, g: 0, de: null, ate: null, postura: 'pe', papel: 1, cor: IGUAL.clone() })), o = new T.Object3D(), zero = new T.Matrix4().makeScale(0, 0, 0), mats = [...Object.values(M).map(m => m.material)];
  // pedras em pé, com o sinal voltado para dentro do círculo e para quem chega
  const L = [], sinais = {}, brasoes = []; for (const [k, p] of Object.entries(PEDRAS)) {
    L.push(rocha(P(p.x, p.z, .78), [.5, 1.12, .34], '#8f8478', 7 + Object.keys(sinais).length * 3, { r: [0, p.a, 0] })); for (let i = 0; i < 5; i++) L.push(rocha(P(p.x + Math.cos(i * 1.3) * .62, p.z + Math.sin(i * 1.3) * .62, .04), [.18, .13, .15], ['#a39a8c', '#7f766b'][i % 2], i + 4)); mundo.obstaculos.push({ x: p.x, z: p.z, r: .6 }); mundo.capinar(p.x, p.z, 1.3);
    const m = new T.MeshBasicMaterial({ map: sinal(k), color: '#ffd27a', transparent: true, depthWrite: false, blending: T.AdditiveBlending }), D = new T.Group(); D.position.set(...P(p.x, p.z, .98)); D.rotation.y = p.a; for (const l of [1, -1]) { const q = new T.Mesh(new T.PlaneGeometry(.78, .78), m); q.position.z = l * .4; if (l < 0) q.rotation.y = Math.PI; q.renderOrder = 4; D.add(q); } cena.add(D); brasoes.push(D); sinais[k] = m;
  }
  for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; if (Object.values(PEDRAS).some(p => Math.hypot(CENTRO.x + Math.sin(a) * RAIO - p.x, CENTRO.z + Math.cos(a) * RAIO - p.z) < 1.1) || Math.cos(a) > .9) continue; L.push(rocha(P(CENTRO.x + Math.sin(a) * RAIO, CENTRO.z + Math.cos(a) * RAIO, .08), [.26, .2, .22], ['#a39a8c', '#7f766b', '#b5aa9a'][i % 3], i + 1)); }
  const A = CIRCULO.anciao; L.push(rocha(P(A.x - .04, A.z - .13, .16), [.44, .3, .36], '#a08a78', 12), couroNoChao(P(A.x - .03, A.z - .09, .47), .24, '#8a5630', 3)); const pedras = malha(L); cena.add(pedras); mundo.capinar(CENTRO.x, CENTRO.z, 5.4);
  const aro = new T.Mesh(new T.RingGeometry(5.1, 5.2, 72).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, depthWrite: false })); aro.position.set(CENTRO.x, altura(CENTRO.x, CENTRO.z) + .1, CENTRO.z); aro.renderOrder = 3; cena.add(aro);
  let k = 1, brilho = 0, alvo = 0, forma = null, giro = 0; const recado = brilhar(), rasto = [brilhar(), brilhar(), brilhar()]; cena.add(recado, ...rasto);
  const cabeca = (i, alto = .28) => { const p = pes[i].ate; return [p.x, altura(p.x, p.z) + p.h + (pes[i].postura === 'sentado' ? .98 : 1.75) + alto, p.z]; };
  const v = {
    luzes: [grupo, ...brasoes],
    pedras, vistas: new Set(),
    // reúne as figuras na forma pedida, voltada para o ângulo "a"
    formar(id, a) {
      if (forma !== id) { base.children.forEach(m => m.geometry.dispose()); base.clear(); const Q = APOIO[id](); if (Q.length) { const g = juntar(Q); for (const q of Object.keys(g.attributes)) if (!/position|normal/.test(q)) g.deleteAttribute(q); const m = new T.Mesh(g, luz('#d9b87a')); m.renderOrder = 4; base.add(m); } }
      forma = id; giro = a; base.position.set(CENTRO.x, altura(CENTRO.x, CENTRO.z), CENTRO.z); base.rotation.y = a; const c = Math.cos(a), s = Math.sin(a), mundoDe = (x, z) => [CENTRO.x + x * c + z * s, CENTRO.z - x * s + z * c], [fx, fz] = mundoDe(...FOCO[id]); grupo.visible = true; alvo = 1; k = 0;
      FORMAS[id]().slice(0, N).forEach(([x, z, h, postura, papel], i) => { const [X, Z] = mundoDe(x, z), p = pes[i], deTras = Math.hypot(X - fx, Z - fz) < .2; p.de = { x: p.x, z: p.z, h: p.h }; p.ate = { x: X, z: Z, h, g: deTras ? a : Math.atan2(fx - X, fz - Z) }; p.postura = postura; p.papel = papel; p.revela = false; }); v.palavra(null);
    },
    // acende em dourado quem decide: todos ou só os da lista
    revelar(quais = null) { pes.forEach((p, i) => { if (!quais || quais.includes(i)) p.revela = true; }); },
    postura(quais, qual) { quais.forEach(i => { pes[i].postura = qual; }); },
    // pontos no cenário: acima da cabeça de alguém e no meio de um grupo
    cabeca, meio(quais, alto = .5) { const L = quais.map(i => cabeca(i, alto)); return [0, 1, 2].map(e => L.reduce((n, q) => n + q[e], 0) / L.length); },
    // a luz fica com alguém ou some
    palavra(i) { recado.visible = i !== null; rasto.forEach(r => { r.visible = false; }); if (i !== null) recado.position.set(...cabeca(i)); },
    // e passa de uma pessoa a outra, em arco
    levar(i, j, ms = 620) {
      const a = cabeca(i), b = cabeca(j), alto = .35 + Math.hypot(a[0] - b[0], a[2] - b[2]) * .16, em = (s, q) => s.position.set(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + alto * 4 * q * (1 - q), a[2] + (b[2] - a[2]) * q); recado.visible = true;
      return new Promise(ok => { const t0 = performance.now(), q = () => { const t = Math.min(1, (performance.now() - t0) / ms), e = t * t * (3 - 2 * t); em(recado, e); rasto.forEach((r, n) => { r.visible = t < 1; r.scale.setScalar(.42 - n * .1); em(r, Math.max(0, e - .07 * (n + 1))); }); t < 1 ? requestAnimationFrame(q) : ok(); }; q(); });
    },
    apagar() { alvo = 0; v.palavra(null); },
    visto(id) { v.vistas.add(id); },
    atualizar(dt, t) {
      for (const [id, m] of Object.entries(sinais)) m.opacity = v.vistas.has(id) ? .28 : .8 + .2 * Math.sin(t * 2.2); brilho += (alvo - brilho) * Math.min(1, dt * 2.6); if (!alvo && brilho < .02) { grupo.visible = false; aro.material.opacity = 0; return; } aro.material.opacity = .5 * brilho;
      k = Math.min(1, k + dt / 1.7); const e = k * k * (3 - 2 * k); mats.forEach(m => { m.uniforms.uA.value = .95 * brilho; m.uniforms.uT.value = t; }); recado.scale.setScalar(.62 + .08 * Math.sin(t * 5)); base.children.forEach(m => { m.material.uniforms.uA.value = .8 * brilho * Math.max(0, k * 2 - 1); m.material.uniforms.uT.value = t; });
      pes.forEach((p, i) => { if (!p.ate) return; p.x = p.de.x + (p.ate.x - p.de.x) * e; p.z = p.de.z + (p.ate.z - p.de.z) * e; p.h = p.de.h + (p.ate.h - p.de.h) * e; const anda = k < 1 && Math.hypot(p.ate.x - p.de.x, p.ate.z - p.de.z) > .3, dir = anda && k < .8 ? Math.atan2(p.ate.x - p.de.x, p.ate.z - p.de.z) : p.ate.g; p.g += Math.atan2(Math.sin(dir - p.g), Math.cos(dir - p.g)) * Math.min(1, dt * 7); const q = k < .92 ? 'pe' : p.postura;
        o.position.set(p.x, altura(p.x, p.z) + p.h + (anda ? .05 * Math.abs(Math.sin(t * 8 + i)) : 0), p.z); o.rotation.y = p.g; o.scale.setScalar(.96 + .09 * ((i * 7) % 5) / 4); o.updateMatrix(); for (const n in M) M[n].setMatrixAt(i, n === q ? o.matrix : zero); p.cor.lerp(p.revela ? CORES[p.papel] : IGUAL, Math.min(1, dt * 3)); for (const n in M) M[n].setColorAt(i, p.cor); });
      for (const n in M) { M[n].instanceMatrix.needsUpdate = true; M[n].instanceColor.needsUpdate = true; }
    },
    get giro() { return giro; }
  };
  return v;
}
