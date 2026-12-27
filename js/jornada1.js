// Roteiro da Jornada 1: Origem. A dupla faz primeiro e conversa depois: as falas são curtas e tocam enquanto ela joga.
import * as T from '../vendor/three.min.js';
import { altura, distRio, rioZ } from './mundo.js';
import { criarAcampamento, criarEscavacao, criarPedra, material3d, criarAbrigo } from './gente.js';
import { salvarOFogo, quadroDaChuva, criarFumaca, chover } from './chuva.js';
import { escavar } from './escavacao.js';
import { lascar } from './lascar.js';
import { criarEspreita, porLeao } from './espreita.js';
import { tracar, fugir } from './fuga.js';
import { criarPegadas } from './pegadas.js';
import { pintar, pintura } from './simbolo.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, v3, acoes, golpear, olharPara, enquadrar, aproximar, afastar, controle, premiar, guardarCarta, escuro, abrirSom, desafio, reagir, voar, iniciarLaco, fixarNivel, fixarCamera } from './motor.js';
import { abertura, falas, perguntas, cartas, porques, avisosDeLugar, missoes, pistas, textosMapa, regioes, mensagem, perguntasDigital, mito, perguntasMito, observar as detalhes, dicaPorque, etapasDaJornada, acaoFogo, escavacao, lascas, espreita, corrida1, trilhaDaMenina } from './conteudo.js';
import { lerSave, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapasDaJornada;
const camp = M.camp = criarAcampamento(cena, mundo), DIG = { x: 14, z: rioZ(14) + 9.6 }, OFICINA = { x: 3.45, z: 3.05 }, ANC = { x: -.75, z: -2.35, h: 1.35 }, COLINA = { x: -15.6, z: 6.2 }; criarEscavacao(cena, mundo, DIG.x, DIG.z);
const pedra = criarPedra(cena, mundo, -8.2, -8, [0, 0]), menina = camp.gente.find(g => g.userData.nome === 'Menina'), fumaca = criarFumaca();
const nomear = l => [].concat(l).map(t => t.replaceAll('{povo}', J.povo));
// uma fala curta, em voz alta, sem parar o jogo
const contar = (linhas, quem = 'Ancião') => ui.legenda(quem, nomear(linhas));
// cada conta do colar é um saber: três de História, três de Geografia e duas de Inclusão Digital
const ganhar = d => { if (J.contas.filter(x => x === d).length < [3, 3, 2][d]) { J.contas.push(d); som.conta(); } };

// conversas livres: quem está no acampamento responde sem parar o jogo
camp.gente.forEach(g => { if (g === camp.anciao) return; acoes.push({ x: g.position.x, z: g.position.z, r: 2.5, texto: 'Conversar', ativa: () => J.etapa !== 'chuva' && g.visible && !g.userData.longe, fazer: () => { J.conversa = g; contar(falas.outros[g.userData.fala], g.userData.nome).then(() => { if (J.conversa === g) J.conversa = null; }); } }); });
acoes.push({ x: ANC.x, z: ANC.z, r: 2.9, prior: () => J.etapa === 'conta3' || J.etapa === 'noite', texto: 'Falar com o ancião', ativa: () => J.etapa !== 'chuva', fazer: falarAnciao });
acoes.push({ ...DIG, r: 3.4, prior: true, texto: 'Escavar', ativa: () => J.etapa === 'rio', fazer: cavar });
acoes.push({ ...OFICINA, r: 2.7, prior: true, texto: 'Lascar a pedra', ativa: () => J.etapa === 'lascar', fazer: fazerFerramenta });
acoes.push({ x: 0, z: 0, r: 4.2, prior: true, texto: 'Erguer o abrigo', ativa: () => J.etapa === 'abrigo', fazer: montar });
acoes.push({ x: pedra.x, z: pedra.z, r: 4, prior: true, texto: 'Ler a pedra', ativa: () => J.etapa === 'simbolo', fazer: lerPedra });

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-1', GUARDAR = ['povo', 'contas', 'vistos', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'motivo', 'regiao', 'regiaoPorque', 'mito', 'simbolo', 'lugar'];
// quem parou em uma versão anterior continua do ponto mais próximo
const DE_ANTES = { conta1: 'lascar', conta2: 'mirante', pronto: 'abrigo', pedra: 'simbolo' };
const lerSalvo = () => { const s = lerSave(1); if (!s) return null; s.etapa = DE_ANTES[s.etapa] || s.etapa; return ORDEM.includes(s.etapa) ? s : null; };
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) })); return true; } catch { return false; } }
// ---------- etapas: cada uma arruma o mundo, o objetivo e a hora
const ORDEM = ['rio', 'lascar', 'mirante', 'colher', 'abrigo', 'simbolo', 'conta3', 'olhar', 'noite', 'fim'];   // pontos em que o progresso é salvo
const m1 = 'Etapa 1 de 5: História', m2 = 'Etapa 2 de 5: Geografia', m3 = 'Etapa 3 de 5: Inclusão Digital', m4 = 'Etapa 4 de 5: Observação', m5 = 'Etapa 5 de 5: A noite do mito';
const PASSO = { rio: 1, lascar: 1, mirante: 2, colher: 2, fuga: 2, abrigo: 2, simbolo: 3, conta3: 3, olhar: 4, noite: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const HORA = { rio: .3, lascar: .42, mirante: .48, colher: .6, abrigo: .74, simbolo: .85, conta3: .9, olhar: 1, noite: 1.45, fim: 2 };
const etapas = {
  rio() { J.horaAlvo = .34; J.alvo = { ...DIG, h: 1 }; ui.objetivo('Vá até a margem do rio', '', m1); anunciar(1); },
  lascar() { J.horaAlvo = .44; J.alvo = { ...OFICINA, h: .8 }; ui.objetivo('Vá até a oficina de pedra', '', m1); },
  mirante() { J.horaAlvo = .5; J.mao = true; J.vistas = {}; J.alvo = { ...COLINA, h: 1.4 }; ui.objetivo('Suba a colina', '', m2); anunciar(2); trazerLeao(); },
  colher() { J.horaAlvo = .62; J.mao = true; prepararColheita(); },
  abrigo() { J.horaAlvo = .76; J.mao = true; J.alvo = { x: 0, z: 0, h: 1.2 }; ui.objetivo('Erga o abrigo, perto do fogo', '', m2); },
  simbolo() { J.horaAlvo = .9; J.alvo = { x: pedra.x, z: pedra.z, h: 2.7 }; ui.objetivo('Leia o recado na pedra', '', m3); anunciar(3); },
  conta3() { J.alvo = ANC; ui.objetivo('Mostre o símbolo ao ancião', '', m3); },
  olhar() { J.horaAlvo = 1; anunciar(4); seguirPegadas(); },
  noite() { J.horaAlvo = 1.5; J.alvo = ANC; ui.objetivo('Volte para perto do fogo', 'Está anoitecendo', m5); anunciar(5); },
  fim() { J.alvo = null; ui.objetivo('Jornada 1 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
// o nome da etapa aparece depois da comemoração da anterior; então o ancião fala
let festa = Promise.resolve();
const anunciar = n => festa.then(() => espera(150)).then(() => { if (passo() === n) ui.missao(n, missoes[n]); });
const depois = (etapa, f) => festa.then(() => espera(900)).then(() => { if (J.etapa === etapa && ctl.ativo) f(); });
function entrar(nome) { J.etapa = nome; let ok = false; if (ORDEM.includes(nome)) { J.salva = nome; ok = salvar(); } etapas[nome](); ui.passo(passo()); return ok; }
// avança e salva antes de comemorar, para nada se perder se a página for fechada
async function concluir(n, proxima, novos = []) { novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar(); await (festa = ui.etapaFeita(n, missoes[n].nome, { contas: J.contas, selos: novos, salvo: ok })); }

// ---------- começo: a chuva e o fogo
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo';
  await escuro(abertura, () => { $('#titulo').hidden = true; Object.assign(jog, { x: .9, z: 4, yaw: .22, pit: -.3, olhos: .55 }); J.camera = 'jogador'; camp.fogueira.vigor = .62; chover(.95); mundo.definirHora(J.hora = J.horaAlvo = .2); som.rugido(.12); });
  J.etapa = 'chuva'; $('#hud').hidden = false; controle(true); ui.passo(1); contar(falas.acorda); ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000);
  if (toque && innerWidth < innerHeight) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 6800);
  await salvarOFogo(acaoFogo, falas, contar); J.horaAlvo = .34;
  await aproximar('fala'); await contar(falas.fogoVoltou); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; contar(falas.nome); await afastar(); entrar('rio'); controle(true);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); const etapa = J.salva = s.etapa, i = ORDEM.indexOf(etapa), ja = e => i >= ORDEM.indexOf(e); J.etapa = 'abrindo';
  if (!s.contas) J.contas = [...(ja('mirante') ? [0, 0] : []), ...(ja('colher') ? [1, 1] : []), ...(ja('simbolo') ? [1] : []), ...(ja('noite') ? [2, 2] : []), ...(ja('fim') ? [0] : [])];   // progresso de versão anterior
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; Object.assign(jog, { x: 1.2, z: 4.4, yaw: .15, pit: -.06, olhos: 1.56 });
    J.mao = ja('mirante');
    if (J.lugar && ja('simbolo')) { Object.assign(lugar, J.lugar); assentar(); abrigo.userData.erguer(99); if (Math.hypot(lugar.x - jog.x, lugar.z - jog.z) < 3.5) Object.assign(jog, { x: 1.6, z: -3.4, yaw: 2.6 }); }
    pedra.pintar(J.simbolo && ja('conta3') ? simboloNaPedra : mensagemNaPedra);
    mundo.definirHora(J.hora = J.horaAlvo = HORA[etapa]); if (etapa === 'fim') camp.brilho = 1.9; ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; controle(true); entrar(etapa); const lembra = { rio: falas.nome.slice(1), lascar: falas.lascar, mirante: falas.subir, simbolo: falas.recado, olhar: falas.sumiu }[etapa]; if (lembra) contar(lembra); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  if (J.etapa === 'conta3') { controle(false); return perguntarDoSimbolo(); }
  if (J.etapa === 'noite') { controle(false); J.perto = false; lente.alvo = lente.ax = lente.ay = 0; return anoitecer(); }
  J.conversa = camp.anciao; await contar(falas.dicas[J.etapa] || falas.dicas.fim); if (J.conversa === camp.anciao) J.conversa = null;
}

