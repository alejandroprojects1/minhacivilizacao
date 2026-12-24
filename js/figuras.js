// Pessoas do grupo: corpo, rosto, roupa de couro, cabelo e expressões
import * as T from '../vendor/three.min.js';
import { peca, juntar, bola, pedraGeo, entre, sorte, suave } from './mundo.js';
import { detalhar } from './texturas.js';

export const matGente = detalhar(new T.MeshStandardMaterial({ vertexColors: true, roughness: .74, side: T.DoubleSide }));
const LEVE = matchMedia('(pointer: coarse)').matches;   // no celular, as malhas têm menos triângulos
const PELE = ['#6e4029', '#5a3321', '#7e4d32', '#64391f'];
const V = (x, y, z) => new T.Vector3(x, y, z), mix = (a, b, t) => a + (b - a) * t, sino = (x, s) => Math.exp(-x * x / (2 * s * s));
const interpola = (l, t) => { const p = Math.min(.9999, Math.max(0, t)) * (l.length - 1), i = Math.floor(p); return mix(l[i], l[i + 1], suave(0, 1, p - i)); };

// superfície a partir de uma função (u dá a volta, v percorre)
function malha(nu, nv, f, fecha = true) {
  if (LEVE && nu > 20) { nu = Math.round(nu * .7); nv = Math.round(nv * .8); }
  const p = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.push(...f(fecha && i === nu ? 0 : i / nu, j / nv));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; ix.push(a, c, b, b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); g.computeVertexNormals();
  if (fecha) { const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu, m = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, m.x, m.y, m.z); n.setXYZ(b, m.x, m.y, m.z); } } return g;
}
// tubo curvo com espessura variável: braços, pernas, tranças, mechas
export function tubo(pts, raios, lados = 9, aneis = 0) {
  if (LEVE) { lados = Math.max(4, Math.round(lados * .75)); aneis = Math.round(aneis * .7); }
  const c = new T.CatmullRomCurve3(pts.map(p => V(...p)), false, 'centripetal'), n = aneis || (pts.length - 1) * 5, q = c.computeFrenetFrames(n + 2, false);
  return malha(lados, n + 2, (u, v) => { const j = Math.round(v * (n + 2)), t = Math.min(1, Math.max(0, (j - 1) / n)), p = c.getPointAt(t), r = (j === 0 || j === n + 2) ? .0004 : interpola(raios, t), a = -u * 6.2832, N = q.normals[j], B = q.binormals[j], k = Math.cos(a) * r, l = Math.sin(a) * r; return [p.x + N.x * k + B.x * l, p.y + N.y * k + B.y * l, p.z + N.z * k + B.z * l]; });
}
const T0 = { liso: true };

