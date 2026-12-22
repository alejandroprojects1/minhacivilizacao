// Painéis: conversa, perguntas, cartas, objetivo e avisos
import { som } from './som.js';
import { mapa } from './mapa-africa.js';
import { regioes, selos } from './conteudo.js';
import { pintura } from './simbolo.js';
const $ = s => document.querySelector(s);
const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
export const ui = { $, el };

// conversa: mostra as falas uma a uma
ui.falar = (nome, linhas) => new Promise(fim => {
  const cx = $('#conversa'), tx = $('#fala'), bt = $('#seguir'); $('#quem').textContent = nome; cx.hidden = false; let i = 0, n = 0, rel;
  const mostrar = () => { n = 0; clearInterval(rel); rel = setInterval(() => { n += 2; tx.textContent = linhas[i].slice(0, n); if (n >= linhas[i].length) clearInterval(rel); }, 26); };
  const avancar = () => { if (n < linhas[i].length) { n = 999; clearInterval(rel); tx.textContent = linhas[i]; return; } som.toque(); if (++i >= linhas.length) { cx.hidden = true; cx.onclick = null; removeEventListener('keydown', tecla); fim(); } else mostrar(); };
  const tecla = e => { if (e.repeat || (e.code !== 'KeyE' && e.target.tagName === 'BUTTON')) return; if (/^(KeyE|Enter|Space)$/.test(e.code)) { e.preventDefault(); avancar(); } };
  cx.onclick = avancar; setTimeout(() => addEventListener('keydown', tecla), 60); mostrar(); bt.focus({ preventScroll: true });
});

const abrirPainel = (largo = false) => { const p = $('#painel'), c = $('#painel .corpo'); c.classList.toggle('largo', largo); c.replaceChildren(); p.hidden = false; c.scrollTop = 0; return c; };
ui.fecharPainel = () => { $('#painel').hidden = true; };

ui.pedirNome = () => new Promise(fim => {
  const c = abrirPainel(), f = el('form'); const lb = el('label', 'Qual é o nome do seu povo?'), inp = el('input'), b = el('button', 'Este é o nosso nome', 'cheio');
  lb.htmlFor = inp.id = 'nome-povo'; inp.maxLength = 22; inp.autocomplete = 'off'; inp.placeholder = 'Escreva um nome inventado'; f.append(lb, inp, el('p', 'Combinem o nome em dupla. Não use o nome de vocês.', 'nota'), b); c.append(f); if (!matchMedia('(pointer: coarse)').matches) inp.focus();
  f.onsubmit = e => { e.preventDefault(); const v = inp.value.trim().replace(/\s+/g, ' '); if (v.length < 2) { inp.focus(); inp.classList.add('falta'); return; } inp.blur(); ui.fecharPainel(); som.acerto(); fim(v); };
});

