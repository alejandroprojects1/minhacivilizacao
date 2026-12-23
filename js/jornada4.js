// Roteiro da Jornada 4: Sedentarismo
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { criarVale, LUGARES, PISTAS } from './vale.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, guardarCarta, escuro, abrirSom, desafio, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas4, missoes4, abertura4, falas4, cao, plantio, vigiar, pastoreio, perguntasDomesticar, balanca, perguntasRitmo, lugares4, comparar, riscos, perguntasPlanta, prova, montagem, dezAnos, impactos, viajantes, perguntaFinal4, cartas4, agora4 } from './conteudo4.js';
import { AREAS, doModelo, noMundo, conferir } from './planta.js';
import { esconderijos, ondeEstao, lerPista, consultar, bussola, girarBussola } from './prova.js';
import { espantarPassaros } from './passaros.js';
import { clarao } from './claro.js';
import { colherEspigas, pesarGanhos, verRitmos, compararLugares, escolherLugar, fazerLegenda, acharNorte, montarPlanta, escolherMaterial, comporPlanta, mostrarPlanta, plantaNaTela, salvarPlanta, acharMudancas, mostrarCombinados, combinados, nossoLugar, diario4 } from './paineis4.js';
import { procurarPistas } from './paineis2.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { lerSave } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas4;
Object.assign(J, { ouvidos: [], visitados: [], terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', planta: null, prova: 0, pesa: null, combinados: {} });
const camp = M.camp = criarVale(cena, mundo), L = LUGARES; camp.pes = jog;
const nomear = l => l.map(t => t.replaceAll('{povo}', J.povo)), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z);
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; };

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; }, PESSOAS = balanca.pessoas.map(p => p.quem), falta = n => J.etapa === 'ouvir' && PESSOAS.includes(n) && !J.ouvidos.includes(n);
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', ativa: () => J.etapa !== 'titulo', fazer: falarAnciao }, () => g.position.x, () => g.position.z); const n = g.userData.nome;
  acao({ r: 2.6, prior: () => falta(n), texto: () => falta(n) ? 'Ouvir' : 'Conversar', ativa: () => !M.mover && !/titulo|abrindo|chegada/.test(J.etapa), fazer: async () => { if (falta(n)) return ouvir(n); controle(false); await olharPessoa(g); await ui.falar(n, [(camp.naVila ? falas4.outrosDepois : falas4.outros)[n]]); controle(true); } }, () => g.position.x, () => g.position.z);
});
camp.covas.forEach(c => acoes.push({ x: c.x, z: c.z, r: 2, prior: true, texto: plantio.acao, ativa: () => J.etapa === 'semear' && !c.feita, fazer: () => semear(c) }));
// o cão está sempre por perto: o botão só aparece quando ele está parado, e a dupla olha para ele
acao({ r: 2.2, texto: 'Fazer carinho no cão', ativa: () => { const p = camp.cao.position, dx = p.x - jog.x, dz = p.z - jog.z, d = Math.hypot(dx, dz) || 1; return camp.cao.userData.v < .15 && !/titulo|abrindo|chegada/.test(J.etapa) && jog.pit < -.12 && (-Math.sin(jog.yaw) * dx - Math.cos(jog.yaw) * dz) / d > .88; }, fazer: () => { camp.carinho(); som.colher(); ui.aviso(cao, 5200); } }, () => camp.cao.position.x, () => camp.cao.position.z);
['varzea', 'encosta'].forEach(t => acoes.push({ ...L[t], r: 3.4, prior: true, texto: 'Observar o lugar', ativa: () => J.etapa === 'lugares' && !J.visitados.includes(t), fazer: () => observar(t) }));
const MARCAS = Object.keys(impactos), proximaMarca = () => MARCAS.find(k => J.combinados[k] === undefined);
MARCAS.forEach(k => acao({ r: 3.6, prior: true, texto: 'Ler a marca', ativa: () => J.etapa === 'impactos' && !!camp.marcas && proximaMarca() === k, fazer: () => lerMarca(k) }, () => camp.marcas?.[k].x ?? 999, () => camp.marcas?.[k].z ?? 999));

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-4', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao'], GUARDAR = [...DE_ANTES, 'contas', 'ouvidos', 'visitados', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'planta', 'prova', 'pesa', 'combinados'];
const ORDEM = ['semear', 'cabras', 'conta1', 'ouvir', 'mundo', 'lugares', 'escolha', 'planta', 'prova', 'conta4', 'impactos', 'hoje', 'fim'];   // pontos em que o progresso é salvo
const lerSalvo = () => { const s = lerSave(4); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { const d = { v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) }; for (const x of [d, { ...d, planta: null }]) try { localStorage.setItem(CHAVE, JSON.stringify(x)); return true; } catch {} return false; }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: História', 'Etapa 3 de 5: Geografia', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Encerramento'];
const PASSO = { semear: 1, cabras: 1, conta1: 1, ouvir: 2, mundo: 2, lugares: 3, escolha: 3, planta: 4, prova: 4, conta4: 4, impactos: 5, hoje: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { semear: .8, cabras: 1, conta1: 1.1, ouvir: .85, mundo: 1.1, lugares: .8, escolha: 1.05, planta: 1.15, prova: .9, conta4: .95, impactos: .9, hoje: 1.3, fim: .85 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  semear() { guiarCova(); ui.missao(1, missoes4[1]); },
  cabras() { camp.pastorear(true, entrou); camp.apontar({ x: L.cercado.x, z: L.cercado.z }, 2.4); guiarCabra(); },
  conta1() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', 'As cabras estão no cercado', m[1]); },
  ouvir() { guiarConversa(); ui.missao(2, missoes4[2]); },
  mundo() { J.alvo = ancora(); ui.objetivo('Conte ao ancião o que o grupo pensa', '5 de 5 pessoas ouvidas', m[2]); },
  lugares() { guiarLugar(); ui.missao(3, missoes4[3]); },
  escolha() { J.alvo = ancora(); ui.objetivo('Volte ao ancião para escolher', 'Os dois lugares foram vistos', m[3]); },
  planta() { J.alvo = ancora(); ui.objetivo('Desenhe a planta com o ancião', J.pecas.length ? 'A planta já começou' : '', m[4]); ui.missao(4, missoes4[4]); },
  prova() { J.alvo = null; J.achando = null; guiarProva(); bussola(abrirPlanta); },
  conta4() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'As três coisas foram achadas', m[4]); },
  impactos() { guiarMarca(); ui.missao(5, missoes4[5]); },
  hoje() { chegarViajantes(); guiarHoje(); },
  fim() { J.alvo = null; ui.objetivo('Jornada 4 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
async function concluir(n, proxima, premios, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await ui.missaoCompleta(n, missoes4[n], premios, novos, ok, J.contas); }
const aHora = v => mundo.definirHora(J.hora = J.horaAlvo = v), clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null, animar = (seg, f) => new Promise(ok => { const t0 = performance.now(), p = () => { const k = Math.min(1, (performance.now() - t0) / (seg * 1000)); f(k); k < 1 ? requestAnimationFrame(p) : ok(); }; p(); });
// repete a pergunta até a dupla acertar; devolve quantos erros houve
async function insistir(q, { sobre, conta = null, certo = null, errado = 'Pense mais um pouco.', botao = 'Continuar', fixa = false, contexto = '' }) {
  const fora = [], ordem = q.opcoes.map((_, i) => i); if (!fixa) ordem.sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), fora, dica: q.dica, contexto, contas: conta === null ? null : () => J.contas }, i => { ok = ordem[i] === q.certa; if (!ok) fora.push(i); else if (conta !== null) { J.contas.push(conta); premiar(['memoria', 'territorio', 'codigo'][conta] || 'territorio', fora.length ? 1 : 2); } return { certo: ok, titulo: ok ? certo || reagir(true) : errado, texto: ok ? q.explicacao : q.dica, botao: ok ? botao : 'Tentar de novo' }; });
  return fora.length;
}

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(3) || lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura4, () => { $('#titulo').hidden = true; porJog(1.4, 4.6, -.4, -1.6); J.camera = 'jogador'; aHora(.62); J.horaAlvo = .8; som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 4'); ui.passo(1); J.alvo = ancora();
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6600);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); let etapa = s.etapa; const ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); if (ja('planta') && !AREAS[J.terra]) { J.terra = null; etapa = ja('escolha') ? 'escolha' : etapa; } if (etapa === 'prova' && !prova.coisas[J.prova]) { if (J.prova) etapa = 'conta4'; else J.prova = 0; } J.salva = etapa; J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; porJog(1.2, 4.6, -.4, -1.6); if (ja('cabras')) madura(); if (ja('conta1')) camp.recolher(); if (ja('prova')) erguerTudo(); if (ja('impactos')) { camp.passarOsAnos(); Object.entries(J.combinados).forEach(([k, i]) => camp.cuidar(k, i)); } if (ja('hoje')) chegarViajantes();
    aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  controle(false); if (J.etapa === 'cabras' || J.etapa === 'semear') camp.pastorear(false); await aproximar();
  if (J.etapa === 'chegada') {
    if (!J.povo) { await dizer(falas4.semNome); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); }
    await dizer(nomear(falas4.chegada)); await ui.caminho(1, 'O caminho da Jornada 4', 'São cinco etapas. Quando a última terminar, a jornada estará concluída.', 'Começar a etapa 1'); await afastar(); entrar('semear'); await linhaDoOlhar();
  } else if (J.etapa === 'conta1') {
    await dizer(falas4.conta1); const antes = J.memoria; await desafio(perguntasDomesticar, 1, 1, 0); await concluir(1, 'ouvir', [['Memória', J.memoria - antes + 3], ['Cabras no cercado', 3]]);
    soltarLente(); await escuro(['Um ano se passou.', 'O grupo continua no mesmo lugar.'], () => { aHora(HORA.ouvir); }); await aproximar(); enquadrar('fala'); await dizer(falas4.ouvir); await afastar(); entrar('ouvir'); await linhaDoOlhar();
  } else if (J.etapa === 'mundo') return verMundo();
  else if (J.etapa === 'escolha') return escolher();
  else if (J.etapa === 'planta') return desenhar();
  else if (J.etapa === 'conta4') return conversarSobrePlanta();
  else if (J.etapa === 'hoje') return verHoje();
  else { await dizer([falas4.dicas[J.etapa] || falas4.dicas.fim]); await afastar(); if (J.etapa === 'cabras') camp.pastorear(true, entrou); }
  controle(true);
}