// ---------- etapa 1: História
async function cavar() {
  controle(false); ui.calarLegenda(); await olharPara(DIG.x, altura(DIG.x, DIG.z), DIG.z, 500); document.body.classList.add('agindo'); const erros = await escavar($('#escavar'), escavacao); document.body.classList.remove('agindo');
  premiar('memoria', erros ? 1 : 2); ganhar(0); guardarCarta('camadas', 'fossil', 'biface'); entrar('lascar'); controle(true); contar(falas.lascar);
}
async function fazerFerramenta() {
  controle(false); J.alvo = null; ui.objetivo(''); ui.calarLegenda(); await lascar(OFICINA, lascas); J.camera = 'jogador'; Object.assign(jog, { x: OFICINA.x - .4, z: OFICINA.z - 1.6, vx: 0, vz: 0, yaw: 1.3, pit: -.05 }); premiar('memoria', 1);
  await contar(falas.lascou); await desafio(perguntas, 1, 1, 0); await afastar(); concluir(1, 'mirante'); entrar('mirante'); controle(true); depois('mirante', () => contar(falas.subir));
}

// ---------- etapa 2: Geografia. Do alto da colina, olhar para cada pista por um instante e achar o lugar no mapa
const VISTAS = { rio: [[-10, -.6, -33], [-24, -.6, -32], [6, -.6, -31]], arvores: [[-27, 5, 1], [-19, 4, -9], [10, 4, 15]], montes: [[-230, 14, -60], [-230, 14, 60], [230, 14, 40], [60, 14, 230], [-90, 14, 220]], animais: [[-23.5, .6, 34.5], [-38, .6, -12], [-41, .6, -9]] };
const frente = new T.Vector3(); let mirando = null, tMira = 0;
function observar(dt) {
  const mira = $('#mira'); if (J.etapa !== 'mirante' || !ctl.ativo) { mira.classList.remove('foco'); tMira = 0; return; }
  if (Math.hypot(jog.x - COLINA.x, jog.z - COLINA.z) > 4.2) { mira.classList.remove('foco'); if (J.noAlto) { J.noAlto = false; J.alvo = { ...COLINA, h: 1.4 }; ui.objetivo('Suba a colina'); } return; }
  if (!J.noAlto) { J.noAlto = true; J.alvo = null; listarPistas(); if (!Object.keys(J.vistas).length) ui.aviso('Aponte o olhar para cada pista e espere o círculo completar.', 5500); }
  cam.getWorldDirection(frente); let m = null, ma = .13;
  for (const [id, l] of Object.entries(VISTAS)) if (!J.vistas[id]) for (const p of l) { const a = frente.angleTo(v3.set(...p).sub(cam.position)); if (a < ma) { ma = a; m = id; } }
  if (m !== mirando) { mirando = m; tMira = 0; } if (m) tMira += dt; mira.classList.toggle('foco', !!m); mira.style.setProperty('--p', Math.min(1, tMira / .9));
  if (m && tMira > .9) { J.vistas[m] = true; tMira = 0; mirando = null; som.colher(); ui.aviso(pistas[m].texto, 4200); listarPistas(); if (Object.keys(J.vistas).length === 4) { mira.classList.remove('foco'); J.noAlto = false; J.etapa = 'mapa'; controle(false); espera(1500).then(lerMapa); } }
}
function listarPistas() { const f = Object.keys(pistas).filter(i => !J.vistas[i]); ui.objetivo('Observe a paisagem', f.length ? `Procure: ${f.map(i => pistas[i].nome).join(', ')}` : ''); }
// a câmera vai até o capim, perto do leão, e volta: a dupla vê de quem precisa se esconder
async function mostrarLeao() {
  const px = leao.x() + 3.4, pz = leao.z() - 4.4, p = new T.Vector3(px, altura(px, pz) + .9, pz), mira = new T.Vector3(), acha = () => mira.set(leao.x(), altura(leao.x(), leao.z()) + .85, leao.z()); let segue = true; som.rugido(.3);
  await voar(p, acha(), 1.5); const f = () => { if (!segue) return; fixarCamera(p, acha()); requestAnimationFrame(f); }; f(); await contar(falas.leao); segue = false;
  Object.assign(jog, { vx: 0, vz: 0, pit: -.1, yaw: Math.atan2(jog.x - LUGARES[0][1], jog.z - LUGARES[0][2]) }); J.perto = true; await afastar();
}
async function lerMapa() {
  const fora = []; ui.objetivo('');
  for (;;) { const r = await ui.mapa(textosMapa.comparar, textosMapa.compararSobre, 'É esta região', fora); if (r === 'rift') { premiar('territorio', fora.length ? 1 : 2); ganhar(1); await ui.retorno(true, 'Isso mesmo!', textosMapa.acerto); break; } fora.push(r); await ui.retorno(false, 'Olhem de novo.', regioes[r].comparar, 'Voltar ao mapa'); }
  J.regiao = await ui.mapa(textosMapa.partida, textosMapa.partidaSobre, 'Partimos daqui'); J.regiaoPorque = regioes[J.regiao].motivo; ui.fecharPainel(); await trazerLeao(); entrar('colher');
  await espera(60); if (espia) await mostrarLeao(); contar(falas.juntar);
  controle(true);
}

