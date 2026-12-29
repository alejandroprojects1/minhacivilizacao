// Roteiro da Jornada 5: Organização social. A dupla refaz reuniões do passado, testa formas de decidir, acha o lugar de cada ofício, molda, reparte, conta, troca, ensina e muda uma norma; as falas são curtas e tocam enquanto ela joga.
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { criarAldeia, itemNaMao, umPote } from './aldeia.js';
import { CIRCULO, PEDRAS } from './visoes.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, controle, premiar, guardarCarta, escuro, abrirSom, reagir, voar, fixarCamera, iniciarLaco, fixarNivel } from './motor.js';
import { etapas5, missoes5, abertura5, falas5, nomes5, visoes, textosVisao, governos, escolhaGoverno, limites, daRoca, pecas5, oficinas, montagemPote, partilha, regras, trocas, numeros5, moeda5, ritmo, ensinos, lerMarca5 as textosMarca, conflitos, revisao, dossie, milAnos, perguntaFinal5, agora5 } from './conteudo5.js';
import { AREAS, doModelo, noMundo, conferir, conferir5, crescer, resolver5 } from './planta.js';
import { reunir, provarFormas, escolherGoverno, escolherLimite } from './reunioes.js';
import { deixarRoca, testarLugar, erguerResto, dadas, moldarPote } from './trabalho.js';
import { repartirCestos, servirCasas, contarCestos, oferecerPote, provarMoeda, combinarValor } from './partilha.js';
import { tocarHistoria, ensinarHistoria, escolherEnsino, lerMarca5, mudarNorma, puxarMilAnos } from './convivio.js';
import { combinarDupla, escreverParte, revisarParte, puxarHistorico, montarInfografico, mostrarProdutos, produtos, diario5, comporInfografico, comporDossie } from './paineis5.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { bonsNumeros, boaMoeda, temMoeda, cunho, desenharSinais, escreverContagem, cunhar, batizar, pagar, mostrarMoeda, quadroDePrecos } from './moeda.js';
import { animar } from './nacena.js';
import { clarao } from './claro.js';
import { lerSave, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas5;
Object.assign(J, { terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', combinados: {}, reunioes: [], governo: null, limite: null, pedidos: [], oficinas: [], pote: null, cestos: null, regra: null, numeros: null, moeda: null, troca: 0, ensino: null, normas: {}, revista: null, textos: {}, desenhos: {}, forma: 'roda' });
const camp = M.camp = criarAldeia(cena, mundo), V = camp.visoes, L = camp.lugares; camp.pes = jog;
const nomear = l => [].concat(l).map(t => t.replaceAll('{povo}', J.povo)), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), largo = () => innerWidth >= innerHeight;
const lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; }, pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-5', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'combinados'];
const GUARDAR = [...DE_ANTES, 'contas', 'reunioes', 'governo', 'limite', 'pedidos', 'oficinas', 'pote', 'cestos', 'regra', 'numeros', 'moeda', 'troca', 'ensino', 'normas', 'revista', 'textos', 'desenhos', 'forma'];
const ORDEM = ['visoes', 'governo', 'roca', 'oficinas', 'olaria', 'celeiro', 'numeros', 'feira', 'tambor', 'conflitos', 'normas', 'dossie', 'hoje', 'fim'], DE_ONTEM = { pedidos: 'roca', contaFeira: 'tambor' };   // pontos em que o progresso é salvo; os nomes antigos levam aos novos
const lerSalvo = () => { const s = lerSave(5); if (!s) return null; const etapa = DE_ONTEM[s.etapa] || s.etapa; return ORDEM.includes(etapa) ? { ...s, etapa, troca: s.etapa === 'feira' && boaMoeda(s.moeda) ? 1 : 0 } : null; };
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) })); return true; } catch { return false; } }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: Geografia', 'Etapa 3 de 5: Geografia e História', 'Etapa 4 de 5: História', 'Etapa 5 de 5: Inclusão Digital'];
const PASSO = { visoes: 1, governo: 1, roca: 2, oficinas: 2, olaria: 2, celeiro: 3, numeros: 3, feira: 3, tambor: 4, conflitos: 4, normas: 4, dossie: 5, hoje: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { visoes: 2, governo: 2, roca: .7, oficinas: .9, olaria: 1, celeiro: .85, numeros: .9, feira: 1, tambor: 1.8, conflitos: .85, normas: 1.1, dossie: 1.4, hoje: 1.1, fim: .85 };   // 0 amanhecer, 1 dia claro, 2 noite
// da segunda etapa em diante, cada pessoa é chamada pelo ofício
const nomeDe = n => ORDEM.indexOf(J.salva) > ORDEM.indexOf('roca') ? nomes5[n] || n : n;
// uma fala curta, em voz alta, sem parar o jogo
const contar = (linhas, quem = 'Ancião') => ui.legenda(nomeDe(quem), nomear(linhas)), falando = n => { J.conversa = n ? quem(n) : null; };
// cada conta do colar é um saber: três de História, três de Geografia e duas de Inclusão Digital
const LIMITE = [3, 3, 2], ganhar = d => { if (J.contas.filter(x => x === d).length < LIMITE[d]) { J.contas.push(d); som.conta(); } };

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; }, cedo = () => /titulo|abrindo/.test(J.etapa); let lendo = false;
const COM = { olaria: ['Mãe', montagemPote.acao, () => fazerOPote()], celeiro: ['Caçador', partilha.acao, () => noCeleiro()], numeros: ['Caçador', numeros5.acao, () => criarNumeros()] }, esperado = n => COM[J.etapa]?.[0] === n;
const DO_ANCIAO = { governo: () => testarFormas(), oficinas: () => testarOficinas(), tambor: () => contarHistoria(), normas: () => reverNorma(), dossie: () => montarDossie(), hoje: () => verHoje() };
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', prior: () => J.etapa in DO_ANCIAO, ativa: () => !cedo() && !lendo, fazer: falarAnciao }, () => g.position.x, () => g.position.z); const n = g.userData.nome;
  acao({ r: 2.7, prior: () => esperado(n), texto: () => esperado(n) ? COM[J.etapa][1] : 'Conversar', ativa: () => g.visible && !cedo() && !lendo, fazer: () => esperado(n) ? COM[J.etapa][2]() : conversar(g) }, () => g.position.x, () => g.position.z);
});
const conversar = g => { const n = g.userData.nome; J.conversa = g; contar(falas5.outros[n], n).then(() => { if (J.conversa === g) J.conversa = null; }); };
Object.entries(PEDRAS).forEach(([k, p]) => acoes.push({ x: p.x, z: p.z, r: 2.6, prior: true, texto: textosVisao.acao, ativa: () => J.etapa === 'visoes' && !lendo && !J.reunioes.includes(k), fazer: () => verReuniao(k) }));
acao({ r: 4.6, prior: true, texto: daRoca.acao, ativa: () => J.etapa === 'roca' && !lendo, fazer: () => verQuemTrabalha() }, () => camp.campos()[0]?.x ?? 999, () => camp.campos()[0]?.z ?? 999);
acao({ r: 3.8, prior: true, texto: trocas.acao, ativa: () => J.etapa === 'feira' && !lendo, fazer: () => trocar() }, () => L.feira?.x ?? 999, () => L.feira?.z ?? 999);
const CONFLITOS = Object.keys(conflitos), proximo = () => CONFLITOS.find(k => J.normas[k] === undefined);
CONFLITOS.forEach(k => acao({ r: 3.6, prior: true, texto: textosMarca.acao, ativa: () => J.etapa === 'conflitos' && !lendo && !!camp.marcas && proximo() === k, fazer: () => lerConflito(k) }, () => camp.marcas?.[k].x ?? 999, () => camp.marcas?.[k].z ?? 999));

