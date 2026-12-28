// Acampamento: grupo, fogueira, objetos para observar, baobá, pedra das mensagens, escavação e abrigo
import * as T from '../vendor/three.min.js';
import { peca, juntar, haste, bola, pedraGeo, matPadrao, altura, entre, sorte, suave } from './mundo.js';
import { detalhar, mancha } from './texturas.js';
import { pessoa, tubo } from './figuras.js';
import { forcaDaVoz } from './voz.js';

// ---------- fogo: chama desenhada por ruído em um plano que sempre olha para a câmera
const fogoFrag = `varying vec2 vU;uniform float uT,uF;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float r(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float n(vec2 p){return r(p)*.55+r(p*2.1+7.)*.3+r(p*4.3+3.)*.15;}
void main(){vec2 p=vec2(vU.x*2.-1.,vU.y);float y=p.y;
 float d=n(vec2(p.x*2.4+uF,y*2.6-uT*1.9)),e=n(vec2(p.x*4.+uF*2.,y*4.2-uT*3.1));
 p.x+=(d-.5)*.75*y+sin(uT*2.3+y*4.+uF)*.06*y;
 float w=mix(.62,.05,pow(y,.75))*(.72+.5*d);
 float c=1.-smoothstep(w*.25,w,abs(p.x));c*=smoothstep(0.,.1,y)*(1.-smoothstep(.42,.98,y+(e-.5)*.55));
 float q=clamp(c*(1.35-y)+(e-.5)*.35,0.,1.);
 vec3 k=mix(vec3(.78,.13,.02),vec3(1.,.46,.07),smoothstep(.12,.5,q));k=mix(k,vec3(1.,.83,.38),smoothstep(.45,.85,q));k=mix(k,vec3(1.,.97,.8),smoothstep(.86,1.,q));
 float a=smoothstep(.06,.36,q);gl_FragColor=vec4(k*1.15,a);
 #include <colorspace_fragment>
}`;
// uma chama sozinha, virada para quem olha
export const labareda = (l, h, f) => { const m = new T.Mesh(new T.PlaneGeometry(l, h).translate(0, h / 2, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uF: { value: f } }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: fogoFrag })); m.renderOrder = 6; m.userData.virar = (t, cam) => { m.material.uniforms.uT.value = t; m.rotation.y = Math.atan2(cam.x - m.position.x, cam.z - m.position.z); }; return m; };
function criarFogo(cena, y0) {
  const chamas = [[1.05, 1.35, 0, 0], [.7, .95, 3.1, .12]].map(([l, h, f, dz], i) => {
    const m = new T.Mesh(new T.PlaneGeometry(l, h).translate(0, h / 2, dz), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uF: { value: f } }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: fogoFrag }));
    m.position.set(0, y0 + .06, 0); m.renderOrder = 4 + i; cena.add(m); return m;
  });
  const halo = new T.Sprite(new T.SpriteMaterial({ map: mancha('255,140,50'), color: '#ff9a48', transparent: true, opacity: .3, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, fog: false })); halo.position.set(0, y0 + .55, 0); halo.scale.setScalar(3.4); halo.renderOrder = 3; cena.add(halo);
  // fumaça: manchas que sobem, crescem e somem
  const tf = mancha('120,104,100'), fumos = Array.from({ length: 9 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: tf, transparent: true, depthWrite: false, opacity: 0 })); s.renderOrder = 2; s.userData = { v: i / 9, a: entre(0, 6.28) }; cena.add(s); return s; });
  return { mostrar(v) { chamas.forEach(m => m.visible = v); fumos.forEach(m => m.visible = v); halo.visible = v; }, atualizar(dt, t, cam, brilho, vigor = 1) {
    for (const m of chamas) { m.material.uniforms.uT.value = t; m.rotation.y = Math.atan2(cam.x - m.position.x, cam.z - m.position.z); const e = (brilho > 1 ? 1.14 : 1) * vigor; m.scale.set(e * (.55 + .45 * vigor) / vigor ** .4, e, 1); }
    halo.material.opacity = (.2 + .03 * Math.sin(t * 9)) * brilho * vigor; halo.scale.setScalar(3 + brilho * .7);
    for (const s of fumos) { const u = s.userData; u.v = (u.v + dt * .085) % 1; const v = u.v; s.position.set(Math.sin(u.a + v * 2) * .2 + v * v * 1.5, y0 + 1 + v * 5, Math.cos(u.a + v * 3) * .2 - v * .5); s.scale.setScalar(.5 + v * 2.1); s.material.rotation = u.a + v; s.material.opacity = .26 * Math.sin(Math.min(1, v * 5) * 1.57) * (1 - v); }
  } };
}

