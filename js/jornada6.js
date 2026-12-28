// Roteiro da Jornada 6: Construção digital
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { criarVisita } from './visita.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, guardarCarta, achados, criarAchar, conta, escuro, abrirSom, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas6, missoes6, abertura6, falas6, nomes6, respostasTempo, textosTempo, intrusos, canoa6, perguntaCanoa, guardar, obra, noite, paradas6, boasVindas, teste, perguntaFinal6, visita, capas, cartas6, agora6, letras6 } from './conteudo6.js';
import { AREAS, doModelo, noMundo, conferir, conferir5, crescer, resolver5 } from './planta.js';
import { PARTIDA, acharEntrada, avaliar, caminhoBom, melhorVigia, vePonto, oQueTapa, podeVigia } from './caminho.js';
import { montarTempo, ligarPorques, descreverPlanta, descricaoDe, escolherCapa, tracarCaminho, escolherPoco, levarAgua, equilibrar, pintarCanoa, lerCeleiro, testarObra, porVigia, bomPortal, modelarPortal, escolherMaterial, imagensDasParadas, ordenarParadas, lerParada, listaCreditos, comporGuia, guiaNaTela, diario6, doPovo } from './paineis6.js';
import { criarEstaleiro, escavar, PORTO, NA_AGUA } from './canoa.js';
import { paradas } from './conteudo3.js';
import { governos } from './conteudo5.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { lerSave } from './qual.js';
import { telaInicial } from './inicio.js';
import { completarMoeda, temMoeda, quadroDePrecos } from './moeda.js';
import { desenharLetras, escreverPalavra, vigaDoNome, nomeNoPortal, daParaGravar, gravar, alfabetoInteiro, temAlfabeto, nossoAlfabeto, salvarAlfabeto } from './letras.js';

