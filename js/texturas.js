// Texturas geradas por código: não há imagens para baixar.
// Cada camada guarda a variação de cor (vermelho), a altura (verde) e a inclinação do relevo (azul e alfa).
import * as T from '../vendor/three.min.js';

const TAM = matchMedia('(pointer: coarse)').matches ? 256 : 512;
const hash = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const mod = (a, n) => ((a % n) + n) % n;
// ruído que se repete sem emendas: px e py são os períodos
function ruido(x, y, px, py, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), h = (i, j) => hash(mod(xi + i, px), mod(yi + j, py), s);
  return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b;
}
const camadas = (u, v, px, py, n, s) => { let r = 0, w = .5, t = 0; for (let i = 0; i < n; i++) { r += w * ruido(u * px, v * py, px, py, s + i); t += w; w *= .5; px *= 2; py *= 2; } return r / t; };
// distância às células mais próximas (pedrinhas, cachos, manchas)
function celulas(u, v, n, s) {
  const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y); let a = 9, b = 9, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const cx = mod(xi + i, n), cy = mod(yi + j, n), d = Math.hypot(xi + i + .15 + .7 * hash(cx, cy, s) - x, yi + j + .15 + .7 * hash(cx, cy, s + 9) - y); if (d < a) { b = a; a = d; id = hash(cx, cy, s + 5); } else if (d < b) b = d; }
  return [a, b, id];
}
const lim = x => Math.max(0, Math.min(1, x)), deg = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// nome: [repetições por metro, função que devolve [cor, altura], relevo em metros]
const TIPOS = {
  liso: [1, () => [.5, .5], 0],
  pele: [2.2, (u, v) => { const m = camadas(u, v, 5, 5, 3, 1), p = camadas(u, v, 40, 40, 2, 2); return [.43 + m * .14 + (p - .5) * .05, p]; }, .0007],
  couro: [1.5, (u, v) => { const f = ruido(u * 44 + 2 * camadas(u, v, 4, 4, 2, 4), v * 11, 44, 11, 3), m = camadas(u, v, 4, 4, 4, 5), t = camadas(u, v, 9, 9, 2, 6); return [.2 + f * .1 + m * .36 + t * .14, f * .5 + t * .5]; }, .005],
  casca: [.75, (u, v) => { const d = camadas(u, v, 5, 3, 3, 7) * 1.3, a = Math.abs(ruido(u * 16 + d, v * 3, 16, 3, 8) - .5) * 2, b = camadas(u, v, 30, 12, 3, 9), k = deg(.02, .5, a); return [.24 + k * .24 + b * .16, k * .7 + b * .3]; }, .02],
  rocha: [.6, (u, v) => { const a = camadas(u, v, 4, 4, 5, 11), g = camadas(u, v, 44, 44, 2, 12), [p, q] = celulas(u + a * .12, v + g * .01, 3, 13), r = 1 - (1 - deg(0, .05, q - p)) * deg(.5, .62, camadas(u, v, 3, 3, 2, 14)); return [.22 + a * .42 + g * .14 - (1 - r) * .12, a * .65 + g * .15 + r * .2]; }, .05],
  palha: [1.1, (u, v) => { const f = ruido(u * 80, v * 6, 80, 6, 14), g = ruido(u * 38, v * 4, 38, 4, 15), h = ruido(u * 120, v * 12, 120, 12, 16); return [.2 + f * .26 + g * .24 + h * .08, f * .6 + g * .4]; }, .006],
  terra: [.42, (u, v) => { const a = camadas(u, v, 6, 6, 5, 17), g = camadas(u, v, 64, 64, 2, 18), [p, , id] = celulas(u + g * .012, v + a * .02, 24, 19), t = .1 + (id - .84) * 1.2, s = id > .87 ? 1 - deg(t * .6, t + .08, p) : 0; return [.17 + a * .48 + g * .2 + s * .13 * (id * 6 - 5.2), a * .5 + g * .22 + s * .28]; }, .05],
  folhas: [.9, (u, v) => { const [p, q, id] = celulas(u, v, 30, 20); return [.24 + id * .28 + deg(0, .5, q - p) * .22, 1 - p]; }, .01],
  cabelo: [5, (u, v) => { const [p, q] = celulas(u, v, 13, 21), f = camadas(u, v, 30, 30, 2, 22); return [.24 + deg(0, .5, q - p) * .3 + f * .14, 1 - p]; }, .004],
  fios: [4, (u, v) => { const w = .5 * camadas(u, v, 4, 3, 2, 30), f = ruido(u * 34 + w * 6, v * 3, 34, 3, 31), g = ruido(u * 64 + w * 9, v * 5, 64, 5, 32); return [.26 + f * .3 + g * .16, f * .6 + g * .4]; }, .003],
  girafa: [.62, (u, v) => { const w = camadas(u, v, 8, 8, 2, 23) * .035, [p, q] = celulas(u + w, v + w, 5, 24), k = deg(.06, .12, q - p), f = ruido(u * 60, v * 20, 60, 20, 25); return [.68 - k * .4 + f * .06, .5]; }, 0],
  relva: [.5, (u, v) => { const w = camadas(u, v, 6, 6, 2, 25) * 1.6, a = ruido(u * 72 + v * 24 + w, v * 20, 72, 20, 26), b = ruido(u * 18, v * 68 + u * 36 + w, 18, 68, 27), c = ruido(u * 54 + v * 54 + w, v * 18, 54, 18, 28), m = camadas(u, v, 5, 5, 5, 29), k = camadas(u, v, 7, 7, 2, 33), h = Math.max(a * (.6 + .6 * k), b * (1.2 - .6 * k), c * .85); return [.13 + h * .26 + m * .34, h]; }, .016]
};
export const NOMES = Object.keys(TIPOS);
const indice = Object.fromEntries(NOMES.map((n, i) => [n, i]));
export const camada = n => { if (!(n in indice)) throw new Error('textura desconhecida: ' + n); return indice[n]; };

