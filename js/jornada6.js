// Roteiro da Jornada 6: Construção digital. A dupla prova o que é deste tempo, puxa o caminho e a água, faz a canoa, protege a aldeia, ergue o portal e abre a visita; as falas são curtas e tocam enquanto ela joga.
import * as T from '../vendor/three.min.js';
import { altura, rioZ } from './mundo.js';
import { criarVisita } from './visita.js';
import { som, definirFogo, definirChuva } from './som.js';
import { narrar } from './voz.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, controle, premiar, guardarCarta, escuro, abrirSom, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas6, missoes6, abertura6, falas6, nomes6, textosTempo, intrusos, apontar, marcos, poco, canoa6, guardar, obra, noite, portal, montagem, paradas6, boasVindas, teste, descrever, perguntaFinal6, visita, capas, agora6, letras6 } from './conteudo6.js';
import { AREAS, doModelo, noMundo, conferir, conferir5, crescer, resolver5 } from './planta.js';
import { PARTIDA, acharEntrada, avaliar, caminhoBom, melhorVigia, podeVigia } from './caminho.js';
import { provarCoisa, apontarPorques } from './tempos.js';
import { tracarNoMapa, cavarPoco, puxarAgua, correrAgua, escolherTronco, equilibrar, pintarCanoa } from './rumo.js';
import { salvarCeleiro, segurarAgua as testarLinhas, arrastarVigia, decidirNaNoite } from './protecao.js';
import { puxarPortal, escolherMaterial, porParadasEmOrdem } from './oportal.js';
import { aumentarLetra, esticarRampa, contarPlanta } from './acesso.js';
import { partesDaPlanta, descricaoDe, escolherCapa, bomPortal, imagensDasParadas, lerParada, listaCreditos, comporGuia, guiaNaTela, diario6, doPovo } from './paineis6.js';
import { criarEstaleiro, escavar, PORTO, NA_AGUA } from './canoa.js';
import { animar, repetir } from './nacena.js';
import { paradas } from './conteudo3.js';
import { governos } from './conteudo5.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { lerSave, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';
import { completarMoeda, temMoeda, quadroDePrecos } from './moeda.js';
import { desenharLetras, escreverPalavra, vigaDoNome, nomeNoPortal, daParaGravar, gravar, alfabetoInteiro, temAlfabeto, nossoAlfabeto, salvarAlfabeto } from './letras.js';

