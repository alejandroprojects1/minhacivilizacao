// Roteiro da Jornada 2: Nomadismo
import * as T from '../vendor/three.min.js';
import { altura, distRio } from './mundo.js';
import { criarPedra } from './gente.js';
import { criarParada, criarObjeto, criarRestos, LUGARES } from './parada.js';
import { pescar, acenderFogo, deixarMao, rochaPintada } from './oficios.js';
import { pintura } from './simbolo.js';
import { som, definirChuva, definirFogo } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, golpear, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, guardarCarta, escuro, abrirSom, desafio, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas2, missoes2, abertura2, falas2, passosDoOlhar, marcas, paisagens, cartas2, colheita, rastro, perguntasHistoria, estacoes, perguntasEstacao, objetos, avisos2, perguntasPesquisa, nossasMarcas, perguntaFinal, agora2 } from './conteudo2.js';
import { criarMemoria } from './memoria.js';
import { RASTRO } from './marcas.js';
import { lerPaisagem, procurarPistas, escolherRastro, montarQuadro, quadro, comporFoto, fotoNaTela, salvarFoto, mostrarFoto, nossaMarca, diario2 } from './paineis2.js';
import { lerSave } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas2;
Object.assign(J, { lidas: [], quadro: false, corMao: null, cena: null, legendas: {}, foto: null, marca: null, marcaTexto: '', colhido: {} });
const camp = M.camp = criarParada(cena, mundo), memoria = criarMemoria(cena, camp), rochedo = criarPedra(cena, mundo, LUGARES.rocha.x, LUGARES.rocha.z, [0, 0]);
const pintarRochedo = () => rochedo.pintar((c, t) => rochaPintada(c, t, J.corMao)); pintarRochedo();
const nomear = l => l.map(t => t.replaceAll('{povo}', J.povo)), ANC = { x: -.75, z: -2.35, h: 1.35 }, CACADOR = camp.gente.find(g => g.userData.nome === 'Caçador'), ONDE = { fogueira: 0, trilha: 1, conchas: 2 };
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel

// ---------- estação do ano: muda aos poucos
const clima = { k: 0, f: 0, ak: 0, af: 0, usado: '' };
const mudarClima = (k, f, ja = false) => { clima.ak = k; clima.af = f; if (ja) { clima.k = k; clima.f = f; } };
function tempoCorre(dt) { for (const [a, b, v] of [['k', 'ak', .3], ['f', 'af', .45]]) clima[a] += Math.sign(clima[b] - clima[a]) * Math.min(Math.abs(clima[b] - clima[a]), dt * v); const u = `${clima.k.toFixed(3)} ${clima.f.toFixed(3)}`; if (u !== clima.usado) { clima.usado = u; mundo.estacao(clima.k, clima.f); definirChuva(clima.f); } }

