// Roteiro da Jornada 3: Migrações. A dupla cava, colhe, reparte, mede, troca, trança e rema; as falas são curtas e tocam enquanto ela joga.
import * as T from '../vendor/three.min.js';
import { altura, NIVEL_AGUA } from './mundo.js';
import { criarCosta, LUGARES, RECIFES, beira } from './costa.js';
import { som, definirFogo } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, controle, premiar, guardarCarta, escuro, abrirSom, reagir, voar, fixarCamera, iniciarLaco, fixarNivel } from './motor.js';
import { etapas3, missoes3, abertura3, falas3, sinais3, conselho, populacao, sombra3, corda3, encontro, tranca3, obraJangada, travessia, mapaDigital, globo3, paradas, receber3, perguntaFinal3, agora3, climas3 } from './conteudo3.js';
import { criarMemoria } from './memoria.js';
import { cavar, procurarFrutos, repartir, pesarMotivos } from './motivos.js';
import { marcarSombra, virarPara } from './sombra.js';
import { medirRotas } from './corda.js';
import { girarGlobo } from './globo.js';
import { aproximarSe, receber, escolherRelacao, colarDeContas, construirJangada } from './encontro.js';
import { trancar } from './oficios.js';
import { narrar } from './voz.js';
import { criarClimas } from './climas.js';
import { criarVisitas } from './visitas3.js';
import { montarMapa, comporMapa, publicarMapa, mapaNaTela, salvarMapa, ligarPartidas, diario3 } from './paineis3.js';
import { lerSave, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas3;
Object.assign(J, { lidos: [], quantos: null, relacao: null, rota: [], aprendeu: '', mapa: null, visitas: {}, fotos: {} });
const camp = M.camp = criarCosta(cena, mundo), memoria = criarMemoria(cena, camp), climas = criarClimas(cena, mundo, camp), L = LUGARES;
const nomear = l => [].concat(l).map(t => t.replaceAll('{povo}', J.povo)), quem = n => camp.todos.find(g => g.userData.nome === n), PESCADORA = quem('Pescadora'), ponto = (x, y, z) => new T.Vector3(x, y, z);
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
// uma fala curta, em voz alta, sem parar o jogo
const contar = (linhas, quem = 'Ancião') => ui.legenda(quem, nomear(linhas));
// cada conta do colar é um saber: três de História, três de Geografia e duas de Inclusão Digital
const LIMITE = [3, 3, 2], ganhar = d => { if (J.contas.filter(x => x === d).length < LIMITE[d]) { J.contas.push(d); som.conta(); } }, achar = guardarCarta;
let colar = null;   // as contas no pescoço da criança da costa
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; };

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; };
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', prior: () => /conta1|corda|margem|mapa|conta4|hoje/.test(J.etapa), ativa: () => !/titulo|visita|sinais/.test(J.etapa) && g.visible, fazer: falarAnciao }, () => g.position.x, () => g.position.z);
  const daCosta = camp.costa.includes(g);
  acao({ r: daCosta ? 3 : 2.5, texto: 'Conversar', ativa: () => g.visible && !M.mover && !/titulo|abrindo|visita/.test(J.etapa) && (!daCosta || depois('troncos')), fazer: () => conversar(g) }, () => g.position.x, () => g.position.z);
});
acoes.push({ ...L.costa, r: 8.5, prior: true, texto: 'Aproximar-se', ativa: () => J.etapa === 'encontro', fazer: encontrar });
const conversar = g => { const n = g.userData.nome; J.conversa = g; contar((camp.doOutroLado ? falas3.outrosDepois : falas3.outros)[n], n).then(() => { if (J.conversa === g) J.conversa = null; }); };
const SINAIS = ['lagoa', 'arbustos', 'abrigos'], proximoSinal = () => SINAIS.find(s => !J.lidos.includes(s));
SINAIS.forEach(s => acoes.push({ ...L[s], r: s === 'lagoa' ? 6 : 4, prior: true, texto: sinais3[s].acao, ativa: () => J.etapa === 'sinais' && !lendo && proximoSinal() === s, fazer: () => lerSinal(s) }));
acoes.push({ ...L.vara, r: 2.6, prior: true, texto: 'Marcar a sombra', ativa: () => J.etapa === 'rosa', fazer: orientar });
camp.troncos.forEach(t => acoes.push({ x: t.x, z: t.z, r: 3, prior: true, texto: 'Pegar o tronco', ativa: () => t.vivo && J.etapa === 'troncos', fazer: () => pegarTronco(t) }));
acoes.push({ x: L.porto.x, z: L.porto.z, r: 3.2, prior: true, texto: () => J.etapa === 'jangada' ? 'Montar a jangada' : 'Subir na jangada', ativa: () => J.etapa === 'jangada' || J.etapa === 'travessia', fazer: () => J.etapa === 'jangada' ? montarJangada() : atravessarMar() });

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-3', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque'], GUARDAR = [...DE_ANTES, 'contas', 'lidos', 'quantos', 'relacao', 'rota', 'aprendeu', 'mapa', 'visitas', 'fotos'];
const ORDEM = ['sinais', 'conta1', 'rosa', 'corda', 'encontro', 'troncos', 'jangada', 'travessia', 'margem', 'mapa', 'conta4', 'hoje', 'fim'];   // pontos em que o progresso é salvo
function depois(e) { return ORDEM.indexOf(J.etapa) >= ORDEM.indexOf(e); }
const lerSalvo = () => { const s = lerSave(3); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { const d = { v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) }; for (const x of [d, { ...d, mapa: null }, { ...d, mapa: null, fotos: {} }]) try { localStorage.setItem(CHAVE, JSON.stringify(x)); return true; } catch {} return false; }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: Geografia', 'Etapa 3 de 5: História', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Encerramento'];
const PASSO = { sinais: 1, conta1: 1, rosa: 2, corda: 2, encontro: 3, troncos: 3, jangada: 3, travessia: 3, margem: 3, mapa: 4, conta4: 4, hoje: 5, fim: 6, visita: 4 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { sinais: .72, conta1: .85, rosa: .68, corda: .8, encontro: .62, troncos: .66, jangada: .74, travessia: .85, margem: .3, mapa: 1.5, conta4: 1.55, hoje: 1.6, fim: .24 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  sinais() { guiarSinais(); anunciar(1); },
  conta1() { J.alvo = ancora(); ui.objetivo('Reúnam o grupo com o ancião', '', m[1]); },
  rosa() { J.alvo = { ...L.vara, h: 1.9, nome: 'Vara' }; camp.apontar(L.vara, 1.3); ui.objetivo('Vão até a vara fincada na areia', '', m[2]); anunciar(2); },
  corda() { J.alvo = ancora(); ui.objetivo('Meçam o caminho com o ancião', '', m[2]); },
  encontro() { const p = PESCADORA.position; J.alvo = { x: p.x, z: p.z, h: 1.9 }; camp.fumaca(1); ui.objetivo('Vão até a fumaça, na praia', '', m[3]); anunciar(3); },
  troncos() { camp.mostrarTroncos(true); contarTroncos(); },
  jangada() { J.alvo = { ...L.porto, h: 1.2 }; camp.apontar(L.porto, 1.6); ui.objetivo('Levem os troncos até a água', '4 de 4 troncos', m[3]); },
  travessia() { camp.jangada.userData.fase(3); J.alvo = { ...L.porto, h: 1.2 }; camp.apontar(L.porto, 1.6); ui.objetivo('Subam na jangada', '', m[3]); },
  margem() { J.alvo = ancora(); ui.objetivo('Vão até o ancião', '', m[3]); },
  mapa() { J.alvo = ancora(); ui.objetivo('Montem o mapa digital com o ancião', J.rota.length ? `${J.rota.length} paradas prontas` : '', m[4]); anunciar(4); },
  conta4() { J.alvo = ancora(); ui.objetivo('Publiquem o mapa com o ancião', '', m[4]); },
  hoje() { J.alvo = ancora(); ui.objetivo('Vão até o ancião', '', m[5]); anunciar(5); },
  fim() { J.alvo = null; ui.objetivo('Jornada 3 concluída', 'Toquem aqui para ver o fim da jornada', 'Passeio livre'); }
};
// o nome da etapa aparece depois da comemoração da anterior; então alguém fala
let festa = Promise.resolve(), avisada = 0, lendo = false;
const anunciar = n => { if (avisada === n) return; avisada = n; festa.then(() => espera(150)).then(() => { if (passo() === n) ui.missao(n, missoes3[n]); }); };
const logo = (etapa, f) => festa.then(() => espera(900)).then(() => { if (J.etapa === etapa && ctl.ativo) f(); });
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
// avança e salva antes de comemorar, para nada se perder se a página for fechada
async function concluir(n, proxima, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await (festa = ui.etapaFeita(n, missoes3[n].nome, { contas: J.contas, selos: novos, salvo: ok })); }
const aHora = v => mundo.definirHora(J.hora = J.horaAlvo = v), porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.3, J.alvo.z, v);

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura3, () => { $('#titulo').hidden = true; porJog(1.6, 5.8, -.2, -1); J.camera = 'jogador'; aHora(.55); J.horaAlvo = .72; som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  $('#hud').hidden = false; ui.passo(1); if (!J.povo) { contar(falas3.semNome); await espera(1600); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; }
  controle(true); entrar('sinais'); contar(falas3.chegada); await linhaDoOlhar(1500); ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6800);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); const etapa = J.salva = s.etapa, ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => { $('#titulo').hidden = true; J.camera = 'jogador'; porJog(1.2, 5, 0, -1); if (ja('corda')) mostrarLetras(); if (ja('troncos')) { camp.fumaca(0); camp.acenderCosta(true); colar = colarDeContas(quem('Criança da costa')); } if (ja('margem')) chegarAoOutroLado(); aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  const f = { conta1: reunir, corda: medir, margem: chegar, mapa: fazerMapa, conta4: publicar, hoje: verHoje }[J.etapa]; if (f) { controle(false); ui.calarLegenda(); return f(); }
  J.conversa = camp.anciao; await contar(falas3.dicas[J.etapa] || falas3.dicas.fim); if (J.conversa === camp.anciao) J.conversa = null;
}

