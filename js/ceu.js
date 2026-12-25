// O céu, a luz e o ar da corrida: três céus fotografados, com serras ao longe, que passam de um para o outro conforme a pessoa corre.
import * as T from '../vendor/three.min.js';
import { textura } from './pecas.js';

// o horizonte se curva: o que está longe nasce de baixo, e a estrada serpenteia
export const curva = { value: new T.Vector2(0, -.00042) }, vento = { value: 0 };
const ar = { uAr: { value: new T.Vector3(.9, .72, .48) }, uSolN: { value: new T.Vector2(0, -1) } }, claridade = { uSH: { value: Array.from({ length: 9 }, () => new T.Vector3()) } };
export const DOBRA = '{float zc=max(0.,-mvPosition.z-7.);mvPosition.xyz+=(viewMatrix*vec4(uCurva*zc*zc,0.,0.)).xyz;gl_Position=projectionMatrix*mvPosition;vRumoAr=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;}';
// a poeira do ar tem a mesma cor do pé do céu, mais clara do lado do sol: o longe se desfaz no horizonte
export const AR = `uniform vec3 uAr;uniform vec2 uSolN;
vec3 corDoAr(vec3 r){float q=max(dot(normalize(r.xz+1e-5),uSolN),0.);vec3 x=uAr*(.78+.42*q*q)*.8556;return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}
float quantoAr(float d){return max(1.-exp(-pow(d/98.,1.8)),smoothstep(88.,128.,d));}
`;
// a claridade que vem de todos os lados, conforme para onde a superfície aponta (nove números por cor)
const SH = `uniform vec3 uSH[9];
vec3 claridade(vec3 n){return max(.886227*uSH[0]+1.023327*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)+.858086*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)+uSH[6]*(.743125*n.z*n.z-.247708)+.429043*uSH[8]*(n.x*n.x-n.y*n.y),vec3(0.));}
`, LUZES = T.ShaderChunk.lights_fragment_begin.replace('getAmbientLightIrradiance( ambientLightColor )', 'getAmbientLightIrradiance( ambientLightColor ) + claridade( inverseTransformDirection( normal, viewMatrix ) )') + `
#ifdef STANDARD
  { float nv=saturate(dot(normal,geometryViewDir)),fr=.03+.5*pow(1.-nv,5.)*pow(1.-roughnessFactor,2.);reflectedLight.indirectSpecular+=claridade(inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix))*RECIPROCAL_PI*fr; }
#endif`;
export function curvar(mat, nome) {
  const antes = mat.onBeforeCompile, chave = 'curva-' + nome; mat.customProgramCacheKey = () => chave;
  mat.onBeforeCompile = (s, r) => {
    antes?.call(mat, s, r); Object.assign(s.uniforms, { uCurva: curva }, ar, claridade);
    s.vertexShader = 'uniform vec2 uCurva;varying vec3 vRumoAr;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + DOBRA).replace('gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);', 'vec4 mvPosition=modelViewMatrix*vec4(position,1.);' + DOBRA);
    s.fragmentShader = 'varying vec3 vRumoAr;\n' + AR + (/lights_fragment_begin/.test(s.fragmentShader) ? SH : '') + s.fragmentShader.replace('#include <lights_fragment_begin>', LUZES).replace('#include <fog_fragment>', '#ifdef USE_FOG\n  gl_FragColor.rgb=mix(gl_FragColor.rgb,corDoAr(vRumoAr),quantoAr(vFogDepth));\n#endif');
  };
  return mat;
}

// luz de cada paisagem. "az" e "el": lugar do sol (az > 0 é à esquerda); "sh": a claridade do céu e do chão, medida na própria fotografia
const LUZ = [
  { az: -1.75, cor: [1, .88, .68], forca: 5.2, el: .62, amb: 1, ar: [0.86, 0.8, 0.68],
    sh: [[1.637, 1.451, 1.314], [-0.421, -0.012, 0.484], [0.03, 0.037, 0.041], [0.207, 0.281, 0.364], [0.213, 0.287, 0.377], [0.033, 0.038, 0.04], [-0.08, -0.108, -0.147], [0.063, 0.071, 0.074], [0.005, 0.017, 0.032]] },
  { az: -2.05, cor: [1, .96, .84], forca: 4.6, el: .72, amb: 1.12, ar: [0.78, 0.86, 0.88],
    sh: [[1.196, 1.395, 1.111], [0.255, 0.283, 0.558], [0.192, 0.194, 0.156], [0.417, 0.393, 0.295], [0.462, 0.446, 0.351], [0.194, 0.201, 0.171], [-0.035, -0.029, -0.028], [0.204, 0.192, 0.141], [0.215, 0.219, 0.163]] },
  { az: -0.42, cor: [1, .66, .36], forca: 5.4, el: .27, amb: .92, ar: [1.06, 0.66, 0.36],
    sh: [[1.837, 1.38, 1.182], [-0.357, 0.135, 0.497], [-0.456, -0.285, -0.127], [0.092, 0.066, 0.043], [0.091, 0.079, 0.06], [-0.399, -0.287, -0.161], [0.428, 0.306, 0.178], [-0.128, -0.128, -0.12], [0.17, 0.105, 0.036]] }
];
const suave = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const mistura = d => { const a = suave(384, 436, d), b = suave(784, 836, d); return b > 0 ? [1, 2, b] : [0, 1, a]; };

