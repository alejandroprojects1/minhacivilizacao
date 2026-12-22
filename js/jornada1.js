// Roteiro da Jornada 1: Origem
import * as T from '../vendor/three.min.js';
import { altura, distRio, rioZ } from './mundo.js';
import { criarAcampamento, criarEscavacao, criarPedra, material3d, criarAbrigo } from './gente.js';
import { escavar } from './escavacao.js';
import { pintar, pintura } from './simbolo.js';
import { som } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, v3, acoes, golpear, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, premiar, guardarCarta, escuro, abrirSom, desafio, reagir, voar, iniciarLaco, fixarNivel } from './motor.js';
import { abertura, falas, perguntas, cartas, porques, avisosDeLugar, missoes, pistas, textosMapa, regioes, mensagem, perguntasDigital, mito, perguntasMito, observar as detalhes, dicaPorque, etapasDaJornada } from './conteudo.js';
import { lerSave, abrirJornada } from './qual.js';
import { telaInicial } from './inicio.js';

const { $, el } = ui; ui.etapas = etapasDaJornada;
const camp = M.camp = criarAcampamento(cena, mundo), DIG = { x: 14, z: rioZ(14) + 9.6 }; criarEscavacao(cena, mundo, DIG.x, DIG.z);

// conversas livres com o grupo
camp.gente.forEach(g => { if (g === camp.anciao) return; acoes.push({ x: g.position.x, z: g.position.z, r: 2.5, texto: 'Conversar', ativa: () => J.etapa !== 'chegada', fazer: async () => { controle(false); await olharPessoa(g); await ui.falar(g.userData.nome, [falas.outros[g.userData.fala]]); controle(true); } }); });
const nomear = l => l.map(t => t.replaceAll('{povo}', J.povo));
const ANC = { x: -.75, z: -2.35, h: 1.35 }, COLINA = { x: -15.6, z: 6.2 };
const pedra = criarPedra(cena, mundo, -8.2, -8, [0, 0]);
acoes.push({ x: ANC.x, z: ANC.z, r: 2.9, prior: () => J.etapa !== 'olhar', texto: 'Falar com o ancião', ativa: () => J.etapa !== 'titulo', fazer: falarAnciao });
acoes.push({ ...DIG, r: 3.2, prior: true, texto: 'Escavar com cuidado', ativa: () => J.etapa === 'rio', fazer: cavar });
acoes.push({ x: pedra.x, z: pedra.z, r: 4, prior: true, texto: 'Ler a pedra', ativa: () => J.etapa === 'pedra', fazer: lerPedra });

// ---------- etapa 4: a luz e a seta levam a dupla a um detalhe de cada vez, sempre o mais próximo
const faltam = () => camp.obs.filter(o => !J.vistos.includes(o.id));
function guiarOlhar() {
  const o = faltam().sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0], t = camp.obs.length; if (!o) return; camp.apontar(o);
  J.alvo = { x: o.x, z: o.z, h: o.h + .5, nome: detalhes[o.id].nome }; ui.objetivo(`Observe ${detalhes[o.id].alvo}`, `Detalhe ${t - faltam().length + 1} de ${t}: siga a luz`, m4);
}
// vira a visão para o próximo detalhe, para a dupla não ficar perdida
const mostrarLuz = () => olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.3, J.alvo.z, 1100);
camp.obs.forEach(o => acoes.push({ x: o.x, z: o.z, r: o.r, prior: true, texto: `Observar ${detalhes[o.id].alvo}`, ativa: () => (J.etapa === 'olhar' || J.etapa === 'fim') && !J.vistos.includes(o.id), fazer: async () => {
  const d = detalhes[o.id], total = Object.keys(detalhes).length; controle(false); await olharPara(o.x, altura(o.x, o.z) + o.h * .62, o.z, 600); await ui.falar(d.nome, [d.ver, d.saber]);
  J.vistos.push(o.id); som.colher(); const fim = J.vistos.length === total; if (fim && !J.contas.includes(3)) J.contas.push(3); salvar();
  if (J.etapa === 'olhar' && fim) { camp.apontar(null); J.alvo = null; await concluir(4, 'noite', [['Detalhes', total], ['Concha no colar', 1]]); entrar('noite'); }
  else if (J.etapa === 'olhar') { guiarOlhar(); await mostrarLuz(); ui.aviso(`Muito bem! ${J.vistos.length} de ${total}. Agora, siga a luz até ${detalhes[camp.obs.find(x => x.x === J.alvo.x && x.z === J.alvo.z).id].alvo}.`, 4200); }
  controle(true);
} }));