// ---------- etapa 1: os sinais e o conselho
const LER = { lagoa: cavar, arbustos: procurarFrutos, abrigos: repartir };
function guiarSinais() { const s = proximoSinal(); if (!s) return entrar('conta1'); const o = L[s]; camp.apontar(o, 1.7); J.alvo = { ...o, h: 1.7, nome: sinais3[s].causa }; ui.objetivo(sinais3[s].objetivo, `Sinal ${J.lidos.length + 1} de 3`, m[1]); }
async function lerSinal(s) {
  lendo = true; controle(false); ui.calarLegenda(); camp.apontar(null); J.alvo = null; ui.objetivo(''); document.body.classList.add('agindo'); await LER[s](L[s], sinais3[s], { contar, memoria }); document.body.classList.remove('agindo'); lendo = false;
  await voltarAoJogo(); J.lidos.push(s); som.colher(); premiar('memoria', 2); const prox = proximoSinal(); if (J.lidos.length < 3) ganhar(0); entrar(prox ? 'sinais' : 'conta1'); await linhaDoOlhar(); controle(true); if (!prox) contar(falas3.dicas.conta1);
}
// todos em volta do fogo: quem fala aparece de perto
const RODA = { 'Mãe': [2.5, .9], 'Menino': [-2.3, .75], 'Mulher do grupo': [1.75, -1.75], 'Caçador': [-2.3, -3], 'Jovem': [3.3, 2.1], 'Menina': [-2.35, -.5] };
async function reunir() {
  J.alvo = null; ui.objetivo(''); const voltam = Object.keys(RODA).map(n => { const g = quem(n); return [g, g.position.x, g.position.z, g.userData.olharBase]; });
  await escuro([], () => { for (const [n, [x, z]] of Object.entries(RODA)) camp.mudar(quem(n), x, z, [0, .4]); porJog(.2, 3.9, 0, 0); J.camera = 'jogador'; aHora(HORA.conta1); }); document.body.classList.add('agindo'); await contar(conselho.chamar); lente.alvo = 0; lente.ay = largo() ? .2 : .24;
  const erros = await pesarMotivos(conselho, { contar, chegar: async n => { const g = quem(n), p = g.position, k = largo() ? .56 : .42, y = p.y + g.userData.alturaOlhos; J.conversa = g; await voar(ponto(.2 + (p.x - .2) * k, y + .12, 3.9 + (p.z - 3.9) * k), ponto(p.x, y - (largo() ? .34 : .2), p.z), .9); } }); J.conversa = null; document.body.classList.remove('agindo'); premiar('memoria', erros ? 1 : 2); ganhar(0);
  J.quantos = await ui.escolher(populacao.pergunta, populacao.opcoes.map(o => o[0]), { sobre: populacao.sobre }); ui.fecharPainel(); await aproximar(); await contar(populacao.opcoes[J.quantos][1]); achar('lagos'); soltarLente(); await concluir(1, 'rosa', ['populacao']);
  await escuro(['Uma noite se passou.'], () => { voltam.forEach(([g, x, z, a]) => { camp.mudar(g, x, z, [x + Math.sin(a), z + Math.cos(a)]); }); porJog(1.6, 5, .2, -1); J.camera = 'jogador'; aHora(.62); }); entrar('rosa'); await linhaDoOlhar(); controle(true); contar(falas3.rosa);
}