// ---------- etapa 1: sementes e cabras
function guiarCova() { const n = camp.covas.filter(c => c.feita).length, c = camp.covas.filter(c => !c.feita).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0]; if (!c) return; camp.apontar(c, .5); J.alvo = { ...c, h: .9, nome: 'Cova' }; ui.objetivo(plantio.objetivo, `${n} de 4: siga a luz`, m[1]); }
async function semear(c) {
  controle(false); await olharPara(c.x, altura(c.x, c.z), c.z, 380); som.escovar(); await espera(260); c.semear(); render.shadowMap.needsUpdate = true; som.colher(); const n = camp.covas.filter(c => c.feita).length;
  if (n < 4) { ui.aviso(plantio.aviso[n - 1], 3200); guiarCova(); return controle(true); } camp.apontar(null); J.alvo = null; ui.objetivo(''); premiar('memoria', 1); await ui.falar('Ancião', [plantio.pronto], true); await crescerTrigo();
}
const madura = () => { camp.covas.forEach(c => { c.feita = true; c.limpar(); }); camp.roca.crescer(1); };
// meses em poucos segundos: chuva, dias que passam e o trigo que cresce e doura
async function crescerTrigo() {
  const R = L.roca; await voar(noChao(R.x - 4.6, R.z + 4.4, 1.75), noChao(R.x + .1, R.z - .2, .5), 1.4); const dias = J.suave ? 0 : 2; camp.covas.forEach(c => c.limpar()); J.passando = true; let ultimo = 0; const fala = ui.falar('Ancião', falas4.crescer.slice(0, 1), true);
  await animar(6.5, k => { camp.roca.crescer(k < .12 ? 0 : (k - .12) / .88); if (performance.now() - ultimo < 70) return; ultimo = performance.now(); const chove = Math.max(0, Math.min(1, k * 9, (.42 - k) * 9)); definirChuva(chove); mundo.estacao(.78 + .2 * chove, chove); mundo.definirHora(J.hora = J.horaAlvo = dias ? 1 - .75 * Math.max(0, Math.cos(k * dias * 6.283)) ** 3 : 1); });
  J.passando = false; clima(.78); aHora(1); await fala; render.shadowMap.needsUpdate = true; await ui.falar('Ancião', falas4.crescer.slice(1), true); await vigiarRoca(); await ui.falar('Ancião', falas4.colher, true); await colherEspigas(); premiar('memoria', 2); guardarCarta('espiga'); await ui.descoberta('A planta mudou, e nós também', [['espiga', cartas4.espiga]]); porJog(1.4, 2.2, -.75, -2.35); await aproximar(); await dizer(falas4.cabras); await afastar(); entrar('cabras'); await linhaDoOlhar(); controle(true);
}
// os pássaros descem para comer: a dupla espanta, e entende por que quem planta fica por perto
async function vigiarRoca() {
  const R = L.roca, k = largo() ? 1 : 1.35; await voar(noChao(R.x - 2.9 * k, R.z + 2.9 * k, 2.15), noChao(R.x + .1, R.z - .1, .6), .9); const r = await espantarPassaros({ cena, cam, centro: { x: R.x, z: R.z }, textos: vigiar, suave: J.suave, toque }); J.espantados = r; premiar('memoria', 1); await ui.falar('Ancião', [r.comeram ? vigiar.alguns : vigiar.todos, vigiar.porque], true);
}
const soltas = () => camp.cabras.filter(q => !q.dentro);
function guiarCabra() { const l = soltas().filter(q => !q.indo).sort((a, b) => (b.mansa - a.mansa) || Math.hypot(a.g.position.x - jog.x, a.g.position.z - jog.z) - Math.hypot(b.g.position.x - jog.x, b.g.position.z - jog.z)), q = l[0], n = 3 - soltas().length; if (!soltas().length) return; const seguindo = q?.mansa && Math.hypot(q.g.position.x - jog.x, q.g.position.z - jog.z) < 3.4; J.alvo = !q || seguindo ? { ...L.cercado, h: 2, nome: 'Cercado' } : { x: q.g.position.x, z: q.g.position.z, h: 1.2, nome: 'Cabra' }; ui.objetivo(pastoreio.objetivo, seguindo ? pastoreio.mansa : q && !q.mansa ? `${n} de 3: fique atrás dela, com calma` : `${n} de 3 no cercado`, m[1]); }
async function entrou() {
  som.conta(); premiar('memoria', 1); const n = 3 - soltas().length; if (n < 3) { ui.aviso(`${pastoreio.entrou} ${n} de 3.`, 2600); return guiarCabra(); }
  while (!ctl.ativo) await espera(200); camp.pastorear(false); controle(false); camp.apontar(null); J.alvo = null; ui.objetivo(''); camp.fechar(); som.bater(); render.shadowMap.needsUpdate = true; const C = L.cercado; await voar(noChao(C.x + 4.4, C.z + 3.4, 2.1), noChao(C.x, C.z, .5), 1.3); ui.aviso(pastoreio.pronto, 3600, true); await espera(J.suave ? 900 : 1500); await ui.falar('Ancião', pastoreio.depois, true); guardarCarta('cao'); await ui.descoberta('Quem veio primeiro?', [['cao', cartas4.cao]]); await voltarAoJogo(); entrar('conta1'); await linhaDoOlhar(); controle(true);
}

