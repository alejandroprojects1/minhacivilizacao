// As visitas em 3D da Jornada 3: cada clima pede um jeito de viver.
// Em cada lugar há uma tarefa curta e uma pergunta sobre o porquê. Ninguém perde: quando o corpo pede, o grupo chama de volta.
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { PONTOS } from './climas.js';
import { climas3, paradas, comArtigo } from './conteudo3.js';
import { som, definirVento, definirFogo, definirChuva, definirPiso } from './som.js';
import { ui } from './interface.js';
import { M, espera, render, jog, J, ctl, acoes, mundo, olharPara, aproximar, afastar, dizer, olharPessoa, controle, premiar, escuro, voar, fotografar } from './motor.js';
import { costurar, preverClima, maiuscula } from './paineis3.js';

export function criarVisitas({ achar, climas, camp, insistir, lado, soltarLente, porJog, missao, voltar }) {
  const { $, el } = ui, ponto = (x, z, h = 0) => new T.Vector3(x, altura(x, z) + h, z), dist = ([x, z]) => Math.hypot(x - jog.x, z - jog.z);
  const medidor = el('span'), veu = el('div'); medidor.id = 'medidor'; medidor.hidden = true; medidor.append(el('b'), el('i')); $('#objetivo').append(medidor); veu.id = 'sentir'; veu.setAttribute('aria-hidden', 'true'); $('#hud').before(veu);
  let V = null, minhas = [];

  // ---------- o que o corpo sente: a barra e a cor em volta da tela
  const mostrar = () => { medidor.style.setProperty('--v', V.m.toFixed(3)); veu.style.opacity = Math.max(0, (V.m - .35) / .65).toFixed(3); };
  const sentir = (taxa, dt) => { V.m = Math.max(0, Math.min(1, V.m + taxa * dt)); mostrar(); if (V.m >= 1 && !V.chamando) { V.chamando = true; V.limite(); } };
  // o corpo chegou ao limite: volta a um lugar seguro, e a tarefa fica um pouco mais fácil
  async function chamarDeVolta(texto, [x, z], olhar) { controle(false); som.erro(); await escuro([], () => { porJog(x, z, ...olhar); V.m = .12; V.ajuda *= .72; mostrar(); }); V.chamando = false; controle(true); ui.aviso(texto, 5600); }
  const acao = a => { const o = { prior: true, ...a }; acoes.push(o); minhas.push(o); return o; }, tirar = o => { const i = acoes.indexOf(o); if (i >= 0) acoes.splice(i, 1); };
  const agirEm = ([x, z], r, texto) => new Promise(ok => { const a = acao({ x, z, r, texto, fazer: () => { tirar(a); controle(false); ok(); } }); });
  const guiar = ([x, z], nome, k = 1.5, h = 1.7) => { J.alvo = { x, z, h, nome }; camp.apontar({ x, z }, k); }, semGuia = () => { J.alvo = null; camp.apontar(null); };
  const olharAlvo = (v = 900) => J.alvo && olharPara(J.alvo.x, altura(J.alvo.x, J.alvo.z) + 1.3, J.alvo.z, v), foto = () => { const f = fotografar(480, 300, 58, []).imagem.toDataURL('image/jpeg', .72); V.foto = f; };
  const bater = () => [0, 230, 460].forEach(t => setTimeout(som.bater, t));

  const ROTEIRO = {
    async seco(c, q, Q) {
      const d = q.quando; await aproximar(); await dizer([...V.antes, ...q.fala]); const i = await ui.escolher(d.pergunta, d.opcoes.map(o => o[0]), { sobre: d.sobre }); ui.fecharPainel(); await dizer([d.opcoes[i][1]]); if (i) await escuro([], () => { c.sombrear('cedo'); soltarLente(); J.camera = 'jogador'; render.shadowMap.needsUpdate = true; }); else await afastar();
      let k = 1, texto = ''; const S = c.sombras, dizerPasso = t => { if (t !== texto) ui.objetivo(q.objetivo, texto = t, missao); }, seguir = () => { k <= 3 ? guiar(S[k], 'Sombra', 2.6) : guiar(Q.ler, 'Água', 1.7); dizerPasso(k <= 3 ? q.ande : q.cheguem); }; seguir(); await olharAlvo();
      V.limite = () => chamarDeVolta(q.limite, S[k - 1], [J.alvo.x, J.alvo.z]);
      V.passo = dt => { const fresco = S.some(s => dist(s) < 2.9) || dist(Q.agua) < 6.4, anda = Math.min(1, Math.hypot(jog.vx, jog.vz) / 3); sentir(fresco ? -.36 + .24 * anda : (i ? 1 / 13 : 1 / 5) * V.ajuda * (.5 + .5 * anda) * (ctl.correr ? 1.5 : 1), dt); if (k <= 3 && dist(S[k]) < 2.5) { k++; som.conta(); seguir(); } dizerPasso(fresco && V.m > .16 ? q.descanse : k <= 3 ? q.ande : q.cheguem); };
      controle(true); await agirEm(Q.ler, 5, q.acao); V.passo = null; semGuia(); ui.objetivo('');
      const [x, z] = Q.agua; lado(true); await voar(ponto(x - 4.6, z - 12.4, 7.2), ponto(x + .4, z + .6, .1), 1.7); await espera(300); foto(); await insistir(q.pergunta, { sobre: q.pergunta.sobre, certo: 'Isso mesmo!', errado: 'A paisagem conta outra coisa.' });
    },
    async umido(c, q, Q) {
      await aproximar(); await dizer([...V.antes, ...q.fala]); await afastar(); const falta = [0, 1, 2], seguir = () => { const n = [...falta].sort((a, b) => dist(Q.feixes[a]) - dist(Q.feixes[b]))[0]; guiar(Q.feixes[n], q.feixes[n][0]); ui.objetivo(q.objetivo, q.contagem.replace('{n}', 3 - falta.length), missao); }; seguir(); await olharAlvo(); controle(true);
      await new Promise(ok => Q.feixes.forEach(([x, z], n) => { const a = acao({ x, z, r: 3, texto: q.feixes[n][1], fazer: () => { tirar(a); falta.splice(falta.indexOf(n), 1); c.feixes[n].visible = false; render.shadowMap.needsUpdate = true; som.colher(); ui.aviso(q.feixes[n][2], 3200); falta.length ? seguir() : ok(); } }); }));
      const [x, z] = Q.obra, y = altura(x, z); guiar(Q.obra, 'Clareira', 2.4); ui.objetivo(q.obra, '', missao); await agirEm(Q.obra, 5, q.acao); semGuia(); ui.objetivo(''); lado(true); await voar(new T.Vector3(x + 5, y + 2.7, z + 6.2), new T.Vector3(x, y + 1.6, z), 1.2);
      for (const [n, p] of q.passos.entries()) { await insistir(p, { sobre: `O abrigo: ${n + 1} de ${q.passos.length}`, certo: 'Isso mesmo!', errado: p.errado, botao: n < 2 ? 'Próximo passo' : 'Terminar o abrigo', aoErrar: () => { if (!n) c.inundar(true); } }); c.inundar(false); c.fase(n + 1); render.shadowMap.needsUpdate = true; bater(); await espera(800); }
      foto(); som.acerto(); await espera(500); await insistir(q.pergunta, { sobre: q.pergunta.sobre, certo: 'Isso mesmo!', errado: 'A forma conta outra coisa.' });
    },
    async frio(c, q, Q, id) {
      const [longe, vento, calmo] = Q.lugares, fala = [...V.antes, ...(q.antes[id] || []), ...q.fala]; await aproximar(); await dizer(fala); await afastar(); guiar(vento, 'Vara'); ui.objetivo(q.objetivo, q.primeira, missao); await olharAlvo();
      V.limite = () => chamarDeVolta(q.limite, Q.inicio, [J.alvo.x, J.alvo.z]); V.passo = dt => { const calma = c.calma(jog.x, jog.z), fogo = Math.hypot(jog.x - M.fogo.x, jog.z - M.fogo.z) < 3.8; climas.vento(1 - calma); definirVento(1 - .85 * calma); sentir(fogo || calma > .6 ? -.22 : V.ajuda / 30, dt); };
      controle(true); await agirEm(vento, 3.2, q.acao); await olharPara(vento[0] + 1.3, altura(...vento) + 1.9, vento[1] + .8); await ui.falar('Caçador', q.venta);
      const outra = acao({ x: longe[0], z: longe[1], r: 3.2, texto: q.acao, fazer: () => { tirar(outra); som.erro(); ui.aviso(q.aindaVenta, 4200); } }); guiar(calmo, 'Pedra grande', 1.7); ui.objetivo(q.procure, q.procureN, missao); await olharAlvo(); controle(true); await agirEm(calmo, 3.4, q.acao); tirar(outra); semGuia(); ui.objetivo('');
      const [x, z] = calmo, y = altura(x, z); await olharPara(x + 1.4, y + 1.3, z, 700); await ui.falar('Ancião', q.calmo, true); V.passo = null; climas.vento(.25); definirVento(.45); await escuro([], () => { climas.por(0, x - 2.7, z + 2.7, x + 2, z + 5); climas.por(1, x + 2.9, z + 1.4, x + 2, z + 5); climas.por(2, x - 1.5, z + 4.6, x + 3, z + 5); climas.fogueira(x + .5, z + 3.7); c.tenda.visible = true; V.m = 0; mostrar(); lado(true); fixar(new T.Vector3(x + 5, y + 2.1, z + 8.8), new T.Vector3(x - .2, y + 1.15, z + 1.6)); render.shadowMap.needsUpdate = true; bater(); });
      await insistir(q.porta, { sobre: q.porta.sobre, certo: 'A tenda ficou quente.', errado: q.porta.errado, aoErrar: () => { definirVento(1.5); climas.vento(1); camp.fogueira.mostrar(false); definirFogo(false); } }); camp.fogueira.mostrar(true); definirFogo(true); climas.vento(.2); definirVento(.4); foto(); await insistir(q.pergunta, { sobre: q.pergunta.sobre, certo: 'Isso mesmo!', errado: 'Há outro motivo.' });
    },
    async neve(c, q, Q) {
      await aproximar(); await dizer([...V.antes, ...q.fala]); await afastar(); const fogo = () => Math.hypot(jog.x - M.fogo.x, jog.z - M.fogo.z) < 3.6; guiar(Q.estaca, 'Estaca'); ui.objetivo(q.objetivo, q.estaca, missao); await olharAlvo();
      // com o casaco aberto, ninguém vai longe
      await new Promise(ok => { V.limite = ok; V.passo = dt => { sentir(fogo() ? -.2 : 1 / 4.4, dt); if (dist(Q.estaca) < 2.6 && !V.chamando) { V.chamando = true; ok(); } }; controle(true); }); controle(false); V.passo = null; som.erro(); semGuia(); ui.objetivo('');
      await escuro([], () => { porJog(...Q.inicio, 0, 0); V.m = .3; mostrar(); }); V.chamando = false; await aproximar(); await dizer(q.gelou); await costurar(q.costura); V.m = 0; mostrar(); premiar('memoria', 1); await afastar();
      let k = 0; const seguir = () => guiar(Q.trilha[k], 'Rastros', 1.4); seguir(); ui.objetivo(q.siga, q.sigaN, missao); await olharAlvo(); V.limite = () => chamarDeVolta(q.limite, Q.inicio, [J.alvo.x, J.alvo.z]);
      await new Promise(ok => { V.passo = dt => { sentir(fogo() ? -.25 : V.ajuda / 45, dt); if (dist(Q.trilha[k]) < 2.9) { som.conta(); if (++k < Q.trilha.length) seguir(); else { V.passo = null; ok(); } } }; controle(true); }); controle(false); semGuia(); ui.objetivo('');
      const [x, z] = Q.alto, [a, b] = Q.manada, y = altura(x, z); climas.por(1, x + 2.1, z + 1.2, a, b); await voar(new T.Vector3(x - 1.2, y + 2, z - 2.4), new T.Vector3(a - 2, y + 2.4, b), 1.6); V.m = 0; mostrar(); c.limpar(); definirVento(.12); som.estrela(); await espera(1500); som.estrela(); await espera(2100); await ui.falar('Caçador', q.alto); foto(); lado(true); await insistir(q.pergunta, { sobre: q.pergunta.sobre, certo: 'Isso mesmo!', errado: 'A agulha conta outra coisa.' });
    }
  };
  const fixar = (p, a) => voar(p, a, .01);

  // ---------- entrar, viver o lugar e voltar para o mapa
  const recusou = new Set();   // o convite aparece uma vez para cada clima
  async function visitar(id, livre = false) {
    const tipo = climas3.de[id]; if (!tipo) return false; const q = climas3[tipo], Q = PONTOS[tipo];
    if (!livre) { if (J.visitas[tipo]) return J.visitas[tipo] === id; if (recusou.has(tipo)) return false; if (Object.keys(J.visitas).length) { const g = climas3.gostaria, i = await ui.escolher(g.pergunta.replace('{lugar}', maiuscula(comArtigo(id))), g.opcoes, { sobre: g.sobre }); ui.fecharPainel(); if (i) { recusou.add(tipo); return false; } } }
    // o palpite da dupla volta na primeira fala do ancião, com o porquê do clima
    const P = climas3.prever, palpite = livre ? null : await preverClima(J, id), abre = palpite ? [`${(palpite === tipo ? P.certo : P.errado).replace('{palpite}', P.dito[palpite]).replace('{clima}', P.dito[tipo])} ${P.porque[tipo]}`] : [];
    const antes = { etapa: J.etapa, fogo: M.fogo }; let c; semGuia(); soltarLente(); ui.objetivo(''); J.perto = false;
    await escuro([`${paradas[id].nome}, ${paradas[id].tempo}. ${q.abertura}`], () => {
      J.etapa = 'visita'; mundo.definirHora(J.hora = J.horaAlvo = .8); c = climas.entrar(tipo); V = { antes: abre, passo0: Math.floor(jog.passo), m: .08, ajuda: 1, passo: null, limite: null, chamando: false, foto: null }; M.fogo = { x: 1.5, z: 1.1 }; M.som = { semAgua: tipo === 'seco' || tipo === 'neve', hora: c.fogo ? 1.5 : .8 }; J.avisoRio = 1e15; definirFogo(!!c.fogo); definirVento({ frio: 1, neve: .8 }[tipo] || 0); definirChuva(tipo === 'umido' ? .9 : 0); definirPiso({ seco: 'areia', umido: 'lama', neve: 'neve' }[tipo] || 'terra');
      medidor.hidden = !q.medida; medidor.firstChild.textContent = q.medida || ''; veu.className = medidor.className = c.fogo ? 'gelado' : 'quente'; mostrar(); porJog(...Q.inicio, 0, 0); J.camera = 'jogador'; render.shadowMap.needsUpdate = true;
      c.turma.forEach((g, i) => { const n = g.userData.nome; acao({ get x() { return g.position.x; }, get z() { return g.position.z; }, r: 2.7, prior: false, texto: i ? 'Conversar' : 'Falar com o ancião', fazer: async () => { controle(false); if (i) { await olharPessoa(g); await ui.falar(n, [q.outros[n]]); } else { await aproximar(); await dizer([q.dica]); await afastar(); } controle(true); } }); });
    });
    await ROTEIRO[tipo](c, q, Q, id); V.passo = null; lado(false); som.acerto(); achar(q.carta); premiar('territorio', 2);
    await escuro([], () => { minhas.forEach(tirar); minhas = []; J.etapa = antes.etapa; climas.sair(); M.fogo = antes.fogo; M.som = null; J.avisoRio = 0; medidor.hidden = true; veu.style.opacity = 0; definirFogo(false); definirVento(0); definirChuva(0); definirPiso('terra'); soltarLente(); J.perto = false; voltar(); render.shadowMap.needsUpdate = true; });
    if (!livre) { J.visitas[tipo] = id; J.fotos[id] = V.foto; } V = null; return true;
  }
  return { visitar, quadro(dt) { if (!V) return; const n = Math.floor(jog.passo); if (n !== V.passo0) { V.passo0 = n; climas.pisar(jog.x, jog.z, jog.yaw + Math.PI); } if (V.passo && ctl.ativo) V.passo(dt); } };
}
