// Roteiro da Jornada 7: Desafios
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { criarMudancas } from './mudancas.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, guardarCarta, escuro, abrirSom, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas7, missoes7, abertura7, falas7, nomes7, nomesDepois7, sinais, perguntaCausa, debate, perguntaDecisao, decidiu, planta7, mutirao, manejo, tempo7, permanece, perguntaTempo7, diario, perguntaVersao, perguntaComentario, perguntaFinal7, recebido as textoRecebido, codigo, cartas7, agora7, navegar7 } from './conteudo7.js';
import { desafios, textoDaPeca } from './desafios7.js';
import { AREAS, doModelo, noMundo, conferir, conferir5, crescer, resolver5 } from './planta.js';
import { preparar, conferir7 } from './planta7.js';
import { acharEntrada, avaliar, caminhoBom, melhorVigia, podeVigia } from './caminho.js';
import { bomPortal } from './paineis6.js';
import { doPovo, estado7, sortearCarta, marcarCausas, quemFoiAfetado, escolherSaida, decidirSaida, escolherCuidado, verEstrago, construirNaPlanta, ligarCorrente, compararPaisagem, mostrarDiario, diarioNaTela, esquecerDiario, separarInformacoes, mostrarCodigo, lerAgua, escolherVisita, lerRecebido, listaComentarios, diario7 } from './paineis7.js';
import { guardarCivilizacao, lerComentario, acharCodigo, lerCivilizacao, marcaDe, linkDe, codigoDoVizinho, LIMITE, limparTexto } from './codigo.js';
import { paradas } from './conteudo3.js';
import { governos } from './conteudo5.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { lerSave, recebido, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';
import { noRitmo } from './ritmo.js';
import { criarViagem } from './navegar.js';

