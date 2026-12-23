// Roteiro da Jornada 3: Migrações
import * as T from '../vendor/three.min.js';
import { altura, NIVEL_AGUA } from './mundo.js';
import { criarCosta, LUGARES, RECIFES, beira } from './costa.js';
import { som, definirFogo } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, achados, criarAchar, escuro, abrirSom, desafio, reagir, voar, fixarCamera, iniciarLaco, fixarNivel } from './motor.js';
import { etapas3, missoes3, abertura3, falas3, sinais3, perguntasCausas, populacao, orientacao, errouLado, cartaRosa, rota3, encontro, travessia, mapaDigital, perguntasMapa, perguntasClima, partidas, perguntaFinal3, cartas3, agora3, climas3, paradas } from './conteudo3.js';
import { criarMemoria } from './memoria.js';
import { criarClimas } from './climas.js';
import { criarVisitas } from './visitas3.js';
import { medirRota, perguntarNoMapa, trocar, montarPassos, montarMapa, comporMapa, mostrarMapa, mapaNaTela, salvarMapa, lerPartida, nossoPovo, diario3 } from './paineis3.js';
import { lerSave } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapas3;
Object.assign(J, { lidos: [], quantos: null, relacao: null, rota: [], aprendeu: '', mapa: null, visitas: {}, fotos: {} });
const camp = M.camp = criarCosta(cena, mundo), memoria = criarMemoria(cena, camp), climas = criarClimas(cena, mundo, camp), L = LUGARES;
const nomear = l => l.map(t => t.replaceAll('{povo}', J.povo)), quem = n => camp.todos.find(g => g.userData.nome === n), PESCADORA = quem('Pescadora'), ponto = (x, y, z) => new T.Vector3(x, y, z);
const largo = () => innerWidth >= innerHeight, lado = v => { lente.alvo = 0; lente.ax = v && largo() ? .23 : 0; lente.ay = v && !largo() ? .25 : 0; };   // abre espaço na tela para o painel
const ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; };

