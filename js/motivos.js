// Etapa 1 da Jornada 3: a dupla cava por água, procura os últimos frutos, reparte uma cabaça e, no conselho, pesa os motivos para ficar ou partir.
// O buraco e a balança também servem à Jornada 4
import * as T from '../vendor/three.min.js';
import { altura, bola, peca, pedraGeo } from './mundo.js';
import { mancha } from './texturas.js';
import { malha } from './parada.js';
import { J, cam, cena, mundo, voar, espera, golpear } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { circulos, barraDoTempo, gesto, animar } from './nacena.js';
const { el } = ui, V = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight;
// a câmera vai para um ponto ao lado do sinal; com o celular em pé, ela se afasta
const ir = (o, [a, b, c], [d, e, f], s = 1.2) => { const alvo = V(o.x + d, altura(o.x, o.z) + e, o.z + f), p = V(o.x + a, altura(o.x + a, o.z + c) + b, o.z + c); if (!largo()) p.lerp(alvo, -.32); return voar(p, alvo, s); };

// ---------- a lagoa: cavar, achar só barro e puxar o tempo para ver a água ir embora
export function criarBuraco(o, { cores = ['#7a5136', '#8d6242', '#694429'], cor = '#2c180e', pedras = false } = {}) {
  const g = new T.Group(), y = altura(o.x, o.z), T0 = { tex: 'terra', liso: true }; g.position.set(o.x, y, o.z);
  const L = []; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .62 + (i % 4) * .07; L.push(bola([Math.cos(a) * r, .03 + (i % 3) * .035, Math.sin(a) * r], .12 + (i % 3) * .035, cores[i % 3], [1.2, .7, 1], 0, T0)); }
  // na terra rasa, a pedra aparece logo
  if (pedras) for (let i = 0; i < 9; i++) { const a = i * 2.4 + .5, r = i < 5 ? .1 + i * .09 : .78 + (i % 3) * .06; L.push(peca(pedraGeo(i % 5 + 1, 0), ['#b5a794', '#8d7f71', '#cabba6'][i % 3], { p: [Math.cos(a) * r, .05 + (i > 4 ? .06 : 0), Math.sin(a) * r], s: [.17, .09, .13], r: [0, i, 0], tex: 'rocha', liso: true })); }
  const monte = malha(L), fundo = new T.Mesh(new T.CircleGeometry(.66, 36).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ color: cor, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })), parede = new T.Mesh(new T.CircleGeometry(.7, 36).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: mancha('0,0,0', .4), transparent: true, opacity: .75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5 }));
  const agua = new T.Mesh(new T.CircleGeometry(.34, 30).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: '#6b5137', roughness: .08, metalness: .1, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 })); [fundo, parede, agua].forEach((m, i) => { m.position.y = .035 + i * .004; m.renderOrder = 2 + i; });
  g.add(monte, fundo, parede, agua); g.scale.set(.01, .01, .01); cena.add(g); return { g, agua, fim() { cena.remove(g); g.traverse(m => { m.geometry?.dispose(); }); } };
}
export async function cavar(o, d, { contar, memoria }) {
  const B = criarBuraco(o), N = 5; let n = 0; await ir(o, [1.25, 1.8, 1.95], [0, .05, .1]); contar(d.fazer);
  await new Promise(ok => { let livre = true; const b = gesto(d.botao, async () => { if (!livre || n >= N) return; livre = false; n++; golpear(); som.bater(); som.escovar(); const de = B.g.scale.x, ate = .35 + .65 * n / N; await animar(260, t => { const k = de + (ate - de) * t; B.g.scale.set(k, .4 + .6 * k, k); }); livre = true; if (n >= N) { b.fim(); ok(); } }); });
  som.agua(); animar(900, t => { B.agua.material.opacity = .92 * t; ui.medidor(d.medidor, .12 * t, 'cena fraco'); }); await contar(d.achou); ui.medidor('');
  // o tempo anda para trás: a lagoa enche, e a terra fica verde
  const tempo = { v: 1 }; document.body.classList.add('memoria'); memoria.mostrar('lagoa', { ...o, tempo }); som.estrela(); await ir(o, [7.4, 4.6, 6.6], [0, -.2, -.4], 1.4); contar(d.puxar);
  const b = barraDoTempo({ de: d.de, ate: d.ate, valor: 1, pedir: d.puxar, aoMudar: v => { tempo.v = v; mundo.estacao((1 - v) * .9, 0); B.g.visible = v > .55; } }); await b.chegar(v => v < .06); som.acerto(); await contar(d.cheia); b.pedir(d.voltar); contar(d.voltar); await b.chegar(v => v > .95); b.fim(); mundo.estacao(0, 0); B.g.visible = true; await contar(d.fim);
  memoria.tirar(); document.body.classList.remove('memoria');
}

