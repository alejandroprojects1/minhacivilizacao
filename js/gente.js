// Pessoas, fogueira, objetos do acampamento e abrigo
import * as T from '../vendor/three.min.js';
import { peca, juntar, haste, bola, matPadrao, altura, entre } from './mundo.js';

const PELE = ['#5d3722', '#4b2b1b', '#6d4229', '#54311f'];

// pose: 'sentado' ou 'em pe'. A figura olha para +z.
export function pessoa({ pose = 'sentado', tom = 0, roupa = '#b0713a', cabelo = 'curto', barba = false, escala = 1, objeto = null, faixa = true, bebe = false }) {
  const p = PELE[tom], g = new T.Group(), L = [], sent = pose === 'sentado', q = sent ? .2 : .88, o = q + .52, cr = { var: .035 };
  // tronco
  L.push(peca(new T.CylinderGeometry(.19, .15, .5, 8, 1), p, { p: [0, q + .27, 0], s: [1, 1, .68], ...cr }), bola([0, o - .01, 0], .19, p, [1.02, .42, .66], 1, cr), haste([0, o, 0], [0, o + .13, .02], .065, .06, p, 6, cr));
  // roupa de pele: saia e faixa no ombro
  if (sent) L.push(peca(new T.CylinderGeometry(.18, .27, .24, 8), roupa, { p: [0, q + .06, .05], s: [1.05, 1, .95] }));
  else L.push(peca(new T.CylinderGeometry(.165, .25, .46, 8), roupa, { p: [0, q - .12, 0], s: [1.05, 1, .8] }));
  if (faixa) L.push(peca(new T.CylinderGeometry(.205, .175, .3, 8), roupa, { p: [0, q + .27, 0], s: [1, 1, .74], r: [0, 0, .1] }), haste([-.1, q + .36, .11], [.13, o + .05, .02], .055, .05, roupa, 5), haste([.13, o + .05, .02], [-.05, q + .38, -.13], .05, .05, roupa, 5));
  const membro = (a, b, c, r) => L.push(haste(a, b, r, r * .82, p, 6, cr), haste(b, c, r * .84, r * .6, p, 6, cr), bola(b, r * .86, p, [1, 1, 1], 0, cr));
  for (const l of [-1, 1]) {
    if (sent) { membro([l * .1, q + .02, .05], [l * .2, q + .22, .4], [l * .16, .05, .5], .085); L.push(peca(new T.BoxGeometry(.09, .06, .2), p, { p: [l * .16, .03, .58] })); }
    else { membro([l * .09, q, 0], [l * .1, .46, .03], [l * .1, .06, -.01], .085); L.push(peca(new T.BoxGeometry(.09, .06, .21), p, { p: [l * .1, .03, .05] })); }
    const om = [l * .2, o - .03, 0];
    if (sent) { const seg = objeto === 'cajado' && l === 1; membro(om, seg ? [.33, o - .22, .16] : [l * .26, o - .27, .1], seg ? [.32, o - .12, .4] : [l * .17, q + .27, .38], .055); L.push(bola(seg ? [.32, o - .11, .42] : [l * .17, q + .28, .41], .055, p, [1, .8, 1.1], 1, cr)); }
    else if (objeto === 'lanca' && l === 1) { membro(om, [.33, o - .24, .06], [.33, o - .12, .3], .055); L.push(bola([.33, o - .11, .32], .055, p)); }
    else if (bebe) { membro(om, [l * .27, o - .27, .06], [-l * .06, o - .25, .22], .055); }
    else { membro(om, [l * .27, o - .27, -.03], [l * .24, o - .52, .07], .055); L.push(bola([l * .24, o - .56, .08], .055, p, [.8, 1.2, .9])); }
  }
  if (objeto === 'cajado') L.push(haste([.33, 0, .46], [.31, 1.45, .4], .022, .028, '#7b5534', 5));
  if (objeto === 'lanca') L.push(haste([.34, 0, .34], [.32, 2.02, .3], .017, .015, '#7b5534', 5), peca(new T.ConeGeometry(.04, .16, 4), '#8c8078', { p: [.32, 2.09, .3], s: [1, 1, .4] }));
  if (bebe) L.push(bola([0, o - .2, .2], .13, '#c08a55', [1.25, .85, .85], 1), bola([.12, o - .1, .22], .08, PELE[2], [1, 1, 1], 1, cr));
  const corpo = new T.Mesh(juntar(L), matPadrao); corpo.castShadow = true; g.add(corpo);

  // cabeça, separada para poder olhar em volta
  const H = [], y = .13, sm = { var: .025 };
  H.push(bola([0, y, 0], .135, p, [.88, 1.08, .98], 2, sm), bola([0, y - .075, .045], .085, p, [.9, .8, .95], 1, sm), bola([0, y - .015, .137], .024, p, [1.25, 1, 1], 1, sm));
  const cc = barba ? '#cfc6ba' : '#1d1311';
  for (const l of [-1, 1]) H.push(bola([l * .047, y + .022, .112], .021, '#f4ead9', [1.15, .8, .6], 1, { var: 0 }), bola([l * .046, y + .022, .124], .012, '#1a0f0c', [1, 1, .6], 1, { var: 0 }), peca(new T.BoxGeometry(.045, .01, .02), cc, { p: [l * .048, y + .06, .118], r: [0, l * .25, l * .06] }), bola([l * .12, y, -.005], .03, p, [.45, 1, .8], 1, sm));
  H.push(peca(new T.BoxGeometry(.055, .013, .02), '#38170f', { p: [0, y - .065, .128] }));
  if (cabelo === 'curto') H.push(bola([0, y + .035, -.02], .142, cc, [.93, 1, 1], 2, { var: .15 }));
  if (cabelo === 'cheio') H.push(bola([0, y + .06, -.045], .185, cc, [1, .95, .95], 2, { var: .2 }));
  if (cabelo === 'coque') H.push(bola([0, y + .035, -.02], .142, cc, [.93, 1, 1], 2, { var: .15 }), bola([0, y + .17, -.07], .075, cc, [1, .9, 1], 1, { var: .2 }));
  if (barba) H.push(bola([0, y - .12, .065], .075, cc, [.95, 1.05, .75], 1, { var: .1 }));
  if (barba || cabelo === 'coque') for (const l of [-1, 1]) for (const k of [0, 1]) H.push(peca(new T.BoxGeometry(.035, .007, .008), '#d98a3a', { p: [l * .078, y - .015 - k * .02, .1], r: [0, l * .75, 0], var: 0 }));
  // o cabelo não cobre o rosto: corta o que passaria da testa
  const cab = new T.Mesh(juntar(H.filter(Boolean)), matPadrao); cab.position.set(0, o + .1, .01); cab.castShadow = true; g.add(cab);
  g.scale.setScalar(escala); g.userData = { cabeca: cab, corpo, fase: entre(0, 6), alturaOlhos: (o + .24) * escala };
  return g;
}

