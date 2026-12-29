// Pessoas das jornadas. Os corpos partem da malha livre do MakeHuman, em cinco idades; os rostos misturam cabeças da biblioteca Rocketbox (Microsoft, licença MIT); roupa, contas, cabelo e pintura foram feitos para este jogo.
// Ficar de pé e andar vêm de capturas de movimento de pessoas de verdade (CMU); sentar, segurar e contar história são poses feitas à mão. A figura olha para +z.
import * as T from '../vendor/three.min.js';
import { peca, juntar, pedraGeo, entre, suave } from './mundo.js';
import { detalhar, camada } from './texturas.js';
import { modelo, textura, esqueleto } from './pecas.js';

export const matGente = detalhar(new T.MeshStandardMaterial({ vertexColors: true, roughness: .74, side: T.DoubleSide }));
const LEVE = matchMedia('(pointer: coarse)').matches;   // no celular, as malhas têm menos triângulos
const PELE = ['#6e4029', '#5a3321', '#7e4d32', '#64391f'];
const V = (x, y, z) => new T.Vector3(x, y, z), CIMA = V(0, 1, 0), mix = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), aos = (dt, k) => 1 - Math.exp(-dt * k);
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
export const DISC = ['#c2512a', '#2f8f7f', '#4c6cb8'];

// ---------- o que vem dos arquivos
let M = null, OSSO = {}, JUNTAS = {}, NB = 0; const TX = {};
// cada rosto tem a sua pintura de pele; o relevo é de três idades, e a máscara dos fios e a tinta servem para todos
const RELEVO = { anciao: 'velho', idosa: 'velho', homem1: 'homem', homem2: 'homem' }, DO_GRUPO = ['anciao', 'mulher1', 'mulher2', 'homem1', 'menino', 'menina'], OUTROS = ['homem2', 'mulher3', 'idosa'];
export async function prepararGente() {
  const pega = (chave, nome, cor = false) => textura(nome, { cor, nitidez: 8 }).then(t => { TX[chave] = t; esperando.get(chave)?.forEach(m => { m.map = t; m.needsUpdate = true; }); }), rosto = n => pega(n, `cenario/rosto_${n}`, true);
  const [m, r] = await Promise.all([modelo('cenario/gente'), modelo('cenario/rostos'), ...DO_GRUPO.map(rosto), ...['velho', 'homem', 'jovem'].map(n => pega(n + '_n', 'cenario/rosto_n_' + n)), pega('fios', 'cenario/rosto_fios'), pega('tinta', 'cenario/rosto_tinta'), pega('olho', 'cenario/olho', true), pega('pele', 'gente_pele', true), pega('pele_n', 'gente_pele_n'), pega('pano', 'cenario/pano', true), pega('pano_n', 'cenario/pano_n')]);
  OUTROS.forEach(rosto); M = m; Object.assign(M.malhas, r.malhas); Object.assign(M.dados, r.dados); M.H.gente = r.H.gente; M.H.rostos = r.H.rostos; JUNTAS = m.H.juntas; NB = m.ossos.length; m.ossos.forEach(([n], i) => OSSO[n] = i);
}
const esperando = new Map();   // materiais que nasceram antes de o rosto chegar
const FORCA = 3, _k = new T.Color(), linear = c => { _k.set(c); return [_k.r, _k.g, _k.b]; };
// a cor de cada ponto traz a sombra dos cantos e a cor da peça, na mesma conta
const SOMBRA = `#include <color_vertex>
  vColor.a = 1.0; vColor.rgb = pow(vColor.rgb, vec3(2.2)) * ${FORCA.toFixed(1)};`;
const guardados = new Map(), so = (nome, fazer) => { if (!guardados.has(nome)) guardados.set(nome, fazer()); return guardados.get(nome); };
// luz de rebatedor: quem está perto da câmera recebe de frente um pouco da claridade do céu, e o rosto não some na contraluz
const rebate = k => `{ outgoingLight += diffuseColor.rgb * uSH[0] * (${k}) * saturate(dot(normalize(normal), normalize(vViewPosition))) * (1.0 - smoothstep(1.6, 5.5, length(vViewPosition))); }`, REBATE = rebate('.3') + '\n#include <opaque_fragment>';
// pele: a luz entra um pouco e volta quente na passagem da luz para a sombra
const TINTA = { pontos: [1, 0, 0, 0], faixas: [0, 1, 0, 0], testa: [0, 0, 1, 0], faces: [1, 0, 0, 1] };
const matPele = (tom, rosto = null, pintura = null) => so(`pele${tom}${rosto}${pintura}`, () => {
  const m = new T.MeshStandardMaterial({ map: rosto ? TX[rosto] || TX.menina : TX.pele, normalMap: rosto ? TX[(RELEVO[rosto] || 'jovem') + '_n'] : TX.pele_n, roughness: .56, vertexColors: true, side: T.DoubleSide, shadowSide: T.BackSide }), a = linear(PELE[tom]), b = linear('#643d2b'); const cinza = (a[0] + a[1] + a[2]) / (b[0] + b[1] + b[2]); m.color.setRGB(...a.map((x, i) => mix(x / b[i], cinza, .3) * [.90, 1.06, 1.12][i])); const tinta = rosto && TINTA[pintura];
  if (rosto && !TX[rosto]) esperando.set(rosto, [...esperando.get(rosto) || [], m]);
  m.onBeforeCompile = s => {
    if (tinta) { s.uniforms.tinta = { value: TX.tinta }; s.uniforms.qualTinta = { value: new T.Vector4(...tinta) }; s.uniforms.corTinta = { value: new T.Color('#e9dcc3') }; }
    s.vertexShader = s.vertexShader.replace('#include <color_vertex>', SOMBRA); s.fragmentShader = (tinta ? 'uniform sampler2D tinta; uniform vec4 qualTinta; uniform vec3 corTinta;\n' : '') + s.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n  reflectedLight.directSpecular*=' + (rosto ? 'mix(.12,.42,smoothstep(.015,.07,diffuseColor.r))' : '.26') + ';').replace('#include <opaque_fragment>', `{ float b = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.5); vec3 L = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(.02)); float q = saturate(max(L.r, L.g)); outgoingLight += diffuseColor.rgb * vec3(.55, .16, .08) * q * (1.0 - q) * .9 + reflectedLight.indirectDiffuse * vec3(1.1, .85, .7) * b; ${rebate('.55 * (1.0 - q)')} }\n${REBATE}`);
    // a tinta de barro branco deixa ver um pouco da pele por baixo
    if (tinta) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `float quanta = dot(texture2D(tinta, vMapUv).rgb, qualTinta.xyz) * (1.0 - qualTinta.w * step(.60, vMapUv.y)) * .9; diffuseColor.rgb = mix(diffuseColor.rgb, corTinta * (.72 + .28 * smoothstep(.02, .12, diffuseColor.g)), quanta);\n#include <color_fragment>`);
  }; m.customProgramCacheKey = () => tinta ? 'povo-rosto-tinta' : rosto ? 'povo-rosto' : 'povo-pele'; return m;
});
const matPano = () => so('pano', () => { const m = new T.MeshStandardMaterial({ map: TX.pano, normalMap: TX.pano_n, roughness: .82, vertexColors: true, side: T.DoubleSide, alphaTest: .45 }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <color_vertex>', SOMBRA); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', REBATE); }; m.customProgramCacheKey = () => 'povo-pano'; return m; });
// olho: a íris passeia um pouco (cada pessoa muda o seu olhar antes de ser desenhada) e o céu aparece refletido no alto
const OLHAR = { value: new T.Vector2() };
const matOlho = () => so('olho', () => { const m = new T.MeshStandardMaterial({ map: TX.olho, roughness: .16, color: '#d8cfc4', vertexColors: true }); m.onBeforeCompile = s => { s.uniforms.olhar = OLHAR; s.vertexShader = 'uniform vec2 olhar;\n' + s.vertexShader.replace('#include <color_vertex>', SOMBRA).replace('#include <uv_vertex>', '#include <uv_vertex>\n  vMapUv += olhar;'); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ vec3 N = normalize(normal), E = normalize(vViewPosition), R = reflect(-E, N), cima = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz + vec3(-.35, 0., .75)); outgoingLight += uSH[0] * .55 * smoothstep(.955, .985, dot(R, cima)) * vColor.r; }\n${rebate('.25')}\n${REBATE}`); }; m.customProgramCacheKey = () => 'povo-olho'; return m; });
// cabelo e barba: várias cascas finas, uma sobre a outra; em cada uma só aparece o corte dos fios, que afinam até a ponta.
// No rosto, o tamanho do fio vem de uma máscara pintada (aMasc: lugar na máscara e qual dos três desenhos), e a linha do cabelo fica macia. No cabelo cheio, a casca de dentro (-1) é fechada, para a paisagem não aparecer entre os fios
const matCabelo = () => so('cabelo', () => { const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, side: T.DoubleSide }); m.onBeforeCompile = s => {
  s.uniforms.fiosM = { value: TX.fios };
  s.vertexShader = 'attribute vec3 aRaiz;attribute vec4 aFio;attribute vec3 aMasc;varying vec3 vRaiz;varying vec4 vFio;varying vec3 vMasc;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vRaiz=aRaiz;vFio=aFio;vMasc=aMasc;');
  s.fragmentShader = 'uniform sampler2D fiosM;varying vec3 vRaiz;varying vec4 vFio;varying vec3 vMasc;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  { float t=vFio.x,L=vFio.y;if(vMasc.z>.5){vec3 q=texture2D(fiosM,vMasc.xy).rgb;L=vMasc.z<1.5?q.r:vMasc.z<2.5?q.g:q.b;}
    vec3 p=vRaiz*vFio.z+.8*sin(vRaiz.yzx*230.)+1.5*sin(vRaiz.zxy*97.+vRaiz.yzx*61.);p+=vFio.w*t*vec3(sin(t*7.+vRaiz.y*90.),cos(t*6.+vRaiz.x*80.),sin(t*8.+vRaiz.z*85.));
    vec3 c=floor(p);float h=fract(sin(dot(c,vec3(127.1,311.7,74.7)))*43758.5453);vec3 f=fract(p)-.5-.3*(fract(h*vec3(17.3,91.7,43.1))-.5);float alto=L*(.55+.45*h),px=max(length(dFdx(p)),length(dFdy(p))),r=.66*(1.-.5*t/max(alto,.01)),claro=smoothstep(.12,.5,vColor.g);
    bool pintado=vMasc.z>.5;float ralo=pintado?smoothstep(.04,.75,L):1.,viro=abs(dot(normalize(vNormal),normalize(vViewPosition))),longe=smoothstep(.7,1.7,px)*(1.-step(.62,t)*step(viro,.5)),a=t<.01?(pintado?0.:step(.10+.75*h,L)):step(t,alto)*smoothstep(r,r-.16,length(f))*step(1.-ralo,fract(h*57.3)+.001);a=mix(a,t<.01?(pintado?0.:step(.25+.5*h,L)):step(t,L*.82)*step(1.-ralo,fract(h*57.3)+.001),longe);a=max(a,step(.001,t)*step(t,L*.62)*step(viro,.22+.36*fract(h*31.7)));if(t<-.5)a=step(.05+.12*h,L);if(a<.5)discard;
    diffuseColor.rgb*=mix(mix(.38,.62,claro),mix(1.12,1.04,claro),clamp(t/max(L,.01),0.,1.))*mix(mix(.72+.5*h,.86+.22*h,claro),1.,longe*.7); }`).replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n  { float c=smoothstep(.12,.5,vColor.g);reflectedLight.directSpecular*=mix(.09,.3,c);reflectedLight.indirectSpecular*=mix(.12,.25,c); }').replace('#include <opaque_fragment>', REBATE); }; m.customProgramCacheKey = () => 'povo-cabelo'; return m; });