export const LENHA = ['#8f6d52', '#a3805f', '#7d5e47'];
// fogueira do centro do acampamento; "acesa" pode mudar durante a jornada
export function criarFogueira(cena, mundo, acesa = true) {
  const F = [], y0 = altura(0, 0), lenha = LENHA;
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, k = .15 + .035 * Math.sin(i * 4); F.push(rocha([Math.cos(a) * .64, .05, Math.sin(a) * .64], [k * 1.2, k, k * 1.05], ['#8f7a6b', '#a08a78', '#77665a'][i % 3], i + 2, { r: [0, i * 2, 0] })); }
  for (let i = 0; i < 6; i++) { const a = i * 1.047 + .3; F.push(haste([Math.cos(a) * .52, .05, Math.sin(a) * .52], [Math.cos(a + .3) * -.07, .36, Math.sin(a + .3) * -.07], .06, .042, lenha[i % 3], 9)); }
  const base = new T.Mesh(juntar(F), matPadrao); base.castShadow = base.receiveShadow = true; base.position.set(0, y0, 0); cena.add(base);
  const brasa = new T.Mesh(new T.CircleGeometry(.5, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mancha('255,96,24'), transparent: true, depthWrite: false })); brasa.position.set(0, y0 + .05, 0); brasa.renderOrder = 1; cena.add(brasa);
  const fogo = criarFogo(cena, y0);
  const NB = 34, fp = new Float32Array(NB * 3), fv = Array.from({ length: NB }, (_, i) => ({ v: i / NB, a: entre(0, 6.28), k: entre(.5, 1.2) }));
  const fag = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(fp, 3)), new T.PointsMaterial({ map: mancha(), color: '#ffb04a', size: .05, transparent: true, opacity: .95, blending: T.AdditiveBlending, depthWrite: false })); fag.frustumCulled = false; fag.renderOrder = 6; cena.add(fag);
  const luz = new T.PointLight('#ffa45e', 9, 13, 1.5); luz.position.set(0, y0 + .9, 0); cena.add(luz);
  mundo.obstaculos.push({ x: 0, z: 0, r: .95 });
  const f = {
    // vigor: 1 é o fogo de sempre; perto de 0, só resta a brasa
    luz, acesa, vigor: 1, mostrar(v) { f.acesa = v; brasa.visible = fag.visible = v; if (!v) luz.intensity = 0; fogo.mostrar(v); },
    // a claridade vai para onde estão as tochas; sem lugar, ela volta para a fogueira
    emprestar(p = null) { if (p) luz.position.copy(luz.parent.worldToLocal(p.clone())); else luz.position.set(0, y0 + .9, 0); },
    atualizar(dt, t, cam, brilho) {
      if (!f.acesa) return; fogo.atualizar(dt, t, cam.position, brilho, f.vigor); brasa.material.opacity = .75 + .2 * Math.sin(t * 5);
      luz.intensity = (7 + Math.sin(t * 11) * .8 + Math.sin(t * 27) * .6) * brilho * (.12 + .88 * f.vigor);
      fv.forEach((f, i) => { f.v = (f.v + dt * .38 * f.k) % 1; fp.set([Math.cos(f.a + f.v * 3) * .22 * (1 + f.v), y0 + .3 + f.v * 2.5, Math.sin(f.a + f.v * 3) * .22 * (1 + f.v)], i * 3); }); fag.geometry.attributes.position.needsUpdate = true;
    }
  }; if (!acesa) f.mostrar(false); return f;
}
// coluna de luz e círculo no chão que mostram, de longe, para onde ir
export function criarFarol(cena) {
  const farol = new T.Mesh(new T.CylinderGeometry(.42, .62, 9, 28, 1, true).translate(0, 4.5, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uT: { value: 0 } }, vertexShader: 'varying vec2 vU;varying float vB;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vB=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 vU;varying float vB;uniform float uT;void main(){float a=pow(1.-vU.y,1.6)*smoothstep(0.,.75,vB)*(.42+.1*sin(uT*2.6)+.08*sin(vU.y*26.-uT*3.));gl_FragColor=vec4(vec3(1.,.8,.4)*a,a);}' }));
  const roda = new T.Mesh(new T.RingGeometry(.9, 1, 48).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: .8, depthWrite: false, depthTest: false })); farol.add(roda); roda.position.y = .12; farol.visible = false; farol.renderOrder = roda.renderOrder = 7; cena.add(farol);
  farol.userData.apontar = (o, k = 1) => { farol.visible = !!o; if (o) { farol.position.set(o.x, altura(o.x, o.z), o.z); farol.scale.set(k, 1, k); } }; farol.userData.pulsar = t => { farol.material.uniforms.uT.value = t; roda.material.opacity = .55 + .3 * Math.sin(t * 2.6); }; return farol;
}
// olhar, respiração, gestos e rosto; estado traz quem fala (fala) e a reação (humor)
export function animarGente(gente, dt, t, jog, atento, cam, estado) {
  if (estado.quieto) t = 0;   // na abertura, o povo posa parado
  for (const g of gente) {
      const u = g.userData, dx = jog.x - g.position.x, dz = jog.z - g.position.z, d = Math.hypot(dx, dz), perto = Math.hypot(cam.position.x - g.position.x, cam.position.z - g.position.z) < 16, falando = atento === g && estado.fala, humor = atento === g ? estado.humor : null; if (!perto) continue;
      const mira = d < 5.5 || atento === g; let yaw = Math.sin(t * .35 + u.fase) * .3, pit = .04;
      if (mira) { yaw = Math.atan2(dx, dz) - g.rotation.y; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); yaw = Math.max(-1.1, Math.min(1.1, yaw)); pit = -Math.atan2(jog.y - (g.position.y + u.alturaOlhos), Math.max(.8, d)); }
      if (falando) { pit += Math.sin(t * 4.1) * .045; yaw += Math.sin(t * 1.7) * .06; } let rol = humor === 'nao' ? .13 : Math.sin(t * .6 + u.fase) * .02; if (humor === 'feliz') pit += Math.sin(t * 7) * .05; if (humor === 'nao') yaw += Math.sin(t * 6) * .06;
      const k = 1 - Math.exp(-dt * 5), c = u.cabeca.rotation; c.y += (yaw - c.y) * k; c.x += (Math.max(-.5, Math.min(.35, pit)) - c.x) * k; c.z += (rol - c.z) * k;
      u.corpo.scale.y = estado.quieto ? 1 : 1 + Math.sin(t * 1.5 + u.fase) * .005; u.expressao(dt, t + u.fase, { fala: falando, humor, mira, sorriso: estado.sorriso, quieto: estado.quieto, nivel: falando ? forcaDaVoz() : null });
      if (u.solto) { const s = u.solto.rotation, a = falando ? -.35 - .22 * Math.sin(t * 2.3) : humor === 'feliz' ? -.75 : 0, b = falando ? .18 * Math.sin(t * 1.7) : 0; s.x += (a - s.x) * k * .7; s.y += (b - s.y) * k * .7; }
    }
}
// as pessoas do grupo são as mesmas em todas as jornadas
export const ELENCO = {
  'Ancião': { pose: 'banco', tom: 1, roupa: '#a5673a', velho: true, objeto: 'cajado' },
  'Mulher do grupo': { tom: 2, roupa: '#c58a4f', cabelo: 'coque', pintura: 'pontos', brinco: '#f3ead8' },
  'Menina': { tom: 0, roupa: '#a5673a', cabelo: 'cheio', escala: .7, crianca: true, pintura: 'testa' },
  'Menino': { tom: 3, roupa: '#c58a4f', cabelo: 'curto', escala: .65, crianca: true },
  'Caçador': { pose: 'em pe', tom: 3, roupa: '#8a5530', objeto: 'lanca', cabelo: 'curto', pintura: 'faixas' },
  'Mãe': { pose: 'em pe', tom: 0, roupa: '#b57a44', cabelo: 'trancas', bebe: true, brinco: '#d98a34' }
};

