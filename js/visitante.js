// A visita: quem abre o código de outra dupla anda pela civilização dela, entende a decisão e deixa um comentário
import * as T from '../vendor/three.min.js';
import { altura, bola } from './mundo.js';
import { malha } from './parada.js';
import { rocha } from './gente.js';
import { criarMudancas } from './mudancas.js';
import { som, definirFogo, definirChuva } from './som.js';
import { ui } from './interface.js';
import { M, espera, toque, render, cena, cam, mundo, lente, jog, J, ctl, acoes, olharPara, enquadrar, aproximar, afastar, dizer, olharPessoa, controle, escuro, abrirSom, voar, fixarCamera, fotografar, iniciarLaco, fixarNivel } from './motor.js';
import { retratar } from './abertura.js';
import { visita7, falas7, nomes7, nomesDepois7, etapas7, irVisitar } from './conteudo7.js';
import { desafios } from './desafios7.js';
import { noMundo } from './planta.js';
import { acharEntrada, melhorVigia } from './caminho.js';
import { doPovo, estado7, governoCurto, lerPedra, escreverComentario, mostrarCodigo } from './paineis7.js';
import { lerCivilizacao, guardarComentario, linkDe, vizinhoDe, porNaGaleria } from './codigo.js';
import { pintura, SIMBOLO } from './simbolo.js';
import { temMoeda, quadroDePrecos, lerPrecos, mostrarMoeda } from './moeda.js';
import { moeda5 } from './conteudo5.js';
import { nomeNoPortal, temAlfabeto, temPalavra, lerPalavra, nomeEPalavra, texto } from './letras.js';
import { letras6 } from './conteudo6.js';
import { lerSave, recebido, abrirJornada, voltarPara } from './qual.js';
import { licenca } from './conteudo8.js';
import { nomear as nomearVoz } from './voz.js';

const { $, el } = ui, D = lerCivilizacao(recebido), Q = visita7; ui.etapas = etapas7;
const camp = M.camp = criarMudancas(cena, mundo), quem = camp.quem, nomeDe = n => nomesDepois7[n] || nomes7[n] || n, nomear = l => l.map(t => t.replaceAll('{povo}', D ? doPovo(D) : 'povo').replace('{governo}', D ? governoCurto(D) : '')); camp.pes = jog; document.body.classList.add('na-visita'); nomearVoz(() => D ? doPovo(D) : '');
const ponto = (x, y, z) => new T.Vector3(x, y, z), noChao = (x, z, h = 0) => ponto(x, altura(x, z) + h, z), ancora = () => { const p = camp.anciao.position; return { x: p.x, z: p.z, h: 1.35 }; }, sombra = () => { render.shadowMap.needsUpdate = true; }, largo = () => innerWidth >= innerHeight, aHora = v => { camp.vento = 1; mundo.definirHora(J.hora = J.horaAlvo = v); };
// no fim, volta para a galeria ou para a jornada em que a dupla estava
const minha = () => { const s = lerSave(7); return lerSave(8) && !(s && s.etapa !== 'fim' && s.saida) ? 8 : s ? 7 : 0; }, daGaleria = voltarPara.ler() === 'G', sair = () => { voltarPara.guardar(null); if (daGaleria) return abrirJornada('G'); if (minha()) return abrirJornada(minha()); try { history.replaceState(null, '', location.pathname + location.search); } catch {} abrirJornada(''); };