const { $, el } = ui; ui.etapas = etapas6; const COISAS = Object.keys(intrusos), PARADAS = Object.keys(paradas6), TESTES = ['letra', 'rampa'];
Object.assign(J, { terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', combinados: {}, governo: null, limite: null, oficinas: [], pote: null, cestos: null, regra: null, ensino: null, normas: {}, textos: {}, desenhos: {}, forma: 'roda', rota: [], examinados: [], porques: false, tracado: [], marcos: 0, vigia: null, portal: null, feitoDe: 'madeira', boasVindas: '', consertos: [], capa: null, canoa: null, letras: null, palavra: '' });
const camp = M.camp = criarVisita(cena, mundo), V = camp.visoes, L = camp.lugares; camp.pes = jog;
const nomear = l => [].concat(l).map(t => t.replaceAll('{povo}', doPovo(J))), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), nomeDe = n => nomes6[n] || n, tudo = () => [...J.pecas, ...J.oficinas];
const largo = () => innerWidth >= innerHeight;
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; }, pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });
// uma fala curta, em voz alta, sem parar o jogo; dentro de um painel, só a voz
const contar = (linhas, quem = 'Ancião') => ui.legenda(nomeDe(quem), nomear(linhas)), lerAlto = t => new Promise(ok => { if (!narrar(t, { fim: ok })) setTimeout(ok, 700 + t.length * 45); });
// cada conta do colar é um saber: três de História, três de Geografia e duas de Inclusão Digital
const LIMITE = [3, 3, 2], ganhar = d => { if (J.contas.filter(x => x === d).length < LIMITE[d]) { J.contas.push(d); som.conta(); } };

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; }, cedo = () => /titulo|abrindo/.test(J.etapa); let lendo = false;
const COM = { guardar: ['Caçador', guardar.acao, () => noCeleiro()] }, esperado = n => COM[J.etapa]?.[0] === n;
const DO_ANCIAO = { porques: () => ligarPorques(), traco: () => tracar(), agua: () => procurarAgua(), canoa: () => fazerCanoa(), obra: () => segurarAgua(), vigia: () => escolherVigia(), portal: () => fazerPortal(), letras: () => criarAlfabeto(), paradas: () => montarParadas(), teste: () => comecarTeste(), hoje: () => verHoje() };
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', prior: () => J.etapa in DO_ANCIAO, ativa: () => !cedo() && !lendo && J.etapa !== 'teste2', fazer: falarAnciao }, () => g.position.x, () => g.position.z); const n = g.userData.nome;
  acao({ r: 2.7, prior: () => esperado(n), texto: () => esperado(n) ? COM[J.etapa][1] : 'Conversar', ativa: () => g.visible && !cedo() && !lendo, fazer: () => esperado(n) ? COM[J.etapa][2]() : conversar(g) }, () => g.position.x, () => g.position.z);
});
const conversar = g => { const n = g.userData.nome; J.conversa = g; contar(falas6.outros[n], n).then(() => { if (J.conversa === g) J.conversa = null; }); };
COISAS.forEach(k => acao({ r: 2.9, prior: true, texto: textosTempo.acao, ativa: () => J.etapa === 'intrusos' && !lendo && !J.examinados.includes(k), fazer: () => provar(k) }, () => camp.intrusos?.[k]?.x ?? 999, () => camp.intrusos?.[k]?.z ?? 999));
[0, 1, 2].forEach(i => acao({ r: 2.9, prior: true, texto: marcos.acao, ativa: () => J.etapa === 'andar' && !lendo && J.marcos === i, fazer: () => porMarco(i) }, () => camp.marcosDe?.[i].x ?? 999, () => camp.marcosDe?.[i].z ?? 999));
acao({ r: 3.4, prior: true, texto: teste.acao, ativa: () => J.etapa === 'teste2' && !lendo && !!V6.parou, fazer: () => entender(V6.parou) }, () => visitante()?.position.x ?? 999, () => visitante()?.position.z ?? 999);
[0, 1, 2, 3].forEach(i => acao({ r: 3, prior: true, texto: visita.ler.replace('{n}', i + 1), ativa: () => /visita|fim/.test(J.etapa) && !!camp.paradas, fazer: () => abrirParada(i) }, () => camp.paradas?.[i].x ?? 999, () => camp.paradas?.[i].z ?? 999));

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-6', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'combinados', 'governo', 'limite', 'oficinas', 'pote', 'cestos', 'regra', 'numeros', 'moeda', 'ensino', 'normas', 'textos', 'desenhos', 'forma'];
const GUARDAR = [...DE_ANTES, 'contas', 'examinados', 'ganhou', 'porques', 'tracado', 'marcos', 'vigia', 'portal', 'feitoDe', 'boasVindas', 'consertos', 'capa', 'canoa', 'letras', 'palavra'];
const ORDEM = ['intrusos', 'porques', 'traco', 'andar', 'agua', 'canoa', 'guardar', 'obra', 'vigia', 'portal', 'letras', 'paradas', 'teste', 'hoje', 'fim'], DE_ONTEM = { tempo: 'porques' };   // pontos em que o progresso é salvo; os nomes antigos levam aos novos
const lerSalvo = () => { const s = lerSave(6); if (!s) return null; const etapa = DE_ONTEM[s.etapa] || s.etapa; return ORDEM.includes(etapa) ? { ...s, etapa } : null; };
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) })); return true; } catch { return false; } }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: Geografia', 'Etapa 3 de 5: Geografia e História', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Inclusão Digital'];
const PASSO = { intrusos: 1, porques: 1, traco: 2, andar: 2, agua: 2, canoa: 2, guardar: 3, obra: 3, vigia: 3, portal: 4, letras: 4, paradas: 4, teste: 5, teste2: 5, hoje: 5, fim: 6, visita: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { intrusos: .65, porques: .9, traco: .7, andar: .85, agua: 1, canoa: .9, guardar: 1, obra: 1.1, vigia: 1.6, portal: .7, letras: .8, paradas: .9, teste: .8, hoje: 1.3, fim: .8 };   // 0 amanhecer, 1 dia claro, 2 noite
// o nome da etapa aparece depois da comemoração da anterior; então alguém fala
let festa = Promise.resolve(), avisada = 0;
const anunciar = n => { if (avisada === n) return; avisada = n; festa.then(() => espera(150)).then(() => { if (passo() === n) ui.missao(n, missoes6[n]); }); };
const logo = (etapa, f) => festa.then(() => espera(900)).then(() => { if (J.etapa === etapa && ctl.ativo) f(); }), comAnciao = (o, n, e) => { J.alvo = ancora(); ui.objetivo(o, n, m[e]); anunciar(e); };
const etapas = {
  intrusos() { guiarIntruso(); anunciar(1); },
  porques() { comAnciao('Voltem ao ancião', achou(), 1); },
  traco() { comAnciao('Abram o caminho com o ancião', 'O acampamento é a partida', 2); },
  andar() { guiarAndar(); anunciar(2); },
  agua() { comAnciao('Procurem água com o ancião', 'O caminho já está aberto', 2); },
  canoa() { comAnciao('Façam uma canoa com o ancião', 'O rio também é um caminho', 2); },
  guardar() { guiarPessoa('Caçador'); ui.objetivo(guardar.objetivo, guardar.nota, m[3]); anunciar(3); },
  obra() { comAnciao('Voltem ao ancião', 'Vem uma chuva grande', 3); },
  vigia() { comAnciao('Escolham o posto de vigia com o ancião', 'A noite está chegando', 3); },
  portal() { comAnciao('Ergam o portal com o ancião', 'Falta a porta da aldeia', 4); },
  letras() { comAnciao('Criem as letras do povo com o ancião', 'O portal está de pé', 4); },
  paradas() { comAnciao('Montem as paradas com o ancião', 'O portal já tem o nome do povo', 4); },
  teste() { comAnciao('Falem com o ancião', 'Alguém vem visitar', 5); },
  hoje() { comAnciao('Falem com o ancião', 'É o último passo da jornada', 5); },
  fim() { J.alvo = null; ui.objetivo('Jornada 6 concluída', 'Toquem aqui para ver o fim da jornada', 'Passeio livre'); }
};
const achou = () => `${J.examinados.length} de ${COISAS.length} coisas provadas`;
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
// avança e salva antes de comemorar, para nada se perder se a página for fechada
async function concluir(n, proxima, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await (festa = ui.etapaFeita(n, missoes6[n].nome, { contas: J.contas, selos: novos, salvo: ok })); }
// uma cena feita com as mãos: a dupla para de andar, e a fala vai para o alto da tela
const maos = v => { document.body.classList.toggle('agindo', v); lendo = camp.longe = v; if (!v) return; controle(false); ui.calarLegenda(); camp.apontar(null); J.alvo = null; ui.objetivo(''); };
// a volta ao jogo depois de uma cena: a dupla olha para onde deve ir e ouve o que falta
const voltar = async (fala = null, quem, dur = 1) => { maos(false); soltarLente(); if (J.camera !== 'jogador') await voltarAoJogo(dur); etapas[J.etapa]?.(); await linhaDoOlhar(); controle(true); if (fala) logo(J.etapa, () => contar(fala, quem)); };
const aHora = v => { camp.vento = v > 1.3 ? .1 : 1; mundo.definirHora(J.hora = J.horaAlvo = v); }, clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; }, sombra = () => { render.shadowMap.needsUpdate = true; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null;
const perto = (l, d) => l.sort((a, b) => Math.hypot(d(a).x - jog.x, d(a).z - jog.z) - Math.hypot(d(b).x - jog.x, d(b).z - jog.z))[0], folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r - .32));
// procura um ponto de vista livre de casas e copas; "de" é o lado preferido
const mirante = (foco, o) => mirar(foco, o).vista;
function mirar(foco, { D = 4.6, h = 2.6, alto = .35, giro = 2.4, de = camp.praca } = {}) {
  const u = Math.atan2(de.x - foco.x, de.z - foco.z), G = [...mundo.obstaculos, ...(camp.paradas || []).map(p => ({ x: p.x, z: p.z, r: .9 }))].filter(o => (o.r >= .9 || o.arvore && o.r > 0) && Math.hypot(o.x - foco.x, o.z - foco.z) > .7); let q = null, nota = -99;
  for (const k of [1, .84, 1.2]) for (let i = 0; i < 25; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .2; if (Math.abs(g) > giro) continue; const a = u + g, x = foco.x + Math.sin(a) * D * k, z = foco.z + Math.cos(a) * D * k; let f = .7; for (const o of G) { const t = Math.max(o.arvore ? .55 : .12, Math.min(1, ((o.x - foco.x) * (x - foco.x) + (o.z - foco.z) * (z - foco.z)) / (D * k) ** 2)), d = Math.hypot(foco.x + (x - foco.x) * t - o.x, foco.z + (z - foco.z) * t - o.z); f = Math.min(f, d - (o.arvore ? 2.4 : o.r + (o.r > 1.3 ? 1.25 : .75))); } for (const w of camp.todos) if (w.visible) f = Math.min(f, Math.hypot(w.position.x - x, w.position.z - z) - 1.7); f -= Math.abs(g) * .22 + Math.abs(k - 1) * .5; if (f > nota) { nota = f; q = [x, z]; } }
  return { nota, vista: [noChao(...q, h), noChao(foco.x, foco.z, alto)] };
}
// afasta a câmera, na direção pedida, até todos os pontos caberem na tela
function abranger(pts, { giro = 0, queda = .62, dentro = .8, baixo = .55, min = 7, sobe = .4 } = {}) {
  const P = pts.map(p => noChao(p.x, p.z, p.h ?? sobe)), c = P.reduce((s, p) => s.add(p), ponto(0, 0, 0)).divideScalar(P.length), u = ponto(Math.sin(giro) * Math.cos(queda), Math.sin(queda), Math.cos(giro) * Math.cos(queda)), q = new T.PerspectiveCamera(lente.base, innerWidth / innerHeight, .1, 300), v = ponto(0, 0, 0); let pos = null;
  for (let d = min; d < 95; d *= 1.07) { pos = c.clone().addScaledVector(u, d); pos.y = Math.max(pos.y, altura(pos.x, pos.z) + 1.6); q.position.copy(pos); q.lookAt(c); q.updateMatrixWorld(); if (P.every(p => { v.copy(p).project(q); return v.z < 1 && Math.abs(v.x) < dentro && v.y < dentro - .12 && v.y > -baixo; })) break; } return [pos, c];
}
// entre várias vistas, a primeira em que nenhuma copa de árvore fica na frente
function semArvore(vistas) {
  const A = mundo.obstaculos.filter(o => o.arvore && o.r > 0), nota = ([c, m]) => { const dx = c.x - m.x, dz = c.z - m.z, n = dx * dx + dz * dz; return Math.min(3, ...A.map(o => { const t = Math.max(.15, Math.min(1.1, ((o.x - m.x) * dx + (o.z - m.z) * dz) / n)); return Math.hypot(m.x + dx * t - o.x, m.z + dz * t - o.z); })); }; return vistas.map((v, i) => [nota(v) - i * .12, v]).sort((a, b) => b[0] - a[0])[0][1];
}

