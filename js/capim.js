// Capim de perto: folhas de verdade, uma a uma, que se curvam com o vento. Longe da dupla, ele volta a ser figura (plantas.js).
import * as T from '../vendor/three.min.js';

const cor = (a, b, t, luz) => { const c = new T.Color(a).lerp(new T.Color(b), t).multiplyScalar(luz); return [c.r, c.g, c.b]; };
// uma touceira: folhas que nascem juntas e se abrem para os lados, e alguns talos com espiga; "alto" menor que 1 faz a relva rasteira
function touceira(folhas, talos, alto = 1, roda = .2, fino = [0, .34, .7, 1]) {
  let s = 977; const sorte = () => (s = s * 16807 % 2147483647) / 2147483647, pos = [], tan = [], lado = [], nor = [], seco = [], verde = [], I = [];
  for (let i = 0; i < folhas + talos; i++) {
    const talo = i >= folhas, a = i * 2.39996 + sorte() * .8, r = roda * Math.sqrt(sorte()), L = alto * (talo ? .8 + .36 * sorte() : .36 + .5 * sorte()), cai = talo ? .1 + .2 * sorte() : .3 + .72 * sorte(), larg = talo ? .003 : .0056 + .0044 * sorte(), dx = Math.cos(a), dz = Math.sin(a), claro = .78 + .4 * sorte(), quente = sorte();
    const passos = talo ? [0, .45, .7, .8, .92, 1] : fino, base = pos.length / 3;
    passos.forEach((t, j) => {
      const fora = cai * t * t * L, sobe = L * (t - .32 * cai * t * t), x = dx * (r + fora), z = dz * (r + fora) + (sorte() - .5) * .01, tx = dx * 2 * cai * t, ty = 1 - .64 * cai * t, q = Math.hypot(tx, ty), w = talo ? [1, .8, .8, 2.3, 1.9, 0][j] * larg : larg * (1 - t ** 1.6), luz = (.42 + .66 * Math.min(1, t * 1.5)) * claro, ultimo = j === passos.length - 1;
      const S = talo && t > .72 ? cor('#cfae74', '#b98f55', quente, luz) : cor('#a08a5a', '#dcc795', t * .7 + quente * .3, luz), V = talo && t > .72 ? cor('#a5a06a', '#8d8a52', quente, luz) : cor('#566c33', '#a6b96f', t * .72 + quente * .28, luz);
      for (const e of ultimo ? [0] : [-1, 1]) { pos.push(x, sobe - .04, z); tan.push(tx / q * dx, ty / q, tx / q * dz); lado.push(e * w); nor.push(dx * .3, .95, dz * .3); seco.push(...S); verde.push(...V); }
      if (j) { const b = base + (j - 1) * 2; ultimo ? I.push(b, b + 1, b + 2) : I.push(b, b + 1, b + 3, b, b + 3, b + 2); }
    });
  }
  const g = new T.BufferGeometry(), p = (n, l, t) => g.setAttribute(n, new T.BufferAttribute(new Float32Array(l), t)); p('position', pos, 3); p('normal', nor, 3); p('color', seco, 3); p('aVerde', verde, 3); p('aRumo', tan, 3); p('aLado', lado, 1); g.setIndex(I); return g;
}
// relva(x, z) diz quanto capim cabe em cada ponto, de 0 a 1
export function criarCapimVivo(cena, capim, figura, { uT, leve, relva, altura }) {
  const LONGE = leve ? 12 : 16, MAX = leve ? 300 : 620, m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); m.color = figura.color;   // a mesma cor da estação
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uT, uNeve: figura.userData.neve, uVerde: figura.userData.verde });
    s.vertexShader = 'uniform float uT,uVerde;attribute vec3 aVerde,aRumo;attribute float aLado;varying float vAlto;\n' + s.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
  vec3 onde=instanceMatrix[3].xyz;if(fract(sin(dot(onde.xz,vec2(12.99,78.23)))*43758.5)<uVerde)vColor.rgb=aVerde;
  #ifdef USE_INSTANCING_COLOR
    vColor.rgb*=vec3(1.);
  #endif`).replace('#include <begin_vertex>', `#include <begin_vertex>
  float longe=distance(onde.xz,cameraPosition.xz),h=max(position.y,0.);
  float fv=sin(uT*1.5+onde.x*.35+onde.z*.22+position.x*.8)+.45*sin(uT*3.6+onde.z+position.z*1.7)+.25*sin(uT*6.1+position.x*31.+position.z*23.);transformed.xz+=vec2(fv,fv*.45)*.075*h*h;
  // cada folha se vira para quem olha e engrossa um pouco com a distância, para não sumir na tela
  mat3 G=mat3(instanceMatrix);vec3 olho=transpose(G)*(cameraPosition-(instanceMatrix*vec4(position,1.)).xyz);
  transformed+=normalize(cross(aRumo,olho)+1e-5)*aLado*(.8+.13*longe);
  transformed*=1.-smoothstep(${(LONGE - 2.6).toFixed(1)},${LONGE.toFixed(1)},longe);vAlto=position.y;`);
    s.fragmentShader = 'uniform float uNeve;varying float vAlto;\n' + s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.97),uNeve*smoothstep(.1,.5,vAlto)*.8);')
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
  #if NUM_DIR_LIGHTS > 0
    reflectedLight.directDiffuse+=diffuseColor.rgb*directLight.color*pow(max(dot(-geometryViewDir,directLight.direction),0.),4.)*.6;
  #endif`);
  };
  const malha = (g, n) => { const q = new T.InstancedMesh(g, m, n); q.count = 0; q.frustumCulled = false; cena.add(q); return q; }, perto = malha(touceira(leve ? 26 : 34, 4), MAX);
  // a relva rasteira cobre só o chão em volta de quem anda: cada quadrado do terreno guarda sempre o mesmo pé de capim
  const PASSO = leve ? .62 : .52, RAIO = leve ? 8.5 : 11, baixa = malha(touceira(9, 0, .42, .24, [0, .5, 1]), Math.ceil(3.3 * (RAIO / PASSO) ** 2)), o = new T.Object3D(), acaso = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); }, limpos = [];
  let ux = 1e9, uz = 1e9, versao = -1, quantos = -1;
  return { limpar(...p) { limpos.push(p); versao = -1; }, atualizar({ x, z }, vazio) {
    perto.visible = capim.visible; baixa.visible = capim.visible && !vazio; if (!capim.visible || (Math.hypot(x - ux, z - uz) < 1.6 && versao === capim.instanceMatrix.version && quantos === capim.count)) return;
    ux = x; uz = z; versao = capim.instanceMatrix.version; quantos = capim.count; const A = capim.instanceMatrix.array, B = perto.instanceMatrix.array, R2 = (LONGE + 1.7) ** 2; let n = 0;
    for (let i = 0; i < quantos && n < MAX; i++) { const k = i * 16, dx = A[k + 12] - x, dz = A[k + 14] - z; if (dx * dx + dz * dz < R2 && A[k + 5]) { for (let j = 0; j < 16; j++) B[n * 16 + j] = A[k + j]; n++; } }
    perto.count = n; perto.instanceMatrix.needsUpdate = true;
    const i0 = Math.round(x / PASSO), j0 = Math.round(z / PASSO), K = Math.ceil(RAIO / PASSO); n = 0;
    for (let j = -K; j <= K; j++) for (let i = -K; i <= K; i++) {
      const a = i0 + i, b = j0 + j, s = acaso(a, b), X = (a + acaso(b, a) - .5) * PASSO, Z = (b + acaso(a + 7, b) - .5) * PASSO; if ((X - x) ** 2 + (Z - z) ** 2 > RAIO * RAIO || s > relva(X, Z) || limpos.some(([p, q, r]) => (X - p) ** 2 + (Z - q) ** 2 < r * r)) continue;
      o.position.set(X, altura(X, Z), Z); o.rotation.y = s * 40; o.scale.setScalar(.6 + .8 * acaso(a, b + 3)); o.updateMatrix(); if (n < baixa.instanceMatrix.count) baixa.setMatrixAt(n++, o.matrix);
    }
    baixa.count = n; baixa.instanceMatrix.needsUpdate = true;
  } };
}