const O2 = tex => ({ tex, liso: true });
export const rocha = (p, s, cor, seed, x = {}) => peca(pedraGeo(seed, 1), cor, { p, s, tex: 'rocha', liso: true, ...x });
// pele de animal estendida no chão, com a borda irregular
// pele curtida no chão: contorno de pele de bicho, lombo mais escuro, beira clara e pelo para cima
export const couroNoChao = (P, r, cor, seed) => {
  const N = 44, R = 6, v = [0, .012, 0], ix = [], c = [], base = new T.Color(cor).lerp(new T.Color('#6f5a44'), .5), k = new T.Color(), tinge = (x, z, q) => { const l = 1 - .42 * Math.exp(-x * x * 22) * (q < .95 ? 1 : .4) - .10 * Math.sin(x * 9 + seed) * Math.sin(z * 8 + seed * 2), b = Math.max(0, q - .8) * 1.6; k.copy(base).multiplyScalar(l).lerp(_claro, b); c.push(k.r, k.g, k.b); }; tinge(0, 0, 0);
  for (let i = 1; i <= R; i++) for (let j = 0; j < N; j++) { const t = j / N * 6.2832, q = i / R, f = 1 - .17 * Math.cos(t * 4) + .06 * Math.sin(t * 3 + seed) + .04 * Math.sin(t * 9 + seed * 2) + .02 * Math.sin(t * 17 + seed), x = Math.cos(t) * f * q, z = Math.sin(t) * f * q; v.push(x * r * 1.15, q === 1 ? -.02 : .010 + .006 * Math.sin(x * 7 + seed) * Math.sin(z * 6), z * r * .85); tinge(z, x, q); const a = 1 + (i - 1) * N + j, b = 1 + (i - 1) * N + (j + 1) % N; if (i === 1) ix.push(0, b, a); else ix.push(a - N, b - N, a, b - N, b, a); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)); g.setIndex(ix); g.computeVertexNormals(); const q = peca(g, cor, { p: P, ...O2('pelo'), r: [0, seed, 0], var: 0 }); q.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 3)); return q;
};
const _claro = new T.Color('#d8c8a8');

