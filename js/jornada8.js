// Roteiro da Jornada 8: Culminância
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { criarMostra } from './mostra.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, guardarCarta, achados, criarAchar, escuro, abrirSom, reagir, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { etapas8, missoes8, abertura8, falas8, nomes8, corda, perguntaCorda, partes, perguntaComeco, mostra, duvidas, galeria, perguntaComparar, licao, publicado, avaliacao, perguntaFinal8, hoje8, leitura8, marcas8, apresentacao, cartas8, agora8 } from './conteudo8.js';
import { desafios, ordemDesafios } from './desafios7.js';
import { planta7, recebido as textoRecebido } from './conteudo7.js';
import { AREAS, doModelo, noMundo, conferir, conferir5, crescer, resolver5 } from './planta.js';
import { preparar, conferir7 } from './planta7.js';
import { acharEntrada, avaliar, caminhoBom, melhorVigia, podeVigia } from './caminho.js';
import { bomPortal } from './paineis6.js';
import { estado7, mostrarCodigo, lerRecebido, listaComentarios } from './paineis7.js';
import { doPovo, valores, preencher, linhaDoPovo, escolherMarca, dividirVozes, vozesBoas, ensaiar, imagens8, esquecerImagens, apresentarParte, lanternas, revisarTextos, escolherLicenca, autoavaliar, conversar, lerMarca, avaliacaoNaTela, mostrarCartaz, cartazNaTela, esquecerCartaz, diario8 } from './paineis8.js';
import { povosDaRoda, mapaDaTurma, acharIguais, abrirGaleria } from './galeria.js';
import { abrirApresentacao } from './apresentacao.js';
import { guardarCivilizacao, lerComentario, marcasDe, linkDe, LIMITE, limparTexto } from './codigo.js';
import { paradas } from './conteudo3.js';
import { governos } from './conteudo5.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { clarao } from './claro.js';
import { lerSave, recebido, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';
import { completarMoeda, temMoeda, quadroDePrecos } from './moeda.js';
import { completarAlfabeto, nomeNoPortal } from './letras.js';

const { $, el } = ui; ui.etapas = etapas8;
Object.assign(J, { terra: null, ficar: null, simbolos: {}, pecas: [], material: null, justifica: '', combinados: {}, governo: null, limite: null, oficinas: [], pote: null, cestos: null, regra: null, ensino: null, normas: {}, textos: {}, desenhos: {}, forma: 'roda', rota: [], tracado: [], vigia: null, portal: null, feitoDe: 'madeira', boasVindas: '', consertos: [], carta: null, afetados: null, saida: null, cuidado: null, decisao: '', novas: [], mudou: '', fotos: {}, quantos: null, relacao: null, recebidos: [], estacas: [], virada: null, falas: [], vozes: [], tempoEnsaio: 0, contadas: 0, foto8: '', licao: '', licenca: null, avaliacao: [null, null] });
const camp = M.camp = criarMostra(cena, mundo), V = camp.visoes, L = camp.lugares; camp.pes = jog;
const nomear = l => l.map(t => t.replaceAll('{povo}', doPovo(J))), quem = camp.quem, ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), tudo = () => [...J.pecas, ...J.oficinas], S = () => desafios[J.carta]?.saidas[J.saida];
const nomeDe = n => nomes8[n] || n;
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; }, pintar = (c, t) => pintura(c, J.simbolo || SIMBOLO, t, { margem: .2 });

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; };
function falarCom(g) {
  if (g.userData.comAcao) return; g.userData.comAcao = true; if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', ativa: () => !/titulo|abrindo/.test(J.etapa), fazer: falarAnciao }, () => g.position.x, () => g.position.z);
  acao({ r: 2.7, texto: 'Conversar', ativa: () => g.visible && !/titulo|abrindo|chegada/.test(J.etapa), fazer: async () => { controle(false); await olharPessoa(g); const n = g.userData.nome; await ui.falar(nomeDe(n), [falas8.gente[n] || (camp.recem.includes(g) ? 'Hoje, este também é o meu povo.' : 'Que dia bonito para contar histórias!')]); controle(true); } }, () => g.position.x, () => g.position.z);
}
camp.todos.forEach(falarCom);
acao({ r: 9, prior: true, texto: corda.acao, ativa: () => J.etapa === 'corda' && !!proximaEstaca() && onde.longe < 1.5, fazer: fincar }, () => jog.x, () => jog.z);   // a estaca vai para o lugar em que a dupla está
acao({ r: 2.6, prior: true, texto: () => `${mostra.acao}: ${partes[J.contadas].nome}`, ativa: () => J.etapa === 'mostra' && J.contadas < 5 && !!camp.estacoes, fazer: apresentar }, () => camp.estacoes?.[J.contadas]?.frente.x ?? 999, () => camp.estacoes?.[J.contadas]?.frente.z ?? 999);

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-8', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque', 'quantos', 'relacao', 'terra', 'ficar', 'simbolos', 'pecas', 'material', 'justifica', 'combinados', 'governo', 'limite', 'oficinas', 'pote', 'cestos', 'regra', 'numeros', 'moeda', 'ensino', 'normas', 'textos', 'desenhos', 'forma', 'tracado', 'vigia', 'portal', 'feitoDe', 'boasVindas', 'consertos', 'carta', 'afetados', 'saida', 'cuidado', 'decisao', 'novas', 'mudou', 'recebidos', 'letras', 'palavra'];
const GUARDAR = [...DE_ANTES, 'contas', 'estacas', 'virada', 'falas', 'vozes', 'tempoEnsaio', 'contadas', 'foto8', 'licao', 'licenca', 'avaliacao'];
const ORDEM = ['corda', 'linha', 'roteiro', 'ensaio', 'convidados', 'mostra', 'galeria', 'comparar', 'publicar', 'avaliar', 'legado', 'fim'];   // pontos em que o progresso é salvo
const lerSalvo = () => { const s = lerSave(8); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { const g = foto => localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, k === 'foto8' ? foto : J[k]])) })); try { g(J.foto8); return true; } catch { try { g(''); return true; } catch { return false; } } }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: Inclusão Digital', 'Etapa 3 de 5: Geografia', 'Etapa 4 de 5: Geografia', 'Etapa 5 de 5: Inclusão Digital'];
const PASSO = { corda: 1, linha: 1, roteiro: 2, ensaio: 2, convidados: 3, mostra: 3, galeria: 4, comparar: 4, publicar: 5, avaliar: 5, legado: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { corda: .8, linha: 1, roteiro: 1.1, ensaio: 1.25, convidados: 1.55, mostra: 1.68, galeria: 1.8, comparar: 1.8, publicar: .75, avaliar: 1.05, legado: 1.62, fim: 1.8 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  corda() { guiarCorda(); ui.missao(1, missoes8[1]); },
  linha() { J.alvo = ancora(); ui.objetivo('Monte a linha do tempo com o ancião', 'A corda está pronta', m[1]); },
  roteiro() { J.alvo = ancora(); ui.objetivo('Prepare a fala com o ancião', 'Cinco partes, cinco minutos', m[2]); ui.missao(2, missoes8[2]); },
  ensaio() { J.alvo = ancora(); ui.objetivo('Ensaie com o ancião', 'O roteiro está pronto', m[2]); },
  convidados() { J.alvo = ancora(); ui.objetivo('Receba os convidados', 'Fale com o ancião', m[3]); ui.missao(3, missoes8[3]); },
  mostra() { guiarMostra(); },
  galeria() { J.alvo = ancora(); ui.objetivo('Sente na roda dos povos', 'Fale com o ancião', m[4]); ui.missao(4, missoes8[4]); },
  comparar() { J.alvo = ancora(); ui.objetivo('Compare os povos da roda', 'Fale com o ancião', m[4]); },
  publicar() { J.alvo = ancora(); ui.objetivo('Prepare a versão definitiva', 'Fale com o ancião', m[5]); ui.missao(5, missoes8[5]); },
  avaliar() { J.alvo = ancora(); ui.objetivo('Faça a autoavaliação', 'Fale com o ancião', m[5]); },
  legado() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'É o último passo do caminho', m[5]); },
  fim() { J.alvo = null; ui.objetivo('Projeto concluído', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
async function concluir(n, proxima, premios, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await ui.missaoCompleta(n, missoes8[n], premios, novos, ok, J.contas, achados.splice(0)); }
const aHora = v => { camp.vento = v > 1.3 ? .1 : 1; mundo.definirHora(J.hora = J.horaAlvo = v); }, clima = (k, f = 0) => { mundo.estacao(k, f); definirChuva(f); }, porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; }, sombra = () => { render.shadowMap.needsUpdate = true; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const linhaDoOlhar = (v = 1100) => J.alvo ? olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, v) : null, animar = (seg, f) => new Promise(ok => { const t0 = performance.now(), p = () => { const k = Math.min(1, (performance.now() - t0) / (seg * 1000)); f(k); k < 1 ? requestAnimationFrame(p) : ok(); }; p(); });
const folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r - .32));
// procura um ponto de vista livre de casas e copas; "de" é o lado preferido
const ABERTAS = ['cozinha', 'pouso', 'encontro'];   // obras com telhado sobre postes: a câmera não pode ficar debaixo
const mirante = (foco, o) => mirar(foco, o).vista;
// os dois lados do portal e os painéis da Mostra também tapam a vista
const pilares = () => { const p = camp.portal, l = p ? [-1, 1].map(k => ({ x: p.x, z: p.z + k * (p.vao / 2 + .2), r: .35 })) : []; return l.concat((camp.estacoes || []).map(e => ({ x: e.x, z: e.z, r: .55 }))); };
function mirar(foco, { D: longe = 4.6, h = 2.6, alto = .35, giro = 2.4, de = camp.praca, tapa = .9 } = {}) {
  const u = Math.atan2(de.x - foco.x, de.z - foco.z), G = mundo.obstaculos.filter(o => o.r >= tapa || o.arvore && o.r > 0).concat(pilares()).filter(o => Math.hypot(o.x - foco.x, o.z - foco.z) > (foco.raio || .7)); let q = null, nota = -99;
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
const achar = criarAchar(cartas8), descobrir = async (id, titulo) => { guardarCarta(id); await ui.descoberta(titulo, [[id, cartas8[id]]]); };

// ---------- a aldeia da Jornada 7, vinte anos depois da decisão
let entrada = null; const tipos = l => l.map(p => p?.t).sort().join();
function prepararVila() {
  if (!AREAS[J.terra]) J.terra = 'varzea'; const modelo = doModelo(J.terra), base = Array.isArray(J.pecas) ? J.pecas.slice(0, 8) : []; if (tipos(base) !== tipos(modelo) || !conferir(J.terra, base).every(x => x.ok)) J.pecas = modelo; if (J.pecas.length < 9) J.pecas = [...J.pecas, ...crescer(J.terra, J.pecas)]; J.material ||= J.terra === 'varzea' ? 'barro' : 'pedra';
  if (!Array.isArray(J.oficinas) || J.oficinas.length !== 4 || !conferir5(J.terra, J.pecas, J.oficinas).every(x => x.ok)) J.oficinas = resolver5(J.terra, J.pecas) || J.oficinas; if (!governos[J.governo]) J.governo = 'conselho'; J.limite ??= 0; J.regra ??= 0; J.ensino ??= 0; J.normas = { cabras: 0, agua: 0, casa: 0, ...J.normas }; if (!J.rota?.length || J.rota.some(id => !paradas[id])) J.rota = ['arabia', 'india', 'sudeste', 'china'];
  camp.erguer(J.terra, J.pecas, J.material, pintar); camp.mudarParaVila(); camp.montarOficinas(J.terra, J.oficinas, pintar).forEach(p => p.erguer(1)); completarMoeda(J); completarAlfabeto(J); if (temMoeda(J)) camp.porPrecos(quadroDePrecos(J)); camp.guardarOficinas(J.oficinas); camp.aoTrabalho(); camp.abrirCaminhos(tudo()); camp.marcar(); Object.entries(J.normas).forEach(([k, i]) => camp.combinar(k, i)); camp.acampamento(true); camp.limparObras(); entrada = acharEntrada(J.terra, camp.praca, mundo.obstaculos); camp.entrada = entrada;
  if (!Array.isArray(J.tracado) || J.tracado.length < 2 || !caminhoBom(avaliar(J.tracado, mundo.obstaculos, entrada))) J.tracado = entrada.boa; camp.abrirCaminho(J.tracado, entrada); camp.porMarcos(3); camp.construirAgua(J.terra); camp.construirObra(J.terra)(1); const o = mundo.obstaculos.filter(o => o.r > 0 && !camp.todos.some(g => g.userData.ob === o)); if (!J.vigia || podeVigia(J.terra, J.vigia, o, camp.trajeto, tudo())) J.vigia = melhorVigia(J.terra, Array.from({ length: 8 }, (_, i) => camp.noTrajeto(2.5 + (camp.sEntrada - 3) * i / 7)), o, camp.trajeto, tudo());
  camp.construirVigia(J.vigia)(1); if (!J.portal || Object.values(bomPortal(J.portal)).some(x => x !== null)) J.portal = { x: 3, y: 3, z: 2 }; camp.montarPortal(J.portal, J.feitoDe, { placa: J.boasVindas, pintar, degrau: 'rampa', nome: nomeNoPortal(J) })(1); sombra();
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

// ---------- o desafio, as obras do mutirão e vinte anos de vida
// por que um quadrado livre na planta não serve no cenário: o caminho ou uma obra passa por ali
function ocupado(c, l) { const p = noMundo(J.terra, c, l); if (camp.trajeto.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 1.7)) return planta7.caminho; const gente = new Set(camp.todos.map(g => g.userData.ob)); return mundo.obstaculos.some(o => o.r > 0 && !o.leve && !o.nova && !gente.has(o) && Math.hypot(o.x - p.x, o.z - p.z) - o.r < 1.15) ? planta7.obra : ''; }
const contexto = () => { const { zona, dePe } = estado7(J); return preparar({ carta: J.carta, terra: J.terra, pecas: dePe, zona, ocupado }, S().constroi); };
// as construções guardadas ainda servem? Se a planta mudou, vale uma solução possível
function acertarNovas() { const x = contexto(), ok = Array.isArray(J.novas) && J.novas.length === 2 && J.novas.every((p, i) => p?.t === S().constroi[i]) && conferir7(x, J.novas).every(r => r.ok); if (!ok) J.novas = (x.solucao || J.novas).map((p, k) => ({ ...p, k })); }
// quando falta alguma escolha da Jornada 7, vale um exemplo
function acertarDesafio() { if (!desafios[J.carta]) J.carta = ordemDesafios[0]; if (!S()) { J.saida = Object.keys(desafios[J.carta].saidas)[0]; J.novas = []; } J.cuidado ??= 0; J.afetados ??= 0; J.quantos ??= 1; J.relacao ??= 1; }
function vinteAnos() {
  acertarDesafio(); camp.estragar(J.carta, estado7(J).onde); acertarNovas(); camp.desocupar(J.novas); camp.construir(J.novas, { material: J.material, escura: J.carta === 'cheia' }).forEach(n => { n.pronta(); n.firmar(); }); camp.recuperar(); camp.novas.forEach(n => n.maduro()); clima(.85); if (J.carta === 'recem') { camp.chegarRecem(); camp.sairRecem(3); camp.acomodarRecem(camp.novas.find(n => n.t !== 'horta') || camp.novas[0]); } camp.porMarcas(S().inesperada.prop); camp.todos.forEach(falarCom); sombra();
}
const montar = () => { camp.limpar8(); prepararVila(); vinteAnos(); };
const doAlto = () => { const p = camp.praca, v = J.terra === 'varzea', k = largo() ? 1 : 1.25; return v ? [ponto(p.x - 11 * k, altura(p.x, p.z) + 8.5 * k, p.z + 7 * k), noChao(p.x + 3, p.z - 1.5, .2)] : [ponto(p.x - 11 * k, altura(p.x, p.z) + 7 * k, p.z + 6 * k), noChao(p.x + 2, p.z - 1, .4)]; };
// uma foto da aldeia iluminada, para o cartaz
function tirarFoto() { const h = J.hora, alvo = J.horaAlvo, [a, b] = doAlto(); aHora(1.74); cam.position.copy(a); cam.rotation.set(0, 0, 0); cam.lookAt(b); J.foto8 = fotografar(1000, 420, 46, []).imagem.toDataURL('image/jpeg', .74); aHora(h); J.horaAlvo = alvo; esquecerCartaz(); }

// ---------- começo e retomada
function herdar() { const a = [7, 6, 5, 4, 3, 2, 1].map(lerSave).find(Boolean); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; }); }
function lembrar() { J.rota = lerSave(3)?.rota || J.rota || []; J.mito = lerSave(1)?.mito || null; J.fotos = lerSave(7)?.fotos || {}; const c = lerSave(7)?.recebidos; if (c?.length && !J.recebidos.length) J.recebidos = c; esquecerImagens(); esquecerCartaz(); }
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; herdar(); lembrar(); Object.assign(J, { contas: [], estacas: [], virada: null, falas: [], vozes: [], tempoEnsaio: 0, contadas: 0, foto8: '', licao: '', licenca: null, avaliacao: [null, null] });
  await escuro(abertura8, () => { $('#titulo').hidden = true; montar(); aAldeia(); J.camera = 'jogador'; aHora(HORA.corda); som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 8'); ui.passo(1); J.alvo = ancora();
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6600);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); lembrar(); let etapa = s.etapa; const foi = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); if (foi('ensaio') && (J.falas.length !== 5 || !vozesBoas(J.vozes))) etapa = 'roteiro'; J.salva = etapa; J.etapa = 'abrindo'; if (etapa === 'corda') J.estacas = J.estacas.slice(0, 2); if (etapa === 'mostra') J.contadas = Math.min(J.contadas, 4);   // quem saiu no meio da última parte refaz só essa parte
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; montar(); if (etapa === 'corda') { camp.porCorda(); J.estacas.forEach(porEstaca); } if (foi('mostra')) { if (foi('galeria')) J.contadas = 5; porMostra(); } aAldeia(); if (etapa === 'mostra') esperarNa(J.contadas); if (etapa === 'galeria' || etapa === 'comparar') sentarNaRoda(); if (etapa === 'fim') { darBastao(); porNoite(); }
    aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; sombra();
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); await receber(); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}
// o comentário que voltou de outra dupla vale para o código da Jornada 7 e para a versão definitiva
const nossoCodigo = () => guardarCivilizacao({ ...J, afetado: J.afetados ?? 0, cuidado: J.cuidado ?? 0, porque: J.decisao, definitiva: !!J.licenca });
const marcasNossas = s8 => { const l = [], de = (s, mais = {}) => { try { l.push(...marcasDe(completarAlfabeto(completarMoeda({ ...s, rota: lerSave(3)?.rota || [], afetado: s.afetados ?? 0, cuidado: s.cuidado ?? 0, porque: s.decisao, ...mais })))); } catch {} }; const s7 = lerSave(7); if (s7?.saida) de(s7); if (s8?.saida) { de(s8, { definitiva: !!s8.licenca }); de({ ...s8, licao: '', licenca: null }); } return l; };
async function receber() { const c = recebido[0] === 'C' && lerComentario(recebido); if (!c || !marcasNossas(J).includes(c.para)) return; const { para: _, ...x } = c; if (J.recebidos.some(r => JSON.stringify(r) === JSON.stringify(x))) return; controle(false); som.estrela(); await lerRecebido(x); J.recebidos = [...J.recebidos, x].slice(-6); salvar(); controle(true); }

