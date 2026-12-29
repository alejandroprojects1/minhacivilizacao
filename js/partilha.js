// Etapa 3 da Jornada 5: repartir a colheita, contar com os sinais do povo e descobrir por que uma moeda vale
import * as T from '../vendor/three.min.js';
import { altura, peca } from './mundo.js';
import { cesto, malha } from './parada.js';
import { couroNoChao } from './gente.js';
import { J, cena, mundo, voar, espera } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { circulos, bandeja, gesto, repetir, animar } from './nacena.js';
import { desenho } from './desenhos5.js';
import { clarao } from './claro.js';
import { sinalSvg, moedaEm, FEITAS } from './moeda.js';

const { el } = ui, V = (x, y, z) => new T.Vector3(x, y, z), largo = () => innerWidth >= innerHeight, noChao = (x, z, h = 0) => V(x, altura(x, z) + h, z), calma = t => t * t * (3 - 2 * t), pausa = ms => espera(J.suave ? 60 : ms);

// ---------- um pátio de terra batida, onde os cestos cabem. "O" é o centro, e "giro", para onde a câmera olha
function patio(O, giro) {
  const fx = Math.sin(giro), fz = Math.cos(giro), em = (l, p, h = 0) => { const x = O.x - fz * l + fx * p, z = O.z + fx * l + fz * p; return V(x, altura(x, z) + h, z); }, g = new T.Group(), modelo = malha(cesto([0, 0, 0], .17, ['#d9b24f', '#e2c163', '#c99f3f', '#d9b24f', '#e2c163'])), todos = []; cena.add(g); mundo.capinar(O.x, O.z, 4.2);
  return {
    em, g, todos, olhar: (l, p, h, foco, s = 1.1) => voar(em(l, p, h), em(...foco), s),
    novo(p) { const m = modelo.clone(); m.position.copy(p); m.rotation.y = todos.length * 1.3; g.add(m); todos.push(m); return m; },
    // o cesto voa até o lugar dele
    async mover(m, ate, ms = 380) { const de = m.position.clone(); await animar(ms, k => { m.position.lerpVectors(de, ate, calma(k)); m.position.y += .5 * Math.sin(k * 3.14); }); },
    fim() { cena.remove(g); g.traverse(m => m.geometry?.dispose()); }
  };
}
const MONTE = i => [((i % 6) - 2.5) * .37, -1.35 - Math.floor(i / 6) * .36];