// ---------- a colheita: material para o abrigo, com um leão no capim
const LUGARES = [['galho', -6.2, 22], ['capim', -.5, 20.4], ['capim', 7, 23.6], ['galho', 12.2, 17.2]], ULTIMO = ['galho', 18.4, 22.4], RONDA = [[-7, 33], [1, 29.6], [8, 32], [2, 35]], FUGA = [[27, 33.5], [41, 35], [50, 20.5], [48, 3.5], [40, -9.5], [23.5, -12.2], [10.5, -9], [4.1, -5.4]];
const itens = []; let leao = null, vemLeao = null, espia = null, caminho = null;
// o leão é pesado: só chega ao aparelho quando a dupla sobe a colina. Sem ele, a colheita acontece do mesmo jeito
function trazerLeao() { return vemLeao ||= import('./leao.js').then(m => m.criarLeao({ leve: toque })).then(l => { leao = porLeao(l); leao.em(...RONDA[0], 1.5); render.compile(leao.corpo, cam, cena); leao.mostrar(false); }).catch(() => { leao = null; }); }
function por(tipo, x, z) {
  const o = material3d(tipo); o.position.set(x, altura(x, z), z); o.rotation.y = x * 3; cena.add(o); const it = { tipo, x, z, o, vivo: true }; itens.push(it); it.acao = { x, z, r: 2.5, prior: true, texto: tipo === 'galho' ? 'Pegar galhos' : 'Cortar capim', ativa: () => it.vivo && J.etapa === 'colher', fazer: () => pegar(it) }; acoes.push(it.acao); render.shadowMap.needsUpdate = true; return it;
}
async function prepararColheita() {
  J.colhidos = 0; LUGARES.forEach(l => por(...l)); contagem(); fumaca.visible = true; caminho = tracar([ULTIMO.slice(1), ...FUGA]); mundo.abrirTrilha(caminho, 2.5); await trazerLeao();
  if (leao && J.etapa === 'colher' && !espia) espia = criarEspreita({ leao, ronda: RONDA, textos: espreita, aoVer() { contar('Ei! Para trás!', 'Caçador'); if (J.colhidos && !itens.some(i => i.fim)) { J.colhidos--; const a = Math.atan2(jog.x - leao.x(), jog.z - leao.z()); por('galho', jog.x + Math.sin(a) * 2.2, jog.z + Math.cos(a) * 2.2); contagem(); ui.aviso(espreita.visto, 3200); } else ui.aviso(espreita.vistoSem, 3200); } });
}
function contagem() { const f = LUGARES.length + 1 - J.colhidos; ui.objetivo('Junte material para o abrigo', f > 1 ? `Faltam ${f}` : 'Falta 1', m2); proximo(); }
function proximo() { const v = itens.filter(i => i.vivo).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0]; J.alvo = v ? { x: v.x, z: v.z, h: .9 } : null; }
function pegar(it) {
  it.vivo = false; acoes.splice(acoes.indexOf(it.acao), 1); golpear(); som.colher(); J.colhidos++; const t0 = performance.now(), y = it.o.position.y; const f = () => { const t = (performance.now() - t0) / 320; if (t >= 1) { cena.remove(it.o); render.shadowMap.needsUpdate = true; return; } it.o.position.y = y + t * .7; it.o.scale.setScalar(1 - t); requestAnimationFrame(f); }; f();
  if (it.fim) return escapar(); if (J.colhidos >= LUGARES.length && !itens.some(i => i.vivo)) por(...ULTIMO).fim = true; contagem();
}
async function escapar() {
  J.etapa = 'fuga'; J.alvo = null; ui.objetivo('');
  if (espia) { espia.parar(); const quedas = await fugir({ leao, P: caminho, textos: corrida1, dizer: () => contar(falas.fuga, 'Caçador') }); premiar('territorio', quedas > 1 ? 1 : 2); guardarCarta('leao'); }
  ganhar(1); fumaca.visible = false; espia = null; entrar('abrigo'); controle(true); contar(falas.salvos);
}

