// Gestos sobre o cenário, sem abrir painel: círculos para tocar na paisagem, a barra que puxa o tempo com o dedo e os três passos do olhar
import * as T from '../vendor/three.min.js';
import { cam, J } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
const { el } = ui, pt = new T.Vector3();
export const animar = (ms, f) => new Promise(ok => { const t0 = performance.now(), q = () => { const t = Math.min(1, (performance.now() - t0) / (J.suave ? 1 : ms)); f(t); t < 1 ? requestAnimationFrame(q) : ok(); }; q(); });

// círculos presos a pontos do cenário. Cada um: { id, p: [x, y, z], texto: o que aparece no círculo, rotulo: o nome que ele ganha , classe: outro jeito de mostrar }
export function circulos(lista, aoTocar, baixo = 120) {
  const raiz = el('div', null, 'na-cena'); let vivo = true;
  const B = lista.map((c, i) => { const b = el('button', null, 'pista-b'), s = el('span', c.rotulo && c.aberto ? c.rotulo : ''); if (c.icone) b.innerHTML = c.icone; else b.append(c.texto ?? '?'); b.append(s); b.setAttribute('aria-label', c.aberto ? c.rotulo : `Lugar ${i + 1}`); b.dataset.id = c.id; if (c.classe) b.classList.add(c.classe); b.onclick = () => { if (!b.disabled) aoTocar(c.id, R); }; raiz.append(b); return { c, b, s }; });
  const R = { raiz,
    // certo: acende e mostra o nome; errado: fica apagado, e só ganha nome se ele for dado
    marcar(id, certo, nome = certo && B.find(x => x.c.id === id).c.rotulo) { const q = B.find(x => x.c.id === id); q.b.disabled = true; q.b.classList.add(certo ? 'achada' : 'fora'); if (certo && !q.c.icone) q.b.firstChild.textContent = '✓'; if (nome) { q.s.textContent = nome; q.b.setAttribute('aria-label', nome); } else if (nome === '') q.b.classList.add('some'); },
    // troca o nome ou o desenho de um círculo que continua valendo
    rotular(id, nome, icone) { const q = B.find(x => x.c.id === id); q.s.textContent = nome; q.b.setAttribute('aria-label', nome || q.c.rotulo); if (icone) q.b.replaceChildren(document.createRange().createContextualFragment(icone), q.s); },
    travar(v) { raiz.classList.toggle('travada', v); }, fim() { vivo = false; raiz.remove(); }, faltam: () => B.filter(x => !x.b.disabled).length
  };
  document.body.append(raiz); const larguras = new Map(), letreiro = b => { const t = b.lastChild.textContent; if (!t) return 0; if (!larguras.has(t)) larguras.set(t, b.lastChild.offsetWidth); return larguras.get(t); };
  const seguir = () => {
    if (!vivo) return; const w = innerWidth, h = innerHeight;
    const P = B.map(({ c, b }) => { pt.set(...c.p).project(cam); let x = (pt.x * .5 + .5) * w, y = (-pt.y * .5 + .5) * h - (c.sobe || 0); if (pt.z > 1) { x = w - x; y = h * .5; } const beira = Math.max(54, letreiro(b) / 2 + 8); return { b, x: Math.max(beira, Math.min(w - beira, x)), y: Math.max(92, Math.min(h - baixo, y)) }; });
    // dois círculos nunca ficam um sobre o outro, nem os nomes deles, nem o nome de um sobre o desenho do outro: afastam-se de lado ou na vertical, o que exigir menos
    P.sort((a, b) => a.x - b.x); for (let v = 0; v < 6; v++) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (const nomes of [false, true]) { const a = P[i], b = P[j], na = nomes && letreiro(a.b), nb = nomes && letreiro(b.b); if (nomes && !(na && nb)) continue; const dy = Math.abs(b.y - a.y), fx = ((nomes ? (na + nb) / 2 + 6 : dy > 6 ? Math.max(72, letreiro((a.y < b.y ? a : b).b) / 2 + 32) : 72) - Math.abs(b.x - a.x)) / 2, fy = ((nomes ? 30 : a.b.lastChild.textContent || b.b.lastChild.textContent ? 80 : 62) - Math.abs(b.y - a.y)) / 2; if (fx <= 0 || fy <= 0) continue; if (fx <= fy) { const k = b.x < a.x ? -1 : 1; a.x = Math.max(40, Math.min(w - 40, a.x - fx * k)); b.x = Math.max(40, Math.min(w - 40, b.x + fx * k)); } else { const k = b.y < a.y ? -1 : 1; a.y -= fy * k; b.y += fy * k; } } P.forEach(({ b, x, y }) => { b.style.transform = `translate(${x - 26}px,${y - 26}px)`; });
    requestAnimationFrame(seguir);
  }; seguir(); return R;
}
// espera a dupla tocar no círculo certo. Quem erra ouve por quê e tenta outro
export const acharNaCena = (lista, dizer) => new Promise(ok => {
  let ocupado = false; circulos(lista, async (id, R) => { const c = lista.find(x => x.id === id); if (ocupado) return; if (c.certo) { ocupado = true; som.acerto(); R.marcar(id, true); await dizer(c.diz); R.fim(); ok(); } else { som.erro(); R.marcar(id, false); dizer(c.diz); } });
});
// espera a dupla tocar em todos; cada um diz o que é
export const tocarTodos = (lista, aoAchar, pede = '') => new Promise(ok => { const pedido = pede && bandeja([], () => {}, { texto: pede }); circulos(lista, (id, R) => { som.colher(); R.marcar(id, true); aoAchar(id); if (!R.faltam()) { if (pedido) pedido.fim(); setTimeout(() => { R.fim(); ok(); }, 900); } }); });