// ---------- cabeça
const EX = .112, EY = .15, EZ = .128;
const relevoRosto = (x, y, z, k) => {
  const f = suave(0, .05, z), e = Math.abs(x); let d = 0;
  d += .009 * sino(y - .036, .013) * (1 - suave(.06, .09, e)); d -= .017 * sino(e - .043, .019) * sino(y - .01, .015);
  d += (.012 + .022 * suave(.02, -.03, y)) * sino(x, .0125) * suave(-.05, -.034, y) * (1 - suave(.012, .05, y)); d += .013 * sino(e - .0185, .0085) * sino(y + .035, .0095);
  d += .008 * sino(e - .062, .02) * sino(y + .022, .02); d -= .004 * sino(e - .055, .02) * sino(y + .068, .02) * (k.velho ? 2.2 : 1);
  d += .013 * sino(x, .027) * (sino(y + .0655, .0055) + 1.1 * sino(y + .0835, .0062)); d -= .01 * sino(x, .03) * sino(y + .0745, .0028); d += .009 * sino(x, .024) * sino(y + .12, .014); return d * f;
};
function geoRosto(k) {
  const g = new T.SphereGeometry(1, LEVE ? 46 : 60, LEVE ? 44 : 54), p = g.attributes.position, abre = new Float32Array(p.count * 3), sorri = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i) * EX, y = p.getY(i) * EY, z = p.getZ(i) * EZ; const d = relevoRosto(x, y, z, k), f = suave(0, .05, z), x0 = x, y0 = y;
    x *= 1 - .26 * suave(-.02, -.15, y) + .03 * sino(y - .02, .05); if (z < 0) z *= 1.06; else z *= 1 - .06 * suave(-.02, -.12, y); if (z < 0 && y < 0) z *= 1 - .3 * suave(0, -.12, y);
    p.setXYZ(i, x, y, z + d);
    const w = f * suave(-.0735, -.078, y0) * sino(x0, .045); abre[i * 3 + 1] = -.019 * w; abre[i * 3 + 2] = -.003 * w;
    const s = f * sino(Math.abs(x0) - .036, .014) * sino(y0 + .072, .016), b = f * sino(Math.abs(x0) - .058, .018) * sino(y0 + .03, .018); sorri[i * 3] = Math.sign(x0) * .006 * s; sorri[i * 3 + 1] = .0105 * s + .005 * b; sorri[i * 3 + 2] = .004 * b - .001 * s;
  }
  g.computeVertexNormals(); g.morphAttributes.position = [new T.BufferAttribute(abre, 3), new T.BufferAttribute(sorri, 3)]; g.morphTargetsRelative = true; return g;
}
// pintura do rosto em um quadro que envolve a cabeça
function pintarRosto(k) {
  const W = 1024, H = 512, cor = document.createElement('canvas'), rel = document.createElement('canvas'); cor.width = rel.width = W; cor.height = rel.height = H; const c = cor.getContext('2d'), r = rel.getContext('2d');
  const P = (x, y) => { const t = Math.acos(Math.max(-1, Math.min(1, y / EY))), s = Math.max(.05, Math.sin(t)); return [(.25 + Math.asin(Math.max(-1, Math.min(1, x / (EX * s)))) / 6.2832) * W, t / Math.PI * H]; }, esc = W / 6.2832 / EX;
  c.fillStyle = PELE[k.tom]; c.fillRect(0, 0, W, H); r.fillStyle = '#808080'; r.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { const x = sorte() * W, y = sorte() * H, q = 3 + sorte() * 16; c.globalAlpha = .035; c.fillStyle = sorte() < .5 ? '#2c130a' : '#c98458'; c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); } c.globalAlpha = 1;
  for (let i = 0; i < 5000; i++) { r.fillStyle = sorte() < .5 ? 'rgba(60,60,60,.18)' : 'rgba(190,190,190,.16)'; r.fillRect(sorte() * W, sorte() * H, 1.6, 1.6); }
  const nev = (x, y, ra, co, a, sy = 1) => { const [X, Y] = P(x, y), q = ra * esc; c.save(); c.translate(X, Y); c.scale(1, sy); const g = c.createRadialGradient(0, 0, 0, 0, 0, q); g.addColorStop(0, co); g.addColorStop(1, co.replace(/[\d.]+\)$/, '0)')); c.globalAlpha = a; c.fillStyle = g; c.fillRect(-q, -q, 2 * q, 2 * q); c.restore(); };
  for (const l of [-1, 1]) { nev(l * .043, .008, .034, 'rgba(30,12,6,1)', .5, .75); nev(l * .06, -.03, .03, 'rgba(178,88,58,1)', .3); nev(l * .02, -.045, .012, 'rgba(25,10,5,1)', .5); nev(l * .009, -.0425, .006, 'rgba(12,4,2,1)', .95, .7); }
  nev(0, -.012, .014, 'rgba(206,138,98,1)', .35, 2.2); nev(0, .075, .05, 'rgba(196,124,86,1)', .25, .6); nev(0, -.12, .03, 'rgba(190,118,82,1)', .2);
  const traco = (l, w, co, ctx = c) => { ctx.strokeStyle = co; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); l.forEach((q, i) => { const [x, y] = P(...q); if (!i) ctx.moveTo(x, y); else { const [a, b] = P(...l[i - 1]); ctx.quadraticCurveTo(a, b, (a + x) / 2, (b + y) / 2); if (i === l.length - 1) ctx.lineTo(x, y); } }); ctx.stroke(); };
  // lábios
  const labio = (l, co) => { c.fillStyle = co; c.beginPath(); l.forEach((q, i) => { const [x, y] = P(...q); c[i ? 'lineTo' : 'moveTo'](x, y); }); c.closePath(); c.fill(); };
  c.filter = 'blur(1.2px)'; labio([[-.037, -.0745], [-.02, -.0635], [-.006, -.0595], [0, -.062], [.006, -.0595], [.02, -.0635], [.037, -.0745], [0, -.0755]], k.velho ? '#54281d' : '#5f2a22'); labio([[-.037, -.0745], [0, -.0745], [.037, -.0745], [.022, -.0885], [0, -.0925], [-.022, -.0885]], k.velho ? '#6b3a2b' : '#7d4034'); c.filter = 'none';
  traco([[-.038, -.0742], [-.015, -.0752], [0, -.0744], [.015, -.0752], [.038, -.0742]], 3.4, '#1a0805');
  const ruga = (l, w = 2.2, a = .34) => { traco(l, w, `rgba(24,9,4,${a})`); traco(l, w + 1.6, 'rgba(30,30,30,.75)', r); traco(l.map(([x, y]) => [x, y + .0032]), 1.8, 'rgba(226,160,120,.16)'); };
  if (k.velho) {
    for (const [y, w] of [[.06, .055], [.073, .06], [.087, .052]]) ruga([[-w, y - .004], [-w * .5, y + .002], [0, y - .002], [w * .5, y + .002], [w, y - .004]]);
    for (const l of [-1, 1]) { ruga([[l * .024, -.034], [l * .04, -.052], [l * .047, -.074]], 3, .42); for (const d of [-.007, 0, .007]) ruga([[l * .068, .01 + d * .4], [l * .078, .01 + d], [l * .086, .009 + d * 1.7]], 1.8, .3); ruga([[l * .028, -.012], [l * .044, -.018], [l * .06, -.011]], 2, .32); ruga([[l * .007, .03], [l * .008, .04], [l * .006, .05]], 2, .32); ruga([[l * .066, -.05], [l * .07, -.07], [l * .064, -.09]], 1.6, .2); }
  } else for (const l of [-1, 1]) traco([[l * .026, -.012], [l * .043, -.0165], [l * .058, -.011]], 1.6, 'rgba(24,9,4,.22)');
  // pintura com ocre e argila
  const ponto = (x, y, q, co) => { const [X, Y] = P(x, y); c.fillStyle = co; c.beginPath(); c.ellipse(X, Y, q * (.9 + sorte() * .2), q * (.9 + sorte() * .2), sorte(), 0, 7); c.fill(); };
  if (k.pintura === 'pontos') for (const l of [-1, 1]) { for (let i = 0; i < 6; i++) ponto(l * (.022 + i * .0105), .0465 + Math.sin(i / 5 * 2.6) * .009, 3.5, '#f1e4c8'); for (let i = 0; i < 4; i++) ponto(l * (.05 + i * .01), -.03 - i * .004, 3.7, '#d98a34'); }
  if (k.pintura === 'faixas') for (const l of [-1, 1]) for (const d of [0, .0115]) traco([[l * .042, -.026 - d], [l * .062, -.024 - d], [l * .08, -.019 - d]], 5, '#c8792e');
  if (k.pintura === 'testa') { for (let i = -3; i <= 3; i++) ponto(i * .012, .072 - Math.abs(i) * .003, 3.4, '#f1e4c8'); traco([[0, -.105], [0, -.128]], 5, '#c8792e'); }
  const mapa = new T.CanvasTexture(cor); mapa.colorSpace = T.SRGBColorSpace; mapa.anisotropy = 4; return new T.MeshStandardMaterial({ map: mapa, bumpMap: new T.CanvasTexture(rel), bumpScale: k.velho ? 3.2 : 1.6, roughness: .6 });
}
const matOlho = new T.MeshStandardMaterial({ vertexColors: true, roughness: .16 }), matBrilho = new T.MeshBasicMaterial({ color: '#fff6e4' });