const { $, el } = ui; ui.etapas = etapas7;
Object.assign(J, { terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', combinados: {}, governo: null, limite: null, oficinas: [], pote: null, cestos: null, regra: null, ensino: null, normas: {}, textos: {}, desenhos: {}, forma: 'roda', rota: [], tracado: [], vigia: null, portal: null, feitoDe: 'madeira', boasVindas: '', consertos: [], carta: null, sinais: [], afetados: null, ouvidas: [], saida: null, cuidado: null, decisao: '', novas: [], passos: 0, marcas: [], mudou: '', fotos: {}, visitou: null, recebidos: [], canoa: null, navegou: null });
const camp = M.camp = criarMudancas(cena, mundo), V = camp.visoes, L = camp.lugares; camp.pes = jog;
const nomear = l => l.map(t => t.replaceAll('{povo}', doPovo(J))), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), tudo = () => [...J.pecas, ...J.oficinas], D = () => desafios[J.carta], S = () => D().saidas[J.saida];
const ja = e => ORDEM.indexOf(J.etapa === 'chegada' || !ORDEM.includes(J.etapa) ? J.salva : J.etapa) >= ORDEM.indexOf(e), depois = () => ja('marcas'), nomeDe = n => (depois() && nomesDepois7[n]) || nomes7[n] || n;
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; }, pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); if (typeof o.r === 'function') Object.defineProperty(a, 'r', { get: o.r }); acoes.push(a); return a; };
const falaDe = g => { const n = g.userData.nome, F = depois() ? falas7.depois : falas7.durante; return F[n] || (camp.recem.includes(g) ? 'Somos poucos e viemos de longe. Obrigado por nos ouvir.' : /outro povo/.test(n) ? 'O cesto filtra a água. Quer aprender?' : 'Que dia, não é?'); };
camp.todos.forEach(falarCom); function falarCom(g) {
  if (g.userData.comAcao) return; g.userData.comAcao = true; if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', ativa: () => !/titulo|abrindo/.test(J.etapa), fazer: falarAnciao }, () => g.position.x, () => g.position.z);
  acao({ r: 2.7, texto: 'Conversar', ativa: () => g.visible && !/titulo|abrindo|chegada/.test(J.etapa), fazer: async () => { controle(false); await olharPessoa(g); await ui.falar(nomeDe(g.userData.nome), [falaDe(g)]); controle(true); } }, () => g.position.x, () => g.position.z);
}
[0, 1, 2].forEach(i => {
  const s = () => J.carta && camp.sinais?.[D().sinais[i].prop], m7 = () => camp.marcas7?.[i]; acao({ r: 3.1, prior: true, texto: sinais.acao, ativa: () => J.etapa === 'sinais' && !J.sinais.includes(i) && !!s(), fazer: () => verSinal(i) }, () => s()?.x ?? 999, () => s()?.z ?? 999);
  acao({ r: 2.7, prior: true, texto: tempo7.acao, ativa: () => J.etapa === 'marcas' && i === proximaMarca() && !!m7(), fazer: () => verMarca(i) }, () => luzDaMarca(m7()).x, () => luzDaMarca(m7()).z);
});
const obraAtual = () => J.etapa === 'mutirao' && J.passos < 6 ? camp.novas?.[Math.floor(J.passos / 3)] : null;
acao({ r: 2.6, prior: true, texto: mutirao.acao, ativa: () => !!obraAtual(), fazer: ajudar }, () => J.alvo?.x ?? 999, () => J.alvo?.z ?? 999);   // a ação fica na luz, à beira da obra

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-7', VISITA = 'minha-civilizacao-visita', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'combinados', 'governo', 'limite', 'oficinas', 'pote', 'cestos', 'regra', 'ensino', 'normas', 'textos', 'desenhos', 'forma', 'tracado', 'vigia', 'portal', 'feitoDe', 'boasVindas', 'consertos', 'canoa'];
const GUARDAR = [...DE_ANTES, 'contas', 'carta', 'sinais', 'afetados', 'ouvidas', 'saida', 'cuidado', 'decisao', 'novas', 'passos', 'marcas', 'mudou', 'fotos', 'visitou', 'recebidos', 'navegou'];
const ORDEM = ['carta', 'sinais', 'porque', 'debate', 'planta', 'mutirao', 'tempo', 'marcas', 'corrente', 'diario', 'compartilhar', 'navegar', 'visitar', 'hoje', 'fim'];   // pontos em que o progresso é salvo
const lerSalvo = () => { const s = lerSave(7); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { const g = fotos => localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, k === 'fotos' ? fotos : J[k]])) })); try { g(J.fotos); return true; } catch { try { g({}); return true; } catch { return false; } } }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: História', 'Etapa 3 de 5: Geografia', 'Etapa 4 de 5: História', 'Etapa 5 de 5: Inclusão Digital'];
const PASSO = { carta: 1, sinais: 1, porque: 1, debate: 2, planta: 3, mutirao: 3, tempo: 4, marcas: 4, corrente: 4, diario: 5, compartilhar: 5, navegar: 5, visitar: 5, hoje: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { carta: .8, sinais: .9, porque: 1, debate: 1.25, planta: .7, mutirao: .85, tempo: 1.2, marcas: .8, corrente: .95, diario: 1, compartilhar: 1.05, navegar: .9, visitar: 1.1, hoje: 1.3, fim: .8 };   // 0 amanhecer, 1 dia claro, 2 noite
const TEMPO = { seca: 0, cheia: 1, recem: .7, doenca: .6, excedente: .85, solo: .4 };   // quanta água há na estação de cada desafio
const etapas = {
  carta() { J.alvo = ancora(); ui.objetivo('Vire a carta com o ancião', 'Seis cartas, uma mudança', m[1]); },
  sinais() { guiarSinal(); ui.missao(1, missoes7[1]); },
  porque() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', '3 de 3 sinais vistos', m[1]); },
  debate() { J.alvo = ancora(); ui.objetivo('Participe do debate', 'O povo está reunido', m[2]); ui.missao(2, missoes7[2]); },
  planta() { J.alvo = ancora(); ui.objetivo('Reveja a planta com o ancião', 'A decisão precisa aparecer no chão', m[3]); ui.missao(3, missoes7[3]); },
  mutirao() { guiarMutirao(); },
  tempo() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'A aldeia está pronta', m[4]); ui.missao(4, missoes7[4]); },
  marcas() { guiarMarca(); },
  corrente() { J.alvo = ancora(); ui.objetivo('Volte ao ancião', '3 de 3 marcas vistas', m[4]); },
  diario() { J.alvo = ancora(); ui.objetivo('Escreva o Diário com o ancião', 'O produto da semana 7', m[5]); ui.missao(5, missoes7[5]); },
  compartilhar() { J.alvo = ancora(); ui.objetivo('Prepare o código com o ancião', 'O Diário está pronto', m[5]); },
  navegar() { J.alvo = ancora(); ui.objetivo('Vá de canoa até outra civilização', 'Fale com o ancião para partir', m[5]); },
  visitar() { J.alvo = ancora(); ui.objetivo('Visite outra civilização', 'Fale com o ancião para ir', m[5]); },
  hoje() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'É o último passo da jornada', m[5]); },
  fim() { J.alvo = null; ui.objetivo('Jornada 7 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
async function concluir(n, proxima, premios, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await ui.missaoCompleta(n, missoes7[n], premios, novos, ok, J.contas); }
const aHora = v => { camp.vento = v > 1.3 ? .1 : 1; mundo.definirHora(J.hora = J.horaAlvo = v); }, clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; }, sombra = () => { render.shadowMap.needsUpdate = true; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null, animar = (seg, f) => new Promise(ok => { const t0 = performance.now(), p = () => { const k = Math.min(1, (performance.now() - t0) / (seg * 1000)); f(k); k < 1 ? requestAnimationFrame(p) : ok(); }; p(); });
const perto = (l, d) => l.sort((a, b) => Math.hypot(d(a).x - jog.x, d(a).z - jog.z) - Math.hypot(d(b).x - jog.x, d(b).z - jog.z))[0], folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r - .32));
// procura um ponto de vista livre de casas e copas; "de" é o lado preferido
const ABERTAS = ['cozinha', 'pouso', 'encontro'];   // obras com telhado sobre postes: a câmera não pode ficar debaixo
const mirante = (foco, o) => mirar(foco, o).vista;
const postes = () => { const p = camp.portal; return p ? [-1, 1].map(k => ({ x: p.x, z: p.z + k * (p.vao / 2 + .2), r: .35 })) : []; };   // o portal também tapa a vista
function mirar(foco, { D: longe = 4.6, h = 2.6, alto = .35, giro = 2.4, de = camp.praca, tapa = .9 } = {}) {
  const u = Math.atan2(de.x - foco.x, de.z - foco.z), G = mundo.obstaculos.filter(o => o.r >= tapa || o.arvore && o.r > 0).concat(postes()).filter(o => Math.hypot(o.x - foco.x, o.z - foco.z) > (foco.raio || .7)); let q = null, nota = -99;
  for (const k of [1, .84, 1.2]) for (let i = 0; i < 25; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .2; if (Math.abs(g) > giro) continue; const a = u + g, x = foco.x + Math.sin(a) * longe * k, z = foco.z + Math.cos(a) * longe * k; let f = .7; for (const o of G) { const t = Math.max(o.arvore ? .55 : .12, Math.min(1, ((o.x - foco.x) * (x - foco.x) + (o.z - foco.z) * (z - foco.z)) / (longe * k) ** 2)), d = Math.hypot(foco.x + (x - foco.x) * t - o.x, foco.z + (z - foco.z) * t - o.z); f = Math.min(f, d - (o.arvore ? 2.4 : o.r + (o.r > 1.3 ? 1.25 : .75))); } for (const w of camp.todos) { const { x: a, z: b } = w.position; if (!w.visible || Math.hypot(a - foco.x, b - foco.z) < .6) continue; const t = Math.max(0, Math.min(1, ((a - foco.x) * (x - foco.x) + (b - foco.z) * (z - foco.z)) / (longe * k) ** 2)); f = Math.min(f, Math.hypot(a - x, b - z) - 2, Math.hypot(foco.x + (x - foco.x) * t - a, foco.z + (z - foco.z) * t - b) - .7); } for (const w of camp.novas || []) if (ABERTAS.includes(w.t) && Math.hypot(w.x - foco.x, w.z - foco.z) > .8) { const t = Math.max(.4, Math.min(1, ((w.x - foco.x) * (x - foco.x) + (w.z - foco.z) * (z - foco.z)) / (longe * k) ** 2)); f = Math.min(f, Math.hypot(foco.x + (x - foco.x) * t - w.x, foco.z + (z - foco.z) * t - w.z) - 2.7); } for (const w of mundo.arbustos) if (!w.fora) f = Math.min(f, Math.hypot(w.x - x, w.z - z) - 1.5 * w.s); f -= Math.abs(g) * .22 + Math.abs(k - 1) * .5; if (f > nota) { nota = f; q = [x, z]; } }
  return { nota, vista: [noChao(...q, h), noChao(foco.x, foco.z, alto)] };
}
// repete a pergunta até a dupla acertar; devolve quantos erros houve. "erradas" explica cada resposta que não serve
async function insistir(q, { sobre, conta = null, certo = null, errado = 'Pense mais um pouco.', erradas = null, botao = 'Continuar', fixa = false, contexto = '' }) {
  const fora = [], ordem = q.opcoes.map((_, i) => i); if (!fixa) ordem.sort(() => Math.random() - .5); let ok = false;
  while (!ok) await ui.perguntar({ sobre, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), fora, dica: q.dica, contexto, contas: conta === null ? null : () => J.contas }, i => { ok = ordem[i] === q.certa; if (!ok) fora.push(i); else if (conta !== null) { J.contas.push(conta); premiar(['memoria', 'territorio', 'codigo'][conta] || 'territorio', fora.length ? 1 : 2); } return { certo: ok, titulo: ok ? certo || reagir(true) : errado, texto: ok ? q.explicacao : erradas ? erradas[ordem[i]] : q.dica, botao: ok ? botao : 'Tentar de novo' }; });
  return fora.length;
}
const PERGUNTA = ['História', 'Geografia', 'Inclusão Digital'].map(d => 'O ancião pergunta: ' + d), perguntar = async (q, disc) => { await aproximar('pergunta'); return insistir(q, { sobre: PERGUNTA[disc], conta: disc }); };
const descobrir = async (id, titulo) => { guardarCarta(id); await ui.descoberta(titulo, [[id, cartas7[id]]]); };