// ---------- etapa 2: a sombra que orienta e a corda que mede
const mostrarLetras = () => { const V = L.vara; Object.entries({ leste: [0, -1.5], norte: [-1.5, 0], oeste: [0, 1.5], sul: [1.5, 0] }).forEach(([n, [x, z]]) => { const l = camp.letras[n]; l.position.set(V.x + x, altura(V.x + x, V.z + z) + .62, V.z + z); l.visible = true; }); };
async function orientar() {
  controle(false); ui.calarLegenda(); camp.apontar(null); J.alvo = null; ui.objetivo(''); document.body.classList.add('agindo'); lente.alvo = lente.ax = lente.ay = 0; await marcarSombra(L.vara, sombra3, { contar, camp }); porJog(L.vara.x, L.vara.z, L.vara.x - 1, L.vara.z + 1); await voltarAoJogo(1);
  for (const q of sombra3.virar) await virarPara(q, { contar, camp, vara: L.vara, errou: sombra3.errou }); document.body.classList.remove('agindo'); mostrarLetras(); premiar('territorio', 2); ganhar(1); achar('sombra'); await contar(sombra3.fim);
  porJog(L.vara.x + 1.6, L.vara.z + 2.4, -.75, -2.35); await voltarAoJogo(.8); aHora(J.hora); entrar('corda'); controle(true); contar(falas3.dicas.corda);
}
async function medir() {
  await aproximar(); await contar(falas3.corda); const erros = await medirRotas(corda3); premiar('territorio', erros ? 2 : 3); ganhar(1); achar('portas'); await afastar(); concluir(2, 'encontro'); entrar('encontro'); await linhaDoOlhar(); controle(true); logo('encontro', () => contar(falas3.encontro));
}