// ---------- etapa 2: ganhos, custos e ritmos
function guiarConversa() { const l = PESSOAS.filter(n => !J.ouvidos.includes(n)).map(quem).sort((a, b) => Math.hypot(a.position.x - jog.x, a.position.z - jog.z) - Math.hypot(b.position.x - jog.x, b.position.z - jog.z)); if (!l.length) return; const p = l[0].position; camp.apontar({ x: p.x, z: p.z }, .8); J.alvo = { x: p.x, z: p.z, h: 1.9, nome: l[0].userData.nome }; ui.objetivo('Ouça o que o grupo pensa', `${J.ouvidos.length} de 5 pessoas`, m[2]); }
async function ouvir(n) {
  const q = balanca.pessoas.find(p => p.quem === n), g = quem(n); controle(false); camp.apontar(null); await olharPessoa(g); await ui.falar(n, [q.diz]); lado(true);
  const e = await insistir({ ...q, pergunta: balanca.pergunta, opcoes: balanca.opcoes }, { sobre: `${n}: ${q.curto}`, fixa: true, contexto: q.diz, certo: ['É um ganho.', 'É um custo.', 'São os dois!'][q.certa], errado: balanca.errado }); lado(false); J.ouvidos.push(n); premiar('memoria', e ? 1 : 2);
  if (J.ouvidos.length < PESSOAS.length) { salvar(); guiarConversa(); await linhaDoOlhar(900); } else { entrar('mundo'); ui.aviso('Vocês ouviram todos. Voltem ao ancião.', 4000); await linhaDoOlhar(900); } controle(true);
}
async function verMundo() {
  await pesarGanhos(J); salvar(); await dizer(falas4.mundo); await verRitmos(); await dizer(falas4.mundoDepois); const antes = J.memoria; await desafio(perguntasRitmo, 2, 2, 0); guardarCarta('sambaqui'); await ui.descoberta('Mais de um jeito de ficar', [['sambaqui', cartas4.sambaqui]]); await concluir(2, 'lugares', [['Pessoas ouvidas', 5], ['Memória', J.memoria - antes]]);
  soltarLente(); await escuro(['Uma noite se passou.'], () => aHora(.62)); await aproximar(); enquadrar('fala'); await dizer(falas4.lugares); await afastar(); entrar('lugares'); await linhaDoOlhar(); controle(true);
}