// ---------- a aldeia da Jornada 6, com caminho, água, obra, vigia e portal
let entrada = null; const tipos = l => l.map(p => p?.t).sort().join();
function prepararVila() {
  if (!AREAS[J.terra]) J.terra = 'varzea'; const modelo = doModelo(J.terra), base = Array.isArray(J.pecas) ? J.pecas.slice(0, 8) : []; if (tipos(base) !== tipos(modelo) || !conferir(J.terra, base).every(x => x.ok)) J.pecas = modelo; if (J.pecas.length < 9) J.pecas = [...J.pecas, ...crescer(J.terra, J.pecas)]; J.material ||= J.terra === 'varzea' ? 'barro' : 'pedra';
  if (!Array.isArray(J.oficinas) || J.oficinas.length !== 4 || !conferir5(J.terra, J.pecas, J.oficinas).every(x => x.ok)) J.oficinas = resolver5(J.terra, J.pecas) || J.oficinas; if (!governos[J.governo]) J.governo = 'conselho'; J.limite ??= 0; J.regra ??= 0; J.ensino ??= 0; J.normas = { cabras: 0, agua: 0, casa: 0, ...J.normas }; if (!J.rota?.length || J.rota.some(id => !paradas[id])) J.rota = ['arabia', 'india', 'sudeste', 'china'];
  camp.erguer(J.terra, J.pecas, J.material, pintar); camp.mudarParaVila(); camp.montarOficinas(J.terra, J.oficinas, pintar).forEach(p => p.erguer(1)); camp.guardarOficinas(J.oficinas); camp.aoTrabalho(); camp.abrirCaminhos(tudo()); camp.marcar(); Object.entries(J.normas).forEach(([k, i]) => camp.combinar(k, i)); camp.acampamento(true); camp.limparObras(); entrada = acharEntrada(J.terra, camp.praca, mundo.obstaculos); camp.entrada = entrada;
  if (!Array.isArray(J.tracado) || J.tracado.length < 2 || !caminhoBom(avaliar(J.tracado, mundo.obstaculos, entrada))) J.tracado = entrada.boa; camp.abrirCaminho(J.tracado, entrada); camp.construirAgua(J.terra); camp.construirObra(J.terra)(1); const o = mundo.obstaculos.filter(o => o.r > 0 && !camp.todos.some(g => g.userData.ob === o)); if (!J.vigia || podeVigia(J.terra, J.vigia, o, camp.trajeto, tudo())) J.vigia = melhorVigia(J.terra, Array.from({ length: 8 }, (_, i) => camp.noTrajeto(2.5 + (camp.sEntrada - 3) * i / 7)), o, camp.trajeto, tudo());
  camp.construirVigia(J.vigia)(1); if (!J.portal || Object.values(bomPortal(J.portal)).some(x => x !== null)) J.portal = { x: 3, y: 3, z: 2 }; camp.montarPortal(J.portal, J.feitoDe, { placa: J.boasVindas, pintar, degrau: 'rampa' })(1); sombra();
}
// diz se dá para andar deste ponto até fora da área coletiva, sem ficar preso entre casas, pedras e pessoas
function temSaida(x, z) {
  const p = camp.praca, g = .25, visto = new Set(), fila = [[Math.round(x / g), Math.round(z / g)]];
  for (let i = 0; i < fila.length; i++) { const [a, b] = fila[i], k = a * 9999 + b; if (visto.has(k) || i && folga(a * g, b * g) < .02) continue; visto.add(k); if (Math.hypot(a * g - p.x, b * g - p.z) > 9) return true; fila.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); }
  return false;
}
const assento = () => { const p = camp.praca; return { x: p.x + .15, z: p.z - 1.85 }; };
function aAldeia() {
  const p = camp.praca, a = assento(); camp.sentar(a.x, a.z, [p.x, p.z]); camp.fogoEm(p.x, p.z); M.fogo = { x: p.x, z: p.z }; const l = []; for (const d of [1.86, 2.2, 1.6, 2.6]) for (let i = -9; i < 10; i++) { const g = .63 + i * .2, q = [p.x + Math.sin(g) * d, p.z + Math.cos(g) * d]; l.push([...q, Math.min(.55, folga(...q)) - Math.abs(i) * .02 - Math.abs(d - 1.86) * .1]); } l.sort((q, r) => r[2] - q[2]); const [x, z] = l.find(q => temSaida(q[0], q[1])) || l[0]; porJog(x, z, a.x, a.z); camp.cao.position.set(p.x + .4, altura(p.x + .4, p.z + 2.6), p.z + 2.6); sombra();
}