const dados = new Uint8Array(TAM * TAM * 4 * NOMES.length);
NOMES.forEach((n, k) => {
  const f = TIPOS[n][1], o = k * TAM * TAM * 4, h = new Float32Array(TAM * TAM), em = (x, y) => h[((y + TAM) % TAM) * TAM + (x + TAM) % TAM];
  for (let y = 0; y < TAM; y++) for (let x = 0; x < TAM; x++) { const [c, r] = f(x / TAM, y / TAM), i = y * TAM + x; h[i] = r; dados[o + i * 4] = lim(c) * 255; dados[o + i * 4 + 1] = lim(r) * 255; }
  for (let y = 0; y < TAM; y++) for (let x = 0; x < TAM; x++) { const i = o + (y * TAM + x) * 4; dados[i + 2] = Math.round(lim(.5 + em(x + 1, y) - em(x - 1, y)) * 254); dados[i + 3] = Math.round(lim(.5 + em(x, y + 1) - em(x, y - 1)) * 254); }
});
const pilha = new T.DataArrayTexture(dados, TAM, TAM, NOMES.length);
Object.assign(pilha, { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });

// acrescenta textura e relevo a um material; a camada vem do atributo aTex de cada peça
export function detalhar(mat, { chao = false } = {}) {
  mat.userData.neve = { value: 0 };   // 1 cobre de neve o que está virado para cima
  mat.customProgramCacheKey = () => chao ? 'chao' : 'peca';   // o chão tem um shader próprio
  mat.onBeforeCompile = s => {
    s.uniforms.uNeve = mat.userData.neve; s.uniforms.uPilha = { value: pilha }; s.uniforms.uEsc = { value: NOMES.map(n => TIPOS[n][0]) }; s.uniforms.uRel = { value: NOMES.map(n => TIPOS[n][2] * TIPOS[n][0] * TAM / 2) };
    s.vertexShader = 'attribute float aTex;varying float vTx;varying vec3 vPd;varying vec3 vNd;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vTx=aTex;vPd=position;vNd=normal;
      #ifdef USE_INSTANCING
        vPd+=instanceMatrix[3].xyz*.37;
      #endif`);
    s.fragmentShader = `uniform float uNeve;uniform mediump sampler2DArray uPilha;uniform float uEsc[${NOMES.length}];uniform float uRel[${NOMES.length}];uniform mat3 normalMatrix;varying float vTx;varying vec3 vPd;varying vec3 vNd;\n` + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + (chao ? `
      vec2 q=vPd.xz;vec4 t1=texture(uPilha,vec3(q*uEsc[${indice.terra}],${indice.terra}.)),t2=texture(uPilha,vec3(q*uEsc[${indice.relva}],${indice.relva}.));
      vec4 g1=texture(uPilha,vec3(q.yx*.071,${indice.terra}.)),g2=texture(uPilha,vec3(q*.023,${indice.terra}.));
      float m=smoothstep(.3,.7,vTx+(t2.g-t1.g)*.6+(g1.r-.5)*.5);float cr=mix(t1.r,t2.r,m);float na=min(1.,uNeve*4.)*smoothstep(.95-uNeve*.95,1.25-uNeve*.95,g1.r*.6+g2.r*.6);diffuseColor.rgb*=cr*2.*mix(1.,g1.r*2.,.5)*mix(1.,g2.r*2.,.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.94,1.)*(.9+.12*g1.r+.1*t2.r),na);
      vec2 dd=mix((t1.ba-.498)*uRel[${indice.terra}],(t2.ba-.498)*uRel[${indice.relva}],m);vec3 incl=vec3(dd.x,0.,dd.y)*(1.-.75*na);` : `
      int tl=int(vTx+.5);vec3 pw=abs(vNd)+.001;pw=pw*pw*pw*pw;pw/=pw.x+pw.y+pw.z;vec3 qd=vPd*uEsc[tl];float cm=float(tl);
      vec4 tx=texture(uPilha,vec3(qd.zy,cm)),ty=texture(uPilha,vec3(qd.xz,cm)),tz=texture(uPilha,vec3(qd.xy,cm));diffuseColor.rgb*=(tx.r*pw.x+ty.r*pw.y+tz.r*pw.z)*2.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.95,1.),uNeve*smoothstep(.3,.72,normalize(vNd).y+(ty.r-.5)*.5));
      vec2 ex=tx.ba-.498,ey=ty.ba-.498,ez=tz.ba-.498;vec3 incl=(vec3(0.,ex.y,ex.x)*pw.x+vec3(ey.x,0.,ey.y)*pw.y+vec3(ez.x,ez.y,0.)*pw.z)*uRel[tl];`)).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {vec3 no=normalize(vNd);incl-=no*dot(incl,no);normal=normalize(normal-normalMatrix*incl*faceDirection);}`);
  };
  return mat;
}

// folhagem recortada, para as copas das árvores
export function texturaFolhas() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  g.fillStyle = 'rgba(90,100,45,0)'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * 78, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, dir = a + (r() - .5) * 1.6, n = 9; g.strokeStyle = '#6b5a3a'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(dir) * n * 5, y + Math.sin(dir) * n * 5); g.stroke();
    for (let k = 1; k < n; k++) for (const l of [-1, 1]) { const X = x + Math.cos(dir) * k * 5, Y = y + Math.sin(dir) * k * 5, v = 150 + r() * 105; g.fillStyle = `rgb(${v},${v},${v * .9})`; g.save(); g.translate(X, Y); g.rotate(dir + l * 1.15); g.beginPath(); g.ellipse(8, 0, 8.5, 3.6, 0, 0, 7); g.fill(); g.restore(); }
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
// mancha suave, usada em sombras de contato, brilhos e fumaça
export function mancha(cor = '255,255,255', miolo = 0) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createRadialGradient(64, 64, 64 * miolo, 64, 64, 64); d.addColorStop(0, `rgba(${cor},1)`); d.addColorStop(.45, `rgba(${cor},.42)`); d.addColorStop(1, `rgba(${cor},0)`); g.fillStyle = d; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
}