let entrada = null, pedras = [], vistas = new Set(), foto = null, leu = false, entendeu = false; const vizinho = D ? vizinhoDe(D) : -1;
// o cenário da outra dupla, vinte anos depois da decisão
function montar() {
  const C = D || { terra: 'varzea', pecas: [], oficinas: [] }; Object.assign(J, { ...C, porque: undefined, povo: C.povo, normas: {}, simbolos: {}, fotos: {} }); const pintar = (c, t) => pintura(c, D.simbolo || SIMBOLO, t, { margem: .2 }), tudo = [...D.pecas, ...D.oficinas];
  camp.erguer(D.terra, D.pecas, D.material, pintar); camp.mudarParaVila(); camp.montarOficinas(D.terra, D.oficinas, pintar).forEach(p => p.erguer(1)); if (temMoeda(D)) camp.porPrecos(quadroDePrecos(D)); camp.guardarOficinas(D.oficinas); camp.aoTrabalho(); camp.abrirCaminhos(tudo); camp.marcar(); Object.entries({ cabras: 0, agua: 0, casa: 0 }).forEach(([k, i]) => camp.combinar(k, i)); camp.acampamento(true); camp.limparObras(); entrada = acharEntrada(D.terra, camp.praca, mundo.obstaculos); camp.entrada = entrada; camp.abrirCaminho(entrada.boa, entrada); camp.porMarcos(3); camp.construirAgua(D.terra); camp.construirObra(D.terra)(1);
  const o = mundo.obstaculos.filter(o => o.r > 0 && !camp.todos.some(g => g.userData.ob === o)); camp.construirVigia(melhorVigia(D.terra, Array.from({ length: 8 }, (_, i) => camp.noTrajeto(2.5 + (camp.sEntrada - 3) * i / 7)), o, camp.trajeto, tudo))(1); camp.montarPortal(D.portal, D.feitoDe, { placa: '', pintar, degrau: 'rampa', nome: nomeNoPortal(D) })(1);
  camp.estragar(D.carta, estado7(D).onde); camp.desocupar(D.novas); camp.construir(D.novas, { material: D.material, escura: D.carta === 'cheia' }).forEach(n => { n.pronta(); n.firmar(); }); camp.recuperar(); camp.novas.forEach(n => n.maduro()); if (D.carta === 'recem') { camp.chegarRecem(); camp.sairRecem(3); camp.acomodarRecem(camp.novas.find(n => n.t !== 'horta') || camp.novas[0]); } camp.porMarcas(desafios[D.carta].saidas[D.saida].inesperada.prop); mundo.estacao(.85, 0); definirChuva(0);
  // três pedras de luz: uma para cada parte da história
  const p = camp.praca, q = camp.marcas7[1], n = camp.novas[0], onde = estado7(D).onde[0], a = onde ? noMundo(D.terra, onde.c, onde.l) : camp.fonte, luz = new T.MeshBasicMaterial({ color: '#ffd98a' }), G = new T.Group(); cena.add(G);
  pedras = [[a, [2.4, 3, 3.7]], [n, [n.raio + .9, n.raio + 1.5, n.raio + 2.2]], [q, [1.9, 2.5, 3.2]]].map(([o, ds], i) => { const w = camp.lugarPerto(o, ds, { min: .75, longe: .9 }), y = altura(w.x, w.z), d = new T.Mesh(new T.SphereGeometry(.13, 16, 12), luz); d.position.set(w.x, y + 1.02, w.z); d.userData.soNoJogo = true; G.add(malha([rocha([w.x, y + .38, w.z], [.3, .62, .26], ['#8d8072', '#9b8d7e'][i % 2], i + 4), bola([w.x, y + .05, w.z], .42, '#7a6a5a', [1, .3, 1], 1, { tex: 'rocha' })]), d); mundo.obstaculos.push({ x: w.x, z: w.z, r: .34 }); return { ...w, h: 1.6, foco: o, d }; }); sombra();
}
// procura um ponto de vista livre de casas e copas
function mirante(foco, { longe = 5, h = 2.4, alto = .6, raio = .7 } = {}) { const c = camp.praca, u = Math.atan2(c.x - foco.x, c.z - foco.z), G = mundo.obstaculos.filter(o => (o.r >= .9 || o.arvore && o.r > 0) && Math.hypot(o.x - foco.x, o.z - foco.z) > raio); let q = null, nota = -99; for (const k of [1, .84, 1.2]) for (let i = 0; i < 25; i++) { const g = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .22, x = foco.x + Math.sin(u + g) * longe * k, z = foco.z + Math.cos(u + g) * longe * k; let f = .7; for (const o of G) { const t = Math.max(.12, Math.min(1, ((o.x - foco.x) * (x - foco.x) + (o.z - foco.z) * (z - foco.z)) / (longe * k) ** 2)); f = Math.min(f, Math.hypot(foco.x + (x - foco.x) * t - o.x, foco.z + (z - foco.z) * t - o.z) - (o.arvore ? 2.4 : o.r + .9)); } f -= Math.abs(g) * .2; if (f > nota) { nota = f; q = [x, z]; } } return [noChao(...q, h), noChao(foco.x, foco.z, alto)]; }
const folga = (x, z) => Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r - .32));
function porNaPraca() { const p = camp.praca, a = { x: p.x + .15, z: p.z - 1.85 }; camp.sentar(a.x, a.z, [p.x, p.z]); camp.fogoEm(p.x, p.z); M.fogo = { x: p.x, z: p.z }; const l = []; for (const d of [1.86, 2.2, 1.6, 2.6]) for (let i = -9; i < 10; i++) { const g = .63 + i * .2, x = p.x + Math.sin(g) * d, z = p.z + Math.cos(g) * d; l.push([x, z, Math.min(.55, folga(x, z)) - Math.abs(i) * .02 - Math.abs(d - 1.86) * .1]); } const [x, z] = l.sort((q, r) => r[2] - q[2])[0]; Object.assign(jog, { x, z, vx: 0, vz: 0, pit: -.06, yaw: Math.atan2(x - a.x, z - a.z), olhos: 1.56 }); camp.cao.position.set(p.x + .4, altura(p.x + .4, p.z + 2.6), p.z + 2.6); sombra(); }