// ---------- o que muda na aldeia com a carta, com as obras e com o tempo
const props = () => D().sinais.map(s => s.prop), opcoesDaObra = () => ({ material: J.material, escura: J.carta === 'cheia' });
function porDesafio() { const { onde } = estado7(J); camp.estragar(J.carta, onde); camp.porSinais(props()); clima(TEMPO[J.carta]); if (J.carta === 'recem') { camp.chegarRecem(); camp.acomodarRecem({ x: entrada.x + entrada.dx * 1.6, z: entrada.z }); } camp.todos.forEach(falarCom); camp.humorGeral = 'serio'; sombra(); }
// por que um quadrado livre na planta não serve no cenário: o caminho ou uma obra passa por ali
function ocupado(c, l) { const p = noMundo(J.terra, c, l); if (camp.trajeto.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 1.7)) return planta7.caminho; const gente = new Set(camp.todos.map(g => g.userData.ob)); return mundo.obstaculos.some(o => o.r > 0 && !o.leve && !o.nova && !gente.has(o) && Math.hypot(o.x - p.x, o.z - p.z) - o.r < 1.15) ? planta7.obra : ''; }
const contexto = () => { const { zona, dePe } = estado7(J); return preparar({ carta: J.carta, terra: J.terra, pecas: dePe, zona, ocupado }, S().constroi); };
// as construções guardadas ainda servem? Se a planta mudou, vale uma solução possível
function acertarNovas() { const x = contexto(), ok = Array.isArray(J.novas) && J.novas.length === 2 && J.novas.every((p, i) => p?.t === S().constroi[i]) && conferir7(x, J.novas).every(r => r.ok); if (!ok) J.novas = (x.solucao || J.novas).map((p, k) => ({ ...p, k })); }
function porObras(passos) { camp.desocupar(J.novas); const N = camp.construir(J.novas, opcoesDaObra()); N.forEach((n, i) => { for (let p = 1; p < 4; p++) n.passo(p, i * 3 + p <= passos ? 1 : 0); if (passos > i * 3) n.firmar(); }); sombra(); return N; }
// vinte anos em três partes: a terra se recupera, as obras amadurecem e aparecem as marcas. Sem número, tudo de uma vez
function vinteAnos(parte = 0) {
  if (parte < 2) camp.recuperar(); if (parte === 0 || parte === 2) camp.novas.forEach(n => { n.pronta(); n.maduro(); });
  if (parte === 0 || parte === 3) { clima(.85); camp.sairRecem(J.carta === 'recem' ? 3 : 0); if (J.carta === 'recem') camp.acomodarRecem(camp.novas.find(n => n.t !== 'horta') || camp.novas[0]); camp.porMarcas(S().inesperada.prop); camp.todos.forEach(falarCom); } sombra();
}
// a mesma vista, do alto, em três momentos: antes, no desafio e vinte anos depois
const doAlto = () => { const p = camp.praca, v = J.terra === 'varzea', k = largo() ? 1 : 1.25; return v ? [ponto(p.x - 11 * k, altura(p.x, p.z) + 8.5 * k, p.z + 7 * k), noChao(p.x + 3, p.z - 1.5, .2)] : [ponto(p.x - 11 * k, altura(p.x, p.z) + 7 * k, p.z + 6 * k), noChao(p.x + 2, p.z - 1, .4)]; };
function tirarFoto(nome) { const h = J.hora, alvo = J.horaAlvo; aHora(.8); const p = camp.praca, v = J.terra === 'varzea'; cam.position.set(p.x - 11, altura(p.x, p.z) + (v ? 8.5 : 7), p.z + (v ? 7 : 6)); cam.rotation.set(0, 0, 0); cam.lookAt(p.x + (v ? 3 : 2), altura(p.x, p.z) + .3, p.z - (v ? 1.5 : 1)); J.fotos = { ...J.fotos, [nome]: fotografar(640, 360, 52, []).imagem.toDataURL('image/jpeg', .78) }; aHora(h); J.horaAlvo = alvo; esquecerDiario(); }

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(6) || lerSave(5) || lerSave(4) || lerSave(3) || lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; }); J.rota = lerSave(3)?.rota || []; try { localStorage.removeItem(VISITA); } catch {}
  await escuro(abertura7, () => { $('#titulo').hidden = true; prepararVila(); aAldeia(); J.camera = 'jogador'; aHora(HORA.carta); som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 7'); ui.passo(1); J.alvo = ancora();
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6600);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); J.rota = lerSave(3)?.rota || []; let etapa = s.etapa; if (etapa !== 'carta' && !D()) etapa = 'carta'; const foi = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); if (foi('planta') && !S()) etapa = 'debate'; J.salva = etapa; J.etapa = 'abrindo'; if (etapa === 'mutirao') J.passos = Math.min(J.passos, 5);   // quem saiu logo depois do último passo refaz só esse passo
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; prepararVila(); if (etapa === 'carta') J.carta = null; if (J.carta) { if (!foi('marcas')) porDesafio(); else camp.estragar(J.carta, estado7(J).onde); } if (foi('mutirao')) { acertarNovas(); if (foi('tempo')) J.passos = 6; porObras(J.passos); if (etapa === 'mutirao') ajudantes(); } if (foi('marcas')) vinteAnos();
    aAldeia(); aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; sombra();
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); await receber(); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}
// o comentário que voltou de outra dupla
async function receber() { const c = recebido[0] === 'C' && lerComentario(recebido); if (!c || !ja('navegar') || c.para !== marcaDe(nossoCodigo())) return; const { para: _, ...x } = c; if (J.recebidos.some(r => JSON.stringify(r) === JSON.stringify(x))) return; controle(false); som.estrela(); await lerRecebido(x); J.recebidos = [...J.recebidos, x].slice(-6); salvar(); controle(true); }
const nossoCodigo = () => guardarCivilizacao({ ...J, afetado: J.afetados ?? 0, cuidado: J.cuidado ?? 0, porque: J.decisao });

async function falarAnciao() {
  controle(false); camp.apontar(null); await aproximar();
  if (J.etapa === 'chegada') {
    if (!J.povo) { await dizer(falas7.semNome); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); }
    await dizer(falas7.chegada); await ui.caminho(1, 'O caminho da Jornada 7', 'São cinco etapas. Quando a última terminar, a jornada estará concluída.', 'Começar a etapa 1'); return virarCarta();
  }
  const F = { carta: virarCarta, porque: juntarCausas, debate: debater, planta: reverPlanta, tempo: passarOTempo, corrente: ligar, diario: escreverDiario, compartilhar, navegar: () => irNavegar(), visitar: irVisitar, hoje: verHoje }[J.etapa]; if (F) return F();
  await dizer([falas7.dicas[J.etapa] || falas7.dicas.fim]); await afastar(); etapas[J.etapa]?.(); controle(true);
}