// ---------- conversas e ações no cenário
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); return a; };
camp.todos.forEach(g => {
  if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', ativa: () => !/titulo|visita/.test(J.etapa) && g.visible, fazer: falarAnciao }, () => g.position.x, () => g.position.z);
  const daCosta = camp.costa.includes(g), n = g.userData.nome;
  acao({ r: daCosta ? 3 : 2.5, prior: () => g === PESCADORA && J.etapa === 'encontro', texto: () => g === PESCADORA && J.etapa === 'encontro' ? 'Aproximar-se' : 'Conversar', ativa: () => g.visible && !M.mover && !/titulo|abrindo|chegada|visita/.test(J.etapa) && (!daCosta || depois('troncos') || (g === PESCADORA && J.etapa === 'encontro')), fazer: async () => { if (g === PESCADORA && J.etapa === 'encontro') return encontrar(); controle(false); await olharPessoa(g); await ui.falar(n, [(camp.doOutroLado ? falas3.outrosDepois : falas3.outros)[n]]); controle(true); } }, () => g.position.x, () => g.position.z);
});
const SINAIS = ['lagoa', 'arbustos', 'abrigos'], proximoSinal = () => SINAIS.find(s => !J.lidos.includes(s));
SINAIS.forEach(s => acoes.push({ ...L[s], r: s === 'lagoa' ? 6 : 4, prior: true, texto: 'Ler o sinal', ativa: () => J.etapa === 'sinais' && proximoSinal() === s, fazer: () => lerSinal(s) }));
acoes.push({ ...L.vara, r: 2.6, prior: true, texto: 'Olhar a sombra', ativa: () => J.etapa === 'rosa', fazer: orientar });
camp.troncos.forEach(t => acoes.push({ x: t.x, z: t.z, r: 3, prior: true, texto: 'Pegar o tronco', ativa: () => t.vivo && J.etapa === 'troncos', fazer: () => pegarTronco(t) }));
acoes.push({ x: L.porto.x, z: L.porto.z, r: 3.2, prior: true, texto: () => J.etapa === 'jangada' ? 'Montar a jangada' : 'Subir na jangada', ativa: () => J.etapa === 'jangada' || J.etapa === 'travessia', fazer: () => J.etapa === 'jangada' ? montarJangada() : atravessarMar() });

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-3', DE_ANTES = ['povo', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'simbolo', 'regiao', 'regiaoPorque'], GUARDAR = [...DE_ANTES, 'contas', 'lidos', 'quantos', 'relacao', 'rota', 'aprendeu', 'mapa', 'visitas', 'fotos'];
const ORDEM = ['sinais', 'conta1', 'rosa', 'corda', 'encontro', 'troncos', 'jangada', 'travessia', 'margem', 'mapa', 'conta4', 'hoje', 'fim'];   // pontos em que o progresso é salvo
function depois(e) { return ORDEM.indexOf(J.etapa) >= ORDEM.indexOf(e); }
const lerSalvo = () => { const s = lerSave(3); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { const d = { v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) }; for (const x of [d, { ...d, mapa: null }, { ...d, mapa: null, fotos: {} }]) try { localStorage.setItem(CHAVE, JSON.stringify(x)); return true; } catch {} return false; }
const m = [, 'Etapa 1 de 5: História', 'Etapa 2 de 5: Geografia', 'Etapa 3 de 5: História', 'Etapa 4 de 5: Inclusão Digital', 'Etapa 5 de 5: Encerramento'];
const PASSO = { sinais: 1, conta1: 1, rosa: 2, corda: 2, encontro: 3, troncos: 3, jangada: 3, travessia: 3, margem: 3, mapa: 4, conta4: 4, hoje: 5, fim: 6, visita: 4 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { sinais: .72, conta1: .85, rosa: .2, corda: .34, encontro: .5, troncos: .62, jangada: .74, travessia: .85, margem: .3, mapa: 1.5, conta4: 1.55, hoje: 1.6, fim: .24 };   // 0 amanhecer, 1 dia claro, 2 noite
const etapas = {
  sinais() { guiarSinais(); ui.missao(1, missoes3[1]); },
  conta1() { J.alvo = ancora(); ui.objetivo('Conte ao ancião o que os sinais dizem', '', m[1]); },
  rosa() { J.alvo = { ...L.vara, h: 1.9, nome: 'Vara' }; camp.apontar(L.vara, 1.3); ui.objetivo('Vá até a vara fincada na areia', 'O sol está nascendo', m[2]); ui.missao(2, missoes3[2]); },
  corda() { J.alvo = ancora(); ui.objetivo('Volte ao ancião para medir a rota', '', m[2]); },
  encontro() { const p = PESCADORA.position; J.alvo = { x: p.x, z: p.z, h: 1.9 }; camp.fumaca(1); ui.objetivo('Vá até a fumaça, na praia', 'Outro povo vive lá', m[3]); ui.missao(3, missoes3[3]); },
  troncos() { camp.mostrarTroncos(true); contarTroncos(); },
  jangada() { J.alvo = { ...L.porto, h: 1.2 }; camp.apontar(L.porto, 1.6); ui.objetivo('Leve os troncos até a beira da água', '4 de 4 troncos', m[3]); },
  travessia() { camp.jangada.userData.fase(3); J.alvo = { ...L.porto, h: 1.2 }; camp.apontar(L.porto, 1.6); ui.objetivo('Suba na jangada', 'O mar está calmo agora', m[3]); },
  margem() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'Vocês chegaram à outra margem', m[3]); },
  mapa() { J.alvo = ancora(); ui.objetivo('Monte o mapa digital com o ancião', J.rota.length ? `${J.rota.length} paradas prontas` : '', m[4]); ui.missao(4, missoes3[4]); },
  conta4() { J.alvo = ancora(); ui.objetivo('Mostre o mapa ao ancião', '', m[4]); },
  hoje() { J.alvo = ancora(); ui.objetivo('Fale com o ancião', 'É o último passo da jornada', m[5]); ui.missao(5, missoes3[5]); },
  fim() { J.alvo = null; ui.objetivo('Jornada 3 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = J.salva = nome; J.horaAlvo = HORA[nome]; camp.apontar(null); const ok = salvar(); etapas[nome](); ui.passo(passo()); return ok; }
const achar = criarAchar(cartas3);
async function concluir(n, proxima, premios, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await ui.missaoCompleta(n, missoes3[n], premios, novos, ok, J.contas, achados.splice(0)); }
const aHora = v => mundo.definirHora(J.hora = J.horaAlvo = v), porJog = (x, z, ax, az) => Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - ax, z - az), olhos: 1.56 }), soltarLente = () => { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; };
const voltarAoJogo = async (dur = .7) => { const p = ponto(jog.x, altura(jog.x, jog.z) + jog.olhos, jog.z); await voar(p, p.clone().add(ponto(-Math.sin(jog.yaw) * Math.cos(jog.pit), Math.sin(jog.pit), -Math.cos(jog.yaw) * Math.cos(jog.pit))), dur); J.camera = 'jogador'; };
const sortear = q => q.opcoes.map((_, i) => i).sort(() => Math.random() - .5);
// repete a pergunta até a dupla acertar; devolve quantos erros houve
async function insistir(q, { sobre, conta = null, certo = null, errado = 'Pense mais um pouco.', botao = 'Continuar', aoErrar = null, aoAcertar = null }) {
  const fora = [], ordem = sortear(q); let ok = false;
  while (!ok) await ui.perguntar({ sobre, pergunta: q.pergunta, opcoes: ordem.map(i => q.opcoes[i]), fora, dica: q.dica, contas: conta === null ? null : () => J.contas }, i => { ok = ordem[i] === q.certa; if (!ok) { fora.push(i); aoErrar?.(); } else aoAcertar?.(); if (ok && conta !== null) { J.contas.push(conta); premiar(['memoria', 'territorio', 'codigo'][conta] || 'territorio', fora.length ? 1 : 2); } return { certo: ok, titulo: ok ? certo || reagir(true) : errado, texto: ok ? q.explicacao : q.dica, botao: ok ? botao : 'Tentar de novo' }; });
  return fora.length;
}
const linhaDoOlhar = (v = 1100) => olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.3, J.alvo.z, v);

