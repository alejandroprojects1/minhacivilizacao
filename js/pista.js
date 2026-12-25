// O caminho da Corrida do Conhecimento: chão, três paisagens, plantas, animais, obstáculos, contas, poeira e o acampamento da chegada.
// A corrida anda para -z: quem está a "d" metros da largada fica em z = -d.
import * as T from '../vendor/three.min.js';
import { juntar, bola, haste, peca, matPadrao, entre, sorte, suave } from './mundo.js';
import { mancha } from './texturas.js';
import { labareda } from './gente.js';
import { textura, modelo } from './pecas.js';
import { curvar, curva, vento, criarCeu, DOBRA, AR } from './ceu.js';
import { LARGURA, CHEGADA } from './percurso.js';
export { curvar, curva, vento };

// ---------- relevo
const MARGEM = 140, FIM = CHEGADA + 150;
let riachos = [];
const naMata = d => suave(392, 428, d) * (1 - suave(768, 804, d)), naAreia = d => suave(790, 834, d), pertoDeRiacho = d => riachos.reduce((m, r) => Math.min(m, Math.abs(d - r)), 99);
export function chaoEm(x, d) {
  const a = Math.abs(x), fora = suave(4.6, 10, a), m = naMata(d), s = naAreia(d), sv = Math.max(0, 1 - m - s), fim = 1 - suave(CHEGADA - 40, CHEGADA + 4, d) * .82;
  let h = fora * (sv * (.35 * Math.sin(d * .09 + x * .21) + .3 * Math.sin(x * .33) + .3 + suave(14, 60, a) * 1.6) + m * (x < 0 ? .45 + .9 * suave(8, 26, a) + .3 * Math.sin(d * .11) : .1) + s * fim * (1.1 + 1.5 * suave(7, 20, a) + (1.5 + suave(12, 40, a) * 2.2) * Math.sin(d * .052 + x * .11) * Math.sin(d * .021 + 1)));
  if (x > 0) h -= m * (suave(8.6, 11.6, x) * 1.9 - suave(27, 34, x) * 3.4); h += .025 * Math.sin(x * 2.1 + d * .7) * Math.sin(d * 1.3);
  for (const r of riachos) { const q = Math.abs(d - r); if (q < 2.4) h = h * suave(1.2, 2.4, q) - .62 * (1 - suave(.62, 1.3, q)); } return h;
}
const NIVEL = -.62;   // altura da água do rio

// ---------- plantas: figuras recortadas que respondem ao sol, ao vento e à luz que atravessa a folha
const planta = (map, nome, { forca = .02, corte = .42, tras = .55, tam = 1100, some = 0, cor = '#cfc6b4', macia = false } = {}) => {
  const m = new T.MeshLambertMaterial({ map, color: cor, alphaTest: corte, side: T.DoubleSide, vertexColors: true }); if (macia) { m.transparent = true; m.alphaTest = .09; } else m.alphaToCoverage = true;
  m.onBeforeCompile = s => {
    s.uniforms.uT = vento;
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  #ifdef USE_INSTANCING
    vec3 ondeP=instanceMatrix[3].xyz;
  #else
    vec3 ondeP=modelMatrix[3].xyz;
  #endif
  ${some ? `transformed.y*=1.-smoothstep(${(some * .78).toFixed(1)},${some.toFixed(1)},distance(ondeP.xz,cameraPosition.xz));` : ''}
  float fv=sin(uT*1.6+ondeP.x*.35+ondeP.z*.22+position.x*.8)+.45*sin(uT*3.7+ondeP.z+position.z*1.7);
  transformed.xz+=vec2(fv,fv*.4)*${forca}*position.y;`);
    // ao longe, as folhas finas não somem; a luz do sol atravessa a folha de quem olha contra ele
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', macia ? '#include <map_fragment>\n  diffuseColor.a=min(1.,diffuseColor.a*1.25);' : `#include <map_fragment>
  {vec2 q=vMapUv*${tam}.,a=dFdx(q),b=dFdy(q);diffuseColor.a*=1.+.16*max(0.,.5*log2(max(dot(a,a),dot(b,b))));}`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
  reflectedLight.directDiffuse+=diffuseColor.rgb*directLight.color*pow(max(dot(-geometryViewDir,directLight.direction),0.),4.)*${tras};`);
  };
  return curvar(m, nome);
};
// tamanho, em metros, das figuras: largura, altura e o quanto o pé fica abaixo do chão
const FIG = { capim: [1.46, 1.46, .07], relva: [1.24, .93, .06], junco: [1.76, 2.35, .07], moita: [1.4, 1.05, .08], seca: [1.4, 1.05, .08], espinho: [2.2, 1.65, .47], quiver: [.95, 1.52, .07], acacia0: [12.2, 7.4, .12], acacia1: [12.2, 7.4, .12], febre0: [7.6, 9.3, .12], febre1: [7.6, 9.3, .12], baoba0: [11.2, 10.4, .12] };
function carta(nome, [u0, v0, u1, v1], giros, { claro = 1, pe = .5, vira = false } = {}) {
  const [L, A, b] = FIG[nome], p = [], n = [], u = [], c = [], I = [];
  giros.forEach(([g, z = 0, inv = vira], k) => { const x = Math.cos(g) * L / 2, w = Math.sin(g) * L / 2; p.push(-x, -b, z - w, x, -b, z + w, x, A - b, z + w, -x, A - b, z - w); const [e, d] = inv ? [u1, u0] : [u0, u1]; u.push(e, v0, d, v0, d, v1, e, v1); for (let i = 0; i < 4; i++) { n.push(0, .92, .39); const t = claro * (i > 1 ? 1 : pe); c.push(t, t, t); } const j = k * 4; I.push(j, j + 1, j + 2, j, j + 2, j + 3); });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(I); return g;
}