function criarCabeca(k) {
  const g = new T.Group(), alma = new T.Group(); alma.position.y = .13; g.add(alma);
  const rosto = new T.Mesh(geoRosto(k), pintarRosto(k)); rosto.castShadow = true; rosto.morphTargetInfluences = [0, 0]; alma.add(rosto);
  const pele = PELE[k.tom], corCab = k.cabeloCor || '#1b110d', E = k.crianca ? 1.14 : 1, olhos = [], palp = [];
  for (const l of [-1, 1]) {
    const o = new T.Group(), R = .0235 * E; o.position.set(l * .0425, .009, .0945 - (E - 1) * .02); alma.add(o); const gira = new T.Group(); o.add(gira);
    const cap = (r, a, c) => peca(new T.SphereGeometry(r, 18, 10, 0, 6.2832, 0, a).rotateX(Math.PI / 2), c, { ...T0, var: 0 });
    gira.add(new T.Mesh(juntar([peca(new T.SphereGeometry(R, 20, 14), k.velho ? '#e4d6bf' : '#efe5d3', { ...T0, var: 0 }), cap(R * 1.012, .6, '#3c1c0d'), cap(R * 1.02, .5, '#5b2f16'), cap(R * 1.03, .27, '#0b0504')]), matOlho));
    const br = new T.Mesh(new T.SphereGeometry(R * .13, 6, 5), matBrilho); br.position.set(R * .3, R * .38, R * .92); o.add(br); olhos.push(gira);
    const lid = (a, b) => { const m = new T.Mesh(juntar([peca(new T.SphereGeometry(R * 1.1, 20, 8, 0, 6.2832, a, b), pele, { ...T0, var: 0, tex: 'pele' })]), matGente); o.add(m); return m; };
    const cima = lid(0, Math.PI * .5), baixo = lid(Math.PI * .5, Math.PI * .5); baixo.rotation.x = k.velho ? .4 : .5; cima.userData.aberta = k.velho ? -.3 : k.crianca ? -.6 : -.46; cima.rotation.set(cima.userData.aberta, 0, l * (k.velho ? -.12 : -.05)); palp.push(cima);
  }
  const L = [], add = (geo, c, x = {}) => L.push(peca(geo, c, { ...T0, var: .03, ...x }));
  for (const l of [-1, 1]) { add(new T.SphereGeometry(.03, 12, 10), pele, { p: [l * .108, -.004, -.012], s: [.42, 1.15, .75], r: [0, l * .35, l * -.12], tex: 'pele' }); add(new T.TorusGeometry(.02, .0055, 6, 14), pele, { p: [l * .117, .001, -.008], s: [.7, 1.25, 1], r: [0, l * 1.25, 0], tex: 'pele' }); if (k.brinco) add(new T.TorusGeometry(.012, .003, 6, 12), k.brinco, { p: [l * .114, -.05, -.006], r: [0, l * 1.3, 0] }); }
  // cabelo: a mesma forma da cabeça, um pouco maior, com linha na testa
  const vol = { curto: .05, cheio: .34, coque: .05, trancas: .045, ralo: .035 }[k.cabelo], testa = k.cabelo === 'ralo' ? .112 : .086;
  const hc = new T.SphereGeometry(1, LEVE ? 30 : 46, LEVE ? 26 : 38), hp = hc.attributes.position; for (let i = 0; i < hp.count; i++) { const dx = hp.getX(i), dy = hp.getY(i), dz = hp.getZ(i), y = dy * EY, z = dz * EZ, linha = z > 0 ? mix(.012, testa, suave(.015, .1, z)) : mix(.012, -.075, suave(0, -.09, z)), e = suave(-.009, .012, y - linha), n = 1 + .02 * Math.sin(dx * 23) * Math.sin(dy * 19 + dz * 21), f = mix(.9, (1 + vol * (.6 + .4 * suave(-.5, .5, dy))) * n, e); hp.setXYZ(i, dx * EX * f * (k.cabelo === 'cheio' ? 1.06 : 1.01), y * f, z * f * 1.04 - (k.cabelo === 'cheio' ? .012 * e : 0)); } hc.computeVertexNormals(); add(hc, corCab, { tex: 'cabelo', var: 0 });
  if (k.cabelo === 'coque') { add(new T.SphereGeometry(.066, 18, 14), corCab, { p: [0, .16, -.06], s: [1, .85, 1], tex: 'cabelo' }); add(new T.TorusGeometry(.05, .01, 8, 20), '#c8792e', { p: [0, .128, -.05], r: [1.25, 0, 0], tex: 'couro' }); }
  if (k.cabelo === 'trancas') for (let i = 0; i < 13; i++) { const a = mix(1.95, 4.33, i / 12), x = Math.sin(a) * .108, z = Math.cos(a) * .125, c = .1 + .05 * Math.sin(i * 2.1); add(tubo([[x, .02, z], [x * 1.16, -.04, z * 1.14], [x * 1.17, -.06 - c, z * 1.15]], [.012, .013, .008], 6, 7), corCab, { tex: 'cabelo' }); add(new T.SphereGeometry(.0125, 8, 6), ['#f1e4c8', '#c8792e', '#a5341a'][i % 3], { p: [x * 1.17, -.066 - c, z * 1.15] }); }
  const barba = new T.Group(); alma.add(barba); const sob = [];
  if (k.velho) {
    const B = [], bb = (pts, r, c = '#d8d0c4') => B.push(peca(tubo(pts, r, 6, 7), c, { ...T0, tex: 'fios', var: .06 }));
    for (let f = 0; f < 3; f++) for (let i = 0; i < 15; i++) { const a = mix(-1.36, 1.36, i / 14) + (f % 2) * .09, m = Math.cos(a), x = Math.sin(a) * .092, y = -.052 - .062 * m + f * .007, z = .022 + m * (.092 - f * .012), c = (.045 + .062 * m) * (1 - f * .16); bb([[x, y + .012, z], [x * 1.06, y - c * .5, z + .02 * m], [x * .84, y - c, z + .013 * m]], [.012, .0155, .0025], ['#d8d0c4', '#c9c0b3', '#e6dfd4'][(i + f) % 3]); }
    for (const l of [-1, 1]) for (const d of [0, .006]) bb([[l * .003, -.0515 - d, .142 - d], [l * .022, -.056 - d, .136 - d], [l * .042, -.078 - d, .116]], [.006, .0085, .003], '#e2dace'); const bm = new T.Mesh(juntar(B), matGente); bm.castShadow = true; barba.add(bm);
  }
  for (const l of [-1, 1]) { const S = [], w = k.velho ? .0062 : .0042, n = k.velho ? 7 : 1; if (k.velho) for (let i = 0; i < n; i++) { const x = .02 + i * .0068; S.push(peca(tubo([[l * x, .0315 + Math.sin(i / 6 * 2.6) * .006, .123 - i * .0033], [l * (x + .012), .038 + Math.sin(i / 6 * 2.6) * .006, .127 - i * .005]], [w, .0018], 5, 4), ['#e6dfd4', '#cfc6ba'][i % 2], { ...T0, tex: 'fios' })); } else S.push(peca(tubo([[l * .021, .0325, .1235], [l * .042, .0395, .1175], [l * .066, .032, .1005]], [w * .8, w, .0014], 6, 8), corCab, { ...T0, tex: 'cabelo' })); const m = new T.Mesh(juntar(S), matGente); alma.add(m); m.userData.l = l; sob.push(m); }
  if (k.velho) { // faixa de couro com conchas
    add(malha(40, 3, (u, v) => { const a = u * 6.2832, y = .083 + .013 * Math.cos(a) * -1 + (v - .5) * .021; const s = Math.sqrt(Math.max(.05, 1 - (y / EY) ** 2)) * 1.105; return [Math.sin(a) * EX * s * 1.02, y, Math.cos(a) * EZ * s * 1.05]; }), '#8a4b26', { tex: 'couro' });
    for (let i = -4; i <= 4; i++) { const a = i * .21, y = .083 - .013 * Math.cos(a), s = Math.sqrt(1 - (y / EY) ** 2) * 1.13; add(new T.SphereGeometry(.009, 10, 8), '#f3ead8', { p: [Math.sin(a) * EX * s * 1.02, y, Math.cos(a) * EZ * s * 1.05], s: [.75, 1.15, .6], r: [0, a, 0] }); }
  }
  if (k.agasalho) { // capuz de pele, com a borda de pelo em volta do rosto
    add(new T.SphereGeometry(1, 30, 18, Math.PI / 2 + .86, Math.PI * 2 - 1.72, 0, 2.5), k.agasalho, { p: [0, .004, -.012], s: [.158, .2, .172], tex: 'couro' });
    for (let i = 0; i < 30; i++) { const a = i / 30 * 6.2832, x = Math.sin(a) * .122, y = .006 + Math.cos(a) * .17; add(new T.SphereGeometry(.027, 7, 5), ['#d9c7a8', '#c9b38f', '#e8dcc4'][i % 3], { p: [x, y, .098 - .5 * Math.abs(y) * .3], s: [1, 1.1, 1.25], tex: 'fios' }); }
  }
  const mm = new T.Mesh(juntar(L), matGente); mm.castShadow = true; alma.add(mm); if (k.crianca) g.scale.setScalar(1.16);
  let pisca = entre(1, 4), boca = 0, riso = 0;
  g.userData.expressao = (dt, t, { fala = false, humor = null, olhar = 0 }) => {
    pisca -= dt; if (pisca < -.16) pisca = entre(1.8, 5); const f = pisca < 0 ? Math.sin(Math.min(1, -pisca / .16) * 3.1416) : 0; palp.forEach(p => { const a = p.userData.aberta + (humor === 'feliz' ? .14 : 0); p.rotation.x = mix(a, .34, f); });
    const alvo = fala ? Math.max(0, .35 + .5 * Math.sin(t * 13) * Math.sin(t * 7.3 + 1) + .3 * Math.sin(t * 19)) : 0, q = 1 - Math.exp(-dt * 16); boca += (alvo - boca) * q; riso += ((humor === 'feliz' ? 1 : fala ? .12 : .22) - riso) * (1 - Math.exp(-dt * 5)); rosto.morphTargetInfluences[0] = boca; rosto.morphTargetInfluences[1] = riso; barba.position.y = -.012 * boca; barba.rotation.x = .05 * boca;
    olhos.forEach(o => { o.rotation.y = olhar + .04 * Math.sin(t * .9); }); const sb = humor === 'feliz' ? .006 : humor === 'nao' ? -.002 : fala ? .003 * Math.sin(t * 2.1) : 0; sob.forEach(s => { s.position.y += (sb - s.position.y) * q; s.rotation.z = s.userData.l * (humor === 'nao' ? .1 : 0); });
  };
  return g;
}