export function criarAcampamento(cena, mundo) {
  const por = (o, x, z, olhar = null, dy = 0) => { o.position.set(x, altura(x, z) + dy, z); if (olhar) o.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); cena.add(o); return o; };
  const gente = [], P = (x, z, y = 0) => [x, altura(x, z) + y, z];
  const add = (nome, cfg, x, z, olhar, fala) => { const m = por(pessoa(cfg), x, z, olhar); Object.assign(m.userData, { nome, fala, olharBase: m.rotation.y }); gente.push(m); mundo.obstaculos.push({ x, z, r: .5 }); return m; };
  const anciao = add('Ancião', ELENCO['Ancião'], -.75, -2.35, [0, 0]);
  add('Mulher do grupo', ELENCO['Mulher do grupo'], 1.75, -1.75, [0, 0], 0);
  add('Menina', ELENCO['Menina'], -2.35, -.5, [0, 0], 2);
  add('Menino', ELENCO['Menino'], -2.3, .75, [0, 0], 1);
  add('Caçador', ELENCO['Caçador'], 6.6, -4.6, [16, -14], 3);
  add('Mãe', ELENCO['Mãe'], -4.4, -3.2, [0, -.5], 4);

  const fogueira = criarFogueira(cena, mundo), luz = fogueira.luz, lenha = LENHA;

  // assentos e coisas do dia a dia
  const O = [], ps = (x, z, y, s, cor, seed) => O.push(rocha(P(x, z, y), s, cor, seed));
  O.push(rocha(P(-.8, -2.48, .16), [.44, .3, .36], '#a08a78', 12), couroNoChao(P(-.79, -2.44, .47), .24, '#8a5630', 3));
  [[1.75, -1.8, '#b98452'], [-2.4, -.5, '#9c6a3e'], [-2.35, .75, '#b07a48'], [.4, 2.7, '#a5713f']].forEach(([x, z, c], i) => O.push(couroNoChao(P(x, z, .05), .68, c, i * 2 + 1)));
  O.push(haste(P(2.75, .35, .16), P(2.15, 1.95, .16), .19, .17, '#7d5f48', 14), haste(P(2.2, 1.85, .2), P(2.05, 1.6, .55), .05, .03, '#7d5f48', 7));
  [[-5.4, 3.4, .5], [-6.1, 3.9, 1.3], [-5, 4.3, 2.4], [-5.8, 4.7, .2]].forEach(([x, z, a]) => O.push(haste(P(x, z, .05), P(x + Math.cos(a) * 1.7, z + Math.sin(a) * 1.7, .1), .04, .03, '#7a5f48', 7)));
  for (let i = 0; i < 26; i++) { const a = entre(0, 6.28), x = -5.4 + entre(-.9, .9), z = 4.1 + entre(-.7, .7); O.push(haste(P(x, z, .05), P(x + Math.cos(a) * .6, z + Math.sin(a) * .6, .09), .03, .012, ['#c9a75a', '#b08f48', '#dabb72'][i % 3], 4, { tex: 'palha' })); }
  // lenha empilhada
  for (let i = 0; i < 9; i++) { const n = i < 4 ? 0 : i < 7 ? 1 : 2, k = i - [0, 4, 7][n]; O.push(haste(P(-1.2 + n * .1 + k * .2, 4.9, .09 + n * .16), P(-1.1 + n * .1 + k * .2 + entre(-.05, .05), 5.9, .1 + n * .16), .085, .075, lenha[i % 3], 9)); }

  // ---------- coisas para observar: a dupla chega perto e o ancião comenta
  const obs = [], ver = (id, x, z, h, r = 2.2) => obs.push({ id, x, z, h, r });
  ver('fogo', 0, 0, 1.55, 2.3);
  // ovos de avestruz que guardam água
  [[2.72, -2.55, .15, .3], [3.02, -2.3, .13, -.4], [2.98, -2.72, .14, .1]].forEach(([x, z, r, i], n) => { O.push(bola(P(x, z, r), r, '#efe2c6', [1, 1.18, 1], 2, { tex: 'liso', r: [i, 0, i], var: .02 }), peca(new T.CylinderGeometry(.022, .03, .05, 10), '#7a4a28', { p: P(x - i * .15, z + i * .15, r * 2.16), ...O2('couro') }), peca(new T.TorusGeometry(r * .93, .0055, 6, 30).rotateX(Math.PI / 2), '#8d3a22', { p: P(x, z, r * 1.2), liso: true })); ps(x + .12, z + .13, .02, [.06, .04, .05], '#8f7a6b', n + 3); }); ver('ovos', 2.9, -2.5, .75);
  // oficina de pedra lascada
  ps(3.5, 2.75, .1, [.3, .17, .26], '#a5917f', 21); O.push(couroNoChao(P(3.45, 3.25, .05), .5, '#94623a', 5)); for (let i = 0; i < 24; i++) { const a = entre(0, 6.28), d = entre(.1, .75); O.push(peca(new T.TetrahedronGeometry(entre(.025, .06), 0), ['#9a8c7e', '#7c7066', '#b9ab9a'][i % 3], { p: P(3.45 + Math.cos(a) * d, 3.2 + Math.sin(a) * d * .7, .06), s: [1, .35, 1.3], r: [0, a, 0], tex: 'rocha' })); } [[3.3, 3.2, .4], [3.62, 3.34, 2]].forEach(([x, z, a], i) => O.push(rocha(P(x, z, .08), [.06, .03, .11], '#8d8279', 31 + i, { r: [0, a, 0] }))); ver('oficina', 3.45, 3.05, .7);
  // varal com tiras de carne
  { const a = [5.5, -.4], b = [5.9, 1.6]; for (const [x, z] of [a, b]) { O.push(haste(P(x - .3, z, -.05), P(x + .06, z, 1.6), .035, .025, '#7d5f48', 7), haste(P(x + .3, z, -.05), P(x - .06, z, 1.6), .035, .025, '#7d5f48', 7), haste(P(x - .1, z, 1.4), P(x + .1, z, 1.4), .02, .02, '#5b3018', 6, { tex: 'couro' })); mundo.obstaculos.push({ x, z, r: .35 }); } O.push(haste(P(a[0], a[1] - .15, 1.45), P(b[0], b[1] + .15, 1.45), .022, .02, '#8a6a4e', 7)); for (let i = 0; i < 9; i++) { const t = .1 + i * .1, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, h = entre(.42, .62), y = P(x, z, 1.44); O.push(peca(new T.BoxGeometry(.025, h, .11, 1, 5, 1), ['#8a3324', '#73281d', '#9c4030'][i % 3], { p: [x, y[1] - h / 2, z], r: [0, entre(-.4, .4), entre(-.05, .05)], tex: 'couro' })); } ver('varal', 5.65, .6, 1.95, 2.4); }
  // cupinzeiro
  { const x = -10.6, z = -.9, L = [[0, 0, .62, 1.5], [.42, .12, .4, .95], [-.36, .2, .42, 1.12], [.05, -.42, .36, .7]]; L.forEach(([dx, dz, r, h], i) => { const g = new T.ConeGeometry(r, h, 18, 12), a = g.attributes.position; for (let k = 0; k < a.count; k++) { const X = a.getX(k), Y = a.getY(k), Z = a.getZ(k), v = Math.min(.985, Y / h + .5), q = Math.pow(1 - v, -.42) * .9 + .13 * Math.sin(Math.atan2(Z, X) * 5 + Y * 4 + i) + .06 * Math.sin(Y * 17); a.setXYZ(k, X * q, Y, Z * q); } g.computeVertexNormals(); O.push(peca(g, '#b4693c', { p: P(x + dx, z + dz, h / 2 - .1), tex: 'terra', liso: true, var: 0 })); }); mundo.obstaculos.push({ x, z, r: .95 }); ver('cupinzeiro', x, z, 2, 2.9); }
  // baobá
  { const x = 25, z = -1, L = [], y = altura(x, z), tr = new T.CylinderGeometry(1, 1, 1, 40, 22, true), a = tr.attributes.position, raio = v => 1.75 * (1 + .5 * Math.pow(1 - v, 5)) * (1 - .34 * suave(.45, 1, v));
    for (let k = 0; k < a.count; k++) { const v = a.getY(k) + .5, t = Math.atan2(a.getZ(k), a.getX(k)), q = raio(v) * (1 + .07 * Math.sin(t * 7 + v * 2) + .04 * Math.sin(t * 13 - v * 5) + .025 * Math.sin(v * 26)); a.setXYZ(k, Math.cos(t) * q, v * 5.4 - .3, Math.sin(t) * q); } tr.computeVertexNormals(); L.push(peca(tr, '#b59a83', { tex: 'casca', liso: true, var: 0 }), bola([0, 5, 0], 1.17, '#b59a83', [1, .6, 1], 2, { tex: 'casca' })); const C = [];
    for (let i = 0; i < 8; i++) { const t = i * .785 + .3, d = 2.1 + .8 * Math.sin(i * 2.3), h = 6.7 + .8 * Math.sin(i * 1.9 + 1), A = [Math.cos(t) * .55, 4.9, Math.sin(t) * .55], B = [Math.cos(t) * d * .7, 6 + .2 * Math.sin(i), Math.sin(t) * d * .7], D = [Math.cos(t + .15) * d * 1.5, h, Math.sin(t + .15) * d * 1.5], E = [Math.cos(t - .4) * d * 1.3, h + .5, Math.sin(t - .4) * d * 1.3]; L.push(peca(tubo([A, B, D], [.44, .27, .07], 9, 9), '#b59a83', { tex: 'casca', liso: true, var: 0 }), peca(tubo([B, E], [.2, .06], 7, 6), '#b59a83', { tex: 'casca', liso: true, var: 0 })); C.push([D[0], D[1] + .2, D[2], .95, .5], [E[0], E[1] + .2, E[2], .85, .45]); }
    for (const p of C) if (sorte() < .7) { const q = [p[0] + entre(-.4, .4), p[1] - .55, p[2] + entre(-.4, .4)]; L.push(haste([q[0], q[1] + .5, q[2]], q, .008, .008, '#6b5a3a', 4), bola([q[0], q[1] - .1, q[2]], .085, '#8d8a55', [.8, 1.5, .8], 1, { tex: 'couro' })); }
    const m = new T.Mesh(juntar(L), matPadrao), f = new T.Mesh(mundo.copa(C, 20, .42), mundo.matFolha); for (const o of [m, f]) { o.castShadow = true; o.receiveShadow = o === m; o.position.set(x, y, z); cena.add(o); } mundo.obstaculos.push({ x, z, r: 2.5, arvore: true }); ver('baoba', x, z, 2.3, 4.6); }
  // pegadas de animal indo para o rio
  const obj = new T.Mesh(juntar(O), matPadrao); obj.castShadow = obj.receiveShadow = true; cena.add(obj);
  { const m = new T.MeshBasicMaterial({ map: mancha('40,20,12', .35), transparent: true, opacity: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), pe = []; for (let i = 0; i < 26; i++) { const t = i / 25, x = 8.4 + t * 2.2 + (i % 2 ? .17 : -.17), z = -10.8 - t * 8; for (const l of [-1, 1]) pe.push([x + l * .05, z, .075]); } const im = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m, pe.length), o = new T.Object3D(); pe.forEach(([x, z, s], i) => { o.position.set(x, altura(x, z) + .025, z); o.scale.set(s * 1.3, 1, s * 3.2); o.rotation.y = i % 2 ? .12 : -.12; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.renderOrder = 1; im.frustumCulled = false; cena.add(im); ver('pegadas', 9.3, -14.4, .7, 2.4); }
  mundo.sombras([...gente.map(g => ({ x: g.position.x, z: g.position.z, r: .75 })), { x: 0, z: 0, r: 1.25 }, { x: 2.45, z: 1.15, r: 1.1 }, { x: 2.9, z: -2.5, r: .55 }, { x: 3.5, z: 2.9, r: .8 }, { x: -10.6, z: -.9, r: 1.7 }, { x: 25, z: -1, r: 4.2 }, { x: -.8, z: 5.4, r: .95 }]);
  // brilho em cima do que ainda não foi observado
  const tb = mancha('255,226,150'); obs.forEach((o, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: tb, color: '#ffe6a6', transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); s.position.set(o.x, altura(o.x, o.z) + o.h, o.z); s.userData.f = i; s.visible = false; s.renderOrder = 7; cena.add(s); o.brilho = s; });
  // coluna de luz que mostra, de longe, o próximo detalhe
  const farol = criarFarol(cena);

  return {
    apontar(o) { farol.userData.apontar(o, { baoba: 3, cupinzeiro: 1.5, fogo: 1.2 }[o?.id] || 1); },
    gente, anciao, luz, fogueira, obs, farol, brilho: 1, humor: null, fala: false,
    // humor: 'feliz', 'nao' ou nulo; fala: quem está de boca aberta agora
    atualizar(dt, t, jog, atento, cam) {
      fogueira.atualizar(dt, t, cam, this.brilho);
      farol.userData.pulsar(t);
      for (const o of obs) if (o.brilho.visible) o.brilho.scale.setScalar(.26 + .07 * Math.sin(t * 2.6 + o.brilho.userData.f));
      animarGente(gente, dt, t, jog, atento, cam, this);
    }
  };
}