const etapas = {
  visoes() { guiarPedra(); anunciar(1); },
  governo() { J.alvo = ancora(); ui.objetivo('Testem três formas de decidir com o ancião', '4 de 4 reuniões vistas', m[1]); },
  roca() { const F = camp.campos()[0]; J.alvo = { x: F.x, z: F.z, h: 1.4, nome: 'Roça' }; camp.apontar(F, 2.4); ui.objetivo(daRoca.objetivo, '', m[2]); anunciar(2); },
  oficinas() { J.alvo = ancora(); ui.objetivo('Testem o lugar de cada ofício com o ancião', '', m[2]); },
  olaria() { guiarPessoa('Mãe'); ui.objetivo(montagemPote.objetivo, 'Sigam a luz até a olaria', m[2]); },
  celeiro() { guiarPessoa('Caçador'); ui.objetivo(partilha.objetivo, 'O guarda precisa de ajuda', m[3]); anunciar(3); },
  numeros() { guiarPessoa('Caçador'); ui.objetivo(numeros5.objetivo, numeros5.nota, m[3]); },
  feira() { J.alvo = { x: L.feira.x, z: L.feira.z, h: 1.9, nome: pecas5.feira.nome }; camp.apontar(L.feira, 1.1); ui.objetivo(trocas.objetivo, trocas.nota, m[3]); },
  tambor() { J.alvo = ancora(); ui.objetivo('Sentem-se perto do fogo com o ancião', '', m[4]); anunciar(4); },
  conflitos() { guiarConflito(); },
  normas() { J.alvo = ancora(); ui.objetivo('Voltem ao ancião', '3 de 3 marcas lidas', m[4]); },
  dossie() { J.alvo = ancora(); ui.objetivo('Escrevam o dossiê com o ancião', Object.keys(J.textos).length ? 'O texto já começou' : '', m[5]); anunciar(5); },
  hoje() { J.alvo = ancora(); ui.objetivo('Falem com o ancião', 'É o último passo da jornada', m[5]); anunciar(5); },
  fim() { J.alvo = null; ui.objetivo('Jornada 5 concluída', 'Toquem aqui para ver o fim da jornada', 'Passeio livre'); }
};
// o nome da etapa aparece depois da comemoração da anterior; então alguém fala
let festa = Promise.resolve(), avisada = 0;
const anunciar = n => { if (avisada === n) return; avisada = n; festa.then(() => espera(150)).then(() => { if (passo() === n) ui.missao(n, missoes5[n]); }); };
const logo = (etapa, f) => festa.then(() => espera(900)).then(() => { if (J.etapa === etapa && ctl.ativo) f(); });
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
// avança e salva antes de comemorar, para nada se perder se a página for fechada
async function concluir(n, proxima, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await (festa = ui.etapaFeita(n, missoes5[n].nome, { contas: J.contas, selos: novos, salvo: ok })); }
const aHora = v => { camp.vento = v > 1.3 ? .1 : 1; mundo.definirHora(J.hora = J.horaAlvo = v); }, clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; }, sombra = () => { render.shadowMap.needsUpdate = true; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null, perto = (l, d) => l.sort((a, b) => Math.hypot(d(a).x - jog.x, d(a).z - jog.z) - Math.hypot(d(b).x - jog.x, d(b).z - jog.z))[0], folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r - .32));
// uma cena feita com as mãos: a dupla para de andar, e a fala vai para o alto da tela
const maos = v => { document.body.classList.toggle('agindo', v); lendo = camp.longe = v; if (naMao) naMao.visible = !v; if (!v) return; controle(false); ui.calarLegenda(); camp.apontar(null); J.alvo = null; ui.objetivo(''); };
// a volta ao jogo depois de uma cena: a dupla olha para onde deve ir e ouve o que falta
const voltar = async (fala = null, dur = 1) => { maos(false); if (J.camera !== 'jogador') await voltarAoJogo(dur); await linhaDoOlhar(); controle(true); if (fala) logo(J.etapa, () => contar(fala)); };
// procura um ponto de vista livre de casas e copas, de preferência do lado da área coletiva
function mirante(foco, { D = 4.6, h = 2.6, alto = .35, giro = 2.4, de = null, solto = 0 } = {}) {
  const p = de || camp.praca, u = Math.atan2(p.x - foco.x, p.z - foco.z), G = mundo.obstaculos.filter(o => (o.r >= .9 || o.arvore && o.r > 0) && Math.hypot(o.x - foco.x, o.z - foco.z) > .7); let m = null, nota = -99;
  for (const k of [1, .84, 1.2]) for (let i = 0; i < 25; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .2; if (Math.abs(g) > giro) continue; const a = u + .3 + g, x = foco.x + Math.sin(a) * D * k, z = foco.z + Math.cos(a) * D * k; let f = .7; for (const o of G) { const t = Math.max(o.arvore ? .55 : .12, Math.min(1, ((o.x - foco.x) * (x - foco.x) + (o.z - foco.z) * (z - foco.z)) / (D * k) ** 2)), d = Math.hypot(foco.x + (x - foco.x) * t - o.x, foco.z + (z - foco.z) * t - o.z); f = Math.min(f, d - (o.arvore ? 2.4 : o.r === 1.3 ? 1 : o.r + .75)); } if (solto) for (const o of mundo.obstaculos) if (o.r > 0) f = Math.min(f, Math.hypot(o.x - x, o.z - z) - o.r - solto); for (const q of camp.todos) if (q.visible) f = Math.min(f, Math.hypot(q.position.x - x, q.position.z - z) - 1.7); f -= Math.abs(g) * .22 + Math.abs(k - 1) * .5; if (f > nota) { nota = f; m = [x, z]; } }
  return [noChao(...m, h), noChao(foco.x, foco.z, alto)];
}

