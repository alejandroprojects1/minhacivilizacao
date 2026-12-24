// Roteiro da Jornada 5: Organização social
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { criarAldeia, potePintado, itemNaMao } from './aldeia.js';
import { CIRCULO, PEDRAS } from './visoes.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, guardarCarta, escuro, abrirSom, reagir, voar, fixarCamera, iniciarLaco, fixarNivel } from './motor.js';
import { etapas5, missoes5, abertura5, falas5, nomes5, opcoesVisao, visoes, textosVisao, perguntasGoverno, governos, limites, pecas5, oficinas, perguntasTrabalho, montagemPote, partilha, regras, trocas, numeros5, moeda5, perguntaMoeda, ensinos, ritmo, ensinar, conflitos, revisao, dossie, perguntasDossie, perguntaFinal5, cartas5, agora5 } from './conteudo5.js';
import { AREAS, doModelo, noMundo, conferir, conferir5, crescer, resolver5, OFICIOS } from './planta.js';
import { escolherGoverno, montarOficinas, fazerPote, repartir, escolherRegra, ouvirLados, tocarRitmo, acharBatida, normasDoPovo, combinarDupla, escreverParte, revisarParte, acharErro, abrirHistorico, escolherDesenhos, escolherForma, mostrarProdutos, produtos, nossoGoverno, diario5, comporInfografico, comporDossie } from './paineis5.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { bonsNumeros, boaMoeda, temMoeda, cunho, desenharSinais, escreverContagem, escolherFeita, cunhar, batizar, pagar, mostrarNumeros, mostrarMoeda, quadroDePrecos } from './moeda.js';
import { lerSave } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas5;
Object.assign(J, { terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', combinados: {}, reunioes: [], governo: null, limite: null, pedidos: [], oficinas: [], pote: null, cestos: null, regra: null, numeros: null, moeda: null, troca: 0, ensino: null, normas: {}, revista: null, textos: {}, desenhos: {}, forma: 'roda' });
const camp = M.camp = criarAldeia(cena, mundo), V = camp.visoes, L = camp.lugares; camp.pes = jog;
const nomear = l => l.map(t => t.replaceAll('{povo}', J.povo)), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), nomeDe = n => J.oficinas.length === 4 || n in nomes5 ? nomes5[n] || n : n;
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; }, pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; };
const OFICIO_DE = Object.fromEntries(OFICIOS.map(t => [pecas5[t].quem, t])), passoTroca = () => trocas.passos[J.troca], esperado = n => J.etapa === 'pedidos' ? n in OFICIO_DE && !J.pedidos.includes(OFICIO_DE[n]) : J.etapa === 'olaria' ? n === 'Mãe' : /^(celeiro|numeros)$/.test(J.etapa) ? n === 'Caçador' : J.etapa === 'feira' && passoTroca()?.quem === n;
const rotulo = n => !esperado(n) ? 'Conversar' : J.etapa === 'pedidos' ? oficinas.acao : J.etapa === 'olaria' ? montagemPote.acao : J.etapa === 'celeiro' ? partilha.acao : J.etapa === 'numeros' ? numeros5.acao : { pagar: trocas.comprar, entregar: trocas.entregar }[passoTroca().faz] || 'Conversar';
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', ativa: () => J.etapa !== 'titulo', fazer: falarAnciao }, () => g.position.x, () => g.position.z); const n = g.userData.nome;
  acao({ r: 2.7, prior: () => esperado(n), texto: () => rotulo(n), ativa: () => g.visible && !/titulo|abrindo|chegada/.test(J.etapa), fazer: async () => { if (esperado(n)) return ({ pedidos: ouvirPedido, olaria: fazerOPote, celeiro: noCeleiro, numeros: criarNumeros, feira: trocar })[J.etapa](n); controle(false); await olharPessoa(g); await ui.falar(nomeDe(n), [falas5.outros[n]]); controle(true); } }, () => g.position.x, () => g.position.z);
});
Object.entries(PEDRAS).forEach(([k, p]) => acoes.push({ x: p.x, z: p.z, r: 2.6, prior: true, texto: textosVisao.acao, ativa: () => J.etapa === 'visoes' && !J.reunioes.includes(k), fazer: () => verReuniao(k) }));
const CONFLITOS = Object.keys(conflitos), proximo = () => CONFLITOS.find(k => J.normas[k] === undefined);
CONFLITOS.forEach(k => acao({ r: 3.6, prior: true, texto: 'Ler a marca', ativa: () => J.etapa === 'conflitos' && !!camp.marcas && proximo() === k, fazer: () => lerConflito(k) }, () => camp.marcas?.[k].x ?? 999, () => camp.marcas?.[k].z ?? 999));

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-5', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'combinados'];
const GUARDAR = [...DE_ANTES, 'contas', 'reunioes', 'governo', 'limite', 'pedidos', 'oficinas', 'pote', 'cestos', 'regra', 'numeros', 'moeda', 'troca', 'ensino', 'normas', 'revista', 'textos', 'desenhos', 'forma'];
const ORDEM = ['visoes', 'governo', 'pedidos', 'oficinas', 'olaria', 'celeiro', 'numeros', 'feira', 'contaFeira', 'tambor', 'conflitos', 'normas', 'dossie', 'hoje', 'fim'];   // pontos em que o progresso é salvo
const lerSalvo = () => { const s = lerSave(5); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) })); return true; } catch { return false; } }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: Geografia', 'Etapa 3 de 5: Geografia e História', 'Etapa 4 de 5: História', 'Etapa 5 de 5: Inclusão Digital'];
const PASSO = { visoes: 1, governo: 1, pedidos: 2, oficinas: 2, olaria: 2, celeiro: 3, numeros: 3, feira: 3, contaFeira: 3, tambor: 4, conflitos: 4, normas: 4, dossie: 5, hoje: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { visoes: 2, governo: 2, pedidos: .7, oficinas: .9, olaria: 1, celeiro: .85, numeros: .9, feira: 1, contaFeira: 1.2, tambor: 1.8, conflitos: .85, normas: 1.1, dossie: 1.4, hoje: 1.55, fim: .85 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  visoes() { guiarPedra(); ui.missao(1, missoes5[1]); },
  governo() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', '4 de 4 reuniões observadas', m[1]); },
  pedidos() { guiarPedido(); ui.missao(2, missoes5[2]); },
  oficinas() { J.alvo = ancora(); ui.objetivo('Ponha os ofícios na planta com o ancião', J.oficinas.length ? 'A planta já começou' : '4 de 4 pedidos ouvidos', m[2]); },
  olaria() { guiarPessoa('Mãe'); ui.objetivo(montagemPote.objetivo, 'Siga a luz até a olaria', m[2]); },
  celeiro() { guiarPessoa('Caçador'); ui.objetivo(partilha.objetivo, 'O guarda precisa de ajuda', m[3]); ui.missao(3, missoes5[3]); },
  numeros() { guiarPessoa('Caçador'); ui.objetivo(numeros5.objetivo, numeros5.nota, m[3]); },
  feira() { guiarTroca(); },
  contaFeira() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', 'A obsidiana chegou', m[3]); },
  tambor() { J.alvo = ancora(); ui.objetivo('Sente-se perto do fogo com o ancião', '', m[4]); ui.missao(4, missoes5[4]); },
  conflitos() { guiarConflito(); },
  normas() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', '3 de 3 marcas lidas', m[4]); },
  dossie() { J.alvo = ancora(); ui.objetivo('Escreva o dossiê com o ancião', Object.keys(J.textos).length ? 'O texto já começou' : '', m[5]); ui.missao(5, missoes5[5]); },
  hoje() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'É o último passo da jornada', m[5]); },
  fim() { J.alvo = null; ui.objetivo('Jornada 5 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
async function concluir(n, proxima, premios, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await ui.missaoCompleta(n, missoes5[n], premios, novos, ok, J.contas); }
const aHora = v => { camp.vento = v > 1.3 ? .1 : 1; mundo.definirHora(J.hora = J.horaAlvo = v); }, clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; }, sombra = () => { render.shadowMap.needsUpdate = true; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null, animar = (seg, f) => new Promise(ok => { const t0 = performance.now(), p = () => { const k = Math.min(1, (performance.now() - t0) / (seg * 1000)); f(k); k < 1 ? requestAnimationFrame(p) : ok(); }; p(); });
const perto = (l, d) => l.sort((a, b) => Math.hypot(d(a).x - jog.x, d(a).z - jog.z) - Math.hypot(d(b).x - jog.x, d(b).z - jog.z))[0], folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r - .32));
// procura um ponto de vista livre de casas e copas, de preferência do lado da área coletiva
function mirante(foco, { D = 4.6, h = 2.6, alto = .35, giro = 2.4, de = null } = {}) {
  const p = de || camp.praca, u = Math.atan2(p.x - foco.x, p.z - foco.z), G = mundo.obstaculos.filter(o => (o.r >= .9 || o.arvore && o.r > 0) && Math.hypot(o.x - foco.x, o.z - foco.z) > .7); let m = null, nota = -99;
  for (const k of [1, .84, 1.2]) for (let i = 0; i < 25; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .2; if (Math.abs(g) > giro) continue; const a = u + .3 + g, x = foco.x + Math.sin(a) * D * k, z = foco.z + Math.cos(a) * D * k; let f = .7; for (const o of G) { const t = Math.max(o.arvore ? .55 : .12, Math.min(1, ((o.x - foco.x) * (x - foco.x) + (o.z - foco.z) * (z - foco.z)) / (D * k) ** 2)), d = Math.hypot(foco.x + (x - foco.x) * t - o.x, foco.z + (z - foco.z) * t - o.z); f = Math.min(f, d - (o.arvore ? 2.4 : o.r === 1.3 ? 1 : o.r + .75)); } for (const q of camp.todos) if (q.visible) f = Math.min(f, Math.hypot(q.position.x - x, q.position.z - z) - 1.7); f -= Math.abs(g) * .22 + Math.abs(k - 1) * .5; if (f > nota) { nota = f; m = [x, z]; } }
  return [noChao(...m, h), noChao(foco.x, foco.z, alto)];
}
// repete a pergunta até a dupla acertar; devolve quantos erros houve. "acertou" roda junto com a resposta certa
async function insistir(q, { sobre, conta = null, certo = null, errado = 'Pense mais um pouco.', botao = 'Continuar', fixa = false, contexto = '', acertou = null }) {
  const fora = [], ordem = q.opcoes.map((_, i) => i); if (!fixa) ordem.sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), fora, dica: q.dica, contexto, contas: conta === null ? null : () => J.contas }, i => { ok = ordem[i] === q.certa; if (!ok) fora.push(i); else { acertou?.(); if (conta !== null) { J.contas.push(conta); premiar(['memoria', 'territorio', 'codigo'][conta] || 'territorio', fora.length ? 1 : 2); } } return { certo: ok, titulo: ok ? certo || reagir(true) : errado, texto: ok ? q.explicacao : q.dica, botao: ok ? botao : 'Tentar de novo' }; });
  return fora.length;
}
const PERGUNTA = ['História', 'Geografia', 'Inclusão Digital'].map(d => 'O ancião pergunta: ' + d), perguntar = async (q, disc) => { await aproximar('pergunta'); return insistir(q, { sobre: PERGUNTA[disc], conta: disc }); };

