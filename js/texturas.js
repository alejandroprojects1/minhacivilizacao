// Texturas das jornadas: materiais fotografados (couro, casca, rocha, palha, barro, madeira, pano e solos), guardados em duas folhas de 20 quadros.
// Uma folha tem a cor, que multiplica a cor escolhida para cada peça; a outra tem a inclinação e a altura do relevo.
import * as T from '../vendor/three.min.js';

const TAM = 512, TR = matchMedia('(pointer: coarse)').matches ? 256 : 512;
// nome: [repetições por metro, força do relevo], na ordem dos quadros da folha
const TIPOS = {
  liso: [1, 0],
  pele: [2.2, 0.1971],
  couro: [1.6, 0.159],
  casca: [1.0, 1.522],
  rocha: [0.55, 1.047],
  palha: [1.45, 2.005],
  terra: [0.62, 0.063],
  folhas: [0.8, 1.517],
  pelo: [3.2, 1.3926],
  fios: [4, 1.536],
  trama: [4, 3.072],
  relva: [0.42, 1.077],
  solo: [0.4, 0.94],
  areia: [0.5, 1.715],
  lama: [0.55, 1.786],
  neve: [0.42, 0.624],
  madeira: [1.6, 1.03],
  tecido: [3.4, 0.27],
  seixo: [0.42, 2.049],
  mato: [0.5, 0.818]
};
export const NOMES = Object.keys(TIPOS);
const indice = Object.fromEntries(NOMES.map((n, i) => [n, i])), Q = NOMES.length;
export const camada = n => { if (!(n in indice)) throw new Error('textura desconhecida: ' + n); return indice[n]; };

// antes de as folhas chegarem, tudo é liso
const pilha = (dados, lado, formato) => Object.assign(new T.DataArrayTexture(dados, lado, lado, Q), { format: formato, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, anisotropy: 4, unpackAlignment: 1, needsUpdate: true });
const uCor = { value: pilha(new Uint8Array(4 * Q).fill(128), 1, T.RGBAFormat) }, uRelevo = { value: pilha(new Uint8Array(2 * Q).fill(128), 1, T.RGFormat) };
export async function montarPilha(contar = p => p) {
  const abrir = async n => { const im = new Image(); im.src = new URL(`../cenario/${n}.webp`, import.meta.url); await im.decode(); return im; }, [cor, rel] = await Promise.all([contar(abrir('cor')), contar(abrir('relevo'))]);
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), A = new Uint8Array(TAM * TAM * 4 * Q), B = new Uint8Array(TR * TR * 2 * Q), quadro = (im, k, n) => { c.width = c.height = n; g.drawImage(im, k % 5 * 512, Math.floor(k / 5) * 512, 512, 512, 0, 0, n, n); return g.getImageData(0, 0, n, n).data; };
  for (let k = 0; k < Q; k++) {
    const o = k * TAM * TAM * 4, p = k * TR * TR * 2; A.set(quadro(cor, k, TAM), o); const alto = quadro(rel, k, TAM); for (let i = 0; i < TAM * TAM; i++) A[o + i * 4 + 3] = alto[i * 4 + 2];   // a altura vai junto com a cor
    const r = TR === TAM ? alto : quadro(rel, k, TR); for (let i = 0; i < TR * TR; i++) { B[p + i * 2] = r[i * 4]; B[p + i * 2 + 1] = r[i * 4 + 1]; }
    if (k % 5 === 4) await new Promise(ok => setTimeout(ok));   // deixa a página respirar
  }
  uCor.value.dispose(); uRelevo.value.dispose(); uCor.value = pilha(A, TAM, T.RGBAFormat); uRelevo.value = pilha(B, TR, T.RGFormat);
}

