// Motor comum das jornadas: gráficos, movimento, câmera, conversas, perguntas e laço principal
import * as T from '../vendor/three.min.js';
import { prepararCenario } from './ambiente.js';
import { carga } from './pecas.js';
import { jornada } from './qual.js';
import { criarMundo, altura, distRio, NIVEL_AGUA, MAR } from './mundo.js';
import { maoComPedra, prepararGente } from './figuras.js';
import { criarControles } from './controles.js';
import { iniciarSom, pausarSom, ligarSom, som, ambiente } from './som.js';
import { temVoz, vozLigada, ligarVoz, prepararVoz, nomear } from './voz.js';
import { ui } from './interface.js';
import { falas } from './conteudo.js';

const { $, el } = ui; export const espera = ms => new Promise(r => setTimeout(r, ms));
// o que cada jornada informa ao motor: as pessoas do lugar e o que acontece a cada quadro
// "mover" e "camera" trocam, por um tempo, o jeito de andar e de olhar; "retrato" cuida da câmera na tela de abertura
export const M = { fogo: { x: 0, z: 0 }, mover: null, camera: null, retrato: null, camp: null, som: null, aoQuadro: () => {}, aoTocarObjetivo: () => {}, aoAbrirDiario: () => {}, aposDesenhar: () => {} };

// ---------- motor gráfico
export const toque = matchMedia('(pointer: coarse)').matches; document.body.classList.toggle('toque', toque);

export let render;
try { render = new T.WebGLRenderer({ canvas: $('#cena'), antialias: !toque || devicePixelRatio < 2, powerPreference: 'high-performance' }); }
catch { $('#titulo').hidden = true; $('#sem3d').hidden = false; throw new Error('WebGL indisponível'); }
export const cena = new T.Scene(), cam = new T.PerspectiveCamera(70, 1, .08, 520); cam.rotation.order = 'YXZ'; cena.add(cam);
render.shadowMap.enabled = true; render.shadowMap.autoUpdate = false; render.toneMapping = T.ACESFilmicToneMapping;
// céus, texturas e plantas chegam antes de a cena aparecer
{ const b = $('#comecar'); carga.aviso = k => { if (b.disabled) b.textContent = `Carregando… ${Math.round(k * 100)}%`; }; await Promise.all([prepararCenario({ frio: jornada === 3, bichos: jornada > 3 }), prepararGente(), prepararVoz()]); carga.aviso = null; }
export const mundo = criarMundo(cena, { leve: toque });
mundo.sol.castShadow = true;

// pedra lascada na mão, depois da escavação
export const mao = maoComPedra(); mao.position.set(.28, -.27, -.58); mao.visible = false; cam.add(mao);