// lugar da escavação: um monte baixo de terra solta em volta e, dentro, os degraus das camadas, cada uma mais escura e mais antiga
const ondula = (a, r, f) => .5 * Math.sin(a * 3 + f) + .3 * Math.sin(a * 7 + r * 5 + f * 2) + .2 * Math.sin(a * 13 - r * 9 + f);
function terraCavada() {
  // [raio, altura, tom]: da borda de fora para o fundo; dois raios quase iguais fazem uma parede
  const P = [[2.25, -.06, 0], [2, .07, 0], [1.78, .22, 0], [1.6, .29, 0], [1.46, .27, .05], [1.36, .235, .1], [1.33, .165, .55], [1.24, .15, .4], [1.02, .145, .35], [.99, .09, .8], [.9, .078, .66], [.72, .074, .62], [.69, .03, 1.05], [.6, .018, .9], [.3, .02, .85], [0, .022, .85]];
  const N = 72, seco = new T.Color('#b98a60'), fundo = new T.Color('#5d3823'), p = [], c = [], ix = [], k = new T.Color();
  P.forEach(([r, h, t], i) => { for (let j = 0; j <= N; j++) { const a = j / N * 6.2832, o = ondula(a, i > 3 ? 1 : r, i > 11 ? 5 : i > 8 ? 3 : i > 4 ? 1 : 0), R = r * (1 + .07 * o), g = ondula(a * 2, r * 3, i) * (i < 5 ? .035 : .008) * Math.min(1, r * r * 2); p.push(Math.cos(a) * R, h + g, Math.sin(a) * R); k.copy(seco).lerp(fundo, t).multiplyScalar(1 + .13 * Math.min(1, r * r) * ondula(a * 3, r * 4, i * 2)); c.push(k.r, k.g, k.b); } });
  for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < N; j++) { const q = i * (N + 1) + j; ix.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = peca(g, '#fff', { tex: 'solo', liso: true, var: 0 }); m.attributes.color.array.set(c); return m;
}
// crânio esculpido em uma esfera: testa, órbitas, nariz e maçãs do rosto
function cranio(p, r) {
  const g = new T.SphereGeometry(.13, 52, 40), a = g.attributes.position, v = new T.Vector3(), cor = [], k = new T.Color(), osso = new T.Color('#d9b985'), sombra = new T.Color('#3b2416'), perto = (x, y, X, Y, s) => Math.exp(-((x - X) ** 2 + (y - Y) ** 2) / s);
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i).divideScalar(.13); const fr = suave(.1, .75, v.z), ax = Math.abs(v.x), orb = fr * perto(ax, v.y, .36, -.08, .032), nar = fr * perto(ax * 1.6, v.y, 0, -.42, .02), mac = fr * perto(ax, v.y, .56, -.38, .03), sob = fr * perto(ax, v.y, .34, .18, .03);
    const afina = v.y < -.1 ? 1 + (v.y + .1) * .36 : 1; let q = 1 - .3 * orb - .22 * nar + .09 * mac + .06 * sob; q *= 1 + .012 * Math.sin(v.x * 17 + v.y * 11);
    a.setXYZ(i, v.x * afina * q * .118, (v.y < -.55 ? -.55 + (v.y + .55) * .35 : v.y) * .135 * (1 + .06 * mac), v.z * q * (v.z < 0 ? .165 : .135)); k.copy(osso).lerp(sombra, Math.min(1, orb * 1.15 + nar * 1.1)).multiplyScalar(.9 + .1 * Math.sin(v.x * 9 + v.z * 7) * Math.sin(v.y * 8)); cor.push(k.r, k.g, k.b);
  }
  g.computeVertexNormals(); const m = peca(g, '#fff', { p, r, tex: 'pele', liso: true, var: 0 }); m.attributes.color.array.set(cor); return m;
}
export function criarEscavacao(cena, mundo, x, z) {
  const g = new T.Group(), y = altura(x, z), L = [terraCavada()], osso = { tex: 'pele', var: .05 };
  L.push(cranio([.14, .055, .06], [-.5, .55, .34]));
  // osso comprido, com as pontas mais grossas, e costelas saindo da terra
  L.push(haste([-.5, .035, .3], [-.13, .05, .43], .02, .017, '#d9c39a', 12, osso), ...[[-.51, .036, .285, .032], [-.505, .04, .325, .028], [-.12, .052, .42, .029], [-.125, .05, .45, .027]].map(([X, Y, Z, r]) => bola([X, Y, Z], r, '#dcc7a0', [1, .85, 1], 1, osso)));
  for (let i = 0; i < 4; i++) { const X = -.42 + i * .1, Z = -.12 - i * .05; L.push(peca(tubo([[X - .02, .005, Z - .15], [X + .02, .085 - i * .008, Z - .06], [X + .03, .09 - i * .01, Z + .05], [X, .02, Z + .15]], [.008, .012, .012, .007], 7, 10), ['#d6bf95', '#cdb486'][i % 2], { ...osso, liso: true })); }
  L.push(rocha([.44, .05, -.26], [.075, .035, .13], '#8d8279', 6), rocha([.3, .045, -.4], [.05, .03, .05], '#7d736c', 9));
  for (let i = 0; i < 26; i++) { const a = i * .2417 + entre(-.08, .08), r = entre(1.45, 2.1), s = i % 5 ? entre(.03, .07) : entre(.1, .16); L.push(rocha([Math.cos(a) * r, .27 - Math.abs(r - 1.6) * .42 + s * .1, Math.sin(a) * r], [s, s * .75, s * entre(.8, 1.2)], ['#a98c70', '#b99c7e', '#8f7560', '#9b6d4a'][i % 4], i + 1, { r: [0, i, 0] })); }
  // o pincel de capim ficou na borda
  L.push(haste([-1.12, .2, -.62], [-.7, .18, -.86], .014, .012, '#8a6a4e', 9)); for (let i = 0; i < 26; i++) { const e = (i % 13 - 6) * .008, h = (i % 3) * .007; L.push(haste([-.71, .178 + h, -.855 + e * .5], [-.55 + entre(-.02, .02), .16 + h, -.95 + e * 1.6], .004, .0025, ['#d9b872', '#c7a55c'][i % 2], 4, { tex: 'palha' })); }
  const m = new T.Mesh(juntar(L), matPadrao); m.castShadow = m.receiveShadow = true; g.add(m); g.position.set(x, y, z);
  g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3((altura(x - 1.4, z) - altura(x + 1.4, z)) / 2.8, 1, (altura(x, z - 1.4) - altura(x, z + 1.4)) / 2.8).normalize());   // acompanha a encosta
  cena.add(g); mundo.sombras([{ x, z, r: 2.6 }]); mundo.obstaculos.push({ x, z, r: 1.25 }); return g;
}

