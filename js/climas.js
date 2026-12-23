// Os lugares da rota, em 3D: calor seco, calor úmido, frio com vento e neve.
// Todos usam o mesmo terreno da Jornada 3, com outra cor de chão, outro céu, outras plantas e outro ar.
import * as T from '../vendor/three.min.js';
import { peca, juntar, haste, bola, altura, entre, matPadrao, suave, distRio, SOL_AZ } from './mundo.js';
import { pessoa, tubo } from './figuras.js';
import { mancha, detalhar } from './texturas.js';
import { malha } from './parada.js';
import { ELENCO, LENHA, rocha, couroNoChao, tapete } from './gente.js';

const O2 = tex => ({ tex, liso: true }), P = (x, z, y = 0) => [x, altura(x, z) + y, z], LEVE = matchMedia('(pointer: coarse)').matches;
const matFolhagem = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), matCouro = detalhar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));

// ---------- céu, luz e névoa de cada clima
const CEU = {
  seco: { topo: '#4f8fc4', meio: '#b9cdc8', horiz: '#f4dcae', sol: '#fff0c8', luz: '#fff1d2', brilho: 1, fs: 3.5, ceuL: '#dfe2dc', chao: '#c08a4a', fh: 1.9, el: 62, az: .5, nuvens: -.6, perto: 34, longe: 170, montes: '#b98a5c', estrelas: 0 },
  cedo: { topo: '#5b7fb0', meio: '#e2b98c', horiz: '#fbd79b', sol: '#ffd39a', luz: '#ffd9a4', brilho: 1, fs: 2.7, ceuL: '#d2c2c0', chao: '#a86f3a', fh: 1.7, el: 36, az: .5, nuvens: -.6, perto: 34, longe: 170, montes: '#a0704e', estrelas: 0 },
  umido: { topo: '#7d949c', meio: '#a5b8b2', horiz: '#c9d8cb', sol: '#dfe9da', luz: '#eaf2e2', brilho: .3, fs: 1.2, ceuL: '#cfe2d8', chao: '#53703c', fh: 2.6, el: 58, az: .3, nuvens: 1, perto: 9, longe: 62, montes: '#6f8c78', estrelas: 0 },
  frio: { topo: '#5d7c9c', meio: '#a9b9c6', horiz: '#dcdfdc', sol: '#fbeedd', luz: '#f6ead8', brilho: .5, fs: 2.1, ceuL: '#c6d5e6', chao: '#7c7360', fh: 1.8, el: 24, az: -.7, nuvens: .5, perto: 26, longe: 150, montes: '#7f8c9c', estrelas: 0 },
  neve: { topo: '#8292a8', meio: '#b3bfce', horiz: '#d3dbe5', sol: '#e9edf2', luz: '#dfe6f0', brilho: .1, fs: .9, ceuL: '#d3deed', chao: '#aab6c6', fh: 1.9, el: 22, az: 2.6, nuvens: 1, perto: 2, longe: 26, montes: '#a9b5c4', estrelas: 0 },
  limpo: { topo: '#0b1434', meio: '#243c68', horiz: '#7d86ad', sol: '#c8b0c8', luz: '#a9b8ea', brilho: .4, fs: 1.3, ceuL: '#7f95c8', chao: '#6f7ea6', fh: 1.5, el: 26, az: 2.6, nuvens: -.8, perto: 40, longe: 190, montes: '#4a5a86', estrelas: .9 }
};