// ---------- lugares: o círculo de pedras e a aldeia
function prepararVila() {
  if (!AREAS[J.terra]) J.terra = 'varzea'; const tipos = l => l.map(p => p?.t).sort().join(), base = Array.isArray(J.pecas) ? J.pecas.slice(0, 8) : [], modelo = doModelo(J.terra); if (tipos(base) !== tipos(modelo) || !conferir(J.terra, base).every(x => x.ok)) J.pecas = modelo; if (J.pecas.length < 9) J.pecas = [...J.pecas, ...crescer(J.terra, J.pecas)]; J.material ||= J.terra === 'varzea' ? 'barro' : 'pedra';
  camp.erguer(J.terra, J.pecas, J.material, pintar); camp.mudarParaVila(); camp.abrirCaminhos([...J.pecas, ...J.oficinas]); sombra();
}
const erguerOficinas = () => { const l = camp.montarOficinas(J.terra, J.oficinas, pintar); camp.abrirCaminhos([...J.pecas, ...J.oficinas]); porPrecos(); return l; };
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
// o objeto que a dupla leva na mão durante as trocas
let naMao = null; const levar = id => { naMao?.removeFromParent(); naMao = null; if (!id) return; naMao = itemNaMao(id, J.pote || BOM, J.simbolo || SIMBOLO, pintura, pintar, faceDaMoeda); naMao.position.set(largo() ? .26 : .18, -.31, -.78); cam.add(naMao); }, BOM = { base: 3, barriga: 5, boca: 2 };
const carga = () => J.etapa === 'feira' ? passoTroca()?.leva || null : null;
// a moeda da dupla vira a peça que se leva na mão e o quadro de preços do lugar das trocas
const faceDaMoeda = verso => { const c = document.createElement('canvas'); c.width = c.height = 256; cunho(c.getContext('2d'), J.moeda, 256, { verso, J }); return c; }, porPrecos = () => { if (boaMoeda(J.moeda) && bonsNumeros(J.numeros)) camp.porPrecos(quadroDePrecos(J)); };

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(4) || lerSave(3) || lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura5, () => { $('#titulo').hidden = true; prepararVila(); aoCirculo(); V.apagar(); J.camera = 'jogador'; aHora(HORA.visoes); som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 5'); ui.passo(1); J.alvo = ancora();
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6600);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); let etapa = s.etapa; const ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); if (ja('pedidos') && !governos[J.governo]) etapa = J.reunioes.length === 4 ? 'governo' : 'visoes'; if (J.numeros?.length !== 10) J.numeros = null; if (!boaMoeda(J.moeda)) J.moeda = null; if (/^(feira|contaFeira)$/.test(etapa) && !bonsNumeros(J.numeros)) { etapa = 'numeros'; J.troca = 0; } if (/^(feira|contaFeira)$/.test(etapa) && !J.moeda && (J.troca > 2 || etapa !== 'feira')) { etapa = 'feira'; J.troca = 0; } J.salva = etapa; J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; V.apagar(); J.reunioes.forEach(V.visto); prepararVila();
    if (ja('olaria')) { if (J.oficinas.length !== 4 || !conferir5(J.terra, J.pecas, J.oficinas).every(x => x.ok)) J.oficinas = resolver5(J.terra, J.pecas) || J.oficinas; erguerOficinas().forEach(p => p.erguer(1)); camp.aoTrabalho(); }
    if (ja('conflitos')) { camp.marcar(); Object.entries(J.normas).forEach(([k, i]) => camp.combinar(k, i)); }
    /^(visoes|governo|dossie|hoje)$/.test(etapa) ? aoCirculo() : aAldeia(); aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; entrar(etapa); levar(carga()); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  controle(false); await aproximar();
  if (J.etapa === 'chegada') {
    if (!J.povo) { await dizer(falas5.semNome); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); }
    await dizer(falas5.chegada); await ui.caminho(1, 'O caminho da Jornada 5', 'São cinco etapas. Quando a última terminar, a jornada estará concluída.', 'Começar a etapa 1'); await afastar(); entrar('visoes'); await linhaDoOlhar();
  } else if (J.etapa === 'governo') return escolherComoDecidir();
  else if (J.etapa === 'oficinas') return desenharOficios();
  else if (J.etapa === 'contaFeira') return fecharTrocas();
  else if (J.etapa === 'tambor') return contarHistoria();
  else if (J.etapa === 'normas') return fecharNormas();
  else if (J.etapa === 'dossie') return escreverDossie();
  else if (J.etapa === 'hoje') return verHoje();
  else { const d = falas5.dicas[J.etapa === 'olaria' ? 'pote' : J.etapa] || falas5.dicas.fim; await dizer([d]); await afastar(); }
  controle(true);
}

