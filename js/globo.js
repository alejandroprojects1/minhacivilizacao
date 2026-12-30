// A Terra vista de longe: a dupla gira o globo com o dedo e, depois, a bola se abre até virar o mapa do mundo
import * as T from '../vendor/three.min.js';
import { M, render, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { narrar } from './voz.js';
import { relevo, fogueira, letra, CREME, FUNDO } from './atlas.js';
const { el } = ui, G = Math.PI / 180, MEIO = 152;   // o meio do mapa-múndi do jogo, em graus: o corte fica no Atlântico
const volta = a => ((a + 180) % 360 + 360) % 360 - 180, suave = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, mistura = (a, b, t) => a + (b - a) * t;

// a mesma conta no desenho e nas marcas: "k" é a curvatura, 1 na bola e quase 0 no plano
const CONTA = 'vec3 dobrar(float a,float b,float k){return vec3(sin(k*a)*cos(k*b),sin(k*b),cos(k*a)*cos(k*b)-1.)/k;}';
const VERTICE = `uniform float k,meio;varying vec2 g;varying vec3 n,p;${CONTA}void main(){float a=position.x,b=position.y;g=vec2(a+meio,b);vec3 q=dobrar(a,b,k);n=normalize(mat3(modelMatrix)*vec3(sin(k*a)*cos(k*b),sin(k*b),cos(k*a)*cos(k*b)));vec4 w=modelMatrix*vec4(q,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
// luz de um lado só na bola, igual por toda parte no mapa; o mar brilha um pouco; por cima, as linhas do Sol
const PINTURA = `uniform sampler2D mapa;uniform float k,linhas;varying vec2 g;varying vec3 n,p;
float faixa(float a,float b,float l){float d=abs(a-b)/max(fwidth(a),1e-5);return 1.-smoothstep(l,l+1.,d);}
void main(){vec2 uv=vec2(g.x/6.2831853+.5,g.y/3.14159265+.5);vec3 c=texture2D(mapa,uv).rgb,N=normalize(n),V=normalize(cameraPosition-p),L=normalize(vec3(-.55,.5,.8));
float luz=.2+1.02*smoothstep(-.18,.95,dot(N,L)),mar=smoothstep(.0,.12,c.b-c.r);c=mix(c*1.12,c*luz,k)+vec3(.75,.92,1.)*mar*k*(.5*pow(max(dot(reflect(-L,N),V),0.),90.)+.12*pow(max(dot(reflect(-L,N),V),0.),9.));
float la=g.y*57.29578;c=mix(c,vec3(.74,.8,.84)*mix(1.,luz,k),smoothstep(-79.,-83.,la));c=mix(c,vec3(1.,.72,.16),faixa(la,0.,.9)*linhas*.95);float t=step(.5,fract(g.x*28.));float m=max(max(faixa(la,23.4,.3),faixa(la,-23.4,.3)),faixa(la,66.5,.3))*t;c=mix(c,vec3(1.,.93,.78),m*linhas*.6);
float borda=pow(1.-max(dot(N,V),0.),3.);c+=vec3(.25,.55,.95)*borda*k*.75;gl_FragColor=vec4(c,1.);#include <colorspace_fragment>
}`.replace('gl_FragColor=vec4(c,1.);#include', 'gl_FragColor=vec4(c,1.);\n#include');
const AR = { v: 'varying vec3 n,p;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', f: 'uniform float k;varying vec3 n,p;void main(){vec3 V=normalize(cameraPosition-p);float d=max(dot(-normalize(n),V),0.);float b=pow(smoothstep(0.,.62,d),2.2);float s=.35+.65*smoothstep(-.5,.8,dot(normalize(n),normalize(vec3(-.55,.5,.4))));gl_FragColor=vec4(vec3(.3,.62,1.)*b*s*k,1.);}' };

// textos: { abre, guia, achou, abrir, plano, usar }; de e ate: { lon, lat, nome }
export async function girarGlobo({ textos: Q, de, ate, suave: calmo = false, soAchar = false }) {
  const img = await relevo('globo').catch(() => null); if (!img) return;   // sem a imagem, a jornada segue direto para o mapa
  const foto = new T.Texture(img); Object.assign(foto, { colorSpace: T.SRGBColorSpace, wrapS: T.RepeatWrapping, anisotropy: Math.min(8, render.capabilities.getMaxAnisotropy()), needsUpdate: true });
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 60), U = { mapa: { value: foto }, k: { value: 1 }, meio: { value: 0 }, linhas: { value: 0 } }, terra = new T.Mesh(new T.PlaneGeometry(Math.PI * 2, Math.PI, 144, 72), new T.ShaderMaterial({ uniforms: U, vertexShader: VERTICE, fragmentShader: PINTURA, side: T.DoubleSide })), eixo = new T.Group(), ar = new T.Mesh(new T.SphereGeometry(1.17, 64, 40), new T.ShaderMaterial({ uniforms: { k: U.k }, vertexShader: AR.v, fragmentShader: AR.f, side: T.BackSide, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
  cena.background = new T.Color('#050a16'); terra.frustumCulled = false; terra.position.z = 1; eixo.add(terra, ar); cena.add(eixo);
  { const p = [], c = []; for (let i = 0; i < 1100; i++) { const v = new T.Vector3().randomDirection().multiplyScalar(30), l = .35 + Math.random() ** 3 * .65; if (v.z > 4) continue; p.push(v.x, v.y, v.z); c.push(l, l * (.86 + Math.random() * .14), l * (.8 + Math.random() * .2)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); cena.add(new T.Points(g, new T.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, toneMapped: false }))); }

  // ---------- por cima: as marcas, a seta que ajuda e as falas
  const caixa = el('section', null, 'globo'), marcas = el('div', null, 'marcas-g'), txt = el('div', null, 'texto-g'), h = el('h2', Q.abre), p = el('p', Q.guia), b = el('button', Q.abrir, 'cheio'), seta = el('i', null, 'seta-g'); b.hidden = true; h.setAttribute('role', 'status'); caixa.tabIndex = 0; caixa.setAttribute('role', 'application'); caixa.setAttribute('aria-label', 'Globo da Terra. Usem as setas para girar'); txt.append(h, p, b); caixa.append(marcas, seta, txt); document.body.append(caixa);
  const marca = (q, desenho, classe) => { const m = el('div', null, classe); m.innerHTML = `<svg viewBox="-60 -40 120 80" width="120" height="80" font-family="Texto,Arial,sans-serif">${desenho}${letra(q.nome, { y: 27, a: 'middle', tam: 15, peso: 800 })}</svg>`; marcas.append(m); return { m, ...q }; }, A = marca(de, fogueira, 'm-de'), B = marca(ate, `<circle class="onda" r="13" fill="none" stroke="#ffe08a" stroke-width="3"/><circle r="10" fill="#ffd98a" stroke="${FUNDO}" stroke-width="3"/><circle r="4" fill="#a5341a"/>`, 'm-ate');
  seta.innerHTML = `<svg viewBox="0 0 60 60" width="60" height="60"><path d="M38 10L18 30l20 20" fill="none" stroke="${FUNDO}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 10L18 30l20 20" fill="none" stroke="#ffd98a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const E = { lon: 34, lat: 12, vx: 0, vy: 0, k: 1, m: 0, dedo: null, achou: false, tocou: false }, v = new T.Vector3(), n = new T.Vector3(); let fimAchar = null; const achar = new Promise(ok => { fimAchar = ok; });
  const naTela = ({ m, lon, lat }) => { const a = volta(lon - E.lon) * G, f = lat * G, k = E.k; v.set(Math.sin(k * a) * Math.cos(k * f), Math.sin(k * f), Math.cos(k * a) * Math.cos(k * f) - 1).divideScalar(k); n.set(Math.sin(k * a) * Math.cos(k * f), Math.sin(k * f), Math.cos(k * a) * Math.cos(k * f)); terra.localToWorld(v); n.transformDirection(terra.matrixWorld); const ve = n.dot(cam.position.clone().sub(v).normalize()); v.project(cam); m.style.transform = `translate(${Math.min((v.x * .5 + .5) * innerWidth, innerWidth - 24) - 60}px,${(.5 - v.y * .5) * innerHeight - 40}px)`; m.style.opacity = Math.max(0, Math.min(1, (ve - .06) * 7)); return ve; };
  const quadro = dt => {
    const w = innerWidth, a = innerHeight, asp = w / a, pe = asp < 1, m = E.m; if (!E.dedo && !m) { E.lon += E.vx * dt; E.lat += E.vy * dt; const f = Math.exp(-dt * 2.6); E.vx *= f; E.vy *= f; if (!E.tocou && !calmo) E.lon += Math.sin(performance.now() / 1400) * dt * 3; }
    E.lat = Math.max(-48, Math.min(52, E.lat)); U.k.value = E.k; U.meio.value = E.lon * G; U.linhas.value = mistura(.55, 1, m); eixo.rotation.x = E.lat * G * (1 - m); eixo.position.z = -1; ar.visible = E.k > .6;
    // a bola cabe na tela com folga; o mapa ocupa a largura toda
    const tg = Math.tan(16 * G), bola = pe ? 2.45 / asp : 2.62, plano = 6.2 / asp, alto = mistura(bola, plano, m), dist = alto / (2 * tg); cam.aspect = asp; cam.position.set(0, 0, mistura(dist - 1, dist, m)); const ox = pe ? 0 : -.17 * (1 - m), oy = pe ? mistura(.13, .1, m) : mistura(0, .09, m); cam.setViewOffset(w, a, ox * w, oy * a, w, a); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cena.updateMatrixWorld();
    naTela(A); const ve = naTela(B), falta = volta(B.lon - E.lon); seta.hidden = E.achou || ve > .3; seta.style.transform = `translate(${w * (.5 - ox) - 30 + Math.sign(falta) * Math.min(w * .5 - 34, a * .42)}px,${a * (.5 - oy) - 30}px) scaleX(${falta < 0 ? 1 : -1})`;
    if (!E.achou && ve > .8) { E.achou = true; fimAchar(); } render.render(cena, cam);
  };
  M.palco = quadro; quadro(0); caixa.classList.add('on');
  // girar com o dedo, com o mouse ou com as setas; a Terra continua um pouco e para
  caixa.onpointerdown = e => { if (e.target.closest('button') || E.m) return; E.dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp }; E.tocou = true; try { caixa.setPointerCapture(e.pointerId); } catch {} caixa.classList.add('gira'); };
  caixa.onpointermove = e => { const d = E.dedo; if (!d || d.id !== e.pointerId) return; const g = 128 / Math.min(innerHeight, innerWidth * 1.1), dx = -(e.clientX - d.x) * g, dy = (e.clientY - d.y) * g * .8, dt = Math.max(8, e.timeStamp - d.t) / 1000; E.lon += dx; E.lat += dy; E.vx = mistura(E.vx, dx / dt, .4); E.vy = mistura(E.vy, dy / dt, .4); Object.assign(d, { x: e.clientX, y: e.clientY, t: e.timeStamp }); };
  caixa.onpointerup = caixa.onpointercancel = () => { E.dedo = null; caixa.classList.remove('gira'); E.vx = Math.max(-160, Math.min(160, E.vx)); E.vy = Math.max(-80, Math.min(80, E.vy)); if (calmo) E.vx = E.vy = 0; };
  caixa.onkeydown = e => { const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.code]; if (!s || E.m) return; e.preventDefault(); E.tocou = true; E.lon += s[0] * 8; E.lat += s[1] * 6; }; caixa.focus({ preventScroll: true });
  const mover = (dur, f) => new Promise(ok => { const t0 = performance.now(), d = calmo ? 60 : dur; (function a() { const t = Math.min(1, (performance.now() - t0) / d); f(suave(t)); t < 1 ? requestAnimationFrame(a) : ok(); })(); });
  narrar([Q.abre, Q.guia], { anciao: true }); som.estrela(); await achar;

  // achou: a Terra para com o lugar à vista, e o ancião diz por que o povo vai pelo outro lado
  som.acerto(); E.dedo = null; E.vx = E.vy = 0; { const l0 = E.lon, f0 = E.lat, dl = volta(ate.lon + 14 - E.lon); caixa.classList.add('achou'); mover(900, t => { E.lon = l0 + dl * t; E.lat = mistura(f0, 2, t); }); } h.textContent = Q.achou[0]; p.textContent = Q.achou[1]; narrar(Q.achou, { anciao: true }); b.hidden = false; b.focus({ preventScroll: true });
  await new Promise(ok => { b.onclick = ok; }); b.hidden = true; som.toque(); som.escovar?.(); txt.style.opacity = 0;
  // primeiro, a Terra vira até o meio do mapa; depois, a bola se abre. Quem só procura um lugar para aqui
  if (!soAchar) { const l0 = E.lon, f0 = E.lat, dl = volta(MEIO - E.lon); E.m = 1e-4; await mover(1300, t => { E.lon = l0 + dl * t; E.lat = f0 * (1 - t); }); E.lon = MEIO; E.lat = 0; let disse = false; await mover(2800, t => { E.k = Math.max(.0016, 1 - t); E.m = Math.max(1e-4, t); if (t > .55 && !disse) { disse = true; caixa.classList.add('plano'); txt.style.opacity = 1; h.textContent = Q.plano[0]; p.textContent = Q.plano[1]; narrar(Q.plano, { anciao: true }); } }); }
  if (!soAchar) { som.acerto(); b.textContent = Q.usar; b.hidden = false; b.focus({ preventScroll: true }); await new Promise(ok => { b.onclick = ok; }); som.toque(); } caixa.classList.remove('on'); await espera(calmo ? 30 : 260);
  caixa.remove(); M.palco = null; foto.dispose(); cena.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
}
