// Roteiro da Jornada 4: Sedentarismo. A dupla semeia, colhe, reúne as cabras, pesa, conhece dois lugares com as mãos, desenha a planta e cuida das marcas; as falas são curtas e tocam enquanto ela joga.
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { criarVale, LUGARES } from './vale.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, controle, premiar, guardarCarta, escuro, abrirSom, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas4, missoes4, abertura4, falas4, cao, plantio, vigiar, espigas, pastoreio, balanca, conselho4, criterios, lugares4, conhecer4, comparar, riscos, materiais, pecas4, prova, montagem, dezAnos, impactos, cuidar4, viajantes, perguntaFinal4, agora4 } from './conteudo4.js';
import { AREAS, doModelo, noMundo, conferir, simbolo } from './planta.js';
import { esconderijos, ondeEstao, lerPista, consultar, bussola, girarBussola } from './prova.js';
import { espantarPassaros } from './passaros.js';
import { semearCova, puxarMeses, colherEspigas, pesarMais } from './ficar.js';
import { conhecerLugar, doisDoAlto, compararDoAlto, testarRisco, passarDezAnos, lerMarca4 } from './territorio.js';
import { pesarMotivos } from './motivos.js';
import { circulos, bandeja, animar } from './nacena.js';
import { clarao } from './claro.js';
import { verRitmos, fazerLegenda, acharNorte, montarPlanta, comporPlanta, mostrarPlanta, plantaNaTela, salvarPlanta, acharMudancas, diario4 } from './paineis4.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { lerSave, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas4;
Object.assign(J, { ouvidos: [], visitados: [], terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', planta: null, prova: 0, pesa: null, combinados: {} });
const camp = M.camp = criarVale(cena, mundo), L = LUGARES; camp.pes = jog;
const nomear = l => [].concat(l).map(t => t.replaceAll('{povo}', J.povo)), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), largo = () => innerWidth >= innerHeight;
// uma fala curta, em voz alta, sem parar o jogo
const contar = (linhas, quem = 'Ancião') => ui.legenda(quem, nomear(linhas));
// cada conta do colar é um saber: três de História, três de Geografia e duas de Inclusão Digital
const LIMITE = [3, 3, 2], ganhar = d => { if (J.contas.filter(x => x === d).length < LIMITE[d]) { J.contas.push(d); som.conta(); } }, achar = guardarCarta;
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; };

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; }, cedo = () => /titulo|abrindo/.test(J.etapa);
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', prior: () => /conselho|mundo|escolha|planta|anos/.test(J.etapa) || J.etapa === 'hoje' && J.ouviu.length > 1, ativa: () => !cedo(), fazer: falarAnciao }, () => g.position.x, () => g.position.z);
  acao({ r: 2.6, texto: 'Conversar', ativa: () => !cedo() && !lendo, fazer: () => conversar(g) }, () => g.position.x, () => g.position.z);
});
const conversar = g => { const n = g.userData.nome; J.conversa = g; contar((camp.naVila ? falas4.outrosDepois : falas4.outros)[n], n).then(() => { if (J.conversa === g) J.conversa = null; }); };
camp.covas.forEach(c => acoes.push({ x: c.x, z: c.z, r: 2, prior: true, texto: plantio.acao, ativa: () => J.etapa === 'semear' && !c.feita && !lendo, fazer: () => semear(c) }));
acoes.push({ ...L.roca, r: 4.4, prior: true, texto: espigas.acao, ativa: () => J.etapa === 'colher' && !lendo, fazer: () => { controle(false); colher(); } });
// o cão está sempre por perto: o botão só aparece quando ele está parado, e a dupla olha para ele
acao({ r: 2.2, texto: 'Fazer carinho no cão', ativa: () => { const p = camp.cao.position, dx = p.x - jog.x, dz = p.z - jog.z, d = Math.hypot(dx, dz) || 1; return camp.cao.userData.v < .15 && !cedo() && jog.pit < -.12 && (-Math.sin(jog.yaw) * dx - Math.cos(jog.yaw) * dz) / d > .88; }, fazer: () => { camp.carinho(); som.colher(); contar(cao); } }, () => camp.cao.position.x, () => camp.cao.position.z);
const TERRAS = ['varzea', 'encosta'], proximaTerra = () => TERRAS.find(t => !J.visitados.includes(t)); TERRAS.forEach(t => acoes.push({ ...L[t], r: 3.4, prior: true, texto: conhecer4.acao, ativa: () => J.etapa === 'lugares' && !lendo && !J.visitados.includes(t), fazer: () => conhecer(t) }));
const MARCAS = Object.keys(impactos), proximaMarca = () => MARCAS.find(k => J.combinados[k] === undefined);
MARCAS.forEach(k => acao({ r: 3.6, prior: true, texto: cuidar4.acao, ativa: () => J.etapa === 'impactos' && !lendo && !!camp.marcas && proximaMarca() === k, fazer: () => olharMarca(k) }, () => camp.marcas?.[k].x ?? 999, () => camp.marcas?.[k].z ?? 999));

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-4', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao'], GUARDAR = [...DE_ANTES, 'contas', 'ouvidos', 'visitados', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'planta', 'prova', 'pesa', 'combinados'];
const ORDEM = ['semear', 'colher', 'cabras', 'conselho', 'mundo', 'lugares', 'escolha', 'planta', 'prova', 'anos', 'impactos', 'hoje', 'fim'], DE_ONTEM = { conta1: 'conselho', ouvir: 'conselho', conta4: 'anos' };   // pontos em que o progresso é salvo; os nomes antigos levam aos novos
const lerSalvo = () => { const s = lerSave(4); if (!s) return null; const etapa = DE_ONTEM[s.etapa] || s.etapa; return ORDEM.includes(etapa) ? { ...s, etapa } : null; };
function salvar() { const d = { v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) }; for (const x of [d, { ...d, planta: null }]) try { localStorage.setItem(CHAVE, JSON.stringify(x)); return true; } catch {} return false; }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: História', 'Etapa 3 de 5: Geografia', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Encerramento'];
const PASSO = { semear: 1, colher: 1, cabras: 1, conselho: 2, mundo: 2, lugares: 3, escolha: 3, planta: 4, prova: 4, anos: 5, impactos: 5, hoje: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { semear: .8, colher: 1, cabras: 1, conselho: .85, mundo: 1.1, lugares: .8, escolha: 1.05, planta: 1.1, prova: .9, anos: .95, impactos: .9, hoje: 1.3, fim: .85 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  semear() { guiarCova(); anunciar(1); },
  colher() { J.alvo = { ...L.roca, h: 1.4, nome: 'Roça' }; camp.apontar(L.roca, 2.6); ui.objetivo(espigas.objetivo, '', m[1]); },
  cabras() { camp.pastorear(true, entrou); camp.apontar({ x: L.cercado.x, z: L.cercado.z }, 2.4); guiarCabra(); },
  conselho() { J.alvo = ancora(); ui.objetivo('Reúnam o povo com o ancião', '', m[2]); anunciar(2); },
  mundo() { J.alvo = ancora(); ui.objetivo('Vejam outros povos com o ancião', '', m[2]); },
  lugares() { guiarLugar(); anunciar(3); },
  escolha() { J.alvo = ancora(); ui.objetivo('Escolham o lugar com o ancião', 'Os dois lugares foram vistos', m[3]); },
  planta() { J.alvo = ancora(); ui.objetivo('Desenhem a planta com o ancião', J.pecas.length ? 'A planta já começou' : '', m[4]); anunciar(4); },
  prova() { J.alvo = null; J.achando = null; guiarProva(); bussola(abrirPlanta); },
  anos() { J.alvo = ancora(); ui.objetivo('Vejam o tempo passar com o ancião', '', m[5]); anunciar(5); },
  impactos() { guiarMarca(); anunciar(5); },
  hoje() { chegarViajantes(); guiarHoje(); },
  fim() { J.alvo = null; ui.objetivo('Jornada 4 concluída', 'Toquem aqui para ver o fim da jornada', 'Passeio livre'); }
};
// o nome da etapa aparece depois da comemoração da anterior; então alguém fala
let festa = Promise.resolve(), avisada = 0, lendo = false;
const anunciar = n => { if (avisada === n) return; avisada = n; festa.then(() => espera(150)).then(() => { if (passo() === n) ui.missao(n, missoes4[n]); }); };
const logo = (etapa, f) => festa.then(() => espera(900)).then(() => { if (J.etapa === etapa && ctl.ativo) f(); });
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
// avança e salva antes de comemorar, para nada se perder se a página for fechada
async function concluir(n, proxima, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await (festa = ui.etapaFeita(n, missoes4[n].nome, { contas: J.contas, selos: novos, salvo: ok })); }
const aHora = v => mundo.definirHora(J.hora = J.horaAlvo = v), clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null;
// uma cena feita com as mãos: a dupla para de andar, e a fala vai para o alto da tela
const maos = v => { document.body.classList.toggle('agindo', v); lendo = camp.longe = v; if (!v) return; controle(false); ui.calarLegenda(); camp.apontar(null); J.alvo = null; ui.objetivo(''); };

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(3) || lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura4, () => { $('#titulo').hidden = true; porJog(2.2, 3.4, L.trigo.x, L.trigo.z); J.camera = 'jogador'; aHora(.62); J.horaAlvo = .8; som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  $('#hud').hidden = false; ui.passo(1); if (!J.povo) { contar(falas4.semNome); await espera(1600); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; }
  controle(true); entrar('semear'); contar(falas4.chegada); await olharPara(L.trigo.x, altura(L.trigo.x, L.trigo.z) + .5, L.trigo.z, 900); await espera(2600); if (J.etapa === 'semear' && !lendo) await linhaDoOlhar(1300);
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6800);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); let etapa = s.etapa; const ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); if (ja('planta') && !AREAS[J.terra]) { J.terra = null; etapa = 'escolha'; } if (etapa === 'prova' && !prova.coisas[J.prova]) { if (J.prova) etapa = 'anos'; else J.prova = 0; } if (etapa === 'lugares' && !proximaTerra()) etapa = 'escolha'; J.salva = etapa; J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; porJog(1.2, 4.6, -.4, -1.6); if (ja('colher')) madura(); if (ja('conselho')) camp.recolher(); if (ja('prova')) erguerTudo(); if (ja('impactos')) { camp.passarOsAnos(); Object.entries(J.combinados).forEach(([k, i]) => camp.cuidar(k, i)); } if (ja('hoje')) chegarViajantes();
    aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  const f = { conselho: reunir, mundo: verMundo, escolha: escolher, planta: desenhar, anos: verDezAnos, hoje: J.ouviu?.length > 1 ? verHoje : null }[J.etapa]; if (f) { controle(false); ui.calarLegenda(); return f(); }
  J.conversa = camp.anciao; await contar(falas4.dicas[J.etapa] || falas4.dicas.fim); if (J.conversa === camp.anciao) J.conversa = null;
}

