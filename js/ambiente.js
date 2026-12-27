// O ar das jornadas: céus fotografados, claridade do dia e da noite, névoa, serras ao longe e água.
// A corrida tem o seu próprio céu, em ceu.js.
import * as T from '../vendor/three.min.js';
import { textura, modelo, contar } from './pecas.js';
import { montarPilha } from './texturas.js';

const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, mistura = (a, b, k) => a + (b - a) * k;

// ---------- a cor do ar: muda com a direção do olhar em relação ao sol (três números por cor, medidos no pé de cada céu)
const lista = n => ({ value: new Float32Array(n) });   // listas simples: o mesmo valor serve a todos os materiais
export const NEVOA = { uArA: lista(3), uArB: lista(3), uArC: lista(3), uArSol: lista(2), uNevoa: lista(3) };
export const GLSL_AR = `uniform vec3 uArA,uArB,uArC,uNevoa;uniform vec2 uArSol;
vec3 corDoAr(vec3 r){float q=dot(normalize(r.xz+1e-5),uArSol);return clamp(uArA+uArB*q+uArC*q*q,0.,1.);}
float quantoAr(float d){return uNevoa.z*(1.-exp(-pow(max(0.,d-uNevoa.x)/uNevoa.y,1.5)));}
`;
// a claridade que vem de todos os lados, conforme para onde a superfície aponta (nove números por cor)
const uSH = lista(27), GLSL_SH = `uniform vec3 uSH[9];
vec3 claridade(vec3 n){return max(.886227*uSH[0]+1.023327*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)+.858086*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)+uSH[6]*(.743125*n.z*n.z-.247708)+.429043*uSH[8]*(n.x*n.x-n.y*n.y),vec3(0.));}
`;
// troca a névoa e a claridade de todos os materiais; os que não recebem luz (brilhos, desenhos, sinais) guardam a cor escolhida
function instalar() {
  const C = T.ShaderChunk, sem = '#ifdef USE_FOG\n', fim = '\n#endif';
  C.fog_pars_vertex = sem + 'varying float vFogDepth;varying vec3 vRumo;' + fim; C.fog_vertex = sem + 'vFogDepth=-mvPosition.z;vRumo=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;' + fim;
  C.fog_pars_fragment = sem + 'varying float vFogDepth;varying vec3 vRumo;\n' + GLSL_AR + fim; C.fog_fragment = sem + 'gl_FragColor.rgb=mix(gl_FragColor.rgb,corDoAr(vRumo),quantoAr(length(vRumo)));' + fim;
  for (const n of ['basic', 'lambert', 'phong', 'standard', 'physical', 'toon', 'matcap', 'points', 'sprite', 'dashed']) Object.assign(T.ShaderLib[n].uniforms, NEVOA);
  C.lights_pars_begin = GLSL_SH + C.lights_pars_begin; C.lights_fragment_begin = C.lights_fragment_begin.replace('getAmbientLightIrradiance( ambientLightColor )', 'getAmbientLightIrradiance( ambientLightColor ) + claridade( inverseTransformDirection( normal, viewMatrix ) )');
  for (const n of ['lambert', 'phong', 'standard', 'physical', 'toon']) T.ShaderLib[n].uniforms.uSH = uSH;
  for (const n of ['basic', 'points', 'sprite', 'dashed']) T.ShaderLib[n].fragmentShader = T.ShaderLib[n].fragmentShader.replace('#include <tonemapping_fragment>', '');
}

// ---------- o que precisa chegar antes de a cena aparecer
export const ACERVO = { ceus: {}, plantas: null, figuras: null, ondas: null, bichos: null };
export async function prepararCenario({ frio = false, bichos = false } = {}) {
  instalar(); const cor = { cor: true }, quais = ['aurora', 'manha', 'dia', 'noite', 'chuva', ...frio ? ['frio', 'neve'] : []];
  const [dados, plantas, figuras, ondas, , ...fotos] = await Promise.all([contar(fetch(new URL('../cenario/ceus.json', import.meta.url)).then(r => r.json())), modelo('cenario/plantas'), textura('cenario/plantas', { ...cor, nitidez: 4 }), textura('cenario/ondas', { repete: true }), montarPilha(contar), ...quais.map(n => textura('cenario/ceu_' + n, { ...cor, nitidez: 1 }))]);
  fotos.forEach((t, i) => { t.wrapS = T.RepeatWrapping; t.generateMipmaps = false; t.minFilter = T.LinearFilter; ACERVO.ceus[quais[i]] = { foto: t, ...dados[quais[i]] }; }); Object.assign(ACERVO, { plantas, figuras, ondas, bichos: bichos ? await modelo('cenario/bichos') : null });
}