// ---------- a aldeia da Jornada 5 e o acampamento da Jornada 4, no mesmo cenário
let entrada = null; const tipos = l => l.map(p => p?.t).sort().join();
function prepararVila() {
  if (!AREAS[J.terra]) J.terra = 'varzea'; const modelo = doModelo(J.terra), base = Array.isArray(J.pecas) ? J.pecas.slice(0, 8) : []; if (tipos(base) !== tipos(modelo) || !conferir(J.terra, base).every(x => x.ok)) J.pecas = modelo; if (J.pecas.length < 9) J.pecas = [...J.pecas, ...crescer(J.terra, J.pecas)]; J.material ||= J.terra === 'varzea' ? 'barro' : 'pedra';
  if (!Array.isArray(J.oficinas) || J.oficinas.length !== 4 || !conferir5(J.terra, J.pecas, J.oficinas).every(x => x.ok)) J.oficinas = resolver5(J.terra, J.pecas) || J.oficinas; if (!governos[J.governo]) J.governo = 'conselho'; J.limite ??= 0; J.regra ??= 0; J.ensino ??= 0; J.normas = { cabras: 0, agua: 0, casa: 0, ...J.normas }; if (!J.rota?.length || J.rota.some(id => !paradas[id])) J.rota = ['arabia', 'india', 'sudeste', 'china'];
  camp.erguer(J.terra, J.pecas, J.material, pintar); camp.mudarParaVila(); camp.montarOficinas(J.terra, J.oficinas, pintar).forEach(p => p.erguer(1)); completarMoeda(J); if (temMoeda(J)) camp.porPrecos(quadroDePrecos(J)); camp.guardarOficinas(J.oficinas); camp.aoTrabalho(); camp.abrirCaminhos(tudo()); camp.marcar(); Object.entries(J.normas).forEach(([k, i]) => camp.combinar(k, i)); camp.acampamento(true); camp.limparObras(); entrada = acharEntrada(J.terra, camp.praca, mundo.obstaculos); camp.entrada = entrada; sombra();
}
// diz se dá para andar deste ponto até fora da área coletiva, sem ficar preso entre casas, pedras e pessoas
function temSaida(x, z) {
  const p = camp.praca, g = .25, visto = new Set(), fila = [[Math.round(x / g), Math.round(z / g)]];
  for (let i = 0; i < fila.length; i++) { const [a, b] = fila[i], k = a * 9999 + b; if (visto.has(k) || i && folga(a * g, b * g) < .02) continue; visto.add(k); if (Math.hypot(a * g - p.x, b * g - p.z) > 9) return true; fila.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); }
  return false;
}
const assento = () => { const p = camp.praca; return { x: p.x + .15, z: p.z - 1.85 }; }, sentarNaAldeia = () => { const a = assento(); camp.sentar(a.x, a.z, [camp.praca.x, camp.praca.z]); };
function aAldeia() {
  const p = camp.praca, a = assento(); sentarNaAldeia(); acender('aldeia'); const l = []; for (const d of [1.86, 2.2, 1.6, 2.6]) for (let i = -9; i < 10; i++) { const g = .63 + i * .2, q = [p.x + Math.sin(g) * d, p.z + Math.cos(g) * d]; l.push([...q, Math.min(.55, folga(...q)) - Math.abs(i) * .02 - Math.abs(d - 1.86) * .1]); } l.sort((q, r) => r[2] - q[2]); const [x, z] = l.find(q => temSaida(q[0], q[1])) || l[0]; porJog(x, z, a.x, a.z); camp.cao.position.set(p.x + .4, altura(p.x + .4, p.z + 2.6), p.z + 2.6); sombra();
}
// há um fogo só: ele fica aceso no lugar mais perto da dupla
let fogoEm = null; const acender = q => { if (fogoEm === q) return; fogoEm = q; const f = q === 'aldeia' ? camp.praca : PARTIDA; camp.fogoEm(f.x, f.z); M.fogo = { x: f.x, z: f.z }; };
function aoAcampamento() {
  const v = J.terra === 'varzea', a = v ? { x: 1, z: 2.3 } : { x: -.9, z: -2.3 }; camp.sentar(a.x, a.z, [0, 0]); acender('campo'); const l = []; for (let i = 0; i < 16; i++) for (const d of [1.95, 2.4]) { const g = Math.atan2(-a.x, -a.z) + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .24, x = Math.sin(g) * d, z = Math.cos(g) * d; l.push([x, z, Math.min(.4, folga(x, z)) - i * .02 - (d - 1.95) * .2]); } l.sort((p, q) => q[2] - p[2]); porJog(l[0][0], l[0][1], a.x, a.z); camp.cao.position.set(-a.x * .4 + 1.7, altura(1.7, -a.z), -a.z * .7); sombra();
}

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(5) || lerSave(4) || lerSave(3) || lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; }); J.rota = lerSave(3)?.rota || [];
  await escuro(abertura6, () => { $('#titulo').hidden = true; prepararVila(); camp.espalhar(COISAS); aAldeia(); J.camera = 'jogador'; aHora(HORA.intrusos); som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  $('#hud').hidden = false; ui.passo(1); if (!J.povo) { contar(falas6.semNome); await espera(1600); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; }
  controle(true); entrar('intrusos'); contar(falas6.chegada); await espera(2600); if (J.etapa === 'intrusos' && !lendo) await linhaDoOlhar(1300);
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6800);
}
const alvosDaVigia = () => Array.from({ length: 8 }, (_, i) => camp.noTrajeto(2.5 + (camp.sEntrada - 3) * i / 7)), casasSolidas = () => mundo.obstaculos.filter(o => o.r > 0 && !camp.todos.some(g => g.userData.ob === o));
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); J.rota = lerSave(3)?.rota || []; J.examinados = J.examinados.filter(k => intrusos[k]); const etapa = s.etapa === 'intrusos' && J.examinados.length === COISAS.length ? 'porques' : s.etapa, ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); J.salva = etapa; J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], async () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; prepararVila(); if (etapa === 'intrusos') camp.espalhar(COISAS.filter(k => k === 'espelho' || !J.examinados.includes(k))); else camp.espalhar(['espelho']);
    if (ja('andar')) { if (!caminhoBom(avaliar(J.tracado, mundo.obstaculos, entrada))) J.tracado = entrada.boa; camp.abrirCaminho(J.tracado, entrada); if (ja('agua')) J.marcos = 3; J.marcos = Math.max(0, Math.min(3, J.marcos | 0)); camp.porMarcos(J.marcos); } if (ja('canoa')) camp.construirAgua(J.terra); if (ja('guardar')) porCanoa(); if (ja('vigia')) camp.construirObra(J.terra)(1);
    if (ja('portal')) { const o = casasSolidas(); if (!J.vigia || podeVigia(J.terra, J.vigia, o, camp.trajeto, tudo())) J.vigia = melhorVigia(J.terra, alvosDaVigia(), o, camp.trajeto, tudo()); camp.construirVigia(J.vigia)(1); }
    if (ja('letras')) { if (!J.portal || Object.values(bomPortal(J.portal)).some(x => x !== null)) J.portal = { x: 3, y: 3, z: 2 }; porPortal(ja('teste') ? J.consertos.includes('rampa') ? 'rampa' : 'degrau' : 'nada'); } if (ja('teste')) { await prepararImagens(); camp.lugaresDasParadas(PARADAS); porParadas(); camp.porSetas(); }
    etapa === 'traco' || etapa === 'andar' && J.marcos < 3 ? aoAcampamento() : aAldeia(); aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; sombra();
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  const f = DO_ANCIAO[J.etapa] || (J.etapa === 'andar' && J.marcos > 2 && fogoEm === 'aldeia' ? procurarAgua : null); if (f) { ui.calarLegenda(); return f(); }
  J.conversa = camp.anciao; await contar(falas6.dicas[J.etapa] || falas6.dicas.fim); if (J.conversa === camp.anciao) J.conversa = null;
}

// ---------- etapa 1: quatro coisas provadas com as mãos e os porquês apontados na paisagem
function guiarIntruso() { const k = perto(COISAS.filter(k => !J.examinados.includes(k) && camp.intrusos[k]), k => camp.intrusos[k]); if (!k) return; const q = camp.intrusos[k]; camp.apontar(q.frente, .8); J.alvo = { x: q.x, z: q.z, h: q.h, nome: intrusos[k].alvo }; ui.objetivo(textosTempo.objetivo, achou(), m[1]); }
const VISTA = { lampada: { D: 3.1, h: 1.7, alto: 1.15 }, espelho: { D: 2.1, h: 1.35, alto: .75 }, milho: { D: 1.9, h: 1.35, alto: .35 }, roda: { D: 3, h: 1.6, alto: .45 } };
async function provar(k) {
  const o = camp.intrusos[k], hora = J.hora, primeira = !J.examinados.some(x => !intrusos[x].fica); maos(true); await voar(...mirante(o, { ...VISTA[k], de: k === 'espelho' ? o.frente : jog, giro: k === 'espelho' ? .7 : 2.4 }), 1);
  // enquanto a barra do tempo corre, os dias passam depressa
  const certo = await provarCoisa(k, intrusos[k], textosTempo, { g: o.g, contar, some: v => { camp.some(k, v); sombra(); }, sol: v => aHora(.75 + .35 * Math.sin((1 - v) * 26)), primeira: primeira && !intrusos[k].fica });
  aHora(hora); camp.some(k, intrusos[k].fica ? 0 : 1); sombra(); J.examinados.push(k); premiar('memoria', certo ? 2 : 1); if (k === 'espelho') guardarCarta('espelho'); salvar(); if (J.examinados.length < COISAS.length) return voltar();
  ganhar(0); await voltarAoJogo(1); entrar('porques'); return ligarPorques();
}
// do alto, a dupla vê a aldeia, o rio e o morro ao mesmo tempo
const daPaisagem = () => { const v = J.terra === 'varzea', p = camp.praca, k = largo() ? 1 : 1.25; return v ? [ponto(p.x - 25 * k, 14 * k, p.z + 13 * k), ponto(p.x + 14, 1, p.z - 1)] : [ponto(p.x - 25 * k, altura(p.x, p.z) + 11 * k, p.z + 9 * k), ponto(p.x + 12, 2.4, p.z - 3)]; };
async function ligarPorques() {
  maos(true); await aproximar(); await contar(falas6.porques); soltarLente(); await voar(...daPaisagem(), 2); const v = J.terra === 'varzea', p = camp.praca, em = (x, z, h = 1) => [x, altura(x, z) + h, z], X = p.x + (v ? -3 : -9);
  await apontarPorques(apontar, { terra: J.terra, material: J.material, governo: J.governo, contar, onde: { rio: [X, altura(X, rioZ(X)) + 1, rioZ(X) + 1], ...(v ? {} : { nascente: em(28, -4) }), morro: em(v ? 44 : 52, 4, 1.5), praca: em(p.x, p.z), curral: em(camp.curral.x, camp.curral.z) } }); J.porques = true; ganhar(0); premiar('memoria', 2);
  await concluir(1, 'traco'); await escuro(['No lugar do primeiro acampamento…'], () => { aoAcampamento(); aHora(HORA.traco); J.camera = 'jogador'; }); entrar('traco'); return tracar();
}