const GLSL = `uniform mediump sampler2DArray uCor,uRelevo;
// cor em relação à média (rgb) e altura (a); a folha guarda a metade da raiz, para não perder os tons escuros
vec4 lerCor(vec3 q,vec2 a,vec2 b){vec4 c=textureGrad(uCor,q,a,b);return vec4(c.rgb*c.rgb*4.,c.a);}
vec2 lerRel(vec3 q,vec2 a,vec2 b){return (textureGrad(uRelevo,q,a,b).rg-.502)*2.;}
`;
// solos do chão: a terra seca é a base; "aPeso" diz quanto há de relva, areia, lama e folhas
const SOLOS = ['solo', 'relva', 'areia', 'lama', 'folhas'];
const CHAO = `
      vec2 q=vPd.xz;float longe=length(vViewPosition);vec4 g1=lerCor(vec3(q.yx*.047,${indice.solo}.),dFdx(q.yx*.047),dFdy(q.yx*.047)),g2=lerCor(vec3(q*.013+.3,${indice.lama}.),dFdx(q*.013),dFdy(q*.013));
      float man=g2.a*.7+g1.a*.5,perto=smoothstep(60.,22.,longe),giro=clamp((g2.a-.5)*3.+.5,0.,1.);vec4 pp=clamp(vPeso+(man-.6)*vPeso*(1.-vPeso)*3.2,0.,1.);diffuseColor.rgb*=mix(vec3(1.),uRelva,pp.x);float sobra=max(0.,1.-dot(pp,vec4(1.)));vec3 cs=vec3(0.);vec2 dd=vec2(0.);float tt=0.;
      ${SOLOS.map((n, i) => `solo(${indice[n]},${i ? 'pp.' + 'xyzw'[i - 1] : 'sobra'},q,giro,perto,cs,dd,tt);`).join('')}
      cs/=max(tt,1e-4);dd/=max(tt,1e-4);cs=mix(cs,cs*(.72+.56*g1.rgb),.55)*(.80+.40*man);
      // a neve cobre primeiro os lugares altos do relevo
      float na=min(1.,uNeve*4.)*smoothstep(1.02-uNeve*1.1,1.22-uNeve*1.1,man*.75+.25*g1.a);if(na>.01){vec2 u=q*.42,a=dFdx(u),b=dFdy(u);vec4 n=lerCor(vec3(u,${indice.neve}.),a,b);cs=mix(cs*diffuseColor.rgb,vec3(.86,.90,.96)*mix(vec3(1.),n.rgb,.6),na);dd=mix(dd,lerRel(vec3(u,${indice.neve}.),a,b)*.62,na);diffuseColor.rgb=cs;}else diffuseColor.rgb*=cs;
      vec3 incl=vec3(dd.x,0.,dd.y)*perto;`;
const GLSL_SOLO = `
// cada solo é lido de dois lugares da mesma imagem, conforme a mancha: assim o desenho não se repete
void solo(int k,float w,vec2 p,float g,float perto,inout vec3 c,inout vec2 d,inout float t){if(w<.03)return;vec2 u=p*uEsc[k],a=dFdx(u),b=dFdy(u);float z=float(k),f=smoothstep(.35,.65,g);vec4 x=vec4(0.);vec2 r=vec2(0.);
  if(f<.99){x+=lerCor(vec3(u,z),a,b)*(1.-f);if(perto>.01)r+=lerRel(vec3(u,z),a,b)*(1.-f);}
  if(f>.01){vec2 v=u*mat2(.8,.6,-.6,.8)+.37;vec2 a2=a*mat2(.8,.6,-.6,.8),b2=b*mat2(.8,.6,-.6,.8);x+=lerCor(vec3(v,z),a2,b2)*f;if(perto>.01)r+=mat2(.8,.6,-.6,.8)*lerRel(vec3(v,z),a2,b2)*f;}
  float h=w*(.25+x.a);h*=h*w;c+=x.rgb*h;d+=r*uRel[k]*h;t+=h;}
`;
// cada peça lembra quanto foi girada, para os veios seguirem o comprimento dos troncos e das palhas
const GLSL_GIRO = 'vec3 girar(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}\n';
const PECA = `
      int tl=int(vTx+.5);float cm=float(tl);vec3 pw=abs(vNd)+.001;pw*=pw;pw*=pw;pw*=pw;pw/=pw.x+pw.y+pw.z;vec3 qd=vPd*uEsc[tl],qa=dFdx(qd),qb=dFdy(qd),ct=vec3(0.),incl=vec3(0.);float alt=.5;
      if(pw.x>.03){ct+=lerCor(vec3(qd.zy,cm),qa.zy,qb.zy).rgb*pw.x;vec2 e=lerRel(vec3(qd.zy,cm),qa.zy,qb.zy);incl+=vec3(0.,e.y,e.x)*pw.x;}
      if(pw.y>.03){vec4 y=lerCor(vec3(qd.xz,cm),qa.xz,qb.xz);alt=y.a;ct+=y.rgb*pw.y;vec2 e=lerRel(vec3(qd.xz,cm),qa.xz,qb.xz);incl+=vec3(e.x,0.,e.y)*pw.y;}
      if(pw.z>.03){ct+=lerCor(vec3(qd.xy,cm),qa.xy,qb.xy).rgb*pw.z;vec2 e=lerRel(vec3(qd.xy,cm),qa.xy,qb.xy);incl+=vec3(e.x,e.y,0.)*pw.z;}
      incl*=uRel[tl];diffuseColor.rgb*=ct;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.92,.98),uNeve*smoothstep(.3,.72,normalize(girar(vec4(-vGi.xyz,vGi.w),vNd)).y+(alt-.5)*.5));`;