// ---------- lugares: o círculo de pedras e a aldeia
function prepararVila() {
  if (!AREAS[J.terra]) J.terra = 'varzea'; const tipos = l => l.map(p => p?.t).sort().join(), base = Array.isArray(J.pecas) ? J.pecas.slice(0, 8) : [], modelo = doModelo(J.terra); if (tipos(base) !== tipos(modelo) || !conferir(J.terra, base).every(x => x.ok)) J.pecas = modelo; if (J.pecas.length < 9) J.pecas = [...J.pecas, ...crescer(J.terra, J.pecas)]; J.material ||= J.terra === 'varzea' ? 'barro' : 'pedra';
  camp.erguer(J.terra, J.pecas, J.material, pintar); camp.mudarParaVila(); camp.abrirCaminhos([...J.pecas, ...J.oficinas]); sombra();
}
const erguerOficinas = () => { const l = camp.montarOficinas(J.terra, J.oficinas, pintar); camp.abrirCaminhos([...J.pecas, ...J.oficinas]); porPrecos(); return J.oficinasM = l; };
function aoCirculo() { const { anciao: a, inicio: i, fogo: f } = CIRCULO; camp.mudar(camp.anciao, a.x, a.z, [i.x, i.z]); camp.fogoEm(f.x, f.z); M.fogo = { ...f }; porJog(i.x, i.z, a.x, a.z - 1); camp.cao.position.set(i.x + 1.6, altura(i.x + 1.6, i.z), i.z); sombra(); }
// diz se dá para andar deste ponto até fora da área coletiva, sem ficar preso entre casas, pedras e pessoas
function temSaida(x, z) {
  const p = camp.praca, g = .25, visto = new Set(), fila = [[Math.round(x / g), Math.round(z / g)]];
  for (let i = 0; i < fila.length; i++) { const [a, b] = fila[i], k = a * 9999 + b; if (visto.has(k) || i && folga(a * g, b * g) < .02) continue; visto.add(k); if (Math.hypot(a * g - p.x, b * g - p.z) > 9) return true; fila.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); }
  return false;
}
function aAldeia() {
  const p = camp.praca, a = { x: p.x + .15, z: p.z - 1.85 }; camp.mudar(camp.anciao, a.x, a.z, [p.x, p.z]); camp.fogoEm(p.x, p.z); M.fogo = { ...p }; V.apagar(); const l = []; for (const d of [1.86, 2.2, 1.6, 2.6]) for (let i = -9; i < 10; i++) { const g = .63 + i * .2, q = [p.x + Math.sin(g) * d, p.z + Math.cos(g) * d]; l.push([...q, Math.min(.55, folga(...q)) - Math.abs(i) * .02 - Math.abs(d - 1.86) * .1]); } l.sort((q, r) => r[2] - q[2]); const [x, z] = l.find(q => temSaida(q[0], q[1])) || l[0]; porJog(x, z, a.x, a.z); camp.cao.position.set(p.x + .4, altura(p.x + .4, p.z + 2.6), p.z + 2.6); sombra();
}