// ---------- etapa 2: o caminho, os marcos, a água e a canoa
const doAlto = (de, ate) => { const x = (de.x + ate.x) / 2, z = (de.z + ate.z) / 2, k = largo() ? 1 : 1.7, s = J.terra === 'varzea' ? 1 : -1; return [ponto(x + 9 * k * s, altura(x, z) + 15 * k, z + 5 * k * s), noChao(x, z)]; };
async function tracar() {
  maos(true); await aproximar(); await contar(falas6.acampamento); soltarLente(); J.tracado = await tracarNoMapa(J.terra, { entrada, obst: mundo.obstaculos.filter(o => o !== camp.anciao.userData.ob), pecas: tudo(), boa: entrada.boa }); premiar('territorio', 3); J.marcos = 0; J.salva = 'andar'; salvar();
  // o caminho se abre no chão, do acampamento até a aldeia
  await voar(...doAlto(PARTIDA, entrada), 1.6); camp.abrirCaminho(J.tracado, entrada); const G = camp.grupos.trilha.children, cortes = G.map(q => q.geometry.index?.count ?? q.geometry.attributes.position.count), bate = setInterval(som.escovar, 260); await animar(2600, k => G.forEach((q, i) => q.geometry.setDrawRange(0, Math.floor(cortes[i] / 3 * Math.min(1, k * 1.05)) * 3))); clearInterval(bate); G.forEach(q => q.geometry.setDrawRange(0, Infinity)); som.tambores(); camp.lugaresDosMarcos(); sombra();
  ganhar(1); guardarCarta('peabiru'); await espera(500); entrar('andar'); return voltar(falas6.tracado, undefined, 1.4);
}
function guiarAndar() {
  const i = J.marcos, q = camp.marcosDe?.[i], chega = i > 2; if (q && !chega) { J.alvo = { x: q.x, z: q.z, h: 1.2, nome: marcos.alvo }; camp.apontar(q, .7); } else { J.alvo = fogoEm === 'aldeia' && Math.hypot(jog.x - camp.praca.x, jog.z - camp.praca.z) < 9 ? ancora() : { ...entrada, h: 1.8, nome: 'Entrada da aldeia' }; camp.apontar(null); }
  ui.objetivo(chega ? 'Sigam até a aldeia' : marcos.objetivo, marcos.nota.replace('{n}', i), m[2]);
}
async function porMarco(i) {
  maos(true); const q = camp.marcosDe[i]; await olharPara(q.x, altura(q.x, q.z) + .4, q.z, 500); J.marcos = i + 1; salvar(); const g = camp.porMarcos(i + 1).at(-1); for (let n = 0; n < 4; n++) setTimeout(som.bater, n * 170); await animar(800, k => g.scale.set(1, Math.max(.01, k), 1)); sombra(); som.colher(); premiar('territorio', 1); etapas.andar(); maos(false); etapas.andar(); contar(marcos.falas[i]); { const v = camp.noTrajeto(Math.min(camp.comprimento - .2, q.s + 3)); await olharPara(v.x, altura(v.x, v.z) + 1.1, v.z, 1100); } controle(true);   // os olhos seguem o caminho, que pode fazer uma curva
}
async function procurarAgua() {
  const v = J.terra === 'varzea'; maos(true); if (J.etapa !== 'agua') { entrar('agua'); maos(true); await contar([...falas6.chegou, ...falas6.agua[J.terra]]); } else { await aproximar(); await contar(falas6.agua[J.terra]); } soltarLente(); const antes = J.hora; aHora(HORA.agua);
  if (v) {
    // a beira do rio mais perto da aldeia, o curral e o chão firme
    const X = Math.max(-38, Math.min(-22, camp.praca.x + 3)); let z = -20; while (altura(X, z - .25) > -.04 && z > -34) z -= .25; const lugares = () => ({ rio: { x: X, z: z + .4 }, curral: camp.lugarPerto(camp.curral, [2.5, 3, 3.6], { min: .85, longe: 1.2 }), firme: camp.tanque });
    await cavarPoco(poco, { contar, camp, lugares, mirante, sombra, clima, deCima: o => abranger([...Object.values(o), camp.praca], { giro: .35, queda: .75 }) });
  } else { await puxarAgua(); camp.construirAgua(J.terra); await voar(...abranger([{ x: 28, z: -4 }, camp.tanque], { giro: -1.9, queda: .6, min: 6 }), 1.5); await correrAgua(camp); }
  sombra(); som.acerto(); premiar('territorio', 2); guardarCarta(v ? 'poco' : 'canal'); await contar(falas6.aguaPronta[J.terra]); ganhar(1); aHora(antes); entrar('canoa'); return fazerCanoa();
}
// a canoa de um tronco só, na beira do rio: escolher, escavar, equilibrar e pintar. "livre" é a canoa feita depois do fim, por quem jogou antes de ela existir
let est = null; const estaleiro = () => est ||= criarEstaleiro(cena, mundo, pintar), porCanoa = () => { if (!J.canoa) return; const e = estaleiro(); e.voltar(); e.aNagua(J.canoa).userData.pintar(J.canoa.tinta, J.canoa.faixa); e.descarregar(); e.naMargem(true); };
const NO_RIO = {   // de onde se vê cada momento: [ponto, alvo], a partir do lugar de trabalho
  troncos: () => { const k = largo() ? .82 : 1.3, { x, z } = PORTO; return [noChao(x, z + 1.6 + 6.2 * k, 5.4 * k), noChao(x, z + (largo() ? 1.75 : 1.3), 0)]; }, obra: () => { const k = largo() ? 1 : 1.75, { x, z } = PORTO; return [noChao(x + 1.5 * k, z + 2.7 * k, 2.5 * k), noChao(x, z, .45)]; },
  popa: () => { const k = largo() ? 1 : 1.35, y = est.nivel(); return [ponto(PORTO.x - 4.1 * k, y + 1.9 * k, NA_AGUA + .1), ponto(PORTO.x + .2, y + .1, NA_AGUA)]; }, proa: () => { const k = largo() ? 1 : 1.5, y = est.nivel(); return [ponto(PORTO.x + 3.3 * k, y + .95 * k, NA_AGUA + 2.5 * k), ponto(PORTO.x + 1.75, y + .25, NA_AGUA)]; }
};
async function fazerCanoa(livre = false) {
  const Q = canoa6, e = estaleiro(), A = { x: PORTO.x + 3.3, z: PORTO.z + 5.7 }, B = { x: PORTO.x + 1.4, z: PORTO.z + 5.9 }, junto = [['Jovem', -1.2, -1.75], ['Menina', .5, -1.95]].map(([n, x, z]) => { const g = quem(n); return { g, x: PORTO.x + x, z: PORTO.z + z, de: g.position.clone(), giro: g.userData.olharBase }; }); maos(true); J.perto = false; soltarLente();
  await escuro([Q.lugar], () => { e.voltar(); e.troncos(true); camp.sentar(A.x, A.z, [B.x, B.z]); junto.forEach(q => { q.g.visible = false; }); porJog(B.x, B.z, A.x, A.z); camp.fogueira.mostrar(false); definirFogo(false); aHora(HORA.canoa); fixarCamera(...NO_RIO.troncos()); sombra(); });
  if (!livre) await contar(falas6.canoa); await escolherTronco(Q.tronco, e, contar); premiar('territorio', 1);
  await escuro([], () => { e.troncos(false); e.fase(0); junto.forEach(q => { q.g.visible = true; camp.mudar(q.g, q.x, q.z, [PORTO.x, PORTO.z]); }); fixarCamera(...NO_RIO.obra()); sombra(); }); M.fogo = { ...PORTO }; definirFogo(true); contar(falas6.fogo); const n = await escavar({ est: { ...e, fase(k) { e.fase(k); sombra(); } }, textos: Q.escavar, suave: J.suave }); definirFogo(false); premiar('memoria', n ? 1 : 2);
  await escuro([], () => { e.aNagua(); e.carregar(Q.peso.comeco); fixarCamera(...NO_RIO.popa()); lente.ay = largo() ? .05 : .08; sombra(); }); await equilibrar(Q.peso, e, contar); premiar('territorio', 1); e.descarregar(); e.pender(0);
  await voar(...NO_RIO.proa(), 1.4); J.canoa = await pintarCanoa(Q.pintura, { tinta: 0, faixa: 0, ...J.canoa }, f => { e.canoa.userData.pintar(f.tinta, f.faixa); }); salvar();
  // três empurrões, e a canoa vai para o rio
  let x0 = PORTO.x; await repetir(Q.empurrar, 3, async i => { som.bater(); som.agua(); const de = x0; x0 += [.5, .8, 1.4][i]; await animar(520, k => { e.canoa.position.x = de + (x0 - de) * (1 - (1 - k) ** 2); }); }); som.tambores(); const de = x0, desliza = animar(4600, k => { e.canoa.position.x = de + 4 * k * (2 - k); }); await contar(falas6.navega); await desliza;
  await escuro([], () => { junto.forEach(q => camp.mudar(q.g, q.de.x, q.de.z, [q.de.x + Math.sin(q.giro), q.de.z + Math.cos(q.giro)])); porCanoa(); fogoEm = null; camp.fogueira.mostrar(true); definirFogo(true); aAldeia(); soltarLente(); aHora(livre ? HORA.fim : HORA.canoa); J.camera = 'jogador'; }); guardarCarta('dufuna'); if (livre) { maos(false); return; }
  ganhar(0); await concluir(2, 'guardar'); som.tambores(); clima(.85, .15); entrar('guardar'); return voltar(falas6.guardar);
}