// ---------- construção: a câmera sobe e a dupla escolhe o lugar
const abrigo = criarAbrigo(), previa = new T.Group(); {
  const m = new T.MeshBasicMaterial({ color: '#9be08a', transparent: true, opacity: .42, depthWrite: false }); previa.userData.m = m;
  const d = new T.Mesh(new T.SphereGeometry(1.8, 14, 6, 0, 6.2832, 0, Math.PI / 2), m), a = new T.Mesh(new T.RingGeometry(2.05, 2.35, 36).rotateX(-Math.PI / 2), m); a.position.y = .16; a.renderOrder = 2; previa.add(d, a); previa.visible = false; cena.add(previa);
}
const lugar = { x: 4.5, z: 4.5, ok: false, por: 'bom' }, raio = new T.Raycaster(), pt2 = new T.Vector2();
function avaliar() {
  const { x, z } = lugar, d = Math.hypot(x, z); lugar.por = distRio(x, z) < 14.5 ? 'rio' : d < 4.6 ? 'fogo' : d > 21 ? 'longe' : mundo.obstaculos.some(o => (o.x || o.z) && Math.hypot(o.x - x, o.z - z) < o.r + (o.pedra ? 3.2 : 1.9)) ? 'arvore' : 'bom';
  lugar.ok = lugar.por === 'bom'; previa.position.set(x, altura(x, z), z); previa.userData.m.color.set(lugar.ok ? '#a6ec8c' : '#ff6a4a'); const a = $('#lugar-aviso'); a.textContent = avisosDeLugar[lugar.por]; a.classList.toggle('ruim', !lugar.ok); $('#construir').disabled = !lugar.ok;
}
function apontar(e) { pt2.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); raio.setFromCamera(pt2, cam); const o = raio.ray.origin, d = raio.ray.direction; if (d.y > -.05) return; let y = 0, x, z; for (let i = 0; i < 6; i++) { const t = (y - o.y) / d.y; x = o.x + d.x * t; z = o.z + d.z * t; y = altura(x, z); } const r = Math.hypot(x, z); if (r > 25) { x *= 25 / r; z *= 25 / r; } lugar.x = x; lugar.z = z; avaliar(); }
// põe o abrigo no lugar, com a porta virada para o fogo e as paredes sólidas
function assentar() {
  const { x, z } = lugar, ang = Math.atan2(-x, -z); abrigo.position.set(x, altura(x, z) - .04, z); abrigo.rotation.y = ang; cena.add(abrigo); mundo.capinar(x, z, 2.5); render.shadowMap.needsUpdate = true;
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; if (Math.cos(a) > .8) continue; mundo.obstaculos.push({ x: x + Math.sin(ang + a) * 1.6, z: z + Math.cos(ang + a) * 1.6, r: .3 }); }
}
async function montar() {
  controle(false); J.alvo = null; J.perto = false; lente.alvo = lente.ax = lente.ay = 0; ui.objetivo(''); const alt = innerWidth < innerHeight ? 41 : 27;
  await voar(new T.Vector3(0, alt, alt * .62), new T.Vector3(0, 0, -1.5), 1.6); previa.visible = true; avaliar(); $('#obra').hidden = false; let ap = false;
  ctl.aoTocar = (f, e) => { if (f === 'inicio') { ap = true; apontar(e); } else if (f === 'mover' && (ap || e.pointerType === 'mouse' && e.buttons)) apontar(e); else if (f === 'fim') ap = false; };
  await new Promise(ok => { $('#construir').onclick = () => { if (lugar.ok) ok(); }; }); ctl.aoTocar = null; $('#obra').hidden = true; previa.visible = false;
  J.lugar = { x: lugar.x, z: lugar.z }; assentar(); const { x, z } = lugar, y = altura(x, z), dx = -x / Math.hypot(x, z), dz = -z / Math.hypot(x, z); await voar(new T.Vector3(x + dx * 5.4 - dz * 2.4, y + 2.3, z + dz * 5.4 + dx * 2.4), new T.Vector3(x, y + 1, z), 1.4);
  const t0 = performance.now(); let b = 0; await new Promise(ok => { const f = () => { const t = (performance.now() - t0) / 1000 * .75; abrigo.userData.erguer(t); render.shadowMap.needsUpdate = true; if (t > b * .26 && t < abrigo.userData.duracao - .4) { b++; som.bater(); } t < abrigo.userData.duracao ? requestAnimationFrame(f) : ok(); }; f(); });
  guardarCarta('abrigo'); som.acerto(); await espera(700); await justificar();
  Object.assign(jog, { x: x + dx * 4.6, z: z + dz * 4.6, vx: 0, vz: 0, pit: -.04 }); jog.yaw = Math.atan2(jog.x - pedra.x, jog.z - pedra.z); J.perto = true; await afastar(); concluir(2, 'simbolo'); entrar('simbolo'); controle(true); depois('simbolo', () => contar(falas.recado));
}
// a dupla diz por que escolheu aquele ponto: as respostas valem conforme o lugar em que o abrigo está
async function justificar() {
  const { x, z } = lugar, d = Math.hypot(x, z), base = altura(0, 0), vale = { agua: distRio(x, z) < 25, alto: altura(x, z) > base + 1.3, fogo: d < 10, espaco: d >= 10 }, fora = []; let ok = false; await aproximar('pergunta');
  while (!ok) await ui.perguntar({ sobre: 'O ancião pergunta: Geografia', pergunta: falas.porque, opcoes: porques.map(p => p.curto), fora, dica: dicaPorque, contas: () => J.contas }, i => {
    const p = porques[i]; ok = vale[p.id]; if (ok) { premiar('territorio', fora.length ? 1 : 2); ganhar(1); J.motivo = p.texto; } else fora.push(i);
    return { certo: ok, titulo: reagir(ok), texto: ok ? p.sim : p.nao, botao: ok ? 'Continuar' : 'Escolher outro motivo' };
  });
}