// ---------- etapa 1: a carta, os sinais e as causas
async function virarCarta() {
  if (J.etapa !== 'carta') entrar('carta'); J.carta = await sortearCarta(); J.fotos = {}; soltarLente(); J.alvo = null; ui.objetivo(''); tirarFoto('antes'); await cenaDoDesafio(); tirarFoto('desafio'); aAldeia(); J.camera = 'jogador'; await aproximar(); enquadrar('fala'); await dizer(D().anciao); await dizer(falas7.sinais); await afastar(); entrar('sinais'); await linhaDoOlhar(); controle(true);
}
const VISTA7 = { leito: { D: 4.7, h: 2.5 }, tocos: { D: 5, h: 2.6 }, vazios: { D: 2.9, h: 1.7 }, ruina: { D: 5, h: 2.5, alto: .5 }, lama: { D: 5, h: 2.7 }, desenho: { D: 2.5, h: 2.3, alto: .02 }, fila: { D: 3.4, h: 1.8 }, tecnica: { D: 3, h: 1.7, alto: .5 }, cabras: { D: 4.2, h: 2.1 }, lixo: { D: 3, h: 1.8, alto: .2 }, forno: { D: 4.6, h: 2.1, alto: .8 }, espigas: { D: 3.5, h: 1.8, alto: .9 }, sobra: { D: 3.3, h: 1.9, alto: .2 }, vizinhas: { D: 4.6, h: 2.2, alto: .8 }, cansada: { D: 4.8, h: 2.5 }, sulco: { D: 4.8, h: 2.8, alto: .1 }, sementes: { D: 2.6, h: 1.6, alto: .2 } };
const vistaDoSinal = (s, q, de = camp.praca) => mirante({ x: q.x, z: q.z, raio: q.raio || (s === 'ruina' || s === 'forno' ? 2.4 : .7) }, { ...VISTA7[s], ...(q.longe && { D: q.longe }), de: q.longe ? camp.praca : de });
// uma cena curta para cada carta
async function cenaDoDesafio() {
  const c = J.carta, Q = D(), P = props(), narrar = l => { lente.ay = .08; return ui.falar(Q.nome, l).then(() => { lente.ay = 0; }); };
  if (c === 'cheia') {
    const { zona } = estado7(J); await escuro([Q.cena[0]], () => { aHora(1.62); clima(.85, .8); fixarCamera(...doAlto()); }); const sobe = q => { mundo.estacao(.85 + .15 * q, .8); camp.encher(q, zona, performance.now() / 1000); }; let chove = true; await animar(J.suave ? .4 : 4.2, sobe); (function onda() { if (chove) { camp.encher(1, zona, performance.now() / 1000); requestAnimationFrame(onda); } })(); await narrar([Q.cena[1]]);
    await escuro([], () => { chove = false; camp.encher(0, zona); definirChuva(0); porDesafio(); aHora(.45); const r = camp.sinais.ruina; fixarCamera(...vistaDoSinal('ruina', r)); }); return narrar([Q.cena[2]]);
  }
  if (c === 'recem') {
    let anda = true; await escuro([Q.cena[0]], () => { porDesafio(); aHora(.5); const p = camp.noTrajeto(camp.sEntrada - 2.5); fixarCamera(...mirante(p, { D: largo() ? 5.4 : 7, h: 1.9, alto: 1, de: camp.noTrajeto(camp.sEntrada + 2), giro: 1.6 })); camp.recem.forEach((g, i) => { g.userData.s = null; camp.levar(g, Math.max(.4, camp.sEntrada - 7.5 - i * .95), i % 2 ? .4 : -.3); }); });
    let s = camp.sEntrada - 7.5, ant = performance.now(); (function chegam() { const h = performance.now(), dt = Math.min(.05, (h - ant) / 1000); ant = h; if (!anda) return; if (s < camp.sEntrada - 1.4) { s += dt * .95; camp.recem.forEach((g, i) => camp.levar(g, Math.max(.4, s - i * .95), i % 2 ? .4 : -.3)); } else camp.recem.forEach(g => { g.userData.anda = false; }); requestAnimationFrame(chegam); })();
    await espera(J.suave ? 300 : 2600); await narrar(Q.cena.slice(1)); anda = false; return escuro([], () => { camp.recem.forEach(g => { g.userData.anda = false; }); camp.acomodarRecem({ x: entrada.x + entrada.dx * 1.6, z: entrada.z }); });
  }
  const [a, b] = { seca: [P[0], 'roca'], doenca: [P[0], P[2]], excedente: ['roca', P[1]], solo: [P[0], P[2]] }[c], roca = () => { const r = camp.partes.find(p => p.t === 'roca'); return mirante({ x: r.x, z: r.z }, { D: 4.8, h: 2.5 }); }, ver = s => s === 'roca' ? roca() : vistaDoSinal(s, camp.sinais[s].foco2 || camp.sinais[s]);
  if (c === 'seca') { await escuro([], () => { fixarCamera(...doAlto()); }); const sol = q => { mundo.estacao(.85 * (1 - q), 0); mundo.definirHora(1.05 - .75 * Math.abs(Math.cos(q * Math.PI * 3))); }; await animar(J.suave ? .4 : 4, sol); }
  await escuro([Q.cena[0]], () => { porDesafio(); aHora(c === 'doenca' ? .55 : .9); fixarCamera(...ver(a)); }); await narrar([Q.cena[1]]); await voar(...ver(b), 1.7); return narrar([Q.cena[2]]);
}
function guiarSinal() { const l = [0, 1, 2].filter(i => !J.sinais.includes(i)), s = i => camp.sinais[D().sinais[i].prop], i = perto(l, s); if (i === undefined) return; const q = s(i); camp.apontar(q, .8); J.alvo = { x: q.x, z: q.z, h: q.h, nome: D().sinais[i].nome }; ui.objetivo(sinais.objetivo, `${J.sinais.length} de 3 sinais vistos`, m[1]); }
async function verSinal(i) {
  const q = D().sinais[i], o = camp.sinais[q.prop]; controle(false); camp.apontar(null); J.alvo = null; await voar(...vistaDoSinal(q.prop, o.foco2 || o, jog), 1); lente.ay = .06; await ui.falar('O que se vê', [q.ver]); lente.ay = 0; lado(true);
  const e = await insistir({ pergunta: sinais.pergunta, opcoes: sinais.respostas, certa: q.tipo, dica: 'O que veio primeiro: isto ou o problema?', explicacao: q.explica }, { sobre: `Sinal ${J.sinais.length + 1} de 3: ${q.nome}`, fixa: true, contexto: q.ver, certo: sinais.certo[q.tipo], errado: sinais.errado }); lado(false); J.sinais.push(i); premiar('memoria', e ? 1 : 2); await voltarAoJogo();
  if (J.sinais.length < 3) { salvar(); guiarSinal(); } else { entrar('porque'); ui.aviso('Os três sinais foram vistos. Fale com o ancião.', 4200); } await linhaDoOlhar(); controle(true);
}
async function juntarCausas() {
  const antes = J.memoria; enquadrar('fala'); await dizer(falas7.porque); const e = await marcarCausas(J.carta); premiar('memoria', e ? 2 : 3); await perguntar(perguntaCausa, 0); enquadrar('fala'); await dizer(falas7.afetados); J.afetados = await quemFoiAfetado(J.carta); await concluir(1, 'debate', [['Sinais', 3], ['Memória', J.memoria - antes + 6]]); entrar('debate'); return debater();
}

// ---------- etapa 2: ouvir, comparar, decidir e justificar
function reunir() { const l = [...new Set(Object.values(D().saidas).map(s => s.quem))]; l.forEach(n => { const p = camp.lugarPerto(camp.praca, [2.7, 3.1, 3.6, 4.2], { min: .5, longe: .6 }); camp.mudar(quem(n), p.x, p.z, [camp.praca.x, camp.praca.z]); }); aAldeia(); }
async function debater() {
  soltarLente(); await escuro(['O povo se reúne na área coletiva.'], () => { reunir(); aHora(HORA.debate); J.camera = 'jogador'; }); await aproximar(); enquadrar('fala'); await dizer(falas7.debate); J.ouvidas ||= []; soltarLente(); J.alvo = null;
  const Q = D(), E = debate; for (; ;) {
    const k = await escolherSaida(J.carta, J.ouvidas); if (!k) break; const s = Q.saidas[k], g = quem(s.quem); const olhos = g.userData.alturaOlhos; J.conversa = g; const vista = mirante(g.position, { D: largo() ? 2.1 : 2.8, h: olhos + .12, alto: olhos - .2, de: { x: g.position.x + Math.sin(g.rotation.y), z: g.position.z + Math.cos(g.rotation.y) }, giro: 1.7, tapa: .3 }); camp.mudar(g, g.position.x, g.position.z, [vista[0].x, vista[0].z]); await voar(...vista, .8); lente.ay = .08; await ui.falar(nomeDe(s.quem), s.defesa); lente.ay = 0; if (J.ouvidas.includes(k)) continue; lado(true);
    const e = await insistir(s.duvida, { sobre: `A dupla pensa: ${s.nome.toLowerCase()}`, certo: E.certo, errado: E.errado }); lado(false); premiar('memoria', e ? 1 : 2); J.ouvidas.push(k); salvar();
  }
  J.conversa = null; soltarLente(); await voltarAoJogo(.6); await aproximar(); enquadrar('fala'); await dizer(falas7.decidir); J.saida = await decidirSaida(J.carta); J.cuidado = await escolherCuidado(J.carta, J.saida); J.novas = []; J.passos = 0; enquadrar('fala'); await dizer([decidiu[J.governo]]);
  J.decisao = limparTexto(await ui.escrever(E.porque, E.notaPorque, LIMITE.porque, { botao: E.botao, min: 20, modelo: E.modelo }), LIMITE.porque); som.tambores(); salvar(); await perguntar(perguntaDecisao, 0); await descobrir(Q.carta, 'Aconteceu de verdade'); await concluir(2, 'planta', [['Saídas ouvidas', J.ouvidas.length], ['Decisão', 1]]); entrar('planta'); return reverPlanta();
}