// ---------- montagem: junta as peças de um corpo numa malha só para cada material; "comoSaia" dá à peça de baixo o couro da saia
const lerPeca = (n, corpo, chave = `${n}_${corpo}`) => ({ g: M.malhas[n].g, p: M.dados[chave], n: M.dados[chave + '_n'] });
function compor(corpo, partes, couro = false) {
  const L = partes.map(q => ({ ...q, ...lerPeca(q.n, corpo, q.chave) })), nv = L.reduce((t, q) => t + q.p.length / 3, 0), ni = L.reduce((t, q) => t + q.g.index.count, 0), E = M.H.escala, pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4), uv = new Uint16Array(nv * 2), cor = couro ? new Float32Array(nv * 3) : new Uint8Array(nv * 4), j = new Uint8Array(nv * 4), w = new Uint8Array(nv * 4), ix = new (nv > 65535 ? Uint32Array : Uint16Array)(ni), tx = couro && new Float32Array(nv); let o = 0, k = 0;
  for (const q of L) {
    const a = q.g.attributes, n = q.p.length / 3, c = q.comoSaia ? new Uint8Array(n * 4).fill(238) : a.color.array, tinta = linear(q.cor || '#fff').map(x => x * (q.claro || 1)), v = V(0, 0, 0), m = V(0, 0, 0);
    nor.set(q.n, o * 4); uv.set(a.uv.array, o * 2); j.set(a.skinIndex.array, o * 4); w.set(a.skinWeight.array, o * 4); if (tx) tx.fill(camada(q.tex || 'couro'), o, o + n);
    for (let i = 0; i < n; i++) {
      v.set(q.p[i * 3], q.p[i * 3 + 1], q.p[i * 3 + 2]).multiplyScalar(1 / E); if (q.onde) { q.onde(v); m.set(q.n[i * 4], q.n[i * 4 + 1], q.n[i * 4 + 2]); q.gira(m); nor.set([m.x, m.y, m.z], (o + i) * 4); } q.mexe?.(v); pos.set([v.x, v.y, v.z], (o + i) * 3);
      if (couro) for (let z = 0; z < 3; z++) cor[(o + i) * 3 + z] = (c[i * 4 + z] / 255) ** 2.2 * tinta[z]; else { for (let z = 0; z < 3; z++) cor[(o + i) * 4 + z] = 255 * Math.min(1, c[i * 4 + z] / 255 * (tinta[z] / FORCA) ** (1 / 2.2)); cor[(o + i) * 4 + 3] = 255; }
    }
    if (q.comoSaia) for (let i = 0; i < n; i++) uv.set([65535 * (.5 + pos[(o + i) * 3] * .9), 65535 * (.44 + .4 * (pos[(o + i) * 3 + 1] / JUNTAS[corpo][0][1] - .75))], (o + i) * 2);
    const I = q.g.index.array; for (let i = 0; i < I.length; i++) ix[k++] = I[i] + o; o += n;
  }
  const g = new T.BufferGeometry(), por = (n, a, t, norm) => g.setAttribute(n, new T.BufferAttribute(a, t, norm)); por('position', pos, 3); por('normal', nor, 4, true); por('color', cor, couro ? 3 : 4, !couro); if (!couro) por('uv', uv, 2, true); else por('aTex', tx, 1); por('skinIndex', j, 4); por('skinWeight', w, 4, true); g.setIndex(new T.BufferAttribute(ix, 1)); return g;
}
// cabelo cheio: os fios vão até uma bola em volta da cabeça, um pouco para cima e para trás, e não só para fora da pele; na nuca, ficam mais curtos
function redondo(R, alto) {
  const a = [9, 9, 9], b = [-9, -9, -9]; R.comp.forEach((L, i) => { if (L > .3) for (let z = 0; z < 3; z++) { a[z] = Math.min(a[z], R.p[i * 3 + z]); b[z] = Math.max(b[z], R.p[i * 3 + z]); } });
  const c = V((a[0] + b[0]) / 2, b[1] - .085, (a[2] + b[2]) / 2 - .004), r = V((b[0] - a[0]) / 2 + .047, .085 + .05, (b[2] - a[2]) / 2 + .04), q = V(0, 0, 0);
  return (d, x, y, z) => { q.set((x - c.x) / r.x, (y - c.y) / r.y, (z - c.z) / r.z); let s = Math.min(1, Math.max(0, (y - c.y + .1) / .1)); s = .22 + .78 * s * s * (3 - 2 * s); const k = 1 + (Math.max(1.02, 1 / q.length()) - 1) * s; d.set(c.x + (x - c.x) * k - x, c.y + (y - c.y) * k - y, c.z + (z - c.z) * k - z).divideScalar(alto); };
}
// fios sobre um pedaço da malha: { p, n, comp, j, w, i }; "rumo" diz para onde eles crescem
function fios(R, { cascas, alto, cor, grao = 330, onda = .8, oco = 0, desenho = 0, rumo = (n) => n }) {
  const nv = R.p.length / 3, N = nv * (cascas + 1), pos = new Float32Array(N * 3), raiz = new Float32Array(N * 3), fio = new Float32Array(N * 4), nor = new Float32Array(N * 3), co = new Float32Array(N * 3), j = new Uint8Array(N * 4), w = new Uint8Array(N * 4), masc = new Float32Array(N * 3), ix = [], c = linear(cor), d = V(0, 0, 0);
  for (let k = 0; k <= cascas; k++) { const t = k / cascas, o = k * nv, longe = oco + (1 - oco) * t; for (let i = 0; i < nv; i++) { const L = R.comp[i], x = R.p[i * 3], y = R.p[i * 3 + 1], z = R.p[i * 3 + 2]; d.set(R.n[i * 3], R.n[i * 3 + 1], R.n[i * 3 + 2]); nor.set([d.x, d.y, d.z], (o + i) * 3); rumo(d, x, y, z, longe); d.multiplyScalar(.0012 + alto * longe * Math.min(1, L * 1.15) * (oco ? 1 + .13 * Math.sin(x * 95 + z * 40) * Math.sin(y * 88 + x * 30) + .08 * Math.sin(z * 120 + y * 60) : 1)); pos.set([x + d.x, y + d.y, z + d.z], (o + i) * 3); raiz.set([x, y, z], (o + i) * 3); fio.set([oco && !k ? -1 : t, L, grao, onda], (o + i) * 4); if (desenho) masc.set([R.uv[i * 2], R.uv[i * 2 + 1], desenho], (o + i) * 3); co.set(R.cor ? R.cor[i] : c, (o + i) * 3); for (let q = 0; q < 4; q++) { j[(o + i) * 4 + q] = R.j[i * 4 + q]; w[(o + i) * 4 + q] = R.w[i * 4 + q]; } } for (const v of R.i) ix.push(v + o); }
  const g = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['color', co, 3], ['aRaiz', raiz, 3], ['aFio', fio, 4], ['aMasc', masc, 3], ['skinIndex', j, 4]].forEach(([n, a, t]) => g.setAttribute(n, new T.BufferAttribute(a, t))); g.setAttribute('skinWeight', new T.BufferAttribute(w, 4, true)); g.setIndex(ix); return g;
}
// "canal" diz em que cor da malha está o tamanho do fio (cabelo de gente jovem, cabelo de idoso ou barba)
const retalho = (n, corpo, chave, canal = -1) => { const q = lerPeca(n, corpo, chave), a = q.g.attributes, nv = q.p.length / 3, r = { p: new Float32Array(nv * 3), n: new Float32Array(nv * 3), comp: new Float32Array(nv), uv: a.uv && Float32Array.from(a.uv.array, x => x / 65535), j: a.skinIndex.array, w: a.skinWeight.array, i: q.g.index.array }; for (let i = 0; i < nv; i++) { for (let k = 0; k < 3; k++) { r.p[i * 3 + k] = q.p[i * 3 + k] / M.H.escala; r.n[i * 3 + k] = q.n[i * 4 + k] / 127; } r.comp[i] = canal < 0 ? a.uv.array[i * 2] / 65535 : a.color.array[i * 4 + canal] / 255; } return r; };
// alisa uma malha; os pontos da borda só acompanham os vizinhos da própria borda
function alisa(q, voltas, forca = .5) {
  const n = q.p.length / 3, lados = new Map(), viz = Array.from({ length: n }, () => new Set()), beira = Array.from({ length: n }, () => new Set());
  for (let i = 0; i < q.i.length; i += 3) for (let k = 0; k < 3; k++) { const a = q.i[i + k], b = q.i[i + (k + 1) % 3], c = a < b ? a * n + b : b * n + a; lados.set(c, (lados.get(c) || 0) + 1); viz[a].add(b); viz[b].add(a); }
  for (const [c, v] of lados) if (v === 1) { const a = Math.floor(c / n), b = c % n; beira[a].add(b); beira[b].add(a); }
  for (let r = 0; r < voltas; r++) { const a = q.p.slice(); for (let i = 0; i < n; i++) { const V = beira[i].size ? beira[i] : viz[i]; if (V.size > 1) for (let k = 0; k < 3; k++) { let m = 0; for (const j of V) m += a[j * 3 + k]; q.p[i * 3 + k] = mix(a[i * 3 + k], m / V.size, forca); } } } return q;
}
// calça e botas de pele: tubos em volta dos ossos da perna; cada ponto segue o pedaço de corpo mais próximo
function pernas(corpo, partes, sentada) {
  const J = JUNTAS[corpo], b = lerPeca('pele', corpo), E = M.H.escala, bj = b.g.attributes.skinIndex.array, bw = b.g.attributes.skinWeight.array, nb = b.p.length / 3, G = 16;
  for (const [lado, sx] of [['Left', 1], ['Right', -1]]) {
    const q = V(...J[OSSO[lado + 'UpLeg']]), jo = V(...J[OSSO[lado + 'Leg']]), t = V(...J[OSSO[lado + 'Foot']]), d = V(...J[OSSO[lado + 'ToeBase']]).sub(t).setY(0), pe = d.length() + .088, meio = y => y > jo.y ? q.clone().lerp(jo, (q.y - y) / (q.y - jo.y)) : jo.clone().lerp(t, Math.min(1, (jo.y - y) / (jo.y - t.y))); d.normalize(); const l = V(d.z, 0, -d.x), boca = mix(t.y, jo.y, .72);
    const tubo = (y0, y1, raio, aneis, qual, fim) => { const P = [], I = [], U = []; for (let i = 0; i <= aneis; i++) { const y = mix(y0, y1, i / aneis), c = meio(y), r = raio(i / aneis); for (let k = 0; k < G; k++) { const a = k / G * 6.28319; P.push(c.x + Math.sin(a) * r, y, c.z + Math.cos(a) * r * 1.06); U.push(qual(i / aneis)); if (i < aneis) { const o = i * G; I.push(o + k, o + k + G, o + (k + 1) % G, o + (k + 1) % G, o + k + G, o + (k + 1) % G + G); } } } if (fim) { const o = aneis * G; for (let k = 1; k < G - 1; k++) I.push(o, o + k + 1, o + k); } partes.push([P, I, U]); };
    tubo(sentada ? jo.y + .02 : q.y - .02, boca - .03, u => mix(sentada ? .072 : .104, .070, u ** .8) * (1 + .03 * Math.sin(u * 21)), sentada ? 5 : 12, () => 2);
    tubo(boca + .012, boca - .055, u => .084 - .004 * u, 3, () => 1); tubo(boca - .03, .05, u => mix(.078, .060, suave(0, .85, u)) + .010 * suave(.8, 1, u), 8, () => 3, true);
    // o pé: do calcanhar à ponta, com a sola chata
    const P = [], I = [], U = [], S = 14, a0 = -.078; for (let i = 0; i <= S; i++) { const u = i / S, s = mix(a0, pe, u), f = Math.sqrt(Math.max(0, 1 - Math.abs(2 * u - 1) ** 3.2)), w = (.046 + .012 * Math.sin(u * 2.6 - .3)) * f + .002, h = mix(.118, .062, suave(.25, .8, u)) * (f * .8 + .2 * (f > 0)); for (let k = 0; k < G; k++) { const a = k / G * 6.28319, y = Math.sin(a); P.push(t.x + d.x * s + l.x * Math.cos(a) * w * (y < 0 ? 1.04 : 1), y > 0 ? .014 + h * y ** .9 : .014 * (1 + Math.max(-1, y * 3)), t.z + d.z * s + l.z * Math.cos(a) * w * (y < 0 ? 1.04 : 1)); U.push(3); if (i < S) { const o = i * G; I.push(o + k, o + (k + 1) % G, o + k + G, o + (k + 1) % G, o + (k + 1) % G + G, o + k + G); } } } partes.push([P, I, U]);
  }
  return partes.map(([P, I, U]) => { const n = P.length / 3, j = new Uint8Array(n * 4), w = new Uint8Array(n * 4), g = new T.BufferGeometry(); for (let i = 0; i < n; i++) { let m = 9, k = 0; for (let v = 0; v < nb; v++) { const x = b.p[v * 3] / E - P[i * 3], y = b.p[v * 3 + 1] / E - P[i * 3 + 1], z = b.p[v * 3 + 2] / E - P[i * 3 + 2], e = x * x + y * y * 4 + z * z; if (e < m) { m = e; k = v; } } for (let z = 0; z < 4; z++) { j[i * 4 + z] = bj[k * 4 + z]; w[i * 4 + z] = bw[k * 4 + z]; } } g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals(); return { p: g.attributes.position.array, n: g.attributes.normal.array, j, w, i: I, U }; });
}
// casaco de pele com o pelo para fora: cai reto dos ombros, esconde o corpo e tem punho, barra e capuz claros
function casacao(corpo, cor, saia, onde, gira) {
  const c = retalho('casaco', corpo), n = c.p.length / 3, braco = new Float32Array(n), J = JUNTAS[corpo], sovaco = J[OSSO.LeftArm][1] - .07, v = V(0, 0, 0);
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const b = c.j[i * 4 + k]; if ((b >= OSSO.LeftArm && b <= OSSO.LeftHandPolegar) || (b >= OSSO.RightArm && b <= OSSO.RightHandPolegar)) braco[i] += c.w[i * 4 + k] / 255; }
  let rx = 0, z0 = 9, z1 = -9, y0 = 9; for (let i = 0; i < n; i++) { const y = c.p[i * 3 + 1]; y0 = Math.min(y0, y); if (braco[i] < .2 && y < sovaco) { rx = Math.max(rx, Math.abs(c.p[i * 3])); z0 = Math.min(z0, c.p[i * 3 + 2]); z1 = Math.max(z1, c.p[i * 3 + 2]); } }
  const zc = (z0 + z1) / 2, rz = (z1 - z0) / 2 + .012, abre = y => 1 + .10 * lim((sovaco - y) / (sovaco - y0));
  for (let i = 0; i < n; i++) {
    const x = c.p[i * 3], y = c.p[i * 3 + 1], z = c.p[i * 3 + 2] - zc, b = suave(.15, .7, braco[i]), t = (1 - b) * (1 - suave(sovaco, sovaco + .16, y)), q = Math.hypot(x, z) || 1e-6, a = abre(y), alvo = (Math.abs(x / q / (rx * a)) ** 2.5 + Math.abs(z / q / (rz * a)) ** 2.5) ** (-1 / 2.5), k = mix(1, Math.max(1, alvo / q), t), f = .010 + .014 * b;
    c.p[i * 3] = x * k + c.n[i * 3] * f; c.p[i * 3 + 1] = y + c.n[i * 3 + 1] * f; c.p[i * 3 + 2] = zc + z * k + c.n[i * 3 + 2] * f;
  }
  alisa(c, 5);
  const s = retalho(saia[0], corpo, saia[1]), us = lerPeca(saia[0], corpo, saia[1]).g.attributes.uv.array, ns = s.p.length / 3; let u0 = 65535, u1 = 0; for (let i = 0; i < ns; i++) { u0 = Math.min(u0, us[i * 2 + 1]); u1 = Math.max(u1, us[i * 2 + 1]); }
  if (onde) for (let i = 0; i < ns; i++) { onde(v.set(...s.p.subarray(i * 3, i * 3 + 3))); s.p.set([v.x, v.y, v.z], i * 3); gira(v.set(...s.n.subarray(i * 3, i * 3 + 3))); s.n.set([v.x, v.y, v.z], i * 3); }
  const h = retalho('capuz', corpo), pulso = ['LeftHand', 'RightHand'].map(k => V(...J[OSSO[k]])), escura = linear(cor), media = escura.map(x => x * 1.35), clara = linear('#cdbd9f'), sola = linear('#3d2a1c'), perna = linear('#5f4530'), R = { p: [], n: [], comp: [], j: [], w: [], i: [], cor: [] };
  // a saia é mais baixa onde a figura do tecido termina: é ali que fica a barra clara
  const barra = i => { const u = (us[i * 2 + 1] - u0) / (u1 - u0); return u; }, desce = (() => { let a = 0, b = 0, na = 0, nb = 0; for (let i = 0; i < ns; i++) { const y = s.p[i * 3 + 1]; if (barra(i) > .8) { a += y; na++; } else if (barra(i) < .2) { b += y; nb++; } } return a / na < b / nb; })();
  for (const [q, pinta] of [[c, (x, y, z) => pulso.some(k => k.distanceTo(v.set(x, y, z)) < .085) ? 1 : 0], [s, (x, y, z, i) => (desce ? barra(i) : 1 - barra(i)) > .86 ? 1 : 0], [h, () => 0], ...pernas(corpo, [], !!onde).map(q => [q, (x, y, z, i) => q.U[i]])]) {
    const o = R.p.length / 3, m = q.p.length / 3; for (const k of ['p', 'n', 'j', 'w']) for (const x of q[k]) R[k].push(x); for (const x of q.i) R.i.push(x + o);
    for (let i = 0; i < m; i++) { const [x, y, z] = q.p.subarray(i * 3, i * 3 + 3), p = pinta(x, y, z, i), w = .5 + .5 * Math.sin(x * 23 + y * 9) * Math.sin(y * 17 + z * 21); R.comp.push(p === 1 ? 1 : p === 2 ? .42 : p ? .2 : .72 + .14 * w); R.cor.push(p === 1 ? clara : p === 2 ? perna : p === 3 ? sola : escura.map((e, k) => mix(e, media[k], w))); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(R.p), 3)); g.setIndex(R.i); g.computeVertexNormals(); const N = g.attributes.normal.array; for (let i = 0; i < R.n.length; i += 3) { const d = N[i] * R.n[i] + N[i + 1] * R.n[i + 1] + N[i + 2] * R.n[i + 2] < 0 ? -1 : 1; for (let k = 0; k < 3; k++) R.n[i + k] = N[i + k] * d; }
  // por baixo do pelo fica o couro, que também faz a sombra
  const nv = R.p.length / 3, por = (k, a, t, norm) => g.setAttribute(k, new T.BufferAttribute(a, t, norm)); por('normal', new Float32Array(R.n), 3); por('color', new Float32Array(R.cor.flat().map(x => x * .6)), 3); por('aTex', new Float32Array(nv).fill(camada('pelo')), 1); por('skinIndex', new Uint8Array(R.j), 4); por('skinWeight', new Uint8Array(R.w), 4, true);
  return { couro: g, pelo: fios(R, { cascas: LEVE ? 5 : 9, alto: .036, cor, grao: 210, onda: 1.1, rumo: (d, x, y, z, t) => { const b = Math.abs(x) > .25 ? 1 : 0; d.x += Math.sign(x) * .55 * b * t; d.y -= (.75 - .2 * b) * t; return d.normalize(); } }) };
}
// uma forma qualquer presa a um osso, para o coque e a borda de pelo do capuz
const preso = (g, osso) => { const nv = g.attributes.position.count, j = new Uint8Array(nv * 4), w = new Uint8Array(nv * 4); for (let i = 0; i < nv; i++) { j[i * 4] = osso; w[i * 4] = 255; } return { p: g.attributes.position.array, n: g.attributes.normal.array, comp: new Float32Array(nv).fill(1), j, w, i: g.index.array }; };