// ---------- etapa 3: Inclusão Digital
const mensagemNaPedra = (c, t) => pintura(c, mensagem.desenho, t, { cor: '#8d3a22', gasto: .3, margem: .14 }), simboloNaPedra = (c, t) => pintura(c, J.simbolo, t);
pedra.pintar(mensagemNaPedra);
async function lerPedra() {
  controle(false); ui.calarLegenda(); await olharPara(pedra.x, altura(pedra.x, pedra.z) + 1.15, pedra.z, 600); const caixa = $('#pintura');
  await pintar(caixa, { ler: true }); await ui.retorno(true, mensagem.titulo, mensagem.texto, 'Criar o nosso símbolo'); premiar('codigo', 1); ganhar(2); guardarCarta('pixel', 'ocre');
  J.simbolo = await pintar(caixa);
  // a câmera chega perto e a pintura aparece na pedra, fileira por fileira
  const y = altura(pedra.x, pedra.z), [fx, fz] = pedra.frente; voar(new T.Vector3(fx, y + 1.5, fz), new T.Vector3(pedra.x, y + 1.05, pedra.z), 1);
  for (let i = 0; i <= 12; i++) { pedra.pintar((c, t) => pintura(c, J.simbolo.map((l, k) => k < i ? l : '0'.repeat(12)), t)); if (i) som.pincel(); await espera(110); }
  som.tambores(); Object.assign(jog, { x: fx, z: fz, vx: 0, vz: 0, pit: -.05, yaw: Math.atan2(fx - ANC.x, fz - ANC.z) }); J.etapa = J.salva = 'conta3'; salvar(); await contar(falas.simbolo); await perguntarDoSimbolo();
}
async function perguntarDoSimbolo() { await desafio(perguntasDigital, 1, 1, 2); await afastar(); J.camera = 'jogador'; concluir(3, 'olhar', ['comunicacao', 'identidade']); entrar('olhar'); controle(true); depois('olhar', () => contar(falas.sumiu)); }