// ---------- corpo
const TORSO = [[-.08, .125, .1], [0, .163, .122], [.09, .15, .112], [.19, .138, .1], [.3, .162, .113], [.4, .184, .116], [.47, .172, .1], [.515, .108, .08], [.555, .062, .062], [.68, .054, .056]];
const raioTorso = y => { let i = 0; while (i < TORSO.length - 2 && y > TORSO[i + 1][0]) i++; const [a, b, c] = TORSO[i], [d, e, f] = TORSO[i + 1], t = suave(0, 1, Math.max(0, Math.min(1, (y - a) / (d - a)))); return [mix(b, e, t), mix(c, f, t)]; };
function mao(p, dir, cor, fechada) {
  const q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), V(...dir).normalize()), L = [], add = (g, x = {}) => { const h = peca(g, cor, { ...T0, var: .02, tex: 'pele', ...x }); h.applyMatrix4(new T.Matrix4().compose(V(...p), q, V(1, 1, 1))); L.push(h); };
  add(new T.SphereGeometry(.036, 14, 10), { p: [0, .035, 0], s: [.95, 1.25, .5] });
  for (let i = 0; i < 4; i++) { const x = (i - 1.5) * .0165, c = [.052, .06, .057, .045][i]; add(tubo(fechada ? [[x, .07, 0], [x, .092, .022], [x, .066, .045]] : [[x, .07, 0], [x * 1.12, .07 + c * .55, .006], [x * 1.18, .07 + c, .016]], [.0095, .009, .0072], 7, 6)); }
  add(tubo(fechada ? [[-.028, .03, .004], [-.032, .055, .03], [-.004, .068, .048]] : [[-.028, .026, .002], [-.05, .05, .012], [-.053, .074, .02]], [.012, .0105, .008], 7, 6)); return L;
}
const braco = (a, b, c, cor, fechada, manga = null) => { const d = V(...c).sub(V(...b)).normalize(); return [peca(tubo([a, [mix(a[0], b[0], .45), mix(a[1], b[1], .45), mix(a[2], b[2], .45) + .005], b, [mix(b[0], c[0], .4), mix(b[1], c[1], .4), mix(b[2], c[2], .4)], c], manga ? [.082, .076, .067, .068, .066] : [.058, .051, .041, .043, .027], 11, 20), manga || cor, { ...T0, tex: manga ? 'couro' : 'pele', var: .02 }), ...mao(V(...c).addScaledVector(d, -.012).toArray(), d.toArray(), cor, fechada)]; };
const bota = c => [peca(tubo([[c[0], .3, c[2] - .005], [c[0], .16, c[2]], [c[0], .06, c[2] + .01]], [.062, .06, .064], 11, 10), '#4f3423', { ...T0, tex: 'couro', var: .02 }), peca(new T.SphereGeometry(1, 16, 12), '#4f3423', { ...T0, p: [c[0], .05, c[2] + .06], s: [.062, .052, .135], tex: 'couro' }), peca(new T.TorusGeometry(.064, .017, 7, 16).rotateX(Math.PI / 2), '#d9c7a8', { ...T0, p: [c[0], .3, c[2] - .005], tex: 'fios' })];
const perna = (a, b, c, cor, pe) => [peca(tubo([a, [mix(a[0], b[0], .5), mix(a[1], b[1], .5), mix(a[2], b[2], .5) + .01], b, [mix(b[0], c[0], .35), mix(b[1], c[1], .35), mix(b[2], c[2], .35) - .012], c], [.09, .078, .054, .056, .034], 12, 22), cor, { ...T0, tex: 'pele', var: .02 }), peca(new T.SphereGeometry(1, 16, 12), cor, { ...T0, p: [c[0], .036, c[2] + .055], s: [.045, .036, .115], r: [0, pe * .12, 0], tex: 'pele' }), ...[-2, -1, 0, 1, 2].map(i => peca(new T.SphereGeometry(i === -2 * pe ? .017 : .0125, 8, 6), cor, { ...T0, p: [c[0] + i * .0165 + pe * .012, .021, c[2] + .163 - Math.abs(i + 2 * pe) * .0075], var: .02 }))];
// couro ajustado ao corpo; "topo" e "barra" são alturas em função do ângulo
const veste = (cor, topo, barra, { folga = .014, abre = .3, frente = 0 } = {}) => peca(malha(44, 14, (u, v) => { const a = u * 6.2832, y = mix(barra(a), topo(a), v), [rx, rz] = raioTorso(Math.max(-.02, y)), s = Math.max(0, .02 - y), d = 1 + s * abre * (1 + .16 * Math.sin(a * 7) + .1 * Math.sin(a * 11 + 1)), k = folga + .005 * Math.sin(a * 9 + y * 14); return [Math.sin(a) * (rx * d + k), y, Math.cos(a) * (rz * d + k) + frente * s * (Math.cos(a) > 0 ? 1 : .2)]; }), cor, { ...T0, tex: 'couro', var: 0 });
const contas = (n, f, cores, r = .009) => Array.from({ length: n }, (_, i) => peca(new T.SphereGeometry(r, 8, 6), cores[i % cores.length], { ...T0, p: f(i / n * 6.2832), var: .04 }));
export const DISC = ['#c2512a', '#2f8f7f', '#4c6cb8'];