// ---------- doze cestos, quatro destinos e um ano de seca
export async function repartirCestos(D, { contar, lugar, sombra, clima, aHora }) {
  const quem = 'Caçador', P = patio(...lugar), ids = Object.keys(D.destinos), on = ids.map((_, i) => largo() ? [(i - 1.5) * 1.62, .35] : [(i % 2 ? 1 : -1) * .84, i < 2 ? 0 : 2]), couros = malha(on.map(([l, p], i) => { const q = P.em(l, p, .035); return couroNoChao([q.x, q.y, q.z], .74, ['#b07a48', '#94623a', '#a5713f', '#8a5630'][i], i + 2); })); P.g.add(couros);
  const vaga = (i, n) => { const a = n * 2.4 + .6, d = .175 * Math.sqrt(n); return P.em(on[i][0] + Math.cos(a) * d, on[i][1] + Math.sin(a) * d, .05); }, C = Array.from({ length: D.total }, (_, i) => P.novo(P.em(...MONTE(i)))), monte = [...C], pilhas = ids.map(() => []), ordem = []; sombra(); await P.olhar(0, largo() ? -3.85 : -4.3, largo() ? 2.75 : 5.9, [0, largo() ? -.05 : .3, .1], 1.2);
  contar(D.fazer, quem); const icones = { comer: 'prato', semente: 'semente', reserva: 'reserva', troca: 'trocas' };
  await new Promise(ok => {
    const pede = bandeja([], () => {}, { texto: D.pede.replace('{n}', D.total) }), volta = el('button', D.voltar, 'vazio'), pronto = el('button', D.pronto, 'cheio'); pede.por(volta); pede.por(pronto);
    const R = circulos(ids.map((k, i) => { const q = P.em(...on[i], 1.3); return { id: k, p: [q.x, q.y, q.z], icone: desenho(icones[k], 34), rotulo: D.destinos[k].nome, aberto: true, classe: 'peca-b' }; }), id => { const i = ids.indexOf(id), m = monte.pop(); if (!m) return; som.colher(); pilhas[i].push(m); ordem.push(i); P.mover(m, vaga(i, pilhas[i].length - 1)).then(sombra); ver(); }, 130);
    const ver = () => { pede.texto(D.pede.replace('{n}', monte.length)); volta.disabled = !ordem.length; volta.hidden = !ordem.length; pronto.hidden = monte.length > 0; ids.forEach((k, i) => R.rotular(k, pilhas[i].length ? `${D.destinos[k].nome}: ${pilhas[i].length}` : D.destinos[k].nome)); }; ver();
    volta.onclick = () => { const i = ordem.pop(), m = pilhas[i].pop(); som.toque(); monte.push(m); P.mover(m, P.em(...MONTE(C.indexOf(m)))).then(sombra); ver(); };
    pronto.onclick = () => { const i = ids.findIndex((k, i) => pilhas[i].length < D.destinos[k].min); if (i >= 0) { som.erro(); return contar(D.destinos[ids[i]].falta, quem); } som.acerto(); R.fim(); pede.fim(); ok(); };
  });
  const v = Object.fromEntries(ids.map((k, i) => [k, pilhas[i].length])), r = v.reserva, reserva = pilhas[ids.indexOf('reserva')], some = C.filter(m => !reserva.includes(m)); animar(1500, k => some.forEach((m, i) => { m.scale.setScalar(Math.max(.01, 1 - Math.max(0, k * 1.6 - i * .05))); })); await contar(r >= 3 ? D.bom : D.semReserva, quem);
  // um ano depois, a chuva falha
  const anoRuim = []; await clarao(() => { clima(.12); aHora(1.05); some.forEach(m => { m.visible = false; }); for (let i = 0; i < D.colheitaSeca; i++) anoRuim.push(P.novo(vaga(0, i))); sombra(); }); let ha = D.colheitaSeca; const ver = () => ui.medidor(D.medidor, ha / D.precisa, ha < D.precisa ? 'cena fraco' : 'cena'); ver(); await contar(D.seca, quem);
  const por = async m => { som.colher(); await P.mover(m, vaga(0, ha)); ha++; ver(); sombra(); }, daReserva = Math.min(r, D.precisa - D.colheitaSeca); if (daReserva) await repetir(D.abrir, daReserva, () => por(reserva.pop())); const falta = D.precisa - ha; if (falta > 0) await repetir(D.pedir, falta, i => por(P.novo(P.em(largo() ? 5.5 : 2.6, .6 + i * .3))));
  som.acerto(); if (!falta) som.estrela(); await contar(falta ? D.ajuda : D.salvou, quem); ui.medidor(''); await clarao(() => { clima(.78); aHora(.9); P.fim(); sombra(); }); return { cestos: v, falta };
}