// ---------- etapa 4: seguir as pegadas da menina. Três detalhes ficam no caminho; os outros quatro são para quem quiser explorar
const CASA = { x: menina.position.x, z: menina.position.z, giro: menina.rotation.y }, ESCONDE = { x: 28.4, z: -.4 }, TRILHA = [[[1.7, 1.9], [2.5, .4], [2.75, -1.5]], [[3.5, -3.4], [5, -7], [7.5, -10.8], [9, -13.4]], [[10.6, -14], [14.2, -11.6], [18, -8], [21.4, -5.6], [25.2, -4.9], [28.3, -3.6], [28.8, -1.7]]], pegadas = criarPegadas(cena, TRILHA);
const parada = () => trilhaDaMenina.findIndex(([id]) => !J.vistos.includes(id)), ponto = id => camp.obs.find(o => o.id === id); let parado = 0;
const mudarMenina = longe => { const p = longe ? ESCONDE : CASA; menina.userData.longe = longe; menina.position.set(p.x, altura(p.x, p.z), p.z); menina.rotation.y = menina.userData.olharBase = longe ? 2.9 : CASA.giro; render.shadowMap.needsUpdate = true; };
function seguirPegadas() { if (parada() < 0) return acharMenina(); if (!menina.userData.longe) { mudarMenina(true); TRILHA.forEach(l => mundo.abrirTrilha(l.flatMap(([x, z], i) => i ? Array.from({ length: 9 }, (_, k) => ({ x: l[i - 1][0] + (x - l[i - 1][0]) * k / 8, z: l[i - 1][1] + (z - l[i - 1][1]) * k / 8 })) : [{ x, z }]), .6)); } pegadas.mostrar(parada()); parado = 0; J.alvo = null; ui.objetivo('Siga as pegadas da menina', `Pista ${parada() + 1} de ${trilhaDaMenina.length}`, m4); }
camp.obs.forEach(o => { if (o.id !== 'baoba') acoes.push({ x: o.x, z: o.z, r: o.r, prior: () => trilhaDaMenina[parada()]?.[0] === o.id, texto: `Observar ${detalhes[o.id].alvo}`, ativa: () => (J.etapa === 'olhar' || J.etapa === 'fim') && !J.vistos.includes(o.id) && !trilhaDaMenina.some(([id], i) => id === o.id && i > parada() && parada() >= 0), fazer: () => ver(o) }); });
acoes.push({ ...ESCONDE, r: 3.4, prior: true, texto: 'Chamar a menina', ativa: () => J.etapa === 'olhar' && trilhaDaMenina[parada()]?.[0] === 'baoba', fazer: () => ver(ponto('baoba')) });
async function ver(o) {
  const d = detalhes[o.id], i = trilhaDaMenina.findIndex(([id]) => id === o.id), nela = i >= 0 && i === parada(), pista = trilhaDaMenina[i]?.[1]; J.vistos.push(o.id); som.colher(); salvar(); if (o.id !== 'baoba') olharPara(o.x, altura(o.x, o.z) + o.h * .5, o.z, 500);
  if (J.etapa !== 'olhar' || !nela) { if (J.etapa === 'olhar') ui.aviso(`${J.vistos.length} de ${camp.obs.length} detalhes no Diário`, 2600); return contar(d.ver, d.nome); }
  if (o.id === 'baoba') return acharMenina(); seguirPegadas(); contar([pista], d.nome);
}
async function acharMenina() {
  pegadas.mostrar(-1); J.alvo = null; if (menina.userData.longe) { controle(false); J.conversa = menina; olharPara(menina.position.x, menina.position.y + menina.userData.alturaOlhos - .1, menina.position.z, 700); await contar(falas.achou, 'Menina'); } if (!J.contas.includes(3)) J.contas.push(3); concluir(4, 'noite'); entrar('noite'); controle(true);
}