// a barra do tempo: "de" e "ate" são os nomes das pontas; aoMudar recebe de 0 a 1, no máximo uma vez por quadro
export function barraDoTempo({ de, ate, valor = 1, pedir = '', aoMudar }) {
  const raiz = el('div', null, 'tempo-b'), li = el('label', null, 'linha-t'), fx = el('input'), p = el('p', pedir), esperas = []; let v = valor, pede = false; fx.type = 'range'; fx.min = 0; fx.max = 1000; fx.value = valor * 1000; fx.setAttribute('aria-label', `Tempo: de ${de} até ${ate}`); li.append(el('span', de), fx, el('span', ate)); raiz.append(p, li); document.body.append(raiz); fx.focus({ preventScroll: true });
  const mudar = () => { pede = false; aoMudar?.(v); for (let i = esperas.length - 1; i >= 0; i--) if (esperas[i][0](v)) esperas.splice(i, 1)[0][1](); };
  fx.oninput = () => { v = fx.value / 1000; li.classList.add('usada'); if (!pede) { pede = true; requestAnimationFrame(mudar); } };
  return {
    pedir(t) { p.textContent = t; li.classList.remove('usada'); }, valor: () => v, chegar: cond => new Promise(ok => { if (cond(v)) ok(); else esperas.push([cond, ok]); }),
    fim() { esperas.length = 0; raiz.remove(); }
  };
}

// os três passos diante de cada marca: ver, como e por quê. O passo de agora fica aceso no canto da tela
let faixa = null;
export function passoDoOlhar(nomes, n) { faixa?.remove(); faixa = null; if (n === null) return; faixa = ui.passosDoOlhar(nomes, n); faixa.id = 'olhar-t'; document.body.append(faixa); }
// um botão grande, para um gesto que se repete
export function gesto(texto, aoTocar) { const b = el('button', texto, 'cheio gesto-b'); b.onclick = () => aoTocar(); document.body.append(b); b.focus({ preventScroll: true }); return { fim() { b.remove(); }, texto(t) { b.textContent = t; } }; }
// o mesmo gesto, tantas vezes; cada toque só vale quando o anterior terminou
export const repetir = (texto, vezes, fazer) => new Promise(ok => { let livre = true, n = 0; const b = gesto(texto, async () => { if (!livre || n >= vezes) return; livre = false; await fazer(n++); livre = true; if (n >= vezes) { b.fim(); ok(); } }); });
// uma fileira de botões com desenho, embaixo da tela: gestos, objetos e escolhas. Cada item: { id, icone, nome }
export function bandeja(itens, aoTocar, { texto = '' } = {}) {
  const raiz = el('div', null, 'bandeja'), p = el('p', texto), g = el('div'); p.hidden = !texto;
  const B = new Map(itens.map(({ id, icone, nome }) => { const b = el('button'); b.innerHTML = icone; b.append(el('span', nome)); b.dataset.id = id; b.onclick = () => { if (!raiz.classList.contains('travada')) aoTocar(id, R); }; g.append(b); return [id, b]; }));
  const R = { raiz, errar(id) { const b = B.get(id); b.classList.remove('nao'); void b.offsetWidth; b.classList.add('nao'); }, usar(id) { const b = B.get(id); b.disabled = true; b.classList.add('foi'); }, riscar(id) { const b = B.get(id); b.disabled = true; b.classList.add('fora'); }, travar(v) { raiz.classList.toggle('travada', v); }, texto(t) { p.textContent = t; p.hidden = !t; }, esconder(v) { raiz.hidden = v; }, marcar(id) { B.forEach((b, k) => b.setAttribute('aria-pressed', k === id)); }, por(b) { g.append(b); }, fim() { raiz.remove(); } };
  raiz.append(p, g); document.body.append(raiz); return R;
}
// escolher com calma: um toque mostra a opção no cenário, e o botão confirma. "aoVer" pode mudar a cena a cada toque
export const escolherComCalma = (itens, { texto = '', botao = 'Escolher este', aoVer = null } = {}) => new Promise(ok => {
  let foi = null; const b = el('button', botao, 'cheio confirma'), R = bandeja(itens, id => { if (foi === id) return; foi = id; som.toque(); R.marcar(id); b.hidden = false; aoVer?.(id); }, { texto }); b.hidden = true; b.onclick = () => { som.acerto(); R.fim(); ok(foi); }; R.marcar(null); R.por(b);
});