// ---------- plantas, abrigos e animais
function folhagem() { const p = [], n = [], c = []; return { tri(a, b, d, cor, nm = [0, .95, .2]) { p.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) { n.push(...nm); c.push(cor.r, cor.g, cor.b); } }, pronta() { const g = new T.BufferGeometry(); [['position', p], ['normal', n], ['color', c]].forEach(([k, l]) => g.setAttribute(k, new T.BufferAttribute(new Float32Array(l), 3))); return g; } }; }
// folhas longas que saem de um ponto: palmeiras (altas) e samambaias (rentes ao chão)
function palmas(y0, x0, z0, n, comp, cores, sobe = .5, cai = .95) {
  const F = folhagem(), k = new T.Color();
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + .3, C = comp * entre(.85, 1.12), s = sobe * entre(.7, 1.3), D = [Math.cos(a), Math.sin(a)], em = t => [x0 + D[0] * C * t * (1 - .12 * t), y0 + C * (s * t - cai * t * t), z0 + D[1] * C * t * (1 - .12 * t)]; k.set(cores[i % cores.length]);
    for (let j = 1; j <= 12; j++) { const t = j / 12, A = em(t - .06), B = em(t), l = C * .3 * Math.pow(Math.sin(Math.min(1, t * .9 + .08) * Math.PI), .6) + .03, m = k.clone().multiplyScalar(.78 + .4 * t); for (const e of [-1, 1]) F.tri(A, B, [B[0] - D[1] * e * l + D[0] * l * .5, B[1] - l * .42, B[2] + D[0] * e * l + D[1] * l * .5], m, [D[0] * .3, .9, D[1] * .3]); }
  } return F.pronta();
}
const palmeira = (h = 5.2) => { const L = [], t = f => [.9 * f * f, h * f, .25 * Math.sin(f * 2)]; for (let i = 0; i < 9; i++) L.push(haste(t(i / 9), t((i + 1) / 9), .2 - i * .008, .165 - i * .008, ['#8a7052', '#7a6147'][i % 2], 9)); for (let i = 0; i < 9; i++) L.push(bola([t(1)[0] + .22 * Math.cos(i * .8), h - .32 - (i % 3) * .1, t(1)[2] + .22 * Math.sin(i * .8)], .1, ['#b8702c', '#a45a22'][i % 2], [1, 1.2, 1], 0)); return [juntar(L), palmas(h, t(1)[0], t(1)[2], 15, 2.7, ['#6d8240', '#7f9147', '#5f7338', '#8d9a52'])]; };
const pinheiro = () => { const L = [haste([0, -.3, 0], [0, 1.6, 0], .2, .15, '#5d4636', 8)]; for (let i = 0; i < 6; i++) { const g = new T.ConeGeometry(1.75 - i * .26, 1.45, 11, 2), p = g.attributes.position; for (let j = 0; j < p.count; j++) if (p.getY(j) < -.3) { const a = Math.atan2(p.getZ(j), p.getX(j)), k = 1 + .16 * Math.sin(a * 5 + i * 2); p.setXYZ(j, p.getX(j) * k, p.getY(j) - .16 * k, p.getZ(j) * k); } g.computeVertexNormals(); L.push(peca(g, ['#42604a', '#3b5743', '#4a6950'][i % 3], { p: [0, 1.75 + i * .78, 0], r: [0, i * .7, 0], tex: 'folhas', liso: true })); } return juntar(L); };
const arvoreAlta = mundo => { const L = [haste([0, -.4, 0], [.1, 4.5, 0], .42, .28, '#7d6a55', 10), haste([.1, 4.5, 0], [0, 9, .1], .28, .16, '#86725b', 9)], C = [[0, 9.2, 0, 3, 1], [1.9, 8.1, .8, 2.1, .8], [-1.8, 8.4, -.7, 2.2, .8], [.4, 7.6, -1.9, 1.8, .7], [-.5, 10.2, .6, 2, .8]]; for (let i = 0; i < 5; i++) { const a = i * 1.256; L.push(haste([Math.cos(a) * 1.15, -.3, Math.sin(a) * 1.15], [Math.cos(a) * .2, 2.1, Math.sin(a) * .2], .12, .07, '#75624e', 6)); } C.slice(1).forEach(c => L.push(haste([.05, 6.2, 0], [c[0] * .8, c[1] - .2, c[2] * .8], .12, .05, '#86725b', 6))); return [juntar(L), mundo.copa(C, LEVE ? 26 : 40, .72)]; };
// cipós que descem das árvores
const tenda = () => {
  const L = [], C = [], H = 2.75, R = 1.95, n = 11, porta = .52, f = a => 1 + .05 * Math.sin(a * 5) + .03 * Math.sin(a * 11), G = new T.BufferGeometry(), p = [], ix = [], nu = 44, nv = 8;
  for (let i = 0; i < n; i++) { const a = Math.PI / 2 + porta + i / (n - 1) * (6.2832 - 2 * porta); L.push(haste([Math.cos(a) * R * .97, -.1, Math.sin(a) * R * .97], [-Math.cos(a) * .22, H + .55, -Math.sin(a) * .22], .045, .028, ['#7d5f48', '#8a6a4e'][i % 2], 7)); }
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = Math.PI / 2 + porta * (1 - .7 * j / nv) + i / nu * (6.2832 - 2 * porta * (1 - .7 * j / nv)), r = (R * (1 - j / nv * .93)) * f(a); p.push(Math.cos(a) * r, H * j / nv, Math.sin(a) * r); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; ix.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2); } G.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); G.setIndex(ix); G.computeVertexNormals(); C.push(peca(G, '#a07850', { ...O2('couro'), var: 0 }));
  // remendos, costuras e pedras que seguram a barra
  for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + 1 + i * .92, h = .45 + (i % 3) * .55, r = R * (1 - h / H * .93) + .035; C.push(peca(new T.CircleGeometry(.3 + (i % 2) * .08, 9), ['#7d5636', '#b98f63', '#8f6844'][i % 3], { p: [Math.cos(a) * r, h, Math.sin(a) * r], r: [-.6, Math.PI / 2 - a, 0, 'YXZ'], ...O2('couro') })); }
  for (let i = 0; i < 20; i++) { const a = Math.PI / 2 + porta + .1 + i / 19 * (6.2832 - 2 * porta - .2); L.push(rocha([Math.cos(a) * (R + .16), .08, Math.sin(a) * (R + .16)], [.2 + (i % 3) * .05, .16, .17], ['#8f8780', '#7b746e', '#a09890'][i % 3], i + 5)); }
  const g = new T.Group(), a = malha(L), b = new T.Mesh(juntar(C), matCouro); b.castShadow = b.receiveShadow = true; g.add(a, b); return g;
};
const rena = pasta => {
  const p = '#8d7258', cl = '#cbbda6', co = O2('fios'), L = [bola([0, 1.02, 0], .4, p, [.78, .88, 1.5], 2, co), bola([0, 1.02, .5], .33, cl, [.8, 1.05, .9], 2, co)], c = pasta ? [0, .42, 1.12] : [0, 1.5, .98];
  [[.17, .38, .1], [-.17, .38, 0], [.17, -.42, 0], [-.17, -.42, .12]].forEach(([x, z, d]) => L.push(haste([x, .9, z], [x, .45, z + d], .075, .045, p, 7, co), haste([x, .45, z + d], [x, .02, z + d * .6], .042, .034, '#5f4c3c', 7), bola([x, .03, z + d * .6 + .03], .055, '#2f2620', [1, .6, 1.4], 0)));
  L.push(haste([0, 1.14, .5], [c[0], c[1], c[2] - .06], .2, .12, cl, 9, co), bola([c[0], c[1] - (pasta ? .06 : .01), c[2] + .1], .13, p, [.8, .85, 1.75], 1, co), bola([c[0], c[1] - (pasta ? .1 : .04), c[2] + .3], .07, '#4c3b30', [1, .9, 1], 1), bola([0, 1.12, -.62], .08, cl, [1, 1, 1], 0));
  for (const e of [-1, 1]) { const q = (x, y, z) => [c[0] + e * x, c[1] + y, c[2] + z]; L.push(peca(tubo([q(.05, .08, 0), q(.2, .32, -.2), q(.34, .62, -.12), q(.28, .86, .12)], [.024, .022, .018, .008], 6, 10), '#6a5442', { ...O2('casca') }), haste(q(.12, .2, -.1), q(.12, .34, .2), .016, .008, '#6a5442', 5), haste(q(.33, .58, -.14), q(.48, .74, -.16), .014, .006, '#6a5442', 5), haste(q(.33, .7, -.02), q(.42, .9, .02), .013, .006, '#6a5442', 5), bola(q(.13, .06, -.03), .055, p, [1.4, .5, .6], 0)); }
  return juntar(L);
};
const mamute = () => {
  const p = '#5b4030', e = '#4a3226', co = O2('fios'), L = [bola([0, 2, 0], 1.05, p, [.92, 1, 1.42], 3, co), bola([0, 2.75, .8], .62, p, [.95, .8, 1.05], 2, co), bola([0, 2.75, 1.62], .66, e, [.86, 1.05, .95], 3, co), bola([0, 3.3, 1.55], .36, e, [.9, .8, .9], 2, co), bola([0, 1.45, -.1], .95, e, [.95, .62, 1.35], 2, co)];
  [[.52, .85, .1], [-.52, .85, -.06], [.5, -.95, -.05], [-.5, -.95, .12]].forEach(([x, z, d]) => L.push(haste([x, 1.7, z], [x, .75, z + d], .37, .27, p, 10, co), haste([x, .8, z + d], [x, 0, z + d], .29, .3, e, 10, co)));
  L.push(peca(tubo([[0, 2.55, 2.1], [0, 1.8, 2.42], [0, 1.05, 2.4], [.05, .55, 2.6], [.1, .62, 2.86]], [.27, .2, .15, .11, .07], 9, 20), e, co), haste([0, 2.2, -1.35], [0, 1.2, -1.6], .07, .03, e, 6, co));
  for (const l of [-1, 1]) L.push(peca(tubo([[l * .3, 2.35, 2.05], [l * .52, 1.5, 2.65], [l * .72, 1.25, 3.35], [l * .52, 1.65, 3.95], [l * .16, 2.05, 4.05]], [.11, .105, .09, .065, .02], 9, 22), '#efe3c8', O2('liso')), bola([l * .58, 2.72, 1.4], .27, e, [.35, 1, .75], 1, co));
  return juntar(L);
};