// ---------- progresso salvo no aparelho (sem nome de estudante e sem internet)
const CHAVE = 'minha-civilizacao-jornada-1', GUARDAR = ['povo', 'contas', 'vistos', 'memoria', 'territorio', 'codigo', 'album', 'selos', 'motivo', 'regiao', 'regiaoPorque', 'mito', 'simbolo', 'lugar'];
const lerSalvo = () => { const s = lerSave(1); return s && ORDEM.includes(s.etapa) ? s : null; };
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify({ v: 1, etapa: J.salva, ...Object.fromEntries(GUARDAR.map(k => [k, J[k]])) })); return true; } catch { return false; } }
// ---------- etapas: cada uma arruma o mundo, o objetivo e a hora
const ORDEM = ['rio', 'conta1', 'mirante', 'conta2', 'colher', 'simbolo', 'conta3', 'olhar', 'noite', 'fim'];   // pontos em que o progresso é salvo
const m1 = 'Etapa 1 de 5: História', m2 = 'Etapa 2 de 5: Geografia', m3 = 'Etapa 3 de 5: Inclusão Digital', m4 = 'Etapa 4 de 5: Olhar atento', m5 = 'Etapa 5 de 5: A noite do mito';
const PASSO = { rio: 1, conta1: 1, mirante: 2, conta2: 2, colher: 2, pronto: 2, simbolo: 3, pedra: 3, conta3: 3, olhar: 4, noite: 5, fim: 6 }, passo = () => PASSO[J.etapa] || 1;
const etapas = {
  rio() { J.horaAlvo = .34; J.alvo = { ...DIG, h: 1 }; ui.objetivo('Vá até a margem do rio', '', m1); ui.missao(1, missoes[1]); },
  conta1() { J.horaAlvo = .42; J.mao = true; J.alvo = ANC; ui.objetivo('Conte ao ancião o que você achou', '', m1); },
  mirante() { J.horaAlvo = .5; J.mao = true; J.vistas = {}; J.alvo = { ...COLINA, h: 1.4 }; ui.objetivo('Suba a colina', '', m2); ui.missao(2, missoes[2]); },
  conta2() { J.alvo = ANC; ui.objetivo('Conte ao ancião o que você viu', '', m2); },
  colher() { J.horaAlvo = .62; J.colhidos = { galho: 0, capim: 0 }; espalhar(); contar(); },
  simbolo() { J.horaAlvo = .9; J.alvo = ANC; ui.objetivo('Fale com o ancião', '', m3); ui.missao(3, missoes[3]); },
  pedra() { J.alvo = { x: pedra.x, z: pedra.z, h: 2.7 }; ui.objetivo('Leia a mensagem na pedra', '', m3); },
  conta3() { J.alvo = ANC; ui.objetivo('Conte ao ancião o que você leu', '', m3); },
  olhar() { J.horaAlvo = 1; guiarOlhar(); ui.missao(4, missoes[4]); },
  noite() { J.horaAlvo = 1; J.alvo = ANC; camp.apontar(null); ui.objetivo('Volte à fogueira e fale com o ancião', 'É o último passo da jornada', m5); ui.missao(5, missoes[5]); },
  fim() { J.alvo = null; camp.apontar(null); ui.objetivo('Jornada 1 concluída', 'Toque aqui para ver o fim da jornada', 'Passeio livre'); }
};
function entrar(nome) { J.etapa = nome; let ok = false; if (ORDEM.includes(nome)) { J.salva = nome; ok = salvar(); } etapas[nome](); ui.passo(passo()); return ok; }
// avança e salva antes do painel, para nada se perder se a página for fechada
async function concluir(n, proxima, premios, novos = []) {
  novos.forEach(s => { if (!J.selos.includes(s)) J.selos.push(s); }); J.salva = proxima; const ok = salvar();
  await ui.missaoCompleta(n, missoes[n], premios, novos, ok, J.contas);
}