// ---------- etapa 1: quatro reuniões e a escolha do povo
function guiarPedra() { const k = perto(Object.keys(PEDRAS).filter(k => !J.reunioes.includes(k)), k => PEDRAS[k]); if (!k) return; const p = PEDRAS[k], c = CIRCULO.centro; camp.apontar({ x: p.x + (c.x - p.x) * .12, z: p.z + (c.z - p.z) * .12 }, 1.3); J.alvo = { x: p.x, z: p.z, h: 2, nome: 'Pedra de luz' }; ui.objetivo(textosVisao.objetivo, `${J.reunioes.length} de 4 reuniões`, m[1]); }
const deFrente = (a, longe = 1) => { const c = CIRCULO.centro, k = (largo() ? 1 : 1.45) * longe; return [noChao(c.x + Math.sin(a) * 7.4 * k, c.z + Math.cos(a) * 7.4 * k, 3.7 * k), noChao(c.x, c.z, .75)]; };
async function verReuniao(k) {
  const q = visoes[k], a = PEDRAS[k].a; controle(false); camp.apontar(null); J.alvo = null; som.estrela(); V.visto(k); V.formar(k, a); await voar(...deFrente(a), 1.6); som.estrela(); await espera(J.suave ? 0 : 700); lente.ay = .08; await ui.falar(q.nome + ', ' + q.quando, [q.ver]); lente.ay = 0; lado(true); if (largo()) voar(...deFrente(a, 1.25), .9);
  const e = await insistir({ ...q, pergunta: textosVisao.pergunta, opcoes: opcoesVisao }, { sobre: q.nome, fixa: true, contexto: q.ver, certo: opcoesVisao[q.certa] + '.', errado: textosVisao.errado, acertou: () => { V.revelar(); som.estrela(); } }); lado(false); lente.ay = .08; await ui.falar('Olhem de novo', [textosVisao.legenda]); lente.ay = 0; J.reunioes.push(k); premiar('memoria', e ? 1 : 2); V.apagar(); await voltarAoJogo(1);
  if (J.reunioes.length < 4) { salvar(); guiarPedra(); } else { entrar('governo'); ui.aviso('Quatro povos, quatro reuniões. Volte ao ancião.', 4200); } await linhaDoOlhar(); controle(true);
}
async function escolherComoDecidir() {
  const antes = J.memoria; enquadrar('fala'); await dizer(falas5.governo); for (const q of perguntasGoverno) await perguntar(q, 0); enquadrar('fala'); await dizer(nomear(falas5.escolha)); soltarLente(); const a = .1; V.formar('conselho', a); await voar(...deFrente(a, largo() ? 1.25 : 1), 1.3); lado(true);
  J.governo = await escolherGoverno(id => { V.formar(id, a); setTimeout(V.revelar, J.suave ? 0 : 1500); som.estrela(); }); J.limite = await ui.escolher(limites.pergunta, limites.opcoes, { sobre: limites.sobre }); ui.fecharPainel(); lado(false); som.acerto(); lente.ay = .06; await ui.falar('O que o povo decidiu', [governos[J.governo].frase, limites.frases[J.limite]]); lente.ay = 0; V.apagar(); await aproximar(); await dizer(falas5.escolhido);
  guardarCarta('roda'); await ui.descoberta('Um conselho perto de nós', [['roda', cartas5.roda]]); await concluir(1, 'pedidos', [['Reuniões', 4], ['Memória', J.memoria - antes]], ['politica']); soltarLente(); await escuro(['A noite passou.', 'O dia começa na aldeia.'], () => { aAldeia(); aHora(.55); }); await aproximar(); await dizer(falas5.pedidos); await afastar(); entrar('pedidos'); await linhaDoOlhar(); controle(true);
}