const { $, el } = ui; ui.etapas = etapas6; const COISAS = Object.keys(intrusos), PARADAS = Object.keys(paradas6), DUVIDAS = Object.keys(teste.duvidas), achou = () => `${J.examinados.length} de ${COISAS.length} coisas examinadas`;
Object.assign(J, { terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', combinados: {}, governo: null, limite: null, oficinas: [], pote: null, cestos: null, regra: null, ensino: null, normas: {}, textos: {}, desenhos: {}, forma: 'roda', rota: [], examinados: [], porques: false, tracado: [], vigia: null, portal: null, feitoDe: 'madeira', boasVindas: '', consertos: [], capa: null, canoa: null, letras: null, palavra: '' });
const camp = M.camp = criarVisita(cena, mundo), V = camp.visoes, L = camp.lugares; camp.pes = jog;
const nomear = l => l.map(t => t.replaceAll('{povo}', doPovo(J))), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), nomeDe = n => nomes6[n] || n, tudo = () => [...J.pecas, ...J.oficinas];
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; }, pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; }, esperado = n => J.etapa === 'guardar' && n === 'Caçador';
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', ativa: () => !/titulo|abrindo|teste2/.test(J.etapa), fazer: falarAnciao }, () => g.position.x, () => g.position.z); const n = g.userData.nome;
  acao({ r: 2.7, prior: () => esperado(n), texto: () => esperado(n) ? guardar.acao : 'Conversar', ativa: () => g.visible && !/titulo|abrindo|chegada/.test(J.etapa), fazer: async () => { if (esperado(n)) return noCeleiro(); controle(false); await olharPessoa(g); await ui.falar(nomeDe(n), [falas6.outros[n]]); controle(true); } }, () => g.position.x, () => g.position.z);
});
COISAS.forEach(k => acao({ r: 2.9, prior: true, texto: textosTempo.acao, ativa: () => J.etapa === 'intrusos' && !J.examinados.includes(k), fazer: () => examinar(k) }, () => camp.intrusos?.[k]?.x ?? 999, () => camp.intrusos?.[k]?.z ?? 999));
acao({ r: 3.4, prior: true, texto: teste.acao, ativa: () => J.etapa === 'teste2' && !!V6.parou, fazer: () => entender(V6.parou) }, () => visitante()?.position.x ?? 999, () => visitante()?.position.z ?? 999);
[0, 1, 2, 3].forEach(i => acao({ r: 3, prior: true, texto: visita.ler.replace('{n}', i + 1), ativa: () => /visita|fim/.test(J.etapa) && !!camp.paradas, fazer: () => abrirParada(i) }, () => camp.paradas?.[i].x ?? 999, () => camp.paradas?.[i].z ?? 999));

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-6', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'combinados', 'governo', 'limite', 'oficinas', 'pote', 'cestos', 'regra', 'numeros', 'moeda', 'ensino', 'normas', 'textos', 'desenhos', 'forma'];
const GUARDAR = [...DE_ANTES, 'contas', 'examinados', 'ganhou', 'porques', 'tracado', 'vigia', 'portal', 'feitoDe', 'boasVindas', 'consertos', 'capa', 'canoa', 'letras', 'palavra'];
const ORDEM = ['intrusos', 'tempo', 'traco', 'andar', 'agua', 'canoa', 'guardar', 'obra', 'vigia', 'portal', 'letras', 'paradas', 'teste', 'hoje', 'fim'];   // pontos em que o progresso é salvo
const lerSalvo = () => { const s = lerSave(6); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) })); return true; } catch { return false; } }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: Geografia', 'Etapa 3 de 5: Geografia e História', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Inclusão Digital'];
const PASSO = { intrusos: 1, tempo: 1, traco: 2, andar: 2, agua: 2, canoa: 2, guardar: 3, obra: 3, vigia: 3, portal: 4, letras: 4, paradas: 4, teste: 5, teste2: 5, hoje: 5, fim: 6, visita: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { intrusos: .65, tempo: .9, traco: .7, andar: .85, agua: 1, canoa: .9, guardar: 1, obra: 1.1, vigia: 1.6, portal: .7, letras: .8, paradas: .9, teste: .8, hoje: 1.3, fim: .8 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  intrusos() { guiarIntruso(); ui.missao(1, missoes6[1]); },
  tempo() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', achou(), m[1]); },
  traco() { J.alvo = ancora(); ui.objetivo('Trace o caminho com o ancião', J.tracado.length > 1 ? 'O traçado já começou' : 'O acampamento é a partida', m[2]); ui.missao(2, missoes6[2]); },
  andar() { guiarAndar(); },
  agua() { J.alvo = ancora(); ui.objetivo('Procure água com o ancião', 'O caminho já está aberto', m[2]); },
  canoa() { J.alvo = ancora(); ui.objetivo('Faça uma canoa com o ancião', 'O rio também é um caminho', m[2]); },
  guardar() { guiarPessoa('Caçador'); ui.objetivo(guardar.objetivo, 'O guarda espera por vocês', m[3]); ui.missao(3, missoes6[3]); },
  obra() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', 'Vem uma chuva grande', m[3]); },
  vigia() { J.alvo = ancora(); ui.objetivo('Escolha o posto de vigia com o ancião', 'A noite está chegando', m[3]); },
  portal() { J.alvo = ancora(); ui.objetivo('Modele o portal com o ancião', 'Falta a porta da aldeia', m[4]); ui.missao(4, missoes6[4]); },
  letras() { J.alvo = ancora(); ui.objetivo('Crie as letras do povo com o ancião', 'O portal está de pé', m[4]); },
  paradas() { J.alvo = ancora(); ui.objetivo('Monte as paradas com o ancião', 'O portal já tem o nome do povo', m[4]); },
  teste() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'Alguém vem visitar', m[5]); ui.missao(5, missoes6[5]); },
  hoje() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'É o último passo da jornada', m[5]); },
  fim() { J.alvo = null; ui.objetivo('Jornada 6 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
async function concluir(n, proxima, premios, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await ui.missaoCompleta(n, missoes6[n], premios, novos, ok, J.contas, achados.splice(0)); }
const aHora = v => { camp.vento = v > 1.3 ? .1 : 1; mundo.definirHora(J.hora = J.horaAlvo = v); }, clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; }, sombra = () => { render.shadowMap.needsUpdate = true; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null, animar = (seg, f) => new Promise(ok => { const t0 = performance.now(), p = () => { const k = Math.min(1, (performance.now() - t0) / (seg * 1000)); f(k); k < 1 ? requestAnimationFrame(p) : ok(); }; p(); });
const perto = (l, d) => l.sort((a, b) => Math.hypot(d(a).x - jog.x, d(a).z - jog.z) - Math.hypot(d(b).x - jog.x, d(b).z - jog.z))[0], folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r - .32));
// procura um ponto de vista livre de casas e copas; "de" é o lado preferido
const mirante = (foco, o) => mirar(foco, o).vista;
function mirar(foco, { D = 4.6, h = 2.6, alto = .35, giro = 2.4, de = camp.praca } = {}) {
  const u = Math.atan2(de.x - foco.x, de.z - foco.z), G = [...mundo.obstaculos, ...(camp.paradas || []).map(p => ({ x: p.x, z: p.z, r: .9 }))].filter(o => (o.r >= .9 || o.arvore && o.r > 0) && Math.hypot(o.x - foco.x, o.z - foco.z) > .7); let q = null, nota = -99;
  for (const k of [1, .84, 1.2]) for (let i = 0; i < 25; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .2; if (Math.abs(g) > giro) continue; const a = u + g, x = foco.x + Math.sin(a) * D * k, z = foco.z + Math.cos(a) * D * k; let f = .7; for (const o of G) { const t = Math.max(o.arvore ? .55 : .12, Math.min(1, ((o.x - foco.x) * (x - foco.x) + (o.z - foco.z) * (z - foco.z)) / (D * k) ** 2)), d = Math.hypot(foco.x + (x - foco.x) * t - o.x, foco.z + (z - foco.z) * t - o.z); f = Math.min(f, d - (o.arvore ? 2.4 : o.r + (o.r > 1.3 ? 1.25 : .75))); } for (const w of camp.todos) if (w.visible) f = Math.min(f, Math.hypot(w.position.x - x, w.position.z - z) - 1.7); f -= Math.abs(g) * .22 + Math.abs(k - 1) * .5; if (f > nota) { nota = f; q = [x, z]; } }
  return { nota, vista: [noChao(...q, h), noChao(foco.x, foco.z, alto)] };
}
// repete a pergunta até a dupla acertar; devolve quantos erros houve. "erradas" explica cada resposta que não serve
async function insistir(q, { sobre, conta = null, certo = null, errado = 'Pense mais um pouco.', erradas = null, botao = 'Continuar', fixa = false, contexto = '' }) {
  const fora = [], ordem = q.opcoes.map((_, i) => i); if (!fixa) ordem.sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), fora, dica: q.dica, contexto, sempre: true, contas: conta === null ? null : () => J.contas }, i => { ok = ordem[i] === q.certa; if (!ok) fora.push(i); else if (conta !== null) { J.contas.push(conta); premiar(['memoria', 'territorio', 'codigo'][conta] || 'territorio', fora.length ? 1 : 2); } return { certo: ok, titulo: ok ? certo || reagir(true) : errado, texto: ok ? q.explicacao : erradas ? erradas[ordem[i]] : q.dica, botao: ok ? botao : 'Tentar de novo' }; });
  return fora.length;
}
const PERGUNTA = ['História', 'Geografia', 'Inclusão Digital'].map(d => 'O ancião pergunta: ' + d), perguntar = async (q, disc) => { await aproximar('pergunta'); return insistir(q, { sobre: PERGUNTA[disc], conta: disc }); };
const achar = criarAchar(cartas6);
const descobrir = async (id, titulo) => { guardarCarta(id); await ui.descoberta(titulo, [[id, cartas6[id]]]); };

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
  J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 6'); ui.passo(1); J.alvo = ancora();
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6600);
}
const alvosDaVigia = () => Array.from({ length: 8 }, (_, i) => camp.noTrajeto(2.5 + (camp.sEntrada - 3) * i / 7)), casasSolidas = () => mundo.obstaculos.filter(o => o.r > 0 && !camp.todos.some(g => g.userData.ob === o));
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); J.rota = lerSave(3)?.rota || []; J.examinados = J.examinados.filter(k => intrusos[k]); const etapa = s.etapa === 'intrusos' && J.examinados.length === COISAS.length ? 'tempo' : s.etapa, ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); J.salva = etapa; J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], async () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; prepararVila(); if (etapa === 'intrusos') camp.espalhar(COISAS.filter(k => k === 'espelho' || !J.examinados.includes(k))); else camp.espalhar(['espelho']);
    if (ja('andar')) { if (!caminhoBom(avaliar(J.tracado, mundo.obstaculos, entrada))) J.tracado = entrada.boa; camp.abrirCaminho(J.tracado, entrada); } if (ja('canoa')) camp.construirAgua(J.terra); if (ja('guardar')) porCanoa(); if (ja('vigia')) camp.construirObra(J.terra)(1);
    if (ja('portal')) { const o = casasSolidas(); if (!J.vigia || podeVigia(J.terra, J.vigia, o, camp.trajeto, tudo())) J.vigia = melhorVigia(J.terra, alvosDaVigia(), o, camp.trajeto, tudo()); camp.construirVigia(J.vigia)(1); }
    if (ja('letras')) { if (!J.portal || Object.values(bomPortal(J.portal)).some(x => x !== null)) J.portal = { x: 3, y: 3, z: 2 }; porPortal(ja('teste') ? J.consertos.includes('rampa') ? 'rampa' : 'degrau' : 'nada'); } if (ja('teste')) { await prepararImagens(); camp.lugaresDasParadas(PARADAS); porParadas(); camp.porSetas(); }
    etapa === 'traco' || etapa === 'andar' ? aoAcampamento() : aAldeia(); aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; sombra();
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  controle(false); camp.apontar(null); await aproximar();
  if (J.etapa === 'chegada') {
    if (!J.povo) { await dizer(falas6.semNome); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); }
    await dizer(falas6.chegada); await ui.caminho(1, 'O caminho da Jornada 6', 'São cinco etapas. Quando a última terminar, a jornada estará concluída.', 'Começar a etapa 1'); await afastar(); entrar('intrusos'); await linhaDoOlhar();
  } else if (J.etapa === 'tempo') return arrumarOTempo();
  else if (J.etapa === 'traco') return tracar();
  else if (J.etapa === 'andar' && fogoEm === 'aldeia' || J.etapa === 'agua') return procurarAgua();
  else if (J.etapa === 'canoa') return fazerCanoa();
  else if (J.etapa === 'obra') return segurarAgua();
  else if (J.etapa === 'vigia') return escolherVigia();
  else if (J.etapa === 'portal') return modelar();
  else if (J.etapa === 'letras') return criarAlfabeto();
  else if (J.etapa === 'paradas') return montarParadas();
  else if (J.etapa === 'teste') return comecarTeste();
  else if (J.etapa === 'hoje') return verHoje();
  else { await dizer([falas6.dicas[J.etapa] || falas6.dicas.fim]); await afastar(); etapas[J.etapa]?.(); }
  controle(true);
}