async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo';
  await escuro(abertura, () => { $('#titulo').hidden = true; Object.assign(jog, { x: .55, z: 4.1, yaw: 0, pit: -.12, olhos: .8 }); J.camera = 'jogador'; som.tambores(); });
  J.horaAlvo = .1; J.etapa = 'chegada'; $('#hud').hidden = false; controle(true); ui.objetivo('Fale com o ancião', '', 'Início da Jornada 1'); ui.passo(1); J.alvo = ANC;
  ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6500);
  if (toque && innerWidth < innerHeight) setTimeout(() => ui.aviso('Vire o celular de lado para enxergar melhor.', 4000), 7200);
}
async function retomar(s) {
  abrirSom(); $('#titulo').classList.add('sai'); GUARDAR.forEach(k => { if (s[k] !== undefined) J[k] = s[k]; }); const etapa = J.salva = s.etapa, i = ORDEM.indexOf(etapa), ja = e => i >= ORDEM.indexOf(e); J.etapa = 'abrindo';
  if (!s.contas) J.contas = [...(ja('mirante') ? [0, 0] : []), ...(ja('colher') ? [1, 1] : []), ...(ja('simbolo') ? [1] : []), ...(ja('noite') ? [2, 2] : []), ...(ja('fim') ? [0] : [])];   // progresso de versão anterior
  await escuro([`${J.povo}: a jornada continua.`], () => {
    $('#titulo').hidden = true; J.camera = 'jogador'; Object.assign(jog, { x: 1.2, z: 4.4, yaw: .15, pit: -.06, olhos: 1.56 });
    J.mao = ja('conta1');
    if (J.lugar && ja('simbolo')) { Object.assign(lugar, J.lugar); assentar(); abrigo.userData.erguer(99); if (Math.hypot(lugar.x - jog.x, lugar.z - jog.z) < 3.5) Object.assign(jog, { x: 1.6, z: -3.4, yaw: 2.6 }); }
    pedra.pintar(J.simbolo && ja('conta3') ? simboloNaPedra : mensagemNaPedra);
    mundo.definirHora(J.hora = J.horaAlvo = ({ rio: .3, conta1: .4, mirante: .48, conta2: .5, colher: .6, simbolo: .85, conta3: .9, olhar: 1, noite: 1, fim: 2 })[etapa]); if (etapa === 'fim') camp.brilho = 1.9; ui.pontos({ memoria: J.memoria, territorio: J.territorio, codigo: J.codigo }); $('#povo').textContent = J.povo;
  });
  $('#hud').hidden = false; entrar(etapa); controle(true); if (etapa === 'fim') { await espera(600); controle(false); painelFinal(); }
}

async function falarAnciao() {
  controle(false); await aproximar();
  if (J.etapa === 'chegada') {
    await dizer(falas.anciao1); J.povo = await ui.pedirNome(); $('#povo').textContent = J.povo; await espera(300); await dizer(nomear(falas.anciao2)); await ui.caminho(1, 'O caminho da Jornada 1', 'São cinco etapas. Quando a última terminar, a jornada estará concluída.', 'Começar a etapa 1'); await afastar(); entrar('rio');
  } else if (J.etapa === 'conta1') {
    await dizer(falas.conta1); const antes = J.memoria; await desafio(perguntas, 2, 2, 0);
    await concluir(1, 'mirante', [['Memória', J.memoria - antes], ['Pedra lascada', 1]]); await afastar(); entrar('mirante');
  } else if (J.etapa === 'conta2') await lerMapa();
  else if (J.etapa === 'pronto') { await montar(); return; }
  else if (J.etapa === 'simbolo') { await dizer(falas.simbolo); await afastar(); entrar('pedra'); }
  else if (J.etapa === 'conta3') {
    await dizer(falas.conta3); const antes = J.codigo; await desafio(perguntasDigital, 2, 2, 2);
    const px = faltam().length ? 'olhar' : 'noite';
    await concluir(3, px, [['Código', J.codigo - antes + 1]], ['comunicacao', 'identidade']); if (px === 'olhar') { enquadrar('fala'); await dizer(falas.olhar); } await afastar(); entrar(px); if (px === 'olhar') await mostrarLuz();
  } else if (J.etapa === 'noite') { J.perto = false; lente.alvo = lente.ax = lente.ay = 0; await anoitecer(); return; }
  else { await dizer([falas.dicas[J.etapa] || falas.dicas.fim]); await afastar(); }
  controle(true);
}