// ---------- etapa 2: ouvir, planejar e fazer
// a luz fica do lado livre da pessoa, de preferência o de quem vem da área coletiva
function guiarPessoa(n, h = 1.95) {
  const p = quem(n).position, u = Math.atan2(camp.praca.x - p.x, camp.praca.z - p.z); let m = null, nota = -9; for (let i = 0; i < 17; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .37, q = { x: p.x + Math.sin(u + g) * 1.05, z: p.z + Math.cos(u + g) * 1.05 }, f = Math.min(.3, folga(q.x, q.z)) - Math.abs(g) * .12; if (f > nota) { nota = f; m = q; } }
  camp.apontar(m, .8); J.alvo = { x: p.x, z: p.z, h, nome: nomeDe(n) };
}
function guiarPedido() { const n = perto(OFICIOS.filter(t => !J.pedidos.includes(t)).map(t => pecas5[t].quem), n => quem(n).position); if (!n) return; guiarPessoa(n); ui.objetivo(oficinas.objetivo, `${J.pedidos.length} de 4 pessoas`, m[2]); }
async function ouvirPedido(n) { const t = OFICIO_DE[n]; controle(false); camp.apontar(null); await olharPessoa(quem(n)); await ui.falar(nomes5[n], pecas5[t].diz); J.pedidos.push(t); som.conta(); premiar('territorio', 1); ui.aviso(`${pecas5[t].nome}: ${pecas5[t].curto}.`, 4600); if (J.pedidos.length < 4) { salvar(); guiarPedido(); } else entrar('oficinas'); await linhaDoOlhar(900); controle(true); }
const doAlto = t => { const A = AREAS[t], x = A.x0 + 14, z = A.z0 - 18, y = altura(x, z), k = largo() ? 1 : 1.7; return [ponto(x + 13 * k, y + 18 * k, z), ponto(x - 1, y, z)]; };
async function desenharOficios() {
  enquadrar('fala'); await dizer(falas5.oficinas); const antes = J.territorio; await montarOficinas(J, salvar); premiar('territorio', 2); salvar(); soltarLente(); ui.objetivo(''); J.alvo = null; const [de, foco] = doAlto(J.terra), P = erguerOficinas();
  await escuro([], () => { fixarCamera(de, foco); lente.ay = .1; aHora(.95); }); for (const p of P) { som.bater(); setTimeout(som.bater, 240); await animar(J.suave ? .2 : .8, p.erguer); sombra(); await espera(160); } som.tambores(); camp.aoTrabalho(); await espera(500); await ui.falar('Ancião', falas5.prontas, true); lente.ay = 0; aAldeia(); await voltarAoJogo(2); await aproximar(); await dizer(falas5.trabalho);
  for (const q of perguntasTrabalho) await perguntar(q, q.disc); guardarCarta('casas'); await ui.descoberta('Muita gente, nenhum palácio', [['casas', cartas5.casas]]); enquadrar('fala'); await dizer(falas5.pote); J.ganhou = J.territorio - antes; await afastar(); entrar('olaria'); await linhaDoOlhar(); controle(true);
}
let barro = null;
async function fazerOPote() {
  const [bx, by, bz] = L.bancada, o = L.olaria, d = Math.hypot(o.x - bx, o.z - bz) || 1, ux = (o.x - bx) / d, uz = (o.z - bz) / d; controle(false); camp.apontar(null); J.alvo = null; await olharPessoa(quem('Mãe')); await ui.falar(nomes5['Mãe'], montagemPote.mestra); barro?.userData.esvaziar(); barro?.removeFromParent(); const forma = { base: 1, barriga: 2, boca: 4 }; barro = potePintado(forma, J.simbolo || SIMBOLO, pintura, 1); barro.position.set(bx, by, bz); cena.add(barro); sombra();
  const longe = largo() ? 1.5 : 1.95, cg = Math.cos(.5), sg = Math.sin(.5); await voar(ponto(bx + (ux * cg - uz * sg) * longe, by + .72, bz + (uz * cg + ux * sg) * longe), ponto(bx, by + .4, bz), 1.1); lado(true); J.pote = await fazerPote(forma, f => { barro.userData.mudar(f); sombra(); }); lado(false); salvar(); som.bater(); await animar(J.suave ? .3 : 2.2, k => { barro.userData.queimar(k); barro.rotation.y = k * 6.28; }); barro.userData.enfeitar(); som.tambores(); await espera(500); lente.ay = .08; await ui.falar(nomes5['Mãe'], montagemPote.depois); lente.ay = 0;
  premiar('memoria', 2); await concluir(2, 'celeiro', [['Ofícios', 4], ['Território', J.ganhou || 6]], ['social']); await escuro(['Veio o tempo da colheita.'], () => { barro.visible = false; aAldeia(); aHora(.75); camp.campos().forEach(f => f.t.crescer(.18)); }); await aproximar(); await dizer(falas5.colheita); await afastar(); entrar('celeiro'); await linhaDoOlhar(); controle(true);
}

