// O caminho da Corrida do Conhecimento: chão, três paisagens, obstáculos, contas, poeira e o acampamento da chegada.
// A corrida anda para -z: quem está a "d" metros da largada fica em z = -d.
import * as T from '../vendor/three.min.js';
import { peca, juntar, bola, haste, pedraGeo, matPadrao, copa, acacia, carvalho, lamina, girafa, gazela, entre, sorte, suave } from './mundo.js';
import { matGente, tubo, DISC } from './figuras.js';
import { detalhar, texturaFolhas, mancha } from './texturas.js';
import { labareda } from './gente.js';
import { LARGURA, CHEGADA } from './percurso.js';

// ---------- o horizonte se curva: o que está longe nasce de baixo, e a estrada serpenteia
export const curva = { value: new T.Vector2(0, -.0007) }, vento = { value: 0 };
const DOBRA = '{float zc=max(0.,-mvPosition.z-7.);mvPosition.xyz+=(viewMatrix*vec4(uCurva*zc*zc,0.,0.)).xyz;gl_Position=projectionMatrix*mvPosition;}';
export function curvar(mat, nome) {
  const antes = mat.onBeforeCompile; mat.customProgramCacheKey = () => 'curva-' + nome;
  mat.onBeforeCompile = (s, r) => { antes?.call(mat, s, r); s.uniforms.uCurva = curva; s.vertexShader = 'uniform vec2 uCurva;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + DOBRA).replace('gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);', 'vec4 mvPosition=modelViewMatrix*vec4(position,1.);' + DOBRA); }; return mat;
}
const comVento = (mat, forca, nome) => { mat.onBeforeCompile = s => { s.uniforms.uT = vento; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  #ifdef USE_INSTANCING
    float fv=sin(uT*1.7+instanceMatrix[3].x*.4+instanceMatrix[3].z*.25+position.x);
  #else
    float fv=sin(uT*1.7+position.x*1.3);
  #endif
  transformed.x+=fv*${forca}*position.y;`); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; return curvar(mat, nome); };

// ---------- cores e luz de cada paisagem; entre uma e outra, tudo muda aos poucos
const LUZ = [
  { topo: '#3f86bd', meio: '#9fcbd8', horiz: '#f3dcae', sol: '#fff0d2', fs: 3, ceuL: '#cfe3ee', chao: '#a8743c', fh: 1.8, az: 2.5, el: .62, montes: '#8c8a94' },
  { topo: '#3a86ad', meio: '#a4d3cf', horiz: '#dbe9c4', sol: '#fff6dc', fs: 2.8, ceuL: '#d5eede', chao: '#76823f', fh: 1.9, az: 1.7, el: .95, montes: '#6f9086' },
  { topo: '#46508c', meio: '#e09c6c', horiz: '#ffc983', sol: '#ffc48a', fs: 3, ceuL: '#dcbdb6', chao: '#b06a38', fh: 1.75, az: .62, el: .26, montes: '#a3566a' }
];
const mistura = d => { const a = suave(388, 428, d), b = suave(788, 828, d); return b > 0 ? [1, 2, b] : [0, 1, a]; };

// ---------- relevo
const MARGEM = 140, FIM = CHEGADA + 150;
let riachos = [];
const naMata = d => suave(396, 424, d) * (1 - suave(770, 800, d)), naAreia = d => suave(792, 832, d);
export function chaoEm(x, d) {
  const a = Math.abs(x), fora = suave(4.6, 10, a), m = naMata(d), s = naAreia(d), sv = Math.max(0, 1 - m - s), fim = 1 - suave(CHEGADA - 40, CHEGADA + 4, d) * .82;
  let h = fora * (sv * (.35 * Math.sin(d * .09 + x * .21) + .3 * Math.sin(x * .33) + .3 + suave(14, 60, a) * 1.6) + m * (x < 0 ? .45 + .9 * suave(8, 26, a) + .3 * Math.sin(d * .11) : .1) + s * fim * (1.1 + 1.5 * suave(7, 20, a) + (1.5 + suave(12, 40, a) * 2.2) * Math.sin(d * .052 + x * .11) * Math.sin(d * .021 + 1)));
  if (x > 0) h -= m * (suave(8.6, 11.6, x) * 1.9 - suave(27, 34, x) * 3.4); h += .025 * Math.sin(x * 2.1 + d * .7) * Math.sin(d * 1.3);
  for (const r of riachos) { const q = Math.abs(d - r); if (q < 2.4) h = h * suave(1.2, 2.4, q) - .62 * (1 - suave(.62, 1.3, q)); } return h;
}
const NIVEL = -.62;   // altura da água do rio

export function criarPista(cena, { leve }) {
  curvar(matPadrao, 'peca'); curvar(matGente, 'gente');
  const matChao = curvar(detalhar(new T.MeshLambertMaterial({ vertexColors: true }), { chao: true }), 'chao'), matFolha = comVento(new T.MeshLambertMaterial({ map: texturaFolhas(), alphaTest: .42, side: T.DoubleSide, vertexColors: true, emissive: '#3d4418', emissiveIntensity: .8 }), .012, 'folha'), matCapim = comVento(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), .1, 'capim');
  cena.fog = new T.Fog('#f3dcae', 34, 128);

  // céu, montes e luzes
  const U = { uTopo: { value: new T.Color() }, uMeio: { value: new T.Color() }, uHoriz: { value: new T.Color() }, uCorSol: { value: new T.Color() }, uSol: { value: new T.Vector3(0, 1, 0) }, uT: vento };
  const ceu = new T.Mesh(new T.SphereGeometry(300, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: U, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 uTopo,uMeio,uHoriz,uCorSol,uSol;uniform float uT;varying vec3 vD;
    float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float r(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(vD);float y=max(d.y,0.),s=max(dot(d,uSol),0.);vec3 c=mix(uHoriz,uMeio,smoothstep(0.,.24,y));c=mix(c,uTopo,smoothstep(.14,.8,y));c+=uCorSol*(pow(s,6.)*.14+pow(s,60.)*.35);c=mix(c,uCorSol*1.25,smoothstep(.9982,.9989,s));
      if(d.y>.02){vec2 q=d.xz/(d.y+.2)*vec2(1.1,1.9)+vec2(uT*.01,0.);float n=r(q)*.55+r(q*2.1+7.)*.3+r(q*4.4+3.)*.15,k=smoothstep(.5,.74,n)*smoothstep(.02,.16,d.y);c=mix(c,mix(uHoriz*1.05,vec3(1.),.35),k*.75);}
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }` })); ceu.renderOrder = -10; ceu.frustumCulled = false; cena.add(ceu);
  const montes = [[240, 19, 3, .2], [205, 10, 8, .42]].map(([raio, alt, f, nev]) => { const v = [], M = 80, hh = a => -26 + alt * (.75 + .5 * Math.sin(a * f) + .3 * Math.sin(a * f * 2.7 + 2) + .16 * Math.sin(a * f * 6.1)); for (let i = 0; i < M; i++) { const a = i / M * 6.2832, b = (i + 1) / M * 6.2832, P = (q, y) => [Math.sin(q) * raio, y, Math.cos(q) * raio]; v.push(...P(a, -70), ...P(b, -70), ...P(b, hh(b)), ...P(a, -70), ...P(b, hh(b)), ...P(a, hh(a))); } const m = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)), new T.MeshBasicMaterial({ fog: false, side: T.DoubleSide, depthWrite: false })); m.renderOrder = -9 + (nev > .3 ? 1 : 0); m.frustumCulled = false; m.userData.nev = nev; cena.add(m); return m; });
  const sol = new T.DirectionalLight('#fff', 3), hemi = new T.HemisphereLight('#fff', '#864', 1.8); sol.shadow.mapSize.setScalar(leve ? 1024 : 2048); Object.assign(sol.shadow.camera, { left: -17, right: 17, top: 21, bottom: -17, near: 5, far: 90 }); sol.shadow.bias = -.0008; sol.shadow.normalBias = .05; cena.add(sol, sol.target, hemi);

  // ---------- chão: uma malha comprida, dividida em pedaços
  const COL = [-95, -60, -42, -32, -25, -19, -14.5, -11.4, -9.2, -7.4, -5.8, -4.6, -3.4, -2.1, -1, 0, 1, 2.1, 3.4, 4.6, 5.8, 7.4, 9.2, 11.4, 14.5, 19, 25, 32, 42, 60, 95], PEDACO = 75; let chaos = [], aguas = [];
  const c = new T.Color(), c2 = new T.Color();
  function pintarChao(x, d) {
    const a = Math.abs(x), m = naMata(d), s = naAreia(d), on = .5 + .5 * Math.sin(x * .5 + 2 * Math.sin(d * .16)), trilha = 1 - suave(3.5, 5.6, a + .5 * Math.sin(d * .45 + (x > 0 ? 2 : 0)));
    c.set('#cf9a4c').lerp(c2.set('#b98238'), on); c.lerp(c2.set(on > .5 ? '#7f9440' : '#8fa04a'), m); c.lerp(c2.set('#e5b272').lerp(c.clone().set('#d99a58'), on), s);
    c.lerp(c2.set('#c58b57'), trilha * (1 - m) * (1 - s)); c.lerp(c2.set('#a97a50'), trilha * m); c.lerp(c2.set('#efc890'), trilha * s * .85);
    if (x > 0 && m) c.lerp(c2.set('#7a5638'), m * suave(8.4, 9.6, x) * (1 - suave(28, 32, x))); for (const r of riachos) { const q = Math.abs(d - r); if (q < 1.9) c.lerp(c2.set('#6e4a33'), 1 - suave(1, 1.9, q)); }
    return Math.max(0, (1 - trilha) * (1 - s * .96) * (.8 + .2 * Math.sin(x * .7 + d * .3)) * (1 - (x > 0 ? m * suave(8.4, 9.6, x) : 0)));
  }
  const matAgua = new T.ShaderMaterial({ transparent: true, uniforms: { ...U, uCurva: curva }, vertexShader: `uniform vec2 uCurva;varying vec3 vP;varying float vL;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec4 mvPosition=viewMatrix*w;vL=-mvPosition.z;${DOBRA}}`,
    fragmentShader: `uniform vec3 uTopo,uMeio,uHoriz,uCorSol,uSol;uniform float uT;varying vec3 vP;varying float vL;void main(){vec2 g=vec2(sin(vP.x*1.9+uT*1.3+sin(vP.z*.9))+.6*sin(vP.x*4.1-uT*1.9+vP.z*2.3),sin(vP.z*2.3-uT*1.6+sin(vP.x*.8))+.6*sin(vP.z*5.1+uT*2.1+vP.x*1.7));vec3 n=normalize(vec3(g.x*.07,1.,g.y*.08)),V=normalize(vP-cameraPosition),R=reflect(V,n);float f=.16+.84*pow(1.-max(dot(-V,n),0.),2.6);
      vec3 c=mix(vec3(.07,.17,.17)+uMeio*.16,mix(uHoriz,uMeio,smoothstep(0.,.35,abs(R.y))),f);c+=uCorSol*pow(max(dot(R,uSol),0.),180.)*.9;c+=.06*smoothstep(1.1,1.5,g.x*.6+g.y*.6);c=mix(c,uHoriz,smoothstep(34.,128.,vL));gl_FragColor=vec4(c,.9);
      #include <colorspace_fragment>
    }` });
  function refazerChao() {
    for (const m of [...chaos, ...aguas]) { cena.remove(m); m.geometry.dispose(); } chaos = []; aguas = [];
    for (let d0 = -MARGEM; d0 < FIM; d0 += PEDACO) {
      const d1 = d0 + PEDACO; let D = []; for (let d = d0; d <= d1 + .01; d += 2.5) D.push(d); for (const r of riachos) if (r > d0 - 2 && r < d1 + 2) D = [...D.filter(d => d === d0 || d === d1 || Math.abs(d - r) > 2.2), ...[-1.9, -1.3, -.95, -.6, 0, .6, .95, 1.3, 1.9].map(k => r + k).filter(d => d > d0 + .05 && d < d1 - .05)]; D.sort((a, b) => a - b);
      const n = COL.length, P = new Float32Array(D.length * n * 3), K = new Float32Array(D.length * n * 3), X = new Float32Array(D.length * n), N = new Float32Array(D.length * n * 3), I = [], v = new T.Vector3();
      D.forEach((d, j) => COL.forEach((x, i) => { const k = j * n + i; P.set([x, chaoEm(x, d), -d], k * 3); X[k] = pintarChao(x, d); K.set([c.r, c.g, c.b], k * 3); const e = .5; v.set(chaoEm(x - e, d) - chaoEm(x + e, d), 2 * e, chaoEm(x, d + e) - chaoEm(x, d - e)).normalize(); N.set([v.x, v.y, v.z], k * 3); if (i && j) I.push(k - n - 1, k - n, k - 1, k - 1, k - n, k); }));
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(K, 3)); g.setAttribute('aTex', new T.BufferAttribute(X, 1)); g.setIndex(I);
      const m = new T.Mesh(g, matChao); m.receiveShadow = true; m.frustumCulled = false; m.userData.de = d0; m.userData.ate = d1; cena.add(m); chaos.push(m);
    }
    const agua = (x0, x1, d0, d1, y, nx, nd) => { const g = new T.PlaneGeometry(x1 - x0, d1 - d0, nx, nd).rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, -(d0 + d1) / 2); const m = new T.Mesh(g, matAgua); m.renderOrder = 1; m.frustumCulled = false; m.userData.de = d0; m.userData.ate = d1; cena.add(m); aguas.push(m); };
    for (let d = 398; d < 796; d += 66.4) agua(8, 34, d, Math.min(796, d + 66.4), NIVEL, 6, 16); riachos.forEach(r => agua(-26, r > 398 && r < 790 ? 9 : 26, r - 1.2, r + 1.2, -.2, 20, 2));
  }

  // ---------- plantas, pedras e animais, em pedaços de 60 metros
  const semear = [], SEG = 60, GEO = {}; const pegar = (n, f) => GEO[n] ||= f(), pedraDe = (k, cor) => juntar([peca(pedraGeo(k, 1), cor, { s: [1.15, .8, .95], tex: 'rocha', liso: true })]);
  const moita = () => copa([[0, .5, 0, .75, .4], [.45, .35, .2, .5, .3], [-.35, .33, -.3, .5, .3]], leve ? 9 : 13, .33);
  function plantar() {
    const O = new T.Object3D(), k = new T.Color();
    for (let d0 = -MARGEM; d0 < FIM - 20; d0 += SEG) {
      const L = {}, por = (tipo, x, d, s, extra = {}) => (L[tipo] ||= []).push({ x, d, s, ...extra }), lugar = (a, b) => (sorte() < .5 ? -1 : 1) * entre(a, b), meio = d0 + SEG / 2, m = naMata(meio) > .5, s = naAreia(meio) > .5, ch = meio > CHEGADA - 12;
      for (let i = 0; i < (m ? 15 : s ? 4 : 8); i++) { const d = d0 + entre(0, SEG), x = m ? (sorte() < .68 ? -entre(7.4, 34) : entre(31, 46)) : lugar(9, 46), v = i % 2, t = m ? entre(1.15, 1.9) : entre(.85, 1.5); if (ch && (Math.abs(x) < 15 || d > CHEGADA - 6)) continue; por((m ? 'carvalho' : s && sorte() < .6 ? 'seca' : 'acacia') + v, x, d, t); }
      const n = Math.round((leve ? 300 : 640) * (s ? .16 : m ? .85 : 1)); for (let i = 0; i < n; i++) { const d = d0 + entre(0, SEG), perto = sorte() < .5, x = perto ? lugar(4.9, 8.4) : lugar(8.4, 30); if (m && x > 8.7 && x < 30 || ch && Math.abs(x) < 13 || Math.abs(d - (riachos.find(r => Math.abs(r - d) < 2) ?? -99)) < 1.6) continue; por(m ? 'relva' : 'capim', x, d, entre(.65, 1.3) * (m ? .9 : 1)); }
      if (m) for (let i = 0; i < (leve ? 60 : 110); i++) por('junco', sorte() < .7 ? entre(8.2, 9.9) : entre(27, 30), d0 + entre(0, SEG), entre(.8, 1.5));
      for (let i = 0; i < (s ? 5 : 9); i++) por(s ? 'moitaSeca' : 'moita', m ? -entre(5.6, 20) : lugar(5.8, 26), d0 + entre(0, SEG), entre(.6, 1.35));
      for (let i = 0; i < (s ? 12 : 7); i++) { const x = m && sorte() < .5 ? entre(7.6, 9.5) : lugar(5.4, 24); if (m && x > 9.6) continue; por('rocha' + (i % 2), x, d0 + entre(0, SEG), entre(.2, s ? 1.3 : .75) * (Math.abs(x) > 9 ? 1.5 : 1)); }
      if (s && !ch && sorte() < .8) por('rocha0', lugar(24, 44), d0 + entre(10, 50), entre(3.4, 6));
      const G = new T.Group(); G.userData.de = d0 - 6; G.userData.ate = d0 + SEG + 6; semear.push(G); cena.add(G);
      const T1 = (nome, geo, mat, lista, sombra, giro = true) => { const M = new T.InstancedMesh(geo, mat, lista.length); lista.forEach((p, i) => { O.position.set(p.x, chaoEm(p.x, p.d) - .05 * p.s, -p.d); p.g ??= giro ? entre(0, 6.28) : 0; O.rotation.set(0, p.g, 0); O.scale.setScalar(p.s); O.updateMatrix(); M.setMatrixAt(i, O.matrix); p.l ??= entre(.86, 1.12); M.setColorAt(i, k.setRGB(p.l, p.l, p.l * .98)); }); M.castShadow = M.userData.sombra = !!sombra; M.frustumCulled = false; M.userData.tipo = nome; G.add(M); };
      for (const v of [0, 1]) {
        if (L['acacia' + v]) { const [a, b] = pegar('acacia' + v, () => acacia(v, leve)); T1('acacia', a, matPadrao, L['acacia' + v], true); T1('acacia', b, matFolha, L['acacia' + v], true); }
        if (L['carvalho' + v]) { const [a, b] = pegar('carvalho' + v, () => carvalho(v, leve)); T1('carvalho', a, matPadrao, L['carvalho' + v], true); T1('carvalho', b, matFolha, L['carvalho' + v], true); }
        if (L['seca' + v]) T1('seca', pegar('acacia' + v, () => acacia(v, leve))[0], matPadrao, L['seca' + v], true);
        if (L['rocha' + v]) T1('rocha', pegar((s ? 'rs' : 'r') + v, () => pedraDe(v * 3 + 1, s ? ['#c98a5e', '#b87650'][v] : ['#b39579', '#a08369'][v])), matPadrao, L['rocha' + v], false);
      }
      if (L.capim) T1('capim', pegar(s ? 'capimS' : 'capim', () => s ? lamina(6, .6, .014, '#a5793f', '#d0a562', '#f0d49a', .3) : lamina(leve ? 7 : 9, .92, .018, '#8a6430', '#c99a4b', '#f3d893', .3)), matCapim, L.capim); if (L.relva) T1('relva', pegar('relva', () => lamina(leve ? 7 : 9, .7, .02, '#4f6a2a', '#7e9a3e', '#b7c765', .34)), matCapim, L.relva); if (L.junco) T1('junco', pegar('junco', () => lamina(8, 1.35, .022, '#5d6b2f', '#7f8d3f', '#c2ba62', .2)), matCapim, L.junco);
      if (L.moita) T1('moita', pegar('moita', moita), matFolha, L.moita, true); if (L.moitaSeca) T1('moitaSeca', pegar('moitaSeca', () => { const l = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, r = entre(.3, .75); l.push(haste([0, 0, 0], [Math.cos(a) * r, entre(.3, .75), Math.sin(a) * r], .02, .006, '#8b6b4c', 4)); } return juntar(l); }), matPadrao, L.moitaSeca, false);
    }
    // animais que pastam ao longe
    const bicho = (g, x, d, giro, s) => { g.position.set(x, chaoEm(x, d), -d); g.rotation.y = giro; g.scale.setScalar(s); g.userData.de = d - 3; g.userData.ate = d + 3; g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } }); cena.add(g); semear.push(g); };
    [[-15, 78, 1.2, 1], [-21, 88, 1.9, 1.15], [17, 190, -1, 1.1], [-18, 300, .6, 1.2]].forEach(([x, d, r, s]) => bicho(girafa(), x, d, r, s)); const gz = [0, 1].map(v => gazela(!v)); [[11, 42], [13, 47], [12, 52], [-12, 150], [-14, 156], [-11.5, 161], [13, 262], [15, 268], [-13, 356], [-11, 362], [-13, 905], [-15, 912], [14, 1035], [13, 1043]].forEach(([x, d], i) => bicho(new T.Mesh(gz[i % 2], matPadrao), x, d, entre(0, 6.28), entre(.95, 1.15)));
    // hipopótamos no rio: só o alto da cabeça fica para fora da água
    const hip = juntar([bola([0, 0, 0], .42, '#6d5850', [1, .62, 1.5], 2, { tex: 'couro' }), bola([0, -.03, .62], .3, '#7d655b', [1.15, .62, 1], 2, { tex: 'couro' }), ...[-1, 1].flatMap(l => [bola([l * .2, .24, .12], .085, '#6d5850', [1, 1, 1], 1), bola([l * .22, .27, .18], .035, '#1c1210', [1, 1, 1], 0), bola([l * .27, .22, -.22], .08, '#8a6a5c', [.5, 1, .8], 0), bola([l * .13, .15, .84], .06, '#5a463f', [1, .8, 1], 0)]), bola([0, -.12, -1.3], .75, '#665249', [.9, .55, 1.5], 2, { tex: 'couro' })]);
    [[15, 486, 2.4], [17.5, 491, 2.9], [14, 640, 2], [18, 648, 3.6], [16, 655, 2.6]].forEach(([x, d, r]) => { const h = new T.Mesh(hip, matPadrao); bicho(h, x, d, r, 1.25); h.position.y = NIVEL + .02; });
  }

  // ---------- obstáculos
  const forma = (n, f) => pegar('o-' + n, f), lenho = { tex: 'casca' };
  const FORMAS = {
    pedra: v => juntar([peca(pedraGeo(2 + v * 4, 2), '#a88f78', { s: [.92, .82, .72], p: [0, .5, 0], tex: 'rocha', liso: true }), peca(pedraGeo(7 + v, 1), '#b89d84', { s: [.5, .42, .46], p: [v ? .55 : -.55, .2, .42], tex: 'rocha', liso: true }), peca(pedraGeo(9 + v, 1), '#98806b', { s: [.36, .3, .34], p: [v ? -.62 : .62, .16, .3], tex: 'rocha', liso: true })]),
    cupim: v => juntar([[0, 0, 0, .78, .5, 1.95], [.42, 0, .12, .42, .22, 1.15], [-.45, 0, .1, .4, .2, .95], [.1, 0, -.3, .4, .2, 1.4]].flatMap(([x, y, z, r, , h], i) => { const g = new T.CylinderGeometry(r * .16, r, h, 14, 7), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const a = Math.atan2(p.getZ(k), p.getX(k)), q = 1 + .13 * Math.sin(a * 5 + p.getY(k) * 4 + i + v * 2) + .08 * Math.sin(a * 9 - p.getY(k) * 7); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); } g.computeVertexNormals(); return [peca(g, ['#b5653a', '#a9592f', '#bd6d40', '#a45a33'][i], { p: [v ? -x : x, h / 2 - .05, z], tex: 'terra', liso: true }), bola([v ? -x : x, h - .06, z], r * .17, '#b5653a', [1, 1, 1], 1, { tex: 'terra' })]; })),
    tronco: v => juntar([haste([-1.04, .3, 0], [1.04, .29, .03], .29, .26, '#7a5a42', 14, lenho), ...[-1, 1].map(l => peca(new T.CylinderGeometry(.262, .262, .02, 14), '#d9b483', { p: [l * 1.05, .295, l * .016], r: [0, 0, Math.PI / 2], liso: true })), haste([.4, .45, 0], [.62, .82, -.14], .07, .03, '#6b4d38', 7, lenho), haste([-.5, .4, .1], [-.72, .62, .32], .055, .02, '#6b4d38', 7, lenho), ...[-.7, -.1, .6].map((x, i) => bola([x, .5, .1 - i * .06], .13, '#7f8f45', [1.6, .5, 1.1], 1, { tex: 'relva' }))]),
    espinho: v => { const L = []; for (let i = 0; i < 26; i++) { const x = entre(-.95, .95), a = entre(-1, 1), b = [x + a * .5, entre(.35, .8), entre(-.35, .35)], p = [x - a * .3, entre(0, .15), entre(-.3, .3)]; L.push(haste(p, b, .026, .012, ['#7b6048', '#8f7355', '#6a5140'][i % 3], 5, lenho)); for (let k = 0; k < 4; k++) { const t = .25 + k * .22, q = [p[0] + (b[0] - p[0]) * t, p[1] + (b[1] - p[1]) * t, p[2] + (b[2] - p[2]) * t], w = entre(0, 6.28); L.push(haste(q, [q[0] + Math.cos(w) * .13, q[1] + entre(.02, .13), q[2] + Math.sin(w) * .1], .009, .001, '#f0e2c4', 3, { tex: 'liso' })); } } return juntar(L); }
  };
  // galho baixo: a árvore fica fora do caminho e o galho atravessa uma, duas ou três raias
  const galhoBaixo = n => forma('galho' + n, () => { const fim = 1.05 + .2 - n * LARGURA, L = [], A = [haste([1.75, -.2, -.1], [1.6, 1.2, 0], .3, .24, '#7a5a42', 10, lenho), haste([1.6, 1.2, 0], [1.9, 2.9, -.2], .24, .15, '#7a5a42', 9, lenho), haste([1.9, 2.9, -.2], [2.8, 4, -.5], .14, .05, '#7a5a42', 7, lenho), haste([1.9, 2.9, -.2], [1.1, 3.9, -.2], .11, .04, '#7a5a42', 7, lenho), bola([1.6, 1.25, 0], .27, '#7a5a42', [1, 1, 1], 1, lenho)], F = []; let a = [1.6, 1.5, 0]; const K = 3 * n + 1; for (let i = 1; i <= K; i++) { const t = i / K, b = [1.6 + (fim - 1.6) * t, 1.5 + .1 * Math.sin(t * 6) - .05 * t, .06 * Math.sin(t * 9)]; L.push(haste(a, b, .17 - .1 * (t - 1 / K), .17 - .1 * t, '#7a5a42', 9, lenho), bola(b, .17 - .1 * t, '#7a5a42', [1, 1, 1], 0, lenho), haste(b, [b[0] - .25, b[1] + .75, b[2] - .1], .05, .015, '#6b4d38', 5, lenho)); F.push([b[0], b[1] + .62, b[2], .55, .38], [b[0], b[1] + .04, b[2], .42, .2]); a = b; } return [juntar(L), copa(F, leve ? 11 : 16, .3), juntar(A), copa([[2.6, 4.1, -.4, 1.2, .45], [1.1, 4, -.2, 1, .4]], leve ? 14 : 20, .36)]; });
  let filas = [];
  function porObstaculos(lista) {
    filas.forEach(f => f.malhas.forEach(m => cena.remove(m)));
    filas = lista.map(f => {
      const malhas = [], por = (o, x, giro = 0, esp = 1) => { o.position.set(x, 0, -f.d); o.rotation.y = giro; o.scale.x = esp; o.traverse(q => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; q.frustumCulled = false; } }); o.visible = false; cena.add(o); malhas.push(o); return o; }, por3 = [];
      f.raias.forEach((t, i) => { if (!t || t === 'riacho' || t === 'galho') return; const v = Math.floor(sorte() * 2); por3[i] = por(new T.Mesh(forma(t + v, () => FORMAS[t](v)), matPadrao), (i - 1) * LARGURA, t === 'tronco' ? (sorte() - .5) * .16 : (sorte() - .5) * .7); });
      const g = f.raias.map((t, i) => t === 'galho' ? i : -1).filter(i => i >= 0); if (g.length) { const [a, b, a2, b2] = galhoBaixo(g.length), dir = g.at(-1) === 2, G = new T.Group(), cai = new T.Group(); cai.add(new T.Mesh(a, matPadrao), new T.Mesh(b, matFolha)); G.add(cai, new T.Mesh(a2, matPadrao), new T.Mesh(b2, matFolha)); por3.cai = cai; por(G, dir ? LARGURA : -LARGURA, 0, dir ? 1 : -1); g.forEach(i => { por3[i] = G; }); }
      return { ...f, malhas, por3, cai: por3.cai, tremor: 0 };
    }); return filas;
  }

  // ---------- contas para juntar: poucas malhas, sempre as que estão perto
  const NC = 56, gConta = juntar([peca(new T.TorusGeometry(.135, .085, 9, 16), '#fff', { liso: true, var: 0 })]), matConta = curvar(new T.MeshLambertMaterial({ vertexColors: true, emissive: '#4a1e08' }), 'conta'), malhaContas = new T.InstancedMesh(gConta, matConta, NC); malhaContas.frustumCulled = false; malhaContas.castShadow = false; cena.add(malhaContas);
  const CORES = [DISC[0], '#f6e7c4', '#e8a23a', '#37a392'].map(h => new T.Color(h)); let contas = [], ini = 0;

  // ---------- poeira, respingos e folhas
  const NP = leve ? 60 : 110, gp = new T.BufferGeometry(), pp = new Float32Array(NP * 3), pa = new Float32Array(NP * 2), pc = new Float32Array(NP * 3), graos = Array.from({ length: NP }, () => ({ v: 9, s: 1 })); let prox = 0;
  gp.setAttribute('position', new T.BufferAttribute(pp, 3)); gp.setAttribute('aV', new T.BufferAttribute(pa, 2)); gp.setAttribute('aC', new T.BufferAttribute(pc, 3));
  const poeira = new T.Points(gp, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uM: { value: mancha() }, uH: { value: 600 } }, vertexShader: 'attribute vec2 aV;attribute vec3 aC;varying vec4 vC;uniform float uH;void main(){vC=vec4(aC,aV.y);vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=min(160.,aV.x*uH/max(.5,-m.z));gl_Position=projectionMatrix*m;}', fragmentShader: `uniform sampler2D uM;varying vec4 vC;void main(){gl_FragColor=vec4(vC.rgb,vC.a*texture2D(uM,gl_PointCoord).a);
    #include <colorspace_fragment>
  }` })); poeira.frustumCulled = false; poeira.renderOrder = 5; cena.add(poeira);
  function soltar(x, y, z, n, tipo = 'terra', vel = 0) { const cor = c.set({ terra: '#d9a871', areia: '#efcc98', agua: '#dff0ee', folha: '#8fa04a', brilho: '#ffd98a' }[tipo]); for (let i = 0; i < n; i++) { const k = prox++ % NP, q = graos[k], f = tipo === 'agua' ? 1.7 : 1; Object.assign(q, { x: x + (Math.random() - .5) * .5, y: y + Math.random() * .15, z: z + (Math.random() - .5) * .4, vx: (Math.random() - .5) * 2.2 * f, vy: (.5 + Math.random() * 1.5) * f, vz: (Math.random() - .5) * 1.4 - vel * .35, v: 0, dura: .45 + Math.random() * .4, t: (tipo === 'folha' || tipo === 'brilho' ? .16 : tipo === 'agua' ? .13 : .34) * (.7 + Math.random() * .8), g: tipo === 'agua' ? 7 : tipo === 'folha' ? 2.4 : tipo === 'brilho' ? 0 : -.2, a: tipo === 'terra' || tipo === 'areia' ? .5 : .8 }); pc.set([cor.r, cor.g, cor.b], k * 3); } gp.attributes.aC.needsUpdate = true; }

  // sombra redonda sob quem corre e sob o leão: mostra onde a pessoa está mesmo durante o pulo
  const matS = curvar(new T.MeshBasicMaterial({ map: mancha('0,0,0'), color: '#1a0a08', transparent: true, opacity: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'sombra'), manchaDe = (l, c) => { const m = new T.Mesh(new T.PlaneGeometry(l, c).rotateX(-Math.PI / 2), matS); m.renderOrder = 2; m.frustumCulled = false; cena.add(m); return m; };

  // ---------- acampamento da chegada: duas fogueiras fecham o caminho para o leão
  const camp = new T.Group(), chamas = []; camp.userData.de = CHEGADA - 6; camp.userData.ate = CHEGADA + 60; cena.add(camp); semear.push(camp);
  {
    const L = [], pal = { tex: 'palha' }, F = (x, d, r = .55) => { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; L.push(peca(pedraGeo(i, 0), '#8f7a68', { p: [x + Math.cos(a) * r, .07, -d + Math.sin(a) * r], s: [.17, .13, .15], tex: 'rocha', liso: true })); } for (let i = 0; i < 5; i++) { const a = i * 1.26; L.push(haste([x + Math.cos(a) * r * .75, .08, -d + Math.sin(a) * r * .75], [x - Math.cos(a) * .08, .5, -d - Math.sin(a) * .08], .06, .045, ['#5a4030', '#6b4a35'][i % 2], 6, lenho)); } for (const [l, h, f] of [[1.5, 1.95, x], [1.05, 1.4, x + 3.1]]) { const m = labareda(l, h, f); curvar(m.material, 'chama'); m.position.set(x, .08, -d); m.frustumCulled = false; camp.add(m); chamas.push(m); } };
    for (const l of [-1, 1]) { F(l * 4.7, CHEGADA); F(l * 7.4, CHEGADA + 1.5); } F(0, CHEGADA + 23, .75);
    const cabana = (x, d, s, g) => { const r = 1.75 * s, h = 2.7 * s, l = []; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; if (Math.abs(((a - g + 9.42) % 6.283) - 3.1416) > 2.72) continue; const P = (k, y) => [x + Math.sin(a) * r * k, y, -d + Math.cos(a) * r * k]; l.push(peca(tubo([P(1, -.1), P(.96, h * .42), P(.62, h * .8), P(.06, h)], [.2 * s, .24 * s, .19 * s, .07 * s], 6, 7), ['#c49a58', '#b58a4c', '#cfa868'][i % 3], { liso: true, ...pal })); } l.push(bola([x, h * .5, -d], r * .72, '#3a2216', [1, 1.05, 1], 1, { tex: 'liso' })); L.push(...l); };
    cabana(-8.2, CHEGADA + 19, 1, 1.9); cabana(8.4, CHEGADA + 21, 1.08, -1.9); cabana(-3.7, CHEGADA + 33, 1.12, 2.8); cabana(5, CHEGADA + 35, 1, -2.7);
    for (const l of [-1, 1]) { L.push(haste([l * 4, 0, -CHEGADA - 1], [l * 3.7, 3.5, -CHEGADA - 1], .09, .07, '#7a5a42', 8, lenho)); } const corda = [], q = t => [-3.7 + 7.4 * t, 3.45 - .75 * Math.sin(t * Math.PI), -CHEGADA - 1]; for (let i = 0; i < 12; i++) L.push(haste(q(i / 12), q((i + 1) / 12), .016, .016, '#c9a878', 4, { tex: 'fios' })); for (let i = 1; i < 34; i++) { const p = q(i / 34); L.push(bola([p[0], p[1] - .1, p[2]], .075, ['#f6e7c4', ...DISC][i % 4], [1, 1, 1], 0, { tex: 'liso' })); }
    const m = new T.Mesh(juntar(L), matPadrao); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; camp.add(m);
  }
  // a acácia onde quem corre se protege, quando o leão chega perto
  const refugio = new T.Group(); { const [a, b] = pegar('acacia0', () => acacia(0, leve)), t = new T.Mesh(a, matPadrao), f = new T.Mesh(b, matFolha); for (const o of [t, f]) { o.scale.setScalar(1.45); o.castShadow = true; o.frustumCulled = false; refugio.add(o); } const g = new T.Mesh(juntar([haste([.2, 2.95, .1], [-.7, 3.17, .9], .19, .125, '#8a6a4e', 10, lenho), bola([-.7, 3.17, .9], .125, '#8a6a4e', [1, 1, 1], 1, lenho), haste([-.7, 3.17, .9], [-1.75, 3.5, 1.75], .125, .05, '#8a6a4e', 9, lenho), haste([-1.2, 3.33, 1.3], [-1.3, 3.95, 1.25], .05, .02, '#8a6a4e', 6, lenho)]), matPadrao); const h = new T.Mesh(copa([[-1.9, 3.75, 1.9, .75, .3], [-1.3, 4.1, 1.2, .5, .25]], leve ? 16 : 24, .36), matFolha); for (const o of [g, h]) { o.castShadow = true; o.frustumCulled = false; } refugio.add(g, h); refugio.visible = false; cena.add(refugio); }

  const H = new T.Object3D(), A = new T.Color(), B = new T.Color(); let rumo = 0, plantado = false, deFrente = false;
  return {
    sol, poeira, soltar, manchaDe, refugio, LUZ, matCapim,
    get filas() { return filas; }, get contas() { return contas; },
    // monta uma corrida nova: o chão se abre onde há riacho
    montar(lista, listaContas) { riachos = lista.filter(f => f.raias.includes('riacho')).map(f => f.d); refazerChao(); if (!plantado) { plantar(); plantado = true; } porObstaculos(lista); contas = listaContas.map((q, i) => ({ ...q, x: (q.raia - 1) * LARGURA, cor: CORES[i % 4], pega: false })); ini = 0; },
    // quem volta a um ponto do caminho reencontra as contas que estavam adiante
    voltarA(d) { contas.forEach(q => { if (q.d >= d) q.pega = false; }); ini = 0; filas.forEach(f => { f.batida = false; f.passou = f.d < d; }); },
    // nas cenas em que a câmera olha para trás, o sol vem do outro lado e ilumina os rostos
    iluminarRostos(v) { deFrente = v; },
    sacudir(f, raia) { f.tremor = 1; f.treme = f.por3[raia]; },
    luz(d) {
      const [a, b, k] = mistura(d), P = LUZ[a], Q = LUZ[b], cor = (n, alvo) => alvo.copy(A.set(P[n])).lerp(B.set(Q[n]), k), num = n => P[n] + (Q[n] - P[n]) * k; cor('topo', U.uTopo.value); cor('meio', U.uMeio.value); cor('horiz', U.uHoriz.value); cor('sol', U.uCorSol.value); cor('sol', sol.color); cor('ceuL', hemi.color); cor('chao', hemi.groundColor); sol.intensity = num('fs'); hemi.intensity = num('fh'); cena.fog.color.copy(U.uHoriz.value);
      const az = deFrente ? .85 : num('az'), el = num('el'); U.uSol.value.set(-Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); montes.forEach(m => cor('montes', m.material.color).lerp(U.uHoriz.value, .3 + m.userData.nev));
    },
    atualizar(dt, t, d, cam, vel, suaveMov) {
      vento.value = t; this.luz(d); const zc = cam.position.z, dc = -zc; ceu.position.copy(cam.position); curva.value.x = suaveMov ? 0 : .00042 * Math.sin(d * .011) + .00022 * Math.sin(d * .027 + 1); rumo += curva.value.x * 2 * vel * dt; montes.forEach((m, i) => { m.position.set(cam.position.x, 0, zc); m.rotation.y = rumo * (i ? 1 : .8); });
      sol.target.position.set(0, 0, -d - 5); sol.position.copy(U.uSol.value).multiplyScalar(45).add(sol.target.position);
      const ve = o => o.userData.ate > dc - 26 && o.userData.de < dc + 134; for (const l of [chaos, aguas, semear]) for (const o of l) { o.visible = ve(o); if (l === semear && o.visible) { const s = o.userData.de < dc + 30; if (o.userData.s !== s) { o.userData.s = s; (o.children.length ? o.children : [o]).forEach(m => { m.castShadow = s && m.userData.sombra !== false; }); } } }
      for (const f of filas) { const v = f.d > dc - 14 && f.d < dc + 118; for (const m of f.malhas) { m.visible = v; const s = v && f.d < dc + 36; if (m.userData.s !== s) { m.userData.s = s; m.traverse(q => { q.castShadow = s; }); } }
        // depois que a pessoa passa por baixo, o galho cai no chão e deixa a vista livre
        if (f.cai) { const y = d > f.d + .5 ? -1.32 : 0; if (f.cai.position.y > y) { f.cai.position.y = Math.max(y, f.cai.position.y - (dt * vel / 9) * 7.5); if (f.cai.position.y === y) soltar(0, .1, -f.d, 6, 'folha'); } else if (!y) f.cai.position.y = 0; } if (f.tremor > 0) { f.tremor = Math.max(0, f.tremor - dt * 2.2); if (f.treme) f.treme.rotation.z = Math.sin(f.tremor * 34) * .07 * f.tremor; } }
      while (ini < contas.length && contas[ini].d < dc - 8) ini++; let n = 0; for (let i = ini; i < contas.length && n < NC; i++) { const q = contas[i]; if (q.d > dc + 82) break; if (q.pega || q.d < d - .8) continue; H.position.set(q.x, q.alto + .06 * Math.sin(t * 4 + q.d), -q.d); H.rotation.set(0, t * 2.6 + q.d * .4, 0); H.updateMatrix(); malhaContas.setMatrixAt(n, H.matrix); malhaContas.setColorAt(n++, q.cor); } malhaContas.count = n; malhaContas.instanceMatrix.needsUpdate = true; if (malhaContas.instanceColor) malhaContas.instanceColor.needsUpdate = true;
      graos.forEach((q, i) => { if (q.v >= 1) { pa[i * 2 + 1] = 0; return; } q.v += dt / q.dura; q.vy -= q.g * dt; q.x += q.vx * dt; q.y = Math.max(.02, q.y + q.vy * dt); q.z += q.vz * dt; pp.set([q.x, q.y, q.z], i * 3); pa.set([q.t * (1 + q.v * 1.3), q.a * Math.max(0, 1 - q.v)], i * 2); }); gp.attributes.position.needsUpdate = gp.attributes.aV.needsUpdate = true;
      if (camp.visible) chamas.forEach(m => m.userData.virar(t, cam.position));
    }
  };
}