// ---------- etapa 3: guardar e proteger
// a luz fica do lado livre da pessoa, de preferência o de quem vem da área coletiva
function guiarPessoa(n, h = 1.95) {
  const p = quem(n).position, u = Math.atan2(camp.praca.x - p.x, camp.praca.z - p.z); let q = null, nota = -9; for (let i = 0; i < 17; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .37, w = { x: p.x + Math.sin(u + g) * 1.05, z: p.z + Math.cos(u + g) * 1.05 }, f = Math.min(.3, folga(w.x, w.z)) - Math.abs(g) * .12; if (f > nota) { nota = f; q = w; } }
  camp.apontar(q, .8); J.alvo = { x: p.x, z: p.z, h, nome: nomeDe(n) };
}
async function noCeleiro() {
  // o guarda dá um passo para o lado, e o celeiro fica todo à vista
  maos(true); const g = quem('Caçador'), de = g.position.clone(), giro = g.userData.olharBase, C = L.celeiro, [x, , z] = C.em(-2.25, 0, .35), [px, , pz] = C.em(0, 0, 1.6); ui.calarLegenda(); camp.mudar(g, x, z, [px, pz]); await salvarCeleiro(guardar, { contar, C, mirante, sombra, clima, largo }); camp.mudar(g, de.x, de.z, [de.x + Math.sin(giro), de.z + Math.cos(giro)]); premiar('territorio', 2); guardarCarta('dhra'); entrar('obra'); return voltar(guardar.depois, 'Caçador');
}
const casas = () => J.pecas.filter(p => p.t === 'casa').map(p => noMundo(J.terra, p.c, p.l));
async function segurarAgua() {
  const v = J.terra === 'varzea'; maos(true); await aproximar(); await contar(falas6.obra); soltarLente(); aHora(HORA.obra);
  await testarLinhas({ ...obra[J.terra], chove: obra.chove, outro: obra.outro }, J.terra, { contar, camp, casas: casas(), sombra, clima, deLado: C => abranger([...casas(), ...C.map(([x, , z]) => ({ x, z }))], { giro: v ? .42 : -1.95, queda: v ? .6 : .5, dentro: .78, baixo: .5 }), dePerto: ([x, , z], queda = .46) => { const l = casas().sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)).slice(0, 2); return semArvore([0, .45, -.45, .9, -.9].map(g => abranger([...l, { x, z }], { giro: (v ? .42 : -1.95) + g, queda, dentro: .74, baixo: .5, min: 8 }))); } });
  premiar('territorio', 2); ganhar(1); guardarCarta('hreiz'); aAldeia(); entrar('vigia'); maos(true); return escolherVigia();
}
// de que ponto do caminho as tochas aparecem: o mais distante em que nem pedra, nem casa, nem árvore fica na frente
function ondeAparecem() {
  const q = camp.posto, O = casasSolidas(), livre = s => { const p = camp.noTrajeto(s), dx = p.x - q.x, dz = p.z - q.z, n = dx * dx + dz * dz, y = altura(p.x, p.z) + .9; return Math.min(2, ...O.map(o => { const t = ((o.x - q.x) * dx + (o.z - q.z) * dz) / n; return t < .06 || t > .97 || q.olho + (y - q.olho) * t > altura(o.x, o.z) + (o.arvore ? 7 : 2.6) ? 2 : Math.hypot(q.x + dx * t - o.x, q.z + dz * t - o.z) - (o.arvore ? 1.3 : o.r + .3); })); };
  const l = []; for (let s = 1.6; s < camp.sEntrada - 6; s += .5) l.push([Math.min(...[-1.1, 0, 1.4, 2.8, 4.2].map(d => livre(Math.max(.4, s + d)))) - s * .05, s]); return (l.sort((a, b) => b[0] - a[0])[0] || [0, 2])[1];
}
async function escolherVigia() {
  maos(true); if (J.camera === 'jogador') await aproximar(); await contar(falas6.vigia); soltarLente(); const o = casasSolidas(), alvos = alvosDaVigia(), melhor = melhorVigia(J.terra, alvos, o, camp.trajeto, tudo()); J.vigia = await arrastarVigia(J.terra, { entrada, obst: o, pecas: tudo(), trajeto: camp.trajeto.filter(p => p.s <= camp.sEntrada), alvos, meta: Math.max(1, Math.min(melhor.n, J.terra === 'varzea' ? 6 : 5)) }); premiar('territorio', 2); salvar();
  // três noites depois: do alto do posto, a dupla vê as tochas chegando
  const mira = p => { const q = camp.posto, d = Math.hypot(p.x - q.x, p.z - q.z) || 1; return ponto(q.x + (p.x - q.x) / d * .95, q.olho, q.z + (p.z - q.z) / d * .95); }; let G = [], s = 2, fim = 9, anda = true;
  await escuro(['Três noites depois, no posto de vigia.'], () => { camp.construirVigia(J.vigia)(1); s = ondeAparecem(); fim = Math.min(camp.sEntrada - 2.2, s + 9); aHora(2); acender('aldeia'); G = camp.chegarGente(3); G[0].visible = false; G.slice(1).forEach((g, i) => { g.userData.s = null; g.userData.tocha && (g.userData.tocha.visible = true); camp.levar(g, s - i * 1.1, i ? .35 : -.2); }); sombra(); const p = camp.noTrajeto(s); fixarCamera(mira(p), noChao(p.x, p.z, .9)); lente.alvo = .8; });
  let ant = performance.now(), vel = .62; const tochas = G.slice(1).map(g => g.userData.tocha).filter(Boolean); (function chegam() { const agora = performance.now(), dt = Math.min(.05, (agora - ant) / 1000); ant = agora; if (!anda) return; s = Math.max(1.2, Math.min(fim, s + dt * vel)); G.slice(1).forEach((g, i) => camp.levar(g, s - i * 1.1, i ? .35 : -.2)); const p = camp.noTrajeto(s), c = mira(p); fixarCamera(c, noChao(p.x, p.z, .9)); if (tochas[0]?.visible) camp.fogueira.emprestar(noChao(p.x, p.z, 1.5).lerp(c, .12)); requestAnimationFrame(chegam); })(); som.estrela(); await espera(1200); lente.alvo = 1.15;
  await decidirNaNoite(noite, { contar, mover: v => { vel = v; }, luzes(k) { if (k === 'nossas') { camp.acenderTochas(); som.colher(); } if (k === 'sem') { camp.fogueira.emprestar(); camp.fogueira.mostrar(false); definirFogo(false); tochas.forEach(t => { t.visible = false; }); } if (k === 'deles') { camp.fogueira.mostrar(true); definirFogo(true); tochas.forEach(t => { t.visible = true; }); } } }); anda = false;
  await escuro([], () => { const { q, vista } = vistaDaChegada(G); G.slice(1).forEach((g, i) => { camp.levar(g, q - i * .5, i ? .55 : -.35); g.userData.s = q; }); fixarCamera(...vista); camp.fogueira.emprestar(vista[0].clone().lerp(G[1].position, .4).setY(vista[0].y + .5)); lente.alvo = .25; aHora(1.86); sombra(); }); await contar(noite.visita, 'Família do litoral');
  await concluir(3, 'portal', ['infraestrutura', 'defesa']); await escuro(['Amanheceu.'], () => { G.forEach(g => { g.visible = false; }); camp.fogueira.emprestar(); camp.acenderTochas(false); aAldeia(); soltarLente(); aHora(HORA.portal); J.camera = 'jogador'; }); entrar('portal'); return fazerPortal();
}