// ---------- etapa 3: a planta depois do desafio e o mutirão
async function reverPlanta() {
  enquadrar('fala'); await dizer(falas7.planta); await verEstrago(J); premiar('territorio', 2); await perguntar(D().lugar, 1); enquadrar('fala'); await dizer(falas7.construir); if (!Array.isArray(J.novas) || J.novas.some(p => p.k === undefined || p.t !== S().constroi[p.k])) J.novas = []; const x = contexto(); await construirNaPlanta(J, x, salvar); premiar('territorio', 2); J.passos = 0;
  enquadrar('fala'); await dizer(falas7.mutirao); soltarLente(); await escuro([], () => { porObras(0); camp.aoTrabalho(); ajudantes(); aAldeia(); aHora(HORA.mutirao); J.camera = 'jogador'; }); entrar('mutirao'); await linhaDoOlhar(); controle(true);
}
// duas pessoas esperam em cada obra
const AJUDAM = ['Caçador', 'Mulher do grupo', 'Jovem', 'Mãe'], GENTE_DA_OBRA = i => AJUDAM.slice(i * 2, i * 2 + 2).map(quem).filter(Boolean);
// uma de cada lado, à vista de quem bate o tambor
function ajudantes() {
  camp.novas.forEach((n, i) => {
    const l = GENTE_DA_OBRA(i); l.forEach(g => { g.userData.ob.r = 0; g.visible = false; }); n.vista = mirante({ x: n.x, z: n.z, raio: n.raio + .3 }, { D: n.raio + (largo() ? 3.6 : 4.6), h: 2.3, alto: Math.min(1.2, n.h * .4), de: beira(n) }); const c = n.vista[0], u = Math.atan2(c.x - n.x, c.z - n.z);
    l.forEach((g, j) => { const p = camp.lugarPerto(n, [n.raio + .55, n.raio + .9, n.raio + 1.4], { min: .4, longe: .6, nota: (x, z) => { const a = Math.atan2(x - n.x, z - n.z) - u - (j ? 1.35 : -1.35); return 1.6 * Math.cos(a); } }); g.visible = true; g.userData.ob.r = .3; camp.mudar(g, p.x, p.z, [n.x, n.z]); });
  });
}
// o ponto livre mais perto da obra, do lado de quem vem da área coletiva
function beira(n) { const u = Math.atan2(camp.praca.x - n.x, camp.praca.z - n.z); let q = null, nota = -99; for (let i = 0; i < 25; i++) for (const d of [n.raio + .75, n.raio + 1.2]) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .26, w = { x: n.x + Math.sin(u + g) * d, z: n.z + Math.cos(u + g) * d }, f = Math.min(.3, folga(w.x, w.z)) * 2 - Math.abs(g) * .1 - (d - n.raio) * .1; if (f > nota) { nota = f; q = w; } } return q; }
const luzDaMarca = q => q ? q.luz ||= q.raio ? beira(q) : q : { x: 999, z: 999 };
function guiarMutirao() { const n = obraAtual(); if (!n) return; const b = beira(n), k = Math.floor(J.passos / 3); camp.apontar(b, .8); J.alvo = { ...b, h: 1.7, nome: textoDaPeca(J.carta, n.t).nome }; ui.objetivo(mutirao.objetivo, mutirao.nota.replace('{n}', k).replace('{t}', 2), m[3]); }
// quem está dentro do canteiro da obra vai para a beira antes de ela subir
async function sairDoCanteiro(n) { const d = Math.hypot(jog.x - n.x, jog.z - n.z); if (d > n.raio + .45) return; const b = beira(n), x = jog.x, z = jog.z; await animar(J.suave ? .1 : .7, k => { jog.x = x + (b.x - x) * k; jog.z = z + (b.z - z) * k; }); }
// cada obra sobe em três passos, e cada passo é um trecho no ritmo do tambor
async function ajudar() {
  const n = obraAtual(); if (!n) return; const T7 = textoDaPeca(J.carta, n.t), R = mutirao, gente = GENTE_DA_OBRA(Math.floor(J.passos / 3)); let juntas = 0, meta = 0; controle(false); camp.apontar(null); J.alvo = null; if (J.passos % 3 === 0) { await sairDoCanteiro(n); n.firmar(); }
  await voar(...n.vista, .9); lente.ay = largo() ? .04 : .1; if (largo()) lente.ax = .06;
  do {
    const p = J.passos % 3 + 1; let k = 0; meta += R.batidas; juntas += await noRitmo({ nome: T7.passos[p - 1], textos: R, meta: R.batidas, tempo: R.tempos[p - 1], suave: J.suave, aoQuadro: f => gente.forEach(g => { g.userData.corpo.rotation.x = J.suave ? 0 : .24 * Math.max(0, 1 - f * 5); }), aoAvancar: q => { if (q >= 1) return; const de = k, ate = .17 * q; k = ate; animar(.2, u => { if (k === ate) n.passo(p, de + (ate - de) * u); }); } });
    gente.forEach(g => { g.userData.corpo.rotation.x = 0; }); const de = k; k = 1; await animar(J.suave ? .2 : .9, u => n.passo(p, de + (1 - de) * u)); n.passo(p, 1); sombra(); J.passos++; som.colher(); salvar();
  } while (J.passos % 3);
  soltarLente(); som.tambores(); ui.aviso(`${R.pronta} ${R.ritmo.replace('{n}', juntas).replace('{t}', meta)}`, 3200, true); premiar('territorio', juntas >= meta * .6 ? 2 : 1); await espera(J.suave ? 300 : 1500);
  if (J.passos < 6) { guiarMutirao(); await voltarAoJogo(); await linhaDoOlhar(); return controle(true); } return cuidarDoLugar();
}
async function cuidarDoLugar() {
  const q = camp.novas.find(n => manejo.tipos[n.t]), [certa, dica, explicacao] = manejo.tipos[q.t], e = manejo.erradas; await voar(...mirante({ x: q.x, z: q.z, raio: q.raio + .3 }, { D: q.raio + 3.4, h: 2.6, alto: Math.min(1, q.h * .35), de: jog }), 1.1); lado(true); await insistir({ pergunta: `${textoDaPeca(J.carta, q.t).nome}. ${manejo.pergunta}`, opcoes: [certa, e[0][0], e[1][0]], certa: 0, dica, explicacao }, { sobre: manejo.sobre, conta: 1, erradas: [null, e[0][1], e[1][1]], errado: 'Olhe de novo.' }); lado(false); await descobrir('canto', 'Força no mesmo ritmo');
  await concluir(3, 'tempo', [['Obras', 2], ['Território', 6]]); soltarLente(); await escuro([], () => { camp.aoTrabalho(); aAldeia(); aHora(HORA.tempo); J.camera = 'jogador'; }); entrar('tempo'); await aproximar(); return passarOTempo();
}