// qualidade: começa boa e cai sozinha se o aparelho não acompanhar
const niveis = [{ px: 2, s: 1, c: 1 }, { px: 1.5, s: 1, c: 1 }, { px: 1.25, s: 1, c: .7 }, { px: 1, s: 1, c: .5 }, { px: .85, s: 0, c: .3 }, { px: .7, s: 0, c: .15 }];
let nivel = toque ? 1 : 0, auto = true, soma = 0, quadros = 0;
function aplicarNivel() {
  const n = niveis[nivel]; render.setPixelRatio(Math.min(devicePixelRatio, n.px)); mundo.capim.count = Math.floor(mundo.tufos * n.c);
  if (render.shadowMap.enabled !== !!n.s) { render.shadowMap.enabled = !!n.s; mundo.sol.castShadow = !!n.s; cena.traverse(o => { if (o.material) o.material.needsUpdate = true; }); }
  render.shadowMap.needsUpdate = true; tamanho();
}
function tamanho() { const w = innerWidth, h = innerHeight; render.setSize(w, h, false); cam.aspect = w / h; lente.base = w < h ? 78 : 66; lente.suja = true; mao.position.x = Math.min(.29, .07 + .12 * w / h); }
// de perto, a lente fecha no rosto do ancião e deixa espaço para o painel
export const lente = { base: 66, k: 0, alvo: 0, x: 0, y: 0, ax: 0, ay: 0, suja: true };
function focar(dt) {
  const q = J.suave ? 1 : 1 - Math.exp(-dt * 4.5), L = lente; if (!L.suja && Math.abs(L.k - L.alvo) + Math.abs(L.x - L.ax) + Math.abs(L.y - L.ay) < .0004) return; L.suja = false;
  L.k += (L.alvo - L.k) * q; L.x += (L.ax - L.x) * q; L.y += (L.ay - L.y) * q; const w = innerWidth, h = innerHeight; cam.fov = L.base + (36 - L.base) * L.k; Math.abs(L.x) + Math.abs(L.y) > .002 ? cam.setViewOffset(w, h, L.x * w, L.y * h, w, h) : cam.clearViewOffset(); cam.updateProjectionMatrix();
}
addEventListener('resize', tamanho); 
// ---------- estado
export const jog = { x: .55, y: 1.5, z: 4.1, yaw: 0, pit: -.06, olhos: .85, passo: 0, vx: 0, vz: 0 };
export const J = { etapa: 'titulo', povo: '', memoria: 0, territorio: 0, codigo: 0, album: [], selos: [], contas: [], vistos: [], salva: 'rio', mao: false, motivo: '', regiao: '', regiaoPorque: '', mito: null, simbolo: null, lugar: null, sentado: false, vistas: {}, noAlto: false, hora: 0, horaAlvo: 0, alvo: null, conversa: null, colhidos: { galho: 0, capim: 0 }, camera: 'jogador', suave: matchMedia('(prefers-reduced-motion: reduce)').matches };
export const ctl = criarControles($('#cena'), $('#manche'), $('#pino'));
mundo.definirHora(0); aplicarNivel();
export const v3 = new T.Vector3(), acoes = [];             // {x,z,r,texto,fazer,ativa}

let golpe = 0; export const golpear = () => { golpe = 1; };