// ---------- começo e retomada
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; const a = lerSave(2) || lerSave(1); if (a) DE_ANTES.forEach(k => { if (a[k] !== undefined) J[k] = a[k]; });
  await escuro(abertura3, () => { $('#titulo').hidden = true; porJog(1.6, 5.8, -.2, -1); J.camera = 'jogador'; aHora(.55); J.horaAlvo = .72; som.tambores(); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 3'); ui.passo(1); J.alvo = ancora();
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000); if (toque && !largo()) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6600);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); const etapa = J.salva = s.etapa, ja = e => ORDEM.indexOf(etapa) >= ORDEM.indexOf(e); J.etapa = 'abrindo';
  await escuro([`${J.povo}: a jornada continua.`], () => { $('#titulo').hidden = true; J.camera = 'jogador'; porJog(1.2, 5, 0, -1); if (ja('corda')) mostrarLetras(); if (ja('troncos')) { camp.fumaca(0); camp.acenderCosta(true); } if (ja('margem')) chegarAoOutroLado(); aHora(HORA[etapa]); ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo; });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  controle(false); await aproximar();
  if (J.etapa === 'chegada') {
    if (!J.povo) { await dizer(falas3.semNome); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); }
    await dizer(nomear(falas3.chegada)); await ui.caminho(1, 'O caminho da Jornada 3', 'São cinco etapas. Quando a última terminar, a jornada estará concluída.', 'Começar a etapa 1'); await afastar(); entrar('sinais'); await linhaDoOlhar();
  } else if (J.etapa === 'conta1') {
    await dizer(falas3.conta1); const antes = J.memoria; await desafio(perguntasCausas, 2, 2, 0); enquadrar('fala'); await dizer(falas3.populacao); J.quantos = await ui.escolher(populacao.pergunta, populacao.opcoes.map(o => o[0]), { sobre: populacao.sobre }); ui.fecharPainel(); await dizer([populacao.opcoes[J.quantos][1]]);
    achar('lagos'); await concluir(1, 'rosa', [['Sinais lidos', 3], ['Memória', J.memoria - antes]], ['populacao']);
    soltarLente(); await escuro(['Uma noite se passou.'], () => { aHora(.1); }); await aproximar(); await dizer(falas3.rosa); await afastar(); entrar('rosa'); await linhaDoOlhar();
  } else if (J.etapa === 'corda') return medir();
  else if (J.etapa === 'margem') {
    await dizer(falas3.outraMargem); await concluir(3, 'mapa', [['Trocas', 3], ['Travessia', 1]], ['relacoes']); entrar('mapa'); return fazerMapa();
  } else if (J.etapa === 'mapa') return fazerMapa();
  else if (J.etapa === 'conta4') return conversarSobreMapas();
  else if (J.etapa === 'hoje') return verHoje();
  else { await dizer([falas3.dicas[J.etapa] || falas3.dicas.fim]); await afastar(); }
  controle(true);
}

