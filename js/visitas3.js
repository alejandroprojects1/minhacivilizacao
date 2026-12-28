// As visitas em 3D da Jornada 3: cada clima pede um jeito de viver.
// Em cada lugar há uma tarefa curta, e a paisagem conta um porquê. As falas tocam enquanto a dupla anda. Ninguém perde: quando o corpo pede, o grupo chama de volta.
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { PONTOS } from './climas.js';
import { climas3, paradas, comArtigo } from './conteudo3.js';
import { som, definirVento, definirFogo, definirChuva, definirPiso } from './som.js';
import { ui } from './interface.js';
import { M, espera, render, jog, J, ctl, acoes, mundo, olharPara, controle, premiar, escuro, voar, fotografar } from './motor.js';
import { costurar, preverClima, maiuscula } from './paineis3.js';
import { animar, bandeja, acharNaCena, tocarTodos } from './nacena.js';

const traco = d => `<svg viewBox="0 0 60 50" aria-hidden="true" fill="none" stroke="#fdf1da" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`, chuva = '<path d="M14 4l-3 7M30 3l-3 7M46 4l-3 7" stroke="#8fc7d8"/>', agua = '<path d="M4 46q7-5 13 0t13 0 13 0 13 0" stroke="#8fc7d8"/>';
const DESENHO = {
  alto: traco('<circle cx="30" cy="15" r="8" fill="#f3b65c" stroke="#f3b65c"/><path d="M30 1v2M30 27v3M16 15h-3M47 15h-3M20 5l2 2M40 5l-2 2M20 25l2-2M40 25l-2-2" stroke="#f3b65c"/><path d="M6 43h48"/>'), baixo: traco('<path d="M18 34a12 12 0 0 1 24 0z" fill="#d8672c" stroke="#d8672c"/><path d="M30 10v5M12 18l4 3M48 18l-4 3" stroke="#d8672c"/><path d="M6 36h48M14 43h32"/>'),
  chao: traco(`${agua}<path d="M10 20L30 8l20 12M15 20v22M45 20v22M13 42h34"/>`), noalto: traco(`${agua}<path d="M10 16L30 4l20 12M15 16v16M45 16v16M12 32h36M19 32v12M41 32v12"/>`),
  inclinado: traco(`${chuva}<path d="M8 34L30 15l22 19M15 34v11M45 34v11"/>`), reto: traco(`${chuva}<path d="M8 21h44M15 21v24M45 21v24"/><path d="M14 16q8 4 16 0t16 0" stroke="#8fc7d8"/>`),
  fechado: traco('<path d="M8 20L30 6l22 14"/><path d="M14 20h32v24H14z" fill="#8a5630"/><path d="M22 20v24M30 20v24M38 20v24"/>'), aberto: traco(`<path d="M8 20L30 6l22 14M16 20v24M44 20v24M13 44h34"/><path d="M4 30h38M10 37h42" stroke="#8fc7d8"/>`)
};

