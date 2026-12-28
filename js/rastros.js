// Etapa 2 da Jornada 2: seguir o rastro certo entre três animais e chegar perto da manada sem que ela sinta o cheiro do grupo
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { mancha } from './texturas.js';
import { criarPegadas } from './pegadas.js';
import { criarZebras } from './mirante.js';
import { J, jog, cena, mundo, voar, controle, espera, olharPara, lente } from './motor.js';
import { animar } from './refazer.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { circulos, gesto } from './nacena.js';

// o caminho do órix, em dois trechos. No começo de cada um, saem também os rastros do leão e do avestruz
const CERTO = [[[-7, -14], [-10, -14.3], [-13, -13.7], [-15, -12.7]], [[-15.6, -12.2], [-17.6, -10.9], [-20, -9.2], [-23.4, -8.2]]];
const FALSOS = [[['pata', [[-7.2, -13.3], [-9.4, -12.4], [-11.4, -11], [-13.4, -10.6]]], ['dois', [[-7.6, -14.7], [-9.4, -15.8], [-12, -16.5]]]], [['dois', [[-15.6, -11.8], [-16.2, -9.6], [-16.4, -7], [-16.2, -4.6]]], ['pata', [[-16, -12.9], [-17.6, -14], [-20.2, -14.9]]]]];
const JEITO = { casco: { desenho: 'casco', passo: .6, tam: [.44, .6], abre: .17 }, pata: { desenho: 'pata', passo: .78, tam: [.62, .8], abre: .2 }, dois: { desenho: 'dois', passo: .95, tam: [.58, .82], abre: .17 } };
export const COMECO = { x: -6.2, z: -13.9 }, MANADA = [-34, -8.6], LADOS = { norte: [-31.6, -14.2], sul: [-31.6, -2.4] };
const dist = (p, x, z) => Math.hypot(p.x - x, p.z - z), perto = (P, x, z) => Math.min(...P.map(([a, b], i) => { if (!i) return Math.hypot(a - x, b - z); const [c, d] = P[i - 1], l = (a - c) ** 2 + (b - d) ** 2, k = Math.max(0, Math.min(1, ((x - c) * (a - c) + (z - d) * (b - d)) / l)); return Math.hypot(c + (a - c) * k - x, d + (b - d) * k - z); }));

export function criarRastros() {
  const certo = criarPegadas(cena, CERTO, JEITO.casco), falsos = FALSOS.map(L => L.map(([tipo, P]) => ({ tipo, P, m: criarPegadas(cena, [P], JEITO[tipo]) }))); [...CERTO, ...FALSOS.flat().map(([, P]) => P)].forEach(P => P.forEach(([x, z]) => mundo.capinar(x, z, .95)));
  let manada = null, vem = null, fase = -1, chegou = null, dizer = null, textos = null, volta = false, quieto = 0;
  const trazer = () => vem ||= criarZebras([[MANADA[0], MANADA[1], 1.9], [MANADA[0] - 2.6, MANADA[1] - 2.4, -.4, .95], [MANADA[0] + 1.6, MANADA[1] + 2.4, 2.8, 1.04], [MANADA[0] - 3.8, MANADA[1] + 1.6, .9], [MANADA[0] - .4, MANADA[1] - 4, 1.2, .72]], 'orix').then(m => { manada = m; }).catch(() => {});
  const mostrar = n => { fase = n; certo.mostrar(n); falsos.forEach((L, i) => L.forEach(f => f.m.mostrar(i === n ? 0 : -1))); quieto = 0; };
  // quem entra no rastro errado ouve de que bicho ele é e volta a olhar para o caminho certo
  async function chamar(f) { volta = true; controle(false); som.alerta(); const [x, z] = CERTO[fase][1], [a, b] = CERTO[fase][0]; const fala = dizer(textos.erros[f.tipo]); await olharPara(x, altura(x, z) + .3, z, 900); await fala; const x0 = jog.x, z0 = jog.z; await animar(700, t => { jog.x = x0 + (a - x0) * t; jog.z = z0 + (b - z0) * t; }); jog.vx = jog.vz = 0; controle(true); volta = false; }
  return {
    trazer, manada: () => manada, fase: () => fase, CERTO, FALSOS,
    // termina quando a dupla chega ao fim do rastro do órix
    seguir(t, falar) { textos = t; dizer = falar; mostrar(0); return new Promise(ok => { chegou = ok; }); },
    quadro(dt, tempo) {
      manada?.quadro(dt, tempo); if (fase < 0) return; certo.quadro(dt, tempo, jog); falsos[fase]?.forEach(f => f.m.quadro(dt, tempo, jog)); J.alvo = null; if (volta) return;
      const P = CERTO[fase], d = perto(P, jog.x, jog.z), fim = P.at(-1); if (dist(jog, ...fim) < 1.7) { if (fase === 0) { som.colher(); mostrar(1); dizer(textos.perto); } else { mostrar(-1); const f = chegou; chegou = null; f?.(); } return; }
      for (const f of falsos[fase]) if (d > 2.1 && perto(f.P.slice(1), jog.x, jog.z) < 1.2) return void chamar(f);
      // parada por muito tempo ou longe dos rastros, a dupla vê a seta
      quieto = d > 4.5 || Math.hypot(jog.vx, jog.vz) < .4 ? quieto + dt : Math.max(0, quieto - dt * 2); if (quieto > 7) { const a = certo.adiante(jog); J.alvo = { ...a, h: .5 }; }
    },
    fim() { mostrar(-1); }
  };
}