// ---------- missão 1: História
async function cavar() {
  controle(false); await olharPara(DIG.x, altura(DIG.x, DIG.z), DIG.z, 600); await escavar($('#escavar'));
  await ui.descoberta('O que a terra guardava', [['fossil', cartas.fossil], ['biface', cartas.biface]]); guardarCarta('fossil', 'biface');
  entrar('conta1'); controle(true);
}
// ---------- missão 2: Geografia. Do alto da colina, olhar para cada pista por um instante
const VISTAS = { rio: [[-10, -.6, -33], [-24, -.6, -32], [6, -.6, -31]], arvores: [[-27, 5, 1], [-19, 4, -9], [10, 4, 15]], montes: [[-230, 14, -60], [-230, 14, 60], [230, 14, 40], [60, 14, 230], [-90, 14, 220]], animais: [[-23.5, .6, 34.5], [-38, .6, -12], [-41, .6, -9]] };
const frente = new T.Vector3(); let mirando = null, tMira = 0;
function observar(dt) {
  const mira = $('#mira'); if (J.etapa !== 'mirante' || !ctl.ativo) { mira.classList.remove('foco'); tMira = 0; return; }
  if (Math.hypot(jog.x - COLINA.x, jog.z - COLINA.z) > 4.2) { mira.classList.remove('foco'); if (J.noAlto) { J.noAlto = false; J.alvo = { ...COLINA, h: 1.4 }; ui.objetivo('Suba a colina'); } return; }
  if (!J.noAlto) { J.noAlto = true; J.alvo = null; listarPistas(); if (!Object.keys(J.vistas).length) ui.aviso('Aponte o olhar para cada pista e espere o círculo completar.', 5500); }
  cam.getWorldDirection(frente); let m = null, ma = .13;
  for (const [id, l] of Object.entries(VISTAS)) if (!J.vistas[id]) for (const p of l) { const a = frente.angleTo(v3.set(...p).sub(cam.position)); if (a < ma) { ma = a; m = id; } }
  if (m !== mirando) { mirando = m; tMira = 0; } if (m) tMira += dt; mira.classList.toggle('foco', !!m); mira.style.setProperty('--p', Math.min(1, tMira / .9));
  if (m && tMira > .9) { J.vistas[m] = true; tMira = 0; mirando = null; som.colher(); ui.aviso(pistas[m].texto, 4200); listarPistas(); if (Object.keys(J.vistas).length === 4) { mira.classList.remove('foco'); J.noAlto = false; entrar('conta2'); } }
}
function listarPistas() { const f = Object.keys(pistas).filter(i => !J.vistas[i]); ui.objetivo('Observe a paisagem', f.length ? `Procure: ${f.map(i => pistas[i].nome).join(', ')}` : ''); }
async function lerMapa() {
  await dizer(falas.conta2); const fora = [];
  for (;;) { const r = await ui.mapa(textosMapa.comparar, textosMapa.compararSobre, 'É esta região', fora); if (r === 'rift') { premiar('territorio', fora.length ? 1 : 2); J.contas.push(1); som.conta(); await ui.retorno(true, 'Isso mesmo!', textosMapa.acerto); break; } fora.push(r); await ui.retorno(false, 'Olhe de novo.', regioes[r].comparar, 'Voltar ao mapa'); }
  J.regiao = await ui.mapa(textosMapa.partida, textosMapa.partidaSobre, 'Partimos daqui'); const g = regioes[J.regiao]; J.regiaoPorque = g.motivos[g.certa];
  await desafio([{ pergunta: `${g.nome}. ${textosMapa.justificar}`, opcoes: g.motivos, certa: g.certa, dica: textosMapa.justificarDica, explicacao: g.explicacao }], 1, 1, 1);
  await afastar(); entrar('colher'); ui.aviso('Agora, junte galhos e capim para erguer o abrigo.', 5000);
}
// materiais do abrigo
const META = { galho: 4, capim: 3 }, itens = [];
function espalhar() {
  [['galho', 14.6, -7.6], ['galho', 18.6, -3.2], ['galho', -13, 6.6], ['galho', -17, -7.2], ['capim', 7.5, -13.5], ['capim', -6.5, -14.2], ['capim', 5.5, 11.5]].forEach(([tipo, x, z]) => {
    const o = material3d(tipo); o.position.set(x, altura(x, z), z); o.rotation.y = x * 3; cena.add(o); const it = { tipo, x, z, o, vivo: true }; itens.push(it);
    acoes.push({ x, z, r: 2.4, prior: true, texto: tipo === 'galho' ? 'Pegar galhos' : 'Cortar capim', ativa: () => it.vivo, fazer: () => pegar(it) });
  }); render.shadowMap.needsUpdate = true;
}
function contar() { const c = J.colhidos; ui.objetivo('Junte material para o abrigo', `Galhos ${c.galho} de ${META.galho} · Capim ${c.capim} de ${META.capim}`, m2); proximo(); }
function proximo() { const v = itens.filter(i => i.vivo).sort((a, b) => Math.hypot(a.x - jog.x, a.z - jog.z) - Math.hypot(b.x - jog.x, b.z - jog.z))[0]; J.alvo = v ? { x: v.x, z: v.z, h: .9 } : null; }
function pegar(it) {
  it.vivo = false; golpear(); som.colher(); J.colhidos[it.tipo]++; const t0 = performance.now(), y = it.o.position.y; const f = () => { const t = (performance.now() - t0) / 320; if (t >= 1) { cena.remove(it.o); render.shadowMap.needsUpdate = true; return; } it.o.position.y = y + t * .7; it.o.scale.setScalar(1 - t); requestAnimationFrame(f); }; f();
  contar();
  if (itens.every(i => !i.vivo)) { J.etapa = 'pronto'; J.horaAlvo = .75; J.alvo = ANC; ui.objetivo('Volte ao ancião para erguer o abrigo'); }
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
  await dizer([falas.aposColher]); J.alvo = null; J.perto = false; lente.alvo = lente.ax = lente.ay = 0; ui.objetivo(''); const alt = innerWidth < innerHeight ? 41 : 27;
  await voar(new T.Vector3(0, alt, alt * .62), new T.Vector3(0, 0, -1.5), 1.8); previa.visible = true; avaliar(); $('#obra').hidden = false; let ap = false;
  ctl.aoTocar = (f, e) => { if (f === 'inicio') { ap = true; apontar(e); } else if (f === 'mover' && (ap || e.pointerType === 'mouse' && e.buttons)) apontar(e); else if (f === 'fim') ap = false; };
  await new Promise(ok => { $('#construir').onclick = () => { if (lugar.ok) ok(); }; }); ctl.aoTocar = null; $('#obra').hidden = true; previa.visible = false;
  J.lugar = { x: lugar.x, z: lugar.z }; assentar(); const { x, z } = lugar, y = altura(x, z), dx = -x / Math.hypot(x, z), dz = -z / Math.hypot(x, z); await voar(new T.Vector3(x + dx * 5.4 - dz * 2.4, y + 2.3, z + dz * 5.4 + dx * 2.4), new T.Vector3(x, y + 1, z), 1.5);
  const t0 = performance.now(); let b = 0; await new Promise(ok => { const f = () => { const t = (performance.now() - t0) / 1000 * .62; abrigo.userData.erguer(t); render.shadowMap.needsUpdate = true; if (t > b * .26 && t < abrigo.userData.duracao - .4) { b++; som.bater(); } t < abrigo.userData.duracao ? requestAnimationFrame(f) : ok(); }; f(); });
  guardarCarta('abrigo'); som.acerto(); await espera(900); await aproximar('fala'); await justificar();
  Object.assign(jog, { x: x + dx * 4.6, z: z + dz * 4.6, vx: 0, vz: 0, pit: -.04 }); jog.yaw = Math.atan2(jog.x - ANC.x, jog.z - ANC.z);
  await concluir(2, 'simbolo', [['Território', J.territorio], ['Abrigo', 1]]); await afastar(); entrar('simbolo'); controle(true);
}
async function justificar() {
  const { x, z } = lugar, d = Math.hypot(x, z), base = altura(0, 0), vale = { agua: distRio(x, z) < 25, alto: altura(x, z) > base + 1.3, fogo: d < 10, espaco: d >= 10 }, fora = []; let ok = false; await dizer([falas.porque]); await aproximar('pergunta');
  while (!ok) await ui.perguntar({ sobre: 'O ancião pergunta: Geografia', pergunta: 'Por que você escolheu aquele lugar?', opcoes: porques.map(p => p.texto), fora, dica: dicaPorque, contas: () => J.contas }, i => {
    const p = porques[i]; ok = vale[p.id]; if (ok) { premiar('territorio', fora.length ? 1 : 2); J.contas.push(1); J.motivo = p.texto; } else fora.push(i);
    return { certo: ok, titulo: reagir(ok), texto: ok ? p.sim : p.nao, botao: ok ? 'Continuar' : 'Escolher outro motivo' };
  });
}