// ---------- etapa 1: quatro coisas estranhas, a linha do tempo e os porquês
function guiarIntruso() { const k = perto(COISAS.filter(k => !J.examinados.includes(k) && camp.intrusos[k]), k => camp.intrusos[k]); if (!k) return; const q = camp.intrusos[k]; camp.apontar(q.frente, .8); J.alvo = { x: q.x, z: q.z, h: q.h, nome: intrusos[k].alvo }; ui.objetivo(textosTempo.objetivo, achou(), m[1]); }
const VISTA = { lampada: { D: 3.1, h: 1.7, alto: 1.15 }, espelho: { D: 2.1, h: 1.35, alto: .75 }, milho: { D: 1.9, h: 1.35, alto: .35 }, roda: { D: 3, h: 1.6, alto: .45 } };
async function examinar(k) {
  const q = intrusos[k], o = camp.intrusos[k]; controle(false); camp.apontar(null); J.alvo = null; await voar(...mirante(o, { ...VISTA[k], de: k === 'espelho' ? o.frente : jog, giro: k === 'espelho' ? .7 : 2.4 }), 1); lado(true);
  const e = await insistir({ ...q, pergunta: textosTempo.pergunta, opcoes: respostasTempo }, { sobre: `Coisa ${J.examinados.length + 1} de ${COISAS.length}`, fixa: true, contexto: q.ver, certo: `${textosTempo.certo[q.certa]} ${q.nome}`, errado: textosTempo.errado }); lado(false); J.examinados.push(k); premiar('memoria', e ? 1 : 2); J.ganhou = (J.ganhou || 0) + (e ? 1 : 2);
  if (q.certa) { som.estrela(); await animar(J.suave ? .2 : 1.1, v => camp.some(k, v)); sombra(); } else achar('espelho'); await voltarAoJogo();
  if (J.examinados.length < COISAS.length) { salvar(); guiarIntruso(); } else { entrar('tempo'); ui.aviso('A aldeia voltou a ser só dela. Fale com o ancião.', 4200); } await linhaDoOlhar(); controle(true);
}
async function arrumarOTempo() {
  const antes = J.memoria; enquadrar('fala'); await dizer(falas6.intrusos); await montarTempo(); premiar('memoria', 2); conta(0); enquadrar('fala'); await dizer(falas6.porques); enquadrar('pergunta');
  const e = await ligarPorques(J); J.contas.push(0); premiar('memoria', e ? 1 : 2); J.porques = true;
  await concluir(1, 'traco', [['Achados', COISAS.length], ['Memória', J.memoria - antes + (J.ganhou || 6)]]); soltarLente(); await escuro(['No lugar do primeiro acampamento…'], () => { aoAcampamento(); aHora(HORA.traco); }); await aproximar(); return tracar();
}