// ---------- as ações: ler as pedras e conversar
const acao = (o, x, z) => { const a = { ...o }; Object.defineProperties(a, { x: { get: x }, z: { get: z } }); acoes.push(a); };
function porAcoes() {
  camp.todos.forEach(g => { if (g === camp.anciao) return acao({ r: 2.9, texto: 'Falar com o ancião', ativa: () => !/titulo|abrindo/.test(J.etapa), fazer: falarAnciao }, () => g.position.x, () => g.position.z); acao({ r: 2.7, texto: 'Conversar', ativa: () => g.visible && !/titulo|abrindo/.test(J.etapa), fazer: async () => { controle(false); await olharPessoa(g); const n = g.userData.nome; await ui.falar(nomeDe(n), [falas7.depois[n] || Q.obrigado[0]]); controle(true); } }, () => g.position.x, () => g.position.z); });
  const F = camp.lugares.feira?.placa; if (F && temMoeda(D)) acao({ r: 2.6, texto: moeda5.verPrecos, ativa: () => /visita|livre/.test(J.etapa), fazer: async () => { controle(false); await olharPara(F.x, altura(F.x, F.z) + 1.9, F.z, 400); await lerPrecos(D, moeda5.precosDe.replace('{povo}', doPovo(D))); controle(true); } }, () => F.x, () => F.z);
  const E = camp.portal; if (temAlfabeto(D)) acao({ r: 3.2, texto: letras6.visita.acao, ativa: () => /visita|livre/.test(J.etapa), fazer: async () => { controle(false); await olharPara(E.x, altura(E.x, E.z) + E.alt + .5, E.z, 500); leu = await lerPalavra(D) || leu; controle(true); } }, () => E.x, () => E.z);
  pedras.forEach((p, i) => acao({ r: 2.7, prior: () => !vistas.has(i), texto: `Ler: ${Q.paradas[i]}`, ativa: () => !/titulo|abrindo|chegada/.test(J.etapa), fazer: () => abrirPedra(i) }, () => p.x, () => p.z));
}
function guiar() {
  const i = pedras.findIndex((_, i) => !vistas.has(i)), t = 'Visita'; if (J.etapa === 'livre') { J.alvo = null; return ui.objetivo('Passeio livre', 'Toque aqui para terminar', t); } if (J.etapa === 'chegada') { J.alvo = ancora(); return ui.objetivo('Fale com o ancião', '', t); }
  if (i < 0) { camp.apontar(null); J.alvo = ancora(); return ui.objetivo(Q.volta, Q.voltaNota, t); } const p = pedras[i]; camp.apontar({ x: p.x, z: p.z }, .8); J.alvo = { x: p.x, z: p.z, h: p.h, nome: Q.paradas[i] }; ui.objetivo(Q.objetivo, Q.nota.replace('{n}', vistas.size), t);
}
async function abrirPedra(i) { controle(false); const p = pedras[i]; await olharPara(p.x, altura(p.x, p.z) + 1, p.z, 400); if (i === 1 && !foto) { const [a, b] = mirante(camp.novas[0], { longe: camp.novas[0].raio + 3.4, raio: camp.novas[0].raio + .3, alto: .8 }); const f = { p: cam.position.clone(), q: cam.quaternion.clone() }; cam.position.copy(a); cam.rotation.set(0, 0, 0); cam.lookAt(b); foto = fotografar(800, 500, 50, []).imagem.toDataURL('image/jpeg', .82); cam.position.copy(f.p); cam.quaternion.copy(f.q); } await lerPedra(D, i, foto); som.conta(); vistas.add(i); pedras[i].d.material = new T.MeshBasicMaterial({ color: '#9fd58a' }); guiar(); if (J.alvo) await olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, 900); controle(true); }
async function falarAnciao() {
  controle(false); camp.apontar(null); await aproximar(); if (J.etapa === 'chegada') { await dizer(nomear(Q.chegada)); await afastar(); J.etapa = 'visita'; guiar(); await olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.2, J.alvo.z, 1000); return controle(true); }
  if (J.etapa === 'livre') { await dizer(Q.obrigado); await afastar(); guiar(); return controle(true); } if (vistas.size < pedras.length) { await dizer([Q.dica]); await afastar(); guiar(); return controle(true); } return contar();
}
// o teste: quem visita entendeu a decisão?
async function contar() {
  const S = desafios[D.carta].saidas, certa = D.saida, outras = Object.keys(S).filter(k => k !== certa).sort(() => Math.random() - .5).slice(0, 2), op = [certa, ...outras].sort(() => Math.random() - .5), fora = [], E = Q.teste; await aproximar('pergunta'); let ok = entendeu;
  while (!ok) await ui.perguntar({ sobre: E.sobre, pergunta: E.pergunta, opcoes: op.map(k => S[k].nome), fora, dica: E.dica }, i => { ok = op[i] === certa; if (!ok) fora.push(i); return { certo: ok, titulo: ok ? E.certo : E.errado, texto: ok ? E.explicacao : E.dica, botao: ok ? 'Continuar' : 'Tentar de novo' }; }); entendeu = true;
  porNaGaleria(recebido); const x = await escreverComentario(); try { localStorage.setItem('minha-civilizacao-visita', JSON.stringify({ povo: D.povo, vizinho: vizinho >= 0 })); } catch {} enquadrar('fala'); if (vizinho >= 0) await ui.falar('Ancião', [Q.vizinho], true); else { const eu = [8, 7, 6, 5, 4, 3, 2, 1].map(lerSave).find(Boolean); await mostrarCodigo(linkDe(guardarComentario({ ...x, de: eu?.povo || '', para: D.marca })), { titulo: Q.entregue, guia: Q.mostrar, notas: ['O comentário vai dentro do código. Nada fica guardado na internet.'] }); }
  await dizer(Q.obrigado); await afastar(); fim();
}
function fim(volta) { controle(false); if (volta !== true) som.tambores(); ui.livre(c => { const a = el('button', daGaleria ? Q.sairGaleria : minha() ? Q.sair.replace('{n}', minha()) : Q.sairLista, 'cheio'), b = el('button', Q.rever, 'vazio'); a.onclick = sair; b.onclick = () => { som.toque(); ui.fecharPainel(); J.etapa = 'livre'; guiar(); controle(true); }; c.append(el('h2', 'Visita concluída!', 'certo'), el('p', nomear(['Vocês conheceram a civilização do {povo} e entenderam a decisão dela.'])[0])); if (temAlfabeto(D)) { if (leu) c.append(nomeEPalavra(D)); else { const n = el('div', null, 'nome-p'); n.append(texto(D, D.povo, 'grande')); if (temPalavra(D)) { const k = el('button', letras6.visita.acao, 'vazio'); k.onclick = async () => { som.toque(); ui.fecharPainel(); leu = await lerPalavra(D); fim(true); }; n.append(k); } c.append(n); } } if (temMoeda(D)) c.append(mostrarMoeda(D, 64)); if (D.licao) { const d = el('div', null, 'doc recado'); d.append(el('b', Q.ensina), el('p', `“${D.licao}”`)); if (licenca.opcoes[D.licenca]) d.append(el('p', licenca.opcoes[D.licenca][2] + '.', 'nota')); c.append(d); } c.append(a, b); }); }