// ---------- movimento
function mover(dt) {
  ctl.ler(dt);
  jog.yaw -= ctl.olharX; jog.pit = Math.max(-1.25, Math.min(1.1, jog.pit - ctl.olharY)); ctl.olharX = ctl.olharY = 0;
  // quem anda enxerga o caminho: se uma cena deixou a câmera parada em outro lugar, ela volta para a dupla
  if (ctl.ativo && J.camera === 'voo' && voo.t >= 1 && (ctl.x || ctl.z)) J.camera = 'jogador';
  const vel = ctl.correr ? 5 : 3.1, s = Math.sin(jog.yaw), c = Math.cos(jog.yaw), k = 1 - Math.exp(-dt * 11);
  jog.vx += ((ctl.x * c + ctl.z * s) * vel - jog.vx) * k; jog.vz += ((-ctl.x * s + ctl.z * c) * vel - jog.vz) * k;
  let nx = jog.x + jog.vx * dt, nz = jog.z + jog.vz * dt;
  for (const o of mundo.obstaculos) { const dx = nx - o.x, dz = nz - o.z, m = o.r + .32, d = Math.hypot(dx, dz); if (d < m && d > .001) { nx = o.x + dx / d * m; nz = o.z + dz / d * m; } }
  const raso = (x, z) => altura(x, z) > NIVEL_AGUA - .28 || distRio(x, z) > distRio(jog.x, jog.z);
  if (!raso(nx, nz)) { if (raso(nx, jog.z)) nz = jog.z; else if (raso(jog.x, nz)) nx = jog.x; else { nx = jog.x; nz = jog.z; } if (performance.now() - (J.avisoRio || 0) > 6000) { J.avisoRio = performance.now(); ui.aviso(MAR ? 'O mar é fundo demais para ir a pé.' : 'O rio é fundo demais para atravessar.'); } }
  const r = Math.hypot(nx, nz); if (r > 58) { nx *= 58 / r; nz *= 58 / r; if (performance.now() - (J.avisoLonge || 0) > 6000) { J.avisoLonge = performance.now(); ui.aviso('Seu grupo ficou para trás. É melhor voltar.'); } }
  const and = Math.hypot(nx - jog.x, nz - jog.z); jog.x = nx; jog.z = nz;
  const antes = Math.floor(jog.passo); jog.passo += and / .85; if (Math.floor(jog.passo) !== antes) som.passo();
  jog.olhos += ((J.sentado ? 1.05 : 1.56) - jog.olhos) * (1 - Math.exp(-dt * (J.etapa === 'titulo' ? 0 : 1.3)));
  jog.y = altura(jog.x, jog.z) + jog.olhos;
}
// vira a visão com calma para um ponto
export function olharPara(x, y, z, dur = 700) {
  const d0 = performance.now(), y0 = jog.yaw, p0 = jog.pit; let dy = Math.atan2(jog.x - x, jog.z - z) - y0; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const pf = Math.atan2(y - jog.y, Math.hypot(x - jog.x, z - jog.z));
  return new Promise(ok => { const f = () => { const t = Math.min(1, (performance.now() - d0) / dur), k = t * t * (3 - 2 * t); jog.yaw = y0 + dy * k; jog.pit = p0 + (pf - p0) * k; t < 1 ? requestAnimationFrame(f) : ok(); }; f(); });
}
// close no ancião: 'fala' deixa espaço embaixo; 'pergunta', ao lado (ou embaixo, com o celular em pé)
export function enquadrar(modo) { const pe = innerWidth < innerHeight; lente.alvo = 1; lente.ax = modo === 'pergunta' && !pe ? .23 : 0; lente.ay = modo === 'pergunta' ? (pe ? .25 : .02) : .11; }
export async function aproximar(modo = 'fala') {
  const g = M.camp.anciao, a = g.rotation.y - .2, y = g.position.y + g.userData.alturaOlhos, d = innerWidth < innerHeight ? 1.75 : 1.5, novo = J.perto !== true; J.conversa = g; J.perto = true; enquadrar(modo);
  if (novo) await voar(new T.Vector3(g.position.x + Math.sin(a) * d, y + .02, g.position.z + Math.cos(a) * d), new T.Vector3(g.position.x, y - .09, g.position.z), .9); else await espera(J.suave ? 0 : 350);
}
export async function afastar() {
  if (!J.perto) return; J.perto = false; lente.alvo = lente.ax = lente.ay = 0; const p = new T.Vector3(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z);
  await voar(p, p.clone().add(new T.Vector3(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), .6); J.camera = 'jogador';
}
export const dizer = linhas => ui.falar('Ancião', linhas, true);
ui.aoFalar = v => { if (M.camp) M.camp.fala = v; }; nomear(() => J.povo || '');
export const olharPessoa = g => { J.conversa = g; return olharPara(g.position.x, g.position.y + g.userData.alturaOlhos - .12, g.position.z); };

// ---------- marcador do objetivo e botão de ação
const marca = $('#marca'), btn = $('#acao'); let atual = null;
function marcador() {
  const a = J.alvo; if (!a || !ctl.ativo) { marca.hidden = true; return; }
  const d = Math.hypot(a.x - jog.x, a.z - jog.z); if (d < 2.6) { marca.hidden = true; return; }
  v3.set(a.x, altura(a.x, a.z) + (a.h ?? 1.6), a.z).project(cam); const atras = v3.z > 1, w = innerWidth, h = innerHeight; let x = (v3.x * .5 + .5) * w, y = (-v3.y * .5 + .5) * h;
  if (atras) { x = w - x; y = h * .6; x = x < w / 2 ? 0 : w; }
  const mx = a.nome ? 92 : 46, ob = $('#objetivo'), my = x < ob.offsetLeft + ob.offsetWidth + 70 ? ob.getBoundingClientRect().bottom + 48 : w < h ? 190 : 112, fora = x < mx || x > w - mx; x = Math.max(mx, Math.min(w - mx, x)); y = Math.max(my, Math.min(h * .72, y));
  marca.hidden = false; marca.style.transform = `translate(${x}px,${y}px)`; marca.classList.toggle('fora', fora); marca.classList.toggle('esq', x < w / 2); $('#marca b').textContent = (a.nome ? a.nome + ', ' : '') + Math.round(d) + ' m';
}
function acharAcao() {
  let m = null, md = 9; if (ctl.ativo) for (const a of acoes) { if (a.ativa && !a.ativa()) continue; const dx = a.x - jog.x, dz = a.z - jog.z, d = Math.hypot(dx, dz); if (d > a.r) continue; const fr = (-Math.sin(jog.yaw) * dx - Math.cos(jog.yaw) * dz) / (d || 1); if (fr < .35 && d > .9) continue; const nota = d - fr * 2.5 + ((typeof a.prior === 'function' ? a.prior() : a.prior) ? -3 : 0); if (nota < md) { md = nota; m = a; } }
  if (m !== atual) { atual = m; btn.hidden = !m; if (m) $('#acao span').textContent = typeof m.texto === 'function' ? m.texto() : m.texto; }
}
const agir = () => { if (atual && ctl.ativo) { const a = atual; som.toque(); a.fazer(a); } }; ctl.aoAgir = agir; btn.onclick = agir;
export const controle = v => { ctl.definir(v); $('#hud').classList.toggle('parado', !v); document.body.classList.toggle('ocupado', !v); if (!v) { btn.hidden = true; atual = null; } else J.conversa = null; };


// ---------- pontos, cartas e telas de passagem
export const premiar = (recurso, n) => { J[recurso] += n; ui.pontos({ [recurso]: J[recurso] }); };
export const guardarCarta = (...ids) => ids.forEach(i => { if (!J.album.includes(i)) J.album.push(i); });
// carta que não para o jogo: vai para o Diário, e a dupla lê no fim da etapa
export const achados = [], criarAchar = cartas => id => { if (!J.album.includes(id)) { guardarCarta(id); achados.push([id, cartas[id]]); } }, conta = d => { J.contas.push(d); som.conta(); };

export async function escuro(textos, meio) {
  const pr = $('#preto'), pt = $('#preto p'); pr.classList.remove('lento'); pr.classList.add('on'); await espera(900); await meio?.();
  for (const f of textos) { pt.textContent = f; pt.classList.add('on'); await espera(1100 + f.length * 42); pt.classList.remove('on'); await espera(600); }
  pr.classList.add('lento'); pr.classList.remove('on'); await espera(1500);
}
export function abrirSom() { iniciarSom(); if (toque) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}); }