// ---------- etapa 4: vinte anos depois
async function passarOTempo() {
  enquadrar('fala'); await dizer(falas7.pronto); soltarLente(); J.alvo = null; ui.objetivo(''); await escuro([], () => { fixarCamera(...doAlto()); aHora(.8); }); som.estrela(); await verOsAnos();
  await escuro([], () => { tirarFoto('depois'); aAldeia(); aHora(HORA.marcas); J.camera = 'jogador'; }); await aproximar(); enquadrar('fala'); J.marcas = []; await dizer(falas7.tempo.slice(0, 2)); await compararPaisagem(J); await dizer(falas7.tempo.slice(2)); await afastar(); entrar('marcas'); await linhaDoOlhar(); controle(true);
}
// a câmera não sai do lugar: só o tempo passa. As mudanças grandes acontecem durante as noites
async function verOsAnos() {
  const c = el('div'), n = el('b'), t = el('p'), T0 = TEMPO[J.carta], N = [.322, .572, .822]; let ano = 0, parte = 0, frase = -1; c.id = 'passa'; t.setAttribute('role', 'status'); c.append(n, t); document.body.append(c);
  await animar(J.suave ? 7 : 13, q => {
    const a = Math.max(1, Math.round(q * 20)), i = tempo7.anos.reduce((m, [x], j) => a >= x ? j : m, 0); if (a !== ano) { ano = a; n.textContent = `${tempo7.ano} ${a}`; } if (i !== frase) { frase = i; t.textContent = tempo7.anos[i][1]; som.estrela(); }
    if (!J.suave) mundo.definirHora(J.hora = J.horaAlvo = 1 - .85 * Math.cos(q * Math.PI * 8 + 1.333)); mundo.estacao(T0 + (.85 - T0) * Math.min(1, q * 1.2), 0); if (parte < 3 && q >= N[parte]) vinteAnos(++parte);
  }); som.tambores(); await espera(J.suave ? 700 : 1800); c.remove();
}
const proximaMarca = () => [0, 1, 2].find(i => !J.marcas.includes(i)), NOME_MARCA = ['A obra do mutirão', 'Algo novo', 'A área coletiva'];
function guiarMarca() { const i = proximaMarca(); if (i === undefined) return; const q = camp.marcas7[i], b = luzDaMarca(q); camp.apontar(b, .8); J.alvo = { ...b, h: q.h, nome: NOME_MARCA[i] }; ui.objetivo(tempo7.objetivo, `${J.marcas.length} de 3 marcas vistas`, m[4]); }
async function verMarca(i) {
  const q = camp.marcas7[i], s = S(), c = s.cuidado[J.cuidado][1], txt = [[s.esperada, c], [s.inesperada.texto], [permanece[J.governo]]][i]; controle(false); camp.apontar(null); J.alvo = null; await voar(...mirante({ x: q.x, z: q.z, raio: (q.raio || .8) + .3 }, { D: q.raio ? q.raio + 3.3 : i === 2 ? 3.6 : 3.4, h: 2.1, alto: i === 2 ? 1 : .6, de: jog }), 1.1); lente.ay = .06; await ui.falar('O que se vê', txt); lente.ay = 0; lado(true);
  const e = await insistir({ pergunta: tempo7.pergunta, opcoes: tempo7.respostas, certa: i, dica: tempo7.dicas[i], explicacao: tempo7.explica[i] }, { sobre: `Marca ${J.marcas.length + 1} de 3`, fixa: true, contexto: txt[0], certo: tempo7.certo[i], errado: tempo7.errado }); lado(false); J.marcas.push(i); premiar('memoria', e ? 1 : 2); await voltarAoJogo();
  if (J.marcas.length < 3) { salvar(); guiarMarca(); } else { entrar('corrente'); ui.aviso('As três marcas foram vistas. Fale com o ancião.', 4200); } await linhaDoOlhar(); controle(true);
}
async function ligar() {
  const antes = J.memoria; enquadrar('fala'); await dizer(falas7.corrente); const e = await ligarCorrente(J); premiar('memoria', e ? 1 : 2); await perguntar(perguntaTempo7, 0); await descobrir('itaunas', 'Aconteceu perto daqui'); if (!J.fotos.depois) tirarFoto('depois'); await concluir(4, 'diario', [['Marcas', 3], ['Memória', J.memoria - antes + 6]], ['transformacoes']); if (J.selos.length >= 20) await ui.retorno(true, 'Os 20 selos são seus!', 'O povo passou pelas 20 dimensões de uma civilização, da cooperação às transformações históricas.'); entrar('diario'); await aproximar(); return escreverDiario();
}