// ---------- etapa 3: a várzea e a encosta
const VISTA = { varzea: [[-14.5, 4.2, -9.5], [-22.5, 1.2, -22.2]], encosta: [[13.4, 5.6, 1], [28.3, 2.4, 2.4]], encostaEmPe: [[9, 5.8, -2], [28.6, 4, 1.9]] };
function guiarLugar() { const t = ['varzea', 'encosta'].find(t => !J.visitados.includes(t)); if (!t) return; camp.apontar(L[t], 2.2); J.alvo = { ...L[t], h: 2.2, nome: lugares4[t].nome }; ui.objetivo(`Vá até ${lugares4[t].alvo}`, `Lugar ${J.visitados.length + 1} de 2: siga a luz`, m[3]); }
async function observar(t) {
  controle(false); camp.apontar(null); J.alvo = null; ui.objetivo(''); lado(true); const [de, foco] = VISTA[largo() ? t : t + 'EmPe'] || VISTA[t]; await voar(noChao(de[0], de[2], de[1]), noChao(foco[0], foco[2], foco[1]), 1.5); const v = new T.Vector3();
  await procurarPistas(lugares4[t], id => { const [x, z, h] = PISTAS[t][id]; v.set(x, altura(x, z) + h, z).project(cam); return [(v.x * .5 + .5) * innerWidth, (-v.y * .5 + .5) * innerHeight]; }, { botao: 'Continuar', passos: false });
  lado(false); J.visitados.push(t); premiar('territorio', 1); await voltarAoJogo(1); if (J.visitados.length < 2) { salvar(); guiarLugar(); ui.aviso(`${lugares4[t].nome}: quatro pistas. Agora, siga a luz até ${lugares4[t === 'varzea' ? 'encosta' : 'varzea'].alvo}.`, 5200); } else { entrar('escolha'); ui.aviso('Dois lugares, oito pistas. Volte ao ancião.', 4200); } await linhaDoOlhar(); controle(true);
}
async function escolher() {
  enquadrar('fala'); await dizer(falas4.escolha); const antes = J.territorio, e = await compararLugares(); J.contas = J.contas.filter((c, i) => i < 3 || c !== 1); J.contas.push(1); premiar('territorio', e ? 1 : 2);
  J.terra = await escolherLugar(); J.ficar = await ui.escolher(comparar.motivo, lugares4[J.terra].motivos, { sobre: lugares4[J.terra].botao }); ui.fecharPainel(); som.acerto(); J.pecas = [];
  await dizer(falas4.risco[J.terra]); await aproximar('pergunta'); await insistir(riscos[J.terra], { sobre: 'Todo lugar tem um risco', conta: 1 }); await concluir(3, 'planta', [['Pistas', 8], ['Território', J.territorio - antes]], ['territorio']); entrar('planta'); return desenhar();
}