export function criarAcampamento(cena, mundo) {
  const por = (o, x, z, olhar = null, dy = 0) => { o.position.set(x, altura(x, z) + dy, z); if (olhar) o.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); cena.add(o); return o; };
  const gente = [];
  const add = (nome, cfg, x, z, olhar, fala) => { const m = por(pessoa(cfg), x, z, olhar, -.025); Object.assign(m.userData, { nome, fala, olharBase: m.rotation.y }); gente.push(m); mundo.obstaculos.push({ x, z, r: .5 }); return m; };
  const anciao = add('Ancião', { tom: 1, roupa: '#a5673a', barba: true, objeto: 'cajado' }, -.75, -2.35, [0, 0]);
  add('Mulher do grupo', { tom: 2, roupa: '#c58a4f', cabelo: 'coque' }, 1.75, -1.75, [0, 0], 0);
  add('Menina', { tom: 0, roupa: '#8f5530', cabelo: 'cheio', escala: .72 }, -2.35, -.5, [0, 0], 2);
  add('Menino', { tom: 3, roupa: '#c58a4f', cabelo: 'curto', escala: .66, faixa: false }, -2.3, .75, [0, 0], 1);
  add('Caçador', { pose: 'em pe', tom: 3, roupa: '#8a5530', objeto: 'lanca', cabelo: 'curto' }, 6.6, -4.6, [16, -14], 3);
  add('Mãe', { pose: 'em pe', tom: 0, roupa: '#b57a44', cabelo: 'cheio', bebe: true }, -4.4, -3.2, [0, -.5], 4);

  // fogueira
  const F = [], tr = ['#5a3d2a', '#4a3022', '#6b4a32'];
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; F.push(peca(new T.DodecahedronGeometry(.17, 0), ['#6e5b50', '#85705f', '#5b4a42'], { p: [Math.cos(a) * .62, .06, Math.sin(a) * .62], r: [i, i * 2, 0], s: [1, .75, 1.1] })); }
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + .3; F.push(haste([Math.cos(a) * .5, .05, Math.sin(a) * .5], [Math.cos(a + .3) * -.06, .34, Math.sin(a + .3) * -.06], .055, .04, tr, 5)); }
  const base = new T.Mesh(juntar(F), matPadrao); base.receiveShadow = true; por(base, 0, 0);
  const y0 = altura(0, 0);
  const cinza = new T.Mesh(new T.CircleGeometry(.55, 12).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#7a2a10' })); cinza.position.set(0, y0 + .035, 0); cena.add(cinza);
  const chamas = [['#e8420f', .3, .85, 0], ['#ff8f1f', .21, .62, 1.4], ['#ffe27a', .12, .38, 2.6]].map(([c, r, h, f], i) => { const m = new T.Mesh(new T.ConeGeometry(r, h, 6, 3).translate(0, h / 2, 0), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: i ? .95 : .85, depthWrite: false, fog: false })); m.renderOrder = 3 + i; m.position.set(0, y0 + .08, 0); m.userData = { f, b: m.geometry.attributes.position.array.slice(), h }; cena.add(m); return m; });
  const NB = 26, fp = new Float32Array(NB * 3), fv = Array.from({ length: NB }, (_, i) => ({ v: i / NB, a: entre(0, 6.28), k: entre(.5, 1.2) }));
  const fag = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(fp, 3)), new T.PointsMaterial({ color: '#ffb04a', size: .035, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false })); fag.frustumCulled = false; cena.add(fag);
  const luz = new T.PointLight('#ff8a3a', 9, 11, 1.6); luz.position.set(0, y0 + .9, 0); cena.add(luz);
  mundo.obstaculos.push({ x: 0, z: 0, r: .95 });

  // objetos espalhados: peles, troncos, cabaças e restos do abrigo levado pela chuva
  const O = [], P = (x, z, y = 0) => [x, altura(x, z) + y, z];
  [[-.75, -2.4], [1.75, -1.8], [-2.4, -.5], [-2.35, .75], [.3, 2.6]].forEach(([x, z], i) => O.push(peca(new T.CylinderGeometry(.55, .62, .05, 9), ['#9c6a3e', '#b98452', '#7d5231'][i % 3], { p: P(x, z, .02), s: [1.15, 1, .85], r: [0, i, 0] })));
  O.push(haste(P(2.7, .35, .17), P(2.1, 1.95, .17), .19, .17, tr, 8));
  [[2.7, -2.5, .16], [2.98, -2.2, .12]].forEach(([x, z, r]) => O.push(bola(P(x, z, r), r, '#c98d3f', [1, 1.1, 1], 1), haste(P(x, z, r * 1.9), P(x, z, r * 2.9), r * .4, r * .28, '#a86f2c', 6)));
  [[-5.4, 3.4, .5], [-6.1, 3.9, 1.3], [-5, 4.3, 2.4], [-5.8, 4.7, .2]].forEach(([x, z, a]) => O.push(haste(P(x, z, .05), P(x + Math.cos(a) * 1.7, z + Math.sin(a) * 1.7, .1), .04, .03, tr, 5)));
  O.push(peca(new T.CylinderGeometry(.8, .9, .08, 7), '#a5854a', { p: P(-5.2, 4.1, .06), s: [1.2, 1, .7], r: [.06, .6, .04] }));
  const obj = new T.Mesh(juntar(O), matPadrao); obj.castShadow = obj.receiveShadow = true; cena.add(obj);

  // fumaça leve
  return {
    gente, anciao, luz, brilho: 1,
    atualizar(dt, t, jog, falando) {
      for (const m of chamas) { const a = m.geometry.attributes.position, b = m.userData.b; for (let i = 0; i < a.count; i++) { const h = b[i * 3 + 1] / m.userData.h; a.setX(i, b[i * 3] + Math.sin(t * 7 + h * 5 + m.userData.f) * .075 * h); a.setZ(i, b[i * 3 + 2] + Math.cos(t * 6 + h * 4 + m.userData.f) * .07 * h); } a.needsUpdate = true; m.scale.y = 1 + .16 * Math.sin(t * 9 + m.userData.f) + .08 * Math.sin(t * 23 + m.userData.f); }
      luz.intensity = (8 + Math.sin(t * 11) * 1 + Math.sin(t * 27) * .8) * this.brilho;
      fv.forEach((f, i) => { f.v = (f.v + dt * .38 * f.k) % 1; fp.set([Math.cos(f.a + f.v * 3) * .22 * (1 + f.v), y0 + .3 + f.v * 2.3, Math.sin(f.a + f.v * 3) * .22 * (1 + f.v)], i * 3); }); fag.geometry.attributes.position.needsUpdate = true;
      for (const g of gente) {
        const u = g.userData, dx = jog.x - g.position.x, dz = jog.z - g.position.z, d = Math.hypot(dx, dz);
        let yaw = Math.sin(t * .35 + u.fase) * .3, pit = 0;
        if (d < 5.5 || falando === g) { yaw = Math.atan2(dx, dz) - g.rotation.y; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); yaw = Math.max(-1.1, Math.min(1.1, yaw)); pit = -Math.atan2(jog.y - (g.position.y + u.alturaOlhos), Math.max(.8, d)); }
        const k = 1 - Math.exp(-dt * 4); u.cabeca.rotation.y += (yaw - u.cabeca.rotation.y) * k; u.cabeca.rotation.x += (Math.max(-.5, Math.min(.35, pit)) + (falando === g ? Math.sin(t * 6) * .035 : 0) - u.cabeca.rotation.x) * k;
        u.corpo.scale.y = 1 + Math.sin(t * 1.5 + u.fase) * .006;
      }
    }
  };
}