// ---------- conversas e ações no cenário
const acaoDe = new Map(); camp.gente.forEach(g => { if (g === camp.anciao) return; const ac = { x: g.position.x, z: g.position.z, r: 2.5, prior: () => g === CACADOR && J.etapa === 'rastro', texto: 'Conversar', ativa: () => g.visible && J.etapa !== 'chegada', fazer: async () => { controle(false); await olharPessoa(g); if (g === CACADOR && J.etapa === 'rastro') return lerRastro(); await ui.falar(g.userData.nome, [falas2.outros[g.userData.nome]]); controle(true); } }; acoes.push(ac); acaoDe.set(g, ac); });
const ancAcao = { x: ANC.x, z: ANC.z, r: 2.9, texto: 'Falar com o ancião', ativa: () => J.etapa !== 'titulo', fazer: falarAnciao }; acoes.push(ancAcao);
camp.obs.forEach(o => acoes.push({ x: o.x, z: o.z, r: o.r, prior: true, texto: 'Investigar', ativa: () => J.etapa === 'marcas' && proximaMarca() === o, fazer: () => lerMarca(o) }));
camp.itens.forEach(i => acoes.push({ x: i.x, z: i.z, r: 2.4, prior: true, texto: colheita[i.tipo].acao, ativa: () => i.vivo, fazer: () => colher(i) }));
acoes.push({ ...LUGARES.pesca, r: 3.4, prior: true, texto: 'Pescar', ativa: () => J.etapa === 'pescar', fazer: irPescar });
acoes.push({ x: 0, z: 0, r: 2.7, prior: true, texto: 'Acender o fogo', ativa: () => J.etapa === 'acender', fazer: irAcender });
acoes.push({ x: rochedo.x, z: rochedo.z, r: 4, prior: true, texto: 'Deixar a mão na pedra', ativa: () => J.etapa === 'mao', fazer: irPintar });

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-2', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque'], GUARDAR = [...DE_ANTES, 'contas', 'lidas', 'quadro', 'corMao', 'cena', 'legendas', 'foto', 'marca', 'marcaTexto'];
const ORDEM = ['marcas', 'conta1', 'colher', 'pescar', 'rastro', 'seguir', 'acender', 'conta2', 'estacoes', 'mao', 'montar', 'conta3', 'partida', 'fim'];   // pontos em que o progresso é salvo
const lerSalvo = () => { const s = lerSave(2); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { const d = { v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) }; for (const x of [d, { ...d, foto: null }]) try { localStorage.setItem(CHAVE, JSON.stringify(x)); return true; } catch {} return false; }
const m = [, 'Etapa 1 de 5: Geografia', 'Etapa 2 de 5: História', 'Etapa 3 de 5: Geografia', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Encerramento'];
const PASSO = { marcas: 1, conta1: 1, colher: 2, pescar: 2, rastro: 2, seguir: 2, acender: 2, conta2: 2, estacoes: 3, mao: 4, montar: 4, conta3: 4, partida: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { marcas: .5, conta1: .62, colher: .72, pescar: .95, rastro: 1.05, seguir: 1.1, acender: 1.5, conta2: 1.6, estacoes: 1.6, mao: .45, montar: .7, conta3: 1, partida: 1.05, fim: 1.1 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  marcas() { guiarMarcas(); ui.missao(1, missoes2[1]); },
  conta1() { J.alvo = ANC; ui.objetivo('Conte ao ancião o que vocês compreenderam', '', m[1]); },
  colher() { camp.itens.forEach(i => { i.vivo = true; i.s.visible = true; }); J.colhido = { fruto: 0, raiz: 0, folha: 0 }; contar(); ui.missao(2, missoes2[2]); },
  pescar() { J.alvo = { ...LUGARES.pesca, h: 1.2 }; ui.objetivo('Vá pescar na parte rasa do rio', '', m[2]); },
  rastro() { J.alvo = { x: CACADOR.position.x, z: CACADOR.position.z, h: 1.9 }; ui.objetivo('Encontre o caçador, perto dos rastros', '', m[2]); },
  seguir() { guiarRastro(); },
  acender() { J.alvo = { x: 0, z: 0, h: .8 }; ui.objetivo('Acenda o fogo no centro do acampamento', 'A noite está chegando', m[2]); },
  conta2() { J.alvo = ANC; ui.objetivo('Conte ao ancião o que vocês aprenderam', '', m[2]); },
  estacoes() { J.alvo = ANC; ui.objetivo('Fale com o ancião', 'Ele quer falar da estação das chuvas', m[3]); ui.missao(3, missoes2[3]); },
  mao() { J.alvo = { x: rochedo.x, z: rochedo.z, h: 2.6 }; ui.objetivo('Vá até a rocha pintada', '', m[4]); ui.missao(4, missoes2[4]); },
  montar() { J.alvo = ANC; ui.objetivo('Volte ao ancião para montar a cena', '', m[4]); },
  conta3() { J.alvo = ANC; ui.objetivo('Mostre a foto ao ancião', '', m[4]); },
  partida() { J.alvo = ANC; ui.objetivo('Fale com o ancião', 'É o último passo da jornada', m[5]); ui.missao(5, missoes2[5]); },
  fim() { J.alvo = null; ui.objetivo('Jornada 2 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; if (nome !== 'marcas') camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
async function concluir(n, proxima, premios, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await ui.missaoCompleta(n, missoes2[n], premios, novos, ok, J.contas); }
const acender = v => { camp.fogueira.mostrar(v); definirFogo(v); };
acender(false);

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura2, () => { $('#titulo').hidden = true; Object.assign(jog, { x: 1.6, z: 6.4, yaw: .2, pit: -.05, olhos: 1.56 }); J.camera = 'jogador'; mundo.definirHora(J.hora = .3); J.horaAlvo = .42; som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 2'); ui.passo(1); J.alvo = ANC;
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6600);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); const etapa = J.salva = s.etapa, ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; Object.assign(jog, { x: 1.2, z: 5, yaw: .15, pit: -.06, olhos: 1.56 }); pintarRochedo(); if (ja('pescar')) camp.itens.forEach(i => i.s.visible = false);
    acender(ja('conta2') && etapa !== 'fim'); if (J.cena && ja('conta3')) ids.forEach(porObjeto); if (etapa === 'fim') deixarLugar(); mundo.definirHora(J.hora = J.horaAlvo = HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  controle(false); await aproximar();
  if (J.etapa === 'chegada') {
    if (!J.povo) { await dizer(falas2.semNome); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); }
    await dizer(nomear(falas2.chegada)); await ui.caminho(1, 'O caminho da Jornada 2', 'São cinco etapas. Quando a última terminar, a jornada estará concluída.', 'Começar a etapa 1'); await afastar(); entrar('marcas'); await mostrarLuz();
  } else if (J.etapa === 'conta1') {
    await dizer(falas2.conta1); let n = 0; for (const p of paisagens) { const e = await lerPaisagem(p, ++n, paisagens.length); premiar('territorio', e ? 1 : 2); }
    guardarCarta('olhar'); await ui.descoberta('Uma ideia para levar pela vida', [['olhar', cartas2.olhar]]); await concluir(1, 'colher', [['Marcas lidas', 3], ['Paisagens', 3]]); enquadrar('fala'); await dizer(falas2.viver); await afastar(); entrar('colher');
  } else if (J.etapa === 'conta2') {
    await dizer(falas2.conta2); const antes = J.memoria; await desafio(perguntasHistoria, 2, 2, 0); await concluir(2, 'estacoes', [['Memória', J.memoria - antes], ['Ofícios', 4]], ['alimentacao', 'saude']); entrar('estacoes'); return verEstacoes();
  } else if (J.etapa === 'estacoes') return verEstacoes();
  else if (J.etapa === 'montar') return montarCena();
  else if (J.etapa === 'conta3') {
    await dizer(falas2.conta3); const antes = J.codigo; await desafio(perguntasPesquisa, 2, 2, 2); await concluir(4, 'partida', [['Código', J.codigo - antes + 1], ['Legendas', 4]], ['tecnologia', 'cultura']); entrar('partida'); return partir();
  } else if (J.etapa === 'partida') return partir();
  else { await dizer([falas2.dicas[J.etapa] || falas2.dicas.fim]); await afastar(); }
  controle(true);
}

// ---------- etapa 1: ver, como e por quê
const proximaMarca = () => camp.obs.find(o => !J.lidas.includes(o.id));
function guiarMarcas() { const o = proximaMarca(); if (!o) return; camp.apontar(o, [1.5, 1.3, 1.9][ONDE[o.id]]); J.alvo = { x: o.x, z: o.z, h: o.h + .5, nome: marcas[o.id].nome }; ui.objetivo(`Investigue ${marcas[o.id].alvo}`, `Marca ${J.lidas.length + 1} de 3: siga a luz`, m[1]); }
const mostrarLuz = () => olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.3, J.alvo.z, 1100);
// de onde se vê cada marca: de perto, para procurar as pistas; de longe, para a memória do lugar
const VISTA = { fogueira: { perto: [-1.5, 1.75, 1.75], alvo: [0, .05, .05], longe: [-4.6, 2.5, 3.6], foco: [0, .55, 0] }, trilha: { perto: [-1.9, 1.95, 2.7], alvo: [-.05, 0, .1], longe: [-4.9, 2.7, 5.2], foco: [.1, .5, -.7] }, conchas: { perto: [-1.1, 1.55, 2.7], alvo: [.1, .1, -.1], longe: [-3.9, 2.2, 4.9], foco: [0, .55, 0] } };
const noLugar = (o, d) => new T.Vector3(o.x + d[0], altura(o.x + (d[1] > 1 ? d[0] : 0), o.z + (d[1] > 1 ? d[2] : 0)) + d[1], o.z + d[2]), pt = new T.Vector3();
async function horaPara(v, ms) { if (J.suave || !ms) return mundo.definirHora(J.hora = J.horaAlvo = v); const a = J.hora, t0 = performance.now(); J.horaAlvo = v; await new Promise(ok => { const f = () => { const t = Math.min(1, (performance.now() - t0) / ms); mundo.definirHora(J.hora = a + (v - a) * t * t * (3 - 2 * t)); t < 1 ? requestAnimationFrame(f) : ok(); }; f(); }); }
const voltarAoJogo = async () => { const p = new T.Vector3(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(new T.Vector3(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), .7); J.camera = 'jogador'; };
// a noite cai de repente, e as pessoas de antes aparecem fazendo a marca
async function lembrar(o) {
  const V = VISTA[o.id], h = J.hora; lado(false); document.body.classList.add('memoria'); som.estrela(); horaPara(1.72, 1500); await voar(noLugar(o, V.longe), noLugar(o, V.foco), 1.5); lente.ay = largo() ? .07 : .02; memoria.mostrar(o.id, o); som.tambores(); await espera(1500);
  await ui.falar('A memória do lugar', marcas[o.id].lembranca, true); memoria.tirar(); document.body.classList.remove('memoria'); await Promise.all([horaPara(h, 1200), voar(noLugar(o, V.perto), noLugar(o, V.alvo), 1.2)]); J.horaAlvo = HORA[J.etapa]; lado(true); await espera(250);
}
async function lerMarca(o) {
  const d = marcas[o.id], V = VISTA[o.id]; let erros = 0; controle(false); camp.apontar(null); lado(true); await voar(noLugar(o, V.perto), noLugar(o, V.alvo), .9);
  await procurarPistas(d, id => { pt.set(...o.pistas[id]).project(cam); return [(pt.x * .5 + .5) * innerWidth, (-pt.y * .5 + .5) * innerHeight]; });
  for (const [n, q] of [[1, d.como], [2, d.porque]]) {
    const fora = [], ordem = q.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false;
    while (!ok) await ui.perguntar({ sobre: d.nome, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), fora, dica: q.dica, contas: n === 2 ? () => J.contas : null, passos: [passosDoOlhar, n], contexto: d.ver }, i => {
      ok = ordem[i] === q.certa; if (!ok) { erros++; fora.push(i); } else if (n === 2) { premiar('territorio', erros ? 1 : 2); J.contas.push(1); }
      return { certo: ok, titulo: ok ? (n === 1 ? 'Foi assim mesmo.' : 'Vocês compreenderam!') : 'Pense mais um pouco.', texto: ok ? q.explicacao : q.dica, botao: ok ? (n === 1 ? 'Ver a memória do lugar' : 'Continuar') : 'Tentar de novo' };
    });
    if (n === 1) await lembrar(o);
  }
  lado(false); await voltarAoJogo(); J.lidas.push(o.id); som.colher(); if (proximaMarca()) { salvar(); guiarMarcas(); await mostrarLuz(); ui.aviso(`${J.lidas.length} de 3. Agora, siga a luz até ${marcas[proximaMarca().id].alvo}.`, 4200); } else { entrar('conta1'); ui.aviso('As três marcas foram lidas! Volte ao ancião.', 4200); } controle(true);
}

// ---------- etapa 2: viver do que a terra dá
const META = { fruto: 2, raiz: 2, folha: 1 };
function contar() { const c = J.colhido; ui.objetivo('Colha alimentos e plantas', Object.keys(META).map(t => `${colheita[t].nome} ${c[t]} de ${META[t]}`).join(' · '), m[2]); proximo(); }
function proximo() { const i = camp.itens.filter(i => i.vivo).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0]; J.alvo = i ? { x: i.x, z: i.z, h: 1.5 } : null; }
async function colher(i) {
  i.vivo = false; golpear(); som.colher(); J.colhido[i.tipo]++; const t0 = performance.now(), f = () => { const t = (performance.now() - t0) / 320; if (t >= 1) { i.s.visible = false; i.s.scale.setScalar(1); i.s.position.y = 0; render.shadowMap.needsUpdate = true; return; } i.s.position.y = t * .5; i.s.scale.setScalar(1 - t * .9); requestAnimationFrame(f); }; f(); ui.aviso(colheita[i.tipo].texto, 4600);
  if (camp.itens.some(i => i.vivo)) return contar(); J.etapa = 'colheu'; J.alvo = null; await espera(1500); controle(false); premiar('memoria', 1); guardarCarta('plantas'); await ui.descoberta('Quem conhece as plantas cuida do grupo', [['plantas', cartas2.plantas]]); entrar('pescar'); controle(true);
}
async function irPescar() { controle(false); await olharPara(LUGARES.pesca.x, altura(LUGARES.pesca.x, LUGARES.pesca.z) - .5, LUGARES.pesca.z - 7, 600); await pescar($('#escavar')); premiar('memoria', 1); guardarCarta('arpao'); await ui.descoberta('Peixe para todos', [['arpao', cartas2.arpao]]); entrar('rastro'); controle(true); }
async function lerRastro() { await ui.falar('Caçador', rastro.falas); await escolherRastro(); premiar('memoria', 1); await ui.falar('Caçador', rastro.seguir); entrar('seguir'); await mostrarLuz(); controle(true); }
// três sinais ao longo do rastro; no último, a manada
let sinal = 0; const casaCacador = { x: CACADOR.position.x, z: CACADOR.position.z, r: CACADOR.rotation.y };
const porCacador = (x, z, giro) => { CACADOR.position.set(x, altura(x, z), z); CACADOR.rotation.y = giro; Object.assign(CACADOR.userData.ob, { x, z }); Object.assign(acaoDe.get(CACADOR), { x, z }); render.shadowMap.needsUpdate = true; };
function guiarRastro() { const [x, z] = RASTRO[sinal + 1], n = rastro.sinais.length; camp.apontar({ x, z }, 1.2); J.alvo = { x, z, h: 1.3, nome: 'Rastro' }; ui.objetivo('Siga o rastro da gazela', `Sinal ${sinal + 1} de ${n}: siga a luz`, m[2]); }
async function lerSinal() {
  controle(false); const [x, z] = RASTRO[sinal + 1], q = rastro.sinais[sinal];
  if (q.pergunta) {
    await olharPara(x, altura(x, z), z, 600); const fora = [], ordem = q.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false; lado(true);
    while (!ok) await ui.perguntar({ sobre: `Sinal ${sinal + 1}: ${q.nome}`, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), fora, dica: q.dica }, i => { ok = ordem[i] === q.certa; if (!ok) fora.push(i); return { certo: ok, titulo: ok ? 'É isso que o sinal conta.' : 'Leia de novo.', texto: ok ? q.explicacao : q.dica, botao: ok ? 'Seguir o rastro' : 'Tentar de novo' }; });
    lado(false); sinal++; if (sinal === rastro.sinais.length - 1) { const [a, b] = RASTRO[sinal + 1]; porCacador(a + 1.1, b + 1.7, Math.atan2(-35 - a, -9 - b)); } guiarRastro(); await mostrarLuz(); return controle(true);
  }
  J.alvo = null; camp.apontar(null); ui.objetivo(''); await voar(new T.Vector3(x - .4, altura(x, z) + 1.15, z), new T.Vector3(-35, altura(-35, -9) + .7, -8.6), 1.4); lente.alvo = .55; await espera(900); som.estrela();
  await ui.falar('Caçador', rastro.chegada); await ui.falar('Caçador', rastro.depois); lente.alvo = 0; guardarCarta('rastro'); await ui.descoberta('Quem lê rastros lê o território', [['rastro', cartas2.rastro]]);
  await escuro(rastro.volta, () => { sinal = 0; porCacador(casaCacador.x, casaCacador.z, casaCacador.r); Object.assign(jog, { x: 1.4, z: 4.8, yaw: .2, pit: -.08, vx: 0, vz: 0 }); J.camera = 'jogador'; mundo.definirHora(J.hora = 1.3); }); entrar('acender'); controle(true);
}
RASTRO.slice(1).forEach(([x, z], i) => acoes.push({ x, z, r: 2.6, prior: true, texto: i < 2 ? 'Ler o sinal' : 'Observar em silêncio', ativa: () => J.etapa === 'seguir' && sinal === i, fazer: lerSinal }));
async function irAcender() { controle(false); await olharPara(0, altura(0, 0) + .3, 0, 600); await acenderFogo($('#escavar')); acender(true); premiar('memoria', 1); await espera(1400); guardarCarta('fogo'); await ui.descoberta('O fogo reúne o grupo', [['fogo', cartas2.fogo]]); entrar('conta2'); controle(true); }