// pedra das mensagens: a face lisa recebe a pintura
export function criarPedra(cena, mundo, x, z, olhar) {
  const g = new T.Group(), geo = new T.BoxGeometry(2.7, 2.7, .8, 30, 30, 10), a = geo.attributes.position;
  for (let i = 0; i < a.count; i++) {
    let X = a.getX(i), Y = a.getY(i), Z = a.getZ(i); const r = Math.hypot(X / 1.35, Math.max(-.2, Y) / 1.35), b = suave(.78, 1.15, r), k = r > .95 ? .95 / r * (1 + .05 * Math.sin(X * 5 + Y * 3) + .03 * Math.sin(X * 13 - Y * 9)) : 1; X *= k; if (Y > -.3) Y *= k;
    const frente = Z > .39, tras = Z < 0; Z = frente ? .4 - .02 * r - .16 * b * b + .012 * Math.sin(X * 6) * Math.sin(Y * 5) * suave(.6, .9, r) : tras ? Z * (1 - .45 * Math.max(0, Y + 1) / 2.4) * (1 + .12 * Math.sin(X * 4) * Math.sin(Y * 3)) - .1 * (1 - b) : Z; a.setXYZ(i, X, Y, Z);
  }
  geo.computeVertexNormals(); const seixos = [[1.38, .12, .25, .42], [-1.32, .08, .35, .3], [1.75, .04, .55, .2], [-1.02, .03, .75, .16], [-1.65, .05, -.1, .24], [.75, .02, .8, .12]].map(([X, Y, Z, s], i) => rocha([X, Y, Z], [s * 1.15, s * .8, s], ['#b39579', '#a08369', '#c0a386'][i % 3], i + 40));
  const m = new T.Mesh(juntar([peca(geo, '#cdaa86', { p: [0, 1.05, 0], tex: 'rocha', liso: true, var: 0 }), ...seixos]), matPadrao); m.castShadow = m.receiveShadow = true; g.add(m);
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  const face = new T.Mesh(new T.PlaneGeometry(1.75, 1.75), new T.MeshLambertMaterial({ map: tex, emissive: '#fff', emissiveMap: tex, emissiveIntensity: .3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); face.position.set(0, 1.22, .425); face.receiveShadow = true; g.add(face);
  g.position.set(x, altura(x, z) - .1, z); g.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); cena.add(g); mundo.sombras([{ x, z, r: 2.1 }]); mundo.obstaculos.push({ x, z, r: 1.35, pedra: true });
  return { x, z, frente: [x + Math.sin(g.rotation.y) * 3.1, z + Math.cos(g.rotation.y) * 3.1], pintar(faz) { const c = cv.getContext('2d'); c.clearRect(0, 0, 512, 512); faz(c, 512); tex.needsUpdate = true; } };
}

// galhos e capim para colher
export function material3d(tipo) {
  const L = [];
  if (tipo === 'galho') { for (let i = 0; i < 4; i++) L.push(haste([-.75 + i * .1, .06 + i * .045, -.12 + i * .08], [.75 - i * .06, .1 + (i % 2) * .09, .14 - i * .09], .042, .028, ['#7d5f48', '#8f6f55'][i % 2], 8)); L.push(haste([.3, .12, .05], [.62, .42, .2], .024, .01, '#8f6f55', 6), haste([-.2, .14, 0], [-.42, .42, -.18], .024, .01, '#7d5f48', 6), haste([.45, .25, .12], [.72, .3, .3], .014, .006, '#8f6f55', 5)); }
  else for (let i = 0; i < 60; i++) { const a = i * 2.4, r = .02 + (i % 9) * .024, h = .72 + (i % 5) * .12, f = .1 + (i % 4) * .07; L.push(peca(tubo([[Math.cos(a) * r, 0, Math.sin(a) * r], [Math.cos(a) * (r + f * .3), h * .6, Math.sin(a) * (r + f * .3)], [Math.cos(a) * (r + f), h, Math.sin(a) * (r + f)]], [.011, .009, .002], 4, 4), ['#d9b464', '#c9a04c', '#ecd08a'][i % 3], O2('palha'))); }
  const g = new T.Group(), m = new T.Mesh(juntar(L), matPadrao); m.castShadow = true; g.add(m);
  const anel = new T.Mesh(new T.RingGeometry(.85, .95, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: .8, depthWrite: false })); anel.position.y = .1; g.add(anel); g.userData.anel = anel;
  return g;
}