// ---------- etapa 2: o caminho e a água
const doAlto = (de, ate) => { const x = (de.x + ate.x) / 2, z = (de.z + ate.z) / 2, k = largo() ? 1 : 1.7, s = J.terra === 'varzea' ? 1 : -1; return [ponto(x + 9 * k * s, altura(x, z) + 15 * k, z + 5 * k * s), noChao(x, z)]; };
async function tracar() {
  if (J.etapa !== 'traco') entrar('traco'); enquadrar('fala'); await dizer(falas6.acampamento); const antes = J.territorio; J.tracado = Array.isArray(J.tracado) ? J.tracado : []; await tracarCaminho(J.terra, { entrada, obst: mundo.obstaculos.filter(o => o !== camp.anciao.userData.ob), pecas: tudo(), pts: J.tracado, boa: entrada.boa }, salvar); premiar('territorio', 3); salvar();
  soltarLente(); J.alvo = null; ui.objetivo(''); await voar(...doAlto(PARTIDA, entrada), 1.6); camp.abrirCaminho(J.tracado, entrada); const G = camp.grupos.trilha.children, cortes = G.map(q => q.geometry.index?.count ?? q.geometry.attributes.position.count), bate = setInterval(som.escovar, 260); await animar(J.suave ? .3 : 2.6, k => G.forEach((q, i) => q.geometry.setDrawRange(0, Math.floor(cortes[i] / 3 * Math.min(1, k * 1.05)) * 3))); clearInterval(bate); G.forEach(q => q.geometry.setDrawRange(0, Infinity)); som.tambores(); sombra(); await espera(700); await voltarAoJogo(1.4);
  conta(1); achar('peabiru'); J.ganhou = J.territorio - antes; enquadrar('fala'); await dizer(falas6.tracado); await afastar(); entrar('andar'); await linhaDoOlhar(); controle(true);
}
function guiarAndar() { const la = fogoEm === 'aldeia', p = la ? ancora() : { ...entrada, h: 1.8, nome: 'Entrada da aldeia' }; J.alvo = p; ui.objetivo('Ande pelo caminho até a aldeia', la ? 'O ancião já está lá' : 'Siga as pedras claras', m[2]); }
async function procurarAgua() {
  if (J.etapa !== 'agua') entrar('agua'); enquadrar('fala'); const v = J.terra === 'varzea', antes = J.territorio; await dizer([...falas6.chegou, ...falas6.agua[J.terra]]); await (v ? escolherPoco() : levarAgua()); premiar('territorio', 2); soltarLente(); J.alvo = null;
  await escuro([], () => { const t = camp.construirAgua(J.terra); sombra(); fixarCamera(...mirante(t, { D: largo() ? 5 : 6.5, h: 2.7, alto: .7 })); lente.ay = .1; }); som.colher(); await ui.falar('Ancião', falas6.aguaPronta[J.terra], true); lente.ay = 0; aAldeia(); await voltarAoJogo(1); achar(v ? 'poco' : 'canal');
  J.ganhou = J.territorio - antes + (J.ganhou || 5); entrar('canoa'); await aproximar(); return fazerCanoa();
}
// a canoa de um tronco só, na beira do rio: escolher, escavar, equilibrar e pintar. "livre" é a canoa feita depois do fim, por quem jogou antes de ela existir
let est = null; const estaleiro = () => est ||= criarEstaleiro(cena, mundo, pintar), porCanoa = () => { if (!J.canoa) return; const e = estaleiro(); e.voltar(); e.aNagua(J.canoa).userData.pintar(J.canoa.tinta, J.canoa.faixa); e.descarregar(); e.naMargem(true); };
const NO_RIO = {   // de onde se vê cada momento: [ponto, alvo], a partir do lugar de trabalho
  troncos: () => { const k = largo() ? 1.18 : 1.35, { x, z } = PORTO; return [noChao(x, z + 7.8 * k, 4.6 * k), noChao(x, z + 1.2, 0)]; }, obra: () => { const k = largo() ? 1 : 1.75, { x, z } = PORTO; return [noChao(x + 1.5 * k, z + 2.7 * k, 2.5 * k), noChao(x, z, .45)]; },
  popa: () => { const k = largo() ? 1 : 1.35, y = est.nivel(); return [ponto(PORTO.x - 4.1 * k, y + 1.9 * k, NA_AGUA + .1), ponto(PORTO.x + .2, y + .1, NA_AGUA)]; }, proa: () => { const k = largo() ? 1 : 1.5, y = est.nivel(); return [ponto(PORTO.x + 3.3 * k, y + .95 * k, NA_AGUA + 2.5 * k), ponto(PORTO.x + 1.75, y + .25, NA_AGUA)]; }
};
async function fazerCanoa(livre = false) {
  const Q = canoa6, antes = [J.memoria, J.territorio], e = estaleiro(), A = { x: PORTO.x + 3.3, z: PORTO.z + 5.7 }, B = { x: PORTO.x + 1.4, z: PORTO.z + 5.9 }, junto = [['Jovem', -1.2, -1.75], ['Menina', .5, -1.95]].map(([n, x, z]) => { const g = quem(n); return { g, x: PORTO.x + x, z: PORTO.z + z, de: g.position.clone(), giro: g.userData.olharBase }; }); J.alvo = null; enquadrar('fala'); if (!livre) await dizer(falas6.canoa); soltarLente(); ui.objetivo('');
  await escuro([Q.lugar], () => { e.voltar(); e.troncos(true); camp.sentar(A.x, A.z, [B.x, B.z]); junto.forEach(q => { q.g.visible = false; }); porJog(B.x, B.z, A.x, A.z); camp.fogueira.mostrar(false); definirFogo(false); aHora(HORA.canoa); J.camera = 'jogador'; sombra(); });
  soltarLente(); lado(true); if (largo()) lente.ax = .29; await voar(...NO_RIO.troncos(), 1.3); let n = await insistir({ ...Q.tronco }, { sobre: Q.tronco.sobre, contexto: Q.tronco.ver, fixa: true, erradas: Q.tronco.erradas, errado: Q.tronco.errado, certo: Q.tronco.certo }); lado(false); premiar('territorio', n ? 1 : 2);
  await escuro([], () => { e.troncos(false); e.fase(0); junto.forEach(q => { q.g.visible = true; camp.mudar(q.g, q.x, q.z, [PORTO.x, PORTO.z]); }); sombra(); }); await aproximar(); await dizer(falas6.fogo); soltarLente(); lente.ay = largo() ? .1 : .12; await voar(...NO_RIO.obra(), 1.2); M.fogo = { ...PORTO }; definirFogo(true); n = await escavar({ est: { ...e, fase(k) { e.fase(k); sombra(); } }, textos: Q.escavar, suave: J.suave }); definirFogo(false); J.contas.push(0); som.conta(); premiar('memoria', n ? 1 : 2);
  await escuro([], () => { e.aNagua(); e.carregar(Q.peso.comeco); fixarCamera(...NO_RIO.popa()); lado(true); sombra(); }); await equilibrar((onde, d) => { e.carregar(onde); e.pender(d * .085); }); premiar('territorio', 1);
  e.descarregar(); e.pender(0); await voar(...NO_RIO.proa(), 1.4); J.canoa = await pintarCanoa(J.canoa || { tinta: 0, faixa: 0 }, f => { e.canoa.userData.pintar(f.tinta, f.faixa); }); lado(false); salvar(); som.tambores(); lente.ay = .08; const desliza = animar(J.suave ? .3 : 5, k => { e.canoa.position.x = PORTO.x + 5.5 * k * k; }); await espera(J.suave ? 100 : 700); await ui.falar('Ancião', falas6.navega, true); await desliza; lente.ay = 0;
  await escuro([], () => { junto.forEach(q => camp.mudar(q.g, q.de.x, q.de.z, [q.de.x + Math.sin(q.giro), q.de.z + Math.cos(q.giro)])); porCanoa(); fogoEm = null; camp.fogueira.mostrar(true); definirFogo(true); aAldeia(); aHora(livre ? HORA.fim : HORA.canoa); J.camera = 'jogador'; }); if (livre) { await descobrir('dufuna', Q.descoberta); return; }
  await aproximar(); await perguntar(perguntaCanoa, 1); achar('dufuna'); await concluir(2, 'guardar', [['Metros de caminho', Math.round(camp.sEntrada)], ['Memória', J.memoria - antes[0]], ['Território', J.territorio - antes[1] + (J.ganhou || 7)]]); enquadrar('fala'); await dizer(falas6.guardar); await afastar(); entrar('guardar'); await linhaDoOlhar(); controle(true);
}