// acrescenta textura e relevo a um material; a camada vem do atributo aTex de cada peça
export function detalhar(mat, { chao = false } = {}) {
  if (chao) mat.userData.relva = { value: new T.Color(1, 1, 1) };   // cor da relva, que muda com a estação
  mat.userData.neve = { value: 0 };   // 1 cobre de neve o que está virado para cima
  mat.customProgramCacheKey = () => chao ? 'chao' : 'peca';   // o chão tem um shader próprio
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uNeve: mat.userData.neve, ...chao && { uRelva: mat.userData.relva }, uCor, uRelevo, uEsc: { value: NOMES.map(n => TIPOS[n][0]) }, uRel: { value: NOMES.map(n => TIPOS[n][1]) } });
    s.vertexShader = (chao ? 'attribute vec4 aPeso;varying vec4 vPeso;' : 'attribute float aTex;attribute vec4 aGiro;varying float vTx;flat varying vec4 vGi;') + 'varying vec3 vPd;varying vec3 vNd;\n' + GLSL_GIRO + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      ${chao ? 'vPeso=aPeso;vPd=position;vNd=normal;' : 'vTx=aTex;vGi=abs(dot(aGiro,aGiro)-1.)<.2?vec4(-aGiro.xyz,aGiro.w):vec4(0.,0.,0.,1.);vPd=girar(vGi,position);vNd=girar(vGi,normal);'}
      #ifdef USE_INSTANCING
        vPd+=instanceMatrix[3].xyz*.37;
      #endif`);
    s.fragmentShader = `uniform float uNeve;uniform float uEsc[${Q}];uniform float uRel[${Q}];uniform mat3 normalMatrix;varying vec3 vPd;varying vec3 vNd;${chao ? 'uniform vec3 uRelva;varying vec4 vPeso;' : 'varying float vTx;flat varying vec4 vGi;'}\n` + GLSL_GIRO + GLSL + (chao ? GLSL_SOLO : '') + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + (chao ? CHAO : PECA)).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {vec3 no=normalize(vNd);incl-=no*dot(incl,no);${chao ? '' : 'incl=girar(vec4(-vGi.xyz,vGi.w),incl);'}normal=normalize(normal-normalMatrix*incl*faceDirection);}`);
  };
  return mat;
}

// mancha suave, usada em sombras de contato, brilhos e fumaça
export function mancha(cor = '255,255,255', miolo = 0) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createRadialGradient(64, 64, 64 * miolo, 64, 64, 64); d.addColorStop(0, `rgba(${cor},1)`); d.addColorStop(.45, `rgba(${cor},.42)`); d.addColorStop(1, `rgba(${cor},0)`); g.fillStyle = d; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
}