// ---------- o contador: os sinais mudam a cada cesto e, no décimo, um grupo é amarrado e muda de casa
export async function contarCestos(D, { contar, lugar, sombra }) {
  const quem = 'Caçador', P = patio(...lugar), placar = el('div', null, 'contador'), S = D.casas.map(n => { const x = el('div'), b = el('b'); x.append(b, el('span', n)); placar.append(x); return b; }), C = [], onde = n => n < 10 ? P.em((n % 5 - 2) * .46 + (largo() ? .5 : .2), Math.floor(n / 5) * .5 - .2) : P.em((n - 10) * .46 + .1, 0), por = (casa, d) => { S[casa].innerHTML = d === null ? '' : sinalSvg(J.numeros[d]); S[casa].classList.remove('muda'); void S[casa].offsetWidth; S[casa].classList.add('muda'); };
  document.body.append(placar); placar.setAttribute('role', 'status'); const dizerNumero = n => placar.setAttribute('aria-label', String(n)); por(1, 0); dizerNumero(0); await P.olhar(0, largo() ? -2.55 : -4.2, largo() ? 1.85 : 3.7, [0, 0, largo() ? .22 : .1], 1.1); contar(D.fazer, quem);
  const mais = async n => { som.conta(); const m = P.novo(P.em(3.2, .4)); C.push(m); await P.mover(m, onde(n - 1), 330); sombra(); if (n % 10) por(1, n % 10); dizerNumero(n); };
  await repetir(D.mais, 9, i => mais(i + 1)); await repetir(D.mais, 1, () => mais(10)); placar.classList.add('cheio-c'); contar(D.acabou, quem);
  await repetir(D.amarrar, 1, async () => {
    const c = P.em(largo() ? -1.75 : -1.05, .15), de = C.map(m => m.position.clone()), ate = C.map((_, i) => { const a = i * 2.4, d = .15 * Math.sqrt(i % 7), alto = i < 7 ? 0 : .27; return V(c.x + Math.cos(a) * d * (alto ? .6 : 1.35), c.y + alto, c.z + Math.sin(a) * d * (alto ? .6 : 1.35)); }); som.bater(); await animar(700, k => C.forEach((m, i) => { m.position.lerpVectors(de[i], ate[i], calma(k)); m.position.y += .3 * Math.sin(k * 3.14); })); const corda = malha([.14, .3].map((y, i) => peca(new T.TorusGeometry(.56 - i * .1, .025, 8, 34).rotateX(Math.PI / 2), '#8f5a2c', { p: [c.x, c.y + y, c.z], liso: true }))); P.g.add(corda); sombra(); som.acerto(); placar.classList.remove('cheio-c'); por(0, 1); por(1, 0);
  });
  await contar(D.zero, quem); await repetir(D.mais, D.ate - 10, i => mais(11 + i)); som.estrela(); await contar(D.fim, quem); placar.remove(); P.fim(); sombra();
}