// ---------- etapa 1: os sinais
const VISTA = { lagoa: [[5.6, 3, 5.2], [0, 0, -.2]], arbustos: [[-3.4, 1.9, 3], [.2, .55, 0]], abrigos: [[-5.4, 2.4, 1.6], [.2, .8, .4]] };
function guiarSinais() { const s = proximoSinal(); if (!s) return; const o = L[s]; camp.apontar(o, 1.7); J.alvo = { ...o, h: 1.7, nome: sinais3[s].causa }; ui.objetivo(`Observe ${sinais3[s].alvo}`, `Sinal ${J.lidos.length + 1} de 3: siga a luz`, m[1]); }
async function lerSinal(s) {
  const q = sinais3[s], o = L[s], [de, foco] = VISTA[s]; controle(false); camp.apontar(null); lado(true); const X = o.x + de[0], Z = o.z + de[2]; await voar(ponto(X, altura(X, Z) + de[1], Z), ponto(o.x + foco[0], altura(o.x, o.z) + foco[1], o.z + foco[2]), 1.1);
  // o lugar mostra o que lembra: a mesma paisagem, antes de mudar
  let lembrou = false; const lembrar = () => { if (lembrou) return; lembrou = true; som.estrela(); document.body.classList.add('memoria'); memoria.mostrar(s, o); };
  await insistir(q, { sobre: `Sinal ${J.lidos.length + 1} de 3: ${q.nome}`, certo: `Um motivo para partir: ${q.causa.toLowerCase()}.`, errado: 'O sinal conta outra coisa.', aoErrar: lembrar, aoAcertar: lembrar }); memoria.tirar(); document.body.classList.remove('memoria'); lado(false); await voltarAoJogo(); J.lidos.push(s); som.colher(); premiar('memoria', 1);
  if (proximoSinal()) { salvar(); guiarSinais(); await linhaDoOlhar(); ui.aviso(`${J.lidos.length} de 3. Agora, siga a luz até ${sinais3[proximoSinal()].alvo}.`, 4200); } else { entrar('conta1'); ui.aviso('Água, alimento, população: três motivos. Volte ao ancião.', 4600); } controle(true);
}