// ---------- etapa 4: o portal, as letras e as paradas
// vista de quem chega, desviando de casas, árvores e do posto de vigia
const vistaDoPortal = (giro, h, alto, perto = 1) => { const E = entrada, l = [giro, -giro, giro * .6, -giro * .6, giro * 1.35, -giro * 1.35, 0].map((g, i) => { const v = mirar(E, { D: (largo() ? 6 : 8.4) * perto, h, alto, giro: 0, de: { x: E.x - E.dx * Math.cos(g), z: E.z + Math.sin(g) } }); v.nota -= i * .06; return v; }); return l.sort((a, b) => b.nota - a.nota)[0].vista; };
// onde a família para: o ponto do caminho, perto da entrada, com a vista mais livre
const vistaDaChegada = G => { G.forEach(g => g.visible = false); const l = [1.6, .6, -.6, -1.8, -3].map((e, i) => { const q = camp.sEntrada + e, v = mirar(camp.noTrajeto(q), { D: 2.9, h: 1.6, alto: 1.15, de: camp.noTrajeto(q + 2.9), giro: 1.4 }); return { q, nota: v.nota - i * .05, vista: v.vista }; }).sort((a, b) => b.nota - a.nota)[0]; G.slice(1).forEach(g => g.visible = true); return l; };
const porPortal = degrau => { const e = camp.montarPortal(J.portal, J.feitoDe, { placa: J.boasVindas, pintar, degrau, nome: nomeNoPortal(J) }); e(1); sombra(); return e; };
async function fazerPortal() {
  maos(true); await aproximar(); await contar(falas6.portal); soltarLente(); camp.montarPortal({ x: 1.4, y: 1, z: 1 })(1); sombra(); await voar(...vistaDoPortal(.62, 2.2, 1.15, .74), 1.5); const E = entrada, zlado = cam.position.z > E.z ? -1 : 1, S = camp.sEntrada, [, a, b] = camp.chegarGente(3), dupla = [[a, -.42, 0], [b, .42, .1]], ir = v => dupla.forEach(([g, l, d]) => camp.levar(g, v - d, l)); let s = S - 3.4; camp.chegam[0].visible = false; dupla.forEach(([g]) => { g.userData.s = null; if (g.userData.tocha) g.userData.tocha.visible = false; }); ir(s);
  const andar = async (ate, ms) => { const de = s; await animar(ms, k => ir(s = de + (ate - de) * k)); }, folgaZ = () => camp.portal.fundo / 2;
  J.portal = await puxarPortal(portal, { contar, camp, zlado, sombra, refazer: f => camp.montarPortal(f)(1), passo: { vir: () => andar(S - .45 - folgaZ(), 1700), bater: () => andar(S - 1.1 - folgaZ(), 420), olhar: () => espera(500), passar: () => andar(S + 2.4, 2600), voltar() { s = S - 3.4; dupla.forEach(([g]) => { g.userData.s = null; }); ir(s); }, sair() { dupla.forEach(([g]) => { g.visible = false; }); } } });
  J.feitoDe = await escolherMaterial(portal.material, q => { camp.montarPortal(J.portal, q)(1); sombra(); }, contar); const e = porPortal('nada'); som.bater(); await animar(1000, e); som.tambores(); sombra(); premiar('codigo', 3); ganhar(2); entrar('letras'); await espera(500); return criarAlfabeto();
}
// o alfabeto: desenhar as letras do nome, gravar o nome na viga do portal e escrever uma palavra no computador. Nada se perde se a dupla sair no meio
async function criarAlfabeto(depois = false) {
  maos(true); if (!alfabetoInteiro(J.letras)) { if (J.camera === 'jogador') await aproximar(); await contar(falas6.letras); soltarLente(); J.letras = await desenharLetras($('#pintura'), J, l => { J.letras = l; salvar(); }); salvar(); } soltarLente();
  if (daParaGravar(J)) { await gravarNome(depois ? 'rampa' : 'nada'); await contar(falas6.nome); } J.palavra = (await escreverPalavra(J)).palavra; premiar('codigo', 3); guardarCarta('boi', 'adlam'); salvar(); if (depois) { maos(false); return; }
  entrar('paradas'); return montarParadas();
}
// a dupla grava o próprio nome na viga, uma batida por vez
async function gravarNome(degrau) {
  const tela = vigaDoNome(J, 0), por = k => { vigaDoNome(J, k, tela); if (camp.portal.texNome) camp.portal.texNome.needsUpdate = true; }; camp.montarPortal(J.portal, J.feitoDe, { placa: J.boasVindas, pintar, degrau, nome: tela })(1); sombra(); const [de, alvo] = vistaDoPortal(.3, 1.9, 1.7); alvo.y = altura(entrada.x, entrada.z) + camp.portal.alt + .35; await voar(de, alvo, 1.6);
  await gravar(J, por);
  som.tambores(); await espera(1700);
}
let imagens = null; const luzDoDia = () => { const h = J.hora; aHora(.75); return h; };
// a foto da Jornada 2; quem não passou por ela ganha uma foto do acampamento deste cenário
function fotografarCampo() { const h = luzDoDia(), f = fogoEm; acender('campo'); cam.position.set(2, altura(0, 0) + 6.2, 13.5); cam.rotation.set(0, 0, 0); cam.lookAt(1.5, altura(0, 0) + .3, 1); const i = fotografar(1000, 560, 48, []).imagem; acender(f || 'aldeia'); aHora(h); return i; }
async function prepararImagens() { imagens ||= await imagensDasParadas(J, { foto: lerSave(2)?.foto || fotografarCampo, mapa: lerSave(3)?.mapa, planta: lerSave(4)?.planta }); return imagens; }
const porParadas = () => { camp.montarParadas(imagens, paradas6, J.consertos.includes('letra') ? null : PARADAS[1]); sombra(); };
// de onde se vê cada parada: do outro lado do caminho
const daParada = i => { const p = camp.paradas[i], a = camp.noTrajeto(p.s), k = largo() ? .75 : 1.35, x = a.x + (a.x - p.x) * k, z = a.z + (a.z - p.z) * k; return folga(x, z) > .1 ? [noChao(x, z, 1.6), noChao(p.x, p.z, 1.35)] : mirante({ x: p.x, z: p.z }, { D: largo() ? 3.2 : 4, h: 1.6, alto: 1.35, de: a, giro: 1 }); };
async function montarParadas() {
  maos(true); if (J.camera === 'jogador') await aproximar(); const fotos = prepararImagens(); await contar(falas6.paradas); soltarLente(); await fotos; camp.lugaresDasParadas(PARADAS); camp.montarParadas(imagens, paradas6, null, 0); const miudo = J.consertos.includes('letra') ? null : PARADAS[1];
  await porParadasEmOrdem(montagem, { contar, nomes: paradas6, imagens, ordem: PARADAS, erguer: n => { camp.montarParadas(imagens, paradas6, miudo, n); sombra(); return camp.paradas[n - 1].g; }, ir: i => voar(...daParada(i), i ? 2 : 1.6) }); premiar('codigo', 2); await voar(...vistaDoPortal(.3, 1.9, 1.7), 2.2); const B = boasVindas; J.boasVindas = await ui.escrever(B.titulo, B.nota, 70, { botao: B.botao, min: 8, modelo: B.modelo }); camp.porSetas(); porPortal('degrau'); for (let i = 0; i < 3; i++) setTimeout(som.bater, i * 220); som.tambores(); await espera(1500);
  ganhar(2); guardarCarta('museu'); await concluir(4, 'teste'); entrar('teste'); return comecarTeste();
}

