// O leão no capim: enquanto ele anda, a dupla junta material; quando ele levanta a cabeça e olha, é preciso parar.
// Se ele vê a dupla, o caçador grita e o leão recua. Só um feixe cai no susto: ninguém perde.
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { mancha } from './texturas.js';
import { J, jog, ctl, cena, controle, olharPara, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';

const volta = a => Math.atan2(Math.sin(a), Math.cos(a)), lim = (x, a, b) => Math.max(a, Math.min(b, x));
// põe o leão no mundo, com uma sombra que anda com ele
export function porLeao(leao) {
  const g = leao.corpo; g.scale.setScalar(1.12); g.traverse(o => { o.frustumCulled = false; }); cena.add(g); const s = new T.Mesh(new T.PlaneGeometry(1.5, 2.7).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mancha('0,0,0'), color: '#120806', transparent: true, opacity: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); s.renderOrder = 2; cena.add(s);
  return Object.assign(leao, { em(x, z, giro) { const y = altura(x, z); g.position.set(x, y, z); g.rotation.y = giro; s.position.set(x, y + .05, z); s.rotation.y = giro; }, mostrar(v) { g.visible = s.visible = v; }, x: () => g.position.x, z: () => g.position.z, giro: () => g.rotation.y, para(x, z) { return Math.atan2(x - g.position.x, z - g.position.z); } });
}

// ronda: por onde ele passa. aoVer(): chamado quando ele descobre a dupla
export function criarEspreita({ leao, ronda, textos, aoVer }) {
  let est = 'anda', t = 4.5, alvo = 1, alarme = 0, bate = 0, giro = Math.PI / 2, x = ronda[0][0], z = ronda[0][1], vel = 0, avisou = 0;
  const E = { ativa: true, vistos: 0, estado: () => est, tempo: v => { t = v; }, parar() { E.ativa = false; ui.medidor(''); leao.olhar = leao.olharAlto = 0; },
    quadro(dt, tempo) {
      if (!E.ativa) return; const d = Math.hypot(jog.x - x, jog.z - z), perto = d < 27, passo = Math.hypot(jog.vx, jog.vz), mira = lim(volta(leao.para(jog.x, jog.z) - giro), -1.25, 1.25); vel = 0;
      if (est === 'susto') { leao.em(x, z, giro); leao.atualizar(dt, tempo, 0); return; }
      if (est === 'anda') {
        const [ax, az] = ronda[alvo], g = Math.atan2(ax - x, az - z), dg = volta(g - giro); giro += lim(dg, -1.3 * dt, 1.3 * dt); vel = Math.abs(dg) > .8 ? .5 : .95; x += Math.sin(giro) * vel * dt; z += Math.cos(giro) * vel * dt; if (Math.hypot(ax - x, az - z) < 1.1) alvo = (alvo + 1) % ronda.length;
        leao.jeito = 'andar'; leao.olhar = 0; leao.olharAlto = -.12; alarme = Math.max(0, alarme - dt * .22); if ((t -= dt) < 0 && perto && ctl.ativo) { est = 'atento'; t = 1; som.alerta(); leao.jeito = 'parado'; } else if (perto && ctl.ativo && d < 5.2) { est = 'atento'; t = .7; som.alerta(); }
      } else {
        leao.jeito = 'parado'; leao.olhar = mira; leao.olharAlto = .22; if (Math.abs(volta(leao.para(jog.x, jog.z) - giro)) > 1.1) giro += Math.sign(volta(leao.para(jog.x, jog.z) - giro)) * dt * .9; t -= dt; if ((bate -= dt) < 0) { bate = est === 'olha' ? .62 : .8; som.coracao(); }
        if (est === 'atento') { if (t < 0) { est = 'olha'; t = 1.9 + Math.random() * 1.1; avisou = .3; } }
        else { avisou -= dt; if (passo > .55 && avisou < 0) alarme += dt * (.5 + passo * .2); if (alarme >= 1) return ver(); if (t < 0) { est = 'anda'; t = 3.4 + Math.random() * 2; } }
      }
      leao.em(x, z, giro); leao.atualizar(dt, tempo, vel); if (!ctl.ativo) return; perto ? ui.medidor({ anda: textos.anda, atento: textos.atento, olha: textos.parado }[est], alarme, { anda: 'livre', atento: 'atento', olha: 'parado' }[est]) : ui.medidor('');
    } };
  // ele descobriu a dupla: rugido, investida curta e o grito do caçador
  async function ver() {
    est = 'susto'; alarme = 0; E.vistos++; ui.medidor(''); controle(false); leao.jeito = 'parado'; leao.olhar = 0; giro = leao.para(jog.x, jog.z); leao.rugir(1.5); som.rugido(1); await olharPara(x, altura(x, z) + .8, z, 380); await espera(500);
    const d = Math.hypot(jog.x - x, jog.z - z), vai = Math.max(0, Math.min(5, d - 5.5)), x0 = x, z0 = z, t0 = performance.now(); aoVer(); leao.jeito = 'galope'; await new Promise(ok => { const s = () => { const k = Math.min(1, (performance.now() - t0) / 800); x = x0 + Math.sin(giro) * vai * k; z = z0 + Math.cos(giro) * vai * k; k < 1 ? requestAnimationFrame(s) : ok(); }; s(); }); leao.jeito = 'parado'; await espera(1100);
    alvo = ronda.map((p, i) => [Math.hypot(p[0] - jog.x, p[1] - jog.z), i]).sort((a, b) => b[0] - a[0])[0][1]; est = 'anda'; t = 5.5; controle(true);
  }
  leao.em(x, z, giro); leao.mostrar(true); return E;
}