// ---------- etapa 2: pontos cardeais, escala e barreiras
const mostrarLetras = () => Object.values(camp.letras).forEach(s => s.visible = true), RUMOS = [['leste', 0], ['norte', Math.PI / 2], ['oeste', Math.PI], ['sul', -Math.PI / 2]], ladoVisto = () => RUMOS.map(([n, a]) => [n, Math.cos(jog.yaw - a)]).sort((a, b) => b[1] - a[1])[0][0];
async function orientar() {
  controle(false); camp.apontar(null); J.alvo = null; J.horaAlvo = J.hora; const V = L.vara, y = altura(V.x, V.z); lente.ay = .1; await voar(ponto(V.x + 3, y + 2.1, V.z + 4.4), ponto(V.x, y + .4, V.z + .4), 1.2); await ui.falar('Ancião', [cartaRosa], true); lente.ay = 0;
  porJog(V.x, V.z, V.x - 1, V.z + .6); await voltarAoJogo(1); ui.objetivo('');
  M.mover = () => { jog.yaw -= ctl.olharX; jog.pit = Math.max(-.7, Math.min(.6, jog.pit - ctl.olharY)); ctl.olharX = ctl.olharY = 0; jog.vx = jog.vz = 0; }; ctl.definir(true);
  const cx = $('#obra'), bt = $('#construir'), a = $('#lugar-aviso'); bt.disabled = false; bt.textContent = 'É este lado'; cx.hidden = false;
  for (const q of orientacao) {
    $('#obra h2').textContent = q.titulo; a.classList.remove('ruim'); a.textContent = toque ? 'Arraste a tela para girar.' : 'Arraste o mouse ou use as setas para girar.';
    await new Promise(ok => { bt.onclick = () => { const v = ladoVisto(); if (v === q.lado) return ok(); som.erro(); a.classList.add('ruim'); a.textContent = `${errouLado.replace('{lado}', v)} ${q.dica}`; }; }); som.acerto(); const lt = camp.letras[q.lado]; lt.position.y = y + 1.62; lt.scale.setScalar(.46); lt.visible = true; a.classList.remove('ruim'); a.textContent = q.certo; bt.disabled = true; await espera(2100); bt.disabled = false;
  }
  Object.values(camp.letras).forEach(s => { s.position.y = y + .62; s.scale.setScalar(.62); }); mostrarLetras(); cx.hidden = true; ctl.definir(false); J.contas.push(1); premiar('territorio', 2); som.conta(); await voar(ponto(V.x + 2.6, y + 3, V.z + 4), ponto(V.x, y + .4, V.z), 1.2); M.mover = null; await espera(900);
  porJog(V.x + 1.6, V.z + 2.4, -.75, -2.35); achar('sombra'); await voltarAoJogo(.8); entrar('corda'); controle(true);
}
async function medir() {
  await dizer(falas3.aposRosa); const antes = J.territorio; await medirRota(); for (const q of [rota3.distancia, rota3.escolha]) { const e = await perguntarNoMapa(q); J.contas.push(1); premiar('territorio', e ? 1 : 2); }
  achar('portas'); await concluir(2, 'encontro', [['Pontos cardeais', 4], ['Território', J.territorio - antes]]); enquadrar('fala'); await dizer(falas3.encontro); await afastar(); entrar('encontro'); await linhaDoOlhar(); controle(true);
}