// ---------- etapa 3: o mesmo lugar em duas estações
async function verEstacoes() {
  await aproximar(); await dizer(falas2.estacoes); J.perto = false; lente.alvo = lente.ax = lente.ay = 0; ui.objetivo('');
  await escuro(['Na lembrança do ancião, a chuva volta.'], () => { mundo.definirHora(J.hora = J.horaAlvo = .85); jog.x = 5; jog.z = -8; fixarCamera(new T.Vector3(5, altura(5, -9) + 3.2, -9), new T.Vector3(1, -1.6, -34)); });
  const v = estacoes.visao; mudarClima(0, .35); await ui.falar('Ancião', [v[0]], true); mudarClima(.75, 1); await ui.falar('Ancião', [v[1]], true); mudarClima(1, .12); await ui.falar('Ancião', [v[2]], true); await espera(900);
  await ui.falar('Ancião', falas2.depoisDaChuva, true); await montarQuadro(); J.quadro = true;
  await escuro(['O dia nasceu. Ainda é tempo de seca.'], () => { mudarClima(0, 0, true); mundo.definirHora(J.hora = J.horaAlvo = .35); Object.assign(jog, { x: .6, z: -4.6, yaw: 2.7, pit: -.05, vx: 0, vz: 0 }); J.camera = 'jogador'; });
  const antes = J.territorio; await desafio(perguntasEstacao, 1, 1, 1); await concluir(3, 'mao', [['Território', J.territorio - antes], ['Quadro', 1]]); enquadrar('fala'); await dizer(falas2.mao); await afastar(); entrar('mao'); await mostrarLuz(); controle(true);
}