// pose: 'banco', 'sentado' ou 'em pe'. A figura olha para +z. Com "anda", pernas e braços ficam soltos, para caminhar.
export function pessoa({ pose = 'sentado', tom = 0, roupa = '#b0713a', cabelo = 'curto', velho = false, crianca = false, escala = 1, objeto = null, bebe = false, pintura = null, brinco = null, anda = false, cabeloCor = null, agasalho = null, corre = false }) {
  const cor = PELE[tom], corP = agasalho ? '#6b4a32' : cor, g = new T.Group(), L = [], pe = pose === 'em pe', banco = pose === 'banco', q = pe ? .9 : banco ? .47 : .19, y = h => q + h, sobe = l => l.forEach(x => L.push(x)), P = (x, h, z) => [x, y(h), z];
  const tr = new T.Group(); g.add(tr);
  L.push(peca(malha(26, 26, (u, v) => { const a = u * 6.2832, h = mix(-.08, .68, v), [rx, rz] = raioTorso(h), c = Math.cos(a), f = c > 0 ? 1 + .05 * sino(h - .37, .05) - .03 * sino(Math.sin(a), .15) * suave(.25, .45, h) : 1; return P(Math.sin(a) * rx, h, c * rz * f); }), cor, { ...T0, tex: 'pele', var: 0 }));
  const sobeY = m => { m.translate(0, q, 0); return m; }, diag = a => .3 + .16 * Math.sin(a + .5), jag = (c, n) => a => -c - .02 * Math.abs(Math.sin(a * n)) - .012 * Math.sin(a * 5 + 1);
  if (velho) L.push(sobeY(veste(roupa, a => .33 + .1 * Math.sin(a - .4), jag(.12, 9), { folga: .016, abre: 1.6, frente: .9 })));
  else L.push(sobeY(veste(roupa, cabelo === 'curto' && !crianca ? diag : a => .4 + .04 * Math.sin(a + .5), jag(corre ? .06 : pe ? .34 : .1, 8), { abre: corre ? 1.2 : pe ? 1.15 : 1.8, frente: pe ? 0 : 1 })));
  L.push(peca(tubo([P(.12, .4, .1), P(.15, .5, .035), P(.12, .5, -.05), P(.08, .38, -.105)], [.03, .034, .034, .028], 7, 12), roupa, { ...T0, tex: 'couro' }), sobeY(peca(malha(36, 2, (u, v) => { const a = u * 6.2832, [rx, rz] = raioTorso(.05); return [Math.sin(a) * (rx + .026), .045 + v * .028, Math.cos(a) * (rz + .026)]; }), '#5b3018', { ...T0, tex: 'couro' })));
  if (agasalho) L.push(sobeY(veste(agasalho, () => .53, jag(pe ? .5 : .14, 7), { folga: .034, abre: pe ? .8 : 1.7, frente: pe ? 0 : 1 })));   // casaco costurado, do pescoço ao joelho
  if (corre) return corredor({ g, L, tom, cor, roupa, cabelo, cabeloCor, crianca, pintura, brinco, escala });
  // pernas
  const membros = [], soltar = (l, [x, h, z], fase) => { const g = juntar(l); g.translate(-x, -h, -z); const m = new T.Mesh(g, matGente); m.castShadow = true; m.position.set(x, h, z); m.userData.f = fase; tr.add(m); membros.push(m); };
  for (const l of [-1, 1]) if (anda && pe) soltar(perna(P(l * .085, .01, 0), [l * .1, .48, .035], [l * .1, .07, -.02], corP, l), P(l * .085, .01, 0), l); else sobe(pe ? perna(P(l * .085, .01, 0), [l * .1, .48, .035], [l * .1, .07, -.02], corP, l) : banco ? perna(P(l * .09, -.02, .02), [l * .15, q + .03, .4], [l * .13, .07, .43], corP, l) : perna(P(l * .09, -.02, .02), [l * .19, q + .27, .36], [l * .15, .07, .5], corP, l));
  if (agasalho) for (const l of [-1, 1]) sobe(bota(pe ? [l * .1, .07, -.02] : banco ? [l * .13, .07, .43] : [l * .15, .07, .5]));
  // braços: o esquerdo do ancião fica solto, para os gestos
  const om = l => P(l * .172, .455, -.005); let solto = null;
  for (const l of [-1, 1]) {
    if (velho && l === -1) { solto = new T.Group(); const a = om(-1); const m = new T.Mesh(juntar(braco([0, 0, 0], [-.075, -.25, .1], [.015, -.27, .33], cor, false, agasalho)), matGente); m.castShadow = true; solto.position.set(...a); solto.add(m); tr.add(solto); continue; }
    if ((objeto === 'cajado' || objeto === 'lanca') && l === 1) sobe(braco(om(1), P(.29, .21, .1), P(.3, .33, .33), cor, true, agasalho));
    else if (bebe) sobe(braco(om(l), P(l * .255, .2, .07), P(-l * .04, .2 + (l > 0 ? .05 : 0), .225), cor, true, agasalho));
    else if (pe && anda) soltar(braco(om(l), P(l * .235, .19, -.02), P(l * .235, -.07, .07), cor, false, agasalho), om(l), -l * .6);
    else if (pe) sobe(braco(om(l), P(l * .235, .19, -.02), P(l * .235, -.07, .07), cor, false, agasalho));
    else sobe(braco(om(l), P(l * .25, .22, .12), P(l * .16, .3, .35), cor, false, agasalho));
  }
  // adornos
  const colar = (r, queda, cores, n, tam) => sobe(contas(n, a => { const f = Math.cos(a), h = .52 - queda * (.5 + .5 * f), [rx, rz] = raioTorso(Math.min(.5, h)); return P(Math.sin(a) * Math.min(r, rx + .012), h, f * (Math.min(r, rz + .016))); }, cores, tam));
  if (velho) { colar(.1, .06, ['#f3ead8', '#c8792e'], 26, .0095); colar(.2, .16, DISC, 36, .0115); colar(.22, .25, ['#e9dcc0', '#7a4526', '#e9dcc0'], 44, .009); }
  else if (cabelo !== 'curto' && !agasalho) colar(.1, .07, ['#f3ead8', '#a5341a', '#d98a34'], 24, .009);
  if (!crianca && !velho && !anda && !agasalho) sobe(contas(16, a => { const p = pe ? P(.235, -.045, .062) : P(.17, .3, .33); return [p[0] + Math.cos(a) * .034, p[1] + Math.sin(a) * .034 * (pe ? .3 : 1), p[2] + (pe ? Math.sin(a) * .034 : 0)]; }, ['#d98a34', '#f3ead8'], .0065));
  if (velho) { // manto de couro nas costas
    L.push(peca(malha(34, 16, (u, v) => { const a = mix(1.25, 5.03, u), h = mix(.485, -.4, v), [rx, rz] = raioTorso(Math.max(.05, h)), k = 1.16 + v * .85 + .05 * Math.sin(a * 8) * v, bx = Math.sin(a) * (rx + .02) * k, bz = Math.cos(a) * (rz + .03) * k; return P(bx, h - .05 * Math.abs(Math.sin(a * 6)) * (v > .95 ? 1 : 0), bz - .02 * v); }, false), '#7c4a28', { ...T0, tex: 'couro', var: 0 }));
    sobe(contas(15, a => { const t = mix(1.4, 4.9, a / 6.2832); return P(Math.sin(t) * .19, .47, Math.cos(t) * .135); }, ['#f3ead8', '#7a4526'], .009));
  }
  if (objeto === 'cajado') {
    L.push(peca(tubo([[.31, 0, .4], [.335, .5, .385], [.305, .95, .365], [.325, 1.5, .35], [.29, 1.66, .35]], [.021, .023, .02, .022, .012], 9, 26), '#7b5534', { ...T0, tex: 'casca' }), peca(tubo([[.322, 1.44, .352], [.38, 1.55, .35], [.385, 1.64, .35]], [.016, .013, .006], 7, 8), '#7b5534', { ...T0, tex: 'casca' }), peca(new T.CylinderGeometry(.027, .027, .07, 10), '#a5341a', { ...T0, p: [.322, 1.36, .352], tex: 'couro' }));
    for (const [x, c] of [[.29, .17], [.38, .13]]) { for (let i = 0; i < c * 70; i++) L.push(peca(new T.SphereGeometry(.0085, 7, 5), DISC[i % 3], { ...T0, p: [x + .012 * Math.sin(i), 1.6 - i * .0165, .35] })); L.push(peca(new T.SphereGeometry(.018, 9, 7), '#f3ead8', { ...T0, p: [x, 1.585 - c * 70 * .0165, .35], s: [.55, 1.3, .4] })); }
  }
  if (objeto === 'lanca') L.push(peca(tubo([[.3, 0, .35], [.31, 1, .34], [.3, 2, .33]], [.014, .016, .012], 7, 16), '#7b5534', { ...T0, tex: 'casca' }), peca(new T.ConeGeometry(.036, .18, 5), '#8c8078', { p: [.3, 2.08, .33], s: [1, 1, .4], tex: 'rocha' }), peca(new T.CylinderGeometry(.018, .018, .07, 8), '#5b3018', { ...T0, p: [.3, 1.98, .33], tex: 'couro' }));
  if (bebe) L.push(bola(P(0, .27, .2), .11, '#c08a55', [1.55, .95, .9], 2, { tex: 'couro' }), bola(P(.13, .35, .2), .068, PELE[2], [1, 1, 1], 2, { tex: 'pele' }), bola(P(.135, .375, .19), .066, '#1b110d', [1, .8, 1], 2, { tex: 'cabelo' }));
  const corpo = new T.Mesh(juntar(L), matGente); corpo.castShadow = corpo.receiveShadow = true; tr.add(corpo);
  const cab = criarCabeca({ tom, cabelo: velho ? 'ralo' : cabelo, cabeloCor: velho ? '#d8d0c4' : cabeloCor, velho, crianca, pintura, brinco, agasalho }); cab.position.set(0, y(.6), .012); tr.add(cab);
  g.scale.setScalar(escala); g.userData = { cabeca: cab, corpo: tr, solto, velho, membros, fase: entre(0, 6), alturaOlhos: (y(.6) + .139 * (crianca ? 1.16 : 1)) * escala, expressao: cab.userData.expressao }; return g;
}