// ---------- a feira: ninguém quer o pote, até que todos combinem aceitar uma mesma coisa
const DESEJO = { sal: 'sal', tecido: 'tecido', obsidiana: 'obsidiana' };
export async function oferecerPote(D, gente, { contar, falando }) {
  const pede = bandeja([], () => {}, { texto: D.pede }); contar(D.fazer); let volta;
  await new Promise(ok => { volta = circulos(gente.map(([n, p]) => ({ id: n, p, texto: '?', rotulo: '', sobe: 60 })), (id, R) => { const [fala, quer] = D.quer[id]; som.toque(); falando(id); R.rotular(id, '', desenho(DESEJO[quer], 34)); R.marcar(id, false, D.coisas[quer]); const ultima = !R.faltam(); contar(fala, id).then(() => { if (ultima) ok(); }); }); }); pede.fim(); falando(null);
  await contar(D.volta[0]); volta.fim(); await contar(D.volta[1]);
}
// três materiais, duas provas e uma escolha: nenhum é perfeito
export const provarMoeda = (D, contar) => new Promise(fim => ui.livre(c => {
  const g = el('div', null, 'provas-m'), b1 = el('button', D.bater, 'cheio'), b2 = el('button', D.procurar, 'cheio'), fila = el('div', null, 'botoes-p'), h = el('h2', D.provar), feito = [false, false]; contar(D.provar);
  const L = FEITAS.map(id => { const x = el('button', null, 'prova-m'), m = el('div', null, 'pilha-m'), t = el('div', null, 'notas-m'); m.append(moedaEm({ forma: 'redonda', face: [], feita: id }, largo() ? 88 : 76, { verso: 1, J })); x.disabled = true; x.dataset.f = id; x.append(m, el('b', D.feitas[id].nome), t); g.append(x); x.onclick = () => { som.acerto(); ui.calarLegenda(); ui.fecharPainel(); fim(id); }; return { id, x, m, t }; });
  const nota = (q, i) => { const s = el('span', D.provas[q.id][i], q.id === 'cobre' && !i ? 'bom' : 'ruim'); q.t.append(s); }, seguir = () => { if (!feito.every(Boolean)) return; h.textContent = D.escolher; L.forEach(q => { q.x.disabled = false; }); fila.remove(); contar(D.escolher); };
  b1.onclick = async () => { b1.disabled = true; som.bater(); L.forEach(q => q.x.classList.add('bate')); await pausa(420); som.lasca(); L.forEach((q, i) => { if (q.id === 'cobre') return; const c = q.m.firstChild, d = document.createElement('canvas'); d.width = c.width; d.height = c.height; d.style.cssText = c.style.cssText; d.className = 'moeda'; d.getContext('2d').drawImage(c, 0, 0); q.m.append(d); q.m.classList.add(q.id === 'barro' ? 'quebrou' : 'lascou'); }); L.forEach(q => nota(q, 0)); feito[0] = true; contar(D.bateu).then(seguir); };
  b2.onclick = async () => { b2.disabled = true; som.escovar(); for (const q of L) { const n = { barro: 5, concha: 4, cobre: 1 }[q.id], f = el('div', null, 'copias-m'); q.m.after(f); for (let i = 0; i < n; i++) { f.append(moedaEm({ forma: 'redonda', face: [], feita: q.id }, 24, { J })); som.toque(); await pausa(90); } nota(q, 1); } feito[1] = true; contar(D.achou).then(seguir); };
  fila.append(b1, b2); c.classList.add('com-provas'); c.append(h, g, fila);
}));
// a mesma moeda, antes e depois do acordo
export async function combinarValor(D, gente, { contar, falando }) {
  falando(gente[0][0]); await contar(D.bonita, gente[0][0]); falando(null); const pede = bandeja([], () => {}, { texto: D.pedeAcordo }); contar(D.acordo);
  await new Promise(ok => circulos(gente.map(([n, p]) => ({ id: n, p, icone: desenho('moeda', 34), classe: 'anel-b' })), (id, R) => { som.conta(); falando(id); R.marcar(id, true, D.aceito); if (!R.faltam()) { pede.fim(); setTimeout(() => { R.fim(); falando(null); ok(); }, J.suave ? 700 : 1100); } }));
  som.tambores(); await contar(D.valeu);
}