// ---------- etapa 4: a mão na pedra e o acampamento virtual
async function irPintar() {
  controle(false); const y = altura(rochedo.x, rochedo.z), [fx, fz] = rochedo.frente; await olharPara(rochedo.x, y + 1.15, rochedo.z, 700); J.corMao = await deixarMao($('#escavar')); pintarRochedo(); som.tambores();
  await voar(new T.Vector3(fx, y + 1.5, fz), new T.Vector3(rochedo.x, y + 1.1, rochedo.z), 1); await espera(1700); guardarCarta('mao'); premiar('codigo', 1); await ui.descoberta('A mão de vocês ficou na pedra', [['mao', cartas2.mao]]);
  Object.assign(jog, { x: fx, z: fz, vx: 0, vz: 0, pit: -.05, yaw: Math.atan2(fx - rochedo.x, fz - rochedo.z) }); J.camera = 'jogador'; entrar('montar'); controle(true);
}
const ids = ['abrigo', 'alimento', 'ferramentas', 'cultura'], RAIO = { abrigo: 2.1, alimento: 1.5, ferramentas: 1.4, cultura: 1.3 }, ALTO = { abrigo: 2.5, alimento: 1.8, ferramentas: 1.6, cultura: 2.2 }, SUGESTAO = { abrigo: [5.6, 5.6], alimento: [-4.6, 6.4], ferramentas: [5.6, -3.4], cultura: [-5.6, -2] };
const SIMBOLO = ['000001100000', '010001100010', '001000000100', '000011110000', '000113311000', '110133331011', '110133331011', '000113311000', '000011110000', '001000000100', '010001100010', '000001100000'], postos = {}, solidos = [];
const previa = new T.Group(), corPrevia = new T.MeshBasicMaterial({ color: '#9be08a', transparent: true, opacity: .5, depthWrite: false }); { const d = new T.Mesh(new T.CylinderGeometry(1, 1, .5, 36), corPrevia), a = new T.Mesh(new T.RingGeometry(1.12, 1.28, 40).rotateX(-Math.PI / 2), corPrevia); a.position.y = .2; previa.add(d, a); previa.visible = false; cena.add(previa); }
const lugar = { x: 0, z: 0, ok: false, por: 'bom', id: 'abrigo' }, raio = new T.Raycaster(), pt2 = new T.Vector2();
function julgar(id, x, z) {
  const d = Math.hypot(x, z), r = RAIO[id]; if (distRio(x, z) < 14.5) return 'rio'; if (d < r + (id === 'abrigo' ? 2.6 : 1.7)) return 'fogo'; if (d > 12) return 'longe';
  if (ids.some(i => i !== id && J.cena?.[i] && Math.hypot(J.cena[i].x - x, J.cena[i].z - z) < r + RAIO[i] + .3)) return 'perto'; return mundo.obstaculos.some(o => !solidos.includes(o) && Math.hypot(o.x - x, o.z - z) < o.r + r * .85) ? 'arvore' : 'bom';
}
function avaliar() { const { x, z, id } = lugar; lugar.por = julgar(id, x, z); lugar.ok = lugar.por === 'bom'; previa.position.set(x, altura(x, z) + .1, z); previa.scale.set(RAIO[id], 1, RAIO[id]); corPrevia.color.set(lugar.ok ? '#a6ec8c' : '#ff6a4a'); const a = $('#lugar-aviso'); a.textContent = avisos2[lugar.por]; a.classList.toggle('ruim', !lugar.ok); $('#construir').disabled = !lugar.ok; }
function apontar(e) { pt2.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); raio.setFromCamera(pt2, cam); const o = raio.ray.origin, d = raio.ray.direction; if (d.y > -.05) return; let y = 0, x, z; for (let i = 0; i < 6; i++) { const t = (y - o.y) / d.y; x = o.x + d.x * t; z = o.z + d.z * t; y = altura(x, z); } const r = Math.hypot(x, z); if (r > 15) { x *= 15 / r; z *= 15 / r; } lugar.x = x; lugar.z = z; avaliar(); }
// a sugestão inicial é o lugar livre mais perto do ponto previsto
function sugerir(id) { const [a, b] = SUGESTAO[id]; for (let r = 0; r < 9; r += .5) for (let i = 0; i < 16; i++) { const x = a + Math.cos(i * .393) * r, z = b + Math.sin(i * .393) * r; if (julgar(id, x, z) === 'bom') return { x, z }; } return { x: a, z: b }; }
function porObjeto(id) { const { x, z } = J.cena[id], o = postos[id] = criarObjeto(id, (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 })); o.position.set(x, altura(x, z) - .03, z); o.rotation.y = Math.atan2(-x, -z); cena.add(o); mundo.capinar(x, z, RAIO[id] + .3); const s = { x, z, r: RAIO[id] * (id === 'abrigo' ? .85 : .65) }; solidos.push(s); mundo.obstaculos.push(s); render.shadowMap.needsUpdate = true; return o; }
async function montarCena() {
  await dizer(falas2.montar); J.alvo = null; J.perto = false; lente.alvo = lente.ax = lente.ay = 0; ui.objetivo(''); J.cena = {}; J.legendas = {}; let ap = false; const alto = () => { const a = largo() ? 19 : 27; lente.ay = .13; return voar(new T.Vector3(0, a, a * .6), new T.Vector3(0, 0, largo() ? .8 : 1.5), 1.3); }; await alto(); $('#construir').textContent = 'Colocar aqui'; corPrevia.depthTest = false; previa.children.forEach(o => o.renderOrder = 3);
  for (const id of ids) {
    if (id !== ids[0]) await alto(); lugar.id = id; Object.assign(lugar, sugerir(id)); previa.visible = true; avaliar(); $('#obra h2').textContent = `${ids.indexOf(id) + 1} de 4. ${objetos[id].onde}`; $('#obra').hidden = false; ctl.aoTocar = (f, e) => { if (f === 'inicio') { ap = true; apontar(e); } else if (f === 'mover' && (ap || e.pointerType === 'mouse' && e.buttons)) apontar(e); else if (f === 'fim') ap = false; };
    await new Promise(ok => { $('#construir').onclick = () => { if (lugar.ok) ok(); }; }); ctl.aoTocar = null; $('#obra').hidden = true; previa.visible = false; const { x, z } = J.cena[id] = { x: +lugar.x.toFixed(2), z: +lugar.z.toFixed(2) }, o = porObjeto(id); som.bater(); const t0 = performance.now(), f = () => { const t = Math.min(1, (performance.now() - t0) / 420), k = t < 1 ? 1 - Math.cos(t * 9) * (1 - t) ** 2 : 1; o.scale.setScalar(Math.max(.05, k)); if (t < 1) requestAnimationFrame(f); else render.shadowMap.needsUpdate = true; }; f();
    // de perto, com o objeto de um lado e a legenda do outro
    const d = Math.hypot(x, z), y = altura(x, z), ang = Math.atan2(-x, -z) + .4, dist = { abrigo: 5.6, alimento: 3.7, ferramentas: 3, cultura: 3.6 }[id] * (largo() ? 1 : 1.25); lado(true); await voar(new T.Vector3(x + Math.sin(ang) * dist, y + 1.9, z + Math.cos(ang) * dist), new T.Vector3(x, y + (id === 'ferramentas' ? .45 : .95), z), 1.2); await legendar(id); lado(false);
  }
  await fotografarCena(); premiar('codigo', 1); await mostrarFoto(J); Object.assign(jog, { x: .6, z: -4.6, yaw: 2.7, pit: -.05, vx: 0, vz: 0 }); J.camera = 'jogador'; entrar('conta3'); controle(true);
}
async function legendar(id) {
  const o = objetos[id]; if (id === 'cultura') { const t = ui.escrever(o.escrever, o.nota, 110, { botao: 'Usar esta legenda', min: 12, modelo: o.modelo }); $('#painel').classList.add('ronda'); J.legendas[id] = await t; som.acerto(); return; }
  const fora = [], ordem = o.legendas.map((_, i) => i).sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre: `Legenda ${ids.indexOf(id) + 1} de 4: ${o.nome}`, pergunta: 'Qual legenda ajuda a compreender?', opcoes: ordem.map(i => o.legendas[i]), fora }, i => { const e = ordem[i]; ok = e === o.certa; if (ok) J.legendas[id] = o.legendas[e]; else fora.push(i); return { certo: ok, titulo: ok ? 'Boa legenda!' : 'Ainda não.', texto: o.retorno[e].replace(/^Boa legenda! /, ''), botao: ok ? 'Usar esta legenda' : 'Escolher outra' }; });
}
// escolhe o lado de onde os quatro objetos aparecem separados e sem nada na frente
async function fotografarCena() {
  const P = ids.map(id => J.cena[id]), cx = P.reduce((s, p) => s + p.x, 0) / 5, cz = P.reduce((s, p) => s + p.z, 0) / 5, R = Math.max(...P.map(p => Math.hypot(p.x - cx, p.z - cz))); let melhor = null;
  for (let i = 0; i < 24; i++) for (const q of [1.15, 1.35]) {
    const a = i / 24 * 6.283, d = R * q + 6.2, x = cx + Math.sin(a) * d, z = cz + Math.cos(a) * d; if (altura(x, z) > altura(cx, cz) + 3 || distRio(x, z) < 3) continue;
    const ang = P.map(p => { const g = Math.atan2(p.x - x, p.z - z) - Math.atan2(cx - x, cz - z); return Math.atan2(Math.sin(g), Math.cos(g)); }).sort((a, b) => a - b); let nota = Math.min(...ang.slice(1).map((v, k) => v - ang[k])) * 3; if (Math.max(...ang.map(Math.abs)) > .66) nota -= 2;
    for (const o of mundo.obstaculos) { if (solidos.includes(o) || o.r < .1) continue; const t = Math.max(0, Math.min(.8, ((o.x - x) * (cx - x) + (o.z - z) * (cz - z)) / (d * d))), k = Math.hypot(x + (cx - x) * t - o.x, z + (cz - z) * t - o.z); if (Math.hypot(o.x, o.z) > 6 && k < o.r + 1.6) nota -= .5; } nota += .25 * Math.cos(a - .5); if (!melhor || nota > melhor.nota) melhor = { nota, x, z };
  }
  const { x, z } = melhor; lente.alvo = lente.ax = lente.ay = 0; await voar(new T.Vector3(x, altura(x, z) + 3.6, z), new T.Vector3(cx, altura(cx, cz) + .7, cz), 1.6); const c = document.body; c.classList.add('clarao'); som.estrela(); await espera(120);
  const f = fotografar(1200, 620, 46, ids.map(id => new T.Vector3(J.cena[id].x, altura(J.cena[id].x, J.cena[id].z) + ALTO[id], J.cena[id].z))); J.foto = await comporFoto(f.imagem, f.onde, J.legendas, J.povo); await espera(500); c.classList.remove('clarao');
}