// ---------- perguntas do ancião
// O ancião pergunta até a dupla juntar "total" acertos. As primeiras "fixas" vêm em ordem, e as outras entram se houver erro.
const RECURSO = ['memoria', 'territorio', 'codigo'], NOMES = ['História', 'Geografia', 'Inclusão Digital'], sorteio = l => l[Math.floor(Math.random() * l.length)];
export const reagir = certo => { M.camp.humor = certo ? 'feliz' : 'nao'; setTimeout(() => M.camp.humor = null, 2600); return sorteio(certo ? falas.acertou : falas.errou); };
export async function desafio(lista, fixas, total, disc) {
  const usar = [...lista.slice(0, fixas), ...lista.slice(fixas).sort(() => Math.random() - .5)]; let certas = 0, n = 0; await aproximar('pergunta');
  while (certas < total) {
    const q = usar[n++ % usar.length], ordem = q.opcoes.map((_, i) => i).sort(() => Math.random() - .5);
    await ui.perguntar({ sobre: `O ancião pergunta: ${NOMES[disc]}`, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), dica: q.dica, contas: () => J.contas }, i => {
      const certo = ordem[i] === q.certa; if (certo) { certas++; premiar(RECURSO[disc], 1); J.contas.push(disc); }
      return { certo, titulo: reagir(certo), texto: q.explicacao, botao: certo ? (certas < total ? 'Próxima pergunta' : 'Continuar') : usar.length > 1 ? 'Tentar outra pergunta' : 'Tentar de novo' };
    });
  }
}