// o que a dupla leva na mão, a face da moeda e o couro dos preços
let naMao = null; const BOM = { base: 3, barriga: 5, boca: 2 }, levar = id => { naMao?.removeFromParent(); naMao = null; if (!id) return; naMao = itemNaMao(id, J.pote || BOM, J.simbolo || SIMBOLO, pintura, pintar, faceDaMoeda); naMao.position.set(largo() ? .26 : .18, -.31, -.78); cam.add(naMao); }, carga = () => J.etapa === 'feira' ? 'pote' : null;
const faceDaMoeda = verso => { const c = document.createElement('canvas'); c.width = c.height = 256; cunho(c.getContext('2d'), J.moeda, 256, { verso, J }); return c; }, porPrecos = () => { if (temMoeda(J)) camp.porPrecos(quadroDePrecos(J)); };

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(4) || lerSave(3) || lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura5, () => { $('#titulo').hidden = true; prepararVila(); aoCirculo(); V.apagar(); J.camera = 'jogador'; aHora(HORA.visoes); som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  $('#hud').hidden = false; ui.passo(1); if (!J.povo) { contar(falas5.semNome); await espera(1600); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; }
  controle(true); entrar('visoes'); contar(falas5.chegada); await espera(2600); if (J.etapa === 'visoes' && !lendo) await linhaDoOlhar(1300);
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6800);
}
const SELOS = { roca: 'politica', celeiro: 'social', tambor: 'economia', conflitos: 'educacao', dossie: 'normas' };
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); let etapa = s.etapa; const ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e);
  J.reunioes = J.reunioes.filter(k => PEDRAS[k]); if (ja('roca') && !governos[J.governo] || etapa === 'visoes') etapa = J.reunioes.length === 4 ? 'governo' : 'visoes'; if (J.numeros?.length !== 10) J.numeros = null; if (!boaMoeda(J.moeda)) J.moeda = null; if (etapa === 'feira' && !bonsNumeros(J.numeros)) etapa = 'numeros'; if (etapa === 'feira' && !J.moeda) J.troca = 0; if (ja('conflitos') && etapa === 'conflitos' && !proximo()) etapa = 'normas';
  Object.entries(SELOS).forEach(([e, x]) => { if (ja(e) && !J.selos.includes(x)) J.selos.push(x); }); J.salva = etapa; J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; V.apagar(); J.reunioes.forEach(V.visto); prepararVila();
    if (ja('olaria')) { if (J.oficinas.length !== 4 || !conferir5(J.terra, J.pecas, J.oficinas).every(x => x.ok)) J.oficinas = resolver5(J.terra, J.pecas) || J.oficinas; erguerOficinas().forEach(p => p.erguer(1)); camp.aoTrabalho(); }
    if (ja('conflitos')) { camp.marcar(); Object.entries(J.normas).forEach(([k, i]) => camp.combinar(k, i)); if (J.normas.agua === undefined) meninaNaCerca(); }
    /^(visoes|governo|dossie)$/.test(etapa) ? aoCirculo() : aAldeia(); aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; entrar(etapa); levar(carga()); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}
async function falarAnciao() {
  const f = DO_ANCIAO[J.etapa]; if (f) { ui.calarLegenda(); return f(); }
  J.conversa = camp.anciao; await contar(falas5.dicas[J.etapa] || falas5.dicas.fim); if (J.conversa === camp.anciao) J.conversa = null;
}

// ---------- etapa 1: quatro reuniões refeitas com as mãos e três formas de decidir
function guiarPedra() { const k = perto(Object.keys(PEDRAS).filter(k => !J.reunioes.includes(k)), k => PEDRAS[k]); if (!k) return; const p = PEDRAS[k], c = CIRCULO.centro; camp.apontar({ x: p.x + (c.x - p.x) * .12, z: p.z + (c.z - p.z) * .12 }, 1.3); J.alvo = { x: p.x, z: p.z, h: 2, nome: 'Pedra de luz' }; ui.objetivo(textosVisao.objetivo, `${J.reunioes.length} de 4 reuniões`, m[1]); }
const deFrente = (a, longe = 1) => { const c = CIRCULO.centro, k = (largo() ? 1 : 1.45) * longe; return [noChao(c.x + Math.sin(a) * 7.4 * k, c.z + Math.cos(a) * 7.4 * k, 3.7 * k), noChao(c.x, c.z, .75)]; };
async function verReuniao(k) {
  const q = visoes[k], a = PEDRAS[k].a, primeira = !J.reunioes.length; maos(true); som.estrela(); V.visto(k); V.formar(k, a); ui.aviso(`${q.nome}, ${q.quando}`, 5200, true); await voar(...deFrente(a, k === 'atenas' && !largo() ? 1.12 : 1), 1.7); await espera(J.suave ? 0 : 500);
  await reunir(k, q, V, contar); if (primeira) await contar(textosVisao.legenda); J.reunioes.push(k); premiar('memoria', 2); V.apagar(); if (J.reunioes.length < 4) { entrar('visoes'); return voltar(); }
  ganhar(0); await voltarAoJogo(1); entrar('governo'); return testarFormas();
}
async function testarFormas() {
  const a = .1, longe = { conselho: largo() ? .95 : 1, assembleia: largo() ? 1.12 : 1.2, lideranca: 1 }; maos(true); soltarLente(); await voar(...deFrente(a, longe.conselho), 1.2); await contar(falas5.governo); await provarFormas(governos, escolhaGoverno, V, contar, { giro: a, olhar: k => voar(...deFrente(a, longe[k]), 1) }); await voar(...deFrente(a, longe.assembleia), .8);
  J.governo = await escolherGoverno(governos, escolhaGoverno, V, contar, a); J.limite = await escolherLimite(limites, contar); som.tambores(); await contar(limites.frases[J.limite]); V.apagar(); premiar('memoria', 2); guardarCarta('roda'); await concluir(1, 'roca', ['politica']);
  await escuro(['A noite passou.', 'O dia começa na aldeia.'], () => { aAldeia(); J.camera = 'jogador'; aHora(.55); }); entrar('roca'); return voltar(falas5.roca);
}

