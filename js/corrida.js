// Corrida do Conhecimento: fora das jornadas, a pessoa corre de um leão, desvia dos obstáculos e chega ao acampamento.
// Nesta etapa existe só a corrida. As três raias já estão prontas para virar as três respostas de cada pergunta.
import * as T from '../vendor/three.min.js';
import { ui } from './interface.js';
import { trilha, abrirTrilha } from './trilha.js';
import { iniciarSom, pausarSom, ligarSom, som, ambiente, definirPiso } from './som.js';
import { abrirJornada } from './qual.js';
import { sortearPercurso, porContas, velocidade, paisagemEm, PAISAGENS, LARGURA, CHEGADA, FUNDO } from './percurso.js';
import { criarCorredor } from './corredor.js';
import { criarLeao } from './leao.js';
import { criarPista, chaoEm, curvar } from './pista.js';
import { criarManada } from './manada.js';
import { carga } from './pecas.js';

const { $, el } = ui, toque = matchMedia('(pointer: coarse)').matches; document.body.classList.toggle('toque', toque); document.body.classList.add('corrida'); document.title = 'Corrida do Conhecimento: Minha Civilização';
const mix = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), suave = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); }, aos = (dt, k) => 1 - Math.exp(-dt * k);

// ---------- o que fica guardado no aparelho: só números, sem nomes
const CHAVE = 'minha-civilizacao-corrida', guardado = (() => { try { const s = JSON.parse(localStorage.getItem(CHAVE)); return s && s.v === 1 ? s : null; } catch { return null; } })() || { v: 1, aprendeu: false, melhor: 0, corridas: 0 }, guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(guardado)); } catch {} };

// ---------- textos
const LUGARES = ['Savana', 'Beira do rio', 'Terra de areia'], ATE = ['da savana', 'da beira do rio', 'da terra de areia'];
const NOME = { pedra: 'Pedra', cupim: 'Cupinzeiro', tronco: 'Tronco caído', espinho: 'Espinhos', riacho: 'Riacho', galho: 'Galho baixo', bicho: 'Manada' }, MANADA = { zebra: 'Manada de zebras', gnu: 'Manada de gnus', orix: 'Manada de órix' };
let teclado = !toque; const GESTO = { esquerda: ['deslize o dedo para a esquerda', 'aperte a seta para a esquerda'], direita: ['deslize o dedo para a direita', 'aperte a seta para a direita'], lado: ['deslize o dedo para o lado', 'use as setas para os lados'], pular: ['deslize o dedo para cima e pule', 'aperte a seta para cima e pule'], abaixar: ['deslize o dedo para baixo e se abaixe', 'aperte a seta para baixo e se abaixe'], brecha: ['siga as contas e passe pela brecha', 'siga as contas e passe pela brecha'] }, gesto = g => GESTO[g][teclado ? 1 : 0], maiuscula = s => s[0].toUpperCase() + s.slice(1);
const CURTO = { lado: ['deslize para o lado', 'use as setas'], pular: ['deslize para cima', 'seta para cima'], abaixar: ['deslize para baixo', 'seta para baixo'], brecha: ['siga as contas', 'siga as contas'] };   // durante a corrida, só o essencial
const FATOS = ['O domínio do fogo ajudou os primeiros grupos humanos a afastar animais, a se aquecer e a cozinhar.', 'As manadas mudam de lugar em busca de água e capim novo. Os grupos nômades também viajavam atrás de água e alimento.'];   // na chegada, um de cada vez
const SETA = { esquerda: 180, direita: 0, pular: -90, abaixar: 90 };