// ---------- missão 3: Inclusão Digital
const mensagemNaPedra = (c, t) => pintura(c, mensagem.desenho, t, { cor: '#8d3a22', gasto: .3, margem: .14 }), simboloNaPedra = (c, t) => pintura(c, J.simbolo, t);
pedra.pintar(mensagemNaPedra);
async function lerPedra() {
  controle(false); await olharPara(pedra.x, altura(pedra.x, pedra.z) + 1.15, pedra.z, 700); const caixa = $('#pintura');
  await pintar(caixa, { ler: true }); await ui.retorno(true, mensagem.titulo, mensagem.texto, 'Criar o nosso símbolo'); premiar('codigo', 1);
  J.simbolo = await pintar(caixa); guardarCarta('ocre');
  // a câmera chega perto e a pintura aparece na pedra, fileira por fileira
  const y = altura(pedra.x, pedra.z), [fx, fz] = pedra.frente; voar(new T.Vector3(fx, y + 1.5, fz), new T.Vector3(pedra.x, y + 1.05, pedra.z), 1);
  for (let i = 0; i <= 12; i++) { pedra.pintar((c, t) => pintura(c, J.simbolo.map((l, k) => k < i ? l : '0'.repeat(12)), t)); if (i) som.pincel(); await espera(150); }
  som.tambores(); await espera(2300);
  Object.assign(jog, { x: fx, z: fz, vx: 0, vz: 0, pit: -.05, yaw: Math.atan2(fx - pedra.x, fz - pedra.z) }); J.camera = 'jogador'; entrar('conta3'); controle(true);
}