// ---------- etapa 5: o grupo parte e as marcas ficam
let restos = null;
function deixarLugar() {
  if (restos) return; if (!J.cena) J.cena = Object.fromEntries(ids.map(i => [i, { x: SUGESTAO[i][0], z: SUGESTAO[i][1] }])); restos = criarRestos(cena, J.cena); Object.values(postos).forEach(o => cena.remove(o)); solidos.forEach(o => o.r = 0); acender(false); camp.irParaColina(); const a = camp.anciao.position; Object.assign(ancAcao, { x: a.x, z: a.z });
  mudarClima(.3, .3, true); const c = LUGARES.colina; Object.assign(jog, { x: c.x, z: c.z, vx: 0, vz: 0, pit: -.12, yaw: Math.atan2(c.x, c.z), olhos: 1.56 }); J.camera = 'jogador'; render.shadowMap.needsUpdate = true;
}
async function partir() {
  await aproximar(); await dizer(falas2.partida); J.perto = false; lente.alvo = lente.ax = lente.ay = 0; ui.objetivo(''); J.alvo = null;
  await escuro(['O grupo recolheu o que podia carregar.', 'Do alto da colina, vocês olham para trás.'], () => { deixarLugar(); mundo.definirHora(J.hora = J.horaAlvo = HORA.partida); }); await espera(1200); const y = altura(0, 0);
  await voar(new T.Vector3(4.6, y + 3.6, 5.6), new T.Vector3(0, y, -.4), 3); await espera(700); await dizer(falas2.restos); const q = nossasMarcas; J.marca = await ui.escolher(q.pergunta, q.opcoes.map(o => o[0]), { sobre: q.sobre }); ui.fecharPainel(); som.estrela(); await verFuturo(q);
  J.marcaTexto = await ui.escrever(q.escrever, q.nota, 160, { botao: 'Deixar a nossa marca' }); salvar();
  const p = new T.Vector3(jog.x, altura(jog.x, jog.z) + 1.56, jog.z); await voar(p, new T.Vector3(0, y, 0), 2); const d = perguntaFinal; await aproximar(); await dizer(d.antes); await aproximar('pergunta'); const fora = [], ordem = d.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre: 'A última pergunta do ancião', pergunta: d.pergunta, opcoes: ordem.map(i => d.opcoes[i]), fora, dica: d.dica, contas: () => J.contas }, i => { ok = ordem[i] === d.certa; if (ok) { premiar('territorio', fora.length ? 1 : 2); J.contas.push(3); } else fora.push(i); return { certo: ok, titulo: reagir(ok), texto: ok ? d.explicacao : d.dica, botao: ok ? 'Continuar' : 'Tentar de novo' }; });
  enquadrar('fala'); await dizer(nomear(falas2.fim)); await afastar(); som.tambores(); entrar('fim'); await escuro(['Fim da Jornada 2: Nomadismo.', 'A paisagem guarda as marcas. Quem pergunta compreende.']); painelFinal();
}
// o tempo passa, e alguém do futuro encontra a marca escolhida
async function verFuturo(q) {
  const [fx, fz] = rochedo.frente, f = J.cena.ferramentas, r = Math.hypot(f.x, f.z), O = [{ x: rochedo.x, z: rochedo.z, de: [fx + (fx - rochedo.x) * .9, fz + (fz - rochedo.z) * .9], h: 1.1 }, { x: 0, z: 0, de: [3.4, 5.4], h: .2 }, { x: 10.35, z: -11, de: [9.3, -6.4], h: .2 }, { x: f.x, z: f.z, de: [f.x * (1 + 4.6 / r), f.z * (1 + 4.6 / r)], h: .2 }][J.marca];
  const ux = (O.de[0] - O.x) / Math.hypot(O.de[0] - O.x, O.de[1] - O.z), uz = (O.de[1] - O.z) / Math.hypot(O.de[0] - O.x, O.de[1] - O.z), px = O.x + ux * 4.4 - uz * 3.6, pz = O.z + uz * 4.4 + ux * 3.6;
  await voar(new T.Vector3(px, altura(px, pz) + 2.1, pz), new T.Vector3(O.x + ux * .5, altura(O.x, O.z) + Math.max(.6, O.h * .8), O.z + uz * .5), 1.8);
  const conta = ui.falar('O tempo passa', [q.tempo[0]]); if (!J.suave) for (const [h, k] of [[1.7, .9], [.7, .1], [1.7, .9]]) { mudarClima(k, 0); await horaPara(h, 1500); } mudarClima(.35, 0); await horaPara(.1, 1500); await conta;
  document.body.classList.add('memoria'); memoria.mostrar('futuro', { x: O.x, z: O.z, de: O.de }); som.estrela(); await ui.falar('Muito tempo depois', [q.tempo[1]]); await ui.falar(J.povo, [q.opcoes[J.marca][1]]); memoria.tirar(); document.body.classList.remove('memoria'); mudarClima(.3, .3); await horaPara(HORA.partida, 900);
}
function painelFinal() {
  ui.livre(c => {
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Jornada 2 concluída!', 'certo'), el('p', `${J.povo} sabe viver andando e sabe ler as marcas da paisagem.`), ui.trilha(6)); if (J.foto) c.append(el('h3', 'O acampamento virtual'), fotoNaTela(J), salvarFoto(J));
    c.append(el('h3', 'Quadro das estações'), quadro(), el('h3', 'A marca que vocês deixaram'), nossaMarca(J), ui.colar(J.contas), ui.selos(J.selos, true), el('p', `${J.selos.length} de 20 selos do projeto.`, 'nota'));
    const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, v]) => { const i = el('li'); i.append(el('b', v), el('span', n)); l.append(i); }); const q = el('ol', null, 'agora-que'); agora2.forEach(t => q.append(el('li', t))); c.append(l, el('h3', 'E agora?'), q);
    const b = el('button', 'Encerrar por hoje', 'cheio'), a = el('button', 'Passear pelo vale', 'vazio'); a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); c.append(b, a);
  });
}

// ---------- a cada quadro
const guiando = () => J.etapa === 'marcas' ? !!proximaMarca() : J.etapa === 'seguir';
M.aoQuadro = (dt, tempo) => { tempoCorre(dt); memoria.atualizar(dt, tempo); if (J.etapa === 'colher' && Math.floor(tempo * 2) !== Math.floor((tempo - dt) * 2)) proximo(); if (camp.farol.visible && J.camera !== 'jogador') camp.farol.visible = false; else if (guiando() && J.camera === 'jogador' && !camp.farol.visible && ctl.ativo) camp.farol.visible = true; };
M.aoAbrirDiario = async () => { controle(false); await diario2(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 2', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

mudarClima(0, 0, true); telaInicial({ n: 2, salvo: lerSalvo(), inicio: 'Chegar ao novo vale', retomar, comecar }); iniciarLaco();
window.jogo = { memoria, VISTA, lembrar, verFuturo, horaPara, J, jog, ctl, camp, lugar, render, mundo, avaliar, rochedo, LUGARES, CACADOR, cam, lente, clima, mudarClima, altura, fixarCamera, criarObjeto, nivel: fixarNivel };   // para testes