// ---------- os arbustos: galho por galho, sobra um fruto
const GALHOS = [[-.62, .62, .62, 'vazio'], [.55, .5, 1, 'fruto'], [-1.75, .5, 2.2, 'vazio'], [.3, 1.5, .1, 'alto'], [1.5, .72, 1.5, 'vazio']];
export async function procurarFrutos(o, d, { contar, memoria }) {
  const y = altura(o.x, o.z), fruto = new T.Mesh(new T.SphereGeometry(.075, 14, 10), new T.MeshStandardMaterial({ color: '#b2321c', roughness: .45 })), P = GALHOS.map(([a, h, b]) => V(o.x + a, altura(o.x + a, o.z + b) + h, o.z + b)); fruto.visible = false; cena.add(fruto);
  await ir(o, [-2.3, 1.75, 4.5], [.1, .72, .6]); contar(d.fazer);
  await new Promise(ok => { circulos(P.map((p, i) => ({ id: String(i), p: p.toArray() })), (id, R) => {
    const t = GALHOS[+id][3]; if (t === 'fruto') { som.colher(); R.marcar(id, true, d.fruto); fruto.position.copy(P[+id]); fruto.visible = true; animar(900, k => { fruto.scale.setScalar(1 + k); fruto.position.lerpVectors(P[+id], cam.localToWorld(V(0, -.28, -1.1)), k * k); }).then(() => espera(500)).then(() => { fruto.visible = false; }); } else { som.escovar(); R.marcar(id, false, d[t]); }
    if (!R.faltam()) setTimeout(() => { R.fim(); ok(); }, 1100);
  }); });
  await contar(d.achou); document.body.classList.add('memoria'); som.estrela(); memoria.mostrar('arbustos', o); await contar(d.fim); await espera(600); memoria.tirar(); document.body.classList.remove('memoria'); cena.remove(fruto); fruto.geometry.dispose(); fruto.material.dispose();
}

// ---------- os abrigos: a mesma cabaça para pouca e para muita gente
export async function repartir(o, d, { contar, memoria }) {
  const CABE = 6, roda = { gente: 0, bebeu: 0, onde: [] }, gota = new T.Sprite(new T.SpriteMaterial({ map: mancha('255,255,255'), color: '#bfe6ff', transparent: true, depthWrite: false, blending: T.AdditiveBlending })); gota.scale.setScalar(.3); gota.visible = false; gota.renderOrder = 7; cena.add(gota);
  document.body.classList.add('memoria'); memoria.mostrar('abrigos', { ...o, roda }); som.estrela(); await ir(o, [-7.4, 3.1, 2.4], [-.6, .7, -.9]);
  for (const [gente, fala, fim] of [[4, d.antes, d.sobrou], [11, d.hoje, d.fim]]) {
    roda.bebeu = 0; roda.gente = gente; ui.medidor(d.medidor, 1, 'cena'); await espera(500); contar(fala); const vezes = Math.min(CABE, gente); let n = 0;
    await new Promise(ok => { let livre = true; const b = gesto(d.botao, async () => {
      if (!livre || n >= vezes) return; livre = false; n++; som.agua(); const de = cam.localToWorld(V(0, -.4, -1.2)), ate = roda.onde[n - 1].clone().add(V(0, 1.25, 0)); gota.visible = true; ui.medidor(d.medidor, 1 - n / CABE, n >= CABE ? 'cena fraco' : 'cena'); await animar(300, t => { gota.position.lerpVectors(de, ate, t); gota.position.y += .8 * t * (1 - t); }); gota.visible = false; roda.bebeu = n; livre = true; if (n >= vezes) { b.fim(); setTimeout(ok, 500); }
    }); }); gente > CABE ? som.erro() : som.acerto(); await contar(fim);
  }
  ui.medidor(''); memoria.tirar(); document.body.classList.remove('memoria'); cena.remove(gota); gota.material.dispose();
}