export function criarVisitas({ achar, climas, camp, contar, soltarLente, porJog, missao, voltar }) {
  const { $, el } = ui, ponto = (x, z, h = 0) => new T.Vector3(x, altura(x, z) + h, z), dist = ([x, z]) => Math.hypot(x - jog.x, z - jog.z);
  const medidor = el('span'), veu = el('div'); medidor.id = 'medidor'; medidor.hidden = true; medidor.append(el('b'), el('i')); $('#objetivo').append(medidor); veu.id = 'sentir'; veu.setAttribute('aria-hidden', 'true'); $('#hud').before(veu);
  let V = null, minhas = [];

  // ---------- o que o corpo sente: a barra e a cor em volta da tela
  const mostrar = () => { medidor.style.setProperty('--v', V.m.toFixed(3)); veu.style.opacity = Math.max(0, (V.m - .35) / .65).toFixed(3); };
  const sentir = (taxa, dt) => { V.m = Math.max(0, Math.min(1, V.m + taxa * dt)); mostrar(); if (V.m >= 1 && !V.chamando) { V.chamando = true; V.limite(); } };
  // o corpo chegou ao limite: volta a um lugar seguro, e a tarefa fica um pouco mais fácil
  async function chamarDeVolta(texto, [x, z], olhar) { controle(false); som.erro(); await escuro([], () => { porJog(x, z, ...olhar); V.m = .12; V.ajuda *= .72; mostrar(); }); V.chamando = false; controle(true); contar(texto); }
  const acao = a => { const o = { prior: true, ...a }; acoes.push(o); minhas.push(o); return o; }, tirar = o => { const i = acoes.indexOf(o); if (i >= 0) acoes.splice(i, 1); };
  const agirEm = ([x, z], r, texto) => new Promise(ok => { const a = acao({ x, z, r, texto, fazer: () => { tirar(a); controle(false); ok(); } }); });
  const guiar = ([x, z], nome, k = 1.5, h = 1.7) => { J.alvo = { x, z, h, nome }; camp.apontar({ x, z }, k); }, semGuia = () => { J.alvo = null; camp.apontar(null); };
  const olharAlvo = (v = 900) => J.alvo && olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.3, J.alvo.z, v), foto = () => { const f = fotografar(480, 300, 58, []).imagem.toDataURL('image/jpeg', .72); V.foto = f; };
  const bater = () => [0, 230, 460].forEach(t => setTimeout(som.bater, t));

  // uma escolha com desenhos, sem painel. Sem "certa", as duas opções valem
  const optar = (itens, texto, certa = null, aoErrar = null) => new Promise(ok => bandeja(itens, async (id, R) => { if (certa !== null && id !== certa) { som.erro(); R.errar(id); R.travar(true); await aoErrar?.(); R.travar(false); return; } som.acerto(); R.usar(id); R.travar(true); setTimeout(() => { R.fim(); ok(id); }, 450); }, { texto }));
  const cenaLivre = () => { semGuia(); ui.objetivo(''); ui.calarLegenda(); document.body.classList.add('agindo'); soltarLente(); };

  const ROTEIRO = {
    async seco(c, q, Q) {
      document.body.classList.add('agindo'); contar(q.fala); const quando = await optar(q.quando.map(o => ({ id: o.id, nome: o.nome, icone: DESENHO[o.id] })), ''), i = quando === 'baixo'; ui.calarLegenda(); document.body.classList.remove('agindo'); if (i) await escuro([], () => { c.sombrear('cedo'); soltarLente(); J.camera = 'jogador'; render.shadowMap.needsUpdate = true; });
      let k = 1, texto = ''; const S = c.sombras, dizerPasso = t => { if (t !== texto) ui.objetivo(q.objetivo, texto = t, missao); }, seguir = () => { k <= 3 ? guiar(S[k], 'Sombra', 2.6) : guiar(Q.ler, 'Água', 1.7); dizerPasso(k <= 3 ? q.ande : q.cheguem); }; seguir(); contar(q.quando[i ? 1 : 0].diz); await olharAlvo();
      V.limite = () => chamarDeVolta(q.limite, S[k - 1], [J.alvo.x, J.alvo.z]);
      V.passo = dt => { const fresco = S.some(s => dist(s) < 2.9) || dist(Q.agua) < 6.4, anda = Math.min(1, Math.hypot(jog.vx, jog.vz) / 3); sentir(fresco ? -.36 + .24 * anda : (i ? 1 / 13 : 1 / 5) * V.ajuda * (.5 + .5 * anda) * (ctl.correr ? 1.5 : 1), dt); if (k <= 3 && dist(S[k]) < 2.5) { k++; som.conta(); seguir(); } dizerPasso(fresco && V.m > .16 ? q.descanse : k <= 3 ? q.ande : q.cheguem); };
      controle(true); await agirEm(Q.ler, 5, q.acao); V.passo = null; cenaLivre();
      // as margens antigas, uma dentro da outra: a de fora é a mais velha. Cada toque enche o lago até aquela faixa
      const [x, z] = Q.agua, R = [4.9, 6.6, 8.5]; let ate = 3.9; const encher = (r, ms) => { const de = ate; ate = r; return animar(ms, t => c.encher(de + (r - de) * t)); };
      await voar(innerWidth < innerHeight ? ponto(x - 4.4, z - 17, 11) : ponto(x - 4, z - 12.6, 7.4), ponto(x + .2, z - .6, .1), 1.7); await espera(300); foto(); contar(q.faixas); await acharNaCena([-1.1, -.42, -2.05].map((a, n) => { const r = R[n] * (1 + .05 * Math.sin(a * 3 + 1) + .025 * Math.sin(a * 7)), X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; return { id: 'f' + n, p: [X, altura(X, Z) + .1, Z], rotulo: q.nomes[n], certo: n === 2, diz: q.anel[n] }; }), t => { const n = q.anel.indexOf(t); som.agua(); return Promise.all([contar(t), encher(R[n], 1500).then(() => n < 2 && espera(700).then(() => encher(3.9, 900)))]); }); await Promise.all([contar(q.fim), encher(3.9, 3200)]);
    },
    async umido(c, q, Q) {
      const falta = [0, 1, 2], seguir = () => { const n = [...falta].sort((a, b) => dist(Q.feixes[a]) - dist(Q.feixes[b]))[0]; guiar(Q.feixes[n], q.feixes[n][0]); ui.objetivo(q.objetivo, q.contagem.replace('{n}', 3 - falta.length), missao); }; seguir(); contar(q.fala); await olharAlvo(); controle(true);
      await new Promise(ok => Q.feixes.forEach(([x, z], n) => { const a = acao({ x, z, r: 3, texto: q.feixes[n][1], fazer: () => { tirar(a); falta.splice(falta.indexOf(n), 1); c.feixes[n].visible = false; render.shadowMap.needsUpdate = true; som.colher(); contar(q.feixes[n][2]); falta.length ? seguir() : ok(); } }); }));
      const [x, z] = Q.obra, y = altura(x, z); guiar(Q.obra, 'Clareira', 2.4); ui.objetivo(q.obra, '', missao); await agirEm(Q.obra, 5, q.acao); cenaLivre(); await voar(new T.Vector3(x + 5, y + 2.7, z + 6.2), new T.Vector3(x, y + 1, z), 1.2);
      for (const [n, p] of q.passos.entries()) { contar(p.pedir); await optar(p.opcoes.map(([nome, id]) => ({ id, nome, icone: DESENHO[id === 'alto' ? 'noalto' : id] })), '', p.opcoes[p.certa][1], () => { if (!n) c.inundar(true); return contar(p.errou); }); c.inundar(false); c.fase(n + 1); render.shadowMap.needsUpdate = true; bater(); await contar(p.ok); }
      foto(); som.acerto(); await contar(q.fim);
    },
    async frio(c, q, Q, id) {
      const [longe, vento, calmo] = Q.lugares; guiar(vento, 'Vara'); ui.objetivo(q.objetivo, q.primeira, missao); contar(q.fala); await olharAlvo();
      V.limite = () => chamarDeVolta(q.limite, Q.inicio, [J.alvo.x, J.alvo.z]); V.passo = dt => { const calma = c.calma(jog.x, jog.z), fogo = Math.hypot(jog.x - M.fogo.x, jog.z - M.fogo.z) < 3.8; climas.vento(1 - calma); definirVento(1 - .85 * calma); sentir(fogo || calma > .6 ? -.22 : V.ajuda / 30, dt); };
      controle(true); await agirEm(vento, 3.2, q.acao); const voa = contar(q.venta, 'Caçador'); await olharPara(vento[0] + 1.3, altura(...vento) + 1.9, vento[1] + .8); await voa;
      const outra = acao({ x: longe[0], z: longe[1], r: 3.2, texto: q.acao, fazer: () => { tirar(outra); som.erro(); contar(q.aindaVenta, 'Caçador'); } }); guiar(calmo, 'Pedra grande', 1.7); ui.objetivo(q.procure, q.procureN, missao); await olharAlvo(); controle(true); await agirEm(calmo, 3.4, q.acao); tirar(outra); cenaLivre();
      const [x, z] = calmo, y = altura(x, z); olharPara(x + 1.4, y + 1.3, z, 700); await contar(q.calmo); V.passo = null; climas.vento(.25); definirVento(.45); await escuro([], () => { climas.por(0, x - 2.7, z + 2.7, x + 2, z + 5); climas.por(1, x + 2.9, z + 1.4, x + 2, z + 5); climas.por(2, x - 1.5, z + 4.6, x + 3, z + 5); climas.fogueira(x + .5, z + 3.7); c.tenda.visible = c.manada.visible = true; V.m = 0; mostrar(); fixar(new T.Vector3(x + 7.6, y + 3.1, z + 3.4), new T.Vector3(x, y + .9, z + .4)); render.shadowMap.needsUpdate = true; bater(); });
      // a porta: do lado da pedra, o vento entra; do outro, o fogo aquece
      contar(q.porta.pedir); await acharNaCena([[-2.3, 0], [2, 1]].map(([d, certo]) => ({ id: 'p' + certo, p: [x, y + 1.1, z + d], rotulo: q.porta.lados[certo], certo: !!certo, diz: certo ? q.porta.ok : q.porta.errou })), t => { const errou = t === q.porta.errou; definirVento(errou ? 1.5 : .4); climas.vento(errou ? 1 : .2); camp.fogueira.mostrar(!errou); definirFogo(!errou); return contar(t); }); foto();
      const [a, b] = [-8.6, 9.6]; climas.por(1, x + 2.6, z + 5.6, x + .5, z + 3.7); await voar(new T.Vector3(x + 4.6, y + 2.7, z + .2), new T.Vector3(x - 6, y + .3, z + 9), 1.6); contar(q.viver); await tocarTodos([['manada', [a, altura(a, b) + 1.4, b]], ['fogo', [x + .5, altura(x + .5, z + 3.7) + .5, z + 3.7]], ['roupa', [x - 2.7, altura(x - 2.7, z + 2.7) + 1.2, z + 2.7]]].map(([id, p]) => ({ id, p, rotulo: q.ajuda[id][0] })), id => { contar(q.ajuda[id][1]); }); await contar(q.fim);
    },
    async neve(c, q, Q) {
      const fogo = () => Math.hypot(jog.x - M.fogo.x, jog.z - M.fogo.z) < 3.6; guiar(Q.estaca, 'Estaca'); ui.objetivo(q.objetivo, q.estaca, missao); contar(q.fala); await olharAlvo();
      // com o casaco aberto, ninguém vai longe
      await new Promise(ok => { V.limite = ok; V.passo = dt => { sentir(fogo() ? -.2 : 1 / 4.4, dt); if (dist(Q.estaca) < 2.6 && !V.chamando) { V.chamando = true; ok(); } }; controle(true); }); controle(false); V.passo = null; som.erro(); semGuia(); ui.objetivo('');
      await escuro([], () => { porJog(...Q.inicio, 0, 0); V.m = .3; mostrar(); }); V.chamando = false; await contar(q.gelou); await costurar(q.costura); V.m = 0; mostrar(); premiar('memoria', 1);
      let k = 0; const seguir = () => guiar(Q.trilha[k], 'Rastros', 1.4); seguir(); ui.objetivo(q.siga, q.sigaN, missao); await olharAlvo(); V.limite = () => chamarDeVolta(q.limite, Q.inicio, [J.alvo.x, J.alvo.z]);
      await new Promise(ok => { V.passo = dt => { sentir(fogo() ? -.25 : V.ajuda / 45, dt); if (dist(Q.trilha[k]) < 2.9) { som.conta(); if (++k < Q.trilha.length) seguir(); else { V.passo = null; ok(); } } }; controle(true); }); controle(false); cenaLivre();
      const [x, z] = Q.alto, [a, b] = Q.manada, D = Math.hypot(a - x, b - z), u = (a - x) / D, w = (b - z) / D, X = a - u * 19, Z = b - w * 19, y = altura(X, Z); climas.por(1, X + u * 4.6 + w * 2.6, Z + w * 4.6 - u * 2.6, a, b); await voar(new T.Vector3(X, y + 2.3, Z), new T.Vector3(a - 1, y + 1.7, b), 2); V.m = 0; mostrar(); c.limpar(); definirVento(.12); som.estrela(); await espera(1200); foto();
      contar(q.alto, 'Caçador'); await tocarTodos([['carne', -4, -5], ['pele', 6, 1], ['osso', -3, 9]].map(([id, u, v]) => ({ id, p: [a + u, altura(a + u, b + v) + (id === 'osso' ? 2 : .9), b + v], rotulo: q.dao[id][0] })), id => { contar(q.dao[id][1], 'Caçador'); }); await contar(q.fim);
    }
  };
  const fixar = (p, a) => voar(p, a, .01);

  // ---------- entrar, viver o lugar e voltar para o mapa
  const recusou = new Set();   // o convite aparece uma vez para cada clima
  async function visitar(id, livre = false) {
    const tipo = climas3.de[id]; if (!tipo) return false; const q = climas3[tipo], Q = PONTOS[tipo];
    if (!livre) { if (J.visitas[tipo]) return J.visitas[tipo] === id; if (recusou.has(tipo)) return false; if (Object.keys(J.visitas).length) { const g = climas3.gostaria, i = await ui.escolher(g.pergunta.replace('{lugar}', maiuscula(comArtigo(id))), g.opcoes, { sobre: g.sobre }); ui.fecharPainel(); if (i) { recusou.add(tipo); return false; } } }
    if (!livre) await preverClima(J, id);
    const antes = { etapa: J.etapa, fogo: M.fogo }; let c; semGuia(); soltarLente(); ui.objetivo(''); J.perto = false;
    await escuro([`${paradas[id].nome}, ${paradas[id].tempo}. ${q.abertura}`], () => {
      J.etapa = 'visita'; mundo.definirHora(J.hora = J.horaAlvo = .8); c = climas.entrar(tipo); V = { passo0: Math.floor(jog.passo), m: .08, ajuda: 1, passo: null, limite: null, chamando: false, foto: null }; M.fogo = { x: 1.5, z: 1.1 }; M.som = { semAgua: tipo === 'seco' || tipo === 'neve', hora: c.fogo ? 1.5 : .8 }; J.avisoRio = 1e15; definirFogo(!!c.fogo); definirVento({ frio: 1, neve: .8 }[tipo] || 0); definirChuva(tipo === 'umido' ? .9 : 0); definirPiso({ seco: 'areia', umido: 'lama', neve: 'neve' }[tipo] || 'terra');
      medidor.hidden = !q.medida; medidor.firstChild.textContent = q.medida || ''; veu.className = medidor.className = c.fogo ? 'gelado' : 'quente'; mostrar(); porJog(...Q.inicio, 0, 0); J.camera = 'jogador'; render.shadowMap.needsUpdate = true;
      c.turma.forEach((g, i) => { const n = g.userData.nome; acao({ get x() { return g.position.x; }, get z() { return g.position.z; }, r: 2.7, prior: false, texto: i ? 'Conversar' : 'Falar com o ancião', fazer: () => { J.conversa = g; contar(i ? q.outros[n] : q.dica, i ? n : 'Ancião').then(() => { if (J.conversa === g) J.conversa = null; }); } }); });
    });
    await ROTEIRO[tipo](c, q, Q, id); V.passo = null; ui.calarLegenda(); document.body.classList.remove('agindo'); som.acerto(); achar(q.carta); premiar('territorio', 2);
    await escuro([], () => { minhas.forEach(tirar); minhas = []; J.etapa = antes.etapa; climas.sair(); M.fogo = antes.fogo; M.som = null; J.avisoRio = 0; medidor.hidden = true; veu.style.opacity = 0; definirFogo(false); definirVento(0); definirChuva(0); definirPiso('terra'); soltarLente(); J.perto = false; voltar(); render.shadowMap.needsUpdate = true; });
    if (!livre) { J.visitas[tipo] = id; J.fotos[id] = V.foto; } V = null; return true;
  }
  return { visitar, quadro(dt) { if (!V) return; const n = Math.floor(jog.passo); if (n !== V.passo0) { V.passo0 = n; climas.pisar(jog.x, jog.z, jog.yaw + Math.PI); } if (V.passo && ctl.ativo) V.passo(dt); } };
}