// ---------- fechamento: a noite do mito
async function anoitecer() {
  ui.objetivo(''); J.alvo = null;
  await escuro(['A noite chegou.', 'O grupo se reuniu em volta do fogo.'], () => { mundo.definirHora(J.hora = J.horaAlvo = 2); camp.brilho = 1.9; J.mao = false; J.camera = 'jogador'; lente.k = 0; J.sentado = true; Object.assign(jog, { x: .5, z: 3.1, vx: 0, vz: 0, olhos: 1.05, yaw: 0, pit: -.08 }); });
  await aproximar(); await dizer(falas.noite); await afastar(); J.conversa = null; const partes = [], ceuY = jog.y + 24;
  for (const p of mito) {
    const i = await ui.escolher(p.pergunta, p.partes.map(x => x[0]), { sobre: 'Criem o mito de origem do povo' }), e = p.partes[i]; ui.fecharPainel(); partes.push(e[1]);
    await olharPara(0, ceuY, jog.z - 40, 1300); if (p.guia) { mundo.constelar(e[2]); for (let k = 0; k < 6; k++) { som.estrela(); await espera(420); } } else som.estrela();
    await ui.falar(J.povo, [e[1]]);
  }
  const livre = await ui.escrever('Como termina essa história?', 'Se quiserem, escrevam o final com as palavras da dupla. Não usem nomes de vocês.', 160); if (livre) { partes.push(livre); await espera(300); som.estrela(); await ui.falar(J.povo, [livre]); }
  J.mito = partes; guardarCarta('mito'); await desafio(perguntasMito, 1, 1, 0);
  enquadrar('fala'); await dizer(nomear(falas.fim)); await afastar(); som.tambores(); if (!J.selos.includes('religiosidade')) J.selos.push('religiosidade'); J.sentado = false; entrar('fim');
  await escuro(['Fim da Jornada 1: Origem.', `${J.povo} já sabe de onde veio.`]); painelFinal();
}
function painelFinal() {
  ui.livre(c => {
    c.append(el('p', 'Etapa 5 de 5 concluída', 'nota'), el('h2', 'Jornada 1 concluída!', 'certo'), el('p', `Vocês terminaram todas as etapas. ${J.povo} já tem nome, símbolo, abrigo e um mito de origem.`), ui.trilha(6), el('h3', 'A ficha do povo'), ui.ficha(J), ui.colar(J.contas), ui.selos(J.selos, true), el('p', `${J.selos.length} de 20 selos do projeto.`, 'nota'));
    const l = el('ul', null, 'resumo'); [['Memória', J.memoria], ['Território', J.territorio], ['Código', J.codigo]].forEach(([n, v]) => { const i = el('li'); i.append(el('b', v), el('span', n)); l.append(i); }); c.append(l);
    const q = el('ol', null, 'agora-que'); ['Mostrem esta ficha aos professores: ela é o produto da semana 1.', 'O progresso está salvo. Vocês já podem fechar o jogo.', 'Na Jornada 2, Nomadismo, o povo vai aprender a viver andando.'].forEach(t => q.append(el('li', t))); c.append(el('h3', 'E agora?'), q);
    const s = el('button', 'Ir para a Jornada 2', 'cheio'); s.onclick = () => abrirJornada(2);
    const b = el('button', 'Encerrar por hoje', 'vazio'), a = el('button', 'Passear pelo acampamento', 'vazio'); a.onclick = () => { ui.fecharPainel(); mundo.constelar(null); J.mao = true; controle(true); ui.aviso('A jornada já terminou. Este é um passeio livre.', 4000); }; b.onclick = () => location.reload(); c.append(s, b, a);
  });
}