// ---------- etapa 1: sementes e cabras
function guiarCova() { const n = camp.covas.filter(c => c.feita).length, c = camp.covas.filter(c => !c.feita).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0]; if (!c) return; camp.apontar(c, .5); J.alvo = { ...c, h: .9, nome: 'Cova' }; ui.objetivo(plantio.objetivo, `${n} de 4`, m[1]); }
async function semear(c) {
  maos(true); const primeira = !camp.covas.some(c => c.feita); await semearCova(c, plantio); if (primeira) contar(plantio.cobertos);
  if (camp.covas.some(c => !c.feita)) { maos(false); await voltarAoJogo(.5); guiarCova(); return controle(true); }
  premiar('memoria', 1); camp.covas.forEach(c => c.limpar()); await puxarMeses(L.roca, camp.roca, plantio, { contar, clima }); J.salva = 'colher'; salvar(); await contar(plantio.passaros); await vigiarRoca(); entrar('colher'); camp.apontar(null); J.alvo = null; return colher();
}
const madura = () => { camp.covas.forEach(c => { c.feita = true; c.limpar(); }); camp.roca.crescer(1); };
// os pássaros descem para comer: a dupla espanta, e entende por que quem planta fica por perto
async function vigiarRoca() {
  const R = L.roca, k = largo() ? 1 : 1.35; await voar(noChao(R.x - 2.9 * k, R.z + 2.9 * k, 2.15), noChao(R.x + .1, R.z - .1, .6), .9); const r = await espantarPassaros({ cena, cam, centro: { x: R.x, z: R.z }, textos: vigiar, suave: J.suave, toque }); J.espantados = r; premiar('memoria', 1); await contar(r.comeram ? vigiar.alguns : vigiar.todos);
}
async function colher() {
  maos(true); await colherEspigas(L.roca, espigas, { contar }); premiar('memoria', 2); ganhar(0); achar('espiga'); porJog(2.6, 2.6, L.cercado.x, L.cercado.z); maos(false); await voltarAoJogo(1.2); entrar('cabras'); await linhaDoOlhar(); controle(true); contar(falas4.cabras);
}
const soltas = () => camp.cabras.filter(q => !q.dentro);
function guiarCabra() { const l = soltas().filter(q => !q.indo).sort((a, b) => (b.mansa - a.mansa) || Math.hypot(a.g.position.x - jog.x, a.g.position.z - jog.z) - Math.hypot(b.g.position.x - jog.x, b.g.position.z - jog.z)), q = l[0], n = 3 - soltas().length; if (!soltas().length) return; const seguindo = q?.mansa && Math.hypot(q.g.position.x - jog.x, q.g.position.z - jog.z) < 3.4; J.alvo = !q || seguindo ? { ...L.cercado, h: 2, nome: 'Cercado' } : { x: q.g.position.x, z: q.g.position.z, h: 1.2, nome: 'Cabra' }; ui.objetivo(pastoreio.objetivo, seguindo ? pastoreio.mansa : q && !q.mansa ? `${n} de 3: ${pastoreio.atras}` : `${n} de 3 no cercado`, m[1]); }
async function entrou() {
  som.conta(); premiar('memoria', 1); const n = 3 - soltas().length; if (n < 3) { ui.aviso(`${pastoreio.entrou} ${n} de 3.`, 2600); return guiarCabra(); }
  while (!ctl.ativo) await espera(200); camp.pastorear(false); maos(true); camp.fechar(); som.bater(); render.shadowMap.needsUpdate = true; const C = L.cercado; await voar(noChao(C.x + 4.4, C.z + 3.4, 2.1), noChao(C.x, C.z, .5), 1.3); som.tambores(); await contar(pastoreio.depois); achar('cao'); await concluir(1, 'conselho');
  await escuro(['Um ano depois, no mesmo lugar.'], () => { porJog(1.5, 5.6, -.4, -1.6); J.camera = 'jogador'; aHora(HORA.conselho); }); maos(false); entrar('conselho'); await linhaDoOlhar(); controle(true); logo('conselho', () => contar(falas4.conselho));
}

