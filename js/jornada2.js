// Roteiro da Jornada 2: Nomadismo. A dupla refaz as marcas, colhe, pesca e segue rastros; as falas são curtas e tocam enquanto ela joga.
import * as T from '../vendor/three.min.js';
import { altura, distRio } from './mundo.js';
import { criarPedra } from './gente.js';
import { criarParada, criarObjeto, criarRestos, LUGARES } from './parada.js';
import { pescar, acenderFogo, deixarMao, rochaPintada } from './oficios.js';
import { criarAves } from './aves.js';
import { lerMarca, quadroDaTrilha, animar } from './refazer.js';
import { criarRastros, chegarPerto, COMECO } from './rastros.js';
import { viverAsEstacoes } from './estacoes.js';
import { enquadrarFoto } from './foto.js';
import { buscarImagem } from './busca.js';
import { fazerCarga } from './carga.js';
import { circulos, barraDoTempo, gesto } from './nacena.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { som, definirChuva, definirFogo } from './som.js';
import { narrar } from './voz.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, golpear, olharPara, enquadrar, aproximar, afastar, controle, premiar, guardarCarta, escuro, abrirSom, desafio, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas2, missoes2, abertura2, falas2, sede, marcas, paisagens, colheita, pesca2, rastro, perguntasHistoria, estacoes, objetos, avisos2, foto2, busca2, carga2, nossasMarcas, perguntaFinal, agora2 } from './conteudo2.js';
import { criarMemoria } from './memoria.js';
import { sonhar, ligarSonhos, montarLegenda, comporFoto, fotoNaTela, salvarFoto, mostrarFoto, diario2 } from './paineis2.js';
import { lerSave, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas2;
Object.assign(J, { lidas: [], quadro: false, corMao: null, cena: null, legendas: {}, foto: null, marca: null, marcaTexto: '', colhido: 0 });
const camp = M.camp = criarParada(cena, mundo), memoria = criarMemoria(cena, camp), rastros = criarRastros(), rochedo = criarPedra(cena, mundo, LUGARES.rocha.x, LUGARES.rocha.z, [0, 0]);
const pintarRochedo = () => rochedo.pintar((c, t) => rochaPintada(c, t, J.corMao)); pintarRochedo();
const BEBER = { x: 11, z: -16.9 }, ANC = { x: -.75, z: -2.35, h: 1.35 }, CACADOR = camp.gente.find(g => g.userData.nome === 'Caçador'), aves = criarAves(cena, { x: BEBER.x + .6, z: BEBER.z - 3 });
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const nomear = l => [].concat(l).map(t => t.replaceAll('{povo}', J.povo));
// uma fala curta, em voz alta, sem parar o jogo
const contar = (linhas, quem = 'Ancião') => ui.legenda(quem, nomear(linhas));
// cada conta do colar é um saber: três de História, três de Geografia e duas de Inclusão Digital
const LIMITE = [3, 3, 2], ganhar = d => { if (J.contas.filter(x => x === d).length < LIMITE[d]) { J.contas.push(d); som.conta(); } };

// ---------- estação do ano: muda aos poucos. "cheia" levanta o rio além da margem
const VERDE = new T.Color('#5f9438'), clima = { k: 0, f: 0, ak: 0, af: 0, cheia: 0, usado: '' };
const mudarClima = (k, f, ja = false) => { clima.ak = k; clima.af = f; if (ja) { clima.k = k; clima.f = f; } };
function tempoCorre(dt) { for (const [a, b, v] of [['k', 'ak', .3], ['f', 'af', .45]]) clima[a] += Math.sign(clima[b] - clima[a]) * Math.min(Math.abs(clima[b] - clima[a]), dt * v); const u = `${clima.k.toFixed(3)} ${clima.f.toFixed(3)} ${clima.cheia.toFixed(3)}`; if (u !== clima.usado) { clima.usado = u; mundo.estacao(clima.k, clima.f); mundo.rio.position.y += clima.cheia * .62; mundo.chao.material.userData.relva.value.lerp(VERDE, clima.k * .8); definirChuva(clima.f); } }

// ---------- conversas livres e ações no cenário
camp.gente.forEach(g => { if (g === camp.anciao || g === CACADOR) return; acoes.push({ x: g.position.x, z: g.position.z, r: 2.5, texto: 'Conversar', ativa: () => g.visible && J.etapa !== 'sede', fazer: () => conversar(g) }); });
const conversar = g => { J.conversa = g; contar(falas2.outros[g.userData.nome], g.userData.nome).then(() => { if (J.conversa === g) J.conversa = null; }); };
const ancAcao = { x: ANC.x, z: ANC.z, r: 2.9, texto: 'Falar com o ancião', prior: () => ['conta1', 'estacoes', 'montar', 'busca', 'partida'].includes(J.etapa), ativa: () => J.etapa !== 'sede' && J.etapa !== 'titulo', fazer: falarAnciao }; acoes.push(ancAcao);
acoes.push({ x: CACADOR.position.x, z: CACADOR.position.z, r: 3, prior: () => J.etapa === 'rastro', texto: () => J.etapa === 'rastro' ? 'Ver os rastros' : 'Conversar', ativa: () => CACADOR.visible && J.etapa !== 'sede' && J.etapa !== 'seguindo', fazer: () => J.etapa === 'rastro' ? seguirRastro() : conversar(CACADOR) });
acoes.push({ ...BEBER, r: 3.6, prior: true, texto: sede.ajoelhar, ativa: () => J.etapa === 'sede', fazer: beber });
camp.obs.forEach(o => acoes.push({ x: o.x, z: o.z, r: o.r, prior: true, texto: 'Ler a marca', ativa: () => J.etapa === 'marcas' && !lendo && proximaMarca() === o, fazer: () => ler(o) }));
camp.itens.forEach(i => acoes.push({ x: i.x, z: i.z, r: 2.4, prior: true, texto: colheita[i.tipo].acao, ativa: () => i.vivo && J.etapa === 'colher', fazer: () => colher(i) }));
acoes.push({ ...LUGARES.pesca, r: 3.4, prior: true, texto: 'Pescar', ativa: () => J.etapa === 'pescar', fazer: irPescar });
acoes.push({ x: 0, z: 0, r: 2.7, prior: true, texto: 'Acender o fogo', ativa: () => J.etapa === 'acender', fazer: irAcender });
acoes.push({ x: rochedo.x, z: rochedo.z, r: 4, prior: true, texto: 'Deixar a mão na pedra', ativa: () => J.etapa === 'mao', fazer: irPintar });

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-2', DA_1 = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque'], GUARDAR = [...DA_1, 'contas', 'lidas', 'quadro', 'corMao', 'cena', 'legendas', 'foto', 'marca', 'marcaTexto'];
const ORDEM = ['marcas', 'conta1', 'colher', 'pescar', 'rastro', 'acender', 'estacoes', 'mao', 'montar', 'busca', 'partida', 'fim'];   // pontos em que o progresso é salvo
// quem parou em uma versão anterior continua do ponto mais próximo
const DE_ANTES = { seguir: 'rastro', conta2: 'estacoes', conta3: 'busca' };
const lerSalvo = () => { const s = lerSave(2); if (!s) return null; s.etapa = DE_ANTES[s.etapa] || s.etapa; return ORDEM.includes(s.etapa) ? s : null; };
function salvar() { const d = { v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) }; for (const x of [d, { ...d, foto: null }]) try { localStorage.setItem(CHAVE, JSON.stringify(x)); return true; } catch {} return false; }
const m = [, 'Etapa 1 de 5: Geografia', 'Etapa 2 de 5: História', 'Etapa 3 de 5: Geografia', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Encerramento'];
const PASSO = { sede: 1, marcas: 1, conta1: 1, colher: 2, pescar: 2, rastro: 2, seguindo: 2, acender: 2, estacoes: 3, mao: 4, montar: 4, busca: 4, partida: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { marcas: .5, conta1: .62, colher: .72, pescar: .85, rastro: .95, acender: 1.5, estacoes: 1.6, mao: .45, montar: .7, busca: .8, partida: 1.05, fim: 1.1 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  marcas() { const o = proximaMarca(); J.alvo = { x: o.x, z: o.z, h: o.h + .5 }; ui.objetivo(`Leiam ${marcas[o.id].alvo}`, `Marca ${J.lidas.length + 1} de 3`, m[1]); anunciar(1); },
  conta1() { J.alvo = ANC; ui.objetivo('Vejam os sonhos do ancião', '', m[1]); },
  colher() { camp.itens.forEach(i => { i.vivo = true; i.s.visible = true; }); J.colhido = 0; contagem(); anunciar(2); depois('colher', verDeCima); },
  pescar() { J.alvo = { ...LUGARES.pesca, h: 1.2 }; ui.objetivo('Pesquem na parte rasa do rio', '', m[2]); },
  rastro() { J.alvo = { x: CACADOR.position.x, z: CACADOR.position.z, h: 1.9 }; ui.objetivo('Encontrem o caçador', '', m[2]); rastros.trazer(); },
  acender() { J.alvo = { x: 0, z: 0, h: .8 }; ui.objetivo('Acendam o fogo do acampamento', 'A noite está chegando', m[2]); },
  estacoes() { J.alvo = ANC; ui.objetivo('Falem com o ancião', '', m[3]); anunciar(3); },
  mao() { J.alvo = { x: rochedo.x, z: rochedo.z, h: 2.6 }; ui.objetivo('Vão até a rocha pintada', '', m[4]); anunciar(4); },
  montar() { J.alvo = ANC; ui.objetivo('Montem o acampamento virtual', 'Falem com o ancião', m[4]); },
  busca() { J.alvo = ANC; ui.objetivo('Procurem uma imagem', 'Falem com o ancião', m[4]); },
  partida() { J.alvo = ANC; ui.objetivo('Preparem a partida', 'Falem com o ancião', m[5]); anunciar(5); },
  fim() { J.alvo = null; ui.objetivo('Jornada 2 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
// o nome da etapa aparece depois da comemoração da anterior; então alguém fala
let festa = Promise.resolve(), avisada = 0;
const anunciar = n => { if (avisada === n) return; avisada = n; festa.then(() => espera(150)).then(() => { if (passo() === n) ui.missao(n, missoes2[n]); }); };
const depois = (etapa, f) => festa.then(() => espera(900)).then(() => { if (J.etapa === etapa && ctl.ativo) f(); });
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
// avança e salva antes de comemorar, para nada se perder se a página for fechada
async function concluir(n, proxima, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await (festa = ui.etapaFeita(n, missoes2[n].nome, { contas: J.contas, selos: novos, salvo: ok })); }
const acender = v => { camp.fogueira.mostrar(v); definirFogo(v); };
acender(false); camp.obs.forEach(o => o.crescer(1));

// ---------- começo: a água acabou, e as aves mostram onde há mais
let folego = 0, semRumo = 0, lendo = false;
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(1); if (a) DA_1.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura2, () => { $('#titulo').hidden = true; const c = LUGARES.colina; Object.assign(jog, { x: c.x, z: c.z, yaw: Math.atan2(c.x - BEBER.x, c.z - BEBER.z) + .3, pit: .1, olhos: 1.56 }); J.camera = 'jogador'; mundo.definirHora(J.hora = .3); J.horaAlvo = .42; ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; aves.mostrar(true); });
  J.etapa = 'sede'; folego = .5; semRumo = 0; $('#hud').hidden = false; controle(true); ui.passo(1); ui.objetivo(sede.objetivo, '', sede.etapa); contar(falas2.sede); ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000);
  if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6800);
}
async function beber() {
  controle(false); J.alvo = null; ui.objetivo(''); ui.calarLegenda(); J.etapa = 'bebendo'; J.sentado = true; document.body.classList.add('agindo'); await olharPara(jog.x - .4, -1, jog.z - 3.4, 700); let n = 0;
  await new Promise(ok => { const b = gesto(sede.botao, () => { if (n > 2) return; n++; som.agua(); golpear(); const de = folego, ate = n > 2 ? 1 : folego + .22; animar(420, t => { folego = de + (ate - de) * t; ui.medidor(sede.nome, folego, 'cena'); }); if (n > 2) { b.fim(); setTimeout(ok, 800); } }); });
  document.body.classList.remove('agindo'); ui.medidor(''); som.acerto(); aves.embora(); som.asas(); J.sentado = false; if (!J.povo) { contar(falas2.semNome); await espera(1600); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; }
  const o = proximaMarca(); olharPara(o.x, altura(o.x, o.z) + .6, o.z, 1100); await contar(falas2.bebeu); entrar('marcas'); controle(true);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); const etapa = J.salva = s.etapa, ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; Object.assign(jog, { x: 1.2, z: 5, yaw: .15, pit: -.06, olhos: 1.56 }); pintarRochedo(); if (ja('pescar')) camp.itens.forEach(i => i.s.visible = false);
    acender(etapa === 'estacoes'); if (J.cena && ja('busca')) ids.forEach(porObjeto); if (etapa === 'fim') deixarLugar(); mundo.definirHora(J.hora = J.horaAlvo = HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; controle(true); entrar(etapa); const lembra = { marcas: [falas2.bebeu.slice(-1)], pescar: [falas2.pesca, 'Menino'], acender: [falas2.noite, 'Menina'], mao: [falas2.mao] }[etapa]; if (lembra) contar(...lembra); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}
async function falarAnciao() {
  const f = { conta1: verSonhos, estacoes: verEstacoes, montar: montarCena, busca: procurar, partida: partir }[J.etapa]; if (f) { controle(false); return f(); }
  J.conversa = camp.anciao; await contar(falas2.dicas[J.etapa] || falas2.dicas.fim); if (J.conversa === camp.anciao) J.conversa = null;
}

// ---------- etapa 1: ver, como e por quê
const SEQUENCIA = ['conchas', 'trilha', 'fogueira'], proximaMarca = () => camp.obs.find(o => o.id === SEQUENCIA.find(i => !J.lidas.includes(i)));
async function horaPara(v, ms) { if (J.suave || !ms) return mundo.definirHora(J.hora = J.horaAlvo = v); const a = J.hora, t0 = performance.now(); J.horaAlvo = v; await new Promise(ok => { const f = () => { const t = Math.min(1, (performance.now() - t0) / ms); mundo.definirHora(J.hora = a + (v - a) * t * t * (3 - 2 * t)); t < 1 ? requestAnimationFrame(f) : ok(); }; f(); }); }
const voltarAoJogo = async () => { const p = new T.Vector3(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(new T.Vector3(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), .7); J.camera = 'jogador'; };
async function ler(o) {
  lendo = true; await lerMarca(o, marcas[o.id], { contar, memoria, hora: J.hora }); lendo = false; await voltarAoJogo(); J.lidas.push(o.id); som.colher(); premiar('territorio', 2); if (J.lidas.length < 3) ganhar(1); entrar(proximaMarca() ? 'marcas' : 'conta1'); controle(true); if (J.etapa === 'conta1') contar(falas2.dicas.conta1);
}
async function verSonhos() {
  await aproximar(); await contar(falas2.sonhos); let n = 0; for (const p of paisagens) await sonhar(p, ++n); premiar('territorio', await ligarSonhos() ? 1 : 2); guardarCarta('olhar'); enquadrar('fala'); await contar(falas2.olhar); await afastar(); concluir(1, 'colher'); entrar('colher'); controle(true);
}

// ---------- etapa 2: viver do que a terra dá
const ICONE = { fruto: '<g fill="#e8492e"><circle cx="17" cy="27" r="8"/><circle cx="31" cy="27" r="8"/><circle cx="24" cy="17" r="8"/></g>', raiz: '<path d="M24 14q13 4 9 16-5 10-9 13-4-3-9-13-4-12 9-16z" fill="#d99a52"/><path d="M24 15q-1-8-7-10M24 15q1-8 8-9" fill="none" stroke="#b7e08a" stroke-width="4" stroke-linecap="round"/>', folha: '<path d="M10 38Q8 12 38 9q3 29-28 29z" fill="#9bd46a"/><path d="M12 37L31 17" stroke="#3d6b2a" stroke-width="3" stroke-linecap="round"/>' };
let procura = 0, ajudou = false;
function contagem() { ui.objetivo('Colham alimentos e plantas', `${J.colhido} de ${camp.itens.length}`, m[2]); J.alvo = null; procura = 0; }
const maisPerto = () => camp.itens.filter(i => i.vivo).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0];
// do alto, os cinco lugares aparecem por um instante: depois, a dupla anda de memória
// a menor altura de onde todos os pontos cabem na tela, sem nenhum círculo ser empurrado para longe do lugar verdadeiro
function deCima(P) {
  const c = cam.clone(), v = new T.Vector3(), w = innerWidth, h = innerHeight, x = (Math.min(...P.map(p => p.x)) + Math.max(...P.map(p => p.x))) / 2, de = new T.Vector3(), para = new T.Vector3(); c.clearViewOffset(); c.fov = lente.base; c.updateProjectionMatrix();
  for (let a = 18; a < 80; a += 2) for (let z = -4; z < 12; z++) { c.position.copy(de.set(x, a, z + a * .5)); c.lookAt(para.set(x, 0, z)); c.updateMatrixWorld(); if (P.every(p => { v.copy(p).project(c); const X = (v.x * .5 + .5) * w, Y = (.5 - v.y * .5) * h; return X > 58 && X < w - 58 && Y > 96 && Y < h - 68; })) return [de, para]; }
  return [de, para];
}
async function verDeCima() {
  controle(false); document.body.classList.add('agindo'); const P = camp.itens.map(i => new T.Vector3(i.x, altura(i.x, i.z) + .2, i.z)); await voar(...deCima(P), 1.5); const C = circulos(camp.itens.map((i, n) => ({ id: String(n), p: P[n].toArray(), icone: `<svg viewBox="0 0 48 48" aria-hidden="true">${ICONE[i.tipo]}</svg>`, rotulo: colheita[i.tipo].nome, aberto: true })), () => {}, 66); C.travar(true); await contar(falas2.mapa, 'Mãe'); await espera(1600); C.fim(); ui.calarLegenda(); document.body.classList.remove('agindo'); await voltarAoJogo(); procura = 0; controle(true); contar(falas2.semSeta, 'Mãe');
}
const disse = new Set();
async function colher(i) {
  i.vivo = false; golpear(); som.colher(); J.colhido++; const y = i.s.position.y; animar(320, t => { i.s.position.y = y + t * .5; i.s.scale.setScalar(Math.max(.01, 1 - t * .9)); }).then(() => { i.s.visible = false; i.s.scale.setScalar(1); i.s.position.y = y; render.shadowMap.needsUpdate = true; }); contagem();
  if (maisPerto()) { if (!disse.has(i.tipo)) { disse.add(i.tipo); contar(colheita[i.tipo].texto, 'Mãe'); } return; }
  premiar('memoria', ajudou ? 1 : 2); guardarCarta('plantas'); entrar('pescar'); await contar(falas2.lembrou, 'Mãe'); if (J.etapa === 'pescar' && ctl.ativo) contar(falas2.pesca, 'Menino');
}
async function irPescar() {
  controle(false); ui.calarLegenda(); await olharPara(LUGARES.pesca.x, altura(LUGARES.pesca.x, LUGARES.pesca.z) - .5, LUGARES.pesca.z - 7, 600); document.body.classList.add('agindo'); await pescar($('#escavar'), pesca2, t => narrar(t, { anciao: true })); document.body.classList.remove('agindo'); premiar('memoria', 1); ganhar(0); guardarCarta('arpao'); entrar('rastro'); controle(true); contar(falas2.dicas.rastro);
}
async function seguirRastro() {
  const falar = l => contar(l, 'Caçador'); J.etapa = 'seguindo'; J.alvo = null; ui.objetivo('Sigam o casco partido em dois', '', m[2]); Object.assign(jog, { vx: 0, vz: 0 }); const fim = rastros.seguir(rastro, falar); olharPara(COMECO.x - 5, altura(COMECO.x - 5, COMECO.z) + .2, COMECO.z - .2, 900); falar(rastro.falas); await fim;
  ui.calarLegenda(); await chegarPerto(rastros, rastro, falar); som.estrela(); await falar(rastro.depois); lente.alvo = 0; premiar('memoria', 2); ganhar(0); guardarCarta('rastro');
  await escuro(rastro.volta, () => { Object.assign(jog, { x: 1.4, z: 4.8, yaw: .2, pit: -.08, vx: 0, vz: 0 }); J.camera = 'jogador'; mundo.definirHora(J.hora = 1.3); }); entrar('acender'); controle(true); contar(falas2.noite, 'Menina');
}
async function irAcender() {
  controle(false); ui.calarLegenda(); await olharPara(0, altura(0, 0) + .3, 0, 600); document.body.classList.add('agindo'); await acenderFogo($('#escavar')); document.body.classList.remove('agindo'); acender(true); som.lenha(); premiar('memoria', 1); guardarCarta('fogo'); await contar(falas2.fogo); await desafio(perguntasHistoria, 1, 1, 0); await afastar(); await concluir(2, 'estacoes', ['alimentacao', 'saude']); entrar('estacoes'); return verEstacoes();
}

// ---------- etapa 3: o mesmo lugar em duas estações
async function verEstacoes() {
  controle(false); J.perto = false; J.alvo = null; ui.objetivo(''); lente.alvo = lente.ax = lente.ay = 0; await escuro(['A noite passou.'], () => { acender(false); mundo.definirHora(J.hora = J.horaAlvo = .55); mudarClima(0, 0, true); fixarCamera(new T.Vector3(jog.x, altura(jog.x, jog.z) + 6, jog.z), new T.Vector3(2, 0, -14)); });
  const erros = await viverAsEstacoes({ textos: estacoes, falas: falas2, contar, clima: { mudar: mudarClima, cheia: v => { clima.cheia = v; } } }); J.quadro = true; premiar('territorio', erros ? 1 : 2); ganhar(1);
  await escuro(['Ainda é tempo de seca. O grupo fica mais um pouco.'], () => { clima.cheia = 0; mudarClima(0, 0, true); mundo.definirHora(J.hora = J.horaAlvo = .42); Object.assign(jog, { x: -2.4, z: 3.6, yaw: Math.atan2(-2.4 - rochedo.x, 3.6 - rochedo.z), pit: -.04, vx: 0, vz: 0 }); J.camera = 'jogador'; });
  concluir(3, 'mao'); entrar('mao'); controle(true); depois('mao', () => contar(falas2.mao));
}

// ---------- etapa 4: a mão na pedra, o acampamento virtual e a busca de imagem
async function irPintar() {
  controle(false); ui.calarLegenda(); const y = altura(rochedo.x, rochedo.z), [fx, fz] = rochedo.frente; await olharPara(rochedo.x, y + 1.15, rochedo.z, 700); document.body.classList.add('agindo'); J.corMao = await deixarMao($('#escavar')); document.body.classList.remove('agindo'); pintarRochedo(); som.tambores();
  await voar(new T.Vector3(fx, y + 1.5, fz), new T.Vector3(rochedo.x, y + 1.1, rochedo.z), 1); guardarCarta('mao'); premiar('codigo', 1); entrar('montar'); await contar(falas2.outros.Menina, 'Menina'); Object.assign(jog, { x: fx, z: fz, vx: 0, vz: 0, pit: -.05, yaw: Math.atan2(fx - rochedo.x, fz - rochedo.z) }); return montarCena();
}
const ids = ['abrigo', 'alimento', 'ferramentas', 'cultura'], RAIO = { abrigo: 2.1, alimento: 1.5, ferramentas: 1.4, cultura: 1.3 }, ALTO = { abrigo: 2.5, alimento: 1.8, ferramentas: 1.6, cultura: 2.2 }, SUGESTAO = { abrigo: [5.6, 5.6], alimento: [-4.6, 6.4], ferramentas: [5.6, -3.4], cultura: [-5.6, -2] };
const postos = {}, solidos = [];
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
  contar(falas2.montar); J.alvo = null; J.perto = false; lente.alvo = lente.ax = lente.ay = 0; ui.objetivo(''); J.cena = {}; J.legendas = {}; let ap = false; const alto = () => { const a = largo() ? 19 : 27; lente.ay = .13; return voar(new T.Vector3(0, a, a * .6), new T.Vector3(0, 0, largo() ? .8 : 1.5), 1.3); }; await alto(); $('#construir').textContent = 'Colocar aqui'; corPrevia.depthTest = false; previa.children.forEach(o => o.renderOrder = 3);
  for (const id of ids) {
    if (id !== ids[0]) await alto(); lugar.id = id; Object.assign(lugar, sugerir(id)); previa.visible = true; avaliar(); $('#obra h2').textContent = `${ids.indexOf(id) + 1} de 4. ${objetos[id].onde}`; $('#obra').hidden = false; ctl.aoTocar = (f, e) => { if (f === 'inicio') { ap = true; apontar(e); } else if (f === 'mover' && (ap || e.pointerType === 'mouse' && e.buttons)) apontar(e); else if (f === 'fim') ap = false; };
    await new Promise(ok => { $('#construir').onclick = () => { if (lugar.ok) ok(); }; }); ctl.aoTocar = null; $('#obra').hidden = true; previa.visible = false; const { x, z } = J.cena[id] = { x: +lugar.x.toFixed(2), z: +lugar.z.toFixed(2) }, o = porObjeto(id); som.bater(); animar(420, t => { o.scale.setScalar(Math.max(.05, t < 1 ? 1 - Math.cos(t * 9) * (1 - t) ** 2 : 1)); if (t === 1) render.shadowMap.needsUpdate = true; });
    // de perto, com o objeto de um lado e a legenda do outro
    const d = Math.hypot(x, z), y = altura(x, z), ang = Math.atan2(-x, -z) + .4, dist = { abrigo: 5.6, alimento: 3.7, ferramentas: 3, cultura: 3.6 }[id] * (largo() ? 1 : 1.25); lado(true); await voar(new T.Vector3(x + Math.sin(ang) * dist, y + 1.9, z + Math.cos(ang) * dist), new T.Vector3(x, y + (id === 'ferramentas' ? .45 : .95), z), 1.2); J.legendas[id] = id === 'cultura' ? await escreverLegenda() : await montarLegenda(id, ids.indexOf(id) + 1); lado(false);
  }
  await fotografarCena(); premiar('codigo', 1); ganhar(2); J.salva = 'busca'; salvar(); await mostrarFoto(J); Object.assign(jog, { x: .6, z: -4.6, yaw: 2.7, pit: -.05, vx: 0, vz: 0 }); entrar('busca'); return procurar();
}
async function escreverLegenda() { const o = objetos.cultura, t = ui.escrever(o.escrever, o.nota, 110, { botao: 'Usar esta legenda', min: 12, modelo: o.modelo }); $('#painel').classList.add('ronda'); const r = await t; som.acerto(); return r; }
// a dupla gira em volta da cena; o giro começa ao lado do ponto de onde os quatro objetos aparecem melhor
const meio = () => { const P = ids.map(id => J.cena[id]); return { P, cx: P.reduce((s, p) => s + p.x, 0) / 5, cz: P.reduce((s, p) => s + p.z, 0) / 5 }; };
function melhorAngulo() {
  const { P, cx, cz } = meio(), R = Math.max(...P.map(p => Math.hypot(p.x - cx, p.z - cz))); let melhor = null;
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * 6.283, d = R * 1.35 + 6.2, x = cx + Math.sin(a) * d, z = cz + Math.cos(a) * d; if (altura(x, z) > altura(cx, cz) + 3 || distRio(x, z) < 3) continue;
    const ang = P.map(p => { const g = Math.atan2(p.x - x, p.z - z) - Math.atan2(cx - x, cz - z); return Math.atan2(Math.sin(g), Math.cos(g)); }).sort((a, b) => a - b); let nota = Math.min(...ang.slice(1).map((v, k) => v - ang[k])) * 3; if (Math.max(...ang.map(Math.abs)) > .66) nota -= 2;
    for (const o of mundo.obstaculos) { if (solidos.includes(o) || o.r < .1) continue; const t = Math.max(0, Math.min(.8, ((o.x - x) * (cx - x) + (o.z - z) * (cz - z)) / (d * d))), k = Math.hypot(x + (cx - x) * t - o.x, z + (cz - z) * t - o.z); if (Math.hypot(o.x, o.z) > 6 && k < o.r + 1.6) nota -= .5; } nota += .25 * Math.cos(a - .5); if (!melhor || nota > melhor.nota) melhor = { nota, a };
  } return melhor?.a ?? 0;
}
async function fotografarCena() {
  const pontos = ids.map(id => { const { x, z } = J.cena[id]; return new T.Vector3(x, altura(x, z) + ALTO[id], z); }); lente.alvo = lente.ax = lente.ay = 0; lente.x = lente.y = 0; lente.suja = true; document.body.classList.add('agindo'); contar(falas2.foto); const abre = await enquadrarFoto({ pontos, textos: foto2, inicio: melhorAngulo() + 1.9 }); const c = document.body; c.classList.add('clarao'); c.classList.remove('agindo'); som.estrela(); await espera(120);
  const f = fotografar(1200, 620, abre, pontos); mundo.abrirVista(); J.foto = await comporFoto(f.imagem, f.onde, J.legendas, J.povo); await espera(500); c.classList.remove('clarao');
}
async function procurar() {
  J.alvo = null; ui.objetivo(''); await aproximar(); await contar(falas2.busca); await buscarImagem(busca2); premiar('codigo', 2); ganhar(2); enquadrar('fala'); await contar(falas2.buscou); await afastar(); await concluir(4, 'partida', ['tecnologia', 'cultura']); entrar('partida'); return partir();
}