// ---------- etapa 3: o encontro, a jangada e o mar
async function encontrar() {
  controle(false); await olharPessoa(PESCADORA); lado(true); await insistir(encontro.aproximar[0], { sobre: 'O primeiro encontro', conta: 0, certo: 'Eles baixaram as lanças.', errado: 'Eles recuaram, assustados.' }); lado(false); await ui.falar('Pescadora', encontro.pescadora); camp.fumaca(0); lado(true); await trocar(id => { if (id === 'brasa') { camp.acenderCosta(true); som.colher(); } }); premiar('memoria', 2); lado(false);
  achar('avestruz'); const q = encontro.relacao; J.relacao = await ui.escolher(q.pergunta, q.opcoes.map(o => o[0]), { sobre: q.sobre }); ui.fecharPainel(); som.acerto(); await ui.falar(q.opcoes[J.relacao][0], [q.opcoes[J.relacao][1]]); await ui.falar('Pescadora', encontro.jangada); entrar('troncos'); await linhaDoOlhar(); controle(true);
}
function contarTroncos() { const n = camp.troncos.filter(t => !t.vivo).length, p = camp.troncos.filter(t => t.vivo).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0]; J.alvo = p ? { x: p.x, z: p.z, h: 1.1, nome: 'Tronco' } : null; ui.objetivo('Junte os troncos da praia', `${n} de 4: siga a seta`, m[3]); }
async function pegarTronco(t) { t.vivo = false; som.bater(); const y = t.m.position.y, t0 = performance.now(), f = () => { const k = Math.min(1, (performance.now() - t0) / 380); t.m.position.y = y + k * .7; t.m.scale.setScalar(1 - k * .9); if (k < 1) requestAnimationFrame(f); else { t.m.visible = false; t.m.scale.setScalar(1); t.m.position.y = y; render.shadowMap.needsUpdate = true; } }; f(); if (camp.troncos.some(t => t.vivo)) return contarTroncos(); entrar('jangada'); ui.aviso('Quatro troncos! Agora, até a beira da água.', 3600); }
async function montarJangada() {
  controle(false); camp.apontar(null); const p = camp.jangada.position; lado(true); await voar(ponto(p.x - 3.4, NIVEL_AGUA + 2.9, p.z + 4), ponto(p.x, NIVEL_AGUA + .4, p.z), 1.1);
  await montarPassos(n => { camp.jangada.userData.fase(n); render.shadowMap.needsUpdate = true; for (let i = 0; i < 3; i++) setTimeout(som.bater, i * 230); });
  premiar('codigo', 1); lado(false); await voltarAoJogo(); entrar('travessia'); controle(true);
}
function chegarAoOutroLado() { camp.atravessar(); definirFogo(false); mundo.estacao(.55, 0); const M0 = L.margem; porJog(M0.x + 5.2, M0.z - 1.8, M0.x, M0.z + 1); render.shadowMap.needsUpdate = true; }
async function atravessarMar() {
  controle(false); camp.apontar(null); J.alvo = null; ui.objetivo(''); const jg = camp.jangada, B = { x: L.porto.x, z: L.porto.z - 3, v: 0, l: 0, bate: 0 }; let meio = false, chegou = null, ultimo = 0;
  await escuro([], () => {
    camp.embarcar(); PESCADORA.visible = true; quem('Menina').visible = true; J.camera = 'livre'; aHora(.85); lente.ay = .04;
    M.mover = dt => {
      const lat = Math.max(-1, Math.min(1, ctl.x + (dt > 0 ? ctl.olharX / dt * .45 : 0))), anda = ctl.ativo && !chegou?.fim; ctl.olharX = ctl.olharY = 0; const perto = RECIFES.find(([x, z]) => Math.hypot(x - B.x, z - B.z) < 2.15);
      if (perto) { if (performance.now() - ultimo > 2600) { ultimo = performance.now(); som.bater(); ui.aviso(travessia.bateu, 2600); } B.l += ((B.x >= perto[0] ? 1 : -1) * 3.4 - B.l) * Math.min(1, dt * 5); B.v += (.7 - B.v) * Math.min(1, dt * 5); } else { B.l += ((anda ? lat * 3.3 + Math.sin(B.z * .1) * .75 : 0) - B.l) * Math.min(1, dt * 2.6); B.v += ((anda ? 3.6 : 0) - B.v) * Math.min(1, dt * 1.4); }
      B.x = Math.max(-9, Math.min(12, B.x + B.l * dt)); B.z -= B.v * dt; const t = performance.now() / 1000, o = J.suave ? 0 : 1, y = NIVEL_AGUA + .12 + .06 * o * Math.sin(t * 1.3); jg.position.set(B.x, y, B.z); jg.rotation.set(.025 * o * Math.sin(t * 1.1), -B.l * .05, .035 * o * Math.sin(t * .9) - B.l * .02); Object.assign(jog, { x: B.x, z: B.z, y: y + 1.6, vx: 0, vz: 0, yaw: 0 });
      for (const [g, a, b] of [[PESCADORA, .35, -1.35], [quem('Menina'), -.5, -.45]]) { g.position.set(B.x + a, y + .33, B.z + b); g.rotation.y = Math.PI; }
      camp.nadar(t, B.x, B.z, B.z < -30 && B.z > L.chegada + 14 && !J.suave ? 1 : 0); if (!meio && B.z < (L.porto.z + L.chegada) / 2) { meio = true; ui.aviso(travessia.meio, 4200); som.estrela(); } if (B.z < L.chegada && chegou && !chegou.fim) { chegou.fim = true; chegou(); }
    };
    M.camera = (dt, t) => { const o = J.suave ? 0 : 1; cam.position.set(B.x + .15, NIVEL_AGUA + 2.75 + .05 * o * Math.sin(t * 1.2), B.z + 4.3); cam.rotation.set(-.13, -B.l * .012, .012 * o * Math.sin(t * .8)); }; M.mover(0);
  });
  ui.objetivo('Atravesse o mar até a luz', 'Desvie das pedras', m[3]); J.alvo = { x: 1, z: L.chegada, h: 4, nome: 'Outra margem' }; camp.apontar({ x: 1, z: L.chegada }, 2.6); await ui.falar('Pescadora', [travessia.inicio, toque ? travessia.toque : travessia.teclas]); const fim = new Promise(ok => { chegou = ok; }); controle(true); await fim;
  controle(false); J.alvo = null; ui.objetivo(''); camp.apontar(null); await escuro(travessia.fim, () => { M.mover = M.camera = null; lente.ay = 0; camp.nadar(0, 0, 0, 0); camp.desembarcar(); chegarAoOutroLado(); J.camera = 'jogador'; aHora(HORA.margem); }); premiar('territorio', 1); entrar('margem'); controle(true);
}