// ---------- etapa 3: o encontro, a jangada e o mar
async function encontrar() {
  controle(false); ui.calarLegenda(); J.alvo = null; ui.objetivo(''); document.body.classList.add('agindo'); soltarLente();
  const erros = await aproximarSe(encontro, { contar, camp, C: L.costa, trocar(id, crianca) { if (id === 'brasa') { camp.fumaca(0); camp.acenderCosta(true); som.colher(); } else colar = colarDeContas(crianca); } }); premiar('memoria', erros > 2 ? 1 : 2);
  porJog(L.costa.x - 3.6, L.costa.z + 2.7, L.costa.x, L.costa.z + .2); await voltarAoJogo(1); J.relacao = await escolherRelacao(encontro.relacao, { contar }); achar('avestruz');
  await contar(encontro.tranca); await trancar($('#escavar'), tranca3, t => narrar(t, { anciao: true })); document.body.classList.remove('agindo'); premiar('codigo', 2); ganhar(2); entrar('troncos'); await linhaDoOlhar(); controle(true); contar(encontro.troncos);
}
function contarTroncos() { const n = camp.troncos.filter(t => !t.vivo).length, p = camp.troncos.filter(t => t.vivo).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0]; J.alvo = p ? { x: p.x, z: p.z, h: 1.1, nome: 'Tronco' } : null; ui.objetivo('Juntem os troncos da praia', `${n} de 4`, m[3]); }
async function pegarTronco(t) { t.vivo = false; som.bater(); const y = t.m.position.y, t0 = performance.now(), f = () => { const k = Math.min(1, (performance.now() - t0) / 380); t.m.position.y = y + k * .7; t.m.scale.setScalar(1 - k * .9); if (k < 1) requestAnimationFrame(f); else { t.m.visible = false; t.m.scale.setScalar(1); t.m.position.y = y; render.shadowMap.needsUpdate = true; } }; f(); if (camp.troncos.some(t => t.vivo)) return contarTroncos(); entrar('jangada'); contar(falas3.dicas.jangada); }
async function montarJangada() {
  controle(false); ui.calarLegenda(); camp.apontar(null); J.alvo = null; ui.objetivo(''); document.body.classList.add('agindo'); soltarLente(); await construirJangada(obraJangada, { contar, jangada: camp.jangada });
  document.body.classList.remove('agindo'); premiar('codigo', 1); await voltarAoJogo(); entrar('travessia'); controle(true);
}
function chegarAoOutroLado() { camp.atravessar(); definirFogo(false); mundo.estacao(.55, 0); const M0 = L.margem; porJog(M0.x + 5.2, M0.z - 1.8, M0.x, M0.z + 1); render.shadowMap.needsUpdate = true; }
async function atravessarMar() {
  controle(false); camp.apontar(null); J.alvo = null; ui.objetivo(''); const jg = camp.jangada, B = { x: L.porto.x, z: L.porto.z - 3, v: 0, l: 0, bate: 0 }; let meio = false, chegou = null, ultimo = 0;
  await escuro([], () => {
    camp.embarcar(); PESCADORA.visible = true; quem('Menina').visible = true; J.camera = 'livre'; aHora(.85); lente.ay = .04;
    M.mover = dt => {
      const lat = Math.max(-1, Math.min(1, ctl.x + (dt > 0 ? ctl.olharX / dt * .45 : 0))), anda = ctl.ativo && !chegou?.fim; ctl.olharX = ctl.olharY = 0; const perto = RECIFES.find(([x, z]) => Math.hypot(x - B.x, z - B.z) < 2.15);
      if (perto) { if (performance.now() - ultimo > 2600) { ultimo = performance.now(); som.bater(); contar(travessia.bateu, 'Pescadora'); } B.l += ((B.x >= perto[0] ? 1 : -1) * 3.4 - B.l) * Math.min(1, dt * 5); B.v += (.7 - B.v) * Math.min(1, dt * 5); } else { B.l += ((anda ? lat * 3.3 + Math.sin(B.z * .1) * .75 : 0) - B.l) * Math.min(1, dt * 2.6); B.v += ((anda ? 3.6 : 0) - B.v) * Math.min(1, dt * 1.4); }
      B.x = Math.max(-9, Math.min(12, B.x + B.l * dt)); B.z -= B.v * dt; const t = performance.now() / 1000, o = J.suave ? 0 : 1, y = NIVEL_AGUA + .12 + .06 * o * Math.sin(t * 1.3); jg.position.set(B.x, y, B.z); jg.rotation.set(.025 * o * Math.sin(t * 1.1), -B.l * .05, .035 * o * Math.sin(t * .9) - B.l * .02); Object.assign(jog, { x: B.x, z: B.z, y: y + 1.6, vx: 0, vz: 0, yaw: 0 });
      for (const [g, a, b] of [[PESCADORA, .35, -1.35], [quem('Menina'), -.5, -.45]]) { g.position.set(B.x + a, y + .33, B.z + b); g.rotation.y = Math.PI; }
      camp.nadar(t, B.x, B.z, B.z < -30 && B.z > L.chegada + 14 && !J.suave ? 1 : 0); if (!meio && B.z < (L.porto.z + L.chegada) / 2) { meio = true; contar(travessia.meio, 'Pescadora'); som.estrela(); } if (B.z < L.chegada && chegou && !chegou.fim) { chegou.fim = true; chegou(); }
    };
    M.camera = (dt, t) => { const o = J.suave ? 0 : 1; cam.position.set(B.x + .15, NIVEL_AGUA + 2.75 + .05 * o * Math.sin(t * 1.2), B.z + 4.3); cam.rotation.set(-.13, -B.l * .012, .012 * o * Math.sin(t * .8)); }; M.mover(0);
  });
  ui.objetivo('Atravessem o mar até a luz', 'Desviem das pedras', m[3]); J.alvo = { x: 1, z: L.chegada, h: 4, nome: 'Outra margem' }; camp.apontar({ x: 1, z: L.chegada }, 2.6); const fim = new Promise(ok => { chegou = ok; }); controle(true); contar(travessia.inicio, 'Pescadora'); ui.aviso(toque ? travessia.toque : travessia.teclas, 5200); await fim;
  controle(false); ui.calarLegenda(); J.alvo = null; ui.objetivo(''); camp.apontar(null); await escuro(travessia.fim, () => { M.mover = M.camera = null; lente.ay = 0; camp.nadar(0, 0, 0, 0); camp.desembarcar(); chegarAoOutroLado(); J.camera = 'jogador'; aHora(HORA.margem); }); premiar('territorio', 1); entrar('margem'); controle(true);
}