// ---------- etapa 5: a visitante anda sozinha; a dupla observa, descobre o que falta e arruma o lugar
const V6 = { s: 0, parou: null, anda: false, ate: null }, visitante = () => camp.chegam?.[0], ONDE = () => ({ letra: camp.paradas[1].s, rampa: camp.sEntrada - 1.7 }), VEL = 1.15;
const falta = () => TESTES.find(k => !J.consertos.includes(k));
async function comecarTeste() {
  maos(true); if (J.camera === 'jogador') await aproximar(); await contar(falta() ? falas6.teste : teste.deNovo); soltarLente(); return falta() ? proximoTrecho(falta() === 'letra' ? teste.comeca : teste.segue) : segundaVisita();
}
// cada trecho começa alguns passos antes do lugar em que ela vai parar
async function proximoTrecho(texto) {
  await escuro([texto], () => { const g = camp.chegarGente(1)[0], s = Math.max(1.5, ONDE()[falta()] - 5); Object.assign(V6, { s, parou: null, anda: false, dito: '' }); g.visible = true; g.userData.s = null; g.userData.tocha.visible = false; camp.levar(g, s); acompanhar(s - 3.4); aHora(HORA.teste); });
  J.etapa = 'teste2'; J.camera = 'jogador'; maos(false); guiarVisita(); ui.passo(5); controle(true); await espera(900); V6.anda = true;
}
// põe a dupla atrás da visitante, fora do caminho
function acompanhar(s) {
  const g = visitante().position, a = camp.noTrajeto(Math.max(.5, s)); let m0 = null, n = -9;
  for (let i = 0; i < 24; i++) for (const d of [3.2, 3.8, 2.7]) { const u = i / 24 * Math.PI * 2, x = g.x + Math.sin(u) * d, z = g.z + Math.cos(u) * d, t = Math.max(0, Math.min(1, -(x * (g.x - x) + z * (g.z - z)) / (d * d))), fogo = Math.hypot(x + (g.x - x) * t, z + (g.z - z) * t), v = Math.min(.4, folga(x, z)) - (fogo < 1.2 ? 1 : 0) + ((g.x - x) * a.ux + (g.z - z) * a.uz) / d * .5; if (v > n) { n = v; m0 = [x, z]; } }
  porJog(...m0, g.x, g.z);
}
function guiarVisita() { const g = visitante(), p = g.position; J.alvo = { x: p.x, z: p.z, h: 1.95, nome: V6.parou ? 'Ela parou' : 'Visitante' }; const t = V6.parou ? teste.parou : teste.objetivo, n = V6.parou ? teste.perto : teste.nota.replace('{n}', TESTES.filter(k => J.consertos.includes(k)).length); if (V6.dito !== t + n) { V6.dito = t + n; ui.objetivo(t, n, m[5]); } }
async function entender(k) {
  const q = teste[k], g = visitante(), u = g.position, S = camp.sEntrada; maos(true); await voar(...mirante({ x: u.x, z: u.z }, { D: 3.4, h: 1.9, alto: 1.05, de: jog }), .9); await contar(q.pensa, 'Visitante');
  if (k === 'letra') { const p = camp.paradas[1], de = camp.noTrajeto(V6.s), f = largo() ? .95 : 1.25; g.visible = false; await voar(noChao(p.x + (de.x - p.x) * f, p.z + (de.z - p.z) * f, 1.6), noChao(p.x, p.z, 1.4), .9); await aumentarLetra(q, { contar, quem: 'Visitante', camp }); }
  else {
    const E = entrada, l = [1, -1].sort((a, b) => folga(E.x - E.dx * 3.4, E.z + b * 4) - folga(E.x - E.dx * 3.4, E.z + a * 4))[0], K = largo() ? 1 : 1.45; await voar(noChao(E.x - E.dx * 3.6 * K, E.z + l * 4.4 * K, 1.9 * K), noChao(E.x - E.dx * 1.1, E.z, .55), 1); let s = V6.s; const andar = async (ate, ms) => { const de = s; await animar(ms, t => camp.levar(g, s = de + (ate - de) * t)); }; await andar(S - 3.2, 1200);
    let feito = false; await esticarRampa(q, { contar, quem: 'Visitante', camp, sombra, refazer(d) { if (d === 'rampa') return porPortal('rampa'); if (!feito) { feito = true; porPortal('nada'); } camp.porRampa(d.c); }, async subir(ok) { const topo = S - camp.portal.fundo / 2; if (ok) return andar(S + 1.6, 3000); await andar(topo - .5, 1100); som.tropeco(); await andar(S - 3.2, 600); } });
  }
  if (k !== 'letra') g.visible = true;   // na placa, a dupla vê o resultado sem ninguém na frente
  premiar('codigo', 2); J.consertos.push(k); salvar(); await contar(q.saber); if (k === 'letra') porParadas(); sombra(); som.tambores(); V6.parou = null; if (falta()) return proximoTrecho(teste.segue); await contar(teste.deNovo); return segundaVisita();
}
// a segunda visita, vista do alto: agora ela chega sem parar
async function segundaVisita() {
  J.etapa = 'teste2'; V6.anda = false; V6.parou = null; maos(true); const fim = camp.comprimento - .4, k = largo() ? 1 : 1.6; let g, f; const vai = s => { camp.levar(g, s); camp.levar(f, Math.max(.1, s - 1.5), .25); }, seguir = s => { const p = camp.noTrajeto(s), q = camp.noTrajeto(s + 3), v = J.terra === 'varzea' ? 1 : -1; return [ponto(p.x + 5.4 * k * v, altura(p.x, p.z) + 6.4 * k, p.z + 4.4 * k * v), noChao(q.x, q.z, .8)]; };
  await escuro([], () => { [g, f] = camp.chegarGente(2); for (const q of [g, f]) { q.userData.s = null; q.userData.tocha.visible = false; } vai(1.6); aHora(.95); acender('campo'); fixarCamera(...seguir(1.6)); sombra(); }); const T1 = 10, pos = seguir(1.6), olho = pos[0].clone(), mira = pos[1].clone(); let ult = 0; M.camera = () => { cam.position.copy(olho); cam.lookAt(mira); }; J.camera = 'livre';
  await animar(T1 * 1000, q => { const s = 1.6 + (fim - 1.6) * q; vai(s); const [a, b] = seguir(s), c = 1 - Math.exp(-(q - ult) * T1 * 2.2); ult = q; olho.lerp(a, c); mira.lerp(b, c); if (s > camp.sEntrada * .5) acender('aldeia'); }); som.acerto(); const p = camp.noTrajeto(fim), c = camp.praca; fixarCamera(noChao(c.x + (c.x - p.x) * .1 + .6, c.z + (c.z - p.z) * .1 + .5, 1.6), noChao(p.x, p.z, 1.2)); { const w = largo() ? .95 : .74, l = [w, -w].sort((a, b) => folga(p.x - p.uz * b, p.z + p.ux * b) - folga(p.x - p.uz * a, p.z + p.ux * a))[0]; camp.levar(f, fim - .3, l); if (!largo()) fixarCamera(noChao(c.x + (c.x - p.x) * .16, c.z + (c.z - p.z) * .16, 1.6), noChao((p.x + f.position.x) / 2, (p.z + f.position.z) / 2, 1)); } for (const q of [g, f]) { q.userData.anda = false; q.rotation.y = q.userData.olharBase = Math.atan2(c.x - q.position.x, c.z - q.position.z); } lente.alvo = .25; await contar(teste.chegou, 'Visitante'); premiar('codigo', 2);
  await voar(...mirante({ x: f.position.x, z: f.position.z }, { D: 2.5, h: 1.65, alto: 1.2, giro: 1.2 }), .9); await contar(teste.filho, 'Filho'); const e = await contarPlanta(descrever, { terra: J.terra, pecas: J.pecas, simbolos: J.simbolos, frases: partesDaPlanta(J), falar: lerAlto }); premiar('codigo', e ? 1 : 2); await contar(teste.ouviu, 'Filho');
  await escuro([], () => { const q = camp.lugarPerto(camp.praca, [2.7, 3.1, 3.6], { min: .5, longe: .6 }); g.position.set(q.x, altura(q.x, q.z), q.z); g.rotation.y = g.userData.olharBase = Math.atan2(c.x - q.x, c.z - q.z); { const w = camp.lugarPerto(q, [.95, 1.2, 1.5], { min: .4, longe: .6 }); f.position.set(w.x, altura(w.x, w.z), w.z); f.rotation.y = f.userData.olharBase = Math.atan2(c.x - w.x, c.z - w.z); } aAldeia(); soltarLente(); J.camera = 'jogador'; }); entrar('hoje'); return verHoje();
}
// três fotos da aldeia da dupla, para a capa do guia
const VISTAS_CAPA = { chegada: () => vistaDoPortal(.3, 1.9, 1.7), alto: () => { const p = camp.praca, s = J.terra === 'varzea' ? 1 : -1; return [ponto(p.x + 11 * s, altura(p.x, p.z) + 11, p.z + 7 * s), noChao(p.x, p.z)]; }, fogo: () => mirante(camp.praca, { D: 6.4, h: 2.3, alto: .8, de: ancora(), giro: 3 }) };
function fotoDaCapa(k) { const h = luzDoDia(), f = fogoEm, gente = (camp.chegam || []).filter(g => g.visible); gente.forEach(g => g.visible = false); acender('aldeia'); const [de, alvo] = VISTAS_CAPA[k](), p = cam.position.clone(), q = cam.quaternion.clone(); cam.position.copy(de); cam.up.set(0, 1, 0); cam.lookAt(alvo); const i = fotografar(1200, 480, 40, []).imagem; cam.position.copy(p); cam.quaternion.copy(q); gente.forEach(g => g.visible = true); acender(f || 'aldeia'); aHora(h); return i; }
const guiaPronto = async () => comporGuia(J, camp, await prepararImagens(), casasSolidas(), VISTAS_CAPA[J.capa] ? fotoDaCapa(J.capa) : null);
async function verHoje() {
  J.capa ||= 'alto'; const d = perguntaFinal6, fora = [], ordem = d.opcoes.map((_, i) => i).sort(() => Math.random() - .5); let ok = false; maos(true); await aproximar(); await contar(falas6.hoje); await aproximar('pergunta');
  while (!ok) await ui.perguntar({ sobre: 'A última pergunta do ancião', pergunta: d.pergunta, opcoes: ordem.map(i => d.opcoes[i]), fora, dica: d.dica, contas: () => J.contas }, i => { ok = ordem[i] === d.certa; if (ok) { premiar('codigo', fora.length ? 1 : 2); LIMITE.forEach((n, d) => { while (J.contas.filter(x => x === d).length < n) J.contas.push(d); }); if (!J.contas.includes(3)) J.contas.push(3); } else fora.push(i); return { certo: ok, titulo: reagir(ok), texto: ok ? d.explicacao : d.dica, botao: ok ? 'Continuar' : 'Tentar de novo' }; });
  enquadrar('fala'); await contar(falas6.fim); await afastar(); som.tambores(); maos(false); entrar('fim'); await escuro(['Um lugar também conta uma história.'], () => { aAldeia(); aHora(HORA.fim); J.camera = 'jogador'; }); painelFinal();
}
function painelFinal() {
  controle(false); ui.livre(c => {
    c.classList.add('com-final', 'com-final6'); const f = el('div'), t = el('div', null, 'mapa-t'), g = el('div', null, 'botoes-f'), botao = (nome, cl, faz) => { const b = el('button', nome, cl); b.onclick = () => { som.toque(); faz(); }; return b; }, depois = async f => { ui.fecharPainel(); await f(true); salvar(); etapas.fim(); painelFinal(); }, mais = (nome, ...x) => { const q = el('details', null, 'mais-f'), r = el('summary', nome); q.append(r, ...x); return q; };
    f.append(guiaNaTela(J, guiaPronto), botao(capas.trocar, 'vazio', async () => { ui.fecharPainel(); J.capa = await escolherCapa(Object.fromEntries(Object.keys(VISTAS_CAPA).map(k => [k, fotoDaCapa(k)]))); salvar(); painelFinal(); }), ...(temAlfabeto(J) ? [mais(letras6.depois.replace('Criar o', 'O'), ...nossoAlfabeto(J), salvarAlfabeto(J))] : []), mais('Fontes e autoria', listaCreditos(J)));
    const ver = botao(visita.entrar, 'cheio', () => { ui.fecharPainel(); visitar(); }); g.append(botao('Ir para a Jornada 7', 'cheio', () => abrirJornada(7)), botao('Passear pela aldeia', 'vazio', () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }), botao('Encerrar por hoje', 'vazio', () => location.reload()));
    t.append(el('h2', 'Jornada 6 concluída!', 'certo'), el('p', `A civilização virtual do ${doPovo(J)} está aberta à visita.`), ver); if (!J.canoa) t.append(botao(canoa6.depois, 'vazio', () => depois(fazerCanoa))); if (!temAlfabeto(J)) t.append(el('p', letras6.faltou, 'nota'), botao(letras6.depois, 'vazio', () => depois(criarAlfabeto))); t.append(ui.colar(J.contas), ui.selos(J.selos, true), el('p', agora6, 'nota'), g); c.append(f, t);
  }, true);
}