// ---------- etapa 2: o conselho dos ganhos e custos, e os ritmos do mundo
// todos em volta do fogo: quem fala aparece de perto
const RODA = { 'Mãe': [2.5, .9], 'Menino': [-2.3, .75], 'Mulher do grupo': [1.75, -1.75], 'Caçador': [-2.3, -3], 'Jovem': [3.3, 2.1], 'Menina': [-2.35, -.5] };
async function reunir() {
  maos(true); const voltam = Object.keys(RODA).map(n => { const g = quem(n); return [g, g.position.x, g.position.z, g.userData.olharBase]; });
  await escuro([], () => { for (const [n, [x, z]] of Object.entries(RODA)) camp.mudar(quem(n), x, z, [0, .4]); porJog(.2, 3.9, 0, 0); J.camera = 'jogador'; aHora(HORA.conselho); }); await contar(conselho4.chamar); lente.alvo = 0; lente.ay = largo() ? .06 : .24;
  const falas = balanca.pessoas.map(p => ({ quem: p.quem, icone: p.icone, diz: p.diz, lado: p.certa === 2 ? conselho4.lados : conselho4.lados[p.certa] })), chegar = async n => { const g = quem(n), p = g.position, k = largo() ? .56 : .42, y = p.y + g.userData.alturaOlhos; J.conversa = g; await voar(ponto(.2 + (p.x - .2) * k, y + .12, 3.9 + (p.z - 3.9) * k), ponto(p.x, y - (largo() ? .12 : .2), p.z), .9); };
  const erros = await pesarMotivos({ ...conselho4, falas }, { contar, chegar, depois: pesarMais(balanca, conselho4.pesar, contar) }); J.conversa = null; J.ouvidos = balanca.pessoas.map(p => p.quem); premiar('memoria', erros ? 2 : 3); ganhar(0); soltarLente();
  voltam.forEach(([g, x, z, a]) => { camp.mudar(g, x, z, [x + Math.sin(a), z + Math.cos(a)]); }); porJog(1.4, 2.6, -.75, -2.35); maos(false); entrar('mundo'); return verMundo();
}
async function verMundo() {
  ui.objetivo(''); J.alvo = null; await aproximar(); await contar(falas4.mundo); await verRitmos(); premiar('memoria', 2); ganhar(0); achar('sambaqui'); await afastar(); await concluir(2, 'lugares');
  await escuro(['Uma noite se passou.'], () => { porJog(1.2, 4.2, -.4, -1.6); J.camera = 'jogador'; aHora(.62); }); entrar('lugares'); await linhaDoOlhar(); controle(true); contar(falas4.lugares);
}