// ---------- etapa 2: quem deixa a roça, onde cada ofício trabalha e o pote
// a luz fica do lado livre da pessoa, de preferência o de quem vem da área coletiva
function guiarPessoa(n, h = 1.95) {
  const p = quem(n).position, u = Math.atan2(camp.praca.x - p.x, camp.praca.z - p.z); let m = null, nota = -9; for (let i = 0; i < 17; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .37, q = { x: p.x + Math.sin(u + g) * 1.05, z: p.z + Math.cos(u + g) * 1.05 }, f = Math.min(.3, folga(q.x, q.z)) - Math.abs(g) * .12; if (f > nota) { nota = f; m = q; } }
  camp.apontar(m, .8); J.alvo = { x: p.x, z: p.z, h, nome: nomeDe(n) };
}
const doAlto = (t = J.terra) => { const A = AREAS[t], x = A.x0 + 14, z = A.z0 - 18, y = altura(x, z), k = largo() ? 1 : 1.7; return [ponto(x + 13 * k, y + 18 * k, z), ponto(x - 1, y, z)]; };
async function verQuemTrabalha() { maos(true); await deixarRoca(daRoca, { contar, camp, mirante, sombra }); premiar('territorio', 2); await escuro([], () => { aAldeia(); fixarCamera(...doAlto()); aHora(HORA.oficinas); }); entrar('oficinas'); return testarOficinas(); }
// o celeiro e o lugar das trocas já têm lugar; a dupla testa onde ficam a olaria e o tear
async function testarOficinas() {
  maos(true); soltarLente(); aHora(.95); const D = dadas(J.terra, J.pecas), certa = p => conferir5(J.terra, J.pecas, [...D, p]).find(x => x.t === p.t)?.ok; J.oficinas = [...D, ...J.oficinas.filter(p => /olaria|tear/.test(p.t) && !D.some(q => q.c === p.c && q.l === p.l) && certa(p))]; await voar(...doAlto(), 1.4); await contar(falas5.oficinas);
  for (const t of ['olaria', 'tear']) { if (J.oficinas.some(p => p.t === t)) continue; J.oficinas.push(await testarLugar(t, pecas5[t], oficinas, { contar, camp, terra: J.terra, pecas: J.pecas, postas: J.oficinas, pintar, doAlto, sombra })); premiar('territorio', 1); salvar(); }
  const l = erguerOficinas(); l.forEach(p => { if (/olaria|tear/.test(p.t)) p.erguer(1); }); camp.forno(true); sombra(); await erguerResto(oficinas, l, { contar, doAlto, terra: J.terra, sombra }); l.forEach(p => p.erguer(1)); camp.aoTrabalho(); ganhar(1); guardarCarta('casas'); await contar(falas5.prontas); aAldeia(); entrar('olaria'); return voltar(falas5.pote, 2);
}
async function fazerOPote() {
  maos(true); const lugar = L.bancada, o = L.olaria, d = Math.hypot(o.x - lugar[0], o.z - lugar[2]) || 1, B = await moldarPote(montagemPote, J.simbolo || SIMBOLO, pintura, { contar, lugar, lado: [(o.x - lugar[0]) / d, (o.z - lugar[2]) / d], sombra, quem: 'Mãe' }); J.pote = B.pote; premiar('memoria', 2); salvar(); await concluir(2, 'celeiro', ['social']);
  await escuro(['Veio o tempo da colheita.'], () => { B.fim(); aAldeia(); J.camera = 'jogador'; aHora(.75); camp.campos().forEach(f => f.t.crescer(.18)); }); entrar('celeiro'); return voltar(falas5.colheita);
}