// ---------- poses e movimentos
const _m = new T.Matrix4(), _q = new T.Quaternion(), _r = new T.Quaternion(), _e = new T.Euler(), ESQ = [7, 16], DIR = [16, 25];
// lê um quadro (com fração) para dentro de "alvo", só nos ossos de a até b; peso 1 troca, menos que 1 mistura
function ler(alvo, onde, nome, f, peso = 1, a = 0, b = NB) {
  const [ini, n, , volta] = M.H.movs[nome], Q = M.dados.mov, u = f - Math.floor(f), A = ini + (volta ? ((Math.floor(f) % n) + n) % n : 0), B = ini + (volta ? (((Math.floor(f) + 1) % n) + n) % n : 0);
  for (let i = a; i < b; i++) { const p = (A * NB + i) * 4, s = (B * NB + i) * 4; _q.set(Q[p], Q[p + 1], Q[p + 2], Q[p + 3]).normalize(); if (u) _q.slerp(_r.set(Q[s], Q[s + 1], Q[s + 2], Q[s + 3]).normalize(), u); if (peso >= 1) alvo[i].copy(_q); else alvo[i].slerp(_q, peso); }
  if (onde) { const L = M.dados.lugar, k = JUNTAS_Y(onde); for (let c = 0; c < 3; c++) onde.v[c] = mix(onde.v[c], mix(L[A * 3 + c], L[B * 3 + c], u) * 1e-4 * k, peso); }
}
const JUNTAS_Y = o => o.J[0][1] / M.H.quadril;
const PASSO = 1.486;   // metros que uma pessoa adulta avança em cada passada completa
export const passada = 2 * Math.PI / PASSO;