// ---------- etapa 5: a noite do mito
async function anoitecer() {
  ui.objetivo(''); J.alvo = null;
  await escuro(['A noite chegou.'], () => { mudarMenina(false); mundo.definirHora(J.hora = J.horaAlvo = 2); camp.brilho = 1.9; J.mao = false; J.camera = 'jogador'; lente.k = 0; J.sentado = true; Object.assign(jog, { x: .5, z: 3.1, vx: 0, vz: 0, olhos: 1.05, yaw: 0, pit: -.08 }); });
  await contar(falas.noite); const partes = [], ceuY = jog.y + 24;
  for (const p of mito) {
    const i = await ui.escolher(p.pergunta, p.partes.map(x => x[0]), { sobre: 'O mito do nosso povo' }), e = p.partes[i]; ui.fecharPainel(); partes.push(e[1]); const fala = contar(e[1], J.povo);
    await olharPara(0, ceuY, jog.z - 40, 1000); if (p.guia) { mundo.constelar(e[2]); for (let k = 0; k < 6; k++) { som.estrela(); await espera(300); } } else som.estrela(); await fala;
  }
  const livre = await ui.escrever('Como termina essa história?', 'Se quiserem, escrevam o final. Não usem nomes de vocês.', 160); if (livre) { partes.push(livre); await espera(300); som.estrela(); await contar(livre, J.povo); }
  J.mito = partes; guardarCarta('mito'); await desafio(perguntasMito, 1, 1, 0);
  enquadrar('fala'); await contar(falas.fim); await afastar(); som.tambores(); if (!J.selos.includes('religiosidade')) J.selos.push('religiosidade'); J.sentado = false; entrar('fim');
  await escuro([`${J.povo} já sabe de onde veio.`]); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.append(el('h2', 'Jornada 1 concluída!', 'certo'), ui.ficha(J), ui.colar(J.contas), ui.selos(J.selos, true), el('p', 'Mostrem esta ficha aos professores. O progresso está salvo.', 'nota'));
    const s = el('button', 'Ir para a Jornada 2', 'cheio'); s.onclick = () => abrirJornada(2);
    const b = el('button', 'Encerrar por hoje', 'vazio'), a = el('button', 'Passear pelo acampamento', 'vazio'); a.onclick = () => { ui.fecharPainel(); mundo.constelar(null); J.mao = true; controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); c.append(s, b, a);
  });
}