// ---------- doze porções, três casas: a dupla serve com o dedo e depois testa as três regras
const ALGUEM = {
  adulto: '<circle cx="12" cy="7" r="5.500"/><path d="M2 38V23q0-9 10-9t10 9v15z"/>', crianca: '<circle cx="12" cy="17" r="4.800"/><path d="M4 38v-7q0-7.500 8-7.500t8 7.500v7z"/>', idoso: '<circle cx="10" cy="10" r="5.200"/><path d="M1 38V26q0-9.500 9-9.500 7 0 8.500 6.500V38z"/><path d="M22 38V21q0-3-3-3" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'
}, figura = t => `<svg viewBox="0 0 24 40" class="alguem ${t}" fill="currentColor" aria-hidden="true">${ALGUEM[t]}</svg>`, VAGO = '<svg viewBox="0 0 24 40" class="alguem" aria-hidden="true"></svg>', tigela = cheia => `<svg viewBox="0 0 26 18" class="tigela${cheia ? ' cheia' : ''}" aria-hidden="true">${cheia ? '<path d="M4 8q2-6 9-6t9 6z" fill="#f3d28a"/><path d="M1 8h24q-1 9-9 9h-6q-8 0-9-9z" fill="#e0803c"/>' : '<path d="M2 8h22q-1 8-8 8h-6q-7 0-8-8z" fill="none" stroke="#ffb48a" stroke-width="2" stroke-dasharray="3.500 3"/>'}</svg>`;
export const servirCasas = (R, contar) => new Promise(fim => ui.livre(c => {
  const total = 12, casas = el('div', null, 'casas-r'), h = el('h2', R.servir), baixo = el('div', null, 'baixo-r'), resto = el('div', null, 'resto-r'), volta = el('button', R.voltar, 'vazio'), v = R.casas.map(() => 0), ordem = []; let servindo = true, foi = null; resto.setAttribute('role', 'status'); contar(R.servir);
  const C = R.casas.map((gente, i) => { const d = el('button', null, 'casa-r'); d.onclick = () => { if (!servindo) return; if (ordem.length >= total) return; som.colher(); v[i]++; ordem.push(i); ver(i); if (ordem.length === total) acabou(); }; casas.append(d); return d; });
  // só a tigela que acabou de chegar se mexe
  const ver = (mexeu = -1) => { R.casas.forEach((gente, i) => { if (mexeu >= 0 && mexeu !== i) return; const n = v[i], f = el('div', null, 'fila-r'), dif = n - gente.length, x = el('b', dif < 0 ? servindo ? '' : `${R.falta} ${-dif}` : dif ? `${R.sobra} ${dif}` : R.todos, dif < 0 ? 'falta' : 'sim'); let q = 0; for (let k = 0; k < Math.max(n, gente.length); k++) { const e = el('span'), cheia = k < n; e.innerHTML = (gente[k] ? figura(gente[k]) : VAGO) + tigela(cheia); if (cheia && (mexeu < 0 || k === n - 1)) e.style.setProperty('--e', `${mexeu < 0 ? q++ * 70 : 0}ms`); else e.classList.add('quieta'); f.append(e); } C[i].replaceChildren(el('strong', `${R.casa} ${i + 1}`), f, x); C[i].setAttribute('aria-label', `${R.casa} ${i + 1}: ${gente.map(p => R.pessoas[p]).join(', ')}. ${n} de ${gente.length} ${R.restam.toLowerCase()}`); }); resto.innerHTML = tigela(true).repeat(total - ordem.length); resto.prepend(el('span', `${R.restam}: ${total - ordem.length}`)); volta.disabled = !ordem.length; };
  volta.onclick = () => { const i = ordem.pop(); if (i === undefined) return; som.toque(); v[i]--; ver(i); };
  const acabou = async () => { servindo = false; volta.remove(); casas.classList.add('servida'); ver(); som.acerto(); await pausa(1500); h.textContent = R.pergunta; contar(R.pedir); const g = el('div', null, 'opcoes tres'), b = el('button', `0 de ${R.opcoes.length}`, 'cheio'), vistas = new Set(); b.disabled = true; R.opcoes.forEach((o, i) => { const x = el('button', o.nome); x.setAttribute('aria-pressed', false); x.onclick = () => { som.colher(); foi = i; vistas.add(i); [...g.children].forEach(y => y.setAttribute('aria-pressed', y === x)); o.partes.forEach((n, k) => { v[k] = n; }); ver(); contar(o.texto); const falta = vistas.size < R.opcoes.length; b.disabled = falta; b.textContent = falta ? `${vistas.size} de ${R.opcoes.length}` : R.botao; }; g.append(x); }); b.onclick = () => { som.acerto(); ui.calarLegenda(); ui.fecharPainel(); fim(foi); }; baixo.replaceChildren(g, b); g.firstChild.focus({ preventScroll: true }); };
  baixo.append(resto, volta); c.classList.add('com-casas'); c.append(h, casas, baixo); ver();
}));