// ---------- o modo visita: qualquer pessoa percorre a civilização, do acampamento à aldeia
let lidas = new Set();
async function visitar() {
  await escuro(nomear(visita.inicio), async () => { await prepararImagens(); lidas = new Set(); camp.chegam?.forEach(g => { g.visible = false; g.userData.ob.r = 0; }); sentarNaAldeia(); let s = 1.3; while (s < 3 && folga(camp.noTrajeto(s).x, camp.noTrajeto(s).z) < .1) s += .1; const p = camp.noTrajeto(s), q = camp.noTrajeto(s + 3); porJog(p.x, p.z, q.x, q.z); acender('campo'); aHora(HORA.fim); J.camera = 'jogador'; sombra(); }); J.etapa = 'visita'; guiarModoVisita(); controle(true);
}
function guiarModoVisita() { const i = [0, 1, 2, 3].find(i => !lidas.has(i)), p = camp.paradas[i]; J.alvo = p ? { x: p.x, z: p.z, h: 2.4, nome: `Parada ${i + 1}` } : ancora(); ui.objetivo(visita.objetivo, visita.paradas.replace('{n}', lidas.size), visita.titulo); }
async function abrirParada(i) { controle(false); await prepararImagens(); const p = camp.paradas[i]; await olharPara(p.x, altura(p.x, p.z) + 1.5, p.z, 400); await lerParada(p.id, i + 1, imagens[p.id], J.etapa === 'visita' ? visita.proxima : 'Voltar', p.id === 'mapa' ? 'Contornos: Natural Earth, domínio público.' : '', `dupla do ${doPovo(J)}`, descricaoDe(J, p.id)); lidas.add(i); if (J.etapa === 'visita') { guiarModoVisita(); if (lidas.size === 4) return fimDaVisita(); } controle(true); }
function fimDaVisita() { som.tambores(); return ui.livre(c => { const a = el('button', 'Conhecer a aldeia', 'cheio'), b = el('button', visita.sair, 'vazio'); a.onclick = () => { som.toque(); ui.fecharPainel(); J.etapa = 'fim'; etapas.fim(); controle(true); }; b.onclick = () => { som.toque(); ui.fecharPainel(); J.etapa = 'fim'; etapas.fim(); painelFinal(); }; c.append(el('h2', visita.fim, 'certo'), el('p', visita.fimTexto), el('p', visita.pergunta, 'pista'), a, b, el('h3', 'Fontes e autoria'), listaCreditos(J)); }); }

// ---------- a cada quadro
M.aoQuadro = (dt, t) => {
  est?.atualizar(dt, t, J.suave, cam.position);
  if (ctl.ativo && camp.naVila) { const a = Math.hypot(jog.x, jog.z), p = camp.praca, b = Math.hypot(jog.x - p.x, jog.z - p.z); if (J.etapa === 'andar') { if (fogoEm === 'campo' && a > 9 && b < a + 5) { sentarNaAldeia(); acender('aldeia'); guiarAndar(); sombra(); } if (J.marcos > 2 && !lendo && Math.hypot(jog.x - entrada.x, jog.z - entrada.z) < 2.6) procurarAgua(); } else if (fogoEm === 'campo' ? b + 2 < a : a + 2 < b) acender(fogoEm === 'campo' ? 'aldeia' : 'campo'); }
  if (J.etapa === 'teste2' && ctl.ativo && visitante()) {
    const g = visitante(); if (V6.anda) { const k = falta(), ate = ONDE()[k], longe = Math.hypot(g.position.x - jog.x, g.position.z - jog.z) > 11; if (!longe) V6.s = Math.min(ate, V6.s + dt * VEL); camp.levar(g, V6.s); if (V6.s >= ate) { V6.anda = false; V6.parou = k; som.conta(); if (k === 'letra') { const p = camp.paradas[1]; g.userData.olharBase = Math.atan2(p.x - g.position.x, p.z - g.position.z); } if (Math.hypot(g.position.x - jog.x, g.position.z - jog.z) > 3.6) ui.aviso(teste.aviso, 3000); } } guiarVisita();
  }
  if (!ctl.ativo || Math.floor(t * 2) === Math.floor((t - dt) * 2)) return; if (J.etapa === 'intrusos') guiarIntruso();
};
M.aoAbrirDiario = async () => { controle(false); await diario6(J, passo()); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); if (J.etapa === 'visita') { J.etapa = 'fim'; etapas.fim(); return painelFinal(); } await ui.caminho(passo(), 'O caminho da Jornada 6', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

// a tela inicial já mostra a aldeia da dupla, com o caminho e o portal de exemplo
clima(.85); definirFogo(true); { const s = lerSalvo() || lerSave(5) || lerSave(4); if (s) ['terra', 'pecas', 'material', 'oficinas', 'simbolo'].forEach(k => { if (s[k] !== undefined && s[k] !== null) J[k] = s[k]; }); } prepararVila(); acender('aldeia'); aHora(.62); telaInicial({ n: 6, salvo: lerSalvo(), inicio: 'Entrar na aldeia', retomar, comecar }); iniciarLaco();
window.jogo = { J, jog, ctl, abranger, casas, daPaisagem, daParada, mirar, vistaDaChegada, vistaDoPortal, porPortal, porParadas, camp, render, mundo, L, V, V6, cam, cena, lente, altura, fixarCamera, aHora, clima, prepararVila, aAldeia, aoAcampamento, mirante, VISTA, temSaida, folga, noMundo, noChao, acender, alvosDaVigia, casasSolidas, fotografarCampo, prepararImagens, comporGuia, guiaPronto, fotoDaCapa, visitar, falta, estaleiro, NO_RIO, porCanoa, get entrada() { return entrada; }, nivel: fixarNivel };   // para testes