// ---------- bebê no colo: tudo é medido no peito de quem segura, e braços, manta e bebê acompanham o peito como uma coisa só
const eixos = (a, b) => { const x = a.clone().normalize(), z = x.clone().cross(b).normalize(); return new T.Matrix4().makeBasis(x, z.clone().cross(x), z); }, giroEntre = (a0, b0, a, b) => new T.Quaternion().setFromRotationMatrix(eixos(a, b).multiply(eixos(a0, b0).transpose()));
// põe a mão no lugar pedido: dobra o cotovelo para o lado de "polo", vira a palma e fecha os dedos; devolve o giro de cada osso do braço
function bracoAte(J, lado, mao, polo, dedos, polegar, dobra) {
  const j = n => V(...J[OSSO[lado + n]]), Ro = new T.Quaternion().setFromAxisAngle(V(0, 0, 1), lado === 'Left' ? -.12 : .12), S = j('Arm').sub(j('Shoulder')).applyQuaternion(Ro).add(j('Shoulder')), E0 = j('ForeArm'), H0 = j('Hand'), a = E0.distanceTo(S), b = H0.distanceTo(E0), W = V(...mao), d = W.clone().sub(S), l = Math.min(d.length(), (a + b) * .995); d.normalize();
  const k = (a * a + l * l - b * b) / (2 * l), fora = V(...polo).addScaledVector(d, -V(...polo).dot(d)).normalize(), E = S.clone().addScaledVector(d, k).addScaledVector(fora, Math.sqrt(Math.max(0, a * a - k * k))), punho = S.clone().addScaledVector(d, l);
  const u0 = E0.clone().sub(S), v0 = H0.clone().sub(E0), h0 = u0.clone().cross(v0), u = E.clone().sub(S), v = punho.clone().sub(E), h = u.clone().cross(v), Rb = giroEntre(u0, h0, u, h), Ra = giroEntre(v0, h0, v, h), f0 = j('HandDedos1').sub(H0), t0 = j('HandPolegar').sub(H0), Rm = giroEntre(f0, t0, V(...dedos), V(...polegar));
  // o antebraço faz parte da volta da mão, como em um braço de verdade
  const volta = Ra.clone().invert().multiply(Rm), e = v0.clone().normalize(), p = e.x * volta.x + e.y * volta.y + e.z * volta.z, giro = new T.Quaternion(e.x * p, e.y * p, e.z * p, volta.w).normalize().slerp(new T.Quaternion(), .45), palma = lado === 'Left' ? f0.clone().cross(t0) : t0.clone().cross(f0), eixo = f0.clone().cross(palma).normalize(), fecha = x => new T.Quaternion().setFromAxisAngle(eixo, x);
  return { [lado + 'Shoulder']: Ro, [lado + 'Arm']: Ro.clone().invert().multiply(Rb), [lado + 'ArmGiro']: new T.Quaternion(), [lado + 'ForeArm']: Rb.clone().invert().multiply(Ra), [lado + 'ForeArmGiro']: giro, [lado + 'Hand']: giro.clone().invert().multiply(volta), [lado + 'HandDedos1']: fecha(dobra[0]), [lado + 'HandDedos2']: fecha(dobra[1]), [lado + 'HandPolegar']: fecha(dobra[2] || 0) };
}
const COLO = { esq: [[.070, 1.066, .272], [1, -.7, -.5], [-.90, .36, .12], [.2, .97, .12], [.20, .28]], dir: [[-.140, 1.040, .262], [-1, -.75, -.4], [.95, .16, .16], [-.15, .97, .10], [.20, .28]] };
const NINHO = { nuca: V(.112, 1.172, .232), pe: V(-.185, 1.108, .205), alto: V(.80, .56, -.05).normalize(), rosto: V(-.10, .50, .86) };
function criarBebe() {
  const { nuca, pe, alto } = NINHO, frente = NINHO.rosto.clone().addScaledVector(alto, -NINHO.rosto.dot(alto)).normalize(), lado = alto.clone().cross(frente), K = 1.12, g = new T.Group(), jb = V(...JUNTAS.bebe[OSSO.Head]), sobe = V(0, 1, 0), manta = '#8a4a2c', pelo = '#cdb48a';
  // o rosto dorme: a cabeça já vem com os olhos fechados
  const rosto = new T.Mesh(so('g-bebe', () => compor('bebe', [{ n: 'cabeca', mexe: v => v.sub(jb) }])), matPele(2, 'menina')), cabeca = new T.Group(); rosto.castShadow = true; cabeca.add(rosto);
  cabeca.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(lado, alto, frente)); cabeca.position.copy(nuca).addScaledVector(alto, .012); cabeca.scale.setScalar(K); g.add(cabeca);
  const L = [], eixo = pe.clone().sub(nuca), n1 = eixo.clone().normalize(), fz = V(0, 0, 1).addScaledVector(n1, -n1.z).normalize(), fy = fz.clone().cross(n1).multiplyScalar(-1); if (fy.dot(sobe) < 0) fy.negate();
  // a manta: larga nos ombros, estreita nos pés, com a ponta de fora cruzando por cima
  L.push(peca(malha(30, 34, (u, v) => {
    const a = u * 6.2832, t = Math.min(1, v * 1.02), r = v >= .999 ? .0005 : (v > .93 ? Math.sqrt(1 - ((v - .93) / .072) ** 2) : 1) * .076 * interpola([.74, .97, 1.03, 1.02, .98, .90, .76, .54], t), w = Math.atan2(Math.sin(a - .9), Math.cos(a - .9)), dobra = suave(-.05, .05, w + 1.5 - t * 2.6) * .008 * suave(0, .1, t) * suave(1, .86, t), prega = (.0021 * Math.sin(a * 6 + t * 5 + 1.2 * Math.sin(t * 6)) + .0014 * Math.sin(a * 11 - t * 9)) * (.35 + .65 * Math.abs(1 - 2 * t));
    const c = nuca.clone().addScaledVector(eixo, t).addScaledVector(sobe, -.012 * Math.sin(t * 3.14)), q = r + dobra + prega; return c.addScaledVector(fz, Math.cos(a) * q).addScaledVector(fy, Math.sin(a) * q * .94).toArray();
  }), manta, { ...T0, tex: 'couro', var: 0 }));
  // o capuz em volta da cabeça e a beirada de pelo que emoldura o rosto
  const meio = cabeca.position.clone().addScaledVector(alto, .030 * K).addScaledVector(frente, .010 * K), ponto = (f, th, m) => { const s = Math.sin(th) * m; return meio.clone().addScaledVector(lado, Math.cos(f) * s * .069 * K).addScaledVector(alto, Math.sin(f) * s * .074 * K).addScaledVector(frente, -Math.cos(th) * m * .070 * K); }, borda = f => 1.80 + .16 * Math.sin(f) - .10 * Math.cos(f * 2);
  L.push(peca(malha(28, 12, (u, v) => { const f = u * 6.2832; return ponto(f, v * borda(f), 1.06 + .03 * v + .012 * Math.sin(f * 7) * v).toArray(); }), manta, { ...T0, tex: 'couro', var: 0 }));
  const grosso = f => .0088 * (.30 + .70 * suave(-.95, -.35, Math.sin(f)));
  L.push(peca(malha(8, 56, (u, v) => { const f = v * 6.2832 - 1.5708, a = -u * 6.2832, c = ponto(f, borda(f), 1.09), t = ponto(f + .05, borda(f + .05), 1.09).sub(c).normalize(), n = c.clone().sub(meio).normalize(), b = t.clone().cross(n).normalize(), r = grosso(f) * (1 + .10 * Math.sin(v * 170 + a * 2)); n.crossVectors(b, t); return c.addScaledVector(n, Math.cos(a) * r).addScaledVector(b, Math.sin(a) * r).toArray(); }), pelo, { ...T0, tex: 'pelo', var: 0 }));
  const m = new T.Mesh(juntar(L), matGente); m.castShadow = m.receiveShadow = true; g.add(m); return g;
}

