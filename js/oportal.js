// Etapa 4 da Jornada 6: o portal puxado pelas três medidas, provado por quem passa, e as quatro paradas postas em ordem no caminho
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { J, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { animar, puxadores, gesto, bandeja, escolherComCalma } from './nacena.js';
import { GROSSURA } from './visita.js';
import { bomPortal } from './paineis6.js';
import { desenho6 } from './desenhos6.js';

const V = (x, y, z) => new T.Vector3(x, y, z), pausa = ms => espera(J.suave ? 60 : ms), metros = v => v.toFixed(1).replace('.', ','), calma = t => t * t * (3 - 2 * t);
const medidaZ = g => { for (let i = 1; i < 5; i++) if (g <= GROSSURA[i + 1]) return i + (g - GROSSURA[i]) / (GROSSURA[i + 1] - GROSSURA[i]); return 5; };

// três medidas, três bolinhas. Cada teste mostra o que acontece com uma medida ruim
export async function puxarPortal(Q, { contar, camp, refazer, sombra, passo, zlado }) {
  const E = camp.entrada, f = { x: 1.4, y: 1, z: 1 }, y0 = altura(E.x, E.z), p = () => camp.portal; refazer(f); let pede = false; const mudar = () => { if (pede) return; pede = true; requestAnimationFrame(() => { pede = false; refazer(f); sombra(); }); };
  const H = puxadores([
    { id: 'x', nome: Q.eixos.x, de: () => V(E.x - E.dx * p().fundo / 2, y0 + .95, E.z + zlado * p().esp / 2), dir: () => V(0, 0, zlado / 2), valor: .9 + .5 * f.x, min: 1.4, max: 3.4, rotulo: v => `${Q.eixos.x}: ${Q.medida.replace('{m}', metros(v))}` },
    { id: 'y', nome: Q.eixos.y, de: () => V(E.x - E.dx * p().fundo / 2, y0 + .16, E.z - zlado * .15), dir: () => V(0, 1, 0), valor: 1.1 + .5 * f.y, min: 1.6, max: 3.6, rotulo: v => `${Q.eixos.y}: ${Q.medida.replace('{m}', metros(v))}` },
    { id: 'z', nome: Q.eixos.z, de: () => V(E.x, y0 + .4, E.z - zlado * (p().vao / 2 + p().esp / 2)), dir: () => V(-E.dx / 2, 0, 0), valor: GROSSURA[1], min: GROSSURA[1], max: 2, passo: .16, rotulo: v => `${Q.eixos.z}: ${Q.medida.replace('{m}', metros(v))}` }
  ], { aoMudar(k, v) { f[k] = k === 'x' ? (v - .9) / .5 : k === 'y' ? (v - 1.1) / .5 : medidaZ(v); som.escovar(); mudar(); } }); contar(Q.pede);
  const treme = async (eixo, forca, ms) => { const g = p().g; await animar(ms, k => { g.rotation[eixo] = forca * Math.sin(k * 26) * (1 - k); }); g.rotation[eixo] = 0; }, inteiro = () => ({ x: Math.round(f.x), y: Math.round(f.y), z: Math.round(f.z) });
  for (;;) {
    await new Promise(ok => { const b = gesto(Q.testar, () => { b.fim(); ok(); }); }); ui.calarLegenda(); H.travar(true); H.raiz.hidden = true; const r = bomPortal(inteiro()), k = ['x', 'y', 'z'].find(q => r[q] !== null);
    // duas pessoas passam lado a lado; depois, vem o vento
    if (k === 'x') { await passo.vir(); if (!r.x) { som.bater(); treme('x', .03, 500); await passo.bater(); } else { som.tropeco(); await treme('z', .045, 1100); } } else if (k === 'y') { await passo.vir(); if (!r.y) { som.bater(); treme('z', .035, 500); await passo.bater(); } else { som.voz(); await passo.olhar(); } } else { await passo.passar(); som.assoprar(); if (k) await treme('z', r.z ? .012 : .24, 1700); else await treme('z', .006, 900); }
    if (!k) break; som.erro(); H.raiz.hidden = false; H.pede(k); await contar(Q.ruim[k][r[k]]); passo.voltar(); H.travar(false);
  }
  H.fim(); const n = inteiro(); refazer(n); sombra(); som.acerto(); som.tambores(); await contar(Q.certo); passo.sair(); return n;
}
export const escolherMaterial = (Q, refazer, contar) => { contar(Q.pede); return escolherComCalma(Object.entries(Q.opcoes).map(([id, nome]) => ({ id, nome, icone: desenho6(id) })), { texto: Q.pede, botao: Q.botao, aoVer: q => { som.bater(); refazer(q); } }); };

// ---------- as paradas: a dupla escolhe a imagem que vem agora, e ela se ergue no lugar
export async function porParadasEmOrdem(Q, { contar, nomes, imagens, ordem, erguer, ir }) {
  const mini = id => { const c = document.createElement('canvas'), g = c.getContext('2d'), im = imagens[id], w = im?.naturalWidth || im?.width || 1, h = im?.naturalHeight || im?.height || 1, e = Math.max(176 / w, 120 / h); c.width = 176; c.height = 120; if (im) g.drawImage(im, (176 - w * e) / 2, (120 - h * e) / 2, w * e, h * e); return `<img src="${c.toDataURL('image/jpeg', .8)}" alt="" width="88" height="60">`; };
  const itens = ordem.map(id => [Math.random(), { id, nome: nomes[id].nome, icone: mini(id) }]).sort((a, b) => a[0] - b[0]).map(x => x[1]); let n = 0; await ir(0); contar(Q.pede[0]);
  await new Promise(ok => { let livre = true; const R = bandeja(itens, async id => {
    if (!livre) return; if (id !== ordem[n]) { som.erro(); R.errar(id); return contar(Q.errou); } livre = false; som.conta(); ui.calarLegenda(); R.usar(id); R.esconder(true); const g = erguer(n + 1); for (let i = 0; i < 3; i++) setTimeout(som.bater, i * 190); await animar(700, k => g.scale.set(1, Math.max(.01, calma(k)), 1)); som.acerto(); await pausa(700);
    if (++n === ordem.length) { R.fim(); return ok(); } await ir(n); R.texto(Q.pede[n]); R.esconder(false); contar(Q.pede[n]); livre = true;
  }, { texto: Q.pede[0] }); R.raiz.classList.add('com-fotos'); }); som.tambores(); await contar(Q.certo);
}