// ---------- etapa 4: o mapa digital
const visitas = criarVisitas({ achar, climas, camp, insistir, lado, soltarLente, porJog, missao: m[4], voltar() { const M0 = L.margem; mundo.estacao(.55, 0); aHora(HORA[J.etapa]); porJog(M0.x + 1.4, M0.z + 1.7, M0.x, M0.z); J.camera = 'jogador'; } });
// depois do fim, a dupla pode conhecer os climas que a rota não mostrou
function escolherClima() {
  const R = climas3.rever; ui.livre(c => { c.append(el('h2', R.titulo), el('p', R.texto)); const g = el('div', null, 'opcoes'); [['arabia', 'seco'], ['sudeste', 'umido'], ['europa', 'frio'], ['siberia', 'neve']].forEach(([id, t]) => { const b = el('button', `${climas3[t].nome}: ${climas3[t].lugar}${J.visitas[t] ? ' ✓' : ''}`); b.onclick = async () => { som.toque(); ui.fecharPainel(); await visitas.visitar(J.visitas[t] || id, true); J.visitas[t] ||= id; salvar(); etapas.fim(); painelFinal(); }; g.append(b); }); const v = el('button', R.voltar, 'vazio'); v.onclick = () => { som.toque(); ui.fecharPainel(); painelFinal(); }; c.append(g, v); });
}
async function fazerMapa() {
  if (!J.rota.length) { await aproximar(); enquadrar('fala'); await dizer(falas3.mapa); } await montarMapa(J, salvar, visitas.visitar); const q = mapaDigital; J.aprendeu = await ui.escrever(q.escrever, q.nota, 150, { botao: 'Terminar o mapa', min: 10, modelo: q.modelo }); J.mapa = await comporMapa(J).catch(e => { console.error(e); return null; }); premiar('codigo', 2); await mostrarMapa(J); entrar('conta4'); return conversarSobreMapas();
}
// quem foi pelo calor fala do vento e do mar; quem foi pelo norte fala do frio
async function conversarSobreMapas() {
  await aproximar(); enquadrar('fala'); await dizer(falas3.conta4); const antes = J.codigo; await desafio(J.visitas.umido ? perguntasClima : [...perguntasClima].reverse(), 1, 1, 1); await desafio(perguntasMapa, 1, 1, 2); await concluir(4, 'hoje', [['Paradas', J.rota.length], ['Código', J.codigo - antes + 2]]); entrar('hoje'); return verHoje();
}