// ---------- etapa 3: repartir, contar e trocar
// procura chão livre e plano para os cestos, perto do celeiro, e de que lado olhar
function patio() {
  const S = L.celeiro.foco, F = [...camp.campos(), ...camp.partes, ...J.oficinas.map(p => noMundo(J.terra, p.c, p.l))], A = mundo.obstaculos.filter(o => o.arvore && o.r > 0), livre = (x, z) => Math.min(folga(x, z), ...F.map(p => Math.hypot(p.x - x, p.z - z) - 2.2)); let M = null, nota = -99;
  for (let r = 3; r < 17; r += 1) for (let i = 0; i < 20; i++) {
    const a = i * .314, x = S.x + Math.sin(a) * r, z = S.z + Math.cos(a) * r, f = livre(x, z); if (f < 1) continue; const y = altura(x, z), torto = Math.max(...[0, 1, 2, 3, 4, 5].map(k => Math.abs(altura(x + Math.sin(k * 1.05) * 2.2, z + Math.cos(k * 1.05) * 2.2) - y)));
    for (let g = 0; g < 6.2; g += .393) { const D = largo() ? 4.7 : 6.6, cx = x - Math.sin(g) * D, cz = z - Math.cos(g) * D, via = Math.min(...[.35, .6, .8, 1].map(k => folga(x + (cx - x) * k, z + (cz - z) * k))), copa = Math.min(3, ...A.map(o => Math.hypot(o.x - cx, o.z - cz))), vila = Math.cos(g - Math.atan2(S.x - x, S.z - z)), n = Math.min(f, 2.8) * 2.4 + Math.min(via, .8) * 2 + copa * .5 + vila * .9 - r * .13 - torto * 2.2 + Math.min(0, altura(x, z) - altura(cx, cz) + .9) * 2; if (n > nota) { nota = n; M = [{ x, z }, g]; } }
  }
  return M || [{ x: camp.praca.x, z: camp.praca.z + 4 }, 0];
}
async function noCeleiro() {
  const g = quem('Caçador'), antes = [jog.x, jog.z]; maos(true); const r = await repartirCestos(partilha, { contar, lugar: patio(), sombra, clima, aHora }); J.cestos = r.cestos; premiar('territorio', r.falta ? 1 : 3); J.regra = await servirCasas(regras, contar); premiar('memoria', 1); salvar(); porJog(...antes, g.position.x, g.position.z); entrar('numeros'); return criarNumeros();
}
// a dupla desenha dez sinais e conta com eles; o que já foi desenhado fica salvo a cada sinal
const fazerSinais = async () => { J.numeros = await desenharSinais($('#pintura'), J.numeros, l => { J.numeros = l; salvar(); }); salvar(); };
async function criarNumeros() {
  const n = 'Caçador'; maos(true); camp.campos().forEach(f => f.t.crescer(.8)); await voar(...pertoDe(quem(n)), 1); if (J.regra !== null && !J.numeros?.some(Boolean)) await contar(regras.opcoes[J.regra].depois, n); if (!bonsNumeros(J.numeros)) { await contar(numeros5.intro, n); await fazerSinais(); } J.conversa = null;
  await contarCestos(numeros5.contador, { contar, lugar: patio(), sombra }); const e = await escreverContagem(J, 0); premiar('codigo', e ? 2 : 4); ganhar(1); guardarCarta('fichas', 'algarismos'); contar(numeros5.depois, n); camp.aoTrabalho(); aAldeia(); J.troca = 0; entrar('feira'); levar('pote'); return voltar(falas5.feira);
}
// o que está na mão vai para a outra pessoa, e o que ela dá em troca vem para a mão
async function entregar(recebe) {
  const g = naMao; if (g) { g.visible = true; const de = g.position.clone(); som.colher(); await animar(450, k => { g.position.set(de.x * (1 - k), de.y + k * .2, de.z - k * .9); g.scale.setScalar(1 - k * .5); }); } levar(recebe); if (!recebe) return; const h = naMao, a = h.position.clone(); som.conta(); await animar(500, k => h.position.set(a.x * k, a.y + (1 - k) * .2, a.z - (1 - k) * .9));
}
// a tecelã vem ao lugar das trocas; "em" transforma o chão da feira em um ponto do mapa
function chamarGente() {
  const P = L.feira.placa, c = Math.cos(P.giro), s = Math.sin(P.giro), em = (a, b) => [P.x + a * c + (b + 1.17) * s, P.z - a * s + (b + 1.17) * c], g = quem('Mulher do grupo'), [x, z] = [[2.25, -.35], [-2.25, -.35], [2.2, .6], [-2.2, .6]].map(q => em(...q)).sort((a, b) => Math.min(.5, folga(...b)) - Math.min(.5, folga(...a)))[0]; camp.mudar(g, x, z, [L.feira.x, L.feira.z]); camp.mudar(quem('Jovem'), ...em(.3, -3), [P.frente.x, P.frente.z]); sombra();
  return ['Homem da montanha', 'Mulher do grupo', 'Mulher do litoral'].map(n => { const g = quem(n), p = g.position; return [n, [p.x, p.y + g.userData.alturaOlhos + .17, p.z]]; });
}
// um lugar de onde as três pessoas aparecem lado a lado, sem telhado na frente
function daFeira(P, gente) {
  const u = Math.atan2(P.frente.x - P.x, P.frente.z - P.z), foco = { x: P.x + Math.sin(u) * .45, z: P.z + Math.cos(u) * .45 }, G = mundo.obstaculos.filter(o => o.r >= .9 || o.arvore && o.r > 0), virar = a => Math.atan2(Math.sin(a), Math.cos(a)), meia = Math.atan(Math.tan(cam.fov * Math.PI / 360) * innerWidth / innerHeight) * .84; let m = null, nota = -1e9;
  for (const D of largo() ? [4.4, 5] : [6.2, 7, 7.8, 8.6]) for (let i = -12; i < 13; i++) {
    const a = u + i * .1, x = P.x + Math.sin(a) * D, z = P.z + Math.cos(a) * D, reto = Math.atan2(foco.x - x, foco.z - z), L = gente.map(([, p]) => virar(Math.atan2(p[0] - x, p[2] - z) - reto)).sort((b, c) => b - c), vao = Math.min(L[1] - L[0], L[2] - L[1]), cabe = (L[2] - L[0]) / 2 - meia;
    const perto = Math.min(...G.map(o => { const t = Math.max(.35, Math.min(1, ((o.x - foco.x) * (x - foco.x) + (o.z - foco.z) * (z - foco.z)) / ((x - foco.x) ** 2 + (z - foco.z) ** 2))); return Math.hypot(foco.x + (x - foco.x) * t - o.x, foco.z + (z - foco.z) * t - o.z) - o.r - 1.1; }));
    const n = Math.min(.3, vao) * 6 + Math.min(.2, perto) * 2.5 - Math.max(0, cabe) * 20 - Math.abs(i) * .02 - D * .06; if (n > nota) { nota = n; m = [x, z, reto + (L[0] + L[2]) / 2, Math.hypot(foco.x - x, foco.z - z)]; }
  }
  return [noChao(m[0], m[1], largo() ? 2 : 2.7), noChao(m[0] + Math.sin(m[2]) * m[3], m[1] + Math.cos(m[2]) * m[3], largo() ? 1.17 : .9)];
}
async function trocar() {
  maos(true); const P = L.feira.placa, gente = chamarGente(), cena5 = () => voar(...daFeira(P, gente), 1.1), deCada = n => voar(...pertoDe(quem(n)), .9); if (naMao) { naMao.visible = true; naMao.position.set(largo() ? .36 : .2, largo() ? -.37 : -.45, -.78); } await cena5();
  if (!J.troca) {
    await oferecerPote({ ...trocas, coisas: moeda5.coisas }, gente, { contar, falando }); if (!J.moeda) { const f = await provarMoeda(moeda5, contar); J.moeda = await batizar(J, await cunhar($('#pintura'), J, f, J.simbolo)); salvar(); premiar('memoria', 2); }
    porPrecos(); sombra(); await combinarValor(moeda5, gente, { contar, falando }); J.troca = 1; salvar();
  }
  await deCada('Mulher do litoral'); await contar(trocas.vendeu, 'Mulher do litoral'); await entregar('moedas'); J.conversa = null; premiar('territorio', 1); await voar(...mirante(P, { D: largo() ? 2.3 : 3.7, h: 1.75, alto: 1.85, giro: .9, de: P.frente }), 1.1); await contar(trocas.precos);
  await deCada('Homem da montanha'); contar(trocas.leia, 'Homem da montanha'); const e = await pagar(J, trocas.preco, trocas.bolsa); premiar('codigo', e ? 1 : 2); await entregar('obsidiana'); await contar(trocas.comprou, 'Homem da montanha'); J.conversa = null; await cena5(); await contar(falas5.trocas);
  ganhar(1); guardarCarta('moedas', 'zimbo', 'obsidiana'); levar(null); await concluir(3, 'tambor', ['economia']); await escuro(['A noite caiu.'], () => { camp.aoTrabalho(); aAldeia(); J.camera = 'jogador'; aHora(HORA.tambor); }); entrar('tambor'); return contarHistoria();
}