// ---------- o ar: flocos, poeira e riscos de vento em volta de quem olha
function criarAr(cena) {
  const N = LEVE ? 900 : 1700, L = 22, pos = new Float32Array(N * 3), al = new Float32Array(N); for (let i = 0; i < N; i++) { pos.set([Math.random() * L, Math.random() * L, Math.random() * L], i * 3); al[i] = Math.random(); }
  const U = { uD: { value: new T.Vector3() }, uCam: { value: new T.Vector3() }, uT: { value: 0 }, uA: { value: 1 }, uTam: { value: .06 }, uEsc: { value: 600 }, uCor: { value: new T.Color('#fff') }, uB: { value: .5 } }, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('aR', new T.BufferAttribute(al, 1));
  const f = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: `attribute float aR;uniform vec3 uD,uCam;uniform float uT,uTam,uEsc,uB;varying float vA;void main(){vec3 p=position+uD*(.75+.5*aR);p.x+=uB*sin(uT*1.1+aR*40.);p.z+=uB*cos(uT*.8+aR*70.);p=mod(p-uCam,${L}.)-${L / 2}.;float d=length(p);vA=smoothstep(${L / 2}.,${L * .3},d)*smoothstep(.4,1.4,d);vec4 m=viewMatrix*vec4(p+uCam,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uTam*(.6+.9*aR)*uEsc/max(.1,-m.z),1.,16.);}`, fragmentShader: 'uniform vec3 uCor;uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(uCor,uA*vA*smoothstep(.5,.12,d));}' })); f.frustumCulled = false; f.renderOrder = 9;
  const NL = 90, lp = new Float32Array(NL * 6), lq = new Float32Array(NL * 2); for (let i = 0; i < NL; i++) { const q = [Math.random() * L, Math.random() * 7, Math.random() * L]; lp.set([...q, ...q], i * 6); lq.set([0, 1], i * 2); }
  const UL = { uD: { value: new T.Vector3() }, uCam: U.uCam, uDir: { value: new T.Vector3(0, 0, 1) }, uA: { value: 0 } }, gl = new T.BufferGeometry(); gl.setAttribute('position', new T.BufferAttribute(lp, 3)); gl.setAttribute('aP', new T.BufferAttribute(lq, 1));
  const r = new T.LineSegments(gl, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: UL, vertexShader: `attribute float aP;uniform vec3 uD,uCam,uDir;varying float vA;void main(){vec3 p=position+uD;p.xz=mod(p.xz-uCam.xz,${L}.)-${L / 2}.;p.y-=2.2;float d=length(p.xz);vA=aP*smoothstep(${L / 2}.,${L * .3},d)*smoothstep(1.,3.,d);p+=uDir*aP*1.9;gl_Position=projectionMatrix*viewMatrix*vec4(p+uCam,1.);}`, fragmentShader: 'uniform float uA;varying float vA;void main(){gl_FragColor=vec4(.97,.98,1.,uA*vA);}' })); r.frustumCulled = false; r.renderOrder = 9; cena.add(f, r);
  const a = { v: new T.Vector3(), vento: 0, forca: 1, alvo: 1, definir({ v = [0, 0, 0], cor = '#fff', tam = .06, alfa = 1, vento = 0, balanco = .5 }) { a.v.set(...v); U.uCor.value.set(cor); U.uTam.value = tam; a.alfa = alfa; a.vento = vento; U.uB.value = balanco; a.forca = a.alvo = 1; UL.uDir.value.copy(a.v).normalize(); }, atualizar(dt, t, cam) { a.forca += (a.alvo - a.forca) * Math.min(1, dt * 2.4); U.uT.value = t; U.uCam.value.copy(cam.position); U.uD.value.addScaledVector(a.v, dt * (.35 + .65 * a.forca)); UL.uD.value.addScaledVector(a.v, dt * 2.6); U.uA.value = a.alfa * (.4 + .6 * a.forca); UL.uA.value = a.vento * a.forca; U.uEsc.value = innerHeight * .9; }, tirar() { cena.remove(f, r); g.dispose(); gl.dispose(); } }; return a;
}
// o ar quente que sai da boca de quem olha e das outras pessoas, no frio
function criarBafo(cena, turma) {
  const tex = mancha('255,255,255'), N = 9, L = Array.from({ length: N }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: tex, color: '#f2f6fb', transparent: true, opacity: 0, depthWrite: false })); s.renderOrder = 8; s.visible = false; cena.add(s); return { s, t: 9, v: new T.Vector3(), k: 1 }; }), f = new T.Vector3(); let prox = 0, vez = 0, quem = 0;
  const soltar = (x, y, z, dx, dz, k) => { const b = L[vez++ % N]; b.t = 0; b.k = k; b.s.position.set(x, y, z); b.v.set(dx, .16, dz); b.s.visible = true; };
  return { atualizar(dt, cam) { if ((prox -= dt) < 0) { prox = 1.15; if (quem++ % 2) { const g = turma[(quem >> 1) % turma.length], a = g.rotation.y; if (g.visible) soltar(g.position.x + Math.sin(a) * .28, g.position.y + g.userData.alturaOlhos - .1, g.position.z + Math.cos(a) * .28, Math.sin(a) * .3, Math.cos(a) * .3, 1); } else { cam.getWorldDirection(f); soltar(cam.position.x + f.x * .75, cam.position.y + f.y * .75 - .34, cam.position.z + f.z * .75, f.x * .35, f.z * .35, .8); } }
    for (const b of L) { if (!b.s.visible) continue; b.t += dt; const u = b.t / 1.9; if (u >= 1) { b.s.visible = false; continue; } b.s.position.addScaledVector(b.v, dt * (1 - u * .6)); b.s.scale.setScalar((.1 + .62 * u) * b.k); b.s.material.opacity = .3 * suave(0, .12, u) * (1 - u); } }, tirar() { L.forEach(b => { cena.remove(b.s); b.s.material.dispose(); }); } };
}
// as pegadas da dupla ficam no chão por onde ela passa
function criarPegadas(cena, cor, alfa) {
  const N = 140, g = juntar([peca(new T.CircleGeometry(.085, 12).rotateX(-Math.PI / 2), cor, { p: [0, 0, -.07], s: [.78, 1, 1.25], liso: true, var: 0 }), peca(new T.CircleGeometry(.062, 10).rotateX(-Math.PI / 2), cor, { p: [0, 0, .1], s: [.85, 1, 1], liso: true, var: 0 })]), m = new T.InstancedMesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: alfa, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), N), o = new T.Object3D(); let n = 0; m.count = 0; m.frustumCulled = false; m.renderOrder = 2; cena.add(m);
  return { pisar(x, z, giro) { const l = n % 2 ? .12 : -.12; o.position.set(x + Math.cos(giro) * l, altura(x, z) + .035, z - Math.sin(giro) * l); o.rotation.set(0, giro, 0); o.updateMatrix(); m.setMatrixAt(n % N, o.matrix); n++; m.count = Math.min(n, N); m.instanceMatrix.needsUpdate = true; }, tirar() { cena.remove(m); g.dispose(); m.material.dispose(); m.dispose(); } };
}
// luzes do norte
function criarAurora() {
  const g = new T.PlaneGeometry(1, 1, 90, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i), a = u * 1.9 + .12 * Math.sin(u * 9), r = 230 + 26 * Math.sin(u * 7); p.setXYZ(i, Math.sin(a) * r, 40 + (p.getY(i) + .5) * 95 + 9 * Math.sin(u * 11), Math.cos(a) * r); }
  const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uT: { value: 0 }, uA: { value: 0 } }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float uT,uA;varying vec2 vU;void main(){float x=vU.x*26.,r=.55+.45*sin(x+uT*.35+2.*sin(x*.37-uT*.2)),f=.7+.3*sin(x*4.3+uT*1.1),v=pow(1.-vU.y,1.5)*smoothstep(0.,.1,vU.y)*smoothstep(0.,.12,vU.x)*smoothstep(1.,.88,vU.x);vec3 c=mix(vec3(.2,.95,.62),vec3(.55,.35,.95),smoothstep(.25,.95,vU.y));gl_FragColor=vec4(c*r*f*v*uA*.85,1.);}' })); m.frustumCulled = false; m.renderOrder = -5; return m;
}
// marcas de margens antigas, uma dentro da outra
function margens() {
  const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'); g.translate(N / 2, N / 2); const anel = (r, c, w, s) => { g.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, q = r * (1 + .05 * Math.sin(a * 3 + 1) + .025 * Math.sin(a * 7 + s)); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); if (w) { g.lineWidth = w; g.strokeStyle = c; g.stroke(); } else { g.fillStyle = c; g.fill(); } };
  [[246, 'rgba(214,180,128,.55)'], [214, 'rgba(196,158,108,.8)'], [176, 'rgba(172,132,88,.92)'], [138, 'rgba(142,104,68,.96)'], [102, 'rgba(98,68,46,1)']].forEach(([r, c], i) => { anel(r, c, 0, i); anel(r, 'rgba(250,238,210,.85)', 5, i); anel(r - 7, 'rgba(70,42,24,.45)', 4, i); });
  g.strokeStyle = 'rgba(52,30,18,.5)'; g.lineWidth = 1.6; let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 420; i++) { const a = R() * 6.28, r = 96 + R() * 110; let x = Math.cos(a) * r, y = Math.sin(a) * r, d = R() * 6.28; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { d += (R() - .5) * 1.8; x += Math.cos(d) * 8; y += Math.sin(d) * 8; g.lineTo(x, y); } g.stroke(); }
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}

