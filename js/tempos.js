// Etapa 1 da Jornada 6: a dupla prova cada coisa estranha com as mãos, puxa o tempo para saber se ela é daqui e aponta os porquês do povo na paisagem
import * as T from '../vendor/three.min.js';
import { J, cam, cena, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { mancha } from './texturas.js';
import { animar, repetir, bandeja, barraDoTempo, perguntarNaCena } from './nacena.js';
import { girarGlobo } from './globo.js';
import { desenho6 } from './desenhos6.js';
import { TEMPO_DA_ALDEIA } from './conteudo6.js';

const { el } = ui, pausa = ms => espera(J.suave ? 60 : ms), numero = n => n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}` : String(n), arco = t => Math.sin(Math.PI * t);

// ---------- a prova com as mãos, uma para cada coisa
const PROVA = {
  // três sopros: o ar chega, a luz balança e não apaga
  async lampada(g, q) {
    const [v, b] = g.children, p0 = v.position.clone(), ar = Array.from({ length: 7 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: mancha('235,240,245', .16), transparent: true, opacity: 0, depthWrite: false })); cena.add(s); return s; }), alvo = v.getWorldPosition(new T.Vector3());
    await repetir(q.gesto, 3, async () => { som.assoprar(); const de = cam.localToWorld(new T.Vector3(0, -.25, -.6)); await animar(760, t => { ar.forEach((s, i) => { const k = Math.min(1, Math.max(0, t * 1.5 - i * .07)); s.position.lerpVectors(de, alvo, k).y += .06 * Math.sin(i * 2 + t * 6); s.scale.setScalar(.12 + .5 * k); s.material.opacity = .34 * arco(k); }); const w = Math.max(0, t - .35) * 1.5, x = .07 * Math.sin(t * 24) * w * (1 - t) * 3; v.position.x = p0.x + x; b.position.copy(v.position); }); v.position.copy(p0); b.position.copy(p0); });
    ar.forEach(s => cena.remove(s));
  },
  // as rodas vão e voltam a cada empurrão
  async roda(g, q) { const r = g.userData.giram, f = new T.Vector3(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y)), p0 = g.position.clone(); let s = 0; await repetir(q.gesto, 3, async n => { const de = s, ate = [.55, -.1, .35][n]; som.bater(); await animar(800, t => { const e = 1 - (1 - t) ** 3; s = de + (ate - de) * e; g.position.copy(p0).addScaledVector(f, s); r.rotation.x = s / .5; }); som.escovar(); }); await animar(400, t => { const e = s * (1 - t); g.position.copy(p0).addScaledVector(f, e); r.rotation.x = e / .5; }); },
  // os grãos pulam da espiga
  async milho(g, q) {
    const m = new T.MeshLambertMaterial({ color: '#f4c93c' }), geo = new T.SphereGeometry(.032, 9, 7), G = Array.from({ length: 24 }, () => { const s = new T.Mesh(geo, m); s.visible = false; g.add(s); return s; });
    await repetir(q.gesto, 3, async n => { som.colher(); som.escovar(); const l = G.slice(n * 8, n * 8 + 8); await animar(640, t => l.forEach((s, i) => { const a = i * 2.4 + n, d = .15 + (.34 + .04 * i) * t; s.visible = true; s.position.set(Math.cos(a) * d, .62 + .34 * arco(Math.min(1, t * 1.1)) - .59 * t * t, Math.sin(a) * d); })); }); return () => { geo.dispose(); m.dispose(); };
  },
  // o dedo tira a poeira da pedra até aparecer um rosto
  async espelho(g, q) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); k.fillStyle = '#7d7065'; k.fillRect(0, 0, 128, 128); for (let i = 0; i < 260; i++) { k.fillStyle = `rgba(${i % 2 ? '180,165,148' : '78,68,60'},.35)`; k.beginPath(); k.arc((i * 37.7) % 128, (i * 71.3) % 128, 1 + i % 4, 0, 7); k.fill(); }
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const po = new T.Mesh(new T.CircleGeometry(.253, 34), new T.MeshLambertMaterial({ map: tx, transparent: true })), e = g.children[0]; po.position.copy(e.position); po.position.z += .006; po.rotation.copy(e.rotation); g.add(po);
    const N = 7, celas = new Set(), total = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (Math.hypot(i - 3, j - 3) < 3.3) total.push(i * N + j); const raio = new T.Raycaster(), ponta = new T.Vector2(); let ultimo = 0;
    const limpar = (u, v) => { k.globalCompositeOperation = 'destination-out'; const d = k.createRadialGradient(u * 128, (1 - v) * 128, 4, u * 128, (1 - v) * 128, 27); d.addColorStop(0, 'rgba(0,0,0,.95)'); d.addColorStop(.6, 'rgba(0,0,0,.7)'); d.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = d; k.fillRect(0, 0, 128, 128); tx.needsUpdate = true; for (const n of total) if (Math.hypot((Math.floor(n / N) + .5) / N - u, (n % N + .5) / N - v) < .17) celas.add(n); const f = celas.size / total.length; ui.medidor(q.brilho, f, 'cena'); if (performance.now() - ultimo > 170) { ultimo = performance.now(); som.escovar(); } return f; };
    ui.medidor(q.brilho, 0, 'cena fraco'); await new Promise(ok => {
      const d = el('div', null, 'na-cena esfrega'), b = el('button', null, 'mao-b'); b.setAttribute('aria-label', q.pede); d.append(b); document.body.append(d); let passo = 0, vivo = true; const fim = f => { if (f < .84 || !vivo) return; vivo = false; d.remove(); ok(); };
      (function seguir() { if (!vivo) return; const p = e.getWorldPosition(new T.Vector3()).project(cam); b.style.transform = `translate(${(p.x * .5 + .5) * innerWidth}px,${(-p.y * .5 + .5) * innerHeight}px)`; requestAnimationFrame(seguir); })();
      d.onpointermove = d.onpointerdown = ev => { if (!vivo) return; if (ev.type === 'pointerdown') { ev.preventDefault(); d.setPointerCapture(ev.pointerId); } else if (!ev.buttons && ev.pointerType === 'mouse') return; d.classList.add('usada'); ponta.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2); raio.setFromCamera(ponta, cam); const h = raio.intersectObject(po)[0]; if (h) fim(limpar(h.uv.x, h.uv.y)); };
      b.onkeydown = ev => { if (!/^(Enter|Space|Arrow.*)$/.test(ev.code)) return; ev.preventDefault(); passo++; const a = passo * 2.4, r = .1 + .045 * (passo % 8); fim(limpar(.5 + Math.cos(a) * r, .5 + Math.sin(a) * r)); }; b.focus({ preventScroll: true });
    });
    som.estrela(); ui.medidor(q.brilho, 1, 'cena'); await animar(500, t => { po.material.opacity = 1 - t; }); po.visible = false; ui.medidor('');
  }
};
// ---------- o tempo volta de hoje até a aldeia: o que ainda não foi inventado some
async function puxarTempo(q, X, { some, sol }) {
  const caixa = el('div', null, 'anos-b'), b = el('b'), s = el('span'); caixa.append(b, s); caixa.setAttribute('role', 'status'); document.body.append(caixa); let foi = 0, alvo = 0, vivo = true, ant = performance.now();
  const mostrar = v => { const cru = TEMPO_DA_ALDEIA * (1 - v), n = cru < 1000 ? Math.round(cru / 50) * 50 : Math.round(cru / 100) * 100, m = X.marcos.find(([a]) => Math.abs(cru - a) < (a < 1000 ? 130 : 330)); b.textContent = n ? X.ha.replace('{n}', numero(n)) : X.agora; s.textContent = m ? m[1] : ''; alvo = q.anos && cru > q.anos ? 1 : 0; sol(v); };
  // a coisa some e volta aos poucos, conforme a barra
  (function quadro() { if (!vivo) return; const agora = performance.now(), dt = Math.min(.05, (agora - ant) / 1000); ant = agora; if (foi !== alvo) { if (!foi && alvo) som.estrela(); foi += Math.sign(alvo - foi) * Math.min(Math.abs(alvo - foi), J.suave ? 1 : dt * 1.7); some(foi); } requestAnimationFrame(quadro); })();
  const t = barraDoTempo({ de: X.de, ate: X.ate, valor: 1, pedir: X.puxar, aoMudar: mostrar }); mostrar(1); await t.chegar(v => v < .02); som.acerto(); mostrar(0); await pausa(q.anos ? 900 : 1300); vivo = false; some(alvo); t.fim(); caixa.remove();
}
// uma coisa: provar, dar um palpite e conferir. Devolve se o palpite estava certo
export async function provarCoisa(k, q, X, { g, contar, some, sol, primeira }) {
  contar(q.pede); const limpar = await PROVA[k](g, q); await contar(q.fez); contar(X.palpite);
  const sim = await new Promise(ok => { const R = bandeja([{ id: 'sim', icone: desenho6('sim'), nome: X.sim }, { id: 'nao', icone: desenho6('nao'), nome: X.nao }], id => { som.toque(); R.fim(); ok(id === 'sim'); }, { texto: X.palpite }); }), certo = sim === q.fica;
  if (q.globo) { await girarGlobo({ textos: q.globo, de: { lon: 40, lat: 34, nome: q.globo.partida }, ate: { lon: -98, lat: 19, nome: q.globo.ate }, suave: J.suave, soAchar: true }); som.estrela(); animar(900, some); } else { contar(X.conferir); await puxarTempo(q, X, { some, sol }); }
  await contar([`${certo ? X.certo : X.surpresa} ${q.explicacao}`, ...(primeira ? [X.anacronismo] : [])]); limpar?.(); return certo;
}

// ---------- os porquês: a dupla toca na paisagem que explica cada escolha
export async function apontarPorques(A, { terra, material, governo, contar, onde }) {
  const dentro = Object.keys(onde), lista = (certo, diz, nao) => dentro.map(id => ({ id, p: onde[id], rotulo: A.lugares[id], aberto: true, icone: desenho6(id), certo: id === certo, diz: id === certo ? diz : nao }));
  await perguntarNaCena(A.lugar.pede, lista(terra === 'encosta' ? 'nascente' : 'rio', A.lugar.certo[terra], A.lugar.nao), contar);
  await perguntarNaCena(A.casa.pede, lista(material === 'pedra' ? 'morro' : 'rio', A.casa.certo[terra][material === 'pedra' ? 'pedra' : 'barro'], A.casa.nao), contar);
  await perguntarNaCena(A.governo.pede, lista('praca', A.governo.certo[governo], A.governo.nao), contar);
}