// a túnica ganha uma folga no peito, onde o braço à frente fazia a pele atravessar o tecido
const folga = v => { const d = Math.hypot(Math.abs(v.x) - .118, v.y - 1.222) / .075; if (v.z > .03 && d < 1) { const k = (1 - d * d) ** 2 * .012; v.z += k; v.x += Math.sign(v.x) * k * .35; } };
// pose: 'banco', 'sentado' ou 'em pe'. "anda" fica por compatibilidade: toda pessoa em pé sabe caminhar
export function pessoa({ pose = 'sentado', tom = 0, roupa = '#b0713a', cabelo = 'curto', velho = false, crianca = false, escala = 1, objeto = null, bebe = false, pintura = null, brinco = null, cabeloCor = null, agasalho = null, mulher = null, rosto: qual = null }) {
  const corpo = velho ? 'velho' : crianca ? 'crianca' : (mulher ?? (bebe || cabelo !== 'curto')) ? 'mulher' : 'homem', quem = qual || (velho ? 'anciao' : crianca ? cabelo === 'curto' ? 'menino' : 'menina' : corpo === 'homem' ? tom % 2 ? 'homem1' : 'homem2' : cabelo === 'trancas' ? 'mulher2' : cabelo === 'cheio' ? 'mulher3' : 'mulher1'), feicao = quem === 'idosa' ? 'mulher1' : quem, F = M.H.gente[feicao], J = JUNTAS[corpo], pe = pose === 'em pe', banco = pose === 'banco', g = new T.Group(), tr = new T.Group(); g.add(tr);
  // como a pessoa fica: a pose do corpo e o que cada braço faz
  const base = pe ? 'parado' : banco ? (objeto === 'cajado' ? 'banco_cajado' : 'banco') : corpo === 'homem' || crianca ? 'chao' : 'joelhos', segura = pe && objeto ? 'lanca' : null, solta = `solta_${base}_${corpo}`;
  const S = esqueleto(M.ossos.map(([n, pai], i) => [n, pai, J[i]])), o = S.por, alvo = Array.from({ length: NB }, () => new T.Quaternion()), onde = { v: [0, 0, 0], J }; tr.add(S.raiz);
  const colo = bebe && Object.entries({ ...bracoAte(J, 'Left', ...COLO.esq), ...bracoAte(J, 'Right', ...COLO.dir) }), segurar = () => { if (segura) ler(alvo, null, segura, 0, 1, ...ESQ); if (colo) for (const [n, q] of colo) alvo[OSSO[n]].copy(q); };
  const por = (t = 0) => { ler(alvo, onde, base, pe ? t * M.H.movs.parado[2] : 0); segurar(); }, aplicar = () => { alvo.forEach((q, i) => S.B[i].quaternion.copy(q)); S.raiz.position.set(J[0][0] + onde.v[0], J[0][1] + onde.v[1], J[0][2] + onde.v[2]); };
  por(); aplicar(); tr.updateMatrixWorld(true);
  const vestido = (geo, mat, sombra = true) => { const m = new T.SkinnedMesh(geo, mat); m.bind(S.esq, new T.Matrix4()); m.boundingSphere = new T.Sphere(V(0, J[0][1] * (pe ? 1 : .6), 0), J[0][1] * 1.35); m.castShadow = sombra; m.receiveShadow = true; tr.add(m); return m; };

  // corpo e rosto
  vestido(so(`g-pele-${corpo}${agasalho ? '-maos' : ''}`, () => { const q = compor(corpo, [{ n: 'pele' }]); if (agasalho) { const j = q.attributes.skinIndex.array, w = q.attributes.skinWeight.array, m = i => { let t = 0; for (let k = 0; k < 4; k++) { const b = j[i * 4 + k]; if ((b >= OSSO.LeftHand && b <= OSSO.LeftHandPolegar) || (b >= OSSO.RightHand && b <= OSSO.RightHandPolegar)) t += w[i * 4 + k]; } return t > 20; }, a = q.index.array, l = []; for (let i = 0; i < a.length; i += 3) if (m(a[i]) || m(a[i + 1]) || m(a[i + 2])) l.push(a[i], a[i + 1], a[i + 2]); q.setIndex(l); } return q; }), matPele(tom));
  const gr = so(`g-cabeca-${feicao}`, () => { const q = compor(corpo, [{ n: 'cabeca', chave: `cabeca_${feicao}` }]), R = M.dados['rostos_' + feicao], nv = q.attributes.position.count; q.morphAttributes.position = M.H.rostos.map((_, k) => { const a = new Float32Array(nv * 3); for (let i = 0; i < a.length; i++) a[i] = R[k * nv * 3 + i] * F.morfo[k]; return new T.BufferAttribute(a, 3); }); q.morphTargetsRelative = true; return q; });
  const rosto = vestido(gr, matPele(tom, quem, pintura)), olhar = new T.Vector2(), rumo = new T.Vector2(), globo = vestido(so(`g-olho-${feicao}`, () => compor(corpo, [{ n: 'olho', chave: `olho_${feicao}` }])), matOlho(), false); rosto.updateMorphTargets(); globo.onBeforeRender = () => { OLHAR.value.copy(olhar); globo.material.uniformsNeedUpdate = true; };

  // roupa de couro, contas e tranças
  const P = [], conta = (n, claro = 1) => P.push({ n, claro }), couro = linear(roupa), claro = 1 / .33, clara = Math.max(...couro) * claro > FORCA ? FORCA / Math.max(...couro) : claro;
  if (!agasalho) {
    P.push({ n: 'tunica', cor: roupa, claro: clara, mexe: corpo === 'mulher' ? folga : null });
    if (pe) P.push({ n: 'saia', cor: roupa, claro: clara * .92 }, { n: 'short', claro: .3 });
    // no chão, com as pernas cruzadas, a saia só cobre uma coxa: a peça de baixo cobre a outra
    else { const h = S.B[0], inv = new T.Matrix4().copy(h.matrixWorld).invert(), r = h.getWorldQuaternion(new T.Quaternion()).invert(), j0 = V(...J[0]); P.push({ n: 'saia_solta', chave: solta, cor: roupa, claro: clara * .92, onde: v => v.applyMatrix4(inv).add(j0), gira: v => v.applyQuaternion(r) }); if (base === 'chao') P.push({ n: 'short', cor: roupa, claro: clara * .92, comoSaia: true }); }
    conta(pe ? 'cinto' : 'cinto_alto'); if (velho || cabelo !== 'curto') conta('colar'); if (!crianca) { conta('pulseira'); if (cabelo !== 'curto') conta('pulseira2'); if (pe) conta('tornozelo'); }
  }
  if (velho || pintura === 'testa' || (cabelo === 'trancas' && !crianca)) if (!agasalho) P.push({ n: 'testeira', chave: `testeira_${feicao}` }); if (cabelo === 'trancas') P.push({ n: 'trancas', chave: `trancas_${feicao}`, cor: cabeloCor || '#fff', claro: cabeloCor ? 3 : 1 });
  if (P.length) vestido(compor(corpo, P), matPano());
  // peles grossas: a capa de quem é idoso e a roupa de frio
  const C = velho && !agasalho ? [{ n: 'manto', cor: '#8a5a38' }] : []; let casaco = null;
  if (agasalho) { const h = S.B[0], inv = new T.Matrix4().copy(h.matrixWorld).invert(), r = h.getWorldQuaternion(new T.Quaternion()).invert(), j0 = V(...J[0]); casaco = so(`casaco-${corpo}-${agasalho}-${base}`, () => pe ? casacao(corpo, agasalho, ['barra']) : casacao(corpo, agasalho, ['saia_solta', solta], v => v.applyMatrix4(inv).add(j0), v => v.applyQuaternion(r))); vestido(casaco.couro, matGente); }
  if (C.length) vestido(compor(corpo, C, true), matGente);

  // cabelo, barba e pelo
  const n = LEVE ? 7 : 12, tinta = velho ? '#b4ac9f' : cabeloCor || '#1d130e', olho = F.olhos, topo = M.H.alturas[corpo], ho = OSSO.Head, H = [];
  if (!agasalho) {
    const estilo = velho ? 'ralo' : cabelo, r = so(`r-couro-${feicao}-${velho}`, () => retalho('couro', corpo, `couro_${feicao}`, velho ? 1 : 0)), alto = { curto: .0035, ralo: .005, coque: .004, trancas: .003, cheio: .055 }[estilo], camadas = { curto: 3, ralo: 5, coque: 3, trancas: 2, cheio: n + 3 }[estilo];
    H.push(so(`h-${feicao}-${estilo}-${tinta}`, () => fios(r, { desenho: velho ? 2 : 1, cascas: camadas, alto, cor: tinta, grao: estilo === 'cheio' ? 360 : 620, onda: estilo === 'cheio' ? 1.5 : .9, oco: estilo === 'cheio' ? .66 : 0, ...(estilo === 'cheio' && { rumo: redondo(r, alto) }) })));
    if (estilo === 'coque') H.push(so(`h-bola-${feicao}-${tinta}`, () => fios(preso(new T.SphereGeometry(.047, 20, 14).scale(1, .86, 1).translate(0, F.topo + .016, F.nuca + .070), ho), { cascas: n, alto: .017, cor: tinta, grao: 460, onda: 1.4 })));
  } else H.push(so(`h-capuz-${corpo}`, () => { const q = lerPeca('capuz', corpo), pts = []; for (let i = 0; i < 34; i++) pts.push(V(...[0, 1, 2].map(k => q.p[i * 3 + k] / M.H.escala))); const c = new T.CatmullRomCurve3(pts, true); return fios(preso(new T.TubeGeometry(c, 60, .013, 7, true), ho), { cascas: n, alto: .034, cor: '#cdbb9c', grao: 230, onda: 1.1, rumo: (d, x, y, z) => { d.z += .5; return d.normalize(); } }); }));
  if (velho) H.push(so('h-barba', () => fios(retalho('barba', corpo, `barba_${feicao}`, 0), { desenho: 3, cascas: LEVE ? 11 : 18, alto: .032, cor: '#b9b1a4', grao: 520, onda: 1.6, rumo: (d, x, y, z, t) => { d.y -= .55 + .35 * t; d.z += .12; return d.normalize(); } })));
  if (casaco) H.push(casaco.pelo); const pelos = H.map(h => vestido(h, matCabelo(), false));
  if (cabelo === 'coque' && !agasalho && !velho) { const a = new T.Mesh(juntar([peca(new T.TorusGeometry(.034, .008, 7, 20).rotateX(Math.PI / 2), '#c8792e', { ...T0, tex: 'couro' })]), matGente); a.position.set(0, F.topo - .020 - J[ho][1], F.nuca + .072 - J[ho][2]); o.Head.add(a); }
  if (brinco && !agasalho) { const x = F.lobo; const L = []; for (const l of [-1, 1]) for (let i = 0; i < 3; i++) L.push(peca(new T.SphereGeometry(i === 1 ? .0072 : .005, 10, 8), i === 1 ? brinco : '#8a4b26', { ...T0, p: [l * (x[0] + .001), x[1] - .003 - i * .0105, x[2]], var: .02 })); const m = new T.Mesh(juntar(L), matGente); m.position.set(...J[ho].map(v => -v)); o.Head.add(m); }

  // o que a pessoa segura
  const punho = lado => { const a = o[lado + 'HandDedos1'].getWorldPosition(V(0, 0, 0)), b = o[lado + 'HandDedos2'].getWorldPosition(V(0, 0, 0)), c = o[lado + 'Hand'].getWorldPosition(V(0, 0, 0)); return c.multiplyScalar(.1).addScaledVector(a, .25).addScaledVector(b, .65); }, solto = (L, x = 0, y = 0, z = 0) => { const m = new T.Mesh(juntar(L), matGente); m.castShadow = true; m.position.set(x, y, z); tr.add(m); return m; };
  // cajado e lança: o pé fica no chão e a haste acompanha a mão enquanto o corpo balança
  let cabo = null;
  if (objeto) { const k = V(0, 0, 0), voltas = pe ? 8 : 1; for (let i = 0; i < voltas; i++) { if (pe) { por(i / voltas * M.H.movs.parado[1] / M.H.movs.parado[2]); aplicar(); } k.addScaledVector(punho('Left'), 1 / voltas); } if (pe) { por(); aplicar(); } const x = k.x - .012, z = k.z - .008, L = [], pau = (pts, r, cor = '#7b5534', n = 26) => L.push(peca(tubo(pts, r, 9, n), cor, { ...T0, tex: 'casca' })), dx = h => (h - k.y) * .02;
    if (objeto === 'cajado') { pau([[dx(0), 0, .02], [dx(.5) + .012, .5, .008], [0, k.y, 0], [.012, 1.42, -.012], [-.02, 1.62, -.012]], [.021, .022, .0185, .021, .012]); pau([[.008, 1.36, -.01], [.062, 1.47, -.012], [.068, 1.57, -.012]], [.016, .013, .006], undefined, 8); L.push(peca(new T.CylinderGeometry(.026, .026, .07, 10), '#a5341a', { ...T0, p: [.01, 1.29, -.01], tex: 'couro' }));
      for (const [a, c] of [[-.022, .17], [.062, .13]]) { for (let i = 0; i < c * 70; i++) L.push(peca(new T.SphereGeometry(.0085, 7, 5), DISC[i % 3], { ...T0, p: [a + .008 * Math.sin(i), 1.54 - i * .0165, .004] })); L.push(peca(new T.SphereGeometry(.018, 9, 7), '#f3ead8', { ...T0, p: [a, 1.525 - c * 70 * .0165, .004], s: [.55, 1.3, .4] })); } }
    else { pau([[dx(0), 0, .01], [0, k.y, 0], [.004, 2.02, -.01]], [.013, .0155, .0115]); L.push(peca(new T.ConeGeometry(.034, .19, 5, 1), '#8c8078', { p: [.004, 2.1, -.01], s: [1, 1, .38], tex: 'rocha' }), peca(new T.CylinderGeometry(.0175, .0175, .08, 8), '#5b3018', { ...T0, p: [.004, 1.98, -.01], tex: 'couro' })); }
    cabo = { m: solto(L, x, 0, z), x, z }; }
  if (bebe) { const b = criarBebe(); b.position.set(...J[OSSO.Spine1].map(v => -v)); o.Spine1.add(b); }

  // ---------- vida: respirar, olhar, falar, gesticular e andar
  const cab = new T.Object3D(); cab.position.set(...J[ho]); tr.add(cab); const alta = escala * (crianca ? 1.79 : { homem: 1.78, mulher: 1.70, velho: 1.72 }[corpo]) / topo; g.scale.setScalar(alta);
  const olhos = V((olho[0][0] + olho[1][0]) / 2 - J[ho][0], olho[0][1] - J[ho][1], olho[0][2] - J[ho][2]); o.Head.localToWorld(olhos);
  const fase = entre(0, 6), cara = [0, 0, 0, 0, 0, 0], gira = (n, x, y = 0, z = 0) => o[n].quaternion.premultiply(_q.setFromEuler(_e.set(x, y, z))); let pisca = entre(1, 4), salta = 0, miro = 0, gesto = 0, boca = 0, passo = 0, anda = 0, visto = -1;
  function mover(dt, t, { fala = false, humor = null, nivel = null, mira = false } = {}) {
    visto = t; por(pe ? t + fase * 3 : 0); if (anda > .01) { ler(alvo, onde, 'andar', passo / 6.28319 * M.H.movs.andar[1], anda, 0, NB); segurar(); }
    // a mão direita se abre para contar; na alegria ela sobe junto
    const livre = !bebe && !(pe && anda > .3) && (pe || banco), q = livre ? (fala ? .62 + .38 * Math.sin(t * .9 + fase) * Math.sin(t * .53) : humor === 'feliz' ? .8 : 0) : 0; gesto += (q - gesto) * aos(dt, 2.6); if (gesto > .01) ler(alvo, null, pe ? 'gesto' : 'banco_gesto', 0, gesto, ...DIR); aplicar();
    if (gesto > .01) { gira('RightForeArm', -.16 * gesto * Math.sin(t * 2.3), .22 * gesto * Math.sin(t * 1.7)); gira('RightHand', .16 * gesto * Math.sin(t * 3.1), 0, .12 * gesto * Math.sin(t * 2.6)); }
    const r = Math.sin(t * 1.5 + fase); gira('Spine', -.008 * r); gira('Spine1', -.012 * r); gira('LeftShoulder', 0, 0, .012 * r); gira('RightShoulder', 0, 0, -.012 * r);
    const c = cab.rotation; gira('Spine1', 0, c.y * .16); gira('Neck', c.x * .3, c.y * .30, c.z * .3); gira('Head', c.x * .7 + .012 * r, c.y * .54, c.z * .7);
    // quem presta atenção olha mesmo para o outro: a cabeça desconta o balanço que o corpo já tem
    miro += ((mira ? 1 : 0) - miro) * aos(dt, 4); if (miro > .01) { o.Head.updateWorldMatrix(true, false); const f = V(0, 0, 1).transformDirection(o.Head.matrixWorld).transformDirection(_m.copy(tr.matrixWorld).invert()); gira('Head', lim(c.x + Math.asin(f.y), -.35, .35) * miro, lim(c.y - Math.atan2(f.x, f.z), -.7, .7) * miro); }
    if (cabo) { o.LeftHand.updateWorldMatrix(true, true); const p = tr.worldToLocal(punho('Left')); p.x -= .012; p.z -= .008; const m = cabo.m.position; m.set(mix(cabo.x, p.x, anda), 0, mix(cabo.z, p.z, anda)); cabo.m.quaternion.setFromUnitVectors(CIMA, p.sub(m).normalize()); }
    // rosto: piscar, falar, sorrir e franzir
    pisca -= dt; if (pisca < -.16) pisca = entre(1.8, 5); const w = aos(dt, 18), l = aos(dt, 5), abre = fala ? nivel ?? Math.max(0, .35 + .5 * Math.sin(t * 13) * Math.sin(t * 7.3 + 1) + .3 * Math.sin(t * 19)) : 0; boca += (abre - boca) * w;
    cara[0] = pisca < 0 ? Math.sin(-pisca / .16 * Math.PI) : 0; cara[1] = boca * .8; cara[2] += ((fala ? .4 * Math.max(0, Math.sin(t * 5.3)) : 0) - cara[2]) * w; cara[3] += ((humor === 'feliz' ? 1 : humor === 'nao' ? 0 : fala ? .18 : crianca || velho ? .42 : .24) - cara[3]) * l; cara[4] += ((humor === 'nao' ? .55 : 0) - cara[4]) * l; cara[5] += ((humor === 'feliz' ? .6 : fala ? .25 + .3 * Math.sin(t * 1.3) : 0) - cara[5]) * l; for (let i = 0; i < 6; i++) rosto.morphTargetInfluences[i] = cara[i];
    // o olhar fica um tempo num ponto e salta para outro
    if (t > salta) { salta = t + entre(.7, 3.2); const longe = Math.random() < (mira || fala ? .75 : .35) ? .25 : 1; rumo.set(entre(-.030, .030) * longe, entre(-.012, .014) * longe); } olhar.lerp(rumo, aos(dt, 30));
  }
  g.userData = { cabeca: cab, corpo: tr, solto: null, velho, membros: [], fase, alturaOlhos: olhos.y * alta, passada: passada / alta, pelos, expressao: mover,
    // "volta" é o ponto da passada, em radianos; "quanto" vai de 0, parado, a 1, andando
    andar(volta, quanto, dt, t) { passo = volta; anda = lim(quanto); if (visto !== t) mover(dt, t); } };
  mover(0, 0); return g;
}

