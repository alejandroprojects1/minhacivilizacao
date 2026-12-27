// O começo da Jornada 1: a chuva está apagando o fogo, e a dupla corre para salvá-lo.
// O fogo enfraquece, mas nunca se apaga de vez: ninguém perde.
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { material3d } from './gente.js';
import { mancha } from './texturas.js';
import { noRitmo } from './ritmo.js';
import { M, J, jog, cam, cena, mundo, acoes, golpear, olharPara, controle, espera, render } from './motor.js';
import { som, definirChuva } from './som.js';
import { ui } from './interface.js';

export const LENHA_SECA = { x: 8.9, z: 13.1 }, PALHA_SECA = { x: -5.1, z: 3.6 };
let parte = '', vigor = .62, piso = .3;
export const chover = f => { mundo.chover(f); definirChuva(f); };

// fumaça: uma coluna que sobe da fogueira. "alto" é a altura dela; serve de guia para quem está longe
export function criarFumaca(alto = 16, n = 11) {
  const g = new T.Group(), mapa = mancha('225,214,204'), L = Array.from({ length: n }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mapa, transparent: true, depthWrite: false, color: '#d8cdc4' })); s.userData.f = i / n; g.add(s); return s; }); g.position.y = altura(0, 0) + .5; g.visible = false; cena.add(g);
  g.userData.quadro = t => { if (!g.visible) return; for (const s of L) { const k = (s.userData.f + t * .055) % 1; s.position.set(Math.sin(k * 7 + s.userData.f * 9) * k * 1.1 + k * k * alto * .22, k * alto, Math.cos(k * 5) * k * .7); s.scale.setScalar(.5 + k * alto * .26); s.material.opacity = .34 * Math.min(1, k * 7) * (1 - k); } };
  return g;
}

// o que a dupla leva nos braços
const nosBracos = tipo => { const o = material3d(tipo); o.userData.anel.visible = false; o.children[0].castShadow = false; o.scale.setScalar(tipo === 'galho' ? .5 : .42); o.position.set(0, tipo === 'galho' ? -.5 : -.62, -.85); o.rotation.set(.25, .2, 0); cam.add(o); return o; };
const chegou = (onde, r, texto) => new Promise(ok => { const a = { ...onde, r, prior: true, texto, fazer: () => { acoes.splice(acoes.indexOf(a), 1); ok(); } }; acoes.push(a); });

export function quadroDaChuva(dt) {
  if (!parte) return; vigor = Math.max(piso, vigor - dt * .026); M.camp.fogueira.vigor += (vigor - M.camp.fogueira.vigor) * (1 - Math.exp(-dt * 5)); ui.medidor(J.nomeDoFogo, vigor, 'cena' + (vigor < .42 ? ' fraco' : ''));
}

// textos: o bloco "acaoFogo"; falas: as frases do ancião; dizer(texto) mostra uma legenda
export async function salvarOFogo(textos, falas, dizer) {
  J.nomeDoFogo = textos.nome; vigor = .62; piso = .3; const monte = []; for (const [tipo, p, n] of [['galho', LENHA_SECA, 1], ['capim', PALHA_SECA, 1]]) for (let i = 0; i < n; i++) { const o = material3d(tipo); o.position.set(p.x, altura(p.x, p.z), p.z); o.rotation.y = 1.1; cena.add(o); monte.push(o); } render.shadowMap.needsUpdate = true; monte[1].userData.anel.visible = false;
  const buscar = async (nome, i, onde, tipo, sobe) => {
    parte = nome; monte[i].userData.anel.visible = true; J.alvo = { ...onde, h: 1 }; ui.objetivo(textos[nome], '', textos.etapa); await chegou(onde, 2.7, textos.pegar); som.colher(); golpear(); cena.remove(monte[i]); render.shadowMap.needsUpdate = true; const o = nosBracos(tipo);
    J.alvo = { x: 0, z: 0, h: 1.2 }; ui.objetivo(textos.por); await chegou({ x: 0, z: 0 }, 2.9, textos.botao); cam.remove(o); som.lenha(); vigor = Math.min(.8, vigor + sobe); piso = Math.max(piso, .36);
  };
  await buscar('lenha', 0, LENHA_SECA, 'galho', .16); dizer(falas.palha); await buscar('palha', 1, PALHA_SECA, 'capim', .18);
  // soprar a brasa, perto do chão
  parte = 'soprar'; J.alvo = null; ui.objetivo(''); controle(false); piso = .3; vigor = .34; dizer(falas.brasa); const d = Math.hypot(jog.x, jog.z) || 1, k = 1.75 / d; J.sentado = true; Object.assign(jog, { x: jog.x * k, z: jog.z * k, vx: 0, vz: 0 }); await olharPara(0, altura(0, 0) + .35, 0, 500);
  document.body.classList.add('agindo');
  await noRitmo({ nome: textos.ritmo.nome, textos: textos.ritmo, meta: 4, tempo: 1050, suave: J.suave, aoQuadro: () => {}, aoAvancar: q => { som.assoprar(); piso = .34 + q * .56; vigor = piso + .1; } });
  parte = ''; ui.medidor(''); document.body.classList.remove('agindo'); som.lenha(); som.tambores(); J.sentado = false;
  // o fogo cresce, e a chuva vai embora
  const f0 = M.camp.fogueira.vigor, t0 = performance.now(); await new Promise(ok => { const s = () => { const q = Math.min(1, (performance.now() - t0) / 2600), e = q * q * (3 - 2 * q); M.camp.fogueira.vigor = f0 + (1 - f0) * Math.min(1, e * 1.6); M.camp.brilho = 1 + .9 * Math.sin(Math.min(1, q * 1.1) * Math.PI); chover(.95 * (1 - e)); q < 1 ? requestAnimationFrame(s) : ok(); }; s(); });
  M.camp.brilho = 1; M.camp.fogueira.vigor = 1; chover(0); await espera(200);
}