// ---------- etapa 3: a várzea e a encosta
function guiarLugar() { const t = proximaTerra(); if (!t) return; camp.apontar(L[t], 2.2); J.alvo = { ...L[t], h: 2.2, nome: lugares4[t].nome }; ui.objetivo(conhecer4.objetivo.replace('{alvo}', lugares4[t].alvo), `Lugar ${J.visitados.length + 1} de 2`, m[3]); }
async function conhecer(t) {
  maos(true); await conhecerLugar(t, lugares4[t], { ...conhecer4, passos: Object.values(criterios) }, { contar, camp }); maos(false); J.visitados.push(t); premiar('territorio', 2); som.estrela(); if (proximaTerra()) { ganhar(1); await voltarAoJogo(1); entrar('lugares'); aHora(HORA.lugares); await linhaDoOlhar(); return controle(true); }
  entrar('escolha'); return escolher();
}
async function escolher() {
  maos(true); soltarLente(); await escuro([], () => { fixarCamera(...doisDoAlto()); aHora(.95); }); const { terra, erros } = await compararDoAlto(comparar, lugares4, contar); premiar('territorio', erros ? 1 : 2); J.terra = terra; J.pecas = [];
  J.ficar = await ui.escolher(comparar.motivo, lugares4[terra].motivos, { sobre: lugares4[terra].nome }); ui.fecharPainel(); som.acerto(); await escuro([], () => { fixarCamera(...doAlto(terra)); }); await testarRisco[terra](riscos[terra], conhecer4, { contar, camp }); premiar('territorio', 1); ganhar(1); aHora(.95); maos(false); await concluir(3, 'planta', ['territorio']); entrar('planta'); return desenhar();
}

