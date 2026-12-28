// Etapa 2 da Jornada 3: a dupla marca a ponta da sombra de manhã e à tarde, acha a linha oeste-leste e se vira para o norte
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { malha } from './parada.js';
import { rocha } from './gente.js';
import { M, J, ctl, jog, cena, mundo, voar, espera, golpear } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { barraDoTempo, gesto, animar } from './nacena.js';
const V3 = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight, MANHA = .7, TARDE = 1.2;
const pedras = new T.Group(); cena.add(pedras);
const umGesto = texto => new Promise(ok => { const b = gesto(texto, () => { b.fim(); ok(); }); });

export async function marcarSombra(V, d, { contar, camp }) {
  const y = altura(V.x, V.z), hora = v => mundo.definirHora(J.hora = J.horaAlvo = MANHA + (TARDE - MANHA) * v), pontos = []; pedras.clear(); Object.values(camp.letras).forEach(l => { l.visible = false; });
  // a vista de cima tem o norte no alto e o leste à direita, como em um mapa
  const h0 = J.hora, indo = voar(V3(V.x + (largo() ? 3.5 : 3.9), y + (largo() ? 4 : 6.6), V.z), V3(V.x - 1, y, V.z), 1.4); animar(1300, t => { mundo.definirHora(J.hora = J.horaAlvo = h0 + (MANHA - h0) * t); }); await indo; hora(0); contar(d.marcar);
  const por = () => { const [x, py, z] = camp.pontaDaSombra(), m = malha([rocha([0, .07, 0], [.17, .13, .15], '#f0e2cc', 60 + pontos.length)]); m.position.set(x, py, z); pedras.add(m); pontos.push([x, py, z]); golpear(); som.bater(); animar(260, t => { m.position.y = py + (1 - t) * .5; }); };
  await umGesto(d.pedra1); por(); await espera(500); contar(d.puxar);
  // pontinhos no chão guardam o caminho da ponta da sombra
  const gp = new T.CircleGeometry(.05, 10).rotateX(-Math.PI / 2), mp = new T.MeshBasicMaterial({ color: '#7e2712', transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }); let n = 0;
  const b = barraDoTempo({ de: d.de, ate: d.ate, valor: 0, pedir: d.puxar, aoMudar: v => { const de = (J.hora - MANHA) / (TARDE - MANHA); if (v > n / 14) while (n < Math.min(14, Math.floor(v * 14))) { n++; hora(n / 14); const [x, py, z] = camp.pontaDaSombra(), p = new T.Mesh(gp, mp); p.position.set(x, py + .03, z); p.renderOrder = 3; pedras.add(p); } hora(v); if (Math.abs(v - de) > .04) som.deslize(); } });
  await b.chegar(v => v > .97); b.fim(); hora(1); contar(d.outra); await umGesto(d.pedra2); por(); await espera(500);
  // a linha entre as duas pedras
  const [a, c] = pontos, li = new T.Mesh(new T.BoxGeometry(.05, .02, 1), new T.MeshBasicMaterial({ color: '#f3b65c' })), P = t => V3(a[0] + (c[0] - a[0]) * t, Math.max(a[1], c[1]) + .09, a[2] + (c[2] - a[2]) * t); pedras.add(li); await animar(900, t => { const q = P(Math.max(.01, t)), o = P(0); li.position.copy(o).add(q).multiplyScalar(.5); li.scale.z = o.distanceTo(q); li.lookAt(q); });
  for (const [nome, p, s] of [['oeste', a, 1], ['leste', c, -1]]) { const l = camp.letras[nome]; l.position.set(p[0], p[1] + .4, p[2] + s * .55); l.visible = true; } som.acerto(); await contar(d.linha);
}
// a dupla gira no lugar até ficar de frente para o lado pedido; basta manter o olhar nele por um instante
const RUMO = { leste: 0, norte: Math.PI / 2, oeste: Math.PI, sul: -Math.PI / 2 };
export const virarPara = (q, { contar, camp, vara, errou }) => new Promise(async ok => {
  contar(q.pedir); let tempo = 0, fixo = 0, total = 0, feito = false, avisado = ''; J.camera = 'jogador'; ctl.definir(true);
  M.mover = dt => {
    jog.yaw -= ctl.olharX + (ctl.x || 0) * dt * 1.6; jog.pit = Math.max(-.6, Math.min(.5, jog.pit - ctl.olharY)); const mexe = Math.abs(ctl.olharX) + Math.abs(ctl.x || 0) > .002; ctl.olharX = ctl.olharY = 0; jog.vx = jog.vz = 0; if (feito) return;
    const [visto, perto] = Object.entries(RUMO).map(([n, a]) => [n, Math.cos(jog.yaw - a)]).sort((a, b) => b[1] - a[1])[0]; total += dt; tempo = visto === q.lado && perto > .93 ? tempo + dt : Math.max(0, tempo - dt * 2); ui.medidor(q.nome, tempo / .9, 'cena');
    fixo = mexe || visto === q.lado ? 0 : fixo + dt; if (fixo > 3.2 && avisado !== visto) { avisado = visto; fixo = 0; contar([errou.replace('{lado}', visto), q.pedir]); } if (total > 11) J.alvo = { x: vara.x - Math.sin(RUMO[q.lado]) * 9, z: vara.z - Math.cos(RUMO[q.lado]) * 9, h: 2 };
    if (tempo > .9) { feito = true; fechar(); }
  };
  async function fechar() { ui.medidor(''); J.alvo = null; som.acerto(); ctl.definir(false); const l = camp.letras[q.lado], y = altura(vara.x, vara.z); l.position.set(vara.x - Math.sin(RUMO[q.lado]) * 2.2, y + 1.62, vara.z - Math.cos(RUMO[q.lado]) * 2.2); l.visible = true; await contar(q.certo); M.mover = null; ok(); }
});
