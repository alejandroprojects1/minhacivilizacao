// Etapa 1 da Jornada 2: a dupla volta no tempo, vê a marca sumir e a refaz com as próprias mãos.
// Como ela foi feita, a dupla descobre fazendo; por que está ali, tocando na paisagem.
import * as T from '../vendor/three.min.js';
import { altura, rioZ, suave } from './mundo.js';
import { PASSOS_TRILHA, noCaminho, compr } from './marcas.js';
import { M, J, jog, cam, cena, mundo, acoes, voar, controle, espera, golpear, olharPara } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { acharNaCena, tocarTodos, barraDoTempo, passoDoOlhar, gesto } from './nacena.js';
import { passosDoOlhar } from './conteudo2.js';

const largo = () => innerWidth >= innerHeight, TAM = compr(PASSOS_TRILHA);
export const animar = (ms, f) => new Promise(ok => { const t0 = performance.now(), q = () => { const t = Math.min(1, (performance.now() - t0) / (J.suave ? 1 : ms)); f(t); t < 1 ? requestAnimationFrame(q) : ok(); }; q(); });
const calma = t => t * t * (3 - 2 * t);
// de onde se vê cada marca: de perto, para olhar; de longe, para refazer; e a vista que mostra o motivo dela. Com o celular em pé, a câmera se afasta
const VISTA = {
  fogueira: { perto: [-1.5, 1.75, 1.75], alvo: [0, .05, .05], longe: [-4.6, 2.5, 3.6], foco: [0, .55, 0], motivo: [1.6, 4.4, 6.6], olhar: [.6, -1, -9] },
  trilha: { perto: [-1.9, 1.95, 2.7], alvo: [-.05, 0, .1], longe: [-4.9, 2.7, 5.2], foco: [.1, .5, -.7], motivo: [-1.6, 3.3, 9.4], olhar: [-.6, -.6, -8] },
  conchas: { perto: [-1.1, 1.55, 2.7], alvo: [.1, .1, -.1], longe: [-3.4, 2, 4.3], foco: [.2, .6, -.6], motivo: [.8, 3.4, 7.6], olhar: [-2, .3, -7] }
};
const LUGARES = { rio: x => [x, -.7, rioZ(x) + 5], tronco: () => [5.6, altura(5.6, rioZ(5.6) + 10.4) + .4, rioZ(5.6) + 10.4], garcas: () => [-1.6, -.2, rioZ(-1.6) + 7.1], arvore: () => [6.8, 6.8, rioZ(6.8) - 14], conchas: () => [13, altura(13, -16.3) + .6, -16.3] };
const noLugar = (o, d) => new T.Vector3(o.x + d[0], altura(o.x + (d[1] > 1 ? d[0] : 0), o.z + (d[1] > 1 ? d[2] : 0)) + d[1], o.z + d[2]), pt = new T.Vector3();
const ir = (o, de, para, s) => { const v = VISTA[o.id], p = noLugar(o, v[de]), a = noLugar(o, v[para]); if (!largo() && de !== 'perto') p.lerp(a, -.28); return voar(p, a, s); };