// abrigo em partes, para aparecer sendo erguido
export function criarAbrigo() {
  const g = new T.Group(), partes = [], tr = '#7d5f48', R = 1.7, A = 2.05, n = 11;
  const arco = (a, h) => [Math.cos(a) * R * Math.cos(h), A * Math.sin(h), Math.sin(a) * R * Math.cos(h)];
  const add = (L, mat = matPadrao) => { const m = new T.Mesh(juntar(L), mat); m.castShadow = m.receiveShadow = true; m.scale.setScalar(.0001); g.add(m); partes.push(m); };
  const porta = Math.PI / 2;     // abertura em +z
  for (let i = 0; i < n; i++) { const a = porta + .42 + i / (n - 1) * (6.283 - .84); add([peca(tubo([0, 1, 2, 3, 4].map(k => arco(a, k * .39)), [.046, .042, .036, .03, .022], 7, 12), tr, { ...O2('casca'), var: .1 })]); }
  for (const h of [.4, .85]) { const L = [], p = k => porta + .42 + k / (n - 1) * (6.283 - .84); for (let i = 0; i < n - 1; i++) L.push(haste(arco(p(i), h), arco(p(i + 1), h), .025, .025, tr, 6)); for (let i = 0; i < n; i++) L.push(bola(arco(p(i), h), .05, '#8a5a32', [1, .8, 1], 0, { tex: 'couro' })); add(L); }
  // forro de palha, para não ficar vazado
  add([peca(new T.SphereGeometry(1, 34, 12, porta + .42, 6.283 - .84, 0, Math.PI / 2 - .02), '#9b7a42', { s: [R * 1.02, A * 1.01, R * 1.02], tex: 'palha', liso: true, var: 0 })], detalhar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })));
  // feixes de palha em fiadas, de baixo para cima
  const pal = ['#d3ad62', '#c39a4e', '#e0bf7a', '#b58d45'];
  for (let f = 0; f < 5; f++) {
    const L = [], ab = f < 2 ? .52 : f < 3 ? .42 : f < 4 ? .2 : 0, m = f < 4 ? 46 : 34;
    for (let i = 0; i < m; i++) { const a = porta + ab + i / (m - 1) * (6.283 - 2 * ab) + entre(-.03, .03), h = .06 + f * .3, b = arco(a, h), t = arco(a, Math.min(1.5, h + .46)), k = 1.07 + (4 - f) * .008, o = entre(-.05, .05); L.push(haste([t[0] * (k - .02), t[1] + .05, t[2] * (k - .02)], [b[0] * (k + .06) + o, Math.max(.03, b[1] - .1 + o), b[2] * (k + .06) + o], .05, .125 - f * .008, pal[(i + f) % 4], 6, { tex: 'palha', var: .08 })); for (let j = 0; j < 2; j++) { const u = a + entre(-.05, .05), q = arco(u, h), w = arco(u, h + .3); L.push(haste([w[0] * (k + .07), w[1], w[2] * (k + .07)], [q[0] * (k + .13), Math.max(.02, q[1] - entre(.1, .24)), q[2] * (k + .13)], .012, .006, pal[(i + j) % 4], 4, { tex: 'palha' })); } }
    add(L);
  }
  { const L = [bola([0, A * 1.05, 0], .24, '#c39a4e', [1, .55, 1], 1, { tex: 'palha' }), haste([0, A * .95, 0], [.05, A + .5, .03], .035, .015, tr, 7)]; for (let i = 0; i < 26; i++) { const a = i * 2.4; L.push(haste([Math.cos(a) * .05, A * 1.12, Math.sin(a) * .05], [Math.cos(a) * .55, A * 1 - .1 - (i % 3) * .04, Math.sin(a) * .55], .03, .012, pal[i % 4], 5, { tex: 'palha' })); } L.push(couroNoChao([0, .06, -.1], .95, '#9c6a3e', 4), couroNoChao([.35, .1, -.5], .6, '#b98452', 7)); add(L); }
  g.userData.erguer = t => partes.forEach((p, i) => { const k = Math.min(1, Math.max(0, (t - i * .13) / .4)), e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); p.scale.setScalar(Math.max(.0001, k === 0 ? .0001 : e)); });
  g.userData.duracao = partes.length * .13 + .5;
  return g;
}
// todas as peças do abrigo já juntas, para gastar poucos desenhos
export function abrigoPronto() { const a = criarAbrigo(), g = new T.Group(), por = new Map(); a.userData.erguer(99); a.children.forEach(m => { if (!por.has(m.material)) por.set(m.material, []); por.get(m.material).push(m.geometry); }); por.forEach((L, mat) => { const m = new T.Mesh(juntar(L), mat); m.castShadow = m.receiveShadow = true; g.add(m); }); return g; }
// lama rachada: a fotografia se repete, e a borda irregular some no chão
let lama = null; const bordaDaLama = () => { const N = 192, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * 2 - 1, v = y / N * 2 - 1, a = Math.atan2(v, u), o = (y * N + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255 * Math.min(1, Math.max(0, (.86 + .06 * Math.sin(a * 5 + 1) + .04 * Math.sin(a * 11) - Math.hypot(u, v)) / .17)); im.data[o + 3] = 255; } g.putImageData(im, 0, 0); return new T.CanvasTexture(c); };
export function lamaRachada(x, z, r, h = .05, lado = 2.4) {
  lama ||= { foto: new T.TextureLoader().loadAsync(new URL('../cenario/rachada.webp', import.meta.url).href), borda: bordaDaLama() };
  const mat = new T.MeshLambertMaterial({ alphaMap: lama.borda, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), m = tapete(x, z, r, mat, h); m.visible = false;
  lama.foto.then(f => { const t = f.clone(); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; t.repeat.setScalar(2 * r / lado); mat.map = t; mat.needsUpdate = true; m.visible = true; }, () => {}); return m;
}
// disco que acompanha o terreno
export function tapete(x, z, r, mat, h = .035) { const g = new T.PlaneGeometry(2 * r, 2 * r, 18, 18).rotateX(-Math.PI / 2), a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, altura(x + a.getX(i), z + a.getZ(i)) + h); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.position.set(x, 0, z); m.receiveShadow = true; m.renderOrder = 1; return m; }