// ---------- etapa 3: guardar e proteger
// a luz fica do lado livre da pessoa, de preferência o de quem vem da área coletiva
function guiarPessoa(n, h = 1.95) {
  const p = quem(n).position, u = Math.atan2(camp.praca.x - p.x, camp.praca.z - p.z); let q = null, nota = -9; for (let i = 0; i < 17; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .37, w = { x: p.x + Math.sin(u + g) * 1.05, z: p.z + Math.cos(u + g) * 1.05 }, f = Math.min(.3, folga(w.x, w.z)) - Math.abs(g) * .12; if (f > nota) { nota = f; q = w; } }
  camp.apontar(q, .8); J.alvo = { x: p.x, z: p.z, h, nome: nomeDe(n) };
}
async function noCeleiro() {
  const dizerG = l => ui.falar(nomes6['Caçador'], l); controle(false); camp.apontar(null); J.alvo = null; await olharPessoa(quem('Caçador')); await dizerG(guardar.intro); await lerCeleiro(); premiar('territorio', 2); await dizerG(guardar.depois); achar('dhra'); som.bater(); clima(.85, .25); entrar('obra'); await linhaDoOlhar(); controle(true);
}
async function segurarAgua() {
  const Q = obra[J.terra], v = J.terra === 'varzea'; enquadrar('fala'); await dizer(falas6.obra); await testarObra(J); premiar('territorio', 2); soltarLente(); J.alvo = null; let ergue; const O = () => { const o = camp.obra, u = Math.max(o.de + 4, Math.min(o.ate - 4, v ? camp.praca.x : camp.praca.z)); return v ? { x: u, z: o.v } : { x: o.v, z: u }; }, k = largo() ? 1 : 1.5;
  await escuro([], () => { clima(.85); ergue = camp.construirObra(J.terra); ergue(0); const f = O(); fixarCamera(v ? ponto(f.x + 9 * k, altura(f.x, f.z) + 7.5 * k, f.z + 9 * k) : ponto(f.x - 11 * k, altura(f.x, f.z) + 6.5 * k, f.z + 8 * k), noChao(f.x, f.z - (v ? 3 : 0), .4)); lente.ay = .06; aHora(1.15); }); for (let i = 0; i < 4; i++) setTimeout(som.bater, i * 230); await animar(J.suave ? .3 : 1.3, ergue); sombra(); som.tambores(); await espera(900);
  const cai = q => { mundo.estacao(.85 + .15 * q, q * .9); definirChuva(q * .9); camp.cheia(q, performance.now() / 1000); }; let chove = true; await animar(J.suave ? .4 : 3.4, cai); (function pinga() { if (chove) { camp.cheia(1, performance.now() / 1000); requestAnimationFrame(pinga); } })(); await ui.falar('A noite da grande chuva', Q.chuva); chove = false; await animar(J.suave ? .3 : 1.6, q => cai(1 - q)); clima(.85); camp.cheia(0); lente.ay = 0; som.acerto(); aAldeia(); await voltarAoJogo(1.4);
  conta(1); achar('hreiz'); entrar('vigia'); await aproximar(); return escolherVigia();
}
async function escolherVigia() {
  enquadrar('fala'); await dizer(falas6.vigia); const o = casasSolidas(), alvos = alvosDaVigia(), T0 = oQueTapa(o), melhor = melhorVigia(J.terra, alvos, o, camp.trajeto, tudo()); J.vigia = await porVigia(J.terra, { entrada, obst: o, pecas: tudo(), trajeto: camp.trajeto.filter(p => p.s <= camp.sEntrada), alvos, meta: Math.max(1, Math.min(melhor.n, J.terra === 'varzea' ? 6 : 5)) }); premiar('territorio', 2); salvar(); soltarLente(); J.alvo = null;
  // três noites depois: do alto do posto, a dupla vê as tochas chegando
  const vistos = alvos.filter(a => vePonto(J.vigia, a, T0)), longe = vistos[0] || alvos[3], mira = p => { const q = camp.posto, d = Math.hypot(p.x - q.x, p.z - q.z) || 1; return ponto(q.x + (p.x - q.x) / d * .95, q.olho, q.z + (p.z - q.z) / d * .95); }; let G = [], s = Math.max(1.5, longe.s - 1.5), anda = true; const fim = Math.min(camp.sEntrada - 2.2, s + 9);
  await escuro(['Três noites depois, no posto de vigia.'], () => { camp.construirVigia(J.vigia)(1); aHora(2); acender('aldeia'); G = camp.chegarGente(3); G[0].visible = false; G.slice(1).forEach((g, i) => { g.userData.s = null; g.userData.tocha && (g.userData.tocha.visible = true); camp.levar(g, s - i * 1.1, i ? .35 : -.2); }); sombra(); const p = camp.noTrajeto(s); fixarCamera(mira(p), noChao(p.x, p.z, .9)); lente.alvo = .75; });
  let ant = performance.now(); (function chegam() { const agora = performance.now(), dt = Math.min(.05, (agora - ant) / 1000); ant = agora; if (!anda) return; if (s < fim) { s += dt * .62; G.slice(1).forEach((g, i) => camp.levar(g, s - i * 1.1, i ? .35 : -.2)); const p = camp.noTrajeto(s); fixarCamera(mira(p), noChao(p.x, p.z, .9)); } requestAnimationFrame(chegam); })(); som.estrela(); await espera(1600); lente.alvo = .6; if (largo()) lente.ax = .2;
  await insistir({ ...noite }, { sobre: 'No posto de vigia', contexto: noite.ver, erradas: [...noite.erradas, null], errado: 'E depois?', certo: 'Uma luz para quem chega' }); lente.ax = 0; camp.acenderTochas(); som.colher(); await espera(700); anda = false;
  await escuro([], () => { const { q, vista } = vistaDaChegada(G); G.slice(1).forEach((g, i) => { camp.levar(g, q - i * .5, i ? .55 : -.35); g.userData.s = q; }); fixarCamera(...vista); camp.fogueira.emprestar(vista[0].clone().lerp(G[1].position, .4).setY(vista[0].y + .5)); lente.alvo = .25; lente.ay = .08; aHora(1.86); sombra(); }); await ui.falar('Família do litoral', noite.visita); lente.ay = 0;
  await escuro([], () => { G.forEach(g => { g.visible = false; }); camp.fogueira.emprestar(); aAldeia(); soltarLente(); J.camera = 'jogador'; }); await concluir(3, 'portal', [['Proteções', 3], ['Pontos vistos', J.vigia.viu]], ['infraestrutura', 'defesa']);
  soltarLente(); await escuro(['Amanheceu.'], () => { camp.acenderTochas(false); aAldeia(); aHora(HORA.portal); }); await aproximar(); enquadrar('fala'); await dizer(falas6.portal); return fazerPortal();
}

