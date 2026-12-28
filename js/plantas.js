// Plantas das jornadas: árvores com galhos e ramos de folhas, moitas, capim, juncos e samambaias.
// As figuras das folhas ficam todas em uma imagem, cenario/plantas.webp; as malhas, em cenario/plantas.bin.
import * as T from '../vendor/three.min.js';
import { ACERVO } from './ambiente.js';
import { camada } from './texturas.js';

const figura = n => ACERVO.plantas.H.figuras[n];
// malha sólida (troncos, pedras): recebe a camada de textura; "cor" pinta por cima da sombra já guardada
export function solida(nome, tex = 'casca', cor = '#8a6a4e', { escala = 1, desce = 0, gira = 0, engrossa = 0 } = {}) {
  const g = ACERVO.plantas.malhas[nome].g.clone(), n = g.attributes.position.count, c = g.attributes.color, k = new T.Color(cor), q = new Float32Array(n * 3); for (let i = 0; i < n; i++) q.set([c.getX(i) * k.r, c.getY(i) * k.g, c.getZ(i) * k.b], i * 3);
  g.setAttribute('color', new T.BufferAttribute(q, 3)); g.setAttribute('aTex', new T.BufferAttribute(new Float32Array(n).fill(camada(tex)), 1)); if (gira) g.rotateY(gira); if (desce) g.translate(0, -desce, 0); if (escala !== 1) g.scale(...[escala].flat().length === 3 ? escala : [escala, escala, escala]);
  const no = g.attributes.normal, nn = new Float32Array(n * 3); for (let i = 0; i < n; i++) nn.set([no.getX(i), no.getY(i), no.getZ(i)], i * 3); g.setAttribute('normal', new T.BufferAttribute(nn, 3)); if (engrossa) { const p = g.attributes.position; for (let i = 0; i < n; i++) p.setXYZ(i, p.getX(i) + nn[i * 3] * engrossa, p.getY(i), p.getZ(i) + nn[i * 3 + 2] * engrossa); } return g;
}
export const folhas = nome => ACERVO.plantas.malhas[nome].g.clone();