// ---------- etapa 5: ontem e hoje
async function verHoje() {
  await aproximar(); enquadrar('fala'); await dizer(falas3.hoje); let n = 0; for (const p of partidas) premiar('memoria', await lerPartida(p, ++n) ? 1 : 2);
  // na praia, os que vieram antes e os que ainda vão vir
  soltarLente(); ui.objetivo(''); J.alvo = null; const x0 = L.margem.x, caminho = Array.from({ length: 11 }, (_, i) => { const x = x0 - 17 + i * 3.6; return [x, beira(x) + 2.4]; }), z = beira(x0) + 2.4, y = altura(x0, z); document.body.classList.add('memoria'); som.estrela(); lente.ay = .08; await voar(ponto(x0 + 4.6, altura(x0 + 4, z + 6) + 2.3, z + 6.2), ponto(x0 - 1.6, y + .9, z), 1.8); memoria.mostrar('geracoes', { caminho }); som.tambores(); await espera(1400); await dizer(falas3.geracoes); memoria.tirar(); document.body.classList.remove('memoria'); lente.ay = 0;
  achar('herdeiros'); const d = perguntaFinal3; await aproximar(); enquadrar('fala'); await dizer(d.antes); await aproximar('pergunta'); await insistir(d, { sobre: 'A última pergunta do ancião', conta: 3 });
  enquadrar('fala'); await dizer(nomear(falas3.fim)); await afastar(); som.tambores(); entrar('fim'); await escuro(['Fim da Jornada 3: Migrações.', 'Quem parte leva saberes. Quem recebe também aprende.'], () => aHora(HORA.fim)); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Jornada 3 concluída!', 'certo'), el('p', `${J.povo} sabe por que as pessoas partem e como traçar uma rota.`), ui.trilha(6)); if (J.rota.length) { c.append(el('h3', 'O mapa digital'), mapaNaTela(J)); if (J.mapa) c.append(salvarMapa(J)); }
    c.append(el('h3', 'O nosso povo'), nossoPovo(J), ui.colar(J.contas), ...(achados.length ? [ui.achados(achados)] : []), ui.selos(J.selos, true), el('p', `${J.selos.length} de 20 selos do projeto.`, 'nota')); const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, v]) => { const i = el('li'); i.append(el('b', v), el('span', n)); l.append(i); }); const q = el('ol', null, 'agora-que'); agora3.forEach(t => q.append(el('li', t))); c.append(l, el('h3', 'E agora?'), q);
    const b = el('button', 'Encerrar por hoje', 'cheio'), a = el('button', 'Passear pela praia', 'vazio'), r = el('button', climas3.rever.botao, 'vazio'); r.onclick = () => { som.toque(); ui.fecharPainel(); escolherClima(); }; a.onclick = () => { ui.fecharPainel(); controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); c.append(b, r, a);
  });
}

// ---------- a cada quadro
M.aoQuadro = (dt, t) => { memoria.atualizar(dt, t); climas.atualizar(dt, t, cam); visitas.quadro(dt); if (J.etapa === 'troncos' && ctl.ativo && Math.floor(t * 2) !== Math.floor((t - dt) * 2)) contarTroncos(); };
M.aoAbrirDiario = async () => { controle(false); await diario3(J); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 3', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo'); controle(true); };

mundo.estacao(0, 0); definirFogo(true); telaInicial({ n: 3, salvo: lerSalvo(), inicio: 'Seguir viagem', retomar, comecar }); iniciarLaco();
window.jogo = { climas, porJog, J, jog, ctl, camp, render, mundo, LUGARES, cam, lente, altura, fixarCamera, memoria, chegarAoOutroLado, aHora, beira, comporMapa, nivel: fixarNivel };   // para testes