// a poeira que mostra o vento: grãos claros que sobem da mão e vão embora
function criarPoeira() {
  const N = 120, g = new T.Group(), mapa = mancha('201,158,104'), L = Array.from({ length: N }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: mapa, transparent: true, opacity: 0, depthWrite: false })); s.userData = { v: 0 }; g.add(s); return s; }); cena.add(g); let vivo = true, antes = performance.now(), n = 0, sopra = 1;
  const f = t => { if (!vivo) return; const dt = Math.min(.05, (t - antes) / 1000); antes = t; for (const s of L) { const u = s.userData; if (u.v <= 0) continue; u.v -= dt * .42; s.position.x += u.x * dt; s.position.y += (u.y - (1 - u.v) * .5) * dt; s.position.z += u.z * dt; s.scale.setScalar(.12 + (1 - u.v) * .7); s.material.opacity = Math.max(0, Math.min(1, u.v * 1.6)) * .5; } requestAnimationFrame(f); }; requestAnimationFrame(f);
  return { vento: v => { sopra = v; }, soltar(p) { som.deslize(); som.assoprar(); for (let i = 0; i < 40; i++) { const s = L[n++ % N]; s.position.copy(p).add(new T.Vector3((Math.random() - .5) * .45, (Math.random() - .5) * .35, (Math.random() - .5) * .3)); s.userData = { v: .7 + Math.random() * .5, x: (Math.random() - .6) * .5, y: .35 + Math.random() * .4, z: sopra * (1.9 + Math.random() * 1.6) }; } }, fim() { vivo = false; cena.remove(g); L.forEach(s => s.material.dispose()); } };
}
// chega perto da manada contra o vento; quem erra vê os animais levantarem a cabeça e tenta de novo
export async function chegarPerto(R, textos, contar) {
  const largo = innerWidth >= innerHeight, [mx, mz] = MANADA, de = new T.Vector3(-22.6, altura(-22.6, -8.3) + (largo ? 3.1 : 3.8), -8.3), foco = new T.Vector3(mx + 2, altura(mx, mz) + (largo ? .4 : -.4), mz), po = criarPoeira(); let vento = Math.random() < .5 ? 1 : -1; po.vento(vento); controle(false); J.alvo = null; ui.objetivo(''); document.body.classList.add('agindo'); await Promise.race([R.trazer(), espera(3500)]);
  await voar(de, foco, 1.4); await contar(textos.vento); const mao = de.clone().lerp(foco, .3); mao.y -= .9; let soltou = 0; const b = gesto(textos.soltar, () => { soltou++; po.soltar(mao); }); while (!soltou) await espera(120); await espera(1500); contar(textos.lado);
  await new Promise(ok => {
    const lista = Object.entries(LADOS).map(([id, [x, z]]) => ({ id, p: [x, altura(x, z) + .5, z] })), abrir = () => circulos(lista, async (id, C) => {
      const certo = id === (vento > 0 ? 'sul' : 'norte'), [x, z] = LADOS[id], dx = mx - x, dz = mz - z, l = Math.hypot(dx, dz); C.fim(); b.fim(); som.toque(); const p = new T.Vector3(x + dx / l * (certo ? 1.6 : 0) + 1.2, altura(x, z) + 1.15, z + dz / l * (certo ? 1.6 : 0)); await voar(p, new T.Vector3(mx, altura(mx, mz) + .9, mz), 2);
      if (certo) { som.acerto(); lente.alvo = largo ? .35 : .15; await contar(textos.acertou); po.fim(); return ok(); }
      R.manada()?.alertar(true); som.alerta(); po.soltar(p.clone().lerp(new T.Vector3(mx, p.y, mz), .25)); await contar(textos.errou); R.manada()?.alertar(false); await voar(de, foco, 1.3); po.soltar(mao); await espera(900); const g = gesto(textos.soltar, () => po.soltar(mao)); b.fim = g.fim; abrir();
    }); abrir();
  });
  document.body.classList.remove('agindo'); await espera(300);
}