// ---------- etapa 4: a planta digital vira lugar
const pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });
function erguerTudo() { if (!conferir(J.terra, J.pecas = J.pecas.length === 8 ? J.pecas : doModelo(J.terra)).every(x => x.ok)) J.pecas = doModelo(J.terra); J.material ||= J.terra === 'varzea' ? 'barro' : 'pedra'; camp.erguer(J.terra, J.pecas, J.material, pintar); irParaVila(); }
function irParaVila() { camp.mudarParaVila(); M.fogo = { ...camp.praca }; const p = camp.praca, a = camp.anciao.position; porJog(p.x + 1.1, p.z + 1.5, a.x, a.z); if (!mundo.obstaculos.every(o => o.r === 0 || Math.hypot(o.x - jog.x, o.z - jog.z) > o.r + .3)) porJog(p.x - .5, p.z + 1.75, a.x, a.z); camp.cao.position.set(p.x + .4, altura(p.x + .4, p.z + 2.4), p.z + 2.4); render.shadowMap.needsUpdate = true; }
const doAlto = (t, k = largo() ? 1 : 1.7) => { const A = AREAS[t], x = A.x0 + 14, z = A.z0 - 18, y = altura(x, z); return [ponto(x + 13 * k, y + 18 * k, z), ponto(x - 1, y, z)]; };
async function desenhar() {
  maos(true); soltarLente(); fixarCamera(...doAlto(J.terra)); aHora(.95);
  if (!J.pecas.length) { await contar(falas4.planta); J.simbolos = await fazerLegenda(J.terra, J.simbolos); await acharNorte(J.terra); salvar(); } await montarPlanta(J, salvar); ui.fecharPainel(); J.material = await escolherMaterial(); salvar();
  // o desenho vira lugar: cada toque ergue uma parte, vista de cima como na planta
  camp.erguer(J.terra, J.pecas, J.material, pintar); const [de, foco] = doAlto(J.terra); lente.ay = .06; await voar(de, foco, .8); const pede = bandeja([], () => {}, { texto: montagem.erguer }); contar(montagem.erguer);
  await new Promise(ok => circulos(camp.partes.map((p, i) => ({ id: String(i), p: [p.x, altura(p.x, p.z) + .6, p.z], icone: simbolo(p.t, J.simbolos[p.t] ?? 0, 34), rotulo: pecas4[p.t].nome, classe: 'peca-b' })), (id, R) => { const p = camp.partes[+id]; som.bater(); setTimeout(som.bater, 220); R.marcar(id, true, ''); animar(p.t === 'roca' ? 1000 : 700, p.erguer).then(() => { p.erguer(1); render.shadowMap.needsUpdate = true; }); if (!R.faltam()) setTimeout(() => { R.fim(); ok(); }, 1200); }, 96)); pede.fim();
  som.tambores(); irParaVila(); await contar(montagem.pronta); lente.ay = 0; maos(false); await voltarAoJogo(2); J.justifica = await ui.escrever(montagem.justificar, montagem.nota, 150, { botao: 'Pôr na planta', min: 10, modelo: montagem.modelo }); J.planta = await comporPlanta(J).catch(e => { console.error(e); return null; }); premiar('codigo', 2); ganhar(2); await mostrarPlanta(J); achar('visto'); J.prova = 0; await aproximar(); await contar(falas4.prova); await afastar(); entrar('prova'); return abrirPlanta();
}
// a casa usa o que o lugar oferece; couro serve para quem viaja, e a escolha volta
const MATERIA = { barro: '<path d="M5 27h22V15H5zM5 21h22M12 15v6M20 21v6"/><path d="M3 15L16 5l13 10"/>', pedra: '<path d="M4 27h9v-7H4zM13 27h10v-8H13zM8 20h9v-7H8zM17 19h9v-6h-9z"/>', couro: '<path d="M4 27L16 5l12 22zM16 5v22M12 27l4-9 4 9"/>' };
const escolherMaterial = () => new Promise(ok => { contar(materiais.pergunta); bandeja(Object.entries(materiais.opcoes).map(([id, nome]) => ({ id, nome, icone: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linejoin="round" aria-hidden="true">${MATERIA[id]}</svg>` })), async (id, R) => { const x = materiais.resposta[J.terra][id]; if (id === 'couro') { som.erro(); R.errar(id); R.usar(id); return contar(x); } R.travar(true); R.usar(id); som.acerto(); await contar(x); R.fim(); ok(id); }, { texto: materiais.escolher }); });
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
  if (J.prova < 3) { salvar(); ui.objetivo(''); await contar(prova.achou[i]); return abrirPlanta(); }
  bussola(null); ui.objetivo(''); J.alvo = null; ganhar(2); await contar([prova.achou[i], prova.fim]); await concluir(4, 'anos', ['moradia']); entrar('anos'); return verDezAnos();
}

// ---------- etapa 5: dez anos vistos do alto; a câmera não sai do lugar, e a paisagem muda aos poucos
const TRES = ['mata', 'solo', 'agua'], marcas4 = () => TRES.map(k => camp.marcas[k]), prova4 = new T.PerspectiveCamera();
// afasta a câmera só o bastante para as três mudanças e a aldeia caberem na imagem
function verTudo(aspecto, abertura, teto = .84) {
  const L = [...marcas4(), ...camp.partes].map(o => noChao(o.x, o.z)), meio = f => (Math.min(...L.map(f)) + Math.max(...L.map(f))) / 2, x = meio(p => p.x), z = meio(p => p.z), y = altura(x, z), foco = ponto(x - 1, y, z); prova4.fov = abertura; prova4.aspect = aspecto; prova4.updateProjectionMatrix(); let de;
  for (let k = .8; k < 4; k += .06) { de = ponto(x + 13 * k, y + 18 * k, z); prova4.position.copy(de); prova4.lookAt(foco); prova4.updateMatrixWorld(); if (L.every(p => { const v = p.clone().project(prova4); return Math.abs(v.x) < .88 && v.y > -.86 && v.y < teto; })) break; } return [de, foco];
}
const fotoDoAlto = () => { const [de, foco] = verTudo(1.6, 50); cam.position.copy(de); cam.rotation.set(0, 0, 0); cam.lookAt(foco); return fotografar(960, 600, 50, [...marcas4(), ...camp.caminhos].map(o => noChao(o.x, o.z, .3))); };
async function verDezAnos() {
  let passos = [], antes = null, depois = null; maos(true); soltarLente(); await escuro([], () => { passos = camp.passarOsAnos(true); aHora(.95); antes = fotoDoAlto(); fixarCamera(...verTudo(innerWidth / innerHeight, lente.base, largo() ? .5 : .68)); }); contar(falas4.anos); await passarDezAnos(passos, dezAnos, contar);
  await clarao(() => { depois = fotoDoAlto(); }); J.erradas = await acharMudancas({ antes: antes.imagem, depois: depois.imagem, onde: Object.fromEntries(TRES.map((k, i) => [k, depois.onde[i]])), caminhos: depois.onde.slice(3) }); premiar('territorio', 1);
  await escuro([], () => { const p = camp.praca; porJog(p.x + 1.1, p.z + 1.5, p.x, p.z); if (!mundo.obstaculos.every(o => o.r === 0 || Math.hypot(o.x - jog.x, o.z - jog.z) > o.r + .3)) porJog(p.x - .5, p.z + 1.75, p.x, p.z); J.camera = 'jogador'; aHora(HORA.impactos); }); maos(false); entrar('impactos'); await linhaDoOlhar(); controle(true); await contar(falas4.impactos); if (J.pesa && balanca.lembra[J.pesa.c] && !lendo) contar(balanca.lembra[J.pesa.c]);
}
function guiarMarca() { const k = proximaMarca(); if (!k) return; const o = camp.marcas[k]; camp.apontar(o, 1.4); J.alvo = { ...o, h: 1.8, nome: impactos[k].nome }; ui.objetivo(cuidar4.objetivo.replace('{alvo}', impactos[k].alvo), `Marca ${Object.keys(J.combinados).length + 1} de 3`, m[5]); }
async function olharMarca(k) {
  maos(true); const i = await lerMarca4(k, impactos[k], cuidar4, { contar, camp }); maos(false); J.combinados[k] = i; premiar('territorio', 1); await voltarAoJogo(); if (proximaMarca()) entrar('impactos'); else { ganhar(1); achar('terrapreta'); if (!J.selos.includes('ambiente')) { J.selos.push('ambiente'); som.estrela(); } entrar('hoje'); } await linhaDoOlhar(); controle(true); if (J.etapa === 'hoje') contar(falas4.hoje);
}
// um povo que viaja passa pela comunidade: a dupla ouve os dois viajantes antes da última pergunta
function chegarViajantes() {
  if (camp.viajantes) return; const p = camp.praca, l = []; for (const d of [3.1, 3.6, 2.7, 4.2]) for (let i = 0; i < 18; i++) { const g = i * .349, x = p.x + Math.sin(g) * d, z = p.z + Math.cos(g) * d, f = Math.min(folga(x, z), ...camp.todos.map(g => Math.hypot(g.position.x - x, g.position.z - z) - .8)); l.push([Math.min(.7, f) - Math.abs(d - 3.1) * .2, x, z]); }
  l.sort((a, b) => b[0] - a[0]); const [, x, z] = l[0], [, u, v] = l.find(([, a, b]) => { const d = Math.hypot(a - x, b - z); return d > .95 && d < 1.9; }) || l[1];
  camp.viajantes = camp.chamarViajantes([[x, z], [u, v]]); J.ouviu = []; camp.viajantes.forEach(g => { const n = g.userData.nome; acao({ r: 2.6, prior: () => J.etapa === 'hoje' && !J.ouviu.includes(n), texto: viajantes.acao, ativa: () => /hoje|fim/.test(J.etapa), fazer: async () => { J.conversa = g; const ouviu = await contar(viajantes.falas[n], n); if (J.conversa === g) J.conversa = null; if (!J.ouviu.includes(n)) { J.ouviu.push(n); if (J.etapa === 'hoje') guiarHoje(); if (ouviu && J.etapa === 'hoje' && ctl.ativo) linhaDoOlhar(700); } } }, () => g.position.x, () => g.position.z); }); render.shadowMap.needsUpdate = true;
}
function guiarHoje() { const g = camp.viajantes.find(g => !J.ouviu.includes(g.userData.nome)); if (!g) { J.alvo = ancora(); return ui.objetivo('Voltem ao ancião', 'É o último passo da jornada', m[5]); } J.alvo = { x: g.position.x, z: g.position.z, h: 1.9, nome: g.userData.nome }; ui.objetivo(viajantes.objetivo, `${J.ouviu.length} de 2`, m[5]); }
async function verHoje() {
  ui.objetivo(''); J.alvo = null; const d = perguntaFinal4, fora = [], ordem = d.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false; await aproximar(); await contar(d.antes); await aproximar('pergunta');
  while (!ok) await ui.perguntar({ sobre: 'A última pergunta do ancião', pergunta: d.pergunta, opcoes: ordem.map(i => d.opcoes[i]), fora, dica: d.dica, contas: () => J.contas }, i => { ok = ordem[i] === d.certa; if (ok) { premiar('memoria', fora.length ? 1 : 2); LIMITE.forEach((n, d) => { while (J.contas.filter(x => x === d).length < n) J.contas.push(d); }); if (!J.contas.includes(3)) J.contas.push(3); } else fora.push(i); return { certo: ok, titulo: reagir(ok), texto: ok ? d.explicacao : d.dica, botao: ok ? 'Continuar' : 'Tentar de novo' }; });
  enquadrar('fala'); await contar(falas4.fim); await afastar(); som.tambores(); entrar('fim'); await escuro(['Ficar é uma escolha. Cuidar do lugar também.'], () => aHora(HORA.fim)); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.classList.add('com-final'); const f = el('div'), t = el('div', null, 'mapa-t'); f.append(plantaNaTela(J)); if (J.planta) f.append(salvarPlanta(J)); t.append(el('h2', 'Jornada 4 concluída!', 'certo'), ui.colar(J.contas), ui.selos(J.selos, true), el('p', agora4, 'nota'));
    const s = el('button', 'Ir para a Jornada 5', 'cheio'), b = el('button', 'Encerrar por hoje', 'vazio'), a = el('button', 'Passear pela comunidade', 'vazio'); s.onclick = () => abrirJornada(5); a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); const g = el('div', null, 'botoes-f'); g.append(s, a, b); t.append(g); c.append(f, t);
  }, true);
}

// ---------- a cada quadro
M.aoQuadro = (dt, t) => { if (J.etapa === 'prova') girarBussola(jog.yaw); if (!ctl.ativo || Math.floor(t * 2) === Math.floor((t - dt) * 2)) return; if (J.etapa === 'cabras') guiarCabra(); if (J.etapa === 'prova') guiarProva(); };
M.aoAbrirDiario = async () => { controle(false); await diario4(J, passo()); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 4', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

clima(.78); definirFogo(true); telaInicial({ n: 4, salvo: lerSalvo(), inicio: 'Ver o vale', retomar, comecar }); iniciarLaco();
window.jogo = { J, jog, ctl, camp, render, mundo, LUGARES, cam, lente, altura, fixarCamera, porJog, aHora, clima, erguerTudo, irParaVila, doAlto, noMundo, comporPlanta, folga, esconderijos, espantarPassaros, nivel: fixarNivel };   // para testes