// lugar da escavação
export function criarEscavacao(cena, mundo, x, z) {
  const g = new T.Group(), y = altura(x, z), L = [];
  L.push(peca(new T.CylinderGeometry(1.35, 1.7, .22, 11), ['#8a5a38', '#7a4d30', '#97663f'], { p: [0, .05, 0] }), peca(new T.CylinderGeometry(.95, 1.1, .05, 10), '#5f3b26', { p: [0, .17, 0] }));
  L.push(bola([.1, .2, .05], .2, '#e2cfab', [1.25, .6, .9], 2), bola([-.38, .19, .3], .1, '#d8c39c', [2.2, .5, .7], 1), bola([.5, .19, -.25], .13, '#77706a', [1, .5, 1.5], 0));
  for (let i = 0; i < 9; i++) { const a = i * .7; L.push(peca(new T.DodecahedronGeometry(.13 + (i % 3) * .05, 0), ['#8a6a50', '#a07d5e'], { p: [Math.cos(a) * 1.5, .1, Math.sin(a) * 1.5], r: [i, i, 0] })); }
  const m = new T.Mesh(juntar(L), matPadrao); m.castShadow = m.receiveShadow = true; g.add(m); g.position.set(x, y, z); cena.add(g); mundo.obstaculos.push({ x, z, r: 1.25 }); return g;
}