// quem corre: a mesma pessoa, com quadril, ombros, joelhos e cotovelos que dobram. Usada na Corrida do Conhecimento
const QUADRIL = .92;
function corredor({ g, L, tom, cor, roupa, cabelo, cabeloCor, crianca, pintura, brinco, escala }) {
  const P = (x, h, z) => [x, .9 + h, z], peso = { ...T0, tex: 'pele', var: .02 }, raiz = new T.Group(), tronco = new T.Group(); g.clear(); g.add(raiz); raiz.add(tronco); raiz.position.y = QUADRIL;
  const parte = (l, pai, onde) => { const m = new T.Mesh(juntar(l), matGente), j = new T.Group(); m.castShadow = true; j.position.set(...onde); j.add(m); pai.add(j); return j; };
  // dois colares: um de contas, junto ao pescoço, e as tornozeleiras, que mostram bem o passo de quem é visto de costas
  L.push(...contas(24, a => { const f = Math.cos(a), h = .52 - .07 * (.5 + .5 * f), [rx, rz] = raioTorso(Math.min(.5, h)); return P(Math.sin(a) * Math.min(.1, rx + .012), h, f * (Math.min(.1, rz + .016))); }, ['#f3ead8', '#a5341a', '#d98a34'], .0095));
  const corpo = new T.Mesh(juntar(L), matGente); corpo.castShadow = true; corpo.position.y = -QUADRIL; tronco.add(corpo);
  // a saia fica presa ao quadril, e não ao tronco: cobre bem quem se inclina, pula ou escorrega
  const saia = new T.Mesh(juntar([veste(roupa, () => .07, a => -.19 - .02 * Math.abs(Math.sin(a * 8)) - .012 * Math.sin(a * 5 + 1), { folga: .02, abre: 2 })]), matGente); saia.castShadow = true; saia.position.y = .9 - QUADRIL; raiz.add(saia);
  const lados = [-1, 1].map(l => {
    const coxa = parte([peca(tubo([[0, .03, 0], [l * .004, -.2, .018], [l * .008, -.43, .012]], [.092, .08, .055], 12, 14), cor, peso), peca(tubo([[0, .05, 0], [l * .002, -.07, .008], [l * .004, -.17, .016]], [.1, .1, .094], 12, 8), roupa, { ...T0, tex: 'couro', var: .02 })], raiz, [l * .088, -.02, 0]);
    const joelho = parte([peca(new T.SphereGeometry(.055, 12, 10), cor, { ...peso, p: [0, 0, .004] }), peca(tubo([[0, .01, 0], [0, -.13, -.014], [0, -.4, -.01]], [.052, .058, .033], 12, 12), cor, peso), ...contas(12, a => [Math.sin(a) * .044, -.355, -.01 + Math.cos(a) * .044], ['#f3ead8', '#a5341a'], .0095)], coxa, [l * .008, -.43, .012]);
    const pe = parte([peca(new T.SphereGeometry(1, 16, 12), cor, { ...peso, p: [0, -.026, .052], s: [.045, .036, .118], r: [0, l * .1, 0] }), ...[-2, -1, 0, 1, 2].map(i => peca(new T.SphereGeometry(i === -2 * l ? .017 : .0125, 8, 6), cor, { ...peso, p: [i * .0165 + l * .012, -.04, .162 - Math.abs(i + 2 * l) * .0075] }))], joelho, [0, -.41, -.01]);
    const ombro = parte([peca(new T.SphereGeometry(.057, 12, 10), cor, peso), peca(tubo([[0, .01, 0], [l * .022, -.13, 0], [l * .034, -.265, -.004]], [.058, .05, .041], 11, 12), cor, peso)], tronco, [l * .176, .9 + .455 - QUADRIL, -.005]);
    const cotovelo = parte([peca(new T.SphereGeometry(.041, 10, 8), cor, peso), peca(tubo([[0, .005, 0], [0, -.12, .004], [0, -.25, .006]], [.041, .042, .028], 10, 10), cor, peso), ...mao([0, -.24, .006], [0, -1, .05], cor, false), ...contas(12, a => [Math.sin(a) * .033, -.215, .006 + Math.cos(a) * .033], ['#d98a34', '#f3ead8'], .0075)], ombro, [l * .034, -.265, -.004]);
    return { coxa, joelho, pe, ombro, cotovelo };
  });
  const cab = criarCabeca({ tom, cabelo, cabeloCor, crianca, pintura, brinco }); cab.position.set(0, .9 + .6 - QUADRIL, .012); tronco.add(cab);
  g.scale.setScalar(escala); g.userData = { raiz, tronco, cabeca: cab, lados, quadril: QUADRIL, expressao: cab.userData.expressao }; return g;
}

// antebraço e mão de quem joga, segurando a pedra lascada
export function maoComPedra() {
  const cor = PELE[0], d = V(-.3, .42, -.75).normalize(), g = new T.Group(), em = k => d.toArray().map(v => v * k);
  const M = new T.Mesh(juntar([peca(tubo([em(-.62), em(-.32), em(-.06), em(.045)], [.06, .054, .031, .029], 14, 18), cor, { ...T0, tex: 'pele', var: 0 }), ...mao([0, 0, 0], d.toArray(), cor, true)]), matGente);
  const pd = pedraGeo(4, 2), p = pd.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1.05 - .55 * Math.max(0, y); p.setXYZ(i, p.getX(i) * .05 * k, y * .088, p.getZ(i) * .024 * k); }
  const P = new T.Mesh(juntar([peca(pd, ['#b3a698', '#9c8f83', '#c4b7a8'], { tex: 'rocha', var: .07 })]), matGente); P.position.set(-.045, .095, -.06); P.rotation.set(-.35, .35, .35); g.add(M, P); return g;
}