// ---------- etapa 4: a história em batidas, os conflitos e as normas
// vista de frente de uma pessoa, na altura dos olhos dela
function pertoDe(g) { const h = g.userData.alturaOlhos, o = { x: g.position.x + Math.sin(g.rotation.y), z: g.position.z + Math.cos(g.rotation.y) }, v = mirante(g.position, { D: largo() ? 1.9 : 2.6, h: h + .12, alto: h - .16, giro: 1.7, de: o }); camp.mudar(g, g.position.x, g.position.z, [v[0].x, v[0].z]); J.conversa = g; return v; }
// a menina escuta sentada ao lado do ancião, na luz do fogo; devolve a vista de frente para ela
function sentarMenina() {
  const g = quem('Menina'), p = camp.praca, a = camp.anciao.position, u0 = Math.atan2(a.x - p.x, a.z - p.z), [u] = [.6, -.6, .72, -.72, .86, -.86, 1, -1].map(d => [u0 + d, Math.min(.5, folga(p.x + Math.sin(u0 + d) * 1.95, p.z + Math.cos(u0 + d) * 1.95)) - Math.abs(d) * .1]).sort((b, c) => c[1] - b[1])[0], x = p.x + Math.sin(u) * 1.95, z = p.z + Math.cos(u) * 1.95; camp.mudar(g, x, z, [p.x, p.z]); sombra();
  return () => { const v = u + Math.PI - Math.sign(u - u0) * .45, D = largo() ? 1.5 : 1.95, cx = x + Math.sin(v) * D, cz = z + Math.cos(v) * D; camp.mudar(g, x, z, [cx, cz]); J.conversa = g; return [noChao(cx, cz, 1), noChao(x, z, largo() ? .5 : .42)]; };
}
async function contarHistoria() {
  maos(true); if (J.salva !== 'tambor') entrar('tambor'); const daMenina = sentarMenina(); await aproximar(); await contar(falas5.noite); const e = await tocarHistoria(ritmo); await contar(ritmo.conta); premiar('memoria', e ? 2 : 4); soltarLente(); await voar(...daMenina(), 1); const f = await ensinarHistoria(ritmo, contar); premiar('memoria', f ? 1 : 2); ganhar(0); J.conversa = null;
  J.ensino = await escolherEnsino(ensinos, contar); if (!J.selos.includes('educacao')) J.selos.push('educacao'); guardarCarta('grio'); ui.calarLegenda(); await escuro(['Alguns anos se passaram.'], () => { camp.marcar(); camp.aoTrabalho(); meninaNaCerca(); aAldeia(); J.camera = 'jogador'; aHora(.7); }); entrar('conflitos'); return voltar(falas5.conflitos);
}
// a Menina foi buscar água e parou do lado de fora da cerca, à vista de quem lê a marca
function meninaNaCerca() {
  const o = camp.marcas.agua, w = J.terra === 'encosta' ? camp.nascente : camp.fonte, f = camp.fonte, n = Math.hypot(o.x - f.x, o.z - f.z) || 1, lado = Math.sign((o.x - f.x) * (o.x - w.x) + (o.z - f.z) * (o.z - w.z)) || 1, ux = lado * (o.x - f.x) / n, uz = lado * (o.z - f.z) / n, [[x, z]] = [1.9, -1.9, 2.3, -2.3].map(l => [o.x - uz * l + ux * .4, o.z + ux * l + uz * .4]).sort((a, b) => Math.min(.5, folga(...b)) - Math.min(.5, folga(...a)));
  camp.mudar(quem('Menina'), x, z, [w.x, w.z]);
}
function guiarConflito() { const k = proximo(); if (!k) return; const o = camp.marcas[k]; camp.apontar(o, 1.3); J.alvo = { ...o, h: 1.9, nome: conflitos[k].nome }; ui.objetivo(textosMarca.objetivo.replace('{alvo}', conflitos[k].alvo), `Marca ${Object.keys(J.normas).length + 1} de 3`, m[4]); }
const VISTA = { cabras: { D: 3.9, h: 1.9, alto: .3 }, agua: { D: 3.3, h: 2.1, alto: .85 }, casa: { D: 6, h: 2.1, alto: 1.1, giro: .85 } };
async function lerConflito(k) {
  maos(true); const i = await lerMarca5(k, conflitos[k], textosMarca, { contar, camp, mirante, folga, lugares: L, umPote, sombra, decide: governos[J.governo].decide, vista: () => mirante(k === 'casa' ? L.casaMaior : camp.marcas[k], VISTA[k]) }); J.normas[k] = i; premiar('memoria', 1); salvar(); if (proximo()) { entrar('conflitos'); return voltar(); }
  await voltarAoJogo(1); entrar('normas'); return reverNorma();
}
// a aldeia de verdade se reúne no círculo, na forma de governo que a dupla escolheu
const LUGARES = {
  conselho: [[-1.7, -.5], [-1.1, -1.55], [0, -1.95], [1.1, -1.55], [1.7, -.5], [1.45, .75], [-1.45, .75], [0, 1.4]], assembleia: [[-2.3, -.2], [-1.75, -1.35], [-.65, -2.05], [.65, -2.05], [1.75, -1.35], [2.3, -.2], [-1.1, -.75], [1.1, -.75]], lideranca: [[0, -2.2], [-1.9, .5], [-1.15, 1.05], [-.35, 1.3], [.45, 1.3], [1.25, 1.05], [2, .5], [-2.5, -.35]]
}, FOCO5 = { conselho: [0, 0], assembleia: [0, .4], lideranca: [0, -2.2] };
const DA_REUNIAO = ['Mãe', 'Mulher do grupo', 'Caçador', 'Jovem', 'Mulher do litoral', 'Homem da montanha', 'Menino', 'Menina'];
function reunirPovo() {
  aoCirculo(); const c = CIRCULO.centro, k = LUGARES[J.governo] ? J.governo : 'conselho', f = FOCO5[k], ficam = new Map(); DA_REUNIAO.map(quem).filter(Boolean).forEach((g, i) => { const [x, z] = LUGARES[k][i]; ficam.set(g, [g.position.x, g.position.z, g.userData.olharBase, g.visible]); g.visible = true; camp.mudar(g, c.x + x, c.z + z, i || k !== 'lideranca' ? [c.x + f[0], c.z + f[1]] : [c.x, c.z + 3]); }); sombra();
  return () => ficam.forEach(([x, z, r, v], g) => { camp.mudar(g, x, z, [x + Math.sin(r), z + Math.cos(r)]); g.visible = v; });
}
// um ano depois, a mesma água traz outro problema: o povo se reúne, na forma que a dupla escolheu, e muda o combinado
async function reverNorma() {
  const R = revisao, C = R.casos[J.normas.agua ?? 0], k = governos[J.governo] ? J.governo : 'conselho', deCima = l => deFrente(.1, l), g = quem(R.quem); let volta; maos(true); soltarLente(); await contar(falas5.normas); await escuro(R.passou, () => { clima(.2); volta = reunirPovo(); aHora(1.3); fixarCamera(...deCima(largo() ? .74 : .92)); }); await contar(R.reuniao[k]);
  await voar(...pertoDe(g), 1.1); await contar(C.fala, R.quem); J.conversa = null; await voar(...deCima(largo() ? .8 : .95), 1.1); J.revista = await mudarNorma(C, R, contar, J.normas.agua ?? 0); som.tambores(); await contar([C.opcoes[J.revista][1], R.limite[J.limite ?? 0], falas5.revista]); clima(.78); volta(); premiar('memoria', 2); ganhar(0); guardarCarta('mandinga'); await concluir(4, 'dossie', ['educacao', 'normas']);
  await escuro(['No dia seguinte, no círculo de pedras.'], () => { aoCirculo(); J.camera = 'jogador'; aHora(HORA.dossie); }); entrar('dossie'); return montarDossie();
}