// pedra das mensagens: a face lisa recebe a pintura
export function criarPedra(cena, mundo, x, z, olhar) {
  const g = new T.Group(), geo = new T.BoxGeometry(2.7, 2.7, .8, 4, 4, 1), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), r = Math.hypot(X / 1.35, Math.max(-.2, Y) / 1.35), k = r > .95 ? .95 / r * (1 + .07 * Math.sin(X * 5 + Y * 3)) : 1; a.setXYZ(i, X * k, Y > -.3 ? Y * k : Y, Z > 0 ? .4 - .02 * r : Z * (1 - .45 * Math.max(0, Y + 1) / 2.4)); }
  const m = new T.Mesh(juntar([peca(geo, ['#c4a07c', '#bd9874', '#c9a784'], { p: [0, 1.05, 0], var: .03 }), peca(new T.DodecahedronGeometry(.4, 0), '#a5866a', { p: [1.35, .1, .25] }), peca(new T.DodecahedronGeometry(.28, 0), '#94765c', { p: [-1.3, .08, .35] })]), matPadrao); m.castShadow = m.receiveShadow = true; g.add(m);
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  const face = new T.Mesh(new T.PlaneGeometry(1.75, 1.75), new T.MeshLambertMaterial({ map: tex, emissive: '#fff', emissiveMap: tex, emissiveIntensity: .3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); face.position.set(0, 1.22, .425); face.receiveShadow = true; g.add(face);
  g.position.set(x, altura(x, z) - .1, z); g.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); cena.add(g); mundo.obstaculos.push({ x, z, r: 1.35, pedra: true });
  return { x, z, frente: [x + Math.sin(g.rotation.y) * 3.1, z + Math.cos(g.rotation.y) * 3.1], pintar(faz) { const c = cv.getContext('2d'); c.clearRect(0, 0, 512, 512); faz(c, 512); tex.needsUpdate = true; } };
}