// ---------- a cada quadro
M.aoQuadro = (dt, tempo) => {
  observar(dt);
  itens.forEach(i => { if (i.vivo) { const s = 1 + Math.sin(tempo * 3) * .06; i.o.userData.anel.scale.set(s, 1, s); i.o.userData.anel.material.opacity = .55 + .3 * Math.sin(tempo * 3); } });
  if (J.etapa === 'colher' && Math.floor(tempo * 2) !== Math.floor((tempo - dt) * 2)) proximo();
  const livre = ctl.ativo && !!J.povo, olhando = J.etapa === 'olhar' || J.etapa === 'fim'; camp.farol.visible = J.etapa === 'olhar' && J.camera === 'jogador' && faltam().length > 0; camp.obs.forEach(o => o.brilho.visible = livre && olhando && !J.vistos.includes(o.id));
};
M.aoAbrirDiario = async () => { controle(false); await ui.diario(J, cartas); controle(true); };
M.aoTocarObjetivo = async () => { controle(false); if (J.etapa === 'fim') return painelFinal(); await ui.caminho(passo(), 'O caminho da Jornada 1', `Agora: ${$('#obj-t').textContent}.`, 'Voltar ao jogo', J.etapa === 'olhar' ? J.vistos : null); controle(true); };

telaInicial({ n: 1, salvo: lerSalvo(), inicio: 'Acordar na savana', retomar, comecar });
iniciarLaco();
window.jogo = { VISTAS, COLINA, pedra, J, jog, ctl, camp, lugar, render, mundo, avaliar, itens, DIG, enquadrar, aproximar, afastar, cam, lente, nivel: fixarNivel };   // para testes
