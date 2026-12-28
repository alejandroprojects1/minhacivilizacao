// Etapa 3 da Jornada 2: a dupla puxa o tempo da seca às chuvas, vê o mesmo lugar mudar e escolhe onde armar o abrigo
import * as T from '../vendor/three.min.js';
import { altura, rioZ } from './mundo.js';
import { criarAbrigo } from './gente.js';
import { J, cena, mundo, voar, espera, render, lente } from './motor.js';
import { animar } from './refazer.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { circulos, tocarTodos, barraDoTempo } from './nacena.js';

const no = (x, z, h = .6) => [x, altura(x, z) + h, z];
// o que se toca em cada estação e os três lugares para o abrigo
const PONTOS = [[4, -1, rioZ(4) + 5], no(9.6, 7.4, 1.2), no(1.2, -1.2, 1.4), no(-3.4, rioZ(-3.4) + 10.4, .4)], LUGARES = { beira: [5.2, rioZ(5.2) + 10], longe: [13.4, 19], alto: [17.4, -1.4] };
// lagoas rasas que só existem na época das chuvas: a água entra onde o chão é mais baixo
const POCAS = [[-1.5, 11.5, 3.4], [19, 6.5, 3.6]];
function criarPocas() { const L = POCAS.map(([x, z, r]) => { const m = new T.Mesh(new T.CircleGeometry(r, 40).rotateX(-Math.PI / 2), mundo.rio.material); m.position.set(x, 0, z); m.visible = false; m.userData.y = altura(x, z); cena.add(m); return m; }); return { encher(k) { L.forEach(m => { m.visible = k > .3; m.position.y = m.userData.y - .35 + .42 * k; }); }, fim() { L.forEach(m => { cena.remove(m); m.geometry.dispose(); }); } }; }
// "clima" vem do roteiro: { mudar(k, f, ja), cheia(v) }, com k de 0 (seca) a 1 (chuvas), f a força da chuva e v a altura da cheia
export async function viverAsEstacoes({ textos, falas, contar, clima }) {
  const largo = innerWidth >= innerHeight, V = largo ? [new T.Vector3(-9.5, 9.2, 13.5), new T.Vector3(7, -2.4, -4)] : [new T.Vector3(-23, 21, 25), new T.Vector3(8, -1, -1)]; const pocas = criarPocas(); document.body.classList.add('agindo'); lente.alvo = lente.ax = lente.ay = 0; await voar(...V, 1.8);
  const olhar = async k => { let ult = null; await tocarTodos(textos.linhas.map(([nome], i) => ({ id: String(i), p: PONTOS[i], rotulo: nome })), i => { ult = contar(textos.linhas[+i][k + 1] + '.'); }); await ult; };
  contar(falas.estacoes); await olhar(0);
  // no meio do caminho chove muito; no fim, a chuva passa e o verde fica
  contar(falas.puxar); const b = barraDoTempo({ de: textos.seca, ate: textos.chuva, valor: 0, pedir: falas.puxar, aoMudar: v => { clima.mudar(v, Math.max(0, Math.sin(v * Math.PI)) ** .7, true); pocas.encher(v); } }); await b.chegar(v => v > .97); b.fim(); clima.mudar(1, .12); som.acerto(); contar(falas.mudou); await olhar(1);
  // antes da chuva: escolher o lugar e ver a cheia chegar
  clima.mudar(0, 0); pocas.encher(0); await contar(falas.armar); let ok = false; const fora = [];
  while (!ok) {
    const id = await new Promise(f => { const C = circulos(Object.keys(LUGARES).filter(i => !fora.includes(i)).map(i => ({ id: i, p: no(...LUGARES[i], 1) })), i => { C.fim(); f(i); }); }), [x, z] = LUGARES[id], a = criarAbrigo(); a.position.set(x, altura(x, z) - .05, z); a.rotation.y = 2.4; cena.add(a); mundo.capinar(x, z, 2.6); som.bater(); await animar(900, t => { a.userData.erguer(t * a.userData.duracao); render.shadowMap.needsUpdate = true; });
    ok = id === 'alto'; const perto = new T.Vector3(x, altura(x, z), z).add(V[0].clone().sub(new T.Vector3(x, 0, z)).setY(0).normalize().multiplyScalar(largo ? 9 : 13)); perto.y = altura(x, z) + (largo ? 4.2 : 6.5); await voar(perto, new T.Vector3(x, altura(x, z) + .5, z).add(new T.Vector3(0, 0, id === 'longe' ? 0 : -1.5)), 1.4);
    clima.mudar(1, 1); await espera(J.suave ? 200 : 1500); await animar(2600, t => { clima.cheia(t); if (id === 'beira' && t > .55) { const q = (t - .55) / .45; a.position.y = altura(x, z) - .05 - q * .5; a.rotation.z = q * .5; a.position.x = x + q * 1.4; } }); ok ? som.acerto() : som.erro(); clima.mudar(1, .25); await contar(textos.lugares[id]);
    if (!ok) { fora.push(id); cena.remove(a); clima.cheia(0); clima.mudar(0, 0); await voar(...V, 1.2); } else { await contar(falas.rumo); cena.remove(a); clima.cheia(0); }
  }
  pocas.fim(); document.body.classList.remove('agindo'); return fora.length;
}