// galhos e capim para colher
export function material3d(tipo) {
  const L = [];
  if (tipo === 'galho') { for (let i = 0; i < 4; i++) L.push(haste([-.75 + i * .1, .06 + i * .045, -.12 + i * .08], [.75 - i * .06, .1 + (i % 2) * .09, .14 - i * .09], .042, .028, ['#7a5638', '#8f6846'], 5)); L.push(haste([.3, .12, .05], [.62, .42, .2], .024, .014, '#8f6846', 4), haste([-.2, .14, 0], [-.42, .42, -.18], .024, .014, '#7a5638', 4)); }
  else for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .04 + (i % 7) * .035; L.push(peca(new T.ConeGeometry(.035, .75 + (i % 5) * .1, 3), ['#d9ad55', '#c89a45', '#e6c472'], { p: [Math.cos(a) * r, .4, Math.sin(a) * r], r: [Math.sin(a) * .28, 0, -Math.cos(a) * .28] })); }
  const g = new T.Group(), m = new T.Mesh(juntar(L), matPadrao); m.castShadow = true; g.add(m);
  const anel = new T.Mesh(new T.RingGeometry(.85, .95, 28).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: .8, depthWrite: false })); anel.position.y = .08; g.add(anel); g.userData.anel = anel;
  return g;
}

// abrigo em partes, para aparecer sendo erguido
export function criarAbrigo() {
  const g = new T.Group(), partes = [], tr = ['#7a5638', '#6a4a30'], R = 1.7, A = 2.05, n = 11;
  const arco = (a, h) => [Math.cos(a) * R * Math.cos(h), A * Math.sin(h), Math.sin(a) * R * Math.cos(h)];
  const add = L => { const m = new T.Mesh(juntar(L), matPadrao); m.castShadow = m.receiveShadow = true; m.scale.setScalar(.0001); g.add(m); partes.push(m); };
  const porta = Math.PI / 2;     // abertura em +z
  for (let i = 0; i < n; i++) { const a = porta + .42 + i / (n - 1) * (6.283 - .84), L = []; for (let k = 0; k < 4; k++) L.push(haste(arco(a, k * .39), arco(a, (k + 1) * .39), .045 - k * .006, .04 - k * .006, tr, 5)); add(L); }
  for (const h of [.4, .85]) { const L = []; for (let i = 0; i < n - 1; i++) { const p = k => porta + .42 + k / (n - 1) * (6.283 - .84); L.push(haste(arco(p(i), h), arco(p(i + 1), h), .025, .025, tr, 4)); } add(L); }
  // forro de palha, para não ficar vazado
  { const f = new T.SphereGeometry(1, 14, 6, porta + .42, 6.283 - .84, 0, Math.PI / 2 - .02); const m = new T.Mesh(juntar([peca(f, ['#8f6a30', '#7d5a28', '#9b7436'], { s: [R * 1.02, A * 1.01, R * 1.02] })]), new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })); m.castShadow = true; m.scale.setScalar(.0001); g.add(m); partes.push(m); }
  const pal = ['#c99c4c', '#b98a3e', '#d9b064', '#a97b36'];
  for (let f = 0; f < 4; f++) { const L = []; for (let i = 0; i < 32; i++) { const a = porta + (f < 2 ? .5 : f < 3 ? .3 : 0) + i / 31 * (6.283 - (f < 2 ? 1 : f < 3 ? .6 : 0)), h = .1 + f * .36, b = arco(a, h), t = arco(a, h + .46), k = 1.08 + (3 - f) * .012; L.push(haste([t[0] * (k - .02), t[1] + .05, t[2] * (k - .02)], [b[0] * (k + .05), Math.max(.02, b[1] - .06), b[2] * (k + .05)], .05, .19 - f * .02, pal, 4, { var: .1 })); } add(L); }
  g.userData.erguer = t => partes.forEach((p, i) => { const k = Math.min(1, Math.max(0, (t - i * .13) / .4)), e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); p.scale.setScalar(Math.max(.0001, k === 0 ? .0001 : e)); });
  g.userData.duracao = partes.length * .13 + .5;
  return g;
}