// ---------- voo da câmera
export const voo = { p: new T.Vector3(), q: new T.Quaternion(), de: null, ate: null, t: 0, dur: 1, ini: 0 };
export function voar(pos, alvo, dur) { J.camera = 'voo'; voo.de = { p: cam.position.clone(), q: cam.quaternion.clone() }; const o = new T.Object3D(); const m = new T.Matrix4().lookAt(pos, alvo, new T.Vector3(0, 1, 0)); o.quaternion.setFromRotationMatrix(m); voo.ate = { p: pos.clone(), q: o.quaternion.clone() }; voo.t = 0; voo.ini = performance.now(); voo.dur = J.suave ? .01 : dur; return espera(voo.dur * 1000 + 60); }

// ---------- menu
let menuAberto = false;
$('#abre-album').onclick = () => { if (ctl.ativo) M.aoAbrirDiario(); };
// tocar no objetivo mostra em que etapa a dupla está e o que falta
$('#objetivo').onclick = () => { if (ctl.ativo) M.aoTocarObjetivo(); };
$('#abre-menu').onclick = () => {
  if (!ctl.ativo) return; controle(false); menuAberto = true;
  ui.livre(c => {
    c.append(el('h2', 'Pausa')); const g = el('div', null, 'ajustes');
    const linha = (rot, ops, val, faz) => { const f = el('fieldset'); f.append(el('legend', rot)); ops.forEach(([v, t]) => { const b = el('button', t); b.setAttribute('aria-pressed', v === val()); b.onclick = () => { faz(v); [...f.querySelectorAll('button')].forEach((x, i) => x.setAttribute('aria-pressed', ops[i][0] === val())); }; f.append(b); }); g.append(f); };
    linha('Som', [[true, 'Ligado'], [false, 'Desligado']], () => J.som !== false, v => { J.som = v; ligarSom(v); });
    if (temVoz()) linha('Voz nas falas', [[true, 'Ligada'], [false, 'Desligada']], vozLigada, ligarVoz);
    linha('Velocidade do olhar', [[.65, 'Lenta'], [1, 'Normal'], [1.5, 'Rápida']], () => ctl.sens, v => ctl.sens = v);
    linha('Gráficos', [['auto', 'Automático'], ['leve', 'Leves'], ['alto', 'Bonitos']], () => J.graf || 'auto', v => { J.graf = v; auto = v === 'auto'; if (v === 'leve') nivel = 4; if (v === 'alto') nivel = 0; aplicarNivel(); });
    linha('Movimento da câmera', [[false, 'Completo'], [true, 'Reduzido']], () => J.suave, v => J.suave = v);
    c.append(g); const b = el('button', 'Voltar ao jogo', 'cheio'); b.onclick = () => { menuAberto = false; ui.fecharPainel(); controle(true); }; c.append(b);
  });
};
addEventListener('keydown', e => { if (e.code === 'Escape') { if (menuAberto) $('#painel .corpo > .cheio')?.click(); else $('#abre-menu').click(); } });
document.addEventListener('visibilitychange', () => pausarSom(document.hidden));