// a figura parada, numa malha só: serve para os vultos de luz da memória
export function estatua(g) {
  if (g.userData.estatua) return g.userData.estatua; g.updateMatrixWorld(true); const inv = new T.Matrix4().copy(g.matrixWorld).invert(), P = [], I = [], v = V(0, 0, 0); let o = 0;
  g.userData.corpo.traverse(m => { if (!m.isMesh || m.material === matOlho()) return; const a = m.geometry.attributes.position, ix = m.geometry.index, k = m.isSkinnedMesh; let n = a.count, ni = ix.count; if (g.userData.pelos.includes(m)) return; for (let i = 0; i < n; i++) { v.fromBufferAttribute(a, i); if (k) m.applyBoneTransform(i, v); v.applyMatrix4(m.matrixWorld).applyMatrix4(inv); P.push(v.x, v.y, v.z); } for (let i = 0; i < ni; i++) I.push(ix.getX(i) + o); o += n; });
  const q = new T.BufferGeometry(); q.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); q.setIndex(I); q.computeVertexNormals(); return g.userData.estatua = q;
}

// braço e mão de quem joga, segurando a pedra lascada: a mesma mão das outras pessoas, fechada
export function maoComPedra() {
  const J = JUNTAS.homem, S = esqueleto(M.ossos.map(([n, pai], i) => [n, pai, J[i]])), [k] = M.H.movs.lanca, Q = M.dados.mov, sinal = [1, -1, -1, 1]; S.raiz.updateMatrixWorld(true);
  for (const n of ['HandDedos1', 'HandDedos2', 'HandPolegar']) { const p = (k * NB + OSSO['Left' + n]) * 4; S.por['Right' + n].quaternion.set(...sinal.map((s, i) => Q[p + i] * s)).normalize(); } S.raiz.updateMatrixWorld(true);
  const q = lerPeca('pele', 'homem'), a = q.g.attributes, no = i => { let t = 0; for (let c = 0; c < 4; c++) { const b = a.skinIndex.array[i * 4 + c]; if (b > OSSO.RightArm && b < 25) t += a.skinWeight.array[i * 4 + c]; } return t > 150; }, I = q.g.index.array, usa = new Map(), ix = []; for (let i = 0; i < I.length; i += 3) if (no(I[i]) && no(I[i + 1]) && no(I[i + 2])) for (let c = 0; c < 3; c++) { if (!usa.has(I[i + c])) usa.set(I[i + c], usa.size); ix.push(usa.get(I[i + c])); }
  const h = V(...J[OSSO.RightHand]), eixo = h.clone().sub(V(...J[OSSO.RightForeArm])).normalize(), d = V(-.3, .42, -.75).normalize(), gira = new T.Quaternion().setFromUnitVectors(eixo, d); gira.premultiply(new T.Quaternion().setFromAxisAngle(d, GIRO)); const pos = new Float32Array(usa.size * 3), nor = new Float32Array(usa.size * 3), uv = new Float32Array(usa.size * 2), cor = new Float32Array(usa.size * 4), v = V(0, 0, 0), m = new T.Matrix4(), s = V(0, 0, 0), t = V(0, 0, 0);
  for (const [i, k] of usa) { const p = V(q.p[i * 3], q.p[i * 3 + 1], q.p[i * 3 + 2]).multiplyScalar(1 / M.H.escala), n = V(q.n[i * 4], q.n[i * 4 + 1], q.n[i * 4 + 2]); s.set(0, 0, 0); t.set(0, 0, 0); for (let c = 0; c < 4; c++) { const b = a.skinIndex.array[i * 4 + c], w = a.skinWeight.array[i * 4 + c] / 255; if (!w) continue; m.multiplyMatrices(S.B[b].matrixWorld, S.esq.boneInverses[b]); s.addScaledVector(v.copy(p).applyMatrix4(m), w); t.addScaledVector(v.copy(n).transformDirection(m), w); } s.sub(h).applyQuaternion(gira); t.normalize().applyQuaternion(gira); pos.set([s.x, s.y, s.z], k * 3); nor.set([t.x, t.y, t.z], k * 3); uv.set([a.uv.array[i * 2] / 65535, a.uv.array[i * 2 + 1] / 65535], k * 2); cor.set([.607, .607, .607, 1], k * 4); }
  const geo = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', cor, 4]].forEach(([n, a, t]) => geo.setAttribute(n, new T.BufferAttribute(a, t))); geo.setIndex(ix);
  const g = new T.Group(), braco = new T.Mesh(geo, matPele(0)), pd = pedraGeo(4, 2), p = pd.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1.05 - .55 * Math.max(0, y); p.setXYZ(i, p.getX(i) * .05 * k, y * .088, p.getZ(i) * .024 * k); }
  const P = new T.Mesh(juntar([peca(pd, ['#b3a698', '#9c8f83', '#c4b7a8'], { tex: 'rocha', var: .07 })]), matGente); P.position.set(-.045, .095, -.06); P.rotation.set(-.35, .35, .35); g.add(braco, P); return g;
}
const GIRO = 0;