// uma pergunta escrita embaixo da tela, enquanto a dupla procura a resposta no cenário; quem erra ouve por quê
export async function perguntarNaCena(texto, lista, dizer) { const p = bandeja([], () => {}, { texto }); dizer(texto); await acharNaCena(lista, dizer); p.fim(); }

// bolinhas presas ao cenário, que a dupla puxa com o dedo ou com as setas. Cada uma corre por uma linha reta:
// { id, nome, de(): ponto em que o valor é zero, dir(): quanto ela anda quando o valor aumenta 1, valor, min, max, passo, rotulo(v): o que fica escrito ao lado }
export function puxadores(lista, { aoMudar = null, aoSoltar = null } = {}) {
  const raiz = el('div', null, 'na-cena moldar'), a = new T.Vector3(), naTela = v => { v.project(cam); return [(v.x * .5 + .5) * innerWidth, (-v.y * .5 + .5) * innerHeight]; }; let vivo = true;
  const em = (c, v) => naTela(a.copy(c.dir()).multiplyScalar(v).add(c.de())), H = lista.map(q => {
    const c = { min: 0, max: 1, ...q }, b = el('button', null, 'alca'), n = el('span'); b.append(n); b.dataset.k = c.id; b.setAttribute('role', 'slider'); b.setAttribute('aria-label', c.nome); b.setAttribute('aria-valuemin', c.min); b.setAttribute('aria-valuemax', c.max); const h = { c, b, n, v: c.valor };
    const mostrar = () => { const t = c.rotulo ? c.rotulo(h.v) : c.nome; n.textContent = t; b.setAttribute('aria-valuenow', +h.v.toFixed(2)); b.setAttribute('aria-valuetext', t); }; h.por = v => { h.v = v; mostrar(); }; mostrar();
    const mudar = v => { v = Math.max(c.min, Math.min(c.max, v)); if (Math.abs(v - h.v) < 1e-4) return; h.por(v); b.classList.add('usada'); b.classList.remove('pede'); aoMudar?.(c.id, v); };
    b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); const [x, y] = em(c, h.v); h.dx = x - e.clientX; h.dy = y - e.clientY; b.classList.add('puxa'); };
    // acha, na linha da bolinha, o ponto mais perto do dedo
    b.onpointermove = e => { if (!b.classList.contains('puxa')) return; let v = h.v; const px = e.clientX + h.dx, py = e.clientY + h.dy, d = (c.max - c.min) / 40; for (let i = 0; i < 4; i++) { const [x, y] = em(c, v), [x2, y2] = em(c, v + d), tx = (x2 - x) / d, ty = (y2 - y) / d, m = tx * tx + ty * ty; if (m < 1) break; v = Math.max(c.min, Math.min(c.max, v + ((px - x) * tx + (py - y) * ty) / m)); } mudar(v); };
    b.onpointerup = b.onpointercancel = () => { if (!b.classList.contains('puxa')) return; b.classList.remove('puxa'); aoSoltar?.(c.id, h.v); };
    b.onkeydown = e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.code]; if (!k) return; e.preventDefault(); mudar(h.v + k * (c.passo || (c.max - c.min) / 12)); }; b.onkeyup = e => { if (/^Arrow/.test(e.code)) aoSoltar?.(c.id, h.v); }; raiz.append(b); return h;
  }); document.body.append(raiz);
  (function seguir() { if (!vivo) return; const w = innerWidth, t = innerHeight; H.forEach(({ b, c, v }) => { const [x, y] = em(c, v), [x2, y2] = em(c, v + (c.max - c.min) / 40), px = Math.max(30, Math.min(w - 30, x)), py = Math.max(96, Math.min(t - 40, y)); b.style.transform = `translate(${px - 26}px,${py - 26}px)`; b.style.setProperty('--g', Math.atan2(y2 - y, x2 - x) * 57.3 + 'deg'); b.classList.toggle('esq', px > w - 190); }); requestAnimationFrame(seguir); })();
  return { raiz, pede(id) { H.forEach(h => h.b.classList.toggle('pede', h.c.id === id)); }, travar(v) { raiz.classList.toggle('travada', v); }, valor: id => H.find(h => h.c.id === id).v, por(id, v) { H.find(h => h.c.id === id).por(v); }, fim() { vivo = false; raiz.remove(); } };
}