// ---------- gráficos
let render; try { render = new T.WebGLRenderer({ canvas: $('#cena'), antialias: true, powerPreference: 'high-performance' }); render.shadowMap.type = T.PCFShadowMap; render.toneMapping = T.ACESFilmicToneMapping; render.toneMappingExposure = 1; } catch { $('#titulo').hidden = true; $('#sem3d').hidden = false; throw new Error('WebGL indisponível'); }
$('#cena').setAttribute('aria-label', 'Cenário 3D da corrida'); render.shadowMap.enabled = true;
{ const b = $('#comecar'); $('#titulo .cap').textContent = 'Fuja do leão, desvie dos obstáculos e chegue ao acampamento.'; b.disabled = true; carga.aviso = v => { b.textContent = `Preparando a savana: ${Math.min(99, Math.round(v * 100))}%`; }; carga.aviso(0); }
const cena = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, .1, 420);
const [pista, corredor, leao] = await Promise.all([criarPista(cena, { leve: toque }), criarCorredor({ leve: toque, dobrar: curvar }), criarLeao({ leve: toque, dobrar: curvar })]); carga.aviso = null; pista.sol.castShadow = true;
leao.corpo.scale.setScalar(1.12); cena.add(corredor.corpo, leao.corpo); for (const o of [corredor.corpo, leao.corpo]) o.traverse(m => { m.frustumCulled = false; });
const sombraP = pista.manchaDe(1.05, 1.05), sombraL = pista.manchaDe(1.3, 2.9);
const gente = [];   // quem espera no acampamento chega depois, para a corrida abrir mais depressa
const niveis = toque ? [[1.6, 1], [1.25, 1], [1, 1], [1, 0], [.8, 0], [.65, 0]] : [[2, 1], [1.5, 1], [1.1, 1], [1, 0], [.8, 0]]; let nivel = toque ? 1 : 0, medir = true, soma = 0, quadros = 0, anterior = 0;
function tamanho() { const w = innerWidth, h = innerHeight; render.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
function aplicarNivel() { const [px, s] = niveis[nivel]; render.setPixelRatio(Math.min(devicePixelRatio, px)); pista.relevo.value = nivel < niveis.length - 2 ? 1 : 0; if (render.shadowMap.enabled !== !!s) { render.shadowMap.enabled = !!s; pista.sol.castShadow = !!s; cena.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } tamanho(); }
aplicarNivel(); addEventListener('resize', tamanho);

// ---------- estado da corrida
const C = { etapa: 'titulo', t: 0, d: 0, x: 0, y: 0, vy: 0, raia: 1, baixo: 0, querPular: 0, querBaixar: false, inv: 0, tonto: 0, vel: 0, embalo: 0, gap: 12, perto: 0, xLeao: 0, contas: 0, naPassagem: 0, manadas: 0, folga: 0, naManada: 0, tropecos: 0, seguidas: 0, semConta: 0, ritmo: 1, partida: 0, lugar: 0, treino: null, treinar: false, pausa: false, tremer: 0, vezes: 0, suave: matchMedia('(prefers-reduced-motion: reduce)').matches, som: true };
const ABAIXADO = .76, GRAVIDADE = 23.4, IMPULSO = 7.95, ALTO = { tronco: .42, espinho: .5, riacho: .06 };

// ---------- painel da corrida
const hud = el('div', null, 'c-hud'); hud.hidden = true; hud.innerHTML = `<div class="c-perigo"></div><div class="c-topo"><div class="c-trilha" role="img" aria-label="Distância até o acampamento"><i class="c-linha"></i><i class="c-linha c-feito"></i><b style="left:41%"></b><b style="left:67%"></b>
  <svg class="c-leao" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 1l4 3 5-1 1 5 5 3-2 5 2 5-5 2-1 5-5-1-4 4-4-4-5 1-1-5-5-2 2-5-2-5 5-3 1-5 5 1z" fill="#8f4f22"/><circle cx="16" cy="16.5" r="8.6" fill="#e2a55c"/><path d="M12.6 15h.01M19.4 15h.01" stroke="#2a1610" stroke-width="2.8" stroke-linecap="round"/><path d="M14 18.6h4l-2 2zM16 20.6v1.6M13 22.6c1 1 2.4 1 3-.3.6 1.3 2 1.3 3 .3" fill="#2a1610" stroke="#2a1610" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <svg class="c-gente" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#f3b65c"/><circle cx="18.4" cy="8.4" r="3.1" fill="#2a0e10"/><path d="M17 12.6l-3.2 6.2 4.4 2.6-1.4 5.6M13.8 18.8l-2 3.4-4.6.6M16.6 13.2l-4.8.6-1.9 3.6M17.4 13.4l3.2 3.6 3.6-.6" fill="none" stroke="#2a0e10" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <svg class="c-fogo" viewBox="0 0 32 32" aria-hidden="true"><path d="M17 2c1 6 8 9 8 17a9 9 0 0 1-18 0c0-4 2-6 3-9 2 1 3 3 3 5 2-3 4-7 4-13z" fill="#ff8a3a"/><path d="M16.4 14c.6 3.6 4 5 4 8.6a4.6 4.6 0 0 1-9.2 0c0-3 3.6-4.4 5.2-8.6z" fill="#ffdf8a"/></svg></div>
  <div class="ponto c-contas" aria-live="off"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12c2.6 3 3.6 6 3.6 9S20.6 18 18 21H6c-2.6-3-3.6-6-3.6-9S3.4 6 6 3z" fill="#e2982f"/><path d="M2.7 14l3.7-4.6 3.7 4.6 3.7-4.6 3.7 4.6 3.7-4.6" fill="none" stroke="#7a2413" stroke-width="2"/><path d="M4.3 6.5h15.4M4.3 17.7h15.4" stroke="#fdf1da" stroke-width="1.7"/></svg><b>0</b></div><button class="icone c-pausa" aria-label="Pausa e ajustes"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button></div>
  <div class="c-dica" role="status" hidden><svg viewBox="0 0 80 80" aria-hidden="true"><g><path d="M14 40h44M44 24l16 16-16 16" fill="none" stroke="#2a0e10" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b></b></div><div class="c-aviso" role="status"></div><div class="c-lugar" aria-hidden="true"></div>`; document.body.append(hud);
const h = q => hud.querySelector(q), H = { feito: h('.c-feito'), leao: h('.c-leao'), gente: h('.c-gente'), contas: h('.c-contas b'), perigo: h('.c-perigo'), dica: h('.c-dica'), aviso: h('.c-aviso'), lugar: h('.c-lugar') };
let ra, rl; const avisar = (t, ms = 2300) => { H.aviso.textContent = t; H.aviso.classList.add('on'); clearTimeout(ra); ra = setTimeout(() => H.aviso.classList.remove('on'), ms); }, calar = () => H.aviso.classList.remove('on');
const anunciar = t => { H.lugar.textContent = t; H.lugar.classList.add('on'); clearTimeout(rl); rl = setTimeout(() => H.lugar.classList.remove('on'), 2200); };
const dica = g => { H.dica.hidden = !g; if (!g) return; H.dica.querySelector('g').style.transform = `rotate(${SETA[g]}deg)`; H.dica.className = `c-dica ${g}`; H.dica.querySelector('b').textContent = maiuscula(gesto(g)); };
function mostrar() {
  const p = lim(C.d / CHEGADA), q = (15 + p * 78).toFixed(1), l = Math.round(20 + lim(C.gap / 11) * 24); if (H.q !== q) { H.q = q; H.feito.style.width = `calc(${q}% - 14px)`; H.gente.style.left = q + '%'; } if (H.l !== l + q) { H.l = l + q; H.leao.style.left = `max(17px, calc(${q}% - ${l}px))`; } H.leao.classList.toggle('perto', C.perto > 0); H.perigo.style.opacity = C.etapa === 'correndo' && C.perto > 0 ? lim(C.perto / 1.5) * (C.suave ? .8 : .72 + .28 * Math.sin(C.t * 9)) : 0; if (H.contas.textContent !== String(C.contas)) H.contas.textContent = C.contas;
}

// ---------- movimentos
function agir(g) {
  if (C.etapa !== 'correndo' || C.pausa || C.treino && C.ritmo < .5 && g !== C.treino) return;
  if (g === 'esquerda' || g === 'direita') { const n = lim(C.raia + (g === 'direita' ? 1 : -1), 0, 2); if (n !== C.raia) { C.raia = n; som.deslize(); } }
  else if (g === 'pular') { if (C.y <= .001) pular(); else C.querPular = .2; }
  else if (C.y > .001) { C.vy = Math.min(C.vy, -13); C.querBaixar = true; } else baixar();
}
function pular() { C.tonto = 0; C.vy = IMPULSO; C.y = .002; C.baixo = 0; C.querPular = 0; C.querBaixar = false; som.pulo(); pista.soltar(C.x, .05, -C.d, 3, piso(), C.vel); }
function baixar() { C.tonto = 0; C.baixo = ABAIXADO; C.querBaixar = false; som.agachar(); }
const piso = () => paisagemEm(C.d) === 2 ? 'areia' : 'terra';

// toque: o gesto vale assim que o dedo anda um pouco, e um só dedo pode fazer vários gestos seguidos
{
  const tela = $('#cena'); let p = null; const LIMIAR = 22;
  tela.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') teclado = false; try { tela.setPointerCapture(e.pointerId); } catch {} p = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), ultimo: '' }; });
  tela.addEventListener('pointermove', e => { if (p?.id !== e.pointerId) return; const dx = e.clientX - p.x, dy = e.clientY - p.y, ax = Math.abs(dx), ay = Math.abs(dy); if (Math.max(ax, ay) < LIMIAR) return; const g = ax > ay ? dx > 0 ? 'direita' : 'esquerda' : dy > 0 ? 'abaixar' : 'pular'; if (g === p.ultimo && Math.max(ax, ay) < 95) return; p.x = e.clientX; p.y = e.clientY; p.ultimo = g; agir(g); });
  // um toque simples também serve: nos lados, muda de raia; no meio, pula em cima e escorrega embaixo
  const fim = e => { if (p?.id !== e.pointerId) return; if (!p.ultimo && e.type === 'pointerup' && performance.now() - p.t < 260) { const u = p.x0 / innerWidth, v = p.y0 / innerHeight; agir(u < .34 ? 'esquerda' : u > .66 ? 'direita' : v < .55 ? 'pular' : 'abaixar'); } p = null; };
  tela.addEventListener('pointerup', fim); tela.addEventListener('pointercancel', fim); tela.addEventListener('contextmenu', e => e.preventDefault());
  const TECLA = { ArrowLeft: 'esquerda', KeyA: 'esquerda', ArrowRight: 'direita', KeyD: 'direita', ArrowUp: 'pular', KeyW: 'pular', Space: 'pular', ArrowDown: 'abaixar', KeyS: 'abaixar' };
  addEventListener('keydown', e => { if (/^(Escape|KeyP)$/.test(e.code) && C.etapa === 'correndo') { e.preventDefault(); return C.pausa ? continuar() : pausar(); } const g = TECLA[e.code]; if (!g || C.etapa !== 'correndo' || C.pausa) return; e.preventDefault(); if (e.repeat) return; teclado = true; agir(g); });
}

// ---------- a corrida, passo a passo
const lado = i => (i - 1) * LARGURA;
function treinar() {
  const f = pista.filas.find(f => !f.passou); if (f?.bichos && manada && !guardado.manada) return ensinarBrecha(f); if (!C.treinar || !f || f.n > 2) { if (C.treinar && f && C.d > pista.filas[2].d + 4) { C.treinar = false; guardado.aprendeu = true; guardar(); dica(null); avisar('Muito bem! Agora corra até o acampamento.', 2600); } else if (C.treino) { C.treino = null; dica(null); } C.ritmo = 1; return; }
  const tempo = (f.d - C.d) / Math.max(4, C.vel), falta = f.como === 'desviar' ? C.raia === 1 ? 'direita' : null : f.como === 'pular' ? C.y > 0 || C.querPular ? null : 'pular' : C.baixo > 0 ? null : 'abaixar';
  // o tempo quase para na hora certa do gesto e só volta quando a pessoa o faz
  const g = falta && tempo > .06 && tempo < (f.como === 'desviar' ? 1.7 : .6) ? falta : null; if (g !== C.treino) { C.treino = g; dica(g); } C.ritmo = g && tempo < .52 ? .012 : 1;
}
// na primeira manada, o tempo espera a pessoa ir para a raia da brecha
function ensinarBrecha(f) {
  const tempo = (f.d - C.d) / Math.max(4, C.vel), g = C.raia !== f.via && tempo > .06 && tempo < 1.25 ? C.raia < f.via ? 'direita' : 'esquerda' : null;
  if (g !== C.treino) { C.treino = g; dica(g); } C.ritmo = g && tempo < .72 ? .012 : 1;
}
function chamarManada(f) { C.naManada = 0; C.chamada = f.manada; avisar(`${MANADA[f.bicho]}! Siga as contas e passe pela brecha.`, 3000); }
// quem atravessa sem encostar ganha distância: a manada fica entre a pessoa e o leão
function passouManada(f) { if (C.chamada !== f.manada) return; C.chamada = -1; if (!guardado.manada) { guardado.manada = true; guardar(); if (C.treino) { C.treino = null; dica(null); } } C.manadas++; if (C.naManada) return; C.perto = 0; C.folga = 6; avisar('Você atravessou a manada! O leão ficou para trás.', 2400); }
function passo(dt) {
  const antes = C.d; C.embalo = Math.min(1, C.embalo + dt * .8); C.vel = velocidade(C.d) * (.45 + .55 * suave(0, 1, C.embalo)); C.d += C.vel * dt;
  C.x = mix(C.x, lado(C.raia), aos(dt, 13)); if (Math.abs(C.x - lado(C.raia)) < .01) C.x = lado(C.raia);
  if (C.y > 0 || C.vy > 0) { C.vy -= GRAVIDADE * dt; C.y += C.vy * dt; if (C.y <= 0) { C.y = C.vy = 0; som.pousar(); pista.soltar(C.x, .04, -C.d, 6, piso(), C.vel); if (C.querBaixar) baixar(); else if (C.querPular > 0) pular(); } }
  C.querPular = Math.max(0, C.querPular - dt); if (C.baixo > 0) { C.baixo -= dt; if (Math.random() < dt * 9) pista.soltar(C.x, .03, -C.d - .3, 1, piso(), C.vel); } C.inv = Math.max(0, C.inv - dt); C.tonto = Math.max(0, C.tonto - dt);
  for (const f of pista.filas) {
    if (f.passou) continue; if (f.primeira && manada && !f.avisou && f.d - C.d < 44) { f.avisou = true; chamarManada(f); } if (f.d - C.d > 6) { if (f.d - C.d > 44) break; continue; } if (C.d > f.d + 1.6) { f.passou = true; if (f.ultima && manada) passouManada(f); continue; } if (f.batida || C.inv > 0) continue;
    if (f.bichos) { if (manada?.bateu(f, C.x, C.d)) { f.batida = true; C.naManada++; tropecar('bicho', f); return; } continue; }
    for (let i = 0; i < 3; i++) { const t = f.raias[i]; if (!t || Math.abs(C.x - lado(i)) > (f.como && FUNDO[t] < .6 ? 1.06 : .98) || C.d + .22 < f.d - FUNDO[t] || antes - .22 > f.d + FUNDO[t]) continue; const livre = t === 'galho' ? C.baixo > 0 : ALTO[t] ? C.y > ALTO[t] : false; if (!livre) { f.batida = true; tropecar(t, f, i); return; } }
  }
  // contas
  C.semConta += dt; if (C.semConta > 1.1) C.seguidas = 0; const meio = C.baixo > 0 ? .5 : C.y + .85;
  for (const q of pista.contas) { if (q.pega || q.d < C.d - 1) continue; if (q.d > C.d + 1.1) break; if (Math.abs(q.x - C.x) < .95 && Math.abs(q.alto - meio) < 1) { q.pega = true; C.contas++; C.semConta = 0; if (!trilha.conta(C.seguidas++)) som.junta(C.seguidas); pista.soltar(q.x, q.alto, -q.d, 2, 'brilho', 0); } }
  // leão: um tropeço o traz para perto; quem corre sem tropeçar abre distância de novo
  if (C.perto > 0) { C.perto -= dt; if (C.perto <= 0) { C.perto = 0; avisar('Você abriu distância do leão.', 1800); } } C.folga = Math.max(0, C.folga - dt); C.gap = mix(C.gap, C.perto > 0 ? 3.2 : C.folga > 0 ? 15 : 11, aos(dt, C.perto > 0 ? 3.4 : .8));
  const n = paisagemEm(C.d); if (n !== C.lugar) { C.lugar = n; C.naPassagem = C.contas; anunciar(LUGARES[n]); definirPiso(piso()); }
  if (C.d >= CHEGADA - 3) chegar();
}
const FALTOU = { pedra: 'lado', cupim: 'lado', tronco: 'pular', espinho: 'pular', riacho: 'pular', galho: 'abaixar', bicho: 'brecha' };
function tropecar(t, f, i) {
  C.tropecos++; C.inv = 1.35; C.tonto = .85; C.embalo = .18; C.tremer = 1; C.baixo = 0; C.seguidas = 0; if (C.y > 0) C.vy = Math.min(C.vy, 0); som.tropeco(); trilha.tropeco(); navigator.vibrate?.(60);
  if (t === 'riacho') { som.agua(); pista.soltar(C.x, 0, -f.d, 16, 'agua', C.vel); } else if (t === 'galho') pista.soltar(C.x, 1.4, -f.d, 12, 'folha', C.vel); else pista.soltar(C.x, .2, -f.d + .4, 10, piso(), 0);
  pista.sacudir(f, i);
  // quem bate em pedra ou cupinzeiro escapa para a raia mais próxima que dá passagem
  if (t === 'bicho') C.raia = f.via; else if (FALTOU[t] === 'lado') { const r = [0, 1, 2].filter(k => !['pedra', 'cupim'].includes(f.raias[k])).sort((a, b) => Math.abs(lado(a) - C.x) - Math.abs(lado(b) - C.x))[0]; C.raia = r ?? C.raia; }
  if (C.perto > 0) return alcancar(t);
  C.perto = 6.5; leao.rugir(1.3); setTimeout(rugir, 260, .8, true); avisar(`${NOME[t]}: ${CURTO[FALTOU[t]][teclado ? 1 : 0]}`, 1700); const n = C.tropecos; setTimeout(() => { if (C.etapa === 'correndo' && C.tropecos === n && C.perto > 2) avisar('O leão está perto. Cuidado para não tropeçar!', 1900); }, 1900);
}

// ---------- câmera
const olho = new T.Vector3(), mira = new T.Vector3(), olhoA = new T.Vector3(), miraA = new T.Vector3(); let desvio = 0, desvioA = 0, dCamera = 0;
function lugarAtras() { const emPe = cam.aspect < 1, alto = emPe ? 3.2 : 2.45, longe = emPe ? 5.3 : 4.3, r = lim((7 - C.gap) / 3.8); olhoA.set(C.x * .72, alto + C.y * .16 + r * .5, -C.d + longe + r * 1.9); miraA.set(C.x * .84, (emPe ? 1.1 : 1.15) + C.y * .22, -C.d - 5.5); return emPe ? 72 : 55; }
// de vez em quando, quem corre olha por cima do ombro para ver o leão, mas nunca com um obstáculo perto
function espiar() { const u = (C.t % 5.2) / .85, f = pista.filas.find(f => f.d > C.d); return u < 1 && C.gap < 12 && C.d > 30 && !C.treino && (!f || f.d - C.d > C.vel * 1.1) ? 1.35 * Math.sin(u * Math.PI) * (C.x > 0 ? 1 : -1) : 0; }
function porCamera(dt, fov, k = 0) {
  // a câmera anda junto com a pessoa, sem atraso; só os desvios para os lados e para cima são suaves
  const passou = C.d - dCamera; dCamera = C.d; if (/correndo|pego|chegada/.test(C.etapa) && Math.abs(passou) < 3) { olho.z -= passou; mira.z -= passou; }
  const w = k ? aos(dt, k) : 1; olho.lerp(olhoA, w); mira.lerp(miraA, w); cam.position.copy(olho); if (C.tremer > 0 && !C.suave) { const s = C.tremer * C.tremer * .13; cam.position.x += s * Math.sin(C.t * 71); cam.position.y += s * Math.sin(C.t * 57 + 1); } cam.lookAt(mira);
  const f = cam.fov + (fov - cam.fov) * (k ? aos(dt, 6) : 1); desvio += (desvioA - desvio) * (k ? aos(dt, 5) : 1); cam.fov = f; const W = innerWidth, A = innerHeight; if (Math.abs(desvio) > .002) cam.aspect < 1 ? cam.setViewOffset(W, A, 0, desvio * A, W, A) : cam.setViewOffset(W, A, desvio * W, 0, W, A); else cam.clearViewOffset(); cam.updateProjectionMatrix();
}

// ---------- cenas fora da corrida
const espera = ms => new Promise(r => setTimeout(r, ms)), preto = $('#preto'), escurecer = async v => { preto.classList.toggle('on', v); await espera(v ? 330 : 60); };
let vez = 0;   // cada cena nova cancela a anterior
function porEm(d) { Object.assign(C, { d, x: 0, y: 0, vy: 0, raia: 1, baixo: 0, querPular: 0, querBaixar: false, inv: 0, tonto: 0, embalo: 0, vel: 0, perto: 0, gap: 11, xLeao: 0, ritmo: 1, tremer: 0, treino: null, folga: 0, naManada: 0, chamada: -1, lugar: paisagemEm(Math.max(d, C.partida)), t0: C.t }); manada?.voltar(); pista.refugio.visible = false; pista.iluminarRostos(false); corredor.corpo.rotation.y = Math.PI; corredor.olhar = 0; corredor.humor = null; leao.corpo.rotation.set(0, Math.PI, 0); leao.olhar = leao.olharAlto = 0; leao.jeito = 'galope'; desvioA = desvio = 0; dica(null); calar(); definirPiso(piso()); }
function novoPercurso() { const filas = sortearPercurso(Math.random, { aprender: !guardado.aprendeu }).map((f, n) => ({ ...f, n })); C.treinar = !guardado.aprendeu; pista.montar(filas, porContas(filas)); manada?.montar(pista.filas); C.total = pista.contas.length; }
const fechar = () => { ui.fecharPainel(); $('#painel').classList.remove('canto'); };
async function comecar({ abertura = true } = {}) {
  const eu = ++vez; fechar(); Object.assign(C, { contas: 0, naPassagem: 0, tropecos: 0, vezes: 0, partida: 0, manadas: 0 }); $('#titulo').classList.add('sai'); setTimeout(() => { $('#titulo').hidden = true; }, 500);
  if (C.etapa !== 'titulo') { await escurecer(true); novoPercurso(); } porEm(0); hud.hidden = false; mostrar(); hud.classList.add('quieto');
  if (abertura && !C.suave) { C.etapa = 'abertura'; pista.iluminarRostos(true); C.t0 = C.t; C.gap = 12.5; leao.jeito = 'parado'; corredor.pose = 'parado'; escurecer(false); await espera(250); if (eu !== vez) return; leao.rugir(1.6); rugir(1); await espera(1250); if (eu !== vez) return; corredor.pose = 'susto'; corredor.olhar = 1.15; }
  else { escurecer(false); largar(); }
}
function largar() { C.etapa = 'correndo'; C.gap = Math.max(C.gap, 11); hud.classList.remove('quieto'); if (!C.partida && !C.treinar) anunciar(LUGARES[0]);}
// o leão alcançou: a pessoa sobe em uma acácia e espera; ninguém se machuca
async function alcancar(t) {
  const eu = ++vez; C.etapa = 'pego'; C.vezes++; C.ritmo = .4; dica(null); calar(); hud.classList.add('quieto'); leao.rugir(1.4); rugir(1); await espera(420); if (eu !== vez) return; await escurecer(true); if (eu !== vez) return;
  C.etapa = 'refugio'; C.ritmo = 1; C.tremer = 0; const p = C.partida = PAISAGENS[paisagemEm(C.d)].de, d = C.d + 3, x = paisagemEm(C.d) === 1 || Math.random() < .5 ? -7.6 : 7.6, y = chaoEm(x, d); Object.assign(C, { refX: x, refD: d, refY: y, y: 0, baixo: 0 });
  pista.refugio.position.set(x, y - .05, -d); pista.refugio.rotation.y = x < 0 ? .5 : -1.9; pista.refugio.visible = true; pista.refugio.updateMatrixWorld(true); const g = new T.Vector3(-.55, 3.33, .78).applyMatrix4(pista.refugio.matrixWorld); corredor.corpo.position.set(g.x, g.y - .8, g.z); corredor.corpo.rotation.y = x < 0 ? 1.25 : -1.25; corredor.fixar('sentado'); corredor.olhar = 0; leao.jeito = 'andar'; C.voltaLeao = 0; desvioA = desvio = cam.aspect < 1 ? .2 : .17; escurecer(false);
  await espera(1500); if (eu !== vez) return; leao.rugir(1.2); rugir(.55); await espera(C.suave ? 300 : 900); if (eu !== vez) return; hud.hidden = true;
  $('#painel').classList.add('canto'); ui.livre(c => { const a = el('button', 'Continuar a corrida', 'cheio'), b = el('button', 'Recomeçar', 'vazio'), s = el('button', 'Jornadas', 'vazio'), par = el('div', null, 'c-par'); c.append(el('h2', 'Você subiu na acácia'), el('p', 'O leão chegou perto depois de dois tropeços seguidos. Lá do alto, ele não alcança você.'), el('p', `${NOME[t]}: ${gesto(FALTOU[t])}.`, 'tente'), a); if (p > 0) par.append(b); par.append(s); c.append(par); a.onclick = () => { som.toque(); voltar(); }; b.onclick = () => { som.toque(); comecar({ abertura: false }); }; s.onclick = sair; });
}
// volta ao começo da paisagem onde estava, com as contas que tinha ao entrar nela
async function voltar() { ++vez; fechar(); await escurecer(true); C.contas = C.naPassagem; pista.voltarA(C.partida); porEm(Math.max(0, C.partida - 9)); hud.hidden = false; mostrar(); lugarAtras(); olho.copy(olhoA); mira.copy(miraA); escurecer(false); largar(); anunciar(LUGARES[paisagemEm(C.partida)]); }
async function chegar() {
  const eu = ++vez; C.etapa = 'chegada'; C.t0 = C.t; dica(null); calar(); C.perto = 0; C.raia = 1; C.ritmo = 1; hud.classList.add('quieto'); if (!trilha.pronta) som.tambores(); await espera(3300); if (eu !== vez) return; leao.rugir(1.5); rugir(.6, true); await espera(2300); if (eu !== vez) return; som.acerto(); hud.hidden = true;
  const melhor = C.contas > guardado.melhor, primeira = !guardado.corridas; guardado.corridas++; guardado.melhor = Math.max(guardado.melhor, C.contas); guardado.aprendeu = true; guardar(); C.etapa = 'fim'; desvioA = cam.aspect < 1 ? .24 : .23;
  $('#painel').classList.add('canto'); ui.livre(c => { const r = el('ul', null, 'resumo'), li = (n, t) => { const e = el('li'); e.append(el('b', n), el('span', t)); r.append(e); }; li(C.contas, `de ${C.total} contas`); li(C.tropecos, C.tropecos === 1 ? 'tropeço' : 'tropeços'); const a = el('button', 'Correr de novo', 'cheio'), s = el('button', 'Jornadas', 'vazio'), par = el('div', null, 'c-par'); par.append(a, s);
    c.append(el('h2', 'Você chegou ao acampamento'), r, el('p', 'O leão parou diante das fogueiras. ' + FATOS[C.manadas && guardado.corridas % 2 === 0 ? 1 : 0])); if (!primeira) c.append(el('p', melhor ? 'É a sua melhor marca neste aparelho.' : `A melhor marca neste aparelho é de ${guardado.melhor} contas.`, 'nota')); c.append(par); a.onclick = () => { som.toque(); comecar({ abertura: false }); }; s.onclick = sair; });
}
const sair = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch {} abrirJornada(''); };
function pausar() {
  if (C.etapa !== 'correndo' || C.pausa) return; C.pausa = true; pausarSom(true);
  ui.livre(c => { const grupo = (nome, ops, atual, mudar) => { const f = el('fieldset'); f.append(el('legend', nome)); ops.forEach(([t, v]) => { const b = el('button', t); b.setAttribute('aria-pressed', v === atual()); b.onclick = () => { mudar(v); f.querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-pressed', ops[i][1] === atual())); }; f.append(b); }); return f; }, a = el('button', 'Continuar', 'cheio'), b = el('button', 'Recomeçar do início', 'vazio'), s = el('button', 'Ir para as jornadas', 'vazio'), j = el('div', null, 'ajustes');
    j.append(grupo('Som', [['Ligado', true], ['Desligado', false]], () => C.som, v => { C.som = v; ligarSom(v); }), grupo('Movimento da câmera', [['Normal', false], ['Suave', true]], () => C.suave, v => { C.suave = v; })); c.append(el('h2', 'Corrida em pausa'), j, a, b, s); a.onclick = continuar; b.onclick = () => { C.pausa = false; pausarSom(false); comecar({ abertura: false }); }; s.onclick = sair; });
}
function continuar() { if (!C.pausa) return; fechar(); pausarSom(false); C.pausa = false; C.ritmo = .06; C.retomar = 1; }
h('.c-pausa').onclick = pausar; addEventListener('blur', pausar); document.addEventListener('visibilitychange', () => { if (document.hidden) { pausar(); if (C.etapa !== 'correndo') pausarSom(true); } else if (!C.pausa) pausarSom(false); });

// ---------- som: a trilha acelera com a corrida e fica mais cheia quando o leão está perto
let passos = 0, tropel = { perto: 0, lado: 0 }; const ladoDoLeao = () => lim((C.xLeao - C.x) / 3, -1, 1), rugir = (v, curto) => { if (!trilha.rugido(v, ladoDoLeao(), curto)) som.rugido(v); };
const tocarTrilha = real => trilha.quadro(real, { cena: C.etapa, prog: lim(C.d / CHEGADA), medo: C.etapa === 'correndo' ? lim((9.2 - C.gap) / 6) : 0, lado: ladoDoLeao(), lento: C.ritmo < .5 && C.etapa === 'correndo', tropel: tropel.perto, ladoTropel: tropel.lado });

// ---------- quadro a quadro
corredor.aoPisar = () => { if (C.y > 0 || C.baixo > 0 || !/correndo|chegada/.test(C.etapa)) return; som.passo(); trilha.passo(passos++, C.etapa === 'correndo' ? lim(.35 + .4 * C.d / CHEGADA + (C.perto > 0 ? .4 : 0)) : .8); if (C.vel > 6) pista.soltar(C.x, .03, -C.d + .2, 1, piso(), C.vel * .3); };
// o leão corre em outra raia, para não esconder a pessoa nem o próximo obstáculo; o que aparece na frente dele, ele salta
function porLeao(dt, d) {
  if (C.raia !== 1) C.ladoLeao = C.raia ? -1 : 1; const alvo = C.x + (C.ladoLeao || 1) * (C.etapa === 'pego' ? .5 : 1.62); C.xLeao = mix(C.xLeao, alvo, aos(dt, 6)); let y = 0;
  const f = pista.filas.find(f => f.d > d - 2.6); if (f && f.d < d + 2.6) { const o = f.raias[Math.round(lim(C.xLeao / LARGURA + 1, 0, 2))], u = (d - f.d) / 2.6; if (o && o !== 'galho' && o !== 'bicho') y = (ALTO[o] ? 1 : 1.55) * (1 - u * u); } leao.corpo.position.set(C.xLeao, y, -d); leao.corpo.rotation.set(0, Math.PI, 0);
}
function quadro(agora) {
  requestAnimationFrame(quadro); const bruto = Math.min(.25, (agora - ultimo) / 1000 || 0); ultimo = agora; if (document.hidden) return; const real = Math.min(.05, bruto);
  // o aparelho não acompanha? a qualidade cai um degrau; se não adiantar, fica como estava
  if (medir && C.etapa === 'correndo' && !C.pausa) { soma += bruto; if (++quadros >= 50) { const m = soma / quadros; if (m > .0235 && nivel < niveis.length - 1 && !(anterior && m > anterior * .96)) { anterior = m; nivel++; aplicarNivel(); } else if (anterior && m > anterior * .96) { medir = false; if (nivel < 4) { nivel--; aplicarNivel(); } } else anterior = 0; soma = quadros = 0; } }
  if (C.pausa) return; C.t += real; if (C.retomar > 0) { C.retomar = Math.max(0, C.retomar - real); C.ritmo = 1 - .94 * C.retomar ** 2; } else if (C.etapa === 'correndo') treinar(); const dt = real * C.ritmo; C.tremer = Math.max(0, C.tremer - real * 2); let fov = 57, k = 0;
  const g = corredor.corpo, e = C.etapa;
  if (e === 'correndo') { const n = dt > .02 ? 2 : 1; for (let i = 0; i < n && C.etapa === 'correndo'; i++) passo(dt / n); fov = lugarAtras(); k = 11; if (C.t - C.t0 < .1 && C.partida) k = 0; }
  if (e === 'correndo' || e === 'pego') { if (e === 'pego') { C.d += C.vel * .5 * dt; C.gap = mix(C.gap, 1.7, aos(real, 4)); fov = lugarAtras(); k = 8; } corredor.pose = C.tonto > 0 ? 'tropecar' : C.baixo > 0 ? 'abaixar' : C.y > .02 ? 'pular' : 'correr'; corredor.salto = lim((IMPULSO - C.vy) / (2 * IMPULSO)); corredor.desce = 1 - C.baixo / ABAIXADO; corredor.olhar = corredor.pose === 'correr' ? espiar() : 0; g.position.set(C.x, C.y, -C.d); g.rotation.set(0, Math.PI, 0); g.rotation.z = (lado(C.raia) - C.x) * .11; g.rotation.y = Math.PI - (lado(C.raia) - C.x) * .16; porLeao(dt, C.d - C.gap); leao.jeito = 'galope'; }
  else if (e === 'titulo') { const p = cam.aspect < 1; g.position.set(0, 0, 0); g.rotation.y = Math.PI - .28; corredor.humor = null; corredor.olhar = .12 * Math.sin(C.t * .5); const u = suave(0, 5.5, C.t), lx = mix(p ? 2.6 : -4.2, p ? 1.25 : -1.95, u), lz = mix(7.5, p ? 4.6 : 3.9, u); leao.jeito = u < .97 ? 'andar' : 'parado'; leao.corpo.position.set(lx, chaoEm(lx, -lz), lz); leao.corpo.rotation.set(0, Math.PI + (p ? .30 : -.42) * (1 + .6 * (1 - u)), 0); leao.olhar = p ? -.18 : .22; fov = p ? 50 : 38; olhoA.set(p ? .5 : .75, 1.3, p ? -4.3 : -4.1); miraA.set(0, p ? 1.55 : 1.08, 0); desvioA = desvio = p ? 0 : cam.aspect < 1.9 ? -.33 : -.27; pista.atualizar(real, C.t, 0, cam, 0, C.suave); }
  else if (e === 'abertura') {
    const s = C.t - C.t0; g.position.set(0, 0, 0); g.rotation.y = Math.PI; leao.corpo.position.set(.5, 0, C.gap); leao.corpo.rotation.set(0, Math.PI, 0); leao.olhar = 0; desvioA = desvio = 0;
    if (s < 1.45) { leao.jeito = 'andar'; C.gap = 12.5 - s * .5; olhoA.set(-1.35, .95, C.gap - 3.1 + s * .25); miraA.set(.35, 1.12, C.gap - .6); fov = cam.aspect < 1 ? 62 : 42; }
    else if (s < 2.35) { leao.jeito = 'galope'; C.gap = 11.7 - (s - 1.45) * 2.2; olhoA.set(1.15, 1.4, -2.75 - (s - 1.45) * .3); miraA.set(.1, 1.22, .4); fov = cam.aspect < 1 ? 58 : 44; if (s > 1.75) { corredor.pose = 'arrancar'; corredor.olhar = 0; } }
    else { corredor.olhar = 0; C.gap = 11; C.d = 0; pista.iluminarRostos(false); olho.set(3.1, 1.7, -1.2); mira.set(0, 1.1, -.6); cam.fov = 56; largar(); fov = lugarAtras(); }
  } else if (e === 'refugio') {
    C.voltaLeao += real; const a = C.voltaLeao * .42 + (C.refX < 0 ? .5 : 2.2), x = C.refX + Math.cos(a) * 2.5, z = -C.refD + Math.sin(a) * 2.5; leao.corpo.position.set(x, chaoEm(x, -z), z); leao.corpo.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a)); leao.olhar = .55; leao.olharAlto = .38; const s = C.refX < 0 ? 1 : -1, p = cam.aspect < 1; olhoA.set(C.refX + s * (p ? 9 : 6.6), 2.7, -C.refD + (p ? 7.5 : 5.4)); miraA.set(C.refX + s * .3, C.refY + (p ? 2.5 : 2.3), -C.refD); fov = p ? 56 : 45;
  } else if (e === 'chegada' || e === 'fim') {
    const s = C.t - C.t0, alvoD = CHEGADA + 13; C.vel = Math.min(C.vel, Math.max(0, (alvoD - C.d) * 1.5)); if (C.vel < .5) C.vel = 0; C.d += C.vel * real; if (C.y > 0 || C.vy) { C.vy -= GRAVIDADE * real; C.y += C.vy * real; if (C.y <= 0) C.y = C.vy = 0; } C.x = mix(C.x, 0, aos(real, 4)); C.baixo = 0;
    g.position.set(C.x, C.y, -C.d); g.rotation.set(0, Math.PI, 0); corredor.humor = 'feliz'; corredor.olhar = 0; corredor.pose = C.vel > 3.4 ? 'correr' : C.vel > .7 ? 'parar' : s < 6 ? 'cansado' : 'comemorar'; const dl = Math.min(C.d - mix(C.gap, 6, suave(0, 1.5, s)), CHEGADA - 5), parou = dl > CHEGADA - 5.4; C.fuga = parou && s > 6 ? (C.fuga || 0) + real : 0;
    const p = cam.aspect < 1; if (C.fuga) { const u = suave(0, 1.3, C.fuga); leao.jeito = 'andar'; leao.olhar = 0; C.andou = (C.andou || 0) + real * 1.1 * u; leao.corpo.rotation.y = Math.PI * (1 + u * .82); leao.corpo.position.set(C.xLeao + C.andou * .5, 0, -dl + C.andou * .85); } else { C.andou = 0; C.xLeao = mix(C.xLeao, p ? -3.3 : -1.7, aos(real, 2)); leao.corpo.position.set(C.xLeao, 0, -dl); leao.corpo.rotation.set(0, Math.PI, 0); leao.jeito = parou ? 'parado' : 'galope'; }
    const u = suave(.7, 2.9, s), a = u * 2.85, r = mix(p ? 6.7 : 5.7, p ? 5.2 : 4.4, u); if (u > 0) { olhoA.set(C.x * .72 + Math.sin(a) * r, mix(p ? 3.75 : 2.95, 1.55, u), -C.d + Math.cos(a) * r); miraA.set(0, mix(1.15, p ? 1.4 : 1.25, u), -C.d - 5.5 * (1 - u) + .6 * u); fov = mix(p ? 74 : 57, p ? 52 : 44, u); } else fov = lugarAtras(); k = 9;
  }
  if (gente.length) for (const [i, q] of gente.entries()) { q.corpo.visible = C.d > CHEGADA - 90; if (q.corpo.visible) { q.humor = C.d > CHEGADA ? 'feliz' : null; if (i) { q.pose = C.d > CHEGADA - 25 && e !== 'pego' ? 'comemorar' : 'parado'; q.ritmo = i === 1 ? 1.12 : .94; q.atraso = i * 1.9; } q.olhar = i ? 0 : .25 * Math.sin(C.t * .7); q.atualizar(real, C.t + i * 1.7, 0); } } else if (C.d > 500 && e === 'correndo') chamarGente();
  porCamera(real, fov, k); corredor.atualizar(dt, C.t, C.vel || (e === 'abertura' ? 6 : 0)); leao.atualizar(dt, C.t, leao.jeito === 'andar' ? 1.1 : Math.max(8, C.vel)); if (e !== 'titulo') pista.atualizar(real, C.t, e === 'refugio' ? C.refD : C.d, cam, C.vel * C.ritmo, C.suave);
  // a manada: enquanto a corrida anda, o passo dos animais acompanha o da pessoa; fora dela, eles seguem viagem; o chão treme quando estão perto
  if (manada) { tropel = manada.atualizar(e === 'correndo' ? dt : real, C.t, C.d, C.vel, e === 'correndo' || e === 'abertura' || e === 'titulo'); if (tropel.perto > .3 && e === 'correndo') C.tremer = Math.max(C.tremer, .46 * tropel.perto * C.ritmo); }
  sombraP.position.set(g.position.x, (e === 'refugio' ? chaoEm(g.position.x, -g.position.z) : Math.max(0, chaoEm(C.x, C.d))) + .03, g.position.z); sombraP.scale.setScalar(1 - Math.min(.45, C.y * .3)); const L = leao.corpo; sombraL.position.set(L.position.x, L.position.y > .02 && e !== 'refugio' && e !== 'titulo' ? .03 : L.position.y + .035, L.position.z); sombraL.rotation.y = L.rotation.y;
  if (!hud.hidden) mostrar(); tocarTrilha(real); ambiente(real, C.t, Math.max(1, Math.abs(CHEGADA + 2 - C.d)), paisagemEm(C.d) === 1 ? 10 : 90, 1); render.render(cena, cam);
}
let ultimo = 0, pedindo = false, manada = null;
// a manada chega depois da abertura, para a corrida abrir mais depressa; sem ela, as fileiras de animais ficam livres
function chamarManadas() { criarManada(cena, { leve: toque, dobrar: curvar, soltar: pista.soltar, chaoEm }).then(m => { manada = m; m.montar(pista.filas); m.voltar(); if (render.extensions.has('KHR_parallel_shader_compile')) render.compileAsync(cena, cam).catch(() => {}); else render.compile(cena, cam); }).catch(() => {}); }
// quem espera na chegada só aparece depois da metade do caminho
async function chamarGente() {
  if (pedindo) return; pedindo = true; const l = [{ x: -1.35, d: 12.4, g: 2.75, velho: true, tom: '#dcc49a' }, { x: 2.3, d: 18.6, g: 3.5, tom: '#ffd9a0' }, { x: -3.1, d: 20.5, g: 2.7, tom: '#d5d2f0' }].slice(0, toque ? 2 : 3);
  for (const { x, d, g, ...o } of l) { const q = await criarCorredor({ leve: toque, dobrar: curvar, ...o }); q.corpo.position.set(x, chaoEm(x, CHEGADA + d), -CHEGADA - d); q.corpo.rotation.y = g; q.corpo.scale.setScalar(o.velho ? 1.02 : .97); q.corpo.visible = false; q.corpo.traverse(m => { m.frustumCulled = false; }); q.fixar(o.velho ? 'apoiado' : 'parado'); cena.add(q.corpo); gente.push(q); }
  // o cajado de quem guarda os saberes do grupo
  const a = gente[0], m = new T.Vector3(); a.corpo.updateMatrixWorld(true); a.osso('RightHandDedos1').getWorldPosition(m); a.corpo.worldToLocal(m); const c = new T.Mesh(new T.CylinderGeometry(.014, .019, 1.72, 8), curvar(new T.MeshLambertMaterial({ color: '#5a3b26' }), 'cajado')); c.position.set(m.x + .030, .86, m.z - .008); c.castShadow = true; c.frustumCulled = false; a.corpo.add(c);
}

// ---------- abertura
novoPercurso(); porEm(0); chamarManadas(); corredor.fixar('parado'); C.etapa = 'titulo'; pista.iluminarRostos(true); pista.luz(0);
$('#titulo h1').innerHTML = 'Corrida do<br>Conhecimento'; $('#titulo .cap').textContent = 'Fuja do leão, desvie dos obstáculos e chegue ao acampamento.';
$('#titulo .pe p').textContent = toque ? 'Deslize o dedo: para os lados, muda de caminho; para cima, pula; para baixo, se abaixa.' : 'Use as setas: para os lados, muda de caminho; para cima, pula; para baixo, se abaixa.';
{ const b = $('#comecar'), j = $('#ver-jornadas'); $('#nova').hidden = true; j.textContent = 'Ir para as jornadas'; j.onclick = sair; b.disabled = false; b.textContent = 'Correr'; b.onclick = () => { b.disabled = j.disabled = true; iniciarSom(); abrirTrilha(); if (toque) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {}); comecar(); }; }
window.jogo = { C, get manada() { return manada; }, pista, corredor, leao, cam, render, cena, agir, comecar, porEm, voltar, pausar, continuar, largar, guardado, nivel: () => nivel, CHEGADA };
requestAnimationFrame(quadro);