async function falarAnciao() {
  controle(false); camp.apontar(null); await aproximar();
  if (J.etapa === 'chegada') {
    if (!J.povo) { await dizer(falas8.semNome); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); }
    await dizer(falas8.chegada); await ui.caminho(1, 'O caminho da Jornada 8', 'É a última jornada. São cinco etapas até a Mostra das Civilizações.', 'Começar a etapa 1'); enquadrar('fala'); await dizer(falas8.corda); camp.porCorda(); J.estacas = []; sombra(); await afastar(); entrar('corda'); await linhaDoOlhar(); return controle(true);
  }
  const F = { linha: montarLinha, roteiro: montarRoteiro, ensaio: treinar, convidados: receberConvidados, galeria: abrirRoda, comparar: compararPovos, publicar, avaliar: seAvaliar, legado }[J.etapa]; if (F) return F();
  await dizer([falas8.dicas[J.etapa] || falas8.dicas.fim]); await afastar(); etapas[J.etapa]?.(); controle(true);
}

// ---------- etapa 1: a corda do tempo e a linha do tempo do povo
const TRES = ['origem', 'partida', 'ficar'], COR8 = { origem: '#8a2a16', partida: '#c23b1f', ficar: '#3f7a2e', escrita: '#1f5f80', hoje: '#7e2712' }, FOLGA = { origem: [286, 300], partida: [48, 72], ficar: [6, 22] };   // quantos mil anos cada estaca pode variar
const contador = el('div', null, ''); contador.id = 'anos'; contador.hidden = true; contador.setAttribute('role', 'status'); $('#hud .lado').append(contador);
let onde = { s: 0, anos: 0, longe: 9 }, errosE = 0, desdeE = 0; const proximaEstaca = () => TRES.find(k => !J.estacas.includes(k)), porExtenso = a => a < 1 ? corda.agora : corda.anos.replace('{n}', Math.round(a / (a < 30 ? 1 : 5)) * (a < 30 ? 1 : 5));
const porEstaca = k => camp.fincar(k, corda.estacas[k][0], corda.estacas[k][1], COR8[k]);
function mostrarLugar(k) { const q = camp.noTrajeto(camp.sDe(corda.estacas[k][0]) + (k === 'origem' ? .3 : 0)); camp.apontar({ x: q.x, z: q.z }, .7, true); J.alvo = { x: q.x, z: q.z, h: 1.5, nome: corda.estacas[k][1] }; }
function guiarCorda() { const k = proximaEstaca(); if (!k) return; errosE = 0; desdeE = performance.now(); ui.objetivo(corda.objetivo[k], corda.conta[k] || '', m[1]); camp.apontar(null); J.alvo = null; if (k === 'origem') mostrarLugar(k); contador.hidden = false; }
async function fincar() {
  const k = proximaEstaca(), [a, b] = FOLGA[k], [, nome, texto] = corda.estacas[k], aqui = onde.anos; if (aqui < a || aqui > b) { errosE++; som.erro(); ui.aviso((aqui > b ? corda.cedo : corda.tarde).replace('{anos}', porExtenso(aqui).toLowerCase()), 4200); if (errosE > 1) mostrarLugar(k); return; }
  controle(false); contador.hidden = true; camp.apontar(null); J.alvo = null; const e = porEstaca(k); som.bater(); const y = e.position.y; await animar(J.suave ? .1 : .7, q => { e.position.y = y + .9 * (1 - q) ** 2; }); e.position.y = y; som.colher(); sombra(); await olharPara(e.position.x, y + 1.2, e.position.z, 500); J.estacas.push(k); premiar('memoria', errosE ? 1 : 2); await espera(J.suave ? 100 : 700); await ui.retorno(true, `${nome}: ${corda.certo.toLowerCase()}`, texto);
  if (proximaEstaca()) { salvar(); guiarCorda(); await linhaDoOlhar(); return controle(true); } return verCorda();
}
// nomes sobre a cena, presos aos lugares da corda: [mil anos atrás, texto, altura em px, cor]
const rotulos = el('div'); rotulos.id = 'rotulos'; rotulos.hidden = true; document.body.append(rotulos); let presos = [];
const rotular = l => { presos = l.map(([a, t, alto, cor]) => { const q = camp.noTrajeto(camp.sDe(a)), d = el('div'), b = el('b', t); d.classList.toggle('baixo', alto < 0); d.style.setProperty('--a', Math.abs(alto) + 'px'); d.style.setProperty('--c', cor); d.append(b); return { d, p: noChao(q.x, q.z, .3) }; }); rotulos.replaceChildren(...presos.map(x => x.d)); rotulos.hidden = !l.length; };
let alfinetes = [];
function porAlfinetes() {
  const w = innerWidth, h = innerHeight, topo = Math.max(112, faixaH.offsetTop + faixaH.offsetHeight + 50), l = alfinetes.map(({ d, p }) => { const v = p.clone().project(cam); return { d, x: Math.max(52, Math.min(w - 52, (v.x + 1) / 2 * w)), y: Math.max(topo, Math.min(h - 46, (1 - v.y) / 2 * h)) }; });
  for (let n = 0; n < 10; n++) { l.forEach((a, i) => l.slice(i + 1).forEach(b => { const dx = 104 - Math.abs(a.x - b.x), dy = 84 - Math.abs(a.y - b.y); if (dx <= 0 || dy <= 0) return; if (dx < dy) { const s = a.x < b.x ? -1 : 1; a.x += s * dx / 2; b.x -= s * dx / 2; } else { const s = a.y < b.y ? -1 : 1; a.y += s * dy / 2; b.y -= s * dy / 2; } })); l.forEach(a => { a.x = Math.max(52, Math.min(w - 52, a.x)); a.y = Math.max(topo, Math.min(h - 46, a.y)); }); }
  l.forEach(({ d, x, y }) => { d.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
}
M.aposDesenhar = () => { if (alfinetes.length) porAlfinetes(); if (rotulos.hidden) return; for (const { d, p } of presos) { const v = p.clone().project(cam), x = (v.x + 1) / 2 * innerWidth, b = d.firstChild, w = b.offsetWidth / 2 + 6; b.style.marginLeft = Math.max(w - x, Math.min(0, innerWidth - w - x)).toFixed(1) + 'px'; d.style.transform = `translate(${x.toFixed(1)}px,${((1 - v.y) / 2 * innerHeight).toFixed(1)}px)`; } };
const daCorda = () => { const v = J.terra === 'varzea', p = camp.praca, k = largo() ? 1 : 2.1, mx = p.x / 2, mz = p.z / 2; return v ? [ponto(mx + 1, 14.5 * k, mz + 14 * k), ponto(mx, 0, mz - 2.4)] : [ponto(mx - 1, 13 * k, mz + 13 * k), ponto(mx + .5, 0, mz - .8)]; };
const nomesDaCorda = () => [['origem', largo() ? 1 : -1], ['partida', largo() ? -1 : -2], ['ficar', 3], ['escrita', 2], ['hoje', 1]].map(([k, n]) => { const e = corda.estacas[k], h = Math.sign(n) * (innerHeight < 431 ? 20 + 25 * (Math.abs(n) - 1) : 28 + 34 * (Math.abs(n) - 1)); return [e ? e[0] : 0, e ? `${e[1]}: ${e[0]} mil anos` : corda.hoje, h, COR8[k]]; });
async function verCorda() {
  await escuro([], () => { porEstaca('escrita'); camp.fincar('hoje', 0, corda.hoje, COR8.hoje); fixarCamera(...daCorda()); aHora(.85); sombra(); }); let feito = -1; await animar(J.suave ? .3 : 4.5, q => { const n = Math.floor(q * 15); if (n !== feito) { feito = n; camp.pintarCorda(n / 15, true); if (n % 3 === 0) som.conta(); } }); rotular(nomesDaCorda()); som.colher(); lente.ay = largo() ? .03 : .08; await ui.falar('Ancião', falas8.cordaVista, true); lente.ay = 0; rotular([]); lado(true); await insistir(perguntaCorda, { sobre: PERGUNTA[0], conta: 0 }); lado(false);
  await escuro([], () => { aAldeia(); J.camera = 'jogador'; aHora(HORA.linha); }); achar('lukasa'); entrar('linha'); await aproximar(); return montarLinha();
}
async function montarLinha() { enquadrar('fala'); await dizer(falas8.linha); J.virada = await linhaDoPovo(J); premiar('memoria', 2); await concluir(1, 'roteiro', [['Estacas', 3], ['Memória', 10]]); camp.guardarCorda(); sombra(); entrar('roteiro'); return montarRoteiro(); }

// ---------- etapa 2: o roteiro da fala, as vozes e o ensaio
async function montarRoteiro() {
  await aproximar(); enquadrar('fala'); await dizer(falas8.ensaio); J.falas = []; for (let i = 0; i < 5; i++) J.falas.push(await escolherMarca(J, i)); esquecerCartaz(); salvar(); premiar('codigo', 2); enquadrar('fala'); await dizer(falas8.vozes); J.vozes = await dividirVozes(J); salvar(); await perguntar(perguntaComeco, 2); entrar('ensaio'); return treinar();
}
async function treinar() {
  await aproximar(); enquadrar('fala'); await dizer(falas8.treinar); soltarLente(); await escuro([], () => { publico(); aHora(HORA.ensaio); const a = camp.anciao.position, p = camp.praca; fixarCamera(...mirante({ x: a.x, z: a.z, raio: 1.2 }, { D: largo() ? 3.6 : 4.6, h: 1.7, alto: .75, de: p, giro: 1.2 })); }); lado(true); J.tempoEnsaio = Math.round(await ensaiar(J, aplaudir)); lado(false); som.tambores(); premiar('codigo', 2);
  await concluir(2, 'convidados', [['Partes da fala', 5], ['Código', 6]]); await escuro([], () => { camp.aoTrabalho(); aAldeia(); J.camera = 'jogador'; aHora(HORA.convidados); }); entrar('convidados'); await aproximar(); return receberConvidados();
}
// quem escuta o ensaio: as crianças e a oleira, perto do ancião
function publico() { const a = camp.anciao.position, p = camp.praca, usados = []; ['Menina', 'Menino', 'Mãe'].map(quem).filter(Boolean).forEach(g => { const q = camp.lugarPerto(a, [1.1, 1.5, 2], { min: .45, longe: .5, nota: (x, z) => 1.4 * Math.cos(Math.atan2(x - a.x, z - a.z) - Math.atan2(p.x - a.x, p.z - a.z)) * .2 - usados.reduce((n, u) => n + Math.max(0, .9 - Math.hypot(u.x - x, u.z - z)), 0) }); usados.push(q); camp.mudar(g, q.x, q.z, [p.x, p.z]); }); }

// a cada parte contada, quem escuta pula de alegria
const aplaudir = () => pular(['Menina', 'Menino', 'Mãe'].map(quem).filter(Boolean));
function pular(gente) { som.conta(); if (J.suave) return; gente.forEach((g, i) => { const y = altura(g.position.x, g.position.z); espera(i * 90).then(() => animar(.62, k => { g.position.y = y + Math.abs(Math.sin(k * Math.PI * 2)) * .13 * (1 - k * .5); })).then(() => { g.position.y = y; }); }); }

// ---------- etapa 3: os convidados chegam, e a dupla apresenta as cinco partes
const visitas = () => camp.chegarGente(3);
// à noite, a claridade das tochas alcança o rosto de quem chega e de quem pergunta
function clarear(p, olho) { const q = olho.clone(); q.x += (p.x - q.x) * .45; q.z += (p.z - q.z) * .45; q.y += .35; camp.fogueira.emprestar(q); }
async function receberConvidados() {
  enquadrar('fala'); await dizer(falas8.convidados.slice(0, 1)); soltarLente(); J.alvo = null; ui.objetivo(''); let anda = true, s = camp.sEntrada - 5.6; const G = visitas(); G.forEach(falarCom);
  await escuro([], () => { porMostra(); aHora(1.66); camp.acenderTochas(); G.forEach((g, i) => { g.userData.s = null; if (g.userData.tocha) g.userData.tocha.visible = true; camp.levar(g, Math.max(.4, s - i * 1.05), i % 2 ? .4 : -.3); }); const p = camp.noTrajeto(camp.sEntrada - 2.2), v = mirante(p, { D: largo() ? 5.6 : 7.2, h: 1.9, alto: 1.05, de: camp.noTrajeto(camp.sEntrada + 2), giro: 1.6 }); fixarCamera(...v); clarear(p, v[0]); sombra(); });
  let ant = performance.now(); (function chegam() { if (!anda) return; const h = performance.now(), dt = Math.min(.05, (h - ant) / 1000); ant = h; if (s < camp.sEntrada - .9) { s += dt * .95; G.forEach((g, i) => camp.levar(g, Math.max(.4, s - i * 1.05), i % 2 ? .4 : -.3)); } else G.forEach(g => { g.userData.anda = false; }); requestAnimationFrame(chegam); })(); som.tambores(); await espera(J.suave ? 300 : 2400); lente.ay = .08; await ui.falar(nomeDe('Visitante'), mostra.chegam.concat(falas8.gente.Visitante)); lente.ay = 0; anda = false;
  await escuro([], () => { G.forEach(g => { g.userData.anda = false; }); camp.fogueira.emprestar(); aAldeia(); J.contadas = 0; esperarNa(0); aHora(HORA.mostra); J.camera = 'jogador'; sombra(); }); await aproximar(); enquadrar('fala'); await dizer(falas8.convidados.slice(1)); await afastar(); entrar('mostra'); await linhaDoOlhar(); controle(true);
}
// os painéis: a imagem de cada um chega um instante depois
function porMostra() { camp.lugaresDaMostra(); const nomes = partes.map(p => p.nome), por = l => { camp.montarEstacoes(nomes, l); partes.forEach((_, i) => camp.acender8(i, i < J.contadas ? 1 : 0)); sombra(); }; por([]); imagens8(J).then(por); }
// os convidados esperam em volta do painel, sem tapar a frente
function esperarNa(i) { const e = camp.estacoes[i]; if (!e) return; const G = visitas(), usados = [], f = e.frente; G.forEach(falarCom); G.forEach(g => { if (g.userData.tocha) g.userData.tocha.visible = true; g.userData.ob.r = .3; const q = camp.lugarPerto(e, [1.9, 2.3, 2.8, 3.3], { min: .45, longe: .6, nota: (x, z) => { const u = Math.atan2(x - e.x, z - e.z) - e.giro, a = Math.abs(Math.atan2(Math.sin(u), Math.cos(u))); return -.9 * Math.abs(a - .95) - usados.reduce((n, w) => n + 1.5 * Math.max(0, .85 - Math.hypot(w.x - x, w.z - z)), 0) - 1.2 * Math.max(0, .9 - Math.hypot(f.x - x, f.z - z)); } }); usados.push(q); camp.mudar(g, q.x, q.z, [e.x, e.z]); g.userData.s = null; g.userData.anda = false; }); claroNoPainel(e); sombra(); }
const claroNoPainel = e => camp.fogueira.emprestar(new T.Vector3(e.frente.x, altura(e.frente.x, e.frente.z) + 2.3, e.frente.z));
function guiarMostra() { const i = J.contadas, e = camp.estacoes?.[i]; if (!e) return; camp.apontar(e.frente, .8); J.alvo = { ...e.frente, h: 1.6, nome: partes[i].nome }; ui.objetivo(mostra.objetivo.replace('{parte}', partes[i].nome), mostra.nota.replace('{n}', i), m[3]); }
const verEstacao = (e, D = 4) => mirante({ x: e.x, z: e.z, raio: 1.3 }, { D: largo() ? D : D * 1.35, h: 2, alto: 1.1, de: e.frente, giro: 1.2, tapa: .4 });
async function apresentar() {
  const i = J.contadas, e = camp.estacoes[i], P = partes[i], Q = duvidas[P.id], G = visitas(), quemPergunta = G.find(g => g.userData.nome === Q?.quem) || G[0], v = valores(J); controle(false); camp.apontar(null); J.alvo = null; await voar(...verEstacao(e), .9); await apresentarParte(J, i, (await imagens8(J))[i]); som.tambores();
  let erros = 0; if (!Q) { J.contas.push(1); pular(G); } else { J.conversa = quemPergunta; const alto = quemPergunta.userData.alturaOlhos; const vis = mirante(quemPergunta.position, { D: largo() ? 2 : 2.7, h: alto + .1, alto: alto - .2, de: e.frente, giro: 1.8 }); clarear(quemPergunta.position, vis[0]); await voar(...vis, .8); lado(true); erros = await insistir({ ...Q, pergunta: preencher(Q.pergunta, J, v), opcoes: Q.opcoes.map(o => preencher(o, J, v)) }, { sobre: `${nomeDe(Q.quem)}: ${mostra.sobre.toLowerCase()}`, conta: i === 0 ? 0 : 1, certo: mostra.certo, errado: mostra.errado }); lado(false); J.conversa = null; claroNoPainel(e); }
  await voar(...verEstacao(e, 5.2), .9); som.estrela(); await animar(J.suave ? .2 : 1.8, k => camp.acender8(i, k)); J.contadas++; P.dimensoes.forEach(d => { if (!J.selos.includes(d)) { J.selos.push(d); novosSelos.push(d); } }); premiar('territorio', erros ? 1 : 2); ui.aviso(lanternas(i), 3400, true); await espera(J.suave ? 200 : 2200); salvar();
  if (J.contadas < 5) { esperarNa(J.contadas); await voltarAoJogo(); guiarMostra(); await linhaDoOlhar(); return controle(true); } return fimDaMostra();
}
const novosSelos = [];
async function fimDaMostra() {
  await escuro([], () => { camp.fogueira.emprestar(); aHora(1.78); fixarCamera(...doAlto()); }); tirarFoto(); som.tambores(); ui.aviso(mostra.todas, 2400, true); await espera(J.suave ? 300 : 2400); await desenharNoCeu(); await escuro([], () => { ceu?.parar(); ceu = null; soltarLente(); sentarNaRoda(); J.camera = 'jogador'; aHora(HORA.galeria); }); await aproximar(); enquadrar('fala'); await dizer(falas8.depoisDaMostra); achar('rotas');
  await concluir(3, 'galeria', [['Partes contadas', 5], ['Lanternas', 20]], novosSelos.splice(0)); entrar('galeria'); return abrirRoda();
}

// das vinte lanternas saem vaga-lumes, que desenham no céu o símbolo do povo, um para cada pixel pintado
const LUZ8 = [, '#ff8050', '#ffcf52', '#86a8ff', '#fff3d6']; let ceu = null;
async function desenharNoCeu() {
  const [a, b] = doAlto(), d = b.clone().sub(a).setY(0).normalize(), u = new T.Vector3(-d.z, 0, d.x), l = J.simbolo || SIMBOLO, n = l.length, q = largo() ? 1.42 : 1.05, c = a.clone().addScaledVector(d, 31).add(ponto(0, largo() ? 8.6 : 12, 0)), pts = l.flatMap((f, y) => [...f].map((v, x) => +v ? { p: c.clone().addScaledVector(u, (x - (n - 1) / 2) * q).add(ponto(0, ((n - 1) / 2 - y) * q, 0)), cor: LUZ8[v] } : null).filter(Boolean)); if (!pts.length) return;
  ceu = camp.soltarVagalumes(pts, largo() ? 2 : 1.3); const anda = ceu; let k = 0; (function voam() { if (ceu !== anda) return; anda(k, performance.now() / 1000); requestAnimationFrame(voam); })();
  ui.aviso(nomear([mostra.vagalumes])[0], 6200, true); mundo.definirHora(1.94); som.estrela(); const alvo = a.clone().addScaledVector(d, 31).add(ponto(0, largo() ? 1.6 : 4.6, 0)); voar(a, alvo, 2.6); await animar(J.suave ? .4 : 5, v => { k = v; }); som.colher(); await espera(J.suave ? 2600 : 3400);
}

// ---------- etapa 4: a roda dos povos
function sentarNaRoda() { aAldeia(); camp.emRoda([...visitas(), quem('Homem da montanha'), quem('Mulher do litoral')].filter(Boolean), jog); visitas().forEach(g => { if (g.userData.tocha) g.userData.tocha.visible = false; }); sombra(); }
const roda = () => povosDaRoda(nossoCodigo(), { maximo: 6 });
async function abrirRoda() { await aproximar(); enquadrar('fala'); await dizer(falas8.roda); await mapaDaTurma(roda()); premiar('territorio', 2); entrar('comparar'); return compararPovos(); }
async function compararPovos() {
  const l = roda(); let e = 0; await aproximar(); soltarLente(); e += await acharIguais(l, 'terra'); premiar('territorio', e ? 2 : 3); await perguntar(perguntaComparar, 1); achar('pessoa'); await concluir(4, 'publicar', [['Povos comparados', l.length], ['Território', 7]]);
  await escuro(['Amanheceu. Os convidados partiram levando a história do povo.'], () => { camp.chegarGente(0); camp.acenderTochas(false); partes.forEach((_, i) => camp.acender8(i, 0)); camp.aoTrabalho(); aAldeia(); J.camera = 'jogador'; aHora(HORA.publicar); sombra(); }); entrar('publicar'); await aproximar(); return publicar();
}

// ---------- etapa 5: a versão definitiva, a autoavaliação e o bastão
const verCodigo = (o = {}) => mostrarCodigo(linkDe(nossoCodigo()), { titulo: publicado.titulo, guia: publicado.guia, notas: publicado.notas, ...o });
async function publicar() {
  await aproximar(); enquadrar('fala'); await dizer(falas8.publicar); J.licao = limparTexto(await ui.escrever(licao.titulo, licao.nota, LIMITE.licao, { botao: licao.botao, min: 15, modelo: licao.modelo }), LIMITE.licao); salvar(); await revisarTextos(J, salvar); $('#povo').textContent = J.povo; J.licenca = await escolherLicenca(); esquecerCartaz(); salvar(); await descobrir('licencas', 'Um combinado que atravessa o mundo');
  som.tambores(); premiar('codigo', 3); await verCodigo(); await mostrarCartaz(J, linkDe(nossoCodigo())); entrar('avaliar'); return seAvaliar();
}
async function seAvaliar() { await aproximar(); enquadrar('fala'); await dizer(falas8.avaliar); await autoavaliar(J, salvar); await conversar(J); premiar('memoria', 2); entrar('legado'); return legado(); }
let bastao = null; const darBastao = () => { if (!bastao) { bastao = camp.criarBastao(); cam.add(bastao); } bastao.position.set(largo() ? .66 : .27, -.62, -1.02); bastao.rotation.set(-.2, 0, largo() ? .22 : .12); };
function porNoite() { camp.porCidade(); camp.crescerCidade(1); partes.forEach((_, i) => camp.acender8(i, 1)); }
async function legado() {
  soltarLente(); await escuro([], () => { partes.forEach((_, i) => camp.acender8(i, 1)); aAldeia(); aHora(HORA.legado); J.camera = 'jogador'; sombra(); }); await aproximar(); enquadrar('fala'); await dizer(falas8.legado); darBastao(); const f = bastao.position.clone(); som.estrela(); await animar(J.suave ? .1 : 1.5, k => { const q = k * k * (3 - 2 * k); bastao.position.set(f.x * q, f.y + .12 * (1 - q), -1.5 + (f.z + 1.5) * q); }); await espera(500);
  const d = perguntaFinal8; await dizer(d.antes); await aproximar('pergunta'); await insistir(d, { sobre: 'A última pergunta do ancião', conta: 3 }); enquadrar('fala'); await dizer(nomear(falas8.fim)); bastao.visible = false; return verHoje();
}
// a aldeia vira vila, e a vila vira cidade; depois, a dupla lê três marcas dela, voltando no tempo em cada uma
const HOJE = 1.66; let marcasH = null, vistaH = null; const olharH = v => { vistaH = v; return v(largo()); }, faixaH = el('div', null, ''), botoesH = el('div'); faixaH.id = 'leitura'; botoesH.id = 'marcas8'; faixaH.hidden = botoesH.hidden = true; faixaH.setAttribute('role', 'status'); document.body.append(faixaH, botoesH);
const ICONE8 = { rua: '<path d="M9 28Q4 18 14 14T14 3M23 28q-4-9 5-13T24 3" stroke-width="2.6"/><path d="M16 27q-3-7 3-11t0-11" stroke-dasharray="3 3.4" stroke-width="2"/>', praca: '<circle cx="16" cy="16" r="12" stroke-width="2.6"/><circle cx="16" cy="16" r="6.4" stroke-width="2"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/>', agua: '<path d="M16 3q9 11 9 17a9 9 0 0 1-18 0q0-6 9-17z" stroke-width="2.6"/><path d="M11.500 20a4.500 4.500 0 0 0 4.500 4.500" stroke-width="2"/>', bairros: '<path d="M4 28V5h9v23M7.500 10h2M7.500 15h2M7.500 20h2M16.500 28V9M20 28v-6h4v6M24 28v-9h5v9M20 17h4" stroke-width="2.4"/>' };
async function verHoje() {
  soltarLente(); await escuro([], () => { camp.porCidade(); camp.crescerCidade(0); marcasH = camp.construirHoje(J.terra, pintar); camp.crescerHoje(0); aHora(HOJE); fixarCamera(...olharH(marcasH.geral)); }); som.tambores(); await espera(J.suave ? 200 : 900);
  const P = [.2, .44, .72, 1]; await clarao(() => { camp.trocarTempo(true); camp.crescerHoje(P[0]); });
  for (let i = 0; i < 3; i++) { await animar(J.suave ? .2 : 3, k => { const q = P[i] + (P[i + 1] - P[i]) * k; camp.crescerHoje(q); camp.crescerCidade((i + k) / 3); }); lente.ay = largo() ? .06 : .1; await ui.falar(['Muito tempo depois', 'O lugar mudou', 'Hoje'][i], [hoje8[i]]); lente.ay = 0; }
  const lidas = []; while (lidas.length < 3) { const id = await escolherMarcaDeHoje(lidas); await lerUma(id, lidas); }
  som.tambores(); lente.ay = largo() ? .06 : .1; await ui.falar('Hoje', leitura8.fim); lente.ay = 0;
  entrar('fim'); await escuro(['Fim da Jornada 8: Culminância.', nomear(['O {povo} chegou até aqui. Agora, a história é de vocês.'])[0]], () => { vistaH = null; camp.trocarTempo(false); camp.tirarHoje(); camp.crescerCidade(1); bastao.visible = true; aAldeia(); aHora(HORA.fim); J.camera = 'jogador'; }); painelFinal();
}
const escolherMarcaDeHoje = lidas => new Promise(fim => {
  const so = lidas.length === 2 && !lidas.includes('bairros');   // a leitura sempre passa pelos dois bairros
  faixaH.replaceChildren(el('b', leitura8.titulo), el('p', so ? leitura8.ultima : lidas.length ? leitura8.nota.replace('{n}', lidas.length) : leitura8.guia)); botoesH.replaceChildren(); alfinetes = Object.entries(marcas8).filter(([id]) => !so || id === 'bairros' || lidas.includes(id)).map(([id, Q]) => { const o = marcasH[id], b = el('button', null, 'marca8'), i = el('i'), feita = lidas.includes(id); i.innerHTML = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${feita ? '<path d="M7 17l6 6L25 9" stroke-width="4"/>' : ICONE8[id]}</svg>`; b.append(i, el('b', Q.nome)); if (feita) { b.classList.add('lida'); b.setAttribute('aria-label', `${Q.nome}, ${leitura8.lida}`); } b.onclick = () => { som.toque(); faixaH.hidden = botoesH.hidden = true; alfinetes = []; fim(id); }; botoesH.append(b); return { d: b, p: noChao(o.x, o.z, o.h) }; }); faixaH.hidden = botoesH.hidden = false;
});
async function lerUma(id, lidas) {
  const Q = marcas8[id], outro = id === 'bairros' ? v => animar(J.suave ? .2 : 1.8, k => camp.repartirHoje(v ? k : 1 - k)) : v => clarao(() => { camp.trocarTempo(!v); aHora(v ? .9 : HOJE); sombra(); }); camp.tracar(id); await voar(...olharH(marcasH[id].vista), 1.4); lado(true); const ok = await lerMarca(Q, lidas.includes(id) ? lidas.indexOf(id) + 1 : lidas.length + 1, { olhar: () => outro(true), voltar: () => outro(false) }); lado(false); if (!lidas.includes(id)) { lidas.push(id); premiar('memoria', ok ? 2 : 1); som.estrela(); } camp.tracar(null); await voar(...olharH(marcasH.geral), 1.2);
}
function painelFinal() {
  controle(false); ui.livre(c => {
    const link = linkDe(nossoCodigo()), nota = J.selos.length >= 20 ? 'Todos os 20 selos do projeto!' : `${J.selos.length} de 20 selos do projeto.`, botao = (t, f, cl = 'vazio') => { const b = el('button', t, cl); b.onclick = () => { som.toque(); ui.fecharPainel(); f(); }; return b; }, dois = el('div', null, 'botoes-f');
    dois.append(botao(galeria.titulo, async () => { const r = await abrirGaleria(nossoCodigo(), { voltar: 'Voltar ao fim da jornada' }); if (r?.visitar) return abrirJornada(r.visitar); painelFinal(); }), botao('Ver o código', async () => { await verCodigo({ botao: 'Voltar' }); painelFinal(); }));
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Projeto concluído!', 'certo'), el('p', nomear(['Vocês levaram o {povo} da primeira fogueira até a Mostra das Civilizações.'])[0]), botao(apresentacao.abrir, async () => { await abrirApresentacao(J, link); painelFinal(); }, 'cheio'), dois);
    const q = el('ol', null, 'agora-que'); agora8.forEach(t => q.append(el('li', t))); const par = el('div', null, 'par-f'), lado = el('div'), h = el('h3', 'E agora?'); lado.append(h, q); par.append(cartazNaTela(J, link, h), lado); c.append(par, el('h3', avaliacao.titulo), avaliacaoNaTela(J)); if (J.recebidos.length) c.append(el('h3', 'Comentários de outras duplas'), listaComentarios(J)); c.append(ui.trilha(6), ui.colar(J.contas), ui.selos(J.selos, true), el('p', nota, 'nota')); const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, w]) => { const i = el('li'); i.append(el('b', w), el('span', n)); l.append(i); }); c.append(l);
    const b = el('button', 'Encerrar por hoje', 'cheio'); b.onclick = () => location.reload(); c.append(botao('Passear pela aldeia', () => { controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }), b);
  });
}

// a vista da tela inicial: a aldeia do alto
// ---------- a cada quadro
M.aoQuadro = () => {
  if (J.etapa !== 'corda' || !ctl.ativo) return; onde = camp.ondeNaCorda(jog); const k = proximaEstaca(); if (!k) return; const t = onde.longe > 2.2 ? corda.longe : porExtenso(onde.anos); if (contador.textContent !== t) contador.textContent = t; contador.classList.toggle('longe', onde.longe > 2.2); if (!J.alvo && performance.now() - desdeE > 60000) mostrarLugar(k);
};
M.aoAbrirDiario = async () => { controle(false); await diario8(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 8', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

// a tela inicial já mostra a aldeia da dupla
clima(.85); definirFogo(true); { const s = lerSalvo(); if (s) GUARDAR.forEach(k => { if (s[k] !== undefined && s[k] !== null) J[k] = s[k]; }); else herdar(); lembrar(); }
montar(); aAldeia(); aHora(.62); telaInicial({ n: 8, salvo: lerSalvo(), inicio: 'Entrar na aldeia', retomar, comecar }); iniciarLaco(); addEventListener('resize', () => { if (vistaH) fixarCamera(...vistaH(largo())); });
if (recebido[0] === 'C') { const c = lerComentario(recebido), s = lerSalvo(); if (c && s && marcasNossas(s).includes(c.para)) $('#comecar').textContent = 'Ler o comentário recebido'; else ui.livre(c => { const b = el('button', 'Entendi', 'cheio'); b.onclick = () => ui.fecharPainel(); c.append(el('h2', textoRecebido.titulo), el('p', textoRecebido.outro), b); }); }
window.jogo = { J, jog, ctl, mirar, camp, render, mundo, L, V, cam, cena, lente, altura, fixarCamera, aHora, clima, montar, prepararVila, aAldeia, mirante, temSaida, folga, noMundo, noChao, doAlto, daCorda, rotular, nomesDaCorda, verHoje, desenharNoCeu, pintar, verEstacao, porMostra, esperarNa, sentarNaRoda, visitas8: visitas, quem8: quem, porNoite, darBastao, tirarFoto, nossoCodigo, roda, publico, sombra, get onde() { return onde; }, get entrada() { return entrada; }, nivel: fixarNivel };   // para testes