// ---------- etapa 4: a planta digital vira lugar
const pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });
function erguerTudo() { if (!conferir(J.terra, J.pecas = J.pecas.length === 8 ? J.pecas : doModelo(J.terra)).every(x => x.ok)) J.pecas = doModelo(J.terra); J.material ||= J.terra === 'varzea' ? 'barro' : 'pedra'; camp.erguer(J.terra, J.pecas, J.material, pintar); irParaVila(); }
function irParaVila() { camp.mudarParaVila(); M.fogo = { ...camp.praca }; const p = camp.praca, a = camp.anciao.position; porJog(p.x + 1.1, p.z + 1.5, a.x, a.z); if (!mundo.obstaculos.every(o => o.r === 0 || Math.hypot(o.x - jog.x, o.z - jog.z) > o.r + .3)) porJog(p.x - .5, p.z + 1.75, a.x, a.z); camp.cao.position.set(p.x + .4, altura(p.x + .4, p.z + 2.4), p.z + 2.4); render.shadowMap.needsUpdate = true; }
const doAlto = (t, k = largo() ? 1 : 1.7) => { const A = AREAS[t], x = A.x0 + 14, z = A.z0 - 18, y = altura(x, z); return [ponto(x + 13 * k, y + 18 * k, z), ponto(x - 1, y, z)]; };
async function desenhar() {
  enquadrar('fala'); if (!J.pecas.length) { await dizer(falas4.planta); J.simbolos = await fazerLegenda(J.terra, J.simbolos); await acharNorte(J.terra); salvar(); } await montarPlanta(J, salvar); await dizer(falas4.material); J.material = await escolherMaterial(J.terra); salvar();
  // o desenho vira lugar, peça por peça, visto de cima como na planta
  soltarLente(); ui.objetivo(''); J.alvo = null; const [de, foco] = doAlto(J.terra); camp.erguer(J.terra, J.pecas, J.material, pintar); await escuro([], () => { fixarCamera(de, foco); lente.ay = .1; aHora(.95); }); for (const p of camp.partes) { som.bater(); setTimeout(som.bater, 260); await animar(J.suave ? .2 : p.t === 'roca' ? 1.1 : .75, p.erguer); render.shadowMap.needsUpdate = true; await espera(120); }
  som.tambores(); irParaVila(); await espera(500); await ui.falar('Ancião', falas4.pronta, true); lente.ay = 0; await voltarAoJogo(2.2); J.justifica = await ui.escrever(montagem.justificar, montagem.nota, 150, { botao: 'Pôr na planta', min: 10, modelo: montagem.modelo }); J.planta = await comporPlanta(J).catch(e => { console.error(e); return null; }); premiar('codigo', 2); await mostrarPlanta(J); guardarCarta('visto'); await ui.descoberta('A primeira planta do mundo?', [['visto', cartas4.visto]]); await aproximar(); enquadrar('fala'); await dizer(falas4.prova); await afastar(); J.prova = 0; entrar('prova'); return abrirPlanta();
}
// a planta posta à prova: a dupla lê a pista, acha o quadrado na planta e vai até lá, sem luz e sem seta
const folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0 && !camp.todos.some(g => g.userData.ob === o)).map(o => Math.hypot(o.x - x, o.z - z) - o.r)) - .32;
const escondidas = () => J.escondidas ||= esconderijos(J.terra, J.pecas, folga), achado = () => prova.coisas[J.prova], origem = q => q.de === 'agua' ? camp.fonte : camp.praca;
function guiarProva() {
  const q = J.achando, t = prova.objetivo.replace('{coisa}', achado().nome); if (!q) return ui.objetivo(t, prova.semPista, m[4]);
  const o = origem(q), onde = ondeEstao(jog, o), d = Math.hypot(q.x - jog.x, q.z - jog.z); ui.objetivo(t, onde ? `${prova.nomes[q.de === 'agua' ? 'agua' : 'praca'][1]}: ${onde}` : `Vocês estão n${prova.nomes[q.de === 'agua' ? 'agua' : 'praca'][2]}`, m[4]);
  if (d < 4.5 && !J.pertoDela) { J.pertoDela = true; ui.aviso(prova.perto, 3200); } if (performance.now() - J.desde > 75000 && !J.iluminada && d > 4) { J.iluminada = true; camp.apontar(q, .6); ui.aviso(prova.ajuda, 4200); }
}
async function abrirPlanta() {
  if (!/prova/.test(J.etapa) || J.lendo) return; J.lendo = true; controle(false); const i = J.prova, q = escondidas()[i];
  if (J.achando) await consultar(J, i, q, jog); else { await lerPista(J, i, q, jog); camp.esconder(i, q.x, q.z); render.shadowMap.needsUpdate = true; J.achando = q; J.desde = performance.now(); J.pertoDela = J.iluminada = false; }
  J.lendo = false; guiarProva(); controle(true);
}
acao({ r: 2.3, prior: true, texto: prova.acao, ativa: () => J.etapa === 'prova' && !!J.achando, fazer: pegar }, () => J.achando?.x ?? 999, () => J.achando?.z ?? 999);
async function pegar() {
  const q = J.achando, i = J.prova; controle(false); camp.apontar(null); await olharPara(q.x, altura(q.x, q.z) + .1, q.z, 500); som.colher(); await espera(350); camp.esconder(null); render.shadowMap.needsUpdate = true; J.achando = null; J.prova++; premiar('codigo', 1);
  if (J.prova < 3) { salvar(); ui.objetivo(''); ui.aviso(`${J.prova} de 3. ${prova.achou[i]}`, 3400, true); await espera(J.suave ? 1500 : 2300); return abrirPlanta(); }
  bussola(null); J.contas.push(2); som.conta(); entrar('conta4'); ui.aviso(`${prova.achou[i]} ${prova.fim}`, 5200); await linhaDoOlhar(); controle(true);
}
async function conversarSobrePlanta() {
  enquadrar('fala'); await dizer(falas4.conta4); const antes = J.codigo, falta = Math.max(1, 2 - J.contas.filter(c => c === 2).length); await desafio(perguntasPlanta, falta, falta, 2); await concluir(4, 'impactos', [['Peças na planta', 8], ['Coisas achadas', 3], ['Código', J.codigo - antes + 5]], ['moradia']);
  soltarLente(); await verDezAnos(); await escuro([], () => { aHora(.7); J.camera = 'jogador'; }); await aproximar(); enquadrar('fala'); await dizer(falas4.impactos); await afastar(); entrar('impactos'); await linhaDoOlhar(); controle(true);
}
// dez anos vistos do alto: a câmera não sai do lugar, e a paisagem muda aos poucos
const TRES = ['mata', 'solo', 'agua'], marcas4 = () => TRES.map(k => camp.marcas[k]), prova4 = new T.PerspectiveCamera();
// afasta a câmera só o bastante para as três mudanças e a aldeia caberem na imagem
function verTudo(aspecto, abertura, teto = .84) {
  const L = [...marcas4(), ...camp.partes].map(o => noChao(o.x, o.z)), meio = f => (Math.min(...L.map(f)) + Math.max(...L.map(f))) / 2, x = meio(p => p.x), z = meio(p => p.z), y = altura(x, z), foco = ponto(x - 1, y, z); prova4.fov = abertura; prova4.aspect = aspecto; prova4.updateProjectionMatrix(); let de;
  for (let k = .8; k < 4; k += .06) { de = ponto(x + 13 * k, y + 18 * k, z); prova4.position.copy(de); prova4.lookAt(foco); prova4.updateMatrixWorld(); if (L.every(p => { const v = p.clone().project(prova4); return Math.abs(v.x) < .88 && v.y > -.86 && v.y < teto; })) break; } return [de, foco];
}
const fotoDoAlto = () => { const [de, foco] = verTudo(1.6, 50); cam.position.copy(de); cam.rotation.set(0, 0, 0); cam.lookAt(foco); return fotografar(960, 600, 50, [...marcas4(), ...camp.caminhos].map(o => noChao(o.x, o.z, .3))); };
async function verDezAnos() {
  let passos = [], antes = null, depois = null; J.alvo = null; ui.objetivo(''); await escuro([], () => { passos = camp.passarOsAnos(true); aHora(.95); antes = fotoDoAlto(); fixarCamera(...verTudo(innerWidth / innerHeight, lente.base, largo() ? .5 : .68)); }); som.estrela();
  const c = el('div'), n = el('b'), t = el('p'), Q = dezAnos; let ano = 0, frase = -1, feitos = 0; c.id = 'passa'; t.setAttribute('role', 'status'); c.append(n, t); document.body.append(c);
  await animar(J.suave ? 11 : 14, q => {
    const a = Math.max(1, Math.ceil(q * 10)), i = Q.anos.reduce((p, [x], j) => a >= x ? j : p, 0); if (a !== ano) { ano = a; n.textContent = `${Q.ano} ${a}`; } if (i !== frase) { frase = i; t.textContent = Q.anos[i][1]; som.estrela(); }
    if (!J.suave) mundo.definirHora(J.hora = J.horaAlvo = 1 - .7 * Math.max(0, Math.sin(q * Math.PI * 10 - 1.57)) ** 4); if (feitos < passos.length && q >= (feitos + 1) * .185) { passos[feitos++](); som.bater(); render.shadowMap.needsUpdate = true; }
  }); while (feitos < passos.length) passos[feitos++](); aHora(.95); som.tambores(); await espera(J.suave ? 500 : 1300); c.remove(); await clarao(() => { depois = fotoDoAlto(); }); J.erradas = await acharMudancas({ antes: antes.imagem, depois: depois.imagem, onde: Object.fromEntries(TRES.map((k, i) => [k, depois.onde[i]])), caminhos: depois.onde.slice(3) }); premiar('territorio', 1);
}