export async function criarCeu(cena, { leve }) {
  const fotos = await Promise.all([0, 1, 2].map(k => textura('ceu' + k, { cor: true, nitidez: 1 }))); for (const t of fotos) { t.wrapS = T.RepeatWrapping; t.generateMipmaps = false; t.minFilter = T.LinearFilter; }
  const U = { uCeuA: { value: fotos[0] }, uCeuB: { value: fotos[1] }, uMist: { value: 0 }, uGiro: { value: 0 }, uSol: { value: new T.Vector3(0, 1, 0) }, uCorSol: { value: new T.Vector3(1, .9, .7) }, uT: vento, uCurva: curva, ...ar };
  const VER = 'uniform sampler2D uCeuA,uCeuB;uniform float uMist,uGiro;vec3 verCeu(vec3 d){float e=min(asin(clamp(d.y,-1.,1.))+.0437,1.4);vec2 u=vec2(.5+(atan(d.x,-d.z)+uGiro)/6.2831853,((e>0.?e*(1.-.28*e):e)+.12)/.9712);return mix(texture2D(uCeuA,u).rgb,texture2D(uCeuB,u).rgb,uMist);}\n';
  const ceu = new T.Mesh(new T.SphereGeometry(300, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: U, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: VER + `varying vec3 vD;void main(){gl_FragColor=vec4(verCeu(normalize(vD)),1.);
    #include <colorspace_fragment>
  }` })); ceu.renderOrder = -10; ceu.frustumCulled = false; cena.add(ceu); cena.fog = new T.Fog('#e8d8b8', 34, 128);
  const sol = new T.DirectionalLight('#fff', 5); sol.shadow.mapSize.setScalar(leve ? 1024 : 2048); Object.assign(sol.shadow.camera, { left: -15, right: 15, top: 20, bottom: -15, near: 5, far: 95 }); sol.shadow.bias = -.0006; sol.shadow.normalBias = .035; cena.add(sol, sol.target);
  const q = claridade.uSH.value;
  // aves que planam ao longe
  const NA = 9, gA = new T.BufferGeometry(); { const p = [], q = l => { p.push(0, 0, -.28, l * .8, 0, -.12, 0, 0, .3, l * .8, 0, -.12, l * 1.5, 0, .22, l * .55, 0, .2); }; q(1); q(-1); gA.setAttribute('position', new T.Float32BufferAttribute(p, 3)); }
  const aves = new T.InstancedMesh(gA, new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { uT: vento }, vertexShader: 'uniform float uT;varying float vL;void main(){vec3 p=position;float f=instanceMatrix[3].x;p.y+=abs(p.x)*(.22+.38*sin(uT*(5.+sin(f))+f)*smoothstep(.2,.9,sin(uT*.4+f*3.)));vec4 m=viewMatrix*modelMatrix*instanceMatrix*vec4(p,1.);vL=-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying float vL;void main(){gl_FragColor=vec4(.16,.13,.14,.62*smoothstep(260.,120.,vL));}' }), NA); aves.frustumCulled = false; aves.renderOrder = -8; cena.add(aves);
  const H = new T.Object3D(); let giro = 0;
  return {
    sol, U, VER, ceu,
    luz(d, deFrente) {
      const [a, b, k] = mistura(d), P = LUZ[a], Q = LUZ[b], num = n => P[n] + (Q[n] - P[n]) * k; U.uCeuA.value = fotos[a]; U.uCeuB.value = fotos[b]; U.uMist.value = k; const amb = num('amb'); for (let i = 0; i < 9; i++) q[i].set(...P.sh[i].map((v, c) => (v + (Q.sh[i][c] - v) * k) * amb));
      ar.uAr.value.set(...P.ar.map((v, c) => v + (Q.ar[c] - v) * k)); const az = num('az'), ang = -az - giro; ar.uSolN.value.set(Math.sin(ang), -Math.cos(ang)); sol.color.setRGB(...P.cor.map((v, c) => v + (Q.cor[c] - v) * k)); sol.intensity = num('forca'); U.uCorSol.value.set(sol.color.r, sol.color.g, sol.color.b);
      // nas cenas em que a câmera olha para trás, o sol passa para o lado da frente e ilumina os rostos
      const z = deFrente ? -.8 : az, el = num('el'); U.uSol.value.set(-Math.sin(z) * Math.cos(el), Math.sin(el), -Math.cos(z) * Math.cos(el));
    },
    atualizar(dt, t, d, cam, vel) {
      vento.value = t; ceu.position.copy(cam.position); giro += curva.value.x * 2 * vel * dt; U.uGiro.value = giro; sol.target.position.set(0, 0, -d - 4); sol.position.copy(U.uSol.value).multiplyScalar(48).add(sol.target.position);
      for (let i = 0; i < NA; i++) { const a = t * (.09 + .006 * i) + i * 1.7, r = 16 + i * 3.4; H.position.set(cam.position.x - 34 + Math.cos(a) * r, 34 + i * 2.2 + 2 * Math.sin(a * 2.3), cam.position.z - 135 + Math.sin(a) * r); H.rotation.set(0, -a, 0); H.scale.setScalar(1.5); H.updateMatrix(); aves.setMatrixAt(i, H.matrix); } aves.instanceMatrix.needsUpdate = true;
    }
  };
}