// ---------- onde fica cada coisa, em metros, a partir do acampamento
export const PONTOS = {
  seco: { inicio: [1.7, 3.4], sombras: [[5.2, 11.4], [-3.4, 18.6], [3.6, 25.6]], agua: [-4, 34], ler: [-1.6, 29.6], gente: [[3.4, 1.2, 0, 8], [-2.6, 1.4, 1, 6]] },
  umido: { inicio: [2, 4.2], feixes: [[7.6, 4.6], [-7, 5.4], [4.4, 10.8]], obra: [-1.6, -7.4], gente: [[3, 1.4, 0, -6], [-3, 1.2, 0, -6]] },
  frio: { inicio: [2.2, 3.6], lugares: [[20.4, 16.4], [-13.6, 10.8], [9.6, -8.4]], parede: [9.6, -11.6], gente: [[3, 1.3, 0, 0], [-2.8, 1.1, 0, 0]] },
  neve: { inicio: [1.6, 3.2], estaca: [-8.4, 9.6], trilha: [[5.4, 7.4], [10.6, 9.4], [15, 12.8], [18.8, 15.6]], alto: [18.8, 15.6], manada: [34, 43], gente: [[21, 16.8, 34, 43], [-2.9, .9, 0, 0]] }
};

export function criarClimas(cena, mundo, camp) {
  let atual = null, frios = null; const quem = n => camp.todos.find(g => g.userData.nome === n);
  const espalhar = (n, r0, r1, livre, s0, s1) => { const l = []; for (let i = 0; i < n * 4 && l.length < n; i++) { const a = Math.random() * 6.2832, r = r0 + (r1 - r0) * Math.sqrt(Math.random()), x = Math.cos(a) * r, z = Math.sin(a) * r; if (distRio(x, z) < 11.5 || livre.some(([a, b, q]) => Math.hypot(x - a, z - b) < q)) continue; l.push({ x, z, s: s0 + Math.random() * (s1 - s0) }); } return l; };
  const solido = (x, z, r) => mundo.obstaculos.push({ x, z, r });
  const ruidoChao = (x, z) => .5 + .5 * Math.sin(x * .21 + 2 * Math.sin(z * .13)) * Math.sin(z * .17 + 1.4 * Math.sin(x * .11));

  const MONTAR = {
    // a Arábia, quando as chuvas diminuíram
    seco(g) {
      const Q = PONTOS.seco, sombras = [[-1.6, -1.9], ...Q.sombras], [ax, az] = Q.agua;
      mundo.paisagem({ capim: '#ffe0a0', limpo: [[0, 0, 5], [ax, az, 9], ...Q.sombras.map(s => [...s, 3])], pintar: (c, c2, x, z) => { const u = suave(15, 7, Math.hypot(x - ax, z - az)); c.set('#e3bd80').lerp(c2.set('#c99653'), ruidoChao(x, z)).lerp(c2.set('#a88f4f'), u * .5); return (.1 + .3 * u) * ruidoChao(z, x); } });
      const [tr, fo] = palmeira(), pal = [...sombras.map(([x, z], i) => ({ x, z, s: 1, g: i * 1.9 })), { x: ax - 7, z: az + 1, s: 1.15 }, { x: ax - 5.4, z: az + 5, s: .95 }, { x: ax + 3, z: az + 7.4, s: 1.05 }, { x: ax + 6.6, z: az + 3.6, s: .9 }, ...espalhar(16, 44, 90, [], .8, 1.2)]; mundo.semear(tr, matPadrao, pal, true, g); mundo.semear(fo, matFolhagem, pal, true, g); pal.slice(0, 8).forEach(p => solido(p.x, p.z, .35));
      const seca = juntar(Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, r = .35 + (i % 4) * .1; return haste([0, -.05, 0], [Math.cos(a) * r, .35 + (i % 3) * .16, Math.sin(a) * r], .018, .006, ['#9b8260', '#8a7150'][i % 2], 4); })); mundo.semear(seca, matPadrao, espalhar(60, 9, 62, [[ax, az, 8]], .7, 1.6), false, g);
      g.add(tapete(ax, az, 9, new T.MeshLambertMaterial({ map: margens(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), .04)); mundo.capinar(ax, az, 8.4); Q.sombras.forEach(([x, z]) => mundo.capinar(x, z, 2.2));
      const agua = new T.Mesh(new T.CircleGeometry(3.3, 40).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: '#4d8790', roughness: .12, metalness: .1, transparent: true, opacity: .93 })); { const p = agua.geometry.attributes.position; for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + .1 * Math.sin(a * 3 + 1) + .05 * Math.sin(a * 7); p.setXYZ(i, p.getX(i) * k, 0, p.getZ(i) * k); } } agua.position.set(ax, altura(ax, az) + .2, az); g.add(agua); solido(ax, az, 3.2);
      // a sombra é mais escura no chão, para ser vista de longe
      const ms = new T.MeshBasicMaterial({ map: mancha('0,0,0', .3), color: '#3a1d08', transparent: true, opacity: .55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), chao = [], onde = [], sombrear = ceu => { const { el, az } = CEU[ceu], a = SOL_AZ + az, d = 5.2 / Math.tan(el * Math.PI / 180); chao.splice(0).forEach(m => { g.remove(m); m.geometry.dispose(); }); sombras.forEach(([x, z], i) => { const X = x + .9 * Math.cos(i * 1.9) - Math.sin(a) * d, Z = z - .9 * Math.sin(i * 1.9) - Math.cos(a) * d, m = tapete(X, Z, 2.9, ms, .05); onde[i] = [X, Z]; chao.push(m); g.add(m); }); mundo.clima(CEU[ceu]); }; sombrear('seco');
      const L = [rocha(P(-.05, -.13, .16), [.44, .3, .36], '#b59a7c', 12)]; for (const [x, z, a] of [[1.5, -.7, .4], [1.95, -.3, 1.7]]) L.push(bola(P(x, z, .13), .13, '#efe2c4', [1, 1.18, 1], 2), haste(P(x, z, .27), P(x, z, .3), .02, .02, '#6a4a2c', 6)); for (let i = 0; i < 14; i++) L.push(rocha(P(ax + Math.cos(i * 2.4) * (6 + i % 3), az + Math.sin(i * 2.4) * (6 + i % 3), .06), [.2 + (i % 3) * .1, .14, .2], ['#c7ab86', '#b59a7c'][i % 2], i)); g.add(malha(L));
      return { gente: 'povo', ceu: 'seco', ar: { v: [1.1, .05, .5], cor: '#f3d9a4', tam: .03, alfa: .45, balanco: .6 }, sombras: onde, sombrear };
    },
    // a floresta quente e úmida do sul da Ásia
    umido(g) {
      const Q = PONTOS.umido, livre = [[0, 0, 7.5], [...Q.obra, 6.4], ...Q.feixes.map(f => [...f, 2.6]), [1, -14, 5]]; mundo.estacao(1, .85);
      mundo.paisagem({ mar: true, capim: '#7ddc6c', limpo: livre, pintar: (c, c2, x, z) => { const d = distRio(x, z), t = Math.max(suave(8, 3, Math.hypot(x, z)), suave(5.4, 2, Math.hypot(x - Q.obra[0], z - Q.obra[1]))); c.set('#4d7a37').lerp(c2.set('#2f5a2c'), ruidoChao(x, z)).lerp(c2.set('#6a4b30'), t * .8).lerp(c2.set('#a88b62'), suave(13, 9, d)); return (1 - t) * suave(9, 13, d); } });
      const [tr, fo] = arvoreAlta(mundo), arv = [...[[-10.5, -3], [9.6, -2.4], [-7.6, -14.6], [7.4, -14], [11.8, 9.6], [-11.4, 10], [-3.4, 13], [9, 16]].map(([x, z]) => ({ x, z, s: .9 + Math.random() * .25 })), ...espalhar(LEVE ? 62 : 90, 17, 66, livre, .8, 1.35)]; mundo.semear(tr, matPadrao, arv, true, g); mundo.semear(fo, mundo.matFolha, arv, true, g); mundo.matFolha.color.set('#8fd672'); arv.forEach(a => solido(a.x, a.z, .55 * a.s));
      const [pt, pf] = palmeira(4.2), pal = espalhar(LEVE ? 16 : 26, 11, 46, livre, .8, 1.3); mundo.semear(pt, matPadrao, pal, true, g); mundo.semear(pf, matFolhagem, pal, true, g); pal.forEach(a => solido(a.x, a.z, .3)); mundo.semear(palmas(.1, 0, 0, 11, 1.15, ['#4f9440', '#5fa348', '#3f8038'], .95, .9), matFolhagem, [...espalhar(LEVE ? 150 : 240, 8, 44, livre, .6, 1.5)], false, g);
      // três feixes para o abrigo: bambu, folhas e cipó
      const [B, F, C] = [[], [], []]; for (let i = 0; i < 11; i++) B.push(haste([-1.5, .08 + (i % 3) * .11, (i % 4) * .14 - .2], [1.5, .1 + (i % 3) * .11, (i % 4) * .14 - .24], .052, .048, ['#8fae4c', '#a3b95a', '#7d9c42'][i % 3], 8, { tex: 'liso' })); for (const x of [-.8, .8]) B.push(peca(new T.TorusGeometry(.3, .03, 6, 16).rotateY(Math.PI / 2), '#6b4a30', { p: [x, .2, 0], ...O2('casca') }));
      for (let i = 0; i < 9; i++) { const a = i * .5 - 2; F.push(peca(new T.SphereGeometry(1, 12, 6), ['#5da346', '#74b552', '#4a8c3c'][i % 3], { p: [Math.cos(a) * .22, .08 + i * .035, Math.sin(a) * .2], s: [.24, .02, .78], r: [.1, a, 0], ...O2('folhas') })); } for (let i = 0; i < 6; i++) C.push(peca(new T.TorusGeometry(.32 + (i % 3) * .05, .028, 6, 24).rotateX(Math.PI / 2 + (i % 2) * .14), ['#7c6b3e', '#8d7a48'][i % 2], { p: [(i % 2) * .05, .06 + i * .045, 0], ...O2('casca') }));
      const feixes = [B, F, C].map((L, i) => { const m = malha(L), [x, z] = Q.feixes[i]; m.position.set(...P(x, z)); m.rotation.y = i * 1.1; g.add(m); return m; });
      // o abrigo, em três passos; cada passo tem um jeito que dá certo
      const [ox, oz] = Q.obra, y0 = altura(ox, oz), ab = new T.Group(); ab.position.set(ox, y0, oz); g.add(ab); const E = [], T1 = [], X = 1.75, Z = 1.35, h = 1.05;
      for (const x of [-X, 0, X]) for (const z of [-Z, Z]) E.push(haste([x, -.4, z], [x, 2.75, z], .06, .05, '#8fae4c', 8, { tex: 'liso' })); for (const z of [-Z, Z]) E.push(haste([-X - .2, h - .08, z], [X + .2, h - .08, z], .055, .055, '#a3b95a', 8, { tex: 'liso' })); for (let i = 0; i < 22; i++) E.push(haste([-X - .1 + i * .176, h, -Z - .15], [-X - .1 + i * .176, h, Z + .15], .05, .05, ['#b7c46a', '#a3b95a', '#c5cc7c'][i % 3], 6, { tex: 'liso' })); for (let i = 0; i < 4; i++) E.push(haste([-.35, .22 + i * .26, Z + .62 - i * .14], [.35, .22 + i * .26, Z + .62 - i * .14], .035, .035, '#8d7a48', 6)); for (const x of [-.35, .35]) E.push(haste([x, -.1, Z + .78], [x, 1.15, Z + .16], .04, .04, '#8d7a48', 6));
      T1.push(haste([-X - .3, 3.75, 0], [X + .3, 3.75, 0], .055, .055, '#8fae4c', 8, { tex: 'liso' })); for (const l of [-1, 1]) for (let f = 0; f < 5; f++) for (let i = 0; i < 12; i++) { const x = -X - .35 + i * .38 + (f % 2) * .15, t = f / 5, y = 3.78 - t * 1.75, z = l * (.05 + t * 2.15); T1.push(peca(new T.SphereGeometry(1, 9, 5), ['#5da346', '#74b552', '#4a8c3c', '#86b45a'][(i * 3 + f) % 4], { p: [x, y - .2, z + l * .28], s: [.24, .025, .52], r: [l * .72, (i % 3 - 1) * .1, 0], ...O2('folhas') })); }
      const W = []; for (let i = 0; i < 9; i++) W.push(haste([-X, h + .1 + i * .085, -Z], [X, h + .1 + i * .085, -Z], .03, .03, ['#b7c46a', '#8d7a48'][i % 2], 6)); W.push(couroNoChao([0, h + .06, .1], .8, '#a5713f', 3), ...[[-.9, .3], [-1.1, -.3]].map(([x, z]) => bola([x, h + .2, z], .18, '#c98a3a', [1, 1.1, 1], 2)));
      const fases = [E, T1, W].map(L => { const m = malha(L); m.visible = false; ab.add(m); return m; }), poca = new T.Mesh(new T.CircleGeometry(3.4, 40).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: '#666a4c', roughness: .3, transparent: true, opacity: .84 })); poca.position.set(ox, y0 - .3, oz); g.add(poca); solido(ox, oz, 2.2); const sede = malha([rocha(P(-.05, -.13, .16), [.44, .3, .36], '#8b8a78', 12), couroNoChao(P(1.4, -.6, .05), .6, '#8a5630', 4)]); g.add(sede); let nivel = -.3, alvo = -.02;
      return { gente: 'povo', ceu: 'umido', ar: { v: [0, -.05, 0], cor: '#e6f3e4', tam: .03, alfa: .25 }, feixes, fase(n) { fases.forEach((m, i) => { m.visible = i < n; }); }, inundar(v) { alvo = v ? .3 : -.02; }, quadro(dt) { nivel += (alvo - nivel) * Math.min(1, dt * 1.6); poca.position.y = y0 + nivel; } };
    },
    // campos frios da Europa e do norte da Ásia, com vento forte
    frio(g) {
      const Q = PONTOS.frio, [rx, rz] = Q.parede, livre = [[0, 0, 8], [rx, rz, 8], ...Q.lugares.map(l => [...l, 4])];
      mundo.paisagem({ mar: true, neve: .42, capim: '#cfc9a4', limpo: livre, pintar: (c, c2, x, z) => { c.set('#a89a6c').lerp(c2.set('#84805a'), ruidoChao(x, z)).lerp(c2.set('#7d6a50'), suave(5, 1, Math.hypot(x, z)) * .7).lerp(c2.set('#8c8778'), suave(13, 9, distRio(x, z))); return .75 * ruidoChao(z, x); } });
      const pin = [...[[-9, -7], [-11, -4.4], [23, -9], [24, 4], [-19, 3], [6, 21], [9.4, 23]].map(([x, z]) => ({ x, z, s: .8 + Math.random() * .4 })), ...espalhar(LEVE ? 46 : 70, 26, 92, livre, .7, 1.5)]; mundo.semear(pinheiro(), matPadrao, pin, true, g); pin.forEach(a => solido(a.x, a.z, .5 * a.s));
      // paredão que corta o vento: o lado de cá, ao sul, fica calmo
      const R = []; [[-3.4, 0, 1.5, 1.7, 1.3], [-1.5, -.3, 1.7, 2.6, 1.4], [.6, -.1, 1.8, 3.1, 1.5], [2.7, .1, 1.7, 2.3, 1.4], [4.3, .5, 1.2, 1.4, 1.2]].forEach(([x, z, a, b, c], i) => { R.push(rocha(P(rx + x, rz + z, b * .55), [a, b, c], ['#8d8983', '#7f7b76', '#9a958d'][i % 3], 30 + i)); solido(rx + x, rz + z, a * .95); }); R.push(rocha(P(-.05, -.13, .16), [.44, .3, .36], '#8f8a84', 12)); [[1.5, -.9], [-1.5, -1]].forEach(([x, z], i) => R.push(couroNoChao(P(x, z, .05), .6, ['#7d5636', '#a07850'][i], i + 2))); g.add(malha(R));
      // varas com tiras de couro mostram de onde vem o vento
      const varas = Q.lugares.map(([x, z], i) => { const v = new T.Group(); v.add(malha([haste([0, -.2, 0], [0, 2.3, 0], .035, .025, '#6b4f3a', 7)])); const gt = new T.PlaneGeometry(1.5, .2, 12, 1).translate(.75, 0, 0), t = new T.Mesh(gt, new T.MeshLambertMaterial({ color: '#b8431f', side: T.DoubleSide })); t.position.y = 2.15; t.rotation.y = -Math.PI / 2 + .3; v.add(t); v.position.set(...P(x + 1.3, z)); g.add(v); t.userData.base = gt.attributes.position.array.slice(); return { t, calmo: i === 2 }; });
      const td = tenda(), [tx, tz] = Q.lugares[2]; td.position.set(...P(tx, tz, -.03)); td.visible = false; g.add(td); mundo.semear(rena(true), matPadrao, [[-32, 30], [-28, 33], [-35, 35], [-24, 36], [-38, 29]].map(([x, z]) => ({ x, z, s: 1.1 })), true, g); mundo.semear(rena(false), matPadrao, [[-30, 37], [-36, 32]].map(([x, z]) => ({ x, z, s: 1.15 })), true, g);
      return { gente: 'frios', fogo: true, ceu: 'frio', ar: { v: [2.4, -.5, 7.5], cor: '#f4f7fb', tam: .035, alfa: .75, vento: .34, balanco: .2 }, tenda: td, calma: (x, z) => suave(4.6, 2.6, Math.hypot((x - tx) * .85, z - tz)), quadro(dt, t) { for (const { t: m, calmo } of varas) { const p = m.geometry.attributes.position, b = m.userData.base; for (let i = 0; i < p.count; i++) { const u = b[i * 3]; if (calmo) p.setXYZ(i, u * .16, b[i * 3 + 1] - u * .95, .03 * Math.sin(t * 1.2 + u * 2)); else p.setXYZ(i, u, b[i * 3 + 1] + u * .1 * Math.sin(t * 9 - u * 4), u * .2 * Math.sin(t * 13 - u * 5)); } p.needsUpdate = true; } } };
    },
    // a Sibéria, no tempo do gelo
    neve(g) {
      const Q = PONTOS.neve, livre = [[0, 0, 8], [...Q.estaca, 2], ...Q.trilha.map(t => [...t, 3.4]), [...Q.manada, 15]];
      mundo.paisagem({ neve: 1, limpo: livre, pintar: (c, c2, x, z) => { c.set('#a9a08c').lerp(c2.set('#8f8a7c'), ruidoChao(x, z)); return .2; } }); matCouro.userData.neve.value = .8;
      const pin = [[-7, -8], [-13, 2], [6, -9], [-14, 13], [3, 17], [10, 1.8], [13, 20.6], [26, 9]].map(([x, z]) => ({ x, z, s: .55 + Math.random() * .3 })).concat(espalhar(LEVE ? 26 : 40, 24, 86, livre, .5, .9)); mundo.semear(pinheiro(), matPadrao, pin, true, g); pin.forEach(a => solido(a.x, a.z, .45 * a.s));
      const td = tenda(); td.position.set(...P(-4.6, -3.6, -.03)); td.rotation.y = .9; g.add(td); solido(-4.6, -3.6, 2.1);
      const L = [rocha(P(-.05, -.13, .16), [.44, .3, .36], '#8f8a84', 12), couroNoChao(P(1.5, -.9, .07), .62, '#7d5636', 3)], [ex, ez] = Q.estaca; L.push(haste(P(ex, ez, -.2), P(ex + .05, ez, 2.2), .045, .03, '#5d4636', 7), peca(new T.CylinderGeometry(.06, .06, .3, 9), '#b8431f', { p: P(ex + .04, ez, 1.85), ...O2('couro') })); for (let i = 0; i < 6; i++) L.push(haste(P(2.7 + i * .16, .6, .1 + (i % 2) * .1), P(2.8 + i * .16, 1.7, .1 + (i % 2) * .1), .07, .06, LENHA[i % 3], 8)); g.add(malha(L));
      // rastros das renas: pares de cascos na neve
      const pts = [[1.6, 5.8], ...Q.trilha], marcas = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], D = Math.hypot(c - a, d - b), n = Math.round(D / .55), an = Math.atan2(c - a, d - b); for (let j = 0; j < n; j++) for (const l of [0, 1]) { const k = (j + l * .4) / n, lado = (l ? .2 : -.2) + (j % 3) * .05; marcas.push([a + (c - a) * k + Math.cos(an) * lado, b + (d - b) * k - Math.sin(an) * lado, an]); } }
      const gm = juntar([-1, 1].map(l => peca(new T.CircleGeometry(.06, 10).rotateX(-Math.PI / 2), '#7f90ad', { p: [l * .045, 0, 0], s: [.75, 1, 1.7], r: [0, l * -.16, 0], liso: true, var: 0 }))), pg = new T.InstancedMesh(gm, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), marcas.length), o = new T.Object3D(); marcas.forEach(([x, z, a], i) => { o.position.set(x, altura(x, z) + .03, z); o.rotation.set(0, a, 0); o.scale.setScalar(1.25); o.updateMatrix(); pg.setMatrixAt(i, o.matrix); }); pg.frustumCulled = false; pg.renderOrder = 2; g.add(pg);
      const [mx, mz] = Q.manada; mundo.semear(rena(true), matPadrao, [[-4, -5], [-7, -1], [-1, -8], [3, -4], [-9, -6], [6, 1], [1, 2]].map(([x, z]) => ({ x: mx + x, z: mz + z, s: 1.12 })), true, g); mundo.semear(rena(false), matPadrao, [[-5.6, -8], [1.6, -6.4], [4.6, -7]].map(([x, z]) => ({ x: mx + x, z: mz + z, s: 1.18, g: 3.4 })), true, g); mundo.semear(mamute(), matPadrao, [[-3, 9, 1, 1.9], [4.4, 11, 1.12, 2.3], [9.4, 8.4, .62, 1.6]].map(([x, z, s, q]) => ({ x: mx + x, z: mz + z, s, g: q })), true, g);
      const au = criarAurora(); g.add(au); let k = 0, alvo = 0;
      return { gente: 'frios', fogo: true, ceu: 'neve', ar: { v: [2.6, -1.7, 1.4], cor: '#ffffff', tam: .075, alfa: 1, vento: .16, balanco: .5 }, limpar() { alvo = 1; }, get limpo() { return k; }, quadro(dt, t, cam) { au.position.set(cam.position.x, 0, cam.position.z); au.rotation.y = .62; au.material.uniforms.uT.value = t; au.material.uniforms.uA.value = suave(.55, 1, k); if (k !== alvo) { k = Math.min(1, k + dt * .3); mundo.clima(CEU.neve, CEU.limpo, k * k * (3 - 2 * k)); ar.v.set(2.6 - 2.2 * k, -1.7 + 1.2 * k, 1.4 - 1.1 * k); ar.alfa = 1 - .75 * k; ar.vento = .16 * (1 - k); } } };
    }
  };
  // as pessoas do grupo com roupas de pele costurada
  const vestir = () => frios ||= [['Ancião', '#8a6440', {}], ['Caçador', '#7a5a3e', {}], ['Mulher do grupo', '#9a7650', { pose: 'em pe' }]].map(([n, c, x]) => { const m = pessoa({ ...ELENCO[n], ...x, agasalho: c }); m.userData.nome = n; m.visible = false; cena.add(m); return m; });
  const por = (m, x, z, ox, oz) => { m.position.set(...P(x, z)); m.rotation.y = Math.atan2(ox - x, oz - z); m.userData.olharBase = m.rotation.y; m.visible = true; }; let ar = null, antes = null, bafo = null, pegadas = null;

  return {
    get atual() { return atual; },
    entrar(tipo) {
      const g = new T.Group(); cena.add(g); camp.guardar(true); const d = MONTAR[tipo](g), Q = PONTOS[tipo], turma = d.gente === 'frios' ? vestir() : ['Ancião', 'Caçador', 'Mãe'].map(quem);
      if (d.gente === 'povo') antes = turma.map(m => [m, m.position.clone(), m.rotation.y, m.userData.olharBase]); por(turma[0], 0, 0, Q.inicio[0], Q.inicio[1]); Q.gente.forEach(([x, z, a, b], i) => por(turma[i + 1], x, z, a, b)); turma.forEach(m => solido(m.position.x, m.position.z, .5));
      if (d.fogo) { camp.lar.visible = true; this.fogueira(1.5, 1.1); camp.fogueira.mostrar(true); solido(1.5, 1.1, .95); }
      camp.anciao = turma[0]; camp.gente = turma; bafo = d.fogo ? criarBafo(cena, turma) : null; pegadas = { neve: ['#8296b4', .75], seco: ['#8d6236', .5] }[tipo] ? criarPegadas(cena, ...{ neve: ['#8296b4', .75], seco: ['#8d6236', .5] }[tipo]) : null; ar = criarAr(cena); ar.definir(d.ar); mundo.clima(CEU[d.ceu]); atual = { tipo, g, ...d, turma }; Object.defineProperty(atual, 'limpo', { get: () => d.limpo }); return atual;
    },
    ceu(a, b, k) { mundo.clima(CEU[a], CEU[b ?? a], k); },
    vento(v) { if (ar) ar.alvo = v; }, pisar(x, z, giro) { pegadas?.pisar(x, z, giro); },
    por(i, x, z, ox, oz) { por(atual.turma[i], x, z, ox, oz); }, fogueira(x, z) { camp.lar.position.set(x, altura(x, z) - altura(0, 0) + .02, z); },
    sair() {
      if (!atual) return; atual.turma.forEach(m => { m.visible = false; }); antes?.forEach(([m, p, r, o]) => { m.position.copy(p); m.rotation.y = r; m.userData.olharBase = o; }); antes = null; cena.remove(atual.g); atual.g.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose?.(); }); matCouro.userData.neve.value = 0; ar.tirar(); ar = null; bafo?.tirar(); pegadas?.tirar(); bafo = pegadas = null; camp.lar.position.set(0, 0, 0); mundo.paisagem(null); mundo.clima(null); mundo.estacao(.55, 0); camp.guardar(false); atual = null;
    },
    atualizar(dt, t, cam) { if (!atual) return; ar.atualizar(dt, t, cam); bafo?.atualizar(dt, cam); atual.quadro?.(dt, t, cam); }
  };
}