// ---------- etapa 5: a paisagem muda
function guiarMarca() { const k = proximaMarca(); if (!k) return; const o = camp.marcas[k]; camp.apontar(o, 1.4); J.alvo = { ...o, h: 1.8, nome: impactos[k].nome }; ui.objetivo(`Leia a marca: ${impactos[k].alvo}`, `Marca ${Object.keys(J.combinados).length + 1} de 3: siga a luz`, m[5]); }
async function lerMarca(k) {
  const q = impactos[k], o = camp.marcas[k], p = camp.praca; controle(false); camp.apontar(null); lado(true); const d = Math.hypot(o.x - p.x, o.z - p.z) || 1, ux = (p.x - o.x) / d, uz = (p.z - o.z) / d; await voar(noChao(o.x + ux * 4.4 - uz * 1.6, o.z + uz * 4.4 + ux * 1.6, 2.7), noChao(o.x, o.z, .2), 1.2); lado(false); lente.ay = .06; await ui.falar('O que se vê', [q.ver]); lente.ay = 0; lado(true);
  await insistir(q, { sobre: `Marca ${Object.keys(J.combinados).length + 1} de 3: ${q.nome}`, conta: k === MARCAS.at(-1) ? 1 : null, certo: 'O que está por trás', errado: 'A marca conta outra coisa.' }); const i = await ui.escolher(q.cuidado, q.opcoesCuidado.map(x => x[0]), { sobre: `Como cuidar: ${q.nome.toLowerCase()}` }); ui.fecharPainel(); lado(false); lente.ay = .06; camp.cuidar(k, i); render.shadowMap.needsUpdate = true; som.estrela(); await espera(500); await ui.falar('O que o povo combinou', [q.opcoesCuidado[i][1]]); lente.ay = 0; J.combinados[k] = i; premiar('territorio', 1); await voltarAoJogo();
  if (proximaMarca()) { salvar(); guiarMarca(); await linhaDoOlhar(); } else { entrar('hoje'); ui.aviso(viajantes.chegaram, 4600); await linhaDoOlhar(); } controle(true);
}
// um povo que viaja passa pela comunidade: a dupla ouve os dois viajantes antes da última pergunta
function chegarViajantes() {
  if (camp.viajantes) return; const p = camp.praca, l = []; for (const d of [3.1, 3.6, 2.7, 4.2]) for (let i = 0; i < 18; i++) { const g = i * .349, x = p.x + Math.sin(g) * d, z = p.z + Math.cos(g) * d, f = Math.min(folga(x, z), ...camp.todos.map(g => Math.hypot(g.position.x - x, g.position.z - z) - .8)); l.push([Math.min(.7, f) - Math.abs(d - 3.1) * .2, x, z]); }
  l.sort((a, b) => b[0] - a[0]); const [, x, z] = l[0], [, u, v] = l.find(([, a, b]) => { const d = Math.hypot(a - x, b - z); return d > .95 && d < 1.9; }) || l[1];
  camp.viajantes = camp.chamarViajantes([[x, z], [u, v]]); J.ouviu = []; camp.viajantes.forEach(g => { const n = g.userData.nome; acao({ r: 2.6, prior: () => J.etapa === 'hoje' && !J.ouviu.includes(n), texto: viajantes.acao, ativa: () => /hoje|fim/.test(J.etapa), fazer: async () => { controle(false); await olharPessoa(g); await ui.falar(n, viajantes.falas[n]); if (!J.ouviu.includes(n)) J.ouviu.push(n); if (J.etapa === 'hoje') { guiarHoje(); await linhaDoOlhar(700); } controle(true); } }, () => g.position.x, () => g.position.z); }); render.shadowMap.needsUpdate = true;
}
function guiarHoje() { const g = camp.viajantes.find(g => !J.ouviu.includes(g.userData.nome)); if (!g) { J.alvo = ancora(); return ui.objetivo('Fale com o ancião', 'É o último passo da jornada', m[5]); } J.alvo = { x: g.position.x, z: g.position.z, h: 1.9, nome: g.userData.nome }; ui.objetivo(viajantes.objetivo, `${J.ouviu.length} de 2 pessoas`, m[5]); }
async function verHoje() {
  enquadrar('fala'); await dizer(falas4.hoje); if (J.pesa && balanca.pesar.lembra[J.pesa.c]) await dizer([balanca.pesar.lembra[J.pesa.c]]); if (!J.selos.includes('ambiente')) J.selos.push('ambiente'); salvar(); await mostrarCombinados(J); guardarCarta('terrapreta'); await ui.descoberta('Uma marca que faz bem', [['terrapreta', cartas4.terrapreta]]);
  const d = perguntaFinal4; await dizer(d.antes); await aproximar('pergunta'); await insistir(d, { sobre: 'A última pergunta do ancião', conta: 3 }); enquadrar('fala'); await dizer(nomear(falas4.fim)); await afastar(); som.tambores(); entrar('fim'); await escuro(['Fim da Jornada 4: Sedentarismo.', 'Ficar é uma escolha. Cuidar do lugar também.'], () => aHora(HORA.fim)); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Jornada 4 concluída!', 'certo'), el('p', `${J.povo} sabe onde vai ficar, por que ficou e como cuidar do lugar.`), ui.trilha(6), el('h3', 'A planta da comunidade'), plantaNaTela(J)); if (J.planta) c.append(salvarPlanta(J));
    c.append(el('h3', 'O nosso lugar'), nossoLugar(J), el('h3', 'O que o povo combinou'), combinados(J), ui.colar(J.contas), ui.selos(J.selos, true), el('p', `${J.selos.length} de 20 selos do projeto.`, 'nota')); const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, v]) => { const i = el('li'); i.append(el('b', v), el('span', n)); l.append(i); }); const q = el('ol', null, 'agora-que'); agora4.forEach(t => q.append(el('li', t))); c.append(l, el('h3', 'E agora?'), q);
    const b = el('button', 'Encerrar por hoje', 'cheio'), a = el('button', 'Passear pela comunidade', 'vazio'); a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); c.append(b, a);
  });
}

// ---------- a cada quadro
M.aoQuadro = (dt, t) => { if (J.etapa === 'prova') girarBussola(jog.yaw); if (!ctl.ativo || Math.floor(t * 2) === Math.floor((t - dt) * 2)) return; if (J.etapa === 'cabras') guiarCabra(); if (J.etapa === 'ouvir') guiarConversa(); if (J.etapa === 'prova') guiarProva(); };
M.aoAbrirDiario = async () => { controle(false); await diario4(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 4', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

clima(.78); definirFogo(true); telaInicial({ n: 4, salvo: lerSalvo(), inicio: 'Ver o vale', retomar, comecar }); iniciarLaco();
window.jogo = { J, jog, ctl, camp, render, mundo, LUGARES, PISTAS, VISTA, cam, lente, altura, fixarCamera, aHora, clima, erguerTudo, irParaVila, doAlto, noMundo, comporPlanta, folga, esconderijos, espantarPassaros, nivel: fixarNivel };   // para testes