// ---------- a cada quadro
M.aoQuadro = (dt, tempo) => {
  quadroDaChuva(dt); observar(dt); espia?.quadro(dt, tempo); fumaca.userData.quadro(tempo); pegadas.quadro(dt, tempo, jog);
  itens.forEach(i => { if (i.vivo) { const s = 1 + Math.sin(tempo * 3) * .06; i.o.userData.anel.scale.set(s, 1, s); i.o.userData.anel.material.opacity = .55 + .3 * Math.sin(tempo * 3); } });
  if (J.etapa === 'colher' && Math.floor(tempo * 2) !== Math.floor((tempo - dt) * 2)) proximo();
  // a seta só aparece quando a dupla fica longe das pegadas ou para por um tempo
  if (J.etapa === 'olhar' && ctl.ativo && parada() >= 0) { const t = pegadas.distancia(jog); parado = t > 5 || Math.hypot(jog.vx, jog.vz) < .4 ? parado + dt : Math.max(0, parado - dt * 2); if (parado > 6 && !J.alvo) { const p = pegadas.adiante(jog); J.alvo = { ...p, h: .5 }; } else if (parado > 6) Object.assign(J.alvo, pegadas.adiante(jog)); else if (parado < 1) J.alvo = null; }
  const livre = ctl.ativo && !!J.povo, olhando = J.etapa === 'olhar' || J.etapa === 'fim'; camp.obs.forEach(o => o.brilho.visible = livre && olhando && !J.vistos.includes(o.id) && o.id !== 'baoba');
};
M.aoAbrirDiario = async () => { controle(false); await ui.diario(J, cartas); controle(true); };
M.aoTocarObjetivo = async () => { if (J.etapa === 'chuva') return; controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 1', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo', J.etapa === 'olhar' ? J.vistos : null); controle(true); };

telaInicial({ n: 1, salvo: lerSalvo(), inicio: 'Acordar na savana', retomar, comecar });
iniciarLaco();
window.jogo = { M, VISTAS, COLINA, pedra, J, jog, ctl, camp, lugar, render, mundo, avaliar, itens, DIG, OFICINA, ESCONDE, enquadrar, aproximar, afastar, cam, lente, nivel: fixarNivel, espia: () => espia, leao: () => leao, pegadas, fumaca, chover };   // para testes