// ---------- o conselho: cada motivo é uma pedra na balança
const IC = { casa: '<path d="M4 20L16 6l12 14M8 17v10h16V17" />', medo: '<path d="M16 6v13M16 25v1"/>', agua: '<path d="M16 5q9 11 9 16a9 8 0 0 1-18 0q0-5 9-16z"/>', comida: '<circle cx="11" cy="20" r="5"/><circle cx="21" cy="20" r="5"/><path d="M11 15q1-8 9-10M21 15q-2-5-1-10"/>', gente: '<circle cx="9" cy="11" r="3.500"/><circle cx="23" cy="11" r="3.500"/><circle cx="16" cy="9" r="4"/><path d="M4 25q0-8 5-8M28 25q0-8-5-8M9 27q0-11 7-11t7 11"/>', olho: '<path d="M3 16q13-15 26 0-13 15-26 0z"/><circle cx="16" cy="16" r="4"/>', trabalho: '<path d="M7 27L21 8M14 4q10 0 14 9l-6 2q-3-5-8-6z"/>', doenca: '<path d="M10 4q-5 8-3 15 2 9 9 9t9-9q2-7-3-15M12 17q4-4 8 0M12 22q4-4 8 0"/>' };
const COR = ['#c98a5a', '#7fb3a6'], NOMES = ['ficar', 'partir'];
export const icone = nome => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[nome]}</svg>`;
// os pratos descem com o peso: a inclinação segue a diferença entre os dois lados. Cada pedra é um desenho; as que estão em "maior" crescem
function desenhar(sv, lados, nomes = NOMES, { maior = [], g = null } = {}) {
  const f = lados[nomes[0]].length, q = lados[nomes[1]].length; g ??= Math.max(-13, Math.min(13, (q - f) * 6.5)); const r = g * Math.PI / 180, prato = (l, x, n) => { const s = n ? 1 : -1, X = x + s * 88 * (Math.cos(r) - 1), Y = 34 + s * 88 * Math.sin(r); return `<g class="prato" style="transform:translate(${X}px,${Y}px)"><path d="M0 0L-30 44H30z" fill="none" stroke="#e3c08a" stroke-width="2"/><path d="M-37 44h74q-6 15-37 15t-37-15z" fill="#7a4a2c" stroke="#e3c08a" stroke-width="2"/>${lados[l].map((ic, i) => `<g transform="translate(${(i % 2) * 28 - (lados[l].length > 1 ? 14 : 0)} ${31 - Math.floor(i / 2) * 25})${maior[n] === ic ? ' scale(1.35)' : ''}"><circle r="13" fill="${maior[n] === ic ? '#ffd35c' : COR[n]}" stroke="#2a0e10" stroke-width="1.500"/><g transform="translate(-9.600 -9.600) scale(.6)" fill="none" stroke="#2a0e10" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round">${IC[ic]}</g></g>`).join('')}</g>`; };
  sv.innerHTML = `<svg viewBox="0 0 280 132" aria-hidden="true"><path d="M140 34v84M112 122h56" stroke="#a5713f" stroke-width="7" stroke-linecap="round"/><g class="trave-c" style="transform:rotate(${g}deg)"><path d="M52 34h176" stroke="#e3c08a" stroke-width="6" stroke-linecap="round"/></g><circle cx="140" cy="34" r="6" fill="#f3b65c"/>${prato(nomes[0], 52, 0)}${prato(nomes[1], 228, 1)}</svg>`;
}
// "chegar" leva a câmera até quem fala. Uma fala pode ter os dois lados; "depois" continua a cena com a balança cheia
export async function pesarMotivos(d, { contar, chegar, depois = null }) {
  const nomes = d.lados || NOMES, raiz = el('div', null, 'pesar'), sv = el('div'), bs = nomes.map((l, i) => { const b = el('button', d[l]); b.dataset.lado = l; b.dataset.cor = i; return b; }), p = el('p', d.ouvir), lados = { [nomes[0]]: [], [nomes[1]]: [] }, ver = o => desenhar(sv, lados, nomes, o); let erros = 0, avisou = false, virou = false; raiz.append(p, bs[0], sv, bs[1]); ver(); document.body.append(raiz);
  for (const f of d.falas) {
    bs.forEach(b => { b.disabled = true; }); await chegar(f.quem); contar(f.diz, f.quem); const faltam = [].concat(f.lado);
    while (faltam.length) {
      bs.forEach(b => { b.disabled = !faltam.includes(b.dataset.lado) && faltam.length < [].concat(f.lado).length; }); let foi = '';
      await new Promise(ok => bs.forEach(b => { b.onclick = () => { if (faltam.includes(b.dataset.lado)) { bs.forEach(x => { x.onclick = null; }); foi = b.dataset.lado; return ok(); } erros++; som.erro(); b.classList.remove('nao'); void b.offsetWidth; b.classList.add('nao'); contar(d.errou).then(ok => ok && contar(f.diz, f.quem)); }; }));
      ui.calarLegenda(); bs.forEach(b => { b.disabled = true; }); som.bater(); faltam.splice(faltam.indexOf(foi), 1); lados[foi].push(f.icone); ver(); await espera(J.suave ? 200 : 800); if (faltam.length) contar(d.outro);
    }
    if (d.nao && lados[nomes[1]].length === 1 && !avisou) { avisou = true; await contar(d.nao); } if (d.virou && lados[nomes[1]].length > lados[nomes[0]].length && !virou) { virou = true; som.acerto(); await contar(d.virou); }
  }
  p.hidden = true; await contar(d.fim); if (depois) await depois({ raiz, p, bs, ver }); raiz.remove(); return erros;
}