// ---------- etapa 5: o Diário, o código, a visita e a última pergunta
async function escreverDiario() {
  const Q = diario; enquadrar('fala'); await dizer(falas7.diario); J.mudou = limparTexto(await ui.escrever(Q.mudou, Q.notaMudou, LIMITE.mudou, { botao: Q.botao, min: 20, modelo: Q.modelo }), LIMITE.mudou); esquecerDiario(); salvar(); await perguntar(perguntaVersao, 2); som.tambores(); await mostrarDiario(J); premiar('codigo', 2); entrar('compartilhar'); return compartilhar();
}
const verCodigo = (o = {}) => mostrarCodigo(linkDe(nossoCodigo()), o);
async function compartilhar() {
  await aproximar(); enquadrar('fala'); await dizer(falas7.privacidade); const e = await separarInformacoes(); J.contas.push(2); som.conta(); premiar('codigo', e ? 1 : 2); await aproximar(); enquadrar('fala'); await dizer(falas7.codigo); await verCodigo(); await descobrir('qrcode', 'De uma fábrica para o mundo'); await dizer(falas7.comentar); await perguntar(perguntaComentario, 2); entrar('navegar'); return irNavegar();
}
// a viagem de canoa: a dupla lê a água, guia a canoa entre as pedras e chega à outra civilização
let viagem = null, leme = null; const nossaCanoa = () => { const c = J.canoa || lerSave(6)?.canoa || {}, n = v => [0, 1, 2].includes(v) ? v : 0; return { tinta: n(c.tinta), faixa: n(c.faixa) }; };
async function irNavegar() { enquadrar('fala'); await dizer(falas7.navegar); soltarLente(); const e = await lerAgua(); premiar('territorio', e ? 1 : 2); J.navegou = await remar(); premiar('territorio', J.navegou); entrar('visitar'); await descobrir('extremoz', navegar7.descoberta); return irVisitar(true); }
async function remar() {
  const Q = navegar7, d = J.terra === 'encosta' ? -1 : 1; controle(false); camp.apontar(null); J.alvo = null; ui.objetivo(''); let chegou = null; const fim = new Promise(ok => { chegou = ok; }), passos = () => ui.objetivo(Q.objetivo, Q.passos.replace('{n}', viagem.lidas), m[5]);
  await escuro([], () => {
    clima(.85); aHora(HORA.navegar); viagem = criarViagem(cena, mundo, { pintar, ...nossaCanoa(), sentido: d, espelho: Math.random() < .5 ? 1 : -1 }); J.camera = 'livre'; soltarLente(); definirFogo(false);
    M.mover = dt => { const lat = Math.max(-1, Math.min(1, ctl.x + (dt > 0 ? ctl.olharX / dt * .45 : 0))), forca = -ctl.z; ctl.olharX = ctl.olharY = 0; const p = viagem.mover(dt, leme === null ? lat : Math.max(-1, Math.min(1, (leme - viagem.l) * 1.4)), forca, ctl.ativo, J.suave); Object.assign(jog, { ...p, vx: 0, vz: 0 }); };
    M.camera = (dt, t) => viagem.camera(cam, dt, t, J.suave); M.mover(0); sombra();
  });
  Object.assign(viagem, { aoChegar: chegou, aoAvisar(i) { ui.aviso(Q.avisos[i], 4200); }, aoLer(i, boa) { if (boa) som.acerto(); ui.aviso(boa ? Q.boa[Math.min(2, viagem.lidas - 1)] : Q.ruim, boa ? 1900 : 3000); passos(); } }); passos(); J.alvo = { ...viagem.porto, h: 5, nome: 'Fumaça' }; camp.apontar(viagem.porto, 2.4); ui.aviso(toque ? Q.toque : Q.teclas, 4200); controle(true); await fim;
  const n = viagem.lidas; controle(false); J.alvo = null; ui.objetivo(''); som.tambores(); await escuro(Q.fim); return n;
}
function sairDoRio() { if (!viagem) return; viagem.sair(); viagem = null; M.mover = M.camera = null; camp.apontar(null); definirFogo(true); aAldeia(); aHora(HORA[J.etapa] ?? .9); J.camera = 'jogador'; }
const lerVisita = () => { try { const v = JSON.parse(localStorage.getItem(VISITA)); return v?.povo ? v : null; } catch { return null; } };
async function irVisitar(direto) {
  const v = lerVisita(); if (v) return voltou(v); if (direto !== true) { enquadrar('fala'); await dizer([falas7.dicas.visitar]); } const r = await escolherVisita(t => { const s = acharCodigo(t); return s && s !== nossoCodigo() && lerCivilizacao(s) ? s : ''; });
  if (r?.link || r?.vizinho !== undefined) { salvar(); $('#preto').classList.add('on'); await espera(700); return abrirJornada(r.link || codigoDoVizinho(r.vizinho)); } if (viagem) await escuro([], sairDoRio); await afastar(); etapas.visitar(); if (r?.camera) ui.aviso('Depois da visita, volte a esta jornada.', 4000); controle(true);
}
async function voltou(v) { J.visitou = { povo: v.povo }; try { localStorage.removeItem(VISITA); } catch {} enquadrar('fala'); await dizer(falas7.voltou); entrar('hoje'); return verHoje(); }
async function verHoje() {
  enquadrar('fala'); await dizer(falas7.hoje); const d = perguntaFinal7; await dizer(d.antes); await aproximar('pergunta'); await insistir(d, { sobre: 'A última pergunta do ancião', conta: 3 }); enquadrar('fala'); await dizer(nomear(falas7.fim)); await afastar(); som.tambores(); entrar('fim'); await escuro(['Fim da Jornada 7: Desafios.', 'Tudo muda. O que vale é saber por quê.'], () => { aAldeia(); aHora(HORA.fim); }); painelFinal();
}
function painelFinal() {
  controle(false); ui.livre(c => {
    const nota = J.selos.length >= 20 ? 'Todos os 20 selos do projeto!' : `${J.selos.length} de 20 selos do projeto.`, botao = (t, f, cl = 'vazio') => { const b = el('button', t, cl); b.onclick = () => { som.toque(); ui.fecharPainel(); f(); }; return b; };
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Jornada 7 concluída!', 'certo'), el('p', `O ${doPovo(J)} enfrentou ${{ seca: 'a grande seca', cheia: 'a cheia', recem: 'a chegada de outro povo', doenca: 'a doença na aldeia', excedente: 'o excesso da colheita', solo: 'o cansaço do solo' }[J.carta]} e registrou a decisão no Diário.`), botao(codigo.deNovo, async () => { await verCodigo({ botao: 'Voltar' }); painelFinal(); }, 'cheio'));
    c.append(ui.trilha(6), el('h3', diario.titulo), diarioNaTela(J), el('h3', 'Comentários de outras duplas'), listaComentarios(J), ui.colar(J.contas), ui.selos(J.selos, true), el('p', nota, 'nota')); const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, w]) => { const i = el('li'); i.append(el('b', w), el('span', n)); l.append(i); }); const q = el('ol', null, 'agora-que'); agora7.forEach(t => q.append(el('li', t))); c.append(l, el('h3', 'E agora?'), q);
    const b = el('button', 'Encerrar por hoje', 'cheio'); b.onclick = () => location.reload(); c.append(b, botao('Visitar outra civilização', async () => { const r = await escolherVisita(t => { const s = acharCodigo(t); return s && s !== nossoCodigo() && lerCivilizacao(s) ? s : ''; }); if (r?.link || r?.vizinho !== undefined) return abrirJornada(r.link || codigoDoVizinho(r.vizinho)); painelFinal(); }), botao(navegar7.deNovo, async () => { J.navegou = Math.max(J.navegou ?? 0, await remar()); salvar(); await escuro([], sairDoRio); etapas.fim(); painelFinal(); }), botao('Passear pela aldeia', () => { controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }));
  });
}

// no rio, tocar no objetivo para a canoa e deixa chegar logo
const pausaNoRio = () => ui.livre(c => { const Q = navegar7.pular, a = el('button', Q.seguir, 'cheio'), b = el('button', Q.chegar, 'vazio'); a.onclick = () => { som.toque(); ui.fecharPainel(); controle(true); }; b.onclick = () => { som.toque(); ui.fecharPainel(); viagem.fim = true; viagem.aoChegar(); }; c.append(el('h2', Q.titulo), el('p', Q.texto), a, b); });
// a vista da tela inicial: a aldeia do alto
const capa = () => fixarCamera(...doAlto());
// ---------- a cada quadro
M.aoQuadro = (dt, t) => { viagem?.atualizar(dt, t, J.suave); if (!ctl.ativo || Math.floor(t * 2) === Math.floor((t - dt) * 2)) return; if (J.etapa === 'sinais') guiarSinal(); };
M.aoAbrirDiario = async () => { controle(false); await diario7(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (viagem && !viagem.fim) return pausaNoRio(); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 7', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

// a tela inicial já mostra a aldeia da dupla
clima(.85); definirFogo(true); { const s = lerSalvo() || lerSave(6) || lerSave(5) || lerSave(4); if (s) ['terra', 'pecas', 'material', 'oficinas', 'simbolo', 'tracado', 'vigia', 'portal', 'feitoDe', 'boasVindas', 'governo'].forEach(k => { if (s[k] !== undefined && s[k] !== null) J[k] = s[k]; }); }
prepararVila(); aAldeia(); aHora(.62); telaInicial({ n: 7, salvo: lerSalvo(), inicio: 'Entrar na aldeia', retomar, comecar }); iniciarLaco(); capa(); addEventListener('resize', () => { if (J.etapa === 'titulo') capa(); });
if (recebido[0] === 'C') { const c = lerComentario(recebido), s = lerSalvo(); let nosso = false; if (c && s) { const antes = Object.fromEntries(GUARDAR.map(k => [k, J[k]])); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); try { nosso = ORDEM.indexOf(s.etapa) >= ORDEM.indexOf('navegar') && c.para === marcaDe(nossoCodigo()); } catch {} Object.assign(J, antes); } if (nosso) $('#comecar').textContent = 'Ler o comentário recebido'; else ui.livre(c => { const b = el('button', 'Entendi', 'cheio'); b.onclick = () => ui.fecharPainel(); c.append(el('h2', textoRecebido.titulo), el('p', textoRecebido.outro), b); }); }
window.jogo = { J, jog, ctl, mirar, camp, render, mundo, L, V, cam, cena, lente, altura, fixarCamera, aHora, clima, prepararVila, aAldeia, mirante, VISTA7, vistaDoSinal, temSaida, folga, noMundo, noChao, ocupado, contexto, porDesafio, porObras, vinteAnos, acertarNovas, beira, doAlto, tirarFoto, capa, nossoCodigo, estado7: () => estado7(J), props, reunir, get entrada() { return entrada; }, get viagem() { return viagem; }, remar, sairDoRio, leme(l) { leme = l; }, nivel: fixarNivel };   // para testes