// gira a claridade medida na foto para o lado em que o sol está e a escreve na ordem que o motor gráfico usa
function claridade(sh, az) {
  const c = Math.cos(az), s = Math.sin(az), c2 = Math.cos(2 * az), s2 = Math.sin(2 * az);
  return [0, 1, 2].map(k => {
    const [L, y, z, x, yy, yz, xy, xz, zx] = sh.map(l => l[k]), Z = z * c - x * s, X = x * c + z * s, YZ = yz * c - xy * s, XY = xy * c + yz * s, ZX = zx * c2 - xz * s2, XZ = xz * c2 + zx * s2;
    const a = -.315392 * yy + .546274 * ZX, b = -.315392 * yy - .546274 * ZX, q = a / .630784; return [L, y, Z, X, XY, YZ, q, XZ, (b + .315392 * q) / .546274];
  });
}

export function criarAmbiente(cena, { leve, mar, solAz, tons }) {
  const vazio = Object.values(ACERVO.ceus)[0].foto, U = { uCeuA: { value: vazio }, uCeuB: { value: vazio }, uCeuC: { value: vazio }, uMist: { value: new T.Vector2() }, uGiro: { value: new T.Vector3() }, uSol: { value: new T.Vector3(0, 1, 0) }, uCorSol: { value: new T.Color() }, uT: { value: 0 }, uOndas: { value: ACERVO.ondas }, uFundo: { value: new T.Color(tons.fundo) }, uRaso: { value: new T.Color(tons.raso) }, uLuz: { value: new T.Color() }, uAgito: { value: mar ? 1.25 : .8 }, ...NEVOA };
  const VER = `uniform sampler2D uCeuA,uCeuB,uCeuC;uniform vec2 uMist;uniform vec3 uGiro;
vec3 verCeu(vec3 d){float e=min(asin(clamp(d.y,-1.,1.)),1.45),v=((e>0.?e*(1.-.28*e):e)+.05)/.93,a=atan(d.x,d.z);vec3 u=.5+(a-uGiro)/6.2831853;
 vec3 c=mix(texture2D(uCeuA,vec2(u.x,v)).rgb,texture2D(uCeuB,vec2(u.y,v)).rgb,uMist.x);return uMist.y>.004?mix(c,texture2D(uCeuC,vec2(u.z,v)).rgb,uMist.y):c;}
`;
  const ceu = new T.Mesh(new T.SphereGeometry(460, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: U, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: VER + `varying vec3 vD;void main(){gl_FragColor=vec4(verCeu(normalize(vD)),1.);
    #include <colorspace_fragment>
  }` })); ceu.renderOrder = -10; ceu.frustumCulled = false; cena.add(ceu); cena.fog = new T.Fog('#ccc', 30, 175);

  // serras distantes: um anel de relevo que se desfaz na névoa
  const serras = (() => {
    const N = leve ? 300 : 420, R = [205, 235, 260, 285, 312, 340, 372, 410], h1 = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); }, r1 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = suave(0, 1, x - i), b = suave(0, 1, y - j); return (h1(i, j) * (1 - a) + h1(i + 1, j) * a) * (1 - b) + (h1(i, j + 1) * (1 - a) + h1(i + 1, j + 1) * a) * b; };
    // cristas: o ruído dobrado ao meio desenha as quinas das montanhas
    const crista = (x, y) => { let s = 0, a = .55, f = 1; for (let i = 0; i < 6; i++) { const q = 1 - Math.abs(2 * r1(x * f + i * 9.7, y * f + i * 3.1) - 1); s += a * q * Math.sqrt(q); a *= .5; f *= 2.05; } return s; };
    const P = [], C = [], I = [], k = new T.Color(), k2 = new T.Color();
    R.forEach((r, j) => { for (let i = 0; i <= N; i++) { const a = i / N * 6.28318, da = Math.abs(((a - solAz + 9.42478) % 6.28318) - 3.14159), x = Math.sin(a) * r, z = Math.cos(a) * r, sobe = suave(200, 285, r) * (.35 + .65 * suave(270, 335, r)), q = crista(x * .0085 + 40, z * .0085 + 40), y = -3.5 + sobe * (4 + 46 * q * q) * (.34 + .66 * suave(.1, .8, da)); P.push(x, j ? y : -14, z); k.set(tons.serra[0]).lerp(k2.set(tons.serra[1]), Math.min(1, q * 1.1)).multiplyScalar(.75 + .5 * q); C.push(k.r, k.g, k.b); if (i && j) { const m = j * (N + 1) + i; I.push(m - N - 2, m - 1, m - N - 1, m - N - 1, m - 1, m); } } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })); m.frustumCulled = false; m.renderOrder = -5; cena.add(m); return m;
  })();

  // água: ondas que correm em três direções, céu refletido, brilho do sol, fundo raso e espuma na beira
  const matAgua = new T.ShaderMaterial({ uniforms: U, transparent: true,
    vertexShader: 'attribute float aF;varying float vF;varying vec3 vP;void main(){vF=aF;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: GLSL_AR + VER + `uniform sampler2D uOndas;uniform vec3 uSol,uCorSol,uFundo,uRaso,uLuz;uniform float uT,uAgito;varying vec3 vP;varying float vF;
    void main(){float P=vP.y-vF;vec3 d=vP-cameraPosition;float D=length(d);vec3 V=d/D;vec2 p=vP.xz;
      vec3 a=texture2D(uOndas,p*.105+uT*vec2(.011,.017)).rgb,b=texture2D(uOndas,p.yx*.27+uT*vec2(-.021,.026)).rgb,c=texture2D(uOndas,p*.031-uT*vec2(.005,.004)).rgb;
      vec2 g=((a.xy-.5)+(b.xy-.5)*.7+(c.xy-.5)*.8)*uAgito*mix(.36,.09,smoothstep(6.,80.,D))*(.35+.65*smoothstep(0.,.6,P));vec3 n=normalize(vec3(-g.x,1.,-g.y)),R=reflect(V,n);R.y=abs(R.y)+.012;R=normalize(R);
      float fr=.02+.98*pow(1.-max(dot(-V,n),0.),5.),f=1.-exp(-max(P,0.)*1.5);vec3 agua=mix(uRaso,uFundo,f)*uLuz*(1.+(a.z-.5)*.35);
      vec3 cor=mix(agua,verCeu(R)*.92,min(fr,.86));cor+=uCorSol*pow(max(dot(R,uSol),0.),mix(900.,220.,smoothstep(10.,90.,D)))*3.*smoothstep(.02,.2,P);
      float es=smoothstep(.16,.0,abs(P-.07-.045*sin(uT*.7+p.x*.5+c.z*5.)))*smoothstep(.42,.62,a.z*.55+b.z*.45);cor=mix(cor,uLuz*.85,es*.6);
      gl_FragColor=vec4(cor,mix(smoothstep(0.,.05,P)*.35+f*.75,1.,max(fr,smoothstep(30.,70.,D))));
      #include <colorspace_fragment>
      gl_FragColor.rgb=mix(gl_FragColor.rgb,corDoAr(d),quantoAr(D));}` });

  const sh = uSH.value, corB = new T.Color();
  return {
    U, VER, ceu, serras, matAgua,
    // a e b: os dois momentos que se misturam; chuva: quanto o céu está fechado
    definir(sol, a, b, k, chuva = 0) {
      const { ceus } = ACERVO, A = ceus[a.ceu] || ceus.dia, B = ceus[b.ceu] || ceus.dia, C = ceus.chuva, n = q => mistura(a[q], b[q], k), azA = a.az, azB = b.az, az = n('az'), el = n('el') * Math.PI / 180;
      U.uCeuA.value = A.foto; U.uCeuB.value = B.foto; U.uCeuC.value = C.foto; U.uMist.value.set(k, chuva); U.uGiro.value.set(azA, azB, az); U.uSol.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
      const qa = claridade(A.sh, azA), qb = claridade(B.sh, azB), qc = claridade(C.sh, az), luz = i => [0, 1, 2].map(c => mistura(mistura(qa[c][i] * a.amb, qb[c][i] * b.amb, k), qc[c][i], chuva)); for (let i = 0; i < 9; i++) sh.set(luz(i), i * 3);
      [NEVOA.uArA, NEVOA.uArB, NEVOA.uArC].forEach((u, i) => { for (let c = 0; c < 3; c++) u.value[c] = mistura(mistura(A.ar[i][c] * (a.tinta?.[c] ?? 1), B.ar[i][c] * (b.tinta?.[c] ?? 1), k), C.ar[i][c], chuva); }); NEVOA.uArSol.value.set([Math.sin(az), Math.cos(az)]);
      NEVOA.uNevoa.value.set([mistura(n('perto'), 6, chuva), mistura(n('longe'), 95, chuva), 1]);
      sol.color.set(a.luz).lerp(corB.set(b.luz), k); sol.intensity = n('fs') * (1 - .8 * chuva); sol.position.copy(U.uSol.value).multiplyScalar(110).add(sol.target.position); U.uCorSol.value.copy(sol.color).multiplyScalar(sol.intensity * .3);
      U.uLuz.value.copy(sol.color).multiplyScalar(sol.intensity * Math.sin(el) * .32).add(corB.setRGB(...[0, 1, 2].map(q => (.886 * sh[q] + 1.023 * sh[3 + q]) * .32)));
    }
  };
}

// água de nascente, tanque e canal: a mesma do rio, funda no meio e rasa na beira
export const comFundo = (mundo, g, f) => { const p = g.attributes.position; g.setAttribute('aF', new T.BufferAttribute(Float32Array.from({ length: p.count }, (_, i) => f(p.getX(i), p.getY(i), p.getZ(i), i)), 1)); const m = new T.Mesh(g, mundo.rio.material); m.renderOrder = 2; return m; };
export const espelhoDagua = (mundo, raio, y, fundo = .6) => comFundo(mundo, new T.CircleGeometry(raio, 34).rotateX(-Math.PI / 2), (x, _, z) => y - fundo * (1 - Math.hypot(x, z) / raio));
// a água só aparece vista de cima: a fita vira para o céu quando o traçado a deixou de costas
export function correnteza(mundo, faixaDeTerra, fundo = 1.3) {
  const g = faixaDeTerra.geometry; if (g.attributes.normal.getY(0) < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]]; g.computeVertexNormals(); }
  return comFundo(mundo, g, (x, y, z, i) => y - fundo * (1 - Math.abs(i % 5 - 2) / 2));
}