// uma escolha; devolve o índice
ui.escolher = (titulo, opcoes, { sobre = null, fora = [] } = {}) => new Promise(fim => {
  const c = abrirPainel(); if (sobre) c.append(el('p', sobre, 'nota')); c.append(el('h2', titulo)); const g = el('div', null, 'opcoes');
  opcoes.forEach((o, i) => { const b = el('button', o); if (fora.includes(i)) b.disabled = true; b.onclick = () => { som.toque(); fim(i); }; g.append(b); }); c.append(g);
});
ui.retorno = (certo, titulo, texto, botao = 'Continuar') => new Promise(fim => {
  const c = abrirPainel(); c.append(el('h2', titulo, certo ? 'certo' : 'tente'), el('p', texto)); const b = el('button', botao, 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(b); b.focus({ preventScroll: true }); certo ? som.acerto() : som.erro();
});

const DES = {
  fossil: '<path d="M18 62C8 44 18 20 46 16c26-3 42 10 44 26 8 2 9 10 4 15 4 6 10 14 11 24-9 4-20 4-28 1-3-7-10-8-15-6-8 4-14 3-18 1-10 0-20-4-26-15z" fill="#e6cf9f"/><path d="M76 44c5-6 13-4 14 2 0 8-5 13-10 12-5-2-7-8-4-14z" fill="#2c140b"/><path d="M44 18l4 12-5 9 7 11" fill="none" stroke="#7a4f2d" stroke-width="2"/>',
  biface: '<path d="M62 8c18 20 32 44 28 62-3 16-18 24-32 21-17-3-25-17-21-35C41 38 50 20 62 8z" fill="#8d8279"/><path d="M62 8L48 40l13 9zM48 40L37 58l16 5zM61 49l14-8-6 23zM53 63l16 1-12 27z" fill="#b0a497"/><path d="M62 8l13 33-14 8zM75 41l15 25-21-2zM69 64l21 2-33 25z" fill="#5f544e"/>',
  ocre: '<path d="M20 74c2-22 18-34 40-34s42 14 42 34c0 10-20 16-42 16S18 84 20 74z" fill="#a5341a"/><path d="M34 62c8-10 20-14 32-12" fill="none" stroke="#d8674a" stroke-width="5" stroke-linecap="round"/><path d="M74 14l14 34M84 10l10 32" stroke="#e6cf9f" stroke-width="6" stroke-linecap="round"/>',
  mito: '<path d="M22 70l18-34 26 12 20-30 16 26" fill="none" stroke="#f3c67a" stroke-width="2.5"/><g fill="#fff3cf"><circle cx="22" cy="70" r="5"/><circle cx="40" cy="36" r="5"/><circle cx="66" cy="48" r="5"/><circle cx="86" cy="18" r="5"/><circle cx="102" cy="44" r="5"/></g><path d="M52 92c-6-10 4-14 6-24 8 8 14 14 8 24z" fill="#f2801f"/>',
  abrigo: '<path d="M12 84C14 44 34 18 60 18s46 26 48 66z" fill="#c99c4c"/><path d="M46 84c0-20 5-32 14-32s14 12 14 32z" fill="#2a1420"/><path d="M60 18C44 34 32 56 28 84M60 18c16 16 28 38 32 66M60 18v34" fill="none" stroke="#7a5638" stroke-width="3"/>'
};
const carta = (id, c) => { const d = el('article', null, 'carta'); d.innerHTML = `<svg viewBox="0 0 120 100" aria-hidden="true">${DES[id]}</svg>`; const t = el('div'); t.append(el('h3', c.nome), el('p', c.texto)); d.append(t); return d; };
ui.descoberta = (titulo, lista) => new Promise(fim => { const c = abrirPainel(); c.append(el('h2', titulo)); lista.forEach(([id, x]) => c.append(carta(id, x))); const b = el('button', 'Guardar no álbum', 'cheio'); b.onclick = () => { som.colher(); ui.fecharPainel(); fim(); }; c.append(b); });

// ---------- selos, ficha e diário
const ICONE = {
  comunicacao: '<path d="M20 24h40v26H42L31 60V50H20z"/><path d="M28 33h24M28 41h15"/>',
  identidade: '<path d="M27 46V28a4 4 0 0 1 8 0v12-18a4 4 0 0 1 8 0v18-15a4 4 0 0 1 8 0v17-9a4 4 0 0 1 8 0v15c0 11-7 17-16 17-10 0-14-6-21-17-3-5 2-8 5-4z"/>',
  religiosidade: '<path d="M40 62c-13 0-17-13-9-22 1 5 4 6 5 6 0-9 2-15 8-21 0 9 13 14 11 26-1 7-7 11-15 11z"/><path d="M22 20v8M18 24h8M59 15v8M55 19h8"/>'
};
export const selo = (id, novo = false) => { const x = selos[id], d = el('figure', null, 'selo' + (novo ? ' novo' : '')); d.innerHTML = `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 2l9 6 11-2 5 10 10 5-1 11 6 8-6 9 1 11-10 4-5 10-11-1-9 6-9-6-11 1-5-10-10-4 1-11-6-9 6-8-1-11 10-5 5-10 11 2z" fill="#f3b65c"/><circle cx="40" cy="40" r="30" fill="#7e2712"/><g fill="none" stroke="#fdf1da" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${ICONE[id]}</g></svg>`; d.append(el('figcaption', x.nome)); return d; };
const fileiraSelos = (l, novo) => { const f = el('div', null, 'selos'); l.forEach(i => f.append(selo(i, novo))); return f; };
ui.ficha = J => {
  const d = el('article', null, 'ficha'), t = el('div'), linha = (a, b) => { if (!b) return; const p = el('p'); p.append(el('b', a + ' '), b); t.append(p); };
  if (J.simbolo) { const c = el('canvas'); c.width = c.height = 360; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Símbolo do povo'); const g = c.getContext('2d'); g.fillStyle = '#c9a784'; g.fillRect(0, 0, 360, 360); pintura(g, J.simbolo, 360, { margem: .06 }); d.append(c); } else d.classList.add('sem');
  t.append(el('h3', J.povo)); if (J.regiao) linha('Região de partida:', `${regioes[J.regiao].nome}. ${J.regiaoPorque}.`); linha('Acampamento:', J.motivo); d.append(t);
  if (J.mito) { const m = el('div', null, 'mito'); m.append(el('b', 'Mito de origem'), el('p', J.mito.join(' '))); d.append(m); } return d;
};
ui.diario = (J, cartas) => new Promise(fim => {
  const c = abrirPainel(); c.append(el('h2', 'Diário do povo')); if (J.povo) c.append(ui.ficha(J));
  c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(fileiraSelos(J.selos)); else c.append(el('p', 'Os selos chegam na terceira missão.', 'nota'));
  c.append(el('h3', 'Descobertas')); if (!J.album.length) c.append(el('p', 'Ainda não há nenhuma. Explore o lugar e converse com as pessoas.', 'nota')); J.album.forEach(id => c.append(carta(id, cartas[id])));
  const b = el('button', 'Voltar ao jogo', 'cheio'); b.onclick = () => { ui.fecharPainel(); fim(); }; c.append(b);
});
ui.missaoCompleta = (n, m, premios, novos, salvo) => new Promise(fim => {
  const c = abrirPainel(); c.append(el('p', `Missão ${n} de 3 concluída`, 'nota'), el('h2', m.nome, 'certo'), el('p', m.resumo)); const f = el('div', null, 'premios'), l = el('ul', null, 'resumo'); if (novos.length) f.append(fileiraSelos(novos, true)); c.append(f); premios.forEach(([r, v]) => { const i = el('li'); i.append(el('b', '+' + v), el('span', r)); l.append(i); }); f.append(l); if (salvo) c.append(el('p', 'Progresso salvo neste aparelho. Dá para parar aqui e continuar depois.', 'nota'));
  const b = el('button', 'Continuar a jornada', 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(b); som.acerto();
});
ui.selos = fileiraSelos;
let rm; ui.missao = (n, m) => { const e = $('#missao'); $('#aviso').classList.remove('on'); $('#missao b').textContent = m.nome; $('#missao span').textContent = `Missão ${n} de 3: ${m.disciplina}`; e.classList.add('on'); clearTimeout(rm); rm = setTimeout(() => e.classList.remove('on'), 4200); };

// mapa físico da África com as quatro regiões; devolve a região escolhida
ui.mapa = (titulo, sobre, botao, fora = []) => new Promise(fim => {
  const c = abrirPainel(true), d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t'), M = mapa; const R = Object.keys(regioes);
  d.innerHTML = `<svg viewBox="0 0 ${M.largura} ${M.altura}" role="group" aria-label="Mapa da África"><defs><clipPath id="af"><path d="${M.africa}"/></clipPath></defs><rect width="${M.largura}" height="${M.altura}" fill="#8fbcc0"/><path d="${M.vizinhos}" fill="#d9cdb4"/><path d="${M.africa}" fill="#c9b458"/><g clip-path="url(#af)"><path d="${M.deserto.join('')}" fill="#efd495"/><path d="${M.floresta.join('')}" fill="#4f8a4c"/></g><path d="${M.rios.join('')}" fill="none" stroke="#2c6f9c" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="${M.lago[0]}" cy="${M.lago[1]}" rx="7" ry="8" fill="#2c6f9c"/><path d="M0 ${M.equador}H${M.largura}" stroke="#5a3a2a" stroke-width="1.6" stroke-dasharray="7 6"/><text x="12" y="${M.equador - 7}" font-size="16" fill="#3b2016">Equador</text>${R.map((r, i) => `<g class="reg" data-r="${r}" tabindex="${fora.includes(r) ? -1 : 0}" role="button" aria-label="${regioes[r].nome}" transform="translate(${M.regioes[r]})"${fora.includes(r) ? ' aria-disabled="true"' : ''}><circle r="34" fill="transparent"/><circle class="b" r="21"/><text y="8" text-anchor="middle">${i + 1}</text></g>`).join('')}</svg><p class="legenda"><i style="background:#c9b458"></i>Savana e campos <i style="background:#efd495"></i>Deserto <i style="background:#4f8a4c"></i>Floresta <i style="background:#2c6f9c"></i>Rios</p>`;
  const nome = el('h3', 'Toque em um número do mapa'), tx = el('p', 'Cada número é uma região para conhecer.'), b = el('button', botao, 'cheio'); b.disabled = true; let sel = null; t.append(el('p', sobre, 'nota'), el('h2', titulo), nome, tx, b); c.append(d, t);
  d.querySelectorAll('.reg').forEach(g => { const ir = () => { sel = g.dataset.r; som.toque(); d.querySelectorAll('.reg').forEach(x => x.classList.toggle('sel', x === g)); nome.textContent = regioes[sel].nome; tx.textContent = regioes[sel].texto; b.disabled = fora.includes(sel); }; g.onclick = ir; g.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; });
  b.onclick = () => { som.toque(); fim(sel); };
});
// texto curto e opcional
ui.escrever = (titulo, nota, max) => new Promise(fim => { const c = abrirPainel(), lb = el('label', titulo), t = el('textarea'), ok = el('button', 'Contar o mito', 'cheio'); lb.htmlFor = t.id = 'texto-livre'; t.maxLength = max; t.rows = 3; c.append(lb, t, el('p', nota, 'nota'), ok); ok.onclick = () => { t.blur(); ui.fecharPainel(); fim(t.value.trim().replace(/\s+/g, ' ')); }; });
ui.livre = (montar, largo) => { const c = abrirPainel(largo); montar(c); return c; };

ui.objetivo = (t, n = '', m = null) => { const o = $('#objetivo'); if (m !== null) $('#obj-m').textContent = m; const igual = $('#obj-t').textContent === t; o.hidden = !t; $('#obj-t').textContent = t || ''; $('#obj-n').textContent = n; if (t && !igual) { o.classList.remove('novo'); void o.offsetWidth; o.classList.add('novo'); } };
let ra; ui.aviso = (t, ms = 2600) => { const a = $('#aviso'); $('#missao').classList.remove('on'); a.textContent = t; a.classList.add('on'); clearTimeout(ra); ra = setTimeout(() => a.classList.remove('on'), ms); };
ui.pontos = p => { for (const [k, v] of Object.entries(p)) { const e = $('#p-' + k); e.hidden = !v; if (e.lastChild.textContent !== String(v)) { e.lastChild.textContent = v; e.classList.remove('sobe'); void e.offsetWidth; e.classList.add('sobe'); } } };
