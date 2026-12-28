// O alto da colina: uma pista da paisagem por vez. A seta mostra para onde olhar, a lente se aproxima, e o ancião conta o que aquela marca revela.
// As pistas precisam ser fáceis de ver: aqui ficam o monte no horizonte e as zebras que pastam perto da colina.
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { mancha } from './texturas.js';
import { modelo, textura, esqueleto, vestir } from './pecas.js';
import { M, J, jog, cam, cena, ctl, lente, toque, controle, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { ICONES } from './pistas.js';

const { el } = ui, lim = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, suave = x => { x = lim(x, 0, 1); return x * x * (3 - 2 * x); }, volta = a => Math.atan2(Math.sin(a), Math.cos(a));

// um monte antigo, sozinho no horizonte: encostas com sulcos cavados pela chuva, a boca de um vulcão apagado e um pico menor ao lado
export function criarMonte(x, z, R = 104, H = 47) {
  const A = 150, N = 30, P = [], C = [], I = [], c = new T.Color(), pe = new T.Color('#8f8350'), meio = new T.Color('#7d6c66'), topo = new T.Color('#b9aeb0'), h = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); };
  const ruido = (a, b) => { const i = Math.floor(a), j = Math.floor(b), u = suave(a - i), w = suave(b - j); return mix(mix(h(i, j), h(i + 1, j), u), mix(h(i, j + 1), h(i + 1, j + 1), u), w); };
  // cristas: o ruído dobrado ao meio vira quina de pedra
  const crista = (a, b) => { let s = 0, f = 1, q = .56; for (let i = 0; i < 5; i++) { const n = 1 - Math.abs(2 * ruido(a * f + i * 7.3, b * f + i * 4.9) - 1); s += q * n * n; q *= .5; f *= 2.1; } return s; };
  for (let j = 0; j <= N; j++) for (let i = 0; i <= A; i++) {
    const g = (i % A) / A * 6.28318, k = 1 - j / N, sx = Math.sin(g), cz = Math.cos(g), r = R * k * (1 + .16 * Math.sin(g * 2 + 1) + .09 * Math.sin(g * 5 + 2)), X = sx * r, Z = cz * r;
    const q = crista(sx * 2.6 + 9 + k * .8, cz * 2.6 + 5 + k * .5), alto = Math.pow(1 - k, 1.25) * (.8 + .34 * q * suave(k * 5)), boca = .82 - .1 * suave(1 - k / .07) + .05 * Math.sin(g * 2 + .6), lado = .46 * Math.exp(-((X - R * .28) ** 2 + (Z + R * .5) ** 2) / (R * R * .03)) * (.72 + .5 * q), y = H * Math.max(Math.min(alto, boca), lado) + (ruido(X * .16 + 40, Z * .16 + 40) - .5) * 3.4 * suave(k * 6) * suave((1 - k) * 5);
    P.push(x + X, y - 4, z + Z); const e = y / H; c.copy(pe).lerp(meio, suave(e * 2.6 - .1)).lerp(topo, suave((e - .55) * 3) * .8).multiplyScalar(.66 + .62 * q); C.push(c.r, c.g, c.b); if (i && j) { const m = j * (A + 1) + i; I.push(m - A - 2, m - A - 1, m - 1, m - A - 1, m, m - 1); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  // o ar esconde menos este monte do que as serras do fundo: ele é a referência de quem viaja
  const m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', T.ShaderChunk.fog_fragment.replace('length(vRumo)', 'length(vRumo)*.42')); }; m.customProgramCacheKey = () => 'monte';
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -4; cena.add(o); return o;
}

// as zebras: pastam, levantam a cabeça de vez em quando e balançam o rabo. Na Jornada 2, são órix
export async function criarZebras(lista, bicho = 'zebra') {
  const [B, map] = await Promise.all([modelo('bichos'), textura('bichos', { cor: true, nitidez: toque ? 4 : 8 })]), pele = new T.MeshLambertMaterial({ map, vertexColors: true }), matS = new T.MeshBasicMaterial({ map: mancha('0,0,0'), color: '#120806', transparent: true, opacity: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const L = lista.map(([x, z, giro, tam = 1], i) => { const S = esqueleto(B.H.esqueletos[bicho]), g = new T.Group(), s = new T.Mesh(new T.PlaneGeometry(1.1, 2.3).rotateX(-Math.PI / 2), matS); g.add(S.raiz, vestir(B.malhas[bicho], pele, S)); g.position.set(x, altura(x, z) - .02, z); g.rotation.y = giro; g.scale.setScalar(tam); s.position.set(x, altura(x, z) + .05, z); s.rotation.y = giro; s.renderOrder = 2; cena.add(g, s); return { S, p: i % 3 ? 1 : 0, alvo: i % 3 ? 1 : 0, t: 1.5 + i * 1.3, f: i * 1.7 }; });
  let alerta = false;
  return {
    alertar(v) { alerta = v; },
    quadro(dt, t) { for (const q of L) { if (alerta) q.alvo = 0; else if ((q.t -= dt) < 0) { q.alvo = q.alvo ? 0 : 1; q.t = q.alvo ? 5 + (q.f % 3) : 1.6 + (q.f % 1); } q.p += (q.alvo - q.p) * (1 - Math.exp(-dt * (alerta ? 7 : 2.4))); const o = q.S.por, m = q.p * Math.sin(t * 3.2 + q.f) * .03; o.pescoco1.rotation.x = 1.05 * q.p + m; o.pescoco2.rotation.x = .62 * q.p; o.cabeca.rotation.x = -.5 * q.p + m; o.cabeca.rotation.y = (1 - q.p) * .35 * Math.sin(t * .7 + q.f); o.rabo1.rotation.z = .3 * Math.sin(t * 2.1 + q.f); o.rabo2.rotation.z = .35 * Math.sin(t * 2.1 + q.f - .7); } }
  };
}

// a fileira de pistas no alto da tela: a de agora pulsa, as achadas ficam acesas
export function fileira(pistas, ids = Object.keys(pistas)) { const c = el('div', null, 'sinais-p'); ids.forEach(id => { const i = el('i'); i.dataset.p = id; i.innerHTML = ICONES[id]; i.setAttribute('role', 'img'); i.setAttribute('aria-label', pistas[id].nome); c.append(i); }); return c; }

// guia o olhar da dupla. "alvos" diz onde está cada pista: [x, y, z, quanto a lente se aproxima]
export async function observarPaisagem({ lugar, pistas, alvos, titulo, contar, aoVer }) {
  const ids = Object.keys(alvos), cx = fileira(pistas, ids), ache = el('div'), v = new T.Vector3(); cx.id = 'pistas'; ache.id = 'ache'; ache.hidden = true; ache.setAttribute('aria-hidden', 'true');
  ache.innerHTML = '<i class="aro"></i><svg viewBox="0 0 40 40"><path d="M5 14h15V5l16 15-16 15v-9H5z" fill="#f3b65c" stroke="#2a0e10" stroke-width="2.4" stroke-linejoin="round"/></svg>'; ui.$('#missao').classList.remove('on'); document.body.append(cx, ache); ctl.soOlhar = true;
  let alvo = null, primeira = false, preso = false, k = 0, tempo = 0, menor = 9, ajuda = false, achou = null; const antes = M.mover, de = { x: jog.x, z: jog.z }; let sobe = 0;
  M.mover = dt => {
    sobe = Math.min(1, sobe + dt * 1.6); jog.x = mix(de.x, lugar.x, suave(sobe)); jog.z = mix(de.z, lugar.z, suave(sobe)); jog.vx = jog.vz = 0; jog.olhos += (1.62 - jog.olhos) * (1 - Math.exp(-dt * 2)); jog.y = altura(jog.x, jog.z) + jog.olhos;
    if (ctl.ativo && !preso) { jog.yaw -= ctl.olharX + ctl.x * dt * 1.7; jog.pit = lim(jog.pit - ctl.olharY - ctl.z * dt, -1.1, 1); } ctl.olharX = ctl.olharY = 0; if (!alvo) { ache.hidden = true; return; }
    const [x, y, z] = alvo, dy = volta(Math.atan2(jog.x - x, jog.z - z) - jog.yaw), dp = Math.atan2(y - jog.y, Math.hypot(x - jog.x, z - jog.z)) - jog.pit, a = Math.hypot(dy, dp); let q = 0;
    if (preso) q = 1 - Math.exp(-dt * 6);
    else if (ctl.ativo) {
      // perto do alvo, o olhar é atraído; se a dupla se perde, o jogo vira devagar para o lado certo
      if (a < .36) { q = 1 - Math.exp(-dt * 2.2); ajuda = false; } else if (ajuda) q = Math.min(1, .6 * dt / a); else if (a < menor - .06) { menor = a; tempo = 0; } else if ((tempo += dt) > 6) ajuda = true;
      k = a < .13 ? k + dt / .8 : Math.max(0, k - dt * 2); if (k >= 1 && achou) { const f = achou; achou = null; f(); }
    }
    jog.yaw += dy * q; jog.pit += dp * q;
    // o aro fica sobre a pista (na primeira, com a seta ao lado); fora da tela, a seta aponta para que lado virar
    v.set(x, y, z).project(cam); const w = innerWidth, h = innerHeight, atras = v.z > 1, fora = atras || Math.abs(v.x) > .9 || Math.abs(v.y) > .8; ache.hidden = !ctl.ativo && !preso; ache.classList.toggle('fora', fora && !preso);
    if (fora) { const l = dy > 0 ? 0 : 1; ache.style.transform = `translate(${l ? w - 64 : 64}px,${h * .5}px)`; ache.style.setProperty('--g', l ? '0deg' : '180deg'); } else { ache.style.transform = `translate(${(v.x * .5 + .5) * w}px,${(-v.y * .5 + .5) * h}px)`; if (primeira) { const l = v.x > 0; ache.style.setProperty('--g', l ? '0deg' : '180deg'); ache.style.setProperty('--d', l ? -1 : 1); } } ache.classList.toggle('junto', primeira && !fora && !preso); ache.style.setProperty('--p', Math.min(1, k).toFixed(3));
  };
  for (const [n, id] of ids.entries()) {
    const chip = cx.children[n]; chip.classList.add('agora'); alvo = alvos[id]; primeira = !n; k = tempo = 0; menor = 9; ajuda = false; ui.objetivo(titulo, `${n + 1} de ${ids.length}: ${pistas[id].nome}`); controle(true); contar(pistas[id].chama); await new Promise(r => { achou = r; });
    preso = true; controle(false); som.colher(); ache.classList.add('achou'); if (!J.suave) lente.alvo = alvo[3] || 1; aoVer(id); chip.classList.add('feita'); await contar(pistas[id].conta); chip.classList.remove('agora'); lente.alvo = 0; ache.classList.remove('achou'); alvo = null; await espera(J.suave ? 100 : 420); preso = false;
  }
  await espera(200); cx.remove(); ache.remove(); ctl.soOlhar = false; M.mover = antes; ui.objetivo('');
}