export async function criarPista(cena, { leve }) {
  curvar(matPadrao, 'peca'); const cor = { cor: true }, rep = { cor: true, repete: true, nitidez: leve ? 4 : 8 };
  const [ar, M, perto, longe, cAcacia, cFebre, cBaoba, tPedraA, tPedraB, tTronco, tTrilha, tSavana, tRelva, tAreia, tPalha, ...relevos] = await Promise.all([criarCeu(cena, { leve }), modelo('mato'), textura('mato_perto', cor), textura('mato_longe', cor), textura('mato_casca_acacia', rep), textura('mato_casca_febre', rep), textura('mato_casca_baoba', rep), textura('mato_namaqualand_boulder_04', rep), textura('mato_boulder_01', rep), textura('mato_dead_quiver_trunk', rep), ...['trilha', 'savana', 'relva', 'areia', 'palha'].map(n => textura('chao_' + n, rep)), ...['trilha', 'savana', 'relva', 'areia'].map(n => textura('relevo_' + n, { repete: true, nitidez: leve ? 1 : 4 }))]);
  const G = n => M.malhas[n].g, { perto: RP, longe: RL } = M.H, { sol, U } = ar, solido = (map, nome, o = {}) => curvar(new T.MeshLambertMaterial({ map, vertexColors: true, ...o }), nome);
  const mat = { acacia: solido(cAcacia, 'casca'), febre: solido(cFebre, 'casca'), baoba: solido(cBaoba, 'casca'), pedraA: solido(tPedraA, 'casca', { color: new T.Color(1.35, 1.5, 1.75) }), pedraB: solido(tPedraB, 'casca', { color: new T.Color(1.35, 1.45, 1.6) }), tronco: solido(tTronco, 'casca', { color: '#e8bf94' }), terra: solido(tTrilha, 'casca'), palha: solido(tPalha, 'palha', { side: T.DoubleSide }), bicho: solido(longe, 'casca'), pedrinha: curvar(new T.MeshLambertMaterial({ color: '#b39c84', vertexColors: true }), 'pedrinha'), dentro: curvar(new T.MeshLambertMaterial({ color: '#1c100a' }), 'dentro') };
  const FC = leve ? 62 : 80, mCapim = planta(perto, 'capim', { forca: .055, some: FC, cor: '#d8bd92', macia: true }), mMoita = planta(perto, 'moita', { forca: .03 }), mSeca = planta(longe, 'seca', { forca: .02, tam: 1280, cor: '#c8bfa0' }), mEspinho = planta(perto, 'moita', { forca: .01, cor: '#c39a72' }), mCopa = planta(perto, 'copa', { forca: .006, cor: '#b9ad92', tras: .3 }), mFolha = planta(perto, 'folha', { forca: .012 }), mLonge = planta(longe, 'longe', { forca: .004, tam: 1280, macia: true }), mJunco = planta(longe, 'junco', { forca: .035, tam: 1280, cor: '#c8bfa0', macia: true });

  // ---------- chão: uma malha comprida, dividida em pedaços; quatro solos escaneados, com cor e relevo, se misturam
  const COL = [-95, -60, -42, -32, -25, -19, -14.5, -11.4, -9.2, -7.4, -5.8, -4.6, -3.4, -2.1, -1, 0, 1, 2.1, 3.4, 4.6, 5.8, 7.4, 9.2, 11.4, 14.5, 19, 25, 32, 42, 60, 95], PEDACO = 75; let chaos = [], aguas = [];
  // manchas suaves, em quatro canais: tiram a repetição, recortam a beira da trilha e variam o tom da terra
  const ruido = (() => { const N = 128, B = new Uint8Array(N * N * 4), g = Array.from({ length: 4 }, () => Float32Array.from({ length: 1024 }, () => sorte())); const v = (c, x, y, n) => { const i = Math.floor(x), j = Math.floor(y), a = suave(0, 1, x - i), b = suave(0, 1, y - j), q = (p, r) => g[c][(p % n) + (r % n) * 32]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let c = 0; c < 4; c++) { let h = 0, a = .5; for (const n of [4, 8, 16, 32]) { h += a * v(c, x * n / N, y * n / N, n); a *= .5; } B[(y * N + x) * 4 + c] = Math.max(0, Math.min(255, (h / .9375 - .5) * 1.9 * 255 + 127)); } const t = new T.DataTexture(B, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; })();
  const uRelevo = { value: 1 }, matChao = new T.MeshLambertMaterial({ vertexColors: true }); matChao.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uC0: { value: tTrilha }, uC1: { value: tSavana }, uC2: { value: tRelva }, uC3: { value: tAreia }, uRuido: { value: ruido }, uRelevo }); relevos.forEach((t, i) => { s.uniforms['uR' + i] = { value: t }; }); s.vertexShader = 'attribute vec4 aPeso;varying vec4 vPeso;varying vec2 vOnde;varying float vLonge;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPeso=aPeso;vOnde=position.xz;vLonge=distance((modelMatrix*vec4(position,1.)).xyz,cameraPosition);');
    s.fragmentShader = `uniform sampler2D uC0,uC1,uC2,uC3,uR0,uR1,uR2,uR3,uRuido;uniform float uRelevo;varying vec4 vPeso;varying vec2 vOnde;varying float vLonge;
  // cada solo é lido de dois lugares diferentes da mesma imagem, conforme a mancha: assim o desenho não se repete
  void juntarChao(sampler2D t,sampler2D r,float w,float e,float k,float perto,inout vec3 c,inout vec3 n,inout float q){
    if(w<.05)return;vec2 u=vOnde*e,dx=dFdx(u),dy=dFdy(u);float i=floor(k),f=smoothstep(.43,.57,k-i);vec2 oa=sin(vec2(3.,7.)*i),ob=sin(vec2(3.,7.)*(i+1.));vec3 a=vec3(0.),b=vec3(.5);
    if(f<.99){a=textureGrad(t,u+oa,dx,dy).rgb*(1.-f);if(perto>.01)b+=(textureGrad(r,u+oa,dx,dy).rgb-.5)*(1.-f);}
    if(f>.01){a+=textureGrad(t,u+ob,dx,dy).rgb*f;if(perto>.01)b+=(textureGrad(r,u+ob,dx,dy).rgb-.5)*f;}
    float h=w*(.22+mix(dot(a,vec3(.5)),b.g,perto));h*=h*w;c+=a*h;n+=(b-.5)*h;q+=h;}
` + s.fragmentShader.replace('#include <color_fragment>', `
  vec3 relevo=vec3(0.);
  {vec4 m=texture2D(uRuido,vOnde*.021),z=texture2D(uRuido,vOnde*.115);float perto=uRelevo*smoothstep(${leve ? '27.,14.' : '46.,22.'},vLonge),k=(m.r+z.r*.22)*7.;
  float x0=vPeso.x,x1=clamp(x0+((z.g-.5)*1.5+(m.g-.5)*.6)*4.*x0*(1.-x0),0.,1.);vec4 w=vec4(x1,vPeso.yzw*(1.-x1)/max(1.-x0,.001));
  vec3 c=vec3(0.);float q=0.;juntarChao(uC0,uR0,w.x,.205,k,perto,c,relevo,q);c*=mix(vec3(1.),vec3(1.16,1.27,1.32),min(1.,vPeso.w*2.));juntarChao(uC1,uR1,w.y,.31,k,perto,c,relevo,q);juntarChao(uC2,uR2,w.z,.30,k,perto,c,relevo,q);juntarChao(uC3,uR3,w.w,.125,k,perto,c,relevo,q);q=max(q,1e-5);c/=q;relevo*=perto/q;
  // o meio, mais pisado, é liso e claro; a terra solta se junta nas beiras
  float f=abs(mod(vOnde.x+1.05,2.1)-1.05),pisado=vPeso.x*(1.-smoothstep(3.0,3.8,abs(vOnde.x)+(z.b-.5)));c*=1.+pisado*(.12-.15*smoothstep(.55,1.0,f+(z.a-.5)*.5));relevo.xz*=1.-.35*pisado*(1.-smoothstep(.5,1.,f));
  c*=.80+.26*m.b+.16*z.b;c=mix(c,c*vec3(1.06,.95,.84),(m.a-.4)*.8);diffuseColor.rgb*=c*vColor.rgb;}`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n  normal=normalize(normal+(viewMatrix*vec4(relevo.x*3.,0.,relevo.z*3.,0.)).xyz);');
  }; curvar(matChao, 'chao');
  const peso = [0, 0, 0, 0], tinta = [1, 1, 1];
  function pintarChao(x, d) {
    const a = Math.abs(x), m = naMata(d), s = naAreia(d), sv = Math.max(0, 1 - m - s), on = Math.sin(x * .31 + 2 * Math.sin(d * .11)) * Math.sin(d * .17 + x * .13), trilha = 1 - suave(3.5, 5.7, a + .55 * Math.sin(d * .45 + (x > 0 ? 2 : 0)) + .3 * Math.sin(d * 1.1 + x)), nu = suave(.35, .8, on) * .8;
    const rio = x > 0 ? m * suave(8.2, 9.6, x) * (1 - suave(28, 32, x)) : 0, q = pertoDeRiacho(d), lama = Math.max(rio, q < 2.4 ? 1 - suave(1.1, 2.2, q) : 0), t0 = Math.max(trilha * (1 - s * .56), nu * (sv + m * .4) * (1 - trilha), lama), r = 1 - t0;
    peso[0] = t0; peso[1] = r * sv; peso[2] = r * m; peso[3] = r * s; const e = 1 - .52 * lama; tinta[0] = (1 - .16 * m * trilha + .14 * s) * e; tinta[1] = (1 - .10 * m * trilha + .10 * s) * e * (1 - .06 * lama); tinta[2] = (1 - .08 * m * trilha - .04 * s) * e * (1 - .14 * lama);
  }
  const matAgua = new T.ShaderMaterial({ transparent: true, uniforms: U, vertexShader: `uniform vec2 uCurva;varying vec3 vP,vRumoAr;varying float vL;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec4 mvPosition=viewMatrix*w;${DOBRA}vL=-mvPosition.z;}`,
    fragmentShader: AR + ar.VER + `uniform vec3 uSol,uCorSol;uniform float uT;varying vec3 vP,vRumoAr;varying float vL;
    float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float r(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float ond(vec2 p){return r(p*vec2(.9,1.7)+vec2(uT*.35,uT*.5))*.6+r(p*vec2(2.3,4.1)-vec2(uT*.6,-uT*.8))*.3+r(p*vec2(6.,9.)+uT*1.1)*.12;}
    void main(){vec2 p=vP.xz;float e=.06,a=ond(p),k=1./(1.+vL*.05);vec3 n=normalize(vec3((a-ond(p+vec2(e,0.)))*.8*k,e*2.4,(a-ond(p+vec2(0.,e)))*.8*k)),V=normalize(vP-cameraPosition),R=reflect(V,n);R.y=abs(R.y);float f=.05+.95*pow(1.-max(dot(-V,n),0.),4.);
      vec3 c=mix(vec3(.050,.058,.030)*(1.+a*.7),verCeu(R)*vec3(.80,.86,.82),f);c+=uCorSol*pow(max(dot(R,uSol),0.),240.)*2.2;gl_FragColor=vec4(c,.93);
      #include <colorspace_fragment>
      gl_FragColor.rgb=mix(gl_FragColor.rgb,corDoAr(vRumoAr),quantoAr(vL));}` });
  function refazerChao() {
    for (const m of [...chaos, ...aguas]) { cena.remove(m); m.geometry.dispose(); } chaos = []; aguas = [];
    for (let d0 = -MARGEM; d0 < FIM; d0 += PEDACO) {
      const d1 = d0 + PEDACO; let D = []; for (let d = d0; d <= d1 + .01; d += 2.5) D.push(d); for (const r of riachos) if (r > d0 - 2 && r < d1 + 2) D = [...D.filter(d => d === d0 || d === d1 || Math.abs(d - r) > 2.2), ...[-1.9, -1.3, -.95, -.6, 0, .6, .95, 1.3, 1.9].map(k => r + k).filter(d => d > d0 + .05 && d < d1 - .05)]; D.sort((a, b) => a - b);
      const n = COL.length, P = new Float32Array(D.length * n * 3), K = new Float32Array(D.length * n * 3), X = new Float32Array(D.length * n * 4), N = new Float32Array(D.length * n * 3), I = [], v = new T.Vector3();
      D.forEach((d, j) => COL.forEach((x, i) => { const k = j * n + i; P.set([x, chaoEm(x, d), -d], k * 3); pintarChao(x, d); X.set(peso, k * 4); K.set(tinta, k * 3); const e = .5; v.set(chaoEm(x - e, d) - chaoEm(x + e, d), 2 * e, chaoEm(x, d + e) - chaoEm(x, d - e)).normalize(); N.set([v.x, v.y, v.z], k * 3); if (i && j) I.push(k - n - 1, k - n, k - 1, k - 1, k - n, k); }));
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(K, 3)); g.setAttribute('aPeso', new T.BufferAttribute(X, 4)); g.setIndex(I);
      const m = new T.Mesh(g, matChao); m.receiveShadow = true; m.frustumCulled = false; m.userData.de = d0; m.userData.ate = d1; cena.add(m); chaos.push(m);
    }
    const agua = (x0, x1, d0, d1, y, nx, nd) => { const g = new T.PlaneGeometry(x1 - x0, d1 - d0, nx, nd).rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, -(d0 + d1) / 2); const m = new T.Mesh(g, matAgua); m.renderOrder = 1; m.frustumCulled = false; m.userData.de = d0; m.userData.ate = d1; cena.add(m); aguas.push(m); };
    for (let d = 398; d < 796; d += 66.4) agua(8, 34, d, Math.min(796, d + 66.4), NIVEL, 6, 16); riachos.forEach(r => agua(-26, r > 398 && r < 790 ? 9 : 26, r - 1.2, r + 1.2, -.2, 20, 2));
  }

  // ---------- montes: todas as plantas de um tipo numa malha só, que mostra apenas o trecho em volta de quem corre
  const montes = [], semear = [], PERTO = leve ? 48 : 60, O = new T.Object3D();
  function criarMonte(lista, geo, material, { de = -26, ate = PERTO, sombra = false, recebe = false } = {}) {
    if (!lista?.length) return; lista = [...lista].sort((a, b) => a.d - b.d); const n = lista.length, m = new Float32Array(n * 16), k = new Float32Array(n * 3), D = lista.map(p => p.d); lista.forEach((p, i) => { O.position.set(p.x, chaoEm(p.x, p.d) - (p.fundo ?? .04) * p.s + (p.y || 0), -p.d); O.rotation.set(0, p.g, 0); O.scale.set(p.s * (p.l || 1), p.s * (p.a || 1), p.s * (p.l || 1)); O.updateMatrix(); m.set(O.matrix.elements, i * 16); k.set(p.c || [1, 1, 1], i * 3); });
    let cabe = 1; for (let i = 0, j = 0; i < n; i++) { while (D[i] - D[j] > ate + 112) j++; cabe = Math.max(cabe, i - j + 1); }
    const malha = new T.InstancedMesh(geo, material, cabe); malha.setColorAt(0, new T.Color(1, 1, 1)); malha.frustumCulled = false; malha.castShadow = sombra; malha.receiveShadow = recebe; malha.count = 0; malha.renderOrder = material.transparent ? 3 : 0; let ns = 0, nt = 0; malha.onBeforeShadow = () => { malha.count = ns; }; malha.onAfterShadow = () => { malha.count = nt; }; cena.add(malha);
    montes.push({ malha, ate, mover(dc, tras, frente, paraTras) { const a = dc + Math.max(de, de < 0 ? -tras : de), b = dc + Math.min(ate, frente); let i = 0, j = n; while (i < n && D[i] < a) i++; j = i; while (j < n && D[j] < b) j++; nt = malha.count = j - i; malha.visible = nt > 0; if (!nt) return; const A = malha.instanceMatrix.array, B = malha.instanceColor.array; if (material.transparent && !paraTras) for (let v = 0; v < nt; v++) { const w = j - 1 - v; A.set(m.subarray(w * 16, w * 16 + 16), v * 16); B.set(k.subarray(w * 3, w * 3 + 3), v * 3); } else { A.set(m.subarray(i * 16, j * 16)); B.set(k.subarray(i * 3, j * 3)); } malha.instanceMatrix.needsUpdate = malha.instanceColor.needsUpdate = true; ns = 0; while (ns < nt && D[i + ns] < dc + 36) ns++; } });
  }
  // um punhado de pedrinhas irregulares, meio enterradas
  const gPedrinhas = juntar(Array.from({ length: 7 }, (_, k) => { const r = k ? entre(.012, .032) : .05, g = new T.IcosahedronGeometry(1, k ? 0 : 1), P = g.attributes.position, f = Array.from({ length: 6 }, () => entre(1.5, 4)); for (let i = 0; i < P.count; i++) { const [x, y, z] = [P.getX(i), P.getY(i), P.getZ(i)], q = .82 + .16 * Math.sin(x * f[0] + f[1]) + .14 * Math.sin(z * f[2] + y * f[3] + f[4]); P.setXYZ(i, x * q, y * q * .7, z * q * .85); } g.computeVertexNormals(); g.rotateY(entre(0, 6)); g.scale(r, r, r); g.translate(k ? entre(-.38, .38) : 0, r * .3, k ? entre(-.38, .38) : 0); g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(P.count * 3).fill(entre(.8, 1.1)), 3)); g.setAttribute('aTex', new T.Float32BufferAttribute(new Float32Array(P.count), 1)); return g; }));
  // rastros de quem passou antes: zebra, antílope, leão e gente
  const tRastro = (() => {
    const C = document.createElement('canvas'), U = document.createElement('canvas'); C.width = 512; C.height = U.width = U.height = 128; const g = C.getContext('2d'), q = U.getContext('2d'), o = (x, y, a, b, r = 0) => { q.beginPath(); q.ellipse(x, y, a, b, r, 0, 7); q.fill(); };
    const formas = [() => { o(64, 64, 30, 36); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.moveTo(64, 60); q.lineTo(48, 112); q.lineTo(80, 112); q.fill(); }, () => { o(50, 64, 11, 36, .13); o(78, 64, 11, 36, -.13); }, () => { o(64, 82, 27, 21); o(30, 58, 10, 14, -.4); o(51, 36, 10.5, 15, -.12); o(77, 36, 10.5, 15, .12); o(98, 58, 10, 14, .4); }, () => { o(67, 94, 14, 18); o(70, 68, 10, 24); o(64, 44, 18, 17, -.2); o(48, 19, 7, 9); o(61, 15, 5, 7); o(71, 17, 4.6, 6); o(79, 21, 4.2, 5.5); o(86, 27, 4, 5); }];
    // a borda clara, do lado em que bate o sol, e o fundo escuro dão a impressão de pegada funda
    formas.forEach((f, i) => { q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, 128, 128); f(); q.globalCompositeOperation = 'source-in'; for (const [cor, x, y, a] of [['#ffe6bd', 5, 4, .13], ['#2c1509', 0, 0, .20]]) { q.fillStyle = cor; q.fillRect(0, 0, 128, 128); g.globalAlpha = a; for (const [dx, dy] of [[0, 0], [2.5, 0], [-2.5, 0], [0, 2.5], [0, -2.5]]) g.drawImage(U, i * 128 + x + dx, y + dy); } });
    const t = new T.CanvasTexture(C); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  })(), RASTROS = [['zebra', .20, 1.5, .13, 4], ['gazela', .14, 1.15, .08, 4], ['leao', .23, 1.35, .12, 4], ['gente', .31, 1.3, .1, 2]], mRastro = curvar(new T.MeshLambertMaterial({ map: tRastro, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }), 'rastro');
  const gRastro = i => { const g = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), u = g.attributes.uv; for (let k = 0; k < 4; k++) u.setX(k, (u.getX(k) + i) / 4); return g; };
  function plantar() {
    const L = {}, por = (tipo, x, d, s, o = {}) => { const v = entre(.84, 1.12); (L[tipo] ||= []).push({ x, d, s, g: entre(0, 6.28), c: [v * (o.q || 1), v, v * .97], ...o }); }, lado = (a, b) => (sorte() < .5 ? -1 : 1) * entre(a, b), arvore = (tipo, x, d, s) => { const g = entre(0, 6.28), v = entre(.9, 1.1); por(tipo, x, d, s, { g, c: [v, v, v] }); por(tipo + '_longe', x, d, s, { g: 0, c: [v * 1.3, v * 1.3, v * 1.25] }); };
    for (let d0 = -MARGEM; d0 < FIM - 20; d0 += 20) {
      const meio = d0 + 10, m = naMata(meio) > .5, s = naAreia(meio) > .5, ch = meio > CHEGADA - 12, em = () => d0 + entre(0, 20), livre = (x, d) => !(ch && Math.abs(x) < 16) && pertoDeRiacho(d) > 1.7;
      const n = Math.round((leve ? 120 : 200) * (s ? .2 : m ? .75 : 1)); for (let i = 0; i < n; i++) {
        const d = em(), beira = sorte() < .42, x = beira ? lado(4.75, 7.6) : lado(7.4, 38); if (!livre(x, d) || m && x > 8.4 && x < 31 || m && x > 31 && sorte() < .5) continue; const t = beira ? entre(.42, .95) : entre(.8, 1.35) * (1 + suave(12, 34, Math.abs(x)) * .7);
        if (m) por('relva', x, d, t, { a: entre(.7, 1.2), c: (v => [v * 1.05, v, v * .9])(entre(.95, 1.35)) }); else por('capim', x, d, t * (s ? .8 : 1), { a: entre(.7, 1.15), c: s ? [1.15, 1.05, .92] : (v => [v, v * .98, v * .92])(entre(.8, 1.1)) });
      }
      // capim rente que avança sobre a trilha e pedrinhas soltas, juntas nas beiras, onde ninguém pisa
      for (let i = 0; i < (s ? 5 : leve ? 16 : 24); i++) { const d = em(), x = lado(3.75, 5.6), v = entre(.82, 1.12); if (livre(x, d)) por(m ? 'relva' : 'capim', x, d, entre(.2, .44), { a: entre(.6, .95), c: m ? [v * 1.2, v * 1.12, v] : s ? [1.15, 1.05, .92] : [v, v * .98, v * .92] }); }
      for (let i = 0; i < (leve ? 15 : 26); i++) { const d = em(), x = sorte() < .74 ? lado(2.9, 5.4) : entre(-3, 3), v = entre(.72, 1.2); if (livre(x, d)) por('pedrinhas', x, d, entre(.45, 1.15) * (Math.abs(x) < 2.9 ? .6 : 1), { c: s ? [v * 1.5, v * 1.12, v * .78] : m ? [v * 1.05, v * .92, v * .76] : [v * 1.25, v * .98, v * .76], fundo: .012 }); }
      // de vez em quando, uma fila de pegadas segue ou atravessa a trilha
      if (sorte() < .8) { const k = Math.floor(sorte() * 4), [n, tam, passo, abre, pes] = RASTROS[k], x0 = entre(-2.4, 2.4), dir = entre(-.35, .35) + (sorte() < .4 ? Math.PI : 0), q0 = em(); for (let i = 0; i < 12; i++) { const a = i * passo / pes * (pes === 4 ? 1.02 : 1), l = (i % 2 ? 1 : -1) * abre, x = x0 + Math.sin(dir) * a + Math.cos(dir) * l, d = q0 + Math.cos(dir) * a - Math.sin(dir) * l; if (Math.abs(x) < 4 && livre(x, d)) por('rastro_' + n, x, d, tam, { g: -dir + entre(-.1, .1), l: 1, a: 1, c: [1, 1, 1], fundo: -.05 }); } }
      if (m) for (let i = 0; i < (leve ? 9 : 14); i++) por('junco', sorte() < .72 ? entre(8.4, 10.6) : entre(26.5, 30), em(), entre(.7, 1.15), { y: .1 });
      for (let i = 0; i < (m ? 3 : s ? 1.4 : 2.2); i++) { const x = m ? sorte() < .8 ? -entre(5.8, 24) : entre(31, 40) : lado(6, 30), d = em(); if (livre(x, d)) por(s || !m && sorte() < .45 ? 'seca' : 'moita', x, d, entre(.9, m ? 2.1 : 1.7)); }
      for (let i = 0; i < (m ? 5.5 : s ? .3 : 1.7); i++) { const d = em(), x = m ? sorte() < .72 ? -entre(8, 42) : entre(33, 52) : lado(11, 48); if (!livre(x, d) || ch && d > CHEGADA - 6) continue; arvore((m && sorte() < .82 ? 'febre' : 'acacia') + (sorte() < .5 ? 0 : 1), x, d, m ? entre(.8, 1.2) : entre(.72, 1.12)); }
      if (s && !ch) { if (sorte() < .8) por('quiver', lado(8, 34), em(), entre(2, 3.2)); if (sorte() < .3) por('acaciaSeca', lado(12, 34), em(), entre(.7, .95)); }
      if (!m && !ch && Math.round(d0 / 20) % 4 === (s ? 1 : 2)) { const x = lado(15, 30); arvore('baoba0', x, em(), entre(.85, 1.2)); }
      for (let i = 0; i < (s ? 5 : 3); i++) { const x = m && sorte() < .4 ? entre(7.4, 9) : lado(5.2, 26), d = em(); if (!livre(x, d) || m && x > 9.2) continue; por(sorte() < .5 ? 'rochaA' : 'rochaB', x, d, entre(.18, .62) * (Math.abs(x) > 9 ? 1.9 : 1), { c: s ? [1.5, 1.2, .95] : [1.4, 1.28, 1.14] }); }
      if (!m && !ch && sorte() < .5) por('cupim' + (sorte() < .5 ? 0 : 1), lado(8, 26), em(), entre(.6, 1.35), { c: s ? [1.2, 1, .8] : [1.05, .92, .84] });
      if (s && !ch && sorte() < .4) por('rochaA', lado(24, 44), em(), entre(3.4, 6.5), { c: [1.7, 1.2, .85], fundo: .12 });
    }
    const X2 = [[.3], [1.87]], tr = n => ({ sombra: true, ate: n });
    criarMonte(L.capim, carta('capim', RP.capim, X2, { pe: .72 }), mCapim, { ate: FC }); criarMonte(L.relva, carta('relva', RP.relva, X2, { pe: .72 }), mCapim, { ate: FC }); criarMonte(L.junco, carta('junco', RL.junco, X2, { claro: 1.15 }), mJunco, { ate: 100 }); criarMonte(L.moita, carta('moita', RP.moita, [[0], [1.05], [2.1]]), mMoita, { ate: 95, sombra: true }); criarMonte(L.seca, carta('seca', RL.seca, [[0], [1.05], [2.1]], { pe: .8 }), mSeca, { ate: 95, sombra: true }); criarMonte(L.quiver, carta('quiver', RL.quiver, [[.4], [1.97]], { pe: .9, claro: 1.1 }), mSeca, { ate: 128, sombra: true });
    for (const [t, c] of [['acacia0', 'acacia'], ['acacia1', 'acacia'], ['febre0', 'febre'], ['febre1', 'febre'], ['baoba0', 'baoba']]) { criarMonte(L[t], G(t), mat[c], tr(PERTO)); criarMonte(L[t], G(t + '_copa'), mCopa, tr(PERTO)); criarMonte(L[t + '_longe'], carta(t, RL[t], [[0]], { pe: .9 }), mLonge, { de: PERTO, ate: 130 }); }
    RASTROS.forEach(([n], i) => criarMonte(L['rastro_' + n], gRastro(i), mRastro, { de: -9, ate: 24, recebe: true })); criarMonte(L.pedrinhas, gPedrinhas, mat.pedrinha, { de: -9, ate: leve ? 20 : 30, recebe: true }); criarMonte(L.acaciaSeca, G('acacia1'), mat.acacia, tr(110)); criarMonte(L.rochaA, G('rochaA'), mat.pedraA, { ate: 120, sombra: true, recebe: true }); criarMonte(L.rochaB, G('rochaB'), mat.pedraB, { ate: 80, sombra: true, recebe: true }); for (const v of [0, 1]) criarMonte(L['cupim' + v], G('cupim' + v), mat.terra, { ate: 85, sombra: true, recebe: true });
    // animais que pastam ao longe
    const bicho = (n, x, d, giro, s, y) => { const g = new T.Mesh(G(n), mat.bicho); g.position.set(x, y ?? chaoEm(x, d) - .03, -d); g.rotation.y = giro; g.scale.setScalar(s); Object.assign(g.userData, { de: d - 3, ate: d + 3 }); g.castShadow = true; g.frustumCulled = false; cena.add(g); semear.push(g); };
    [['girafa', -17, 74, .5, 1], ['girafa', -23, 82, -.4, 1.08], ['girafa', 21, 196, 2.6, 1], ['girafa', -20, 318, .3, 1.05], ['elefante', 25, 116, 2.7, 1], ['elefante', 30, 124, 3.3, 1.08], ['elefante', 21.5, 121, 2.9, .5], ['elefante', -26, 256, .3, 1.05], ['elefante', -20.5, 262, .1, .55], ['zebra', 12.5, 44, 2.8, 1], ['zebra', 15, 49, 3.6, 1.05], ['zebra', 13.4, 55, 2.2, .98], ['zebra', -14, 168, .4, 1], ['zebra', -16.5, 174, -.5, 1.05], ['zebra', -13, 179, .9, .95], ['gazela', -10.5, 30, .4, 1], ['gazela', -12.6, 35, -.6, 1.05], ['gazela', -11.4, 110, .2, 1], ['gazela', 11.8, 224, 2.7, 1], ['gazela', 13.2, 230, 3.6, 1.05], ['gazela', 11, 236, 2.2, .9], ['gazela', -11.6, 352, .5, 1], ['gazela', -13, 358, -.3, 1.05], ['elefante', 32.5, 566, 3.5, 1], ['elefante', 35, 580, 2.8, .6], ['gazela', -12, 902, .5, 1], ['gazela', -13.6, 909, -.6, 1.05], ['gazela', 13, 1034, 2.6, 1], ['gazela', 14.4, 1042, 3.4, 1], ['zebra', 15, 958, 2.8, 1]].forEach(q => bicho(...q));
    [[14.5, 486, 2.6], [17.5, 492, 3], [13.6, 640, 2.2], [18, 648, 3.7], [15.6, 656, 2.9], [16, 740, 2.5]].forEach(([x, d, r], i) => bicho('hipo', x, d, r, 1.15 - .1 * (i % 3), NIVEL));
  }

  // ---------- obstáculos
  const cartasEspinho = juntarCartas([carta('espinho', RP.espinho, [[.05, -.3], [-.06, 0, true], [.04, .3], [.7, 0], [-.7, 0, true]], { pe: .75, claro: 1.05 })]); function juntarCartas(l) { l.forEach(g => g.scale(.98, .86, 1)); return l[0]; }
  const FORMAS = { pedra: v => new T.Mesh(G(v ? 'pedraB' : 'pedraA'), v ? mat.pedraB : mat.pedraA), cupim: v => { const m = new T.Mesh(G('cupim' + v), mat.terra); m.scale.set(.95, .9, .85); return m; }, tronco: () => new T.Mesh(G('tronco'), mat.tronco), espinho: () => new T.Mesh(cartasEspinho, mEspinho) };
  let filas = [];
  function porObstaculos(lista) {
    filas.forEach(f => f.malhas.forEach(m => cena.remove(m)));
    filas = lista.map(f => {
      const malhas = [], por = (o, x, giro = 0, esp = 1) => { o.position.set(x, 0, -f.d); o.rotation.y = giro; o.scale.x *= esp; o.traverse(q => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = q.material !== mEspinho && q.material !== mFolha; q.frustumCulled = false; } }); o.visible = false; cena.add(o); malhas.push(o); return o; }, por3 = [];
      f.raias.forEach((t, i) => { if (!t || t === 'riacho' || t === 'galho' || t === 'bicho') return; const v = Math.floor(sorte() * 2), meia = sorte() < .5 ? 0 : Math.PI; por3[i] = por(FORMAS[t](v), (i - 1) * LARGURA, t === 'tronco' ? meia + (sorte() - .5) * .16 : t === 'espinho' ? 0 : meia + (sorte() - .5) * .6); });
      const g = f.raias.map((t, i) => t === 'galho' ? i : -1).filter(i => i >= 0); if (g.length) { const n = 'galho' + g.length, dir = g.at(-1) === 2, E = new T.Group(), cai = new T.Group(); cai.add(new T.Mesh(G(n), mat.acacia), new T.Mesh(G(n + '_copa'), mFolha)); E.add(cai, new T.Mesh(G(n + '_pe'), mat.acacia), new T.Mesh(G(n + '_pecopa'), mFolha)); por3.cai = cai; por(E, dir ? LARGURA : -LARGURA, 0, dir ? 1 : -1); g.forEach(i => { por3[i] = E; }); }
      return { ...f, malhas, por3, cai: por3.cai, tremor: 0 };
    }); return filas;
  }

  // ---------- contas para juntar: casca de ovo, âmbar e argila, com riscos; poucas malhas, sempre as que estão perto
  const NC = 56, gConta = new T.LatheGeometry([[.055, -.150], [.125, -.158], [.165, -.13], [.190, -.07], [.198, 0], [.190, .07], [.165, .13], [.125, .158], [.055, .150], [.05, 0], [.055, -.150]].map(p => new T.Vector2(...p)), 24).rotateZ(1.2), matConta = new T.MeshPhongMaterial({ shininess: 55, specular: '#9a8a70', emissive: '#1d0c04' }); gConta.setAttribute('aRisco', gConta.attributes.uv);
  matConta.onBeforeCompile = s => { s.vertexShader = 'attribute vec2 aRisco;varying vec2 vRisco;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRisco=aRisco;'); s.fragmentShader = 'varying vec2 vRisco;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{float a=(vRisco.y-.4)*5.,z=abs(fract(vRisco.x*6.)-.5)*1.5-.375,q=smoothstep(.2,.14,abs(abs(a-z)-.24))+smoothstep(.1,.05,abs(abs(a)-1.32));bool claro=dot(diffuseColor.rgb,vec3(.4))>.55;diffuseColor.rgb=mix(diffuseColor.rgb,claro?vec3(.30,.06,.02):vec3(.93,.80,.55),clamp(q,0.,1.));}'); }; curvar(matConta, 'conta');
  const malhaContas = new T.InstancedMesh(gConta, matConta, NC); malhaContas.frustumCulled = false; malhaContas.castShadow = false; cena.add(malhaContas);
  const CORES = ['#c8401f', '#f1dfb8', '#e2921f', '#1f8f86'].map(h => new T.Color(h)); let contas = [], ini = 0;

  // ---------- poeira, respingos e folhas
  const c = new T.Color(), NP = leve ? 150 : 260, gp = new T.BufferGeometry(), pp = new Float32Array(NP * 3), pa = new Float32Array(NP * 2), pc = new Float32Array(NP * 3), graos = Array.from({ length: NP }, () => ({ v: 9, s: 1 })); let prox = 0;
  gp.setAttribute('position', new T.BufferAttribute(pp, 3)); gp.setAttribute('aV', new T.BufferAttribute(pa, 2)); gp.setAttribute('aC', new T.BufferAttribute(pc, 3));
  const poeira = new T.Points(gp, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uM: { value: mancha() }, uH: { value: 600 } }, vertexShader: 'attribute vec2 aV;attribute vec3 aC;varying vec4 vC;uniform float uH;void main(){vC=vec4(aC,aV.y);vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=min(220.,aV.x*uH/max(.5,-m.z));gl_Position=projectionMatrix*m;}', fragmentShader: `uniform sampler2D uM;varying vec4 vC;void main(){gl_FragColor=vec4(vC.rgb,vC.a*texture2D(uM,gl_PointCoord).a);
    #include <colorspace_fragment>
  }` })); poeira.frustumCulled = false; poeira.renderOrder = 5; cena.add(poeira);
  function soltar(x, y, z, n, tipo = 'terra', vel = 0, esc = 1) { c.set({ terra: '#c99a72', areia: '#e6bf8e', nuvem: '#ecd0a6', nuvemClara: '#f6e2bd', agua: '#dfeae6', folha: '#6f7a34', brilho: '#ffd98a' }[tipo]); const alta = tipo[0] === 'n', po = alta || tipo === 'terra' || tipo === 'areia'; for (let i = 0; i < n; i++) { const k = prox++ % NP, q = graos[k], f = tipo === 'agua' ? 1.7 : 1; Object.assign(q, { x: x + (Math.random() - .5) * .5, y: y + Math.random() * .15, z: z + (Math.random() - .5) * .4, vx: (Math.random() - .5) * (po ? 1.4 : 2.2) * f, vy: (alta ? .5 + Math.random() * 1.1 : po ? .25 + Math.random() * .8 : .5 + Math.random() * 1.5) * f, vz: (Math.random() - .5) * 1.4 - vel * .35, v: 0, dura: ((po ? .7 : .45) + Math.random() * .5) * (esc > 1 ? 1.4 : 1), cresce: po ? 2.6 : 1.3, t: (tipo === 'folha' || tipo === 'brilho' ? .16 : tipo === 'agua' ? .13 : .36) * (.7 + Math.random() * .8) * esc, g: tipo === 'agua' ? 7 : tipo === 'folha' ? 2.4 : tipo === 'brilho' ? 0 : -.1, a: alta ? .5 : po ? .34 : .8 }); pc.set([c.r, c.g, c.b], k * 3); } gp.attributes.aC.needsUpdate = true; }

  // sombra redonda sob quem corre e sob o leão: mostra onde a pessoa está mesmo durante o pulo
  const matS = curvar(new T.MeshBasicMaterial({ map: mancha('0,0,0'), color: '#120806', transparent: true, opacity: .42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'sombra'), manchaDe = (l, c) => { const m = new T.Mesh(new T.PlaneGeometry(l, c).rotateX(-Math.PI / 2), matS); m.renderOrder = 2; m.frustumCulled = false; cena.add(m); return m; };

  // ---------- acampamento da chegada: duas fogueiras fecham o caminho para o leão
  const camp = new T.Group(), chamas = []; camp.userData.de = CHEGADA - 6; camp.userData.ate = CHEGADA + 60; cena.add(camp); semear.push(camp);
  {
    const L = [], lenho = { tex: 'casca' }, por = (g, m, x, y, z, s, r = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = r; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; camp.add(o); return o; }, brilho = curvar(new T.MeshBasicMaterial({ map: mancha('255,150,60'), color: '#ff8a34', transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending, fog: false }), 'brilho'), pedras = [];
    const F = (x, d, r = .55) => { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; pedras.push([x + Math.cos(a) * r, -d + Math.sin(a) * r, .2 + .05 * Math.sin(i * 3), i]); } for (let i = 0; i < 5; i++) { const a = i * 1.26; L.push(haste([x + Math.cos(a) * r * .75, .08, -d + Math.sin(a) * r * .75], [x - Math.cos(a) * .08, .5, -d - Math.sin(a) * .08], .06, .045, ['#3a281e', '#4a3324'][i % 2], 6, lenho)); } for (const [l, h, f] of [[1.5, 1.95, x], [1.05, 1.4, x + 3.1]]) { const m = labareda(l, h, f); curvar(m.material, 'chama'); m.position.set(x, .08, -d); m.frustumCulled = false; camp.add(m); chamas.push(m); } const b = new T.Mesh(new T.PlaneGeometry(6, 6).rotateX(-Math.PI / 2), brilho); b.position.set(x, .05, -d); b.renderOrder = 2; camp.add(b); };
    for (const l of [-1, 1]) { F(l * 4.7, CHEGADA); F(l * 7.4, CHEGADA + 1.5); } F(0, CHEGADA + 23, .75);
    const P = new T.InstancedMesh(G('rochaB'), mat.pedraB, pedras.length); pedras.forEach(([x, z, s, i], k) => { O.position.set(x, -.01, z); O.rotation.set(0, i * 1.7, 0); O.scale.setScalar(s); O.updateMatrix(); P.setMatrixAt(k, O.matrix); }); P.castShadow = P.receiveShadow = true; P.frustumCulled = false; camp.add(P);
    for (const [x, d, s, g] of [[-8.2, 19, 1, 1.9], [8.4, 21, 1.08, -1.9], [-3.7, 34, 1.12, .3], [5.2, 36, 1, -.4]]) { const y = chaoEm(x, CHEGADA + d) - .04; por(G('cabana'), mat.palha, x, y, -CHEGADA - d, s, g); por(G('cabana_dentro'), mat.dentro, x, y, -CHEGADA - d, s, g); por(G('cabana_arco'), mat.acacia, x, y, -CHEGADA - d, s, g); }
    por(G('tronco'), mat.tronco, 2.5, 0, -CHEGADA - 22.4, .9, 1.2); por(G('tronco'), mat.tronco, -2.5, 0, -CHEGADA - 23.4, .9, -1.1);
    // dois postes pintados com ocre e um cordão de contas marcam a entrada
    const q = t => [-3.7 + 7.4 * t, 3.45 - .75 * Math.sin(t * Math.PI), -CHEGADA - 1]; for (const l of [-1, 1]) { L.push(haste([l * 4, 0, -CHEGADA - 1], [l * 3.7, 3.6, -CHEGADA - 1], .10, .075, '#6e4e36', 9, lenho)); for (let i = 0; i < 4; i++) { const y = 1.1 + i * .36, x = l * (4 - .3 * y / 3.6); L.push(peca(new T.CylinderGeometry(.099, .1, .13, 9), ['#e9dcc0', '#a8391c'][i % 2], { p: [x, y, -CHEGADA - 1], liso: true })); } } for (let i = 0; i < 12; i++) L.push(haste(q(i / 12), q((i + 1) / 12), .014, .014, '#a88a5e', 4, { tex: 'fios' }));
    const m = new T.Mesh(juntar(L), matPadrao); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; camp.add(m); const cordao = new T.InstancedMesh(gConta, matConta, 33); for (let i = 0; i < 33; i++) { const p = q((i + 1) / 34); O.position.set(p[0], p[1] - .12, p[2]); O.rotation.set(0, .4 * Math.sin(i * 2), i); O.scale.setScalar(.62); O.updateMatrix(); cordao.setMatrixAt(i, O.matrix); cordao.setColorAt(i, CORES[i % 4]); } cordao.frustumCulled = false; camp.add(cordao);
  }
  // a acácia onde quem corre se protege, quando o leão chega perto
  const refugio = new T.Group(); for (const [n, m] of [['refugio', mat.acacia], ['refugio_copa', mCopa]]) { const o = new T.Mesh(G(n), m); o.castShadow = m === mat.acacia; o.receiveShadow = false; o.frustumCulled = false; refugio.add(o); } refugio.visible = false; cena.add(refugio);

  const H = new T.Object3D(), olhar = new T.Vector3(); let plantado = false, deFrente = false, marco = 1e9, virado = null;
  return {
    sol, relevo: uRelevo, poeira, soltar, manchaDe, refugio, ar,
    get filas() { return filas; }, get contas() { return contas; },
    // monta uma corrida nova: o chão se abre onde há riacho
    montar(lista, listaContas) { riachos = lista.filter(f => f.raias.includes('riacho')).map(f => f.d); refazerChao(); if (!plantado) { plantar(); plantado = true; } porObstaculos(lista); contas = listaContas.map((q, i) => ({ ...q, x: (q.raia - 1) * LARGURA, cor: CORES[i % 4], pega: false })); ini = 0; },
    // quem volta a um ponto do caminho reencontra as contas que estavam adiante
    voltarA(d) { contas.forEach(q => { if (q.d >= d) q.pega = false; }); ini = 0; filas.forEach(f => { f.batida = f.avisou = false; f.passou = f.d < d; }); },
    // nas cenas em que a câmera olha para trás, o sol vem do outro lado e ilumina os rostos
    iluminarRostos(v) { deFrente = v; },
    sacudir(f, raia) { f.tremor = 1; f.treme = f.por3[raia]; },
    luz(d) { ar.luz(d, deFrente); },
    atualizar(dt, t, d, cam, vel, suaveMov) {
      this.luz(d); const dc = -cam.position.z; curva.value.x = suaveMov ? 0 : .00036 * Math.sin(d * .011) + .0002 * Math.sin(d * .027 + 1); ar.atualizar(dt, t, d, cam, vel);
      // para onde a câmera olha: quando ela se vira, o que ficou para trás volta a aparecer
      cam.getWorldDirection(olhar); const tras = olhar.z > -.35 ? 110 : 24, frente = olhar.z > .35 ? 34 : 134, novo = tras * 1000 + frente; if (Math.abs(dc - marco) > 4 || novo !== virado) { marco = dc; virado = novo; for (const m of montes) m.mover(dc, tras, frente, olhar.z > 0); }
      const ve = o => o.userData.ate > dc - tras && o.userData.de < dc + frente; for (const l of [chaos, aguas, semear]) for (const o of l) { o.visible = ve(o); if (l === semear && o.visible) { const s = o.userData.de < dc + 30; if (o.userData.s !== s) { o.userData.s = s; (o.children.length ? o.children : [o]).forEach(m => { if (m.material?.transparent !== true) m.castShadow = s; }); } } }
      for (const f of filas) { const v = f.d > dc - Math.min(tras, 40) && f.d < dc + 118; for (const m of f.malhas) { m.visible = v; const s = v && f.d < dc + 36; if (m.userData.s !== s) { m.userData.s = s; m.traverse(q => { q.castShadow = s; }); } }
        // depois que a pessoa passa por baixo, o galho cai no chão e deixa a vista livre
        if (f.cai) { const y = d > f.d + .5 ? -1.32 : 0; if (f.cai.position.y > y) { f.cai.position.y = Math.max(y, f.cai.position.y - (dt * vel / 9) * 7.5); if (f.cai.position.y === y) soltar(0, .1, -f.d, 6, 'folha'); } else if (!y) f.cai.position.y = 0; } if (f.tremor > 0) { f.tremor = Math.max(0, f.tremor - dt * 2.2); if (f.treme) f.treme.rotation.z = Math.sin(f.tremor * 34) * .07 * f.tremor; } }
      while (ini < contas.length && contas[ini].d < dc - 8) ini++; let n = 0; for (let i = ini; i < contas.length && n < NC; i++) { const q = contas[i]; if (q.d > dc + 82) break; if (q.pega || q.d < d - .8) continue; H.position.set(q.x, q.alto + .06 * Math.sin(t * 4 + q.d), -q.d); H.rotation.set(0, t * 2.6 + q.d * .4, 0); H.updateMatrix(); malhaContas.setMatrixAt(n, H.matrix); malhaContas.setColorAt(n++, q.cor); } malhaContas.count = n; malhaContas.instanceMatrix.needsUpdate = true; if (malhaContas.instanceColor) malhaContas.instanceColor.needsUpdate = true;
      graos.forEach((q, i) => { if (q.v >= 1) { pa[i * 2 + 1] = 0; return; } q.v += dt / q.dura; q.vy -= q.g * dt; q.x += q.vx * dt; q.y = Math.max(.02, q.y + q.vy * dt); q.z += q.vz * dt; pp.set([q.x, q.y, q.z], i * 3); pa.set([q.t * (1 + q.v * q.cresce), q.a * Math.max(0, 1 - q.v) * Math.min(1, q.v * 8)], i * 2); }); gp.attributes.position.needsUpdate = gp.attributes.aV.needsUpdate = true;
      if (camp.visible) chamas.forEach(m => m.userData.virar(t, cam.position));
    }
  };
}