// ---------- etapa 4: o portal e as paradas
// vista de quem chega, desviando de casas, árvores e do posto de vigia
const vistaDoPortal = (giro, h, alto) => { const E = entrada, l = [giro, -giro, giro * .6, -giro * .6, giro * 1.35, -giro * 1.35, 0].map((g, i) => { const v = mirar(E, { D: largo() ? 6 : 8.4, h, alto, giro: 0, de: { x: E.x - E.dx * Math.cos(g), z: E.z + Math.sin(g) } }); v.nota -= i * .06; return v; }); return l.sort((a, b) => b.nota - a.nota)[0].vista; };
// onde a família para: o ponto do caminho, perto da entrada, com a vista mais livre
const vistaDaChegada = G => { G.forEach(g => g.visible = false); const l = [1.6, .6, -.6, -1.8, -3].map((e, i) => { const q = camp.sEntrada + e, v = mirar(camp.noTrajeto(q), { D: 2.9, h: 1.6, alto: 1.15, de: camp.noTrajeto(q + 2.9), giro: 1.4 }); return { q, nota: v.nota - i * .05, vista: v.vista }; }).sort((a, b) => b.nota - a.nota)[0]; G.slice(1).forEach(g => g.visible = true); return l; };
const porPortal = degrau => { const e = camp.montarPortal(J.portal, J.feitoDe, { placa: J.boasVindas, pintar, degrau, nome: nomeNoPortal(J) }); e(1); sombra(); return e; };
async function modelar() { enquadrar('fala'); await dizer(falas6.portal); return fazerPortal(); }
async function fazerPortal() {
  if (J.etapa !== 'portal') entrar('portal'); soltarLente(); J.alvo = null; let f = { x: 2, y: 1, z: 4 }; camp.montarPortal(f)(1); sombra(); await voar(...vistaDoPortal(.62, 2.5, 1.35), 1.5); lado(true);
  J.portal = await modelarPortal(f, n => { camp.montarPortal(f = n)(1); sombra(); }); J.feitoDe = await escolherMaterial(q => { camp.montarPortal(J.portal, q)(1); sombra(); }); lado(false); const e = porPortal('nada'); som.bater(); await animar(J.suave ? .2 : 1, e); som.tambores(); sombra(); await espera(900); premiar('codigo', 3); salvar(); await voltarAoJogo(1.2); conta(2); entrar('letras'); await aproximar(); return criarAlfabeto();
}
// o alfabeto: desenhar as letras do nome, gravar o nome na viga do portal e escrever uma palavra no computador. Nada se perde se a dupla sair no meio
async function criarAlfabeto(depois = false) {
  if (!alfabetoInteiro(J.letras)) { enquadrar('fala'); await dizer(falas6.letras); soltarLente(); J.alvo = null; J.letras = await desenharLetras($('#pintura'), J, l => { J.letras = l; salvar(); }); salvar(); }
  controle(false); J.alvo = null; if (daParaGravar(J)) { await gravarNome(depois ? 'rampa' : 'nada'); await voltarAoJogo(1.2); await aproximar(); enquadrar('fala'); await dizer(falas6.nome); } soltarLente(); const { palavra, erros } = await escreverPalavra(J); J.palavra = palavra; premiar('codigo', erros ? 2 : 3); guardarCarta('boi'); salvar(); await descobrir('adlam', letras6.descoberta); if (depois) return;
  conta(2); entrar('paradas'); await aproximar(); return montarParadas();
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
async function montarParadas() {
  enquadrar('fala'); await dizer(falas6.paradas); const antes = J.codigo; await prepararImagens(); await ordenarParadas(imagens); premiar('codigo', 2); const B = boasVindas; J.boasVindas = await ui.escrever(B.titulo, B.nota, 70, { botao: B.botao, min: 8, modelo: B.modelo }); som.colher(); soltarLente(); J.alvo = null;
  await escuro([], () => { camp.lugaresDasParadas(PARADAS); porParadas(); camp.porSetas(); porPortal('degrau'); const p = camp.paradas[0], a = camp.noTrajeto(p.s); fixarCamera(noChao(a.x + (a.x - p.x) * .75, a.z + (a.z - p.z) * .75, 1.6), noChao(p.x, p.z, 1.45)); }); await espera(1500); await voar(...vistaDoPortal(.3, 1.9, 1.7), 2.4); som.tambores(); await espera(1300); await voltarAoJogo(1.4); conta(2); achar('museu');
  await concluir(4, 'teste', [['Paradas', 4], ['Letras', 26], ['Código', J.codigo - antes + 6]]); entrar('teste'); return comecarTeste();
}

// ---------- etapa 5: a visitante anda sozinha; a dupla observa, descobre o que falta e arruma o lugar
const V6 = { s: 0, parou: null, anda: false, ate: null }, visitante = () => camp.chegam?.[0], ONDE = () => ({ letra: camp.paradas[1].s, rampa: camp.sEntrada - 1.7 }), VEL = 1.15;
const falta = () => DUVIDAS.find(k => !J.consertos.includes(k));
async function comecarTeste() {
  enquadrar('fala'); await dizer(falta() ? falas6.teste : teste.deNovo); soltarLente(); if (!falta()) return segundaVisita();
  return proximoTrecho('No acampamento, a visitante começa a andar.');
}
// cada trecho começa alguns passos antes do lugar em que ela vai parar
async function proximoTrecho(texto) {
  await escuro([texto], () => { const g = camp.chegarGente(1)[0], s = Math.max(1.5, ONDE()[falta()] - 5); Object.assign(V6, { s, parou: null, anda: false }); g.userData.s = null; g.userData.tocha.visible = false; camp.levar(g, s); acompanhar(s - 3.4); aHora(HORA.teste); });
  J.etapa = 'teste2'; J.camera = 'jogador'; guiarVisita(); ui.passo(5); controle(true); await espera(900); V6.anda = true;
}
// põe a dupla atrás da visitante, fora do caminho
function acompanhar(s) {
  const g = visitante().position, a = camp.noTrajeto(Math.max(.5, s)); let m0 = null, n = -9;
  for (let i = 0; i < 24; i++) for (const d of [3.2, 3.8, 2.7]) { const u = i / 24 * Math.PI * 2, x = g.x + Math.sin(u) * d, z = g.z + Math.cos(u) * d, t = Math.max(0, Math.min(1, -(x * (g.x - x) + z * (g.z - z)) / (d * d))), fogo = Math.hypot(x + (g.x - x) * t, z + (g.z - z) * t), v = Math.min(.4, folga(x, z)) - (fogo < 1.2 ? 1 : 0) + ((g.x - x) * a.ux + (g.z - z) * a.uz) / d * .5; if (v > n) { n = v; m0 = [x, z]; } }
  porJog(...m0, g.x, g.z);
}
function guiarVisita() { const g = visitante(), p = g.position; J.alvo = { x: p.x, z: p.z, h: 1.95, nome: V6.parou ? 'Ela parou' : 'Visitante' }; const t = V6.parou ? teste.parou : teste.objetivo, n = V6.parou ? teste.perto : teste.nota.replace('{n}', DUVIDAS.filter(k => J.consertos.includes(k)).length); if (V6.dito !== t + n) { V6.dito = t + n; ui.objetivo(t, n, m[5]); } }
async function entender(k) {
  const q = teste.duvidas[k], g = visitante(); controle(false); J.alvo = null; const u = g.position, de = camp.noTrajeto(V6.s); await voar(...mirante({ x: u.x, z: u.z }, { D: 3.4, h: 1.9, alto: 1.05, de: jog }), .9); lente.ay = .06; await ui.falar(nomes6.Visitante, [q.pensa]); lente.ay = 0;
  if (k === 'letra') { const p = camp.paradas[1]; await voar(noChao(p.x + (de.x - p.x) * .95, p.z + (de.z - p.z) * .95, 1.6), noChao(p.x, p.z, 1.45), .9); } if (k === 'rampa') await voar(noChao(entrada.x - entrada.dx * 4.6, entrada.z + 3, 2), noChao(entrada.x - entrada.dx * .6, entrada.z, .5), .9); lado(true); const e = await insistir(q, { sobre: `Observação ${DUVIDAS.indexOf(k) + 1} de ${DUVIDAS.length}`, contexto: q.ver, certo: teste.certo, errado: teste.errado }); lado(false); premiar('codigo', e ? 1 : 2); J.consertos.push(k); salvar();
  if (k === 'letra') porParadas(); if (k === 'rampa') porPortal('rampa'); sombra(); som.bater(); som.tambores(); await espera(J.suave ? 500 : 1500); V6.parou = null; if (falta()) return proximoTrecho(teste.segue); await voltarAoJogo(.9);
  await ui.falar('O lugar mudou', teste.deNovo); return segundaVisita();
}
// a segunda visita, vista do alto: agora ela chega sem parar
async function segundaVisita() {
  J.etapa = 'teste2'; V6.anda = false; V6.parou = null; J.alvo = null; ui.objetivo(''); const fim = camp.comprimento - .4, k = largo() ? 1 : 1.6; let g, f; const vai = s => { camp.levar(g, s); camp.levar(f, Math.max(.1, s - 1.5), .25); }, seguir = s => { const p = camp.noTrajeto(s), q = camp.noTrajeto(s + 3), v = J.terra === 'varzea' ? 1 : -1; return [ponto(p.x + 5.4 * k * v, altura(p.x, p.z) + 6.4 * k, p.z + 4.4 * k * v), noChao(q.x, q.z, .8)]; };
  await escuro([], () => { [g, f] = camp.chegarGente(2); for (const q of [g, f]) { q.userData.s = null; q.userData.tocha.visible = false; } vai(1.6); aHora(.95); acender('campo'); fixarCamera(...seguir(1.6)); sombra(); }); const T1 = J.suave ? 4 : 10, pos = seguir(1.6), olho = pos[0].clone(), mira = pos[1].clone(); let ult = 0; M.camera = () => { cam.position.copy(olho); cam.lookAt(mira); }; J.camera = 'livre';
  await animar(T1, q => { const s = 1.6 + (fim - 1.6) * q; vai(s); const [a, b] = seguir(s), c = 1 - Math.exp(-(q - ult) * T1 * 2.2); ult = q; olho.lerp(a, c); mira.lerp(b, c); if (s > camp.sEntrada * .5) acender('aldeia'); }); som.acerto(); const p = camp.noTrajeto(fim), c = camp.praca; fixarCamera(noChao(c.x + (c.x - p.x) * .1 + .6, c.z + (c.z - p.z) * .1 + .5, 1.6), noChao(p.x, p.z, 1.2)); { const w = largo() ? .95 : .74, l = [w, -w].sort((a, b) => folga(p.x - p.uz * b, p.z + p.ux * b) - folga(p.x - p.uz * a, p.z + p.ux * a))[0]; camp.levar(f, fim - .3, l); if (!largo()) fixarCamera(noChao(c.x + (c.x - p.x) * .16, c.z + (c.z - p.z) * .16, 1.6), noChao((p.x + f.position.x) / 2, (p.z + f.position.z) / 2, 1)); } for (const q of [g, f]) { q.userData.anda = false; q.rotation.y = q.userData.olharBase = Math.atan2(c.x - q.position.x, c.z - q.position.z); } lente.alvo = .25; lente.ay = .08; await ui.falar(nomes6.Visitante, teste.chegou); premiar('codigo', 2);
  await voar(...mirante({ x: f.position.x, z: f.position.z }, { D: 2.5, h: 1.65, alto: 1.2, giro: 1.2 }), .9); await ui.falar(nomes6.Filho, teste.filho); lente.ay = 0; await prepararImagens(); const e = await descreverPlanta(J, imagens.planta); premiar('codigo', e ? 1 : 2); lente.ay = .08; await ui.falar(nomes6.Filho, teste.ouviu); lente.ay = 0;
  await escuro([], () => { const q = camp.lugarPerto(camp.praca, [2.7, 3.1, 3.6], { min: .5, longe: .6 }); g.position.set(q.x, altura(q.x, q.z), q.z); g.rotation.y = g.userData.olharBase = Math.atan2(c.x - q.x, c.z - q.z); { const w = camp.lugarPerto(q, [.95, 1.2, 1.5], { min: .4, longe: .6 }); f.position.set(w.x, altura(w.x, w.z), w.z); f.rotation.y = f.userData.olharBase = Math.atan2(c.x - w.x, c.z - w.z); } aAldeia(); soltarLente(); J.camera = 'jogador'; }); entrar('hoje'); await aproximar(); return verHoje();
}
// três fotos da aldeia da dupla, para a capa do guia
const VISTAS_CAPA = { chegada: () => vistaDoPortal(.3, 1.9, 1.7), alto: () => { const p = camp.praca, s = J.terra === 'varzea' ? 1 : -1; return [ponto(p.x + 11 * s, altura(p.x, p.z) + 11, p.z + 7 * s), noChao(p.x, p.z)]; }, fogo: () => mirante(camp.praca, { D: 6.4, h: 2.3, alto: .8, de: ancora(), giro: 3 }) };
function fotoDaCapa(k) { const h = luzDoDia(), f = fogoEm, gente = (camp.chegam || []).filter(g => g.visible); gente.forEach(g => g.visible = false); acender('aldeia'); const [de, alvo] = VISTAS_CAPA[k](), p = cam.position.clone(), q = cam.quaternion.clone(); cam.position.copy(de); cam.up.set(0, 1, 0); cam.lookAt(alvo); const i = fotografar(1200, 480, 40, []).imagem; cam.position.copy(p); cam.quaternion.copy(q); gente.forEach(g => g.visible = true); acender(f || 'aldeia'); aHora(h); return i; }
const guiaPronto = async () => comporGuia(J, camp, await prepararImagens(), casasSolidas(), VISTAS_CAPA[J.capa] ? fotoDaCapa(J.capa) : null);
async function verHoje() {
  J.capa ||= 'alto';
  enquadrar('fala'); const d = perguntaFinal6; await dizer(d.antes); await aproximar('pergunta'); await insistir(d, { sobre: 'A última pergunta do ancião', conta: 3 }); enquadrar('fala'); await dizer(nomear(falas6.fim)); await afastar(); som.tambores(); entrar('fim'); await escuro(['Fim da Jornada 6: Construção digital.', 'Um lugar também conta uma história.'], () => { aAldeia(); aHora(HORA.fim); }); painelFinal();
}
function painelFinal(noGuia = false) {
  controle(false); ui.livre(c => {
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Jornada 6 concluída!', 'certo'), el('p', `A civilização virtual do ${doPovo(J)} está aberta: dá para visitar do acampamento à aldeia, sem ajuda.`)); const v = el('button', visita.entrar, 'cheio'); v.onclick = () => { som.toque(); ui.fecharPainel(); visitar(); };
    const trocar = el('button', capas.trocar, 'vazio'); trocar.onclick = async () => { som.toque(); ui.fecharPainel(); J.capa = await escolherCapa(Object.fromEntries(Object.keys(VISTAS_CAPA).map(k => [k, fotoDaCapa(k)]))); salvar(); painelFinal(true); };
    c.append(v, ui.trilha(6), el('h3', 'O guia do visitante'), guiaNaTela(J, guiaPronto), trocar, ...(temAlfabeto(J) ? [...nossoAlfabeto(J), salvarAlfabeto(J)] : []), el('h3', 'Fontes e autoria'), listaCreditos(J), ui.colar(J.contas), ui.selos(J.selos, true), el('p', `${J.selos.length} de 20 selos do projeto.`, 'nota')); const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, w]) => { const i = el('li'); i.append(el('b', w), el('span', n)); l.append(i); }); const q = el('ol', null, 'agora-que'); agora6.forEach(t => q.append(el('li', t))); c.append(l, el('h3', 'E agora?'), q);
    const b = el('button', 'Encerrar por hoje', 'cheio'), a = el('button', 'Passear pela aldeia', 'vazio'); a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); if (!J.canoa) { const k = el('button', canoa6.depois, 'cheio'); k.onclick = async () => { som.toque(); ui.fecharPainel(); await fazerCanoa(true); salvar(); etapas.fim(); painelFinal(); }; c.append(k); } if (!temAlfabeto(J)) { const k = el('button', letras6.depois, 'cheio'); k.onclick = async () => { som.toque(); ui.fecharPainel(); await criarAlfabeto(true); salvar(); etapas.fim(); painelFinal(); }; c.append(el('p', letras6.faltou, 'nota'), k); } c.append(b, a); if (noGuia) requestAnimationFrame(() => trocar.previousSibling.scrollIntoView());
  });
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
  if (ctl.ativo && camp.naVila) { const a = Math.hypot(jog.x, jog.z), p = camp.praca, b = Math.hypot(jog.x - p.x, jog.z - p.z); if (J.etapa === 'andar') { if (fogoEm === 'campo' && a > 9 && b < a + 5) { sentarNaAldeia(); acender('aldeia'); guiarAndar(); sombra(); } } else if (fogoEm === 'campo' ? b + 2 < a : a + 2 < b) acender(fogoEm === 'campo' ? 'aldeia' : 'campo'); }
  if (J.etapa === 'teste2' && ctl.ativo && visitante()) {
    const g = visitante(); if (V6.anda) { const k = falta(), ate = ONDE()[k], longe = Math.hypot(g.position.x - jog.x, g.position.z - jog.z) > 11; if (!longe) V6.s = Math.min(ate, V6.s + dt * VEL); camp.levar(g, V6.s); if (V6.s >= ate) { V6.anda = false; V6.parou = k; som.conta(); if (k === 'letra') { const p = camp.paradas[1]; g.userData.olharBase = Math.atan2(p.x - g.position.x, p.z - g.position.z); } if (Math.hypot(g.position.x - jog.x, g.position.z - jog.z) > 3.6) ui.aviso(teste.aviso, 3000); } } guiarVisita();
  }
  if (!ctl.ativo || Math.floor(t * 2) === Math.floor((t - dt) * 2)) return; if (J.etapa === 'intrusos') guiarIntruso();
};
M.aoAbrirDiario = async () => { controle(false); await diario6(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); if (J.etapa === 'visita') { J.etapa = 'fim'; etapas.fim(); return painelFinal(); } await ui.caminho(passo(), 'O caminho da Jornada 6', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

// a tela inicial já mostra a aldeia da dupla, com o caminho e o portal de exemplo
clima(.85); definirFogo(true); { const s = lerSalvo() || lerSave(5) || lerSave(4); if (s) ['terra', 'pecas', 'material', 'oficinas', 'simbolo'].forEach(k => { if (s[k] !== undefined && s[k] !== null) J[k] = s[k]; }); } prepararVila(); acender('aldeia'); aHora(.62); telaInicial({ n: 6, salvo: lerSalvo(), inicio: 'Entrar na aldeia', retomar, comecar }); iniciarLaco();
window.jogo = { J, jog, ctl, mirar, vistaDaChegada, vistaDoPortal, porPortal, porParadas, camp, render, mundo, L, V, V6, cam, cena, lente, altura, fixarCamera, aHora, clima, prepararVila, aAldeia, aoAcampamento, mirante, VISTA, temSaida, folga, noMundo, noChao, acender, alvosDaVigia, casasSolidas, fotografarCampo, prepararImagens, comporGuia, guiaPronto, fotoDaCapa, visitar, falta, estaleiro, NO_RIO, porCanoa, get entrada() { return entrada; }, nivel: fixarNivel };   // para testes