// ---------- como: cada marca tem o seu jeito de ser refeita
// uma casca clara voa da mão da dupla até o monte
function jogar(o) { const m = new T.Mesh(new T.SphereGeometry(.09, 10, 6), new T.MeshLambertMaterial({ color: '#f3e6cf' })), a = cam.localToWorld(new T.Vector3(.25, -.35, -.9)), b = new T.Vector3(o.x + (Math.random() - .5) * .9, altura(o.x, o.z) + .3, o.z + (Math.random() - .5) * .7); m.scale.y = .5; cena.add(m); animar(480, t => { m.position.lerpVectors(a, b, t); m.position.y += 1.1 * 4 * t * (1 - t) * .5; m.rotation.x = t * 9; }).then(() => { cena.remove(m); m.geometry.dispose(); m.material.dispose(); som.lasca(); }); }
// um dia inteiro passa depressa
const umDia = ms => animar(ms, t => { if (!J.suave) mundo.definirHora(J.hora = J.horaAlvo = HORA + .85 * Math.sin(t * Math.PI) ** 2); }).then(() => mundo.definirHora(J.hora = J.horaAlvo = HORA)); let HORA = .5;
const COMO = {
  async conchas(o, d, { memoria, contar }) {
    await ir(o, 'longe', 'foco', 1.2); memoria.mostrar('conchas', o); contar(d.fazer); const N = d.tempos.length; let n = 0;
    await new Promise(ok => { let livre = true; const b = gesto(d.botao, async () => { if (!livre || n >= N) return; livre = false; const de = n / N; n++; som.colher(); jogar(o); ui.medidor(d.tempos[n - 1], n / N, 'cena'); await Promise.all([umDia(760), espera(J.suave ? 80 : 420).then(() => animar(400, t => o.crescer(de + calma(t) / N)))]); o.crescer(n / N); livre = true; if (n >= N) { b.fim(); setTimeout(ok, 500); } }); });
    ui.medidor(''); som.acerto(); await contar(d.feito); memoria.tirar();
  },
  // a dupla leva água do rio até a fogueira antiga, e o caminho nasce debaixo dos pés dela
  async trilha(o, d, { memoria, contar, apontar }) {
    const [ax, az] = PASSOS_TRILHA.at(-1), [bx, bz] = PASSOS_TRILHA[0], noMeio = noCaminho(PASSOS_TRILHA, TAM * .62).slice(0, 2); memoria.mostrar('trilha', o); Object.assign(jog, { x: 11.3, z: -13.6, vx: 0, vz: 0, yaw: .15, pit: -.18 }); J.camera = 'jogador'; document.body.classList.remove('agindo'); passo = 0; levando = false; controle(true); contar(d.fazer);
    const chegar = (x, z, r, texto) => new Promise(ok => { const a = { x, z, r, prior: true, texto, fazer: () => { acoes.splice(acoes.indexOf(a), 1); ok(); } }; acoes.push(a); });
    J.alvo = { x: ax, z: az, h: .7 }; ui.objetivo(d.encham); await chegar(ax, az, 2.9, d.encher); golpear(); som.agua(); const ovo = cascaDeOvo(); levando = true; olharPara(noMeio[0], altura(...noMeio), noMeio[1], 900); andar = q => { if (q > passo) { passo = q; o.crescer(q); if (q > .42 && !dito) { dito = true; contar(d.meio); } } }; let dito = false;
    J.alvo = { x: bx, z: bz, h: .8 }; ui.objetivo(d.levar); await chegar(bx, bz, 2.6, d.deixar); levando = false; andar = null; cam.remove(ovo); som.agua(); J.alvo = null; ui.objetivo(''); controle(false); document.body.classList.add('agindo');
    const de = passo, indo = ir(o, 'motivo', 'olhar', 1.5); await animar(1100, t => o.crescer(de + (1 - de) * calma(t))); som.acerto(); await Promise.all([indo, contar(d.feito)]); memoria.tirar();   // os círculos só aparecem com a câmera parada
  },
  async fogueira(o, d, { memoria, contar }) {
    await ir(o, 'longe', 'foco', 1.2); o.noite = { n: 0, f: 0 }; memoria.mostrar('fogueira', o); contar(d.fazer); const N = 6; let ultima = -1;
    const b = barraDoTempo({ de: d.de, ate: d.ate, valor: 0, pedir: d.fazer, aoMudar: v => {
      const u = v * N, n = Math.min(N - 1, Math.floor(u)), q = u - n, f = .5 - .5 * Math.cos(Math.min(1, q) * Math.PI * 2); o.noite.n = n; o.noite.f = f; mundo.definirHora(J.hora = J.horaAlvo = HORA + (1.76 - HORA) * f); o.crescer((n + suave(.35, .95, q)) / N); if (n !== ultima && q > .3) { ultima = n; som.lenha(); }
    } }); await b.chegar(v => v > .985); b.fim(); o.crescer(1); o.noite.f = 0; mundo.definirHora(J.hora = J.horaAlvo = HORA); som.acerto(); await contar(d.feito); memoria.tirar(); delete o.noite;
  }
};
// a casca de ovo de avestruz, cheia de água, nas mãos da dupla
let passo = 0, levando = false, andar = null;
function cascaDeOvo() { const g = new T.Group(), m = new T.Mesh(new T.SphereGeometry(.105, 22, 16), new T.MeshLambertMaterial({ color: '#f1e4c8' })), t = new T.Mesh(new T.CylinderGeometry(.018, .022, .035, 10), new T.MeshLambertMaterial({ color: '#7a5638' })); m.scale.y = 1.2; t.position.y = .13; g.add(m, t); for (const y of [-.02, .02]) { const a = new T.Mesh(new T.TorusGeometry(.106, .003, 5, 30).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#6b3a1e' })); a.position.y = y; g.add(a); } const deitado = innerWidth >= innerHeight; g.position.set(deitado ? .16 : .07, deitado ? -.29 : -.4, -.64); g.scale.setScalar(deitado ? .72 : .6); g.rotation.set(.2, 0, .12); cam.add(g); return g; }
// quanto do caminho já foi andado, do rio (0) à fogueira (1)
export function quadroDaTrilha() { if (!levando || !andar) return; let d = 9, m = 0; for (let i = 0; i <= 40; i++) { const [x, z] = noCaminho(PASSOS_TRILHA, TAM * i / 40), q = Math.hypot(x - jog.x, z - jog.z); if (q < d) { d = q; m = i; } } if (d < 2.6) andar(1 - m / 40); }

// ---------- a marca inteira: ver, como e por quê
export async function lerMarca(o, d, ajuda) {
  const { contar } = ajuda; HORA = ajuda.hora; controle(false); ui.calarLegenda(); J.alvo = null; ui.objetivo(''); document.body.classList.add('agindo'); passoDoOlhar(passosDoOlhar, 0); await ir(o, 'perto', 'alvo', .9); await contar(d.ver);
  passoDoOlhar(passosDoOlhar, 1); document.body.classList.add('memoria'); som.estrela(); const fala = contar(d.antes); await animar(1700, t => o.crescer(1 - calma(t))); o.crescer(0); await fala;
  await COMO[o.id](o, d, ajuda); document.body.classList.remove('memoria');
  passoDoOlhar(passosDoOlhar, 2); await ir(o, 'motivo', 'olhar', 1.3); contar(d.motivo); const lista = Object.entries(d.lugares).map(([id, diz]) => ({ id, p: LUGARES[id](o.x + { conchas: 1, trilha: 3.6, fogueira: .4 }[o.id]), certo: id === 'rio', diz, rotulo: o.id === 'fogueira' ? diz : '' }));
  if (o.id === 'fogueira') { await tocarTodos(lista, () => {}); som.acerto(); await contar(d.fim); } else await acharNaCena(lista, contar);
  passoDoOlhar(passosDoOlhar, null); document.body.classList.remove('agindo');
}