// ---------- etapa 3: repartir, guardar e trocar
// um lugar em frente ao celeiro que não encoste nas casas vizinhas
function frenteLivre(S) {
  const dx = S.x - S.foco.x, dz = S.z - S.foco.z, d = Math.hypot(dx, dz), u = Math.atan2(dx, dz), l = []; for (let i = 0; i < 17; i++) for (const k of [1, .85, 1.2]) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .13, q = [S.foco.x + Math.sin(u + g) * d * k, S.foco.z + Math.cos(u + g) * d * k]; l.push([...q, Math.min(.25, folga(...q)) - Math.abs(g) * .3 - Math.abs(k - 1) * .4]); }
  return l.sort((a, b) => b[2] - a[2])[0];
}
async function noCeleiro() {
  const n = 'Caçador', S = L.celeiro, dizerG = l => ui.falar(nomes5[n], l), cesta = v => v === 1 ? '1 cesto' : `${v} cestos`, antes = [jog.x, jog.z]; controle(false); camp.apontar(null); J.alvo = null; await olharPessoa(quem(n)); await dizerG(partilha.intro); J.cestos = await repartir(); const r = J.cestos.reserva, falta = Math.max(0, partilha.precisa - partilha.colheitaSeca - r); await dizerG([r >= 3 ? partilha.bom : partilha.semReserva]);
  await escuro(['Um ano depois.', partilha.seca], () => { clima(.12); aHora(1.05); const g = quem(n).position, w = largo() ? .55 : 1, [x, z] = frenteLivre(S); porJog(x, z, S.foco.x + (g.x - S.foco.x) * w, S.foco.z + (g.z - S.foco.z) * w); }); await dizerG([partilha.pouca, (falta ? r ? partilha.ajuda : partilha.vazia : partilha.salvou).replace('{r}', cesta(r)).replace('{n}', cesta(falta))]); premiar('territorio', falta ? 1 : 3); J.regra = await escolherRegra(); premiar('memoria', 1); await dizerG([regras.opcoes[J.regra].depois]);
  await escuro(['A chuva voltou, e a terra ficou verde de novo.'], () => { clima(.78); aHora(.9); camp.campos().forEach(f => f.t.crescer(.8)); const g = quem(n).position; porJog(...antes, g.x, g.z); }); entrar('numeros'); return criarNumeros();
}
// a dupla desenha dez sinais e escreve com eles; o que já foi desenhado fica salvo a cada sinal
async function criarNumeros() {
  const n = 'Caçador', dizerG = l => ui.falar(nomes5[n], l); controle(false); camp.apontar(null); J.alvo = null; await olharPessoa(quem(n)); if (!bonsNumeros(J.numeros)) { await dizerG(numeros5.intro); await fazerSinais(); } let e = 0; for (let i = 0; i < numeros5.rodadas.length; i++) e += await escreverContagem(J, i); premiar('codigo', e ? 2 : 4); await dizerG(numeros5.depois);
  guardarCarta('fichas', 'algarismos'); await ui.descoberta('Quem anotava tudo isso?', ['fichas', 'algarismos'].map(k => [k, cartas5[k]])); await dizerG(trocas.pedido); J.troca = 0; entrar('feira'); levar(carga()); ui.aviso('Vocês levam o pote que fizeram na olaria.', 4200); await linhaDoOlhar(); controle(true);
}
const fazerSinais = async () => { J.numeros = await desenharSinais($('#pintura'), J.numeros, l => { J.numeros = l; salvar(); }); salvar(); }, fazerMoeda = async () => { const f = await escolherFeita(J); J.moeda = await batizar(J, await cunhar($('#pintura'), J, f, J.simbolo)); salvar(); };
function guiarTroca() { const p = passoTroca(); if (!p) return; guiarPessoa(p.quem); ui.objetivo(trocas.objetivo, J.troca ? trocas.passos[J.troca - 1].nota : 'Procurem no lugar das trocas', m[3]); }
// o que está na mão vai para a outra pessoa, e o que ela dá em troca vem para a mão
async function entregar(recebe) {
  const g = naMao, de = g?.position.clone(); som.colher(); if (g) await animar(J.suave ? .1 : .45, k => { g.position.set(de.x * (1 - k), de.y + k * .2, de.z - k * .9); g.scale.setScalar(1 - k * .5); }); levar(recebe); if (!recebe) return; const h = naMao, a = h.position.clone(); som.conta(); await animar(J.suave ? .1 : .5, k => h.position.set(a.x * k, a.y + (1 - k) * .2, a.z - (1 - k) * .9));
}
async function trocar(n) {
  const p = passoTroca(), dizerN = l => ui.falar(nomes5[n] || n, l); controle(false); camp.apontar(null); await olharPessoa(quem(n));
  if (p.faz === 'moeda') { if (!J.moeda) { await dizerN(moeda5.intro); await fazerMoeda(); premiar('memoria', 2); } som.tambores(); porPrecos(); sombra(); { const P = L.feira.placa; await voar(...mirante(P, { D: largo() ? 2.3 : 3.7, h: 1.75, alto: 1.85, giro: .9, de: P.frente }), 1.1); } await espera(J.suave ? 200 : 900); await olharPessoa(quem(n)); await dizerN(moeda5.valendo); await entregar('moedas'); ui.aviso(trocas.vendeu, 4200); premiar('territorio', 1); }
  else { await dizerN(p.diz); if (p.faz === 'pagar') { const e = await pagar(J, trocas.preco, trocas.bolsa); premiar('codigo', e ? 1 : 2); await entregar('obsidiana'); ui.aviso(trocas.comprou, 4200); premiar('territorio', 1); } if (p.faz === 'entregar') { await entregar(null); premiar('territorio', 1); } }
  J.troca++; if (J.troca < trocas.passos.length) { salvar(); guiarTroca(); } else entrar('contaFeira'); await linhaDoOlhar(900); controle(true);
}
async function fecharTrocas() {
  enquadrar('fala'); await dizer(falas5.trocas); await perguntar(perguntaMoeda, 1); guardarCarta('moedas', 'zimbo'); await ui.descoberta('O que já foi dinheiro', ['moedas', 'zimbo'].map(k => [k, cartas5[k]])); await concluir(3, 'tambor', [['Sinais', 10], ['Moeda', 1]], ['economia']);
  soltarLente(); await escuro(['A noite caiu.'], () => { aAldeia(); aHora(HORA.tambor); }); await aproximar(); await dizer(falas5.noite); return baterTambor();
}