// ---------- etapa 5: o dossiê, o infográfico e mil anos depois
async function montarDossie() {
  maos(true); await aproximar(); await contar(falas5.dossie); await combinarDupla(); for (let i = 0; i < dossie.escrever.length; i++) do { await escreverParte(J, i); salvar(); } while (!await revisarParte(J, i)); premiar('codigo', 2);
  await puxarHistorico(J, ['reparte', 'convive'][Math.floor(Math.random() * 2)]); ganhar(2); premiar('codigo', 2); Object.assign(J, await montarInfografico(J)); ganhar(2); premiar('codigo', 2); J.salva = 'hoje'; salvar(); await mostrarProdutos(J); entrar('hoje'); return verHoje();
}
async function verHoje() {
  const d = perguntaFinal5, fora = [], ordem = d.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false; maos(true); await aproximar(); await contar(falas5.hoje[0]); soltarLente(); await escuro([], () => { aAldeia(); aHora(HORA.hoje); fixarCamera(...doAlto()); }); contar(falas5.hoje[1]); const volta = await puxarMilAnos(milAnos, { contar, camp, oficinas: J.oficinasM, doAlto, sombra }); lado(true);
  while (!ok) await ui.perguntar({ sobre: 'A última pergunta do ancião', pergunta: d.pergunta, opcoes: ordem.map(i => d.opcoes[i]), fora, dica: d.dica, contas: () => J.contas }, i => { ok = ordem[i] === d.certa; if (ok) { premiar('memoria', fora.length ? 1 : 2); LIMITE.forEach((n, d) => { while (J.contas.filter(x => x === d).length < n) J.contas.push(d); }); if (!J.contas.includes(3)) J.contas.push(3); } else fora.push(i); return { certo: ok, titulo: reagir(ok), texto: ok ? d.explicacao : d.dica, botao: ok ? 'Continuar' : 'Tentar de novo' }; });
  lado(false); await clarao(() => { volta(); aHora(HORA.fim); aAldeia(); J.camera = 'jogador'; }); await aproximar(); await contar(falas5.fim); await afastar(); som.tambores(); maos(false); entrar('fim'); await escuro(['Viver juntos também é uma construção.'], () => aHora(HORA.fim)); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.classList.add('com-final', 'com-final5'); const f = el('div'), t = el('div', null, 'mapa-t'), g = el('div', null, 'botoes-f'); f.append(produtos(J)); t.append(el('h2', 'Jornada 5 concluída!', 'certo')); if (temMoeda(J)) t.append(mostrarMoeda(J, 60));
    else { const b = el('button', moeda5.depois, 'vazio'); b.onclick = async () => { ui.fecharPainel(); await fazerSinais(); await escreverContagem(J, 0); const f = await provarMoeda(moeda5, contar); J.moeda = await batizar(J, await cunhar($('#pintura'), J, f, J.simbolo)); porPrecos(); guardarCarta('algarismos', 'moedas', 'zimbo'); salvar(); painelFinal(); }; t.append(el('p', moeda5.falta), b); }
    const s = el('button', 'Ir para a Jornada 6', 'cheio'), b = el('button', 'Encerrar por hoje', 'vazio'), a = el('button', 'Passear pela aldeia', 'vazio'); s.onclick = () => abrirJornada(6); a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); g.append(s, a, b); t.append(ui.colar(J.contas), ui.selos(J.selos, true), el('p', agora5, 'nota'), g); c.append(f, t);
  }, true);
}

// ---------- a cada quadro
M.aoQuadro = (dt, t) => { if (naMao) naMao.rotation.y = .3 * Math.sin(t * .8); if (!ctl.ativo || Math.floor(t * 2) === Math.floor((t - dt) * 2)) return; if (J.etapa === 'visoes') guiarPedra(); };
M.aoAbrirDiario = async () => { controle(false); await diario5(J, passo()); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 5', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

clima(.78); definirFogo(true); camp.erguer('varzea', doModelo('varzea'), 'barro', pintar); camp.mudarParaVila(); aoCirculo(); V.formar('tupinamba', .35); V.revelar(); aHora(HORA.visoes); telaInicial({ n: 5, salvo: lerSalvo(), inicio: 'Ver as pedras de luz', retomar, comecar }); iniciarLaco();
window.jogo = { J, jog, ctl, camp, render, mundo, L, V, PEDRAS, CIRCULO, cam, cena, lente, altura, fixarCamera, aHora, clima, prepararVila, erguerOficinas, aAldeia, aoCirculo, deFrente, doAlto, mirante, VISTA, temSaida, patio, folga, daFeira, chamarGente, sentarMenina, noMundo, comporInfografico, comporDossie, noChao, levar, nivel: fixarNivel };   // para testes