// ---------- etapa 5: o grupo parte e as marcas ficam
let restos = null;
function deixarLugar() {
  if (restos) return; if (!J.cena) J.cena = Object.fromEntries(ids.map(i => [i, { x: SUGESTAO[i][0], z: SUGESTAO[i][1] }])); restos = criarRestos(cena, J.cena); Object.values(postos).forEach(o => cena.remove(o)); solidos.forEach(o => o.r = 0); acender(false); camp.irParaColina(); const a = camp.anciao.position; Object.assign(ancAcao, { x: a.x, z: a.z });
  mudarClima(.3, .3, true); const c = LUGARES.colina; Object.assign(jog, { x: c.x, z: c.z, vx: 0, vz: 0, pit: -.12, yaw: Math.atan2(c.x, c.z), olhos: 1.56 }); J.camera = 'jogador'; render.shadowMap.needsUpdate = true;
}
const desenho = d => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`, DESENHO = ['<path d="M14 44V26l-6-8q0-4 4-3l5 6V8q3-4 5 0v11V5q3-4 5 0v14V8q3-3 5 0v14l2-9q4-2 5 2l-3 16q-2 9-6 13z" fill="#ef8a5c"/>', '<g fill="#b9ada0"><circle cx="10" cy="32" r="6"/><circle cx="38" cy="32" r="6"/><circle cx="17" cy="39" r="6"/><circle cx="31" cy="39" r="6"/></g><path d="M24 8q10 11 7 19-3 7-7 7t-7-7q-1-6 4-9 0-5 3-10z" fill="#f2903a"/>', '<path d="M10 45Q8 30 24 25T34 4" fill="none" stroke="#e3c08a" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 13"/>', '<path d="M22 5q14 12 13 26-3 13-12 13T10 30Q11 14 22 5z" fill="#b9ada0"/><path d="M22 6l-6 18 9 6 8-8M16 24l-4 9M25 30l-1 13" fill="none" stroke="#5f554d" stroke-width="2.5"/>'].map(desenho);
// as quatro marcas da dupla: a mão na rocha, a cinza, o caminho e as lascas. "de" é de onde o futuro chega
const MARCAS_NOSSAS = () => { const [fx, fz] = rochedo.frente, f = J.cena.ferramentas, r = Math.hypot(f.x, f.z); return [{ x: rochedo.x, z: rochedo.z, de: [fx + (fx - rochedo.x) * .9, fz + (fz - rochedo.z) * .9], h: 1.1 }, { x: 0, z: 0, de: [3.4, 5.4], h: .2 }, { x: 10.35, z: -11, de: [9.3, -6.4], h: .2 }, { x: f.x, z: f.z, de: [f.x * (1 + 4.6 / r), f.z * (1 + 4.6 / r)], h: .2 }]; };
async function partir() {
  controle(false); await aproximar(); await contar(falas2.partida); J.perto = false; lente.alvo = lente.ax = lente.ay = 0; ui.objetivo(''); J.alvo = null; await fazerCarga(carga2); await contar(falas2.cabeca);
  await escuro(['O grupo sobe a colina.'], () => { deixarLugar(); mundo.definirHora(J.hora = J.horaAlvo = HORA.partida); }); const L = MARCAS_NOSSAS(), v = largo() ? [new T.Vector3(3, 15, 17), new T.Vector3(1, 0, -3)] : [new T.Vector3(1, 28, 24), new T.Vector3(.5, 0, -3)]; await voar(...v, 2.2); contar(falas2.restos);
  J.marca = await new Promise(ok => { const C = circulos(L.map((o, i) => ({ id: String(i), p: [o.x, altura(o.x, o.z) + o.h, o.z], rotulo: nossasMarcas.curtos[i], aberto: true, icone: DESENHO[i] })), id => { C.fim(); som.estrela(); ok(+id); }); }); await verFuturo(L[J.marca]);
  J.marcaTexto = await ui.escrever(nossasMarcas.escrever, nossasMarcas.nota, 160, { botao: 'Deixar a nossa marca' }); salvar(); const d = perguntaFinal; await aproximar(); await contar(d.antes); await aproximar('pergunta'); const fora = [], ordem = d.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre: 'A última pergunta do ancião', pergunta: d.pergunta, opcoes: ordem.map(i => d.opcoes[i]), fora, dica: d.dica, contas: () => J.contas }, i => { ok = ordem[i] === d.certa; if (ok) { premiar('territorio', fora.length ? 1 : 2); LIMITE.forEach((n, d) => { while (J.contas.filter(x => x === d).length < n) J.contas.push(d); }); if (!J.contas.includes(3)) J.contas.push(3); } else fora.push(i); return { certo: ok, titulo: reagir(ok), texto: ok ? d.explicacao : d.dica, botao: ok ? 'Continuar' : 'Tentar de novo' }; });
  enquadrar('fala'); await contar(falas2.fim); await afastar(); som.tambores(); entrar('fim'); await escuro([`${J.povo} sabe ler as marcas da paisagem.`]); painelFinal();
}
// a dupla arrasta o tempo, e alguém do futuro encontra a marca escolhida
async function verFuturo(O) {
  const r = Math.hypot(O.de[0] - O.x, O.de[1] - O.z), ux = (O.de[0] - O.x) / r, uz = (O.de[1] - O.z) / r, px = O.x + ux * 4.4 - uz * 3.6, pz = O.z + uz * 4.4 + ux * 3.6; await voar(new T.Vector3(px, altura(px, pz) + 2.1, pz), new T.Vector3(O.x + ux * .5, altura(O.x, O.z) + Math.max(.6, O.h * .8), O.z + uz * .5), 1.8);
  document.body.classList.add('agindo'); contar(falas2.futuro); const h0 = J.hora, b = barraDoTempo({ de: 'Hoje', ate: 'Muito tempo depois', valor: 0, pedir: falas2.futuro, aoMudar: v => { mundo.definirHora(J.hora = J.horaAlvo = h0 + (.42 - .42 * Math.cos(v * 6.283 * 6)) * (1 - v * .2) - (h0 - .75) * v); mudarClima(.45 - .4 * Math.cos(v * 6.283 * 3), 0, true); } }); await b.chegar(v => v > .97); b.fim(); mudarClima(.35, 0);
  document.body.classList.add('memoria'); memoria.mostrar('futuro', { x: O.x, z: O.z, de: O.de }); som.estrela(); await contar(falas2.acharam); await contar(nossasMarcas.opcoes[J.marca][1]); memoria.tirar(); document.body.classList.remove('memoria', 'agindo'); mudarClima(.3, .3); await horaPara(HORA.partida, 900);
}
function painelFinal() {
  ui.livre(c => {
    c.append(el('h2', 'Jornada 2 concluída!', 'certo')); if (J.foto) c.append(fotoNaTela(J), salvarFoto(J)); c.append(ui.colar(J.contas), ui.selos(J.selos, true), el('p', agora2, 'nota'));
    const s = el('button', 'Ir para a Jornada 3', 'cheio'), b = el('button', 'Encerrar por hoje', 'vazio'), a = el('button', 'Passear pelo vale', 'vazio'); s.onclick = () => abrirJornada(3); a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); c.append(s, b, a);
  });
}

// ---------- a cada quadro
M.aoQuadro = (dt, tempo) => {
  tempoCorre(dt); memoria.atualizar(dt, tempo); aves.quadro(dt, tempo); rastros.quadro(dt, tempo); quadroDaTrilha(); camp.farol.visible = false;
  // a sede aperta aos poucos, mas ninguém perde. Quem fica sem rumo vê a seta
  if (J.etapa === 'sede') { folego = Math.max(.18, folego - dt * .006); ui.medidor(sede.nome, folego, folego < .3 ? 'fraco' : ''); semRumo += dt; if (semRumo > 9) J.alvo = { ...BEBER, h: .8 }; }
  if (J.etapa === 'colher' && ctl.ativo) { procura += dt; const i = maisPerto(); if (procura > 17 && i) { if (!J.alvo) { ajudou = true; contar(falas2.perdidos, 'Mãe'); } J.alvo = { x: i.x, z: i.z, h: 1.5 }; } }
};
M.aoAbrirDiario = async () => { if (J.etapa === 'sede') return; controle(false); await diario2(J); controle(true); };
M.aoTocarObjetivo = async () => { if (J.etapa === 'sede' || J.etapa === 'seguindo' || document.body.classList.contains('memoria')) return; controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 2', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

mudarClima(0, 0, true); telaInicial({ n: 2, salvo: lerSalvo(), inicio: 'Chegar ao novo vale', retomar, comecar }); iniciarLaco();
window.jogo = { memoria, rastros, aves, BEBER, verFuturo, horaPara, J, jog, ctl, camp, lugar, render, mundo, avaliar, rochedo, LUGARES, CACADOR, cam, lente, clima, mudarClima, altura, fixarCamera, criarObjeto, enquadrarFoto, nivel: fixarNivel };   // para testes