// ---------- etapa 4: a história em batidas, os conflitos e as normas
// um lugar livre em volta do fogo, longe das casas, de quem joga e do ancião
function aoPeDoFogo(P) { const a = camp.anciao.position, l = []; for (const d of [1.7, 2, 2.4]) for (let i = 0; i < 24; i++) { const g = i * .2618, x = P.x + Math.sin(g) * d, z = P.z + Math.cos(g) * d; l.push({ x, z, n: Math.min(.7, folga(x, z)) + .4 * Math.min(1.5, Math.hypot(a.x - x, a.z - z)) + .3 * Math.min(1, Math.hypot(jog.x - x, jog.z - z)) - d * .5 }); } return l.sort((q, r) => r.n - q.n)[0]; }
// quem aprendeu, ensina: a menina senta perto do fogo e repete a história com uma batida trocada
async function ouvirMenina() {
  const g = quem(ensinar.quem), casa = g.position.clone(), P = camp.praca, p = aoPeDoFogo(P); soltarLente(); camp.mudar(g, p.x, p.z, [P.x, P.z]); const de = pertoDe(g); await voar(...de, 1.1); lente.ay = .08; await ui.falar(ensinar.quem, ensinar.pede); lente.ay = 0; lado(true); const e = await acharBatida(); premiar('memoria', e ? 1 : 2); lado(false); lente.ay = .08; await ui.falar(ensinar.quem, ensinar.depois); lente.ay = 0; J.conversa = null; camp.mudar(g, casa.x, casa.z, [P.x, P.z]);
}
// vista de frente de uma pessoa, na altura dos olhos dela
function pertoDe(g) { const h = g.userData.alturaOlhos, o = { x: g.position.x + Math.sin(g.rotation.y), z: g.position.z + Math.cos(g.rotation.y) }, v = mirante(g.position, { D: largo() ? 1.9 : 2.6, h: h + .12, alto: h - .16, giro: 1.7, de: o }); camp.mudar(g, g.position.x, g.position.z, [v[0].x, v[0].z]); J.conversa = g; return v; }
async function contarHistoria() { enquadrar('fala'); await dizer(falas5.noite); return baterTambor(); }
async function baterTambor() {
  J.etapa = 'tambor'; if (J.salva !== 'tambor') entrar('tambor'); await aproximar('pergunta'); let erros = 0; for (let i = 0; i < ritmo.versos.length; i++) erros += await tocarRitmo(i); premiar('memoria', erros ? 2 : 4); await ouvirMenina(); await aproximar(); await dizer(falas5.ensino); enquadrar('pergunta'); J.ensino = await ui.escolher(ensinos.pergunta, ensinos.opcoes.map(o => o[0]), { sobre: ensinos.sobre }); ui.fecharPainel(); som.acerto(); if (!J.selos.includes('educacao')) J.selos.push('educacao');
  guardarCarta('grio'); await ui.descoberta('Quem guarda a história', [['grio', cartas5.grio]]); soltarLente(); await escuro(['Alguns anos se passaram.'], () => { camp.marcar(); aAldeia(); aHora(.7); }); await aproximar(); await dizer(falas5.conflitos); await afastar(); entrar('conflitos'); await linhaDoOlhar(); controle(true);
}
function guiarConflito() { const k = proximo(); if (!k) return; const o = camp.marcas[k]; camp.apontar(o, 1.3); J.alvo = { ...o, h: 1.9, nome: conflitos[k].nome }; ui.objetivo(`Leia a marca: ${conflitos[k].alvo}`, `Marca ${Object.keys(J.normas).length + 1} de 3: siga a luz`, m[4]); }
const VISTA = { cabras: { D: 3.9, h: 1.9, alto: .3 }, agua: { D: 5, h: 2.5 }, casa: { D: 6, h: 2.1, alto: 1.1, giro: .85 } };
async function lerConflito(k) {
  const q = conflitos[k], o = camp.marcas[k], foco = k === 'casa' ? L.casaMaior : o, n = Object.keys(J.normas).length + 1; controle(false); camp.apontar(null); lado(true); await voar(...mirante(foco, VISTA[k]), 1.2);
  lado(false); lente.ay = .06; await ui.falar('O que se vê', [q.ver]); lente.ay = 0; lado(true); await insistir(q, { sobre: `Marca ${n} de 3: ${q.nome}`, certo: 'O que está por trás', errado: 'A marca conta outra coisa.' }); await ouvirLados(q.lados); const i = await ui.escolher(q.norma, q.opcoesNorma.map(x => x[0]), { sobre: governos[J.governo]?.decide || 'O povo conversou.' }); ui.fecharPainel(); lado(false); lente.ay = .06; camp.combinar(k, i); sombra(); som.estrela(); await espera(600); await ui.falar('O que mudou', [q.opcoesNorma[i][1]]); lente.ay = 0; J.normas[k] = i; premiar('memoria', 1); await voltarAoJogo();
  if (proximo()) { salvar(); guiarConflito(); } else { entrar('normas'); ui.aviso('Três brigas, três combinados. Volte ao ancião.', 4200); } await linhaDoOlhar(); controle(true);
}
async function fecharNormas() {
  const antes = J.memoria; enquadrar('fala'); await dizer([...falas5.normas, ...falas5.envelhece]); await reverNorma(); guardarCarta('mandinga'); await ui.descoberta('Uma lei guardada na voz', [['mandinga', cartas5.mandinga]]); await concluir(4, 'dossie', [['Normas', 3], ['Memória', J.memoria - antes + 5]], ['educacao', 'normas']);
  soltarLente(); await escuro(['No dia seguinte, no círculo de pedras.'], () => { aoCirculo(); aHora(HORA.dossie); }); await aproximar(); await dizer(falas5.dossie); return montarDossie();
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
async function reverNorma() {
  const R = revisao, C = R.casos[J.normas.agua ?? 0], k = governos[J.governo] ? J.governo : 'conselho', deCima = l => deFrente(.1, l); let voltar; soltarLente(); J.alvo = null; await escuro(R.passou, () => { clima(.2); voltar = reunirPovo(); aHora(1.3); fixarCamera(...deCima(largo() ? .74 : .92)); }); lente.ay = .08; await ui.falar(R.titulo, [R.reuniao[k]]);
  const g = quem(R.quem); await voar(...pertoDe(g), 1.1); await ui.falar(R.quem, C.fala); J.conversa = null; lente.ay = 0; lado(true); await voar(...deCima(largo() ? .9 : .92), 1.1);
  const i = await ui.escolher(R.escolha, C.opcoes.map(o => o[0]), { sobre: R.sobre }); ui.fecharPainel(); lado(false); som.acerto(); J.revista = i; lente.ay = .08; await ui.falar(R.mudou, [C.opcoes[i][1], R.limite[J.limite ?? 0]]); lente.ay = 0; await aproximar(); await dizer(falas5.revista); clima(.78); voltar();
}

// ---------- etapa 5: o dossiê e o infográfico
async function escreverDossie() { enquadrar('fala'); await dizer(falas5.dossie); return montarDossie(); }
async function montarDossie() {
  if (J.etapa !== 'dossie') entrar('dossie'); const antes = J.codigo; await aproximar(); await combinarDupla(); for (let i = 0; i < dossie.escrever.length; i++) do { await escreverParte(J, i); salvar(); } while (!await revisarParte(J, i)); premiar('codigo', 2);
  await acharErro(J, ['reparte', 'convive'][Math.floor(Math.random() * 2)]); await abrirHistorico(); premiar('codigo', 2); for (const q of perguntasDossie) await perguntar(q, 2); J.desenhos = await escolherDesenhos(J); J.forma = await escolherForma(); premiar('codigo', 2); J.ganhou = J.codigo - antes; J.salva = 'hoje'; salvar(); await mostrarProdutos(J); entrar('hoje'); enquadrar('fala'); return verHoje();
}
async function verHoje() {
  enquadrar('fala'); await dizer(falas5.hoje); const d = perguntaFinal5; await dizer(d.antes); await aproximar('pergunta'); await insistir(d, { sobre: 'A última pergunta do ancião', conta: 3 }); enquadrar('fala'); await dizer(nomear(falas5.fim)); await afastar(); som.tambores(); entrar('fim'); await escuro(['Fim da Jornada 5: Organização social.', 'Viver juntos também é uma construção.'], () => { aAldeia(); aHora(HORA.fim); }); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Jornada 5 concluída!', 'certo'), el('p', 'Vocês mostraram quem decide, quem produz, quem ensina e como o povo resolve os conflitos.'), ui.trilha(6));
    if (temMoeda(J)) c.append(el('h3', moeda5.feito), mostrarMoeda(J), mostrarNumeros(J)); else { const b = el('button', moeda5.depois, 'cheio'); b.onclick = async () => { ui.fecharPainel(); await fazerSinais(); for (let i = 0; i < numeros5.rodadas.length; i++) await escreverContagem(J, i); await fazerMoeda(); porPrecos(); guardarCarta('algarismos', 'moedas', 'zimbo'); salvar(); painelFinal(); }; c.append(el('h3', moeda5.feito), el('p', moeda5.falta), b); }
    c.append(el('h3', 'O dossiê e o infográfico'), produtos(J));
    c.append(el('h3', 'Como decidimos'), nossoGoverno(J), el('h3', 'As normas do povo'), normasDoPovo(J), ui.colar(J.contas), ui.selos(J.selos, true), el('p', `${J.selos.length} de 20 selos do projeto.`, 'nota')); const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, v]) => { const i = el('li'); i.append(el('b', v), el('span', n)); l.append(i); }); const q = el('ol', null, 'agora-que'); agora5.forEach(t => q.append(el('li', t))); c.append(l, el('h3', 'E agora?'), q);
    const b = el('button', 'Encerrar por hoje', 'cheio'), a = el('button', 'Passear pela aldeia', 'vazio'); a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); c.append(b, a);
  });
}

// ---------- a cada quadro
M.aoQuadro = (dt, t) => { if (naMao) naMao.rotation.y = .3 * Math.sin(t * .8); if (!ctl.ativo || Math.floor(t * 2) === Math.floor((t - dt) * 2)) return; if (J.etapa === 'visoes') guiarPedra(); if (J.etapa === 'pedidos') guiarPedido(); };
M.aoAbrirDiario = async () => { controle(false); await diario5(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 5', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

clima(.78); definirFogo(true); camp.erguer('varzea', doModelo('varzea'), 'barro', pintar); camp.mudarParaVila(); aoCirculo(); V.formar('tupinamba', .35); V.revelar(); aHora(HORA.visoes); telaInicial({ n: 5, salvo: lerSalvo(), inicio: 'Ver as pedras de luz', retomar, comecar }); iniciarLaco();
window.jogo = { J, jog, ctl, camp, render, mundo, L, V, PEDRAS, CIRCULO, cam, cena, lente, altura, fixarCamera, aHora, clima, prepararVila, erguerOficinas, aAldeia, aoCirculo, deFrente, doAlto, mirante, VISTA, temSaida, frenteLivre, folga, noMundo, comporInfografico, comporDossie, noChao, levar, nivel: fixarNivel };   // para testes