// ---------- laço principal
let antes = performance.now(), tempo = 0; const alvoQ = new T.Quaternion(), pintura = document.querySelector('#pintura');
function quadro(agora) {
  requestAnimationFrame(quadro); if (document.hidden) { antes = agora; return; }
  const bruto = Math.max(0, agora - antes) / 1000, dt = Math.min(.05, bruto); antes = agora; tempo += dt;
  if (Math.abs(J.horaAlvo - J.hora) > .0005) { const passo = dt * .022; J.hora += Math.sign(J.horaAlvo - J.hora) * Math.min(passo, Math.abs(J.horaAlvo - J.hora)); mundo.definirHora(J.hora); }
  if (M.retrato && J.camera !== 'titulo') { M.retrato.fim(); M.retrato = null; }
  M.mover ? (ctl.ler(dt), M.mover(dt)) : mover(dt); focar(dt);
  if (M.retrato) M.retrato(dt, tempo);
  else if (J.camera === 'titulo') { cam.position.set(3.2 + Math.sin(tempo * .09) * .5, altura(3, 7) + 1.75, 7.2); cam.rotation.set(-.035, .3 + Math.sin(tempo * .07) * .05, 0); }
  else if (J.camera === 'jogador') { const b = J.suave ? 0 : Math.min(1, Math.hypot(jog.vx, jog.vz) / 3); cam.position.set(jog.x, jog.y + Math.sin(jog.passo * 6.283) * .022 * b, jog.z); cam.rotation.set(jog.pit, jog.yaw, 0); mao.position.y = -.27 + Math.sin(jog.passo * 6.283) * .008 * b; if (golpe > 0) { golpe = Math.max(0, golpe - dt * 3); mao.rotation.x = -Math.sin(golpe * 3.14) * .7; } }
  else if (J.camera === 'livre') M.camera?.(dt, tempo);
  else { if (voo.t < 1) voo.t = Math.min(1, Math.max(voo.t + dt / voo.dur, (performance.now() - voo.ini) / (voo.dur * 1000)));   // pelo relógio: em aparelho lento, a câmera chega na hora combinada
    const k = voo.t < .5 ? 4 * voo.t ** 3 : 1 - (-2 * voo.t + 2) ** 3 / 2; cam.position.lerpVectors(voo.de.p, voo.ate.p, k); cam.quaternion.copy(voo.de.q).slerp(voo.ate.q, k); }
  M.aoQuadro(dt, tempo); mundo.atualizar(dt, tempo, cam, render); M.camp.atualizar(dt, tempo, J.camera === 'jogador' ? jog : cam.position, J.conversa, cam); mao.visible = J.mao && J.camera === 'jogador'; ambiente(dt, tempo, Math.hypot(jog.x - M.fogo.x, jog.z - M.fogo.z), M.som?.semAgua ? 999 : distRio(jog.x, jog.z), M.som?.hora ?? J.hora);
  // o quadro de desenho cobre a tela inteira: enquanto ele está aberto, o cenário espera
  acharAcao(); if (M.palco) M.palco(dt); else if (!pintura || pintura.hidden) render.render(cena, cam); marcador(); M.aposDesenhar();
  if (auto && J.etapa !== 'titulo') { soma += bruto; if (++quadros >= 70) { const m = soma / quadros; if (m > .031 && nivel < niveis.length - 1) { nivel++; aplicarNivel(); } soma = quadros = 0; } }
}
// põe a câmera em um ponto e a deixa parada lá
export function fixarCamera(pos, alvo) { const o = new T.Object3D(); o.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(pos, alvo, new T.Vector3(0, 1, 0))); const q = o.quaternion.clone(); voo.de = voo.ate = { p: pos.clone(), q }; voo.t = 1; J.camera = 'voo'; }
// fotografa a cena em um tamanho fixo, igual em qualquer aparelho; devolve a imagem e onde cada ponto aparece nela
export function fotografar(larg, alt, abertura, pontos) {
  const mostrava = mao.visible; mao.visible = false; render.setPixelRatio(1); render.setSize(larg, alt, false); cam.clearViewOffset(); cam.aspect = larg / alt; cam.fov = abertura; cam.updateProjectionMatrix(); render.shadowMap.needsUpdate = true; render.render(cena, cam);
  const c = document.createElement('canvas'); c.width = larg; c.height = alt; c.getContext('2d').drawImage(render.domElement, 0, 0, larg, alt); cam.updateMatrixWorld(); const onde = pontos.map(p => { const v = p.clone().project(cam); return [(v.x * .5 + .5) * larg, (-v.y * .5 + .5) * alt]; }); mao.visible = mostrava; aplicarNivel(); lente.suja = true; return { imagem: c, onde };
}
export function iniciarLaco() { J.camera = 'titulo'; requestAnimationFrame(quadro); }
export const fixarNivel = v => { auto = false; nivel = v; aplicarNivel(); };   // para testes