// ---------- etapa 4: o mapa digital
const visitas = criarVisitas({ achar, climas, camp, contar, soltarLente, porJog, missao: m[4], voltar() { const M0 = L.margem; mundo.estacao(.55, 0); aHora(HORA[J.etapa]); porJog(M0.x + 1.4, M0.z + 1.7, M0.x, M0.z); J.camera = 'jogador'; } });
// depois do fim, a dupla pode conhecer os climas que a rota não mostrou
function escolherClima() {
  const R = climas3.rever; ui.livre(c => { c.append(el('h2', R.titulo), el('p', R.texto)); const g = el('div', null, 'opcoes'); [['arabia', 'seco'], ['sudeste', 'umido'], ['europa', 'frio'], ['siberia', 'neve']].forEach(([id, t]) => { const b = el('button', `${climas3[t].nome}: ${climas3[t].lugar}${J.visitas[t] ? ' ✓' : ''}`); b.onclick = async () => { som.toque(); ui.fecharPainel(); await visitas.visitar(J.visitas[t] || id, true); J.visitas[t] ||= id; salvar(); etapas.fim(); painelFinal(); }; g.append(b); }); const v = el('button', R.voltar, 'vazio'); v.onclick = () => { som.toque(); ui.fecharPainel(); painelFinal(); }; c.append(g, v); });
}
async function fazerMapa() {
  if (!J.rota.length) { await aproximar(); await contar(falas3.mapa); await girarGlobo({ textos: globo3, de: { lon: 41.2, lat: 11, nome: globo3.partida }, ate: { ...paradas.brasil, nome: globo3.ate }, suave: J.suave }); } await montarMapa(J, salvar, visitas.visitar); const q = mapaDigital; J.aprendeu = await ui.escrever(q.escrever, q.nota, 150, { botao: 'Terminar o mapa', min: 10, modelo: q.modelo }); J.mapa = await comporMapa(J).catch(e => { console.error(e); return null; }); premiar('codigo', 2); ganhar(1); entrar('conta4'); return publicar();
}
async function chegar() { await aproximar(); await contar(falas3.outraMargem); await concluir(3, 'mapa', ['relacoes']); entrar('mapa'); return fazerMapa(); }
async function publicar() { await aproximar(); await contar(falas3.publicar); premiar('codigo', await publicarMapa(J) ? 1 : 2); ganhar(2); await concluir(4, 'hoje'); entrar('hoje'); return verHoje(); }