// ramos de folhas espalhados sobre "centros" [x, y, z, raio, altura]; "tam" é o tamanho de cada folhagem
export function copa(centros, porCopa, tam, { ramo = 'ramo_carvalho', tom = 1 } = {}) {
  const pos = [], nor = [], uv = [], col = [], I = [], [u0, v0, u1, v1] = figura(ramo), a = new T.Vector3(), up = new T.Vector3(), por = Math.max(4, Math.round(porCopa * .5)), L = tam * 1.7;
  for (const [x, y, z, rx, ry] of centros) for (let i = 0; i < por; i++) {
    // pontos bem distribuídos sobre a copa, com um pouco de sorte
    const t = i * 2.39996 + x * 3.1, h = 1 - 1.5 * (i + .5) / por, d = Math.sqrt(1 - h * h), P = [x + Math.cos(t) * d * rx * .82, y + h * ry * .8, z + Math.sin(t) * d * rx * .82], w = t + 1.5708 + Math.sin(i * 7.3) * .9, m = L * (.85 + .3 * Math.abs(Math.sin(i * 3.7 + x)));
    a.set(Math.cos(w), Math.sin(i * 5.1) * .25, Math.sin(w)).normalize(); up.set(Math.cos(t) * .35, 1, Math.sin(t) * .35).normalize(); const vira = i % 2, luz = tom * (.62 + .38 * Math.max(0, Math.min(1, (h + .6) / 1.3))) * (.92 + .16 * Math.abs(Math.sin(i * 9.1))), k = pos.length / 3;
    for (const [e, f] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { pos.push(P[0] + a.x * e * m * .66 + up.x * (f - .42) * m, P[1] + a.y * e * m * .66 + up.y * (f - .42) * m, P[2] + a.z * e * m * .66 + up.z * (f - .42) * m); const nx = Math.cos(t) * d * .8 + a.x * e * .3, nz = Math.sin(t) * d * .8 + a.z * e * .3, ny = .45 + h * .6 + f * .2, q = Math.hypot(nx, ny, nz); nor.push(nx / q, ny / q, nz / q); uv.push((e > 0) !== !!vira ? u1 : u0, f ? v1 : v0); const s = luz * (f ? 1.06 : .8); col.push(s, s, s); } I.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  return geo(pos, nor, uv, col, I);
}
function geo(pos, nor, uv, col, I) { const g = new T.BufferGeometry(); [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]].forEach(([n, l, t]) => g.setAttribute(n, new T.BufferAttribute(new Float32Array(l), t))); g.setIndex(I); return g; }
// figura em pé, em planos que se cruzam: capim, moitas, juncos; "outra" é a figura de quando tudo está verde
export function carta(nome, larg, alt, planos, { pe = .5, afunda = .12, outra = null, abre = 0 } = {}) {
  const pos = [], nor = [], uv = [], uv2 = [], col = [], I = [], A = figura(nome), B = figura(outra || nome);
  for (let k = 0; k < planos; k++) {
    const w = k * Math.PI / planos + .3, x = Math.cos(w) * larg / 2, z = Math.sin(w) * larg / 2, ox = -Math.sin(w) * abre, oz = Math.cos(w) * abre, j = pos.length / 3;
    for (const [e, f] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { pos.push(x * e + ox, f * alt - afunda, z * e + oz); nor.push(x * e * .25 / larg, .97, z * e * .25 / larg); for (const [l, [u0, v0, u1, v1]] of [[uv, A], [uv2, B]]) l.push((e > 0) !== (k % 2 > 0) ? u1 : u0, f ? v1 : v0); const s = f ? 1.05 : pe; col.push(s, s, s); } I.push(j, j + 1, j + 2, j, j + 2, j + 3);
  }
  const g = geo(pos, nor, uv, col, I); if (outra) g.setAttribute('aUvB', new T.BufferAttribute(new Float32Array(uv2), 2)); return g;
}

// folhas: respondem ao vento, deixam passar a luz do sol e, ao longe, não ficam ralas; "some" é a distância em que a planta encolhe até sumir;
// "nasce", a distância em que ela aparece (antes disso, o capim tem folhas de verdade); "fios" separa a figura em fios finos, para o capim distante não virar mancha
export function matPlanta({ uT, forca = .02, corte = .4, tras = .5, some = 0, nasce = 0, fios = false, troca = false, cor = '#fff', chave }) {
  const m = new T.MeshLambertMaterial({ map: ACERVO.figuras, color: cor, alphaTest: corte, side: T.DoubleSide, vertexColors: true }); m.alphaToCoverage = true; m.userData.neve = { value: 0 }; m.userData.verde = { value: 0 }; m.customProgramCacheKey = () => 'planta-' + chave;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uT, uNeve: m.userData.neve, uVerde: m.userData.verde });
    s.vertexShader = `uniform float uT,uVerde;${troca ? 'attribute vec2 aUvB;' : ''}varying float vAlto;${fios && troca ? 'varying float vPalha;' : ''}\n` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  #ifdef USE_INSTANCING
    vec3 onde=instanceMatrix[3].xyz;
  #else
    vec3 onde=modelMatrix[3].xyz;
  #endif
  ${troca ? `float sorte=fract(sin(dot(onde.xz,vec2(12.99,78.23)))*43758.5);if(sorte<uVerde)vMapUv=aUvB;${fios ? 'vPalha=step(uVerde,sorte);vMapUv=aUvB;' : ''}` : ''}
  ${some ? `transformed*=1.-smoothstep(${(some * .74).toFixed(1)},${some.toFixed(1)},distance(onde.xz,cameraPosition.xz));` : ''}
  ${nasce ? `transformed*=smoothstep(${(nasce - 5.4).toFixed(1)},${(nasce - 2.4).toFixed(1)},distance(onde.xz,cameraPosition.xz));` : ''}
  float fv=sin(uT*1.5+onde.x*.35+onde.z*.22+position.x*.8)+.45*sin(uT*3.6+onde.z+position.z*1.7);transformed.xz+=vec2(fv,fv*.45)*${forca}*max(position.y,0.);vAlto=normal.y;`);
    s.fragmentShader = `uniform float uNeve;varying float vAlto;${fios && troca ? 'varying float vPalha;' : ''}\n` + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  {vec2 q=vMapUv*vec2(2048.,1280.),a=dFdx(q),b=dFdy(q);diffuseColor.a*=1.+${fios ? '.07' : '.17'}*max(0.,.5*log2(max(dot(a,a),dot(b,b))));
  ${fios ? 'float e=max(fwidth(vMapUv.x),1e-6),k=exp2(floor(-log2(e)));diffuseColor.a=step(.12+.8*fract(sin(floor(vMapUv.x*k)*12.9898)*43758.5453),diffuseColor.a);' + (troca ? 'diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.3,.6,.1))*vec3(1.75,1.16,.5),vPalha);' : '') : ''}}
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.97),uNeve*smoothstep(.2,.8,vAlto+dot(diffuseColor.rgb,vec3(1.6))-.2)*.85);`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
  #if NUM_DIR_LIGHTS > 0
    reflectedLight.directDiffuse+=diffuseColor.rgb*directLight.color*pow(max(dot(-geometryViewDir,directLight.direction),0.),4.)*${tras};
  #endif`);
  };
  return m;
}
// bicho parado ou andando, com a figura projetada de lado; "passo" balança as pernas
export function matBicho({ uT, perna = 0 }) {
  const m = new T.MeshLambertMaterial({ map: ACERVO.figuras, vertexColors: true }); m.customProgramCacheKey = () => 'bicho' + perna; if (!perna) return m;
  m.onBeforeCompile = s => { s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  {float k=max(0.,1.-position.y/${perna.toFixed(2)}),f=uT*1.5+(position.x>0.?0.:3.1416)+(position.z>0.?0.:3.6);transformed.z+=sin(f)*k*.42;transformed.y+=max(0.,cos(f))*k*.10;}`); }; return m;
}