M.aoQuadro = (dt, t) => { pedras.forEach((p, i) => { if (!vistas.has(i)) p.d.scale.setScalar(1 + .14 * Math.sin(t * 2.6 + i)); }); }; M.aoAbrirDiario = async () => { controle(false); await ui.livre(c => { const b = el('button', 'Voltar à visita', 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); controle(true); }; c.append(el('h2', 'Visita'), el('p', nomear([Q.abertura[0]])[0]), el('p', Q.nota.replace('{n}', vistas.size)), b); }); };
M.aoTocarObjetivo = () => { if (J.etapa === 'livre') return fim(); controle(false); ui.livre(c => { const a = el('button', 'Continuar a visita', 'cheio'), b = el('button', 'Sair da visita', 'vazio'); a.onclick = () => { som.toque(); ui.fecharPainel(); controle(true); }; b.onclick = sair; c.append(el('h2', $('#obj-t').textContent), el('p', $('#obj-n').textContent), a, b); }); };
async function comecar() {
  abrirSom(); $('#titulo').classList.add('sai'); J.etapa = 'abrindo'; await escuro(nomear(Q.abertura), () => { $('#titulo').hidden = true; porNaPraca(); J.camera = 'jogador'; aHora(.8); $('#povo').textContent = D.povo; }); J.etapa = 'chegada'; $('#hud').hidden = false; ui.passo(0); guiar(); controle(true); ui.aviso(toque ? 'Polegar esquerdo: andar. Polegar direito: olhar.' : 'W, A, S, D para andar. Arraste o mouse para olhar. E para agir.', 6000);
}
const cb = $('#comecar'), lista = $('#ver-jornadas'); $('#nova').hidden = true; cb.disabled = false; lista.textContent = daGaleria ? 'Voltar à galeria' : 'Ir para as jornadas'; lista.onclick = sair;
if (D) { montar(); porAcoes(); definirFogo(true); porNaPraca(); aHora(.62); $('#titulo .cap').textContent = nomear([Q.cap])[0]; cb.textContent = Q.inicio; cb.onclick = () => { cb.disabled = lista.disabled = true; comecar(); }; retratar('visita'); iniciarLaco(); }
else { $('#titulo .cap').textContent = Q.titulo; cb.textContent = 'Abrir as jornadas'; cb.onclick = sair; lista.hidden = true; camp.erguer('varzea', [], 'barro', () => {}); aHora(.62); iniciarLaco(); ui.livre(c => { const b = el('button', 'Entendi', 'cheio'); b.onclick = () => ui.fecharPainel(); c.append(el('h2', 'O código não abriu', 'tente'), el('p', irVisitar.ruim), b); }); }
window.jogo = { J, jog, ctl, camp, render, mundo, cam, cena, lente, altura, D, vistas, fixarCamera, aHora, mirante, folga, noChao, get pedras() { return pedras; }, quem, espera, voar, nivel: fixarNivel };   // para testes