// ---------- etapa 5: quem parte e quem chega
async function verHoje() {
  await aproximar(); await contar(falas3.hoje); premiar('memoria', await ligarPartidas() ? 1 : 2);
  // na praia, os que vieram antes e os que ainda vão vir
  soltarLente(); ui.objetivo(''); J.alvo = null; const x0 = L.margem.x, caminho = Array.from({ length: 11 }, (_, i) => { const x = x0 - 17 + i * 3.6; return [x, beira(x) + 2.4]; }), z = beira(x0) + 2.4, y = altura(x0, z); document.body.classList.add('memoria'); som.estrela(); await (largo() ? voar(ponto(x0 + 4.6, altura(x0 + 4, z + 6) + 2.3, z + 6.2), ponto(x0 - 1.6, y + .5, z), 1.8) : voar(ponto(x0 + 9.5, altura(x0 + 9, z + 4) + 2.6, z + 4.4), ponto(x0 - 4, y + .2, z - .6), 1.8)); memoria.mostrar('geracoes', { caminho }); som.tambores(); await espera(900); await contar(falas3.geracoes); memoria.tirar(); document.body.classList.remove('memoria');
  // outro grupo chega do mar: agora é a dupla que recebe
  document.body.classList.add('agindo'); const C = { x: x0 - 3.4, z: beira(x0 - 3.4) + 1.7 }; camp.mudar(camp.anciao, C.x + 3.3, C.z + 1.5, [C.x, C.z]); await receber(receber3, { contar, camp, C, eu: { x: C.x + 4.6, z: C.z + 5.2 } }); document.body.classList.remove('agindo'); achar('herdeiros');
  const d = perguntaFinal3; await aproximar(); await contar(d.antes); await aproximar('pergunta'); const fora = [], ordem = d.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre: 'A última pergunta do ancião', pergunta: d.pergunta, opcoes: ordem.map(i => d.opcoes[i]), fora, dica: d.dica, contas: () => J.contas }, i => { ok = ordem[i] === d.certa; if (ok) { premiar('territorio', fora.length ? 1 : 2); LIMITE.forEach((n, d) => { while (J.contas.filter(x => x === d).length < n) J.contas.push(d); }); if (!J.contas.includes(3)) J.contas.push(3); } else fora.push(i); return { certo: ok, titulo: reagir(ok), texto: ok ? d.explicacao : d.dica, botao: ok ? 'Continuar' : 'Tentar de novo' }; });
  enquadrar('fala'); await contar(falas3.fim); await afastar(); som.tambores(); entrar('fim'); await escuro([`${J.povo} sabe por que as pessoas partem.`], () => aHora(HORA.fim)); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.classList.add('com-final'); const m = el('div'), t = el('div', null, 'mapa-t'); if (J.rota.length) { m.append(mapaNaTela(J)); if (J.mapa) m.append(salvarMapa(J)); } t.append(el('h2', 'Jornada 3 concluída!', 'certo'), ui.colar(J.contas), ui.selos(J.selos, true), el('p', agora3, 'nota'));
    const s = el('button', 'Ir para a Jornada 4', 'cheio'), r = el('button', climas3.rever.botao, 'vazio'), b = el('button', 'Encerrar por hoje', 'vazio'), a = el('button', 'Passear pela praia', 'vazio'); s.onclick = () => abrirJornada(4); r.onclick = () => { som.toque(); ui.fecharPainel(); escolherClima(); }; a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); const g = el('div', null, 'botoes-f'); g.append(s, r, a, b); t.append(g); c.append(m, t);
  }, true);
}

// ---------- a cada quadro
M.aoQuadro = (dt, t) => { memoria.atualizar(dt, t); climas.atualizar(dt, t, cam); visitas.quadro(dt); if (J.etapa === 'troncos' && ctl.ativo && Math.floor(t * 2) !== Math.floor((t - dt) * 2)) contarTroncos(); };
M.aoAbrirDiario = async () => { controle(false); await diario3(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 3', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

mundo.estacao(0, 0); definirFogo(true); telaInicial({ n: 3, salvo: lerSalvo(), inicio: 'Seguir viagem', retomar, comecar }); iniciarLaco();
window.jogo = { climas, porJog, J, jog, ctl, camp, render, mundo, LUGARES, cam, lente, altura, fixarCamera, memoria, chegarAoOutroLado, aHora, beira, comporMapa, nivel: fixarNivel };   // para testes
