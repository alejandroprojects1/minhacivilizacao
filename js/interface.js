// Painéis: conversa, perguntas, cartas, objetivo e avisos
import { som } from './som.js';
import { mapa } from './mapa-africa.js';
import { regioes, selos, observar } from './conteudo.js';
import { pintura } from './simbolo.js';
const $ = s => document.querySelector(s);
const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
export const ui = { $, el, etapas: [] };   // etapas: os cinco passos da jornada aberta

// conversa: mostra as falas uma a uma
ui.aoFalar = () => {};   // avisa o cenário quando alguém começa e termina de falar
ui.falar = (nome, linhas, voz = false) => new Promise(fim => {
  const cx = $('#conversa'), tx = $('#fala'), bt = $('#seguir'); $('#quem').textContent = nome; cx.hidden = false; let i = 0, n = 0, rel;
  const calar = () => { clearInterval(rel); ui.aoFalar(false); };
  const mostrar = () => { n = 0; clearInterval(rel); ui.aoFalar(true); let q = 0; rel = setInterval(() => { n += 2; tx.textContent = linhas[i].slice(0, n); if (voz && q++ % 5 === 0) som.voz(); if (n >= linhas[i].length) calar(); }, 26); };
  const avancar = () => { if (n < linhas[i].length) { n = 999; calar(); tx.textContent = linhas[i]; return; } som.toque(); if (++i >= linhas.length) { cx.hidden = true; cx.onclick = null; removeEventListener('keydown', tecla); fim(); } else mostrar(); };
  const tecla = e => { if (e.repeat || (e.code !== 'KeyE' && e.target.tagName === 'BUTTON')) return; if (/^(KeyE|Enter|Space)$/.test(e.code)) { e.preventDefault(); avancar(); } };
  cx.onclick = avancar; setTimeout(() => addEventListener('keydown', tecla), 60); mostrar(); bt.focus({ preventScroll: true });
});

const abrirPainel = (largo = false) => { const p = $('#painel'), c = $('#painel .corpo'); c.className = largo ? 'corpo largo' : 'corpo'; p.classList.remove('ronda'); c.replaceChildren(); p.hidden = false; c.scrollTop = 0; return c; };
ui.fecharPainel = () => { $('#painel').hidden = true; ui.aoFalar(false); };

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
// colar do conhecimento: uma conta para cada saber (0 História, 1 Geografia, 2 Inclusão Digital, 3 olhar atento)
const CONTAS = ['#d8572c', '#35a08e', '#6f92e6', '#f6ecd9'], TOTAL = 8;
ui.colar = (contas, nova = false) => {
  const c = contas.filter(x => x < 3), n = TOTAL, extra = contas.includes(3), W = 26 * n + 20, P = i => { const t = (i + .5) / n; return [10 + t * (W - 20), 9 + Math.sin(t * Math.PI) * 20]; };
  const d = el('div', null, 'colar'); d.setAttribute('role', 'img'); d.setAttribute('aria-label', `Colar do conhecimento: ${c.length} de ${n} contas${extra ? ' e uma concha' : ''}`);
  d.innerHTML = `<svg viewBox="0 0 ${W} ${extra ? 52 : 42}" aria-hidden="true"><path d="M2 3Q${W / 2} 57 ${W - 2} 3" fill="none" stroke="#c99a63" stroke-width="2.5"/>${Array.from({ length: n }, (_, i) => { const [x, y] = P(i); return i < c.length ? `<g class="${nova && i === c.length - 1 ? 'nova' : ''}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="10" fill="${CONTAS[c[i]]}"/><circle cx="${x - 3}" cy="${y - 3.5}" r="2.6" fill="#fff" opacity=".55"/></g>` : `<circle cx="${x}" cy="${y}" r="7" fill="#3d1319" stroke="#a5714f" stroke-width="2"/>`; }).join('')}${extra ? `<path d="M${W / 2} 36c-7 4-7 12 0 15 7-3 7-11 0-15z" fill="${CONTAS[3]}"/>` : ''}</svg>`; return d;
};
// pergunta do ancião: ele fica à vista, e o painel ocupa só um lado da tela
// julgar(i) devolve { certo, titulo, texto, botao }
// passos e contexto servem ao olhar geográfico: [lista de passos, qual está aceso] e o que se vê na paisagem
ui.perguntar = ({ sobre, pergunta, opcoes, fora = [], dica = '', contas = null, passos = null, contexto = '' }, julgar) => new Promise(fim => {
  const c = abrirPainel(); $('#painel').classList.add('ronda'); const topo = el('div', null, 'topo-r'), h = el('h2', pergunta), g = el('div', null, 'opcoes'), pista = el('p', null, 'pista'), baixa = innerHeight <= 430, bp = el('button', baixa ? 'Pista' : 'Pedir uma pista', 'vazio'); let colar = contas ? ui.colar(contas()) : null; topo.append(el('p', sobre, 'nota')); if (colar) topo.append(colar); pista.hidden = true; pista.setAttribute('role', 'status');
  const falar = t => { ui.aoFalar(true); let n = Math.min(18, Math.ceil(t.length / 8)); const id = setInterval(() => { if (c.contains(h) && n-- > 0) som.voz(); else { clearInterval(id); ui.aoFalar(false); } }, 150); };
  opcoes.forEach((o, i) => { const b = el('button', o); if (fora.includes(i)) b.disabled = true; b.onclick = () => {
    const r = julgar(i); [...g.children].forEach(x => { if (x !== b) x.remove(); }); b.disabled = true; b.classList.add(r.certo ? 'sim' : 'nao'); bp.remove(); pista.remove(); c.classList.add('respondida'); if (r.certo) { if (colar) { const novo = ui.colar(contas(), true); colar.replaceWith(novo); colar = novo; som.conta(); } som.acerto(); } else som.erro();
    const d = el('div', null, 'resposta'), ok = el('button', r.botao, 'cheio'); d.setAttribute('role', 'status'); d.append(el('h3', r.titulo, r.certo ? 'certo' : 'tente'), el('p', r.texto)); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(i); }; c.append(d, ok); ok.focus({ preventScroll: true }); c.scrollTop = 0;
  }; g.append(b); });
  bp.onclick = () => { bp.remove(); pista.textContent = dica; pista.hidden = false; pista.scrollIntoView({ block: 'nearest' }); som.toque(); falar(dica); }; c.append(topo); if (passos) c.append(ui.passosDoOlhar(...passos)); if (contexto) c.append(el('p', contexto, 'contexto')); c.append(h, g, pista); if (dica) (baixa ? topo : c).append(bp); falar(pergunta);
});
ui.passosDoOlhar = (nomes, aceso) => { const l = el('ol', null, 'olhar'); nomes.forEach((n, i) => { const li = el('li', n, i < aceso ? 'feita' : i === aceso ? 'agora' : ''); if (i === aceso) li.setAttribute('aria-current', 'step'); l.append(li); }); return l; };
ui.retorno = (certo, titulo, texto, botao = 'Continuar') => new Promise(fim => {
  const c = abrirPainel(); c.append(el('h2', titulo, certo ? 'certo' : 'tente'), el('p', texto)); const b = el('button', botao, 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(b); b.focus({ preventScroll: true }); certo ? som.acerto() : som.erro();
});

const DES = {
  fossil: '<path d="M18 62C8 44 18 20 46 16c26-3 42 10 44 26 8 2 9 10 4 15 4 6 10 14 11 24-9 4-20 4-28 1-3-7-10-8-15-6-8 4-14 3-18 1-10 0-20-4-26-15z" fill="#e6cf9f"/><path d="M76 44c5-6 13-4 14 2 0 8-5 13-10 12-5-2-7-8-4-14z" fill="#2c140b"/><path d="M44 18l4 12-5 9 7 11" fill="none" stroke="#7a4f2d" stroke-width="2"/>',
  biface: '<path d="M62 8c18 20 32 44 28 62-3 16-18 24-32 21-17-3-25-17-21-35C41 38 50 20 62 8z" fill="#8d8279"/><path d="M62 8L48 40l13 9zM48 40L37 58l16 5zM61 49l14-8-6 23zM53 63l16 1-12 27z" fill="#b0a497"/><path d="M62 8l13 33-14 8zM75 41l15 25-21-2zM69 64l21 2-33 25z" fill="#5f544e"/>',
  ocre: '<path d="M20 74c2-22 18-34 40-34s42 14 42 34c0 10-20 16-42 16S18 84 20 74z" fill="#a5341a"/><path d="M34 62c8-10 20-14 32-12" fill="none" stroke="#d8674a" stroke-width="5" stroke-linecap="round"/><path d="M74 14l14 34M84 10l10 32" stroke="#e6cf9f" stroke-width="6" stroke-linecap="round"/>',
  mito: '<path d="M22 70l18-34 26 12 20-30 16 26" fill="none" stroke="#f3c67a" stroke-width="2.5"/><g fill="#fff3cf"><circle cx="22" cy="70" r="5"/><circle cx="40" cy="36" r="5"/><circle cx="66" cy="48" r="5"/><circle cx="86" cy="18" r="5"/><circle cx="102" cy="44" r="5"/></g><path d="M52 92c-6-10 4-14 6-24 8 8 14 14 8 24z" fill="#f2801f"/>',
  abrigo: '<path d="M12 84C14 44 34 18 60 18s46 26 48 66z" fill="#c99c4c"/><path d="M46 84c0-20 5-32 14-32s14 12 14 32z" fill="#2a1420"/><path d="M60 18C44 34 32 56 28 84M60 18c16 16 28 38 32 66M60 18v34" fill="none" stroke="#7a5638" stroke-width="3"/>',
  olhar: '<path d="M6 82c18-20 30-24 46-14 14 8 34-10 62 0v32H6z" fill="#5d7a3c"/><path d="M60 94c-6-12 8-16 0-28" fill="none" stroke="#e6cf9f" stroke-width="7" stroke-linecap="round"/><path d="M14 38c14-22 78-22 92 0-14 22-78 22-92 0z" fill="#fdf1da"/><circle cx="60" cy="38" r="15" fill="#35a08e"/><circle cx="60" cy="38" r="7" fill="#1f0b12"/><circle cx="65" cy="33" r="3" fill="#fff"/>',
  plantas: '<path d="M60 92V34" stroke="#5a6b30" stroke-width="5" stroke-linecap="round"/><g fill="#8fae4e"><path d="M60 78C40 78 26 66 22 50c18 0 34 8 38 28zM60 78c20 0 34-12 38-28-18 0-34 8-38 28zM60 54C46 52 36 42 34 28c14 2 24 10 26 26zM60 54c14-2 24-12 26-26-14 2-24 10-26 26z"/></g><path d="M60 34c-6-8-4-18 0-24 4 6 6 16 0 24z" fill="#a9c766"/>',
  rastro: '<path d="M20 92q30-10 40-36t44-40" fill="none" stroke="#b98352" stroke-width="22" stroke-linecap="round"/><g fill="#4a2716"><path d="M26 90c-5-2-4-11 1-16 3 5 3 13-1 16zM33 89c5-1 7-9 3-16-4 4-6 12-3 16zM50 62c-5-2-4-11 1-16 3 5 3 13-1 16zM57 63c5 0 7-9 4-16-4 4-6 12-4 16zM84 34c-5-3-3-11 3-15 2 5 1 13-3 15zM91 36c5 0 8-8 6-15-5 3-8 11-6 15z"/></g>',
  arpao: '<path d="M16 88L80 28" stroke="#7a5638" stroke-width="6" stroke-linecap="round"/><path d="M74 34l30-26-10 14 2 6-8 1 0 7-8 0-1 6z" fill="#f0e2c2" stroke="#8a6a4e" stroke-width="1.5"/><path d="M66 74c12-16 32-12 40 0-8 12-28 16-40 0l-12 9V65z" fill="#6f92a8"/><circle cx="95" cy="71" r="2.6" fill="#1f0b12"/>',
  fogo: '<path d="M30 86l60-14M30 72l60 14" stroke="#7a5638" stroke-width="9" stroke-linecap="round"/><path d="M60 80c-24 0-30-20-16-36 2 9 7 11 9 11 0-18 4-30 16-42 0 18 22 28 18 48-2 13-13 19-27 19z" fill="#f2801f"/><path d="M61 80c-12 0-15-10-8-19 3 5 5 6 7 6 0-9 3-14 8-19 1 9 9 14 7 23-2 6-7 9-14 9z" fill="#ffd77a"/>',
  lagos: '<path d="M4 34q28-16 56-6t56-4v68H4z" fill="#c98f52"/><path d="M60 40q34 0 40 16t-30 24-52-10 10-26 32-4z" fill="#8a5a38"/><path d="M34 60q24-14 48-2 8 12-20 16t-28-14z" fill="#4f9ab0"/><path d="M30 48l-8 10M92 50l8 12M46 80l-4 8M84 76l8 8" stroke="#5a3420" stroke-width="2.5"/><circle cx="92" cy="20" r="10" fill="#fff0c0"/>',
  sombra: '<ellipse cx="60" cy="72" rx="52" ry="20" fill="#d9b36a"/><circle cx="100" cy="18" r="11" fill="#ffd77a"/><path d="M60 72L18 80" stroke="#5a3a26" stroke-width="6" stroke-linecap="round" opacity=".7"/><path d="M60 74V22" stroke="#7b5534" stroke-width="6" stroke-linecap="round"/><g fill="#f3ead8" stroke="#8a6a4e"><circle cx="60" cy="56" r="4"/><circle cx="60" cy="88" r="4"/><circle cx="24" cy="72" r="4"/><circle cx="96" cy="72" r="4"/></g>',
  portas: '<rect x="6" y="6" width="108" height="88" rx="12" fill="#7fb4bf"/><path d="M6 20q30-6 40 4l10 30 14 20-20 20H18q-12 0-12-12z" fill="#e6cf95"/><path d="M52 14q30-10 62-2v52q-20 12-36 8L62 44z" fill="#e6cf95"/><path d="M40 72q18-6 22-8t30-4" fill="none" stroke="#a5341a" stroke-width="5" stroke-linecap="round"/><path d="M30 60q4-30 22-42t34 14" fill="none" stroke="#5a3a2a" stroke-width="4" stroke-dasharray="6 6"/>',
  avestruz: '<path d="M10 16q50 92 100 0" fill="none" stroke="#c99a63" stroke-width="3"/><g fill="#f6ecd9" stroke="#b98f68" stroke-width="2"><circle cx="16" cy="26" r="8"/><circle cx="28" cy="42" r="8"/><circle cx="43" cy="55" r="8"/><circle cx="60" cy="61" r="8"/><circle cx="77" cy="55" r="8"/><circle cx="92" cy="42" r="8"/><circle cx="104" cy="26" r="8"/></g><g fill="#5a3b26"><circle cx="16" cy="26" r="2"/><circle cx="28" cy="42" r="2"/><circle cx="43" cy="55" r="2"/><circle cx="60" cy="61" r="2"/><circle cx="77" cy="55" r="2"/><circle cx="92" cy="42" r="2"/><circle cx="104" cy="26" r="2"/></g>',
  herdeiros: '<circle cx="60" cy="50" r="42" fill="#7fb4bf"/><path d="M52 20q20-4 26 12l8 6-8 18-10 24-10-14-2-16-14-4q-2-20 10-26z" fill="#e0b25c"/><g fill="none" stroke="#a5341a" stroke-width="3.500" stroke-linecap="round"><path d="M66 42q20-20 34-8M66 42q22 4 30 22M66 42Q50 20 28 24M66 42Q44 52 24 60"/></g><g fill="#7e2712"><circle cx="66" cy="42" r="6"/><circle cx="100" cy="34" r="4.500"/><circle cx="96" cy="64" r="4.500"/><circle cx="28" cy="24" r="4.500"/><circle cx="24" cy="60" r="4.500"/></g>',
  espiga: '<path d="M38 96Q36 60 40 44M82 96q2-30-6-46" fill="none" stroke="#b98d3a" stroke-width="4" stroke-linecap="round"/><g fill="#f0c45c" stroke="#8a5a1e" stroke-width="1.500"><path d="M76 50q-9-3-7-13 9 2 7 13zM76 50q9-3 7-13-9 2-7 13zM76 38q-9-3-7-13 9 2 7 13zM76 38q9-3 7-13-9 2-7 13zM76 26q-7-6 0-15 7 9 0 15z"/><path d="M40 44q-9-3-7-13 9 2 7 13zM40 32q7-5 5-14-8 3-5 14z"/><path d="M22 62q-7-5-3-13 7 4 3 13zM56 74q-7-5-3-13 7 4 3 13zM24 86q-7-5-3-13 7 4 3 13z"/></g><path d="M70 12l-4-9M76 10V2M82 12l4-9" stroke="#e2b652" stroke-width="2" stroke-linecap="round"/>',
  cao: '<path d="M10 90h100" stroke="#5a3420" stroke-width="6" stroke-linecap="round"/><path d="M88 88V60q0-14-12-18l2-16-10 8-8-9-2 14q-8 6-8 12l-10 4 2 8 14 3q-14 8-16 22z" fill="#c98a4c"/><path d="M44 88q2-14 16-22l8 4-4 18z" fill="#efdcb8"/><path d="M88 84q14-4 12-22" fill="none" stroke="#c98a4c" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="47" r="2.800" fill="#1f0b12"/><circle cx="42" cy="56" r="3.400" fill="#1f0b12"/><path d="M78 26l-10 8 10 10z" fill="#8a5a30"/>',
  sambaqui: '<path d="M0 78h120v22H0z" fill="#4f9ab0"/><path d="M6 80Q30 26 62 24q34 0 54 56z" fill="#e3d3b2"/><path d="M18 66q40-14 86 0M30 50q28-10 60 0M10 76q50-12 102 0" fill="none" stroke="#8a7458" stroke-width="3"/><g fill="#fdf6e6" stroke="#a58a66" stroke-width="1.200"><path d="M34 60q6-10 12 0zM62 58q6-10 12 0zM50 44q6-10 12 0zM76 72q6-10 12 0zM26 74q6-10 12 0zM54 74q6-10 12 0z"/></g><path d="M56 24q2-8 6-12 6 4 8 12z" fill="#a5713f"/><path d="M84 26v-9" stroke="#5a3420" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="13" r="4" fill="#5a3420"/>',
  visto: '<rect x="8" y="6" width="104" height="88" rx="8" fill="#e9d2ac"/><path d="M38 34q8-20 22-6 14-14 22 6z" fill="#c4581f"/><path d="M60 26v-8M52 26l-5-7M68 26l5-7" stroke="#a5341a" stroke-width="3" stroke-linecap="round"/><g fill="#a5341a"><path d="M16 44h16v12H16zM36 44h18v14H36zM58 44h14v12H58zM76 44h26v14H76zM16 60h22v12H16zM42 62h16v12H42zM62 60h18v14H62zM84 62h18v11H84zM18 77h16v10H18zM38 78h22v9H38zM64 78h14v9H64zM82 77h18v10H82z"/></g><g fill="#e9d2ac"><path d="M20 48h8v4h-8zM41 49h8v4h-8zM62 48h6v4h-6zM82 49h14v4H82zM21 64h12v4H21zM46 66h8v4h-8zM66 65h10v4H66zM88 66h10v4H88z"/></g>',
  terrapreta: '<path d="M0 34h120v66H0z" fill="#b5754a"/><path d="M0 34h120v32q-14 8-30 2t-30 4-32-2-28 0z" fill="#2c1a14"/><g fill="#c4581f"><path d="M22 46l12-3 2 9-11 3zM78 56l10 3-3 8-9-3z"/></g><g fill="#f3ead8"><path d="M50 58q7-7 13 0-6 5-13 0zM96 44q5-5 10 0-5 4-10 0z"/></g><path d="M44 34V14M84 34V10" stroke="#5a6b30" stroke-width="4" stroke-linecap="round"/><g fill="#8fae4e"><path d="M44 24Q30 22 28 10q14 0 16 14zM44 20q14-2 16-14-14 0-16 14zM84 22Q70 20 68 6q14 2 16 16zM84 18q14-2 16-14-14 0-16 14z"/></g><path d="M44 34q-6 12-12 16M44 34q4 10 8 16M84 34q-4 12-8 16M84 34q6 10 10 12" fill="none" stroke="#c9a878" stroke-width="2.500" stroke-linecap="round"/>',
  mao: '<rect x="8" y="6" width="104" height="88" rx="14" fill="#cdaa86"/><path d="M60 10c30 0 44 18 42 42S84 92 58 90 16 70 18 46 34 10 60 10z" fill="#a5341a"/><path d="M46 82c-4-8-10-16-16-23-4-6 2-10 7-6l9 8-4-28c-1-7 7-8 9-1l5 20 1-26c0-7 9-7 9 0l1 26 6-21c2-6 10-4 8 3l-5 25 7-10c4-5 10-2 7 4-6 11-9 20-12 29z" fill="#cdaa86"/>'
};
ui.carta = (id, c) => carta(id, c);
const carta = (id, c) => { const d = el('article', null, 'carta'); d.innerHTML = `<svg viewBox="0 0 120 100" aria-hidden="true">${DES[id]}</svg>`; const t = el('div'); t.append(el('h3', c.nome), el('p', c.texto)); d.append(t); return d; };
ui.descoberta = (titulo, lista) => new Promise(fim => { const c = abrirPainel(); c.append(el('h2', titulo)); lista.forEach(([id, x]) => c.append(carta(id, x))); const b = el('button', 'Guardar no álbum', 'cheio'); b.onclick = () => { som.colher(); ui.fecharPainel(); fim(); }; c.append(b); });

// ---------- selos, ficha e diário
const ICONE = {
  comunicacao: '<path d="M20 24h40v26H42L31 60V50H20z"/><path d="M28 33h24M28 41h15"/>',
  identidade: '<path d="M27 46V28a4 4 0 0 1 8 0v12-18a4 4 0 0 1 8 0v18-15a4 4 0 0 1 8 0v17-9a4 4 0 0 1 8 0v15c0 11-7 17-16 17-10 0-14-6-21-17-3-5 2-8 5-4z"/>',
  religiosidade: '<path d="M40 62c-13 0-17-13-9-22 1 5 4 6 5 6 0-9 2-15 8-21 0 9 13 14 11 26-1 7-7 11-15 11z"/><path d="M22 20v8M18 24h8M59 15v8M55 19h8"/>',
  alimentacao: '<path d="M18 40c8-14 26-14 36 0-10 14-28 14-36 0zM54 40l10-9v18z"/><path d="M27 38h.1M36 32c3 5 3 11 0 16"/><path d="M30 60c4-6 16-6 20 0"/>',
  tecnologia: '<path d="M40 15c9 10 14 22 12 31-2 8-8 12-14 11-8-1-12-9-10-18 1-9 6-18 12-24z"/><path d="M40 15l-5 17 8 6-6 19M43 38l9 4"/>',
  cultura: '<path d="M22 30c0-5 8-9 18-9s18 4 18 9-8 9-18 9-18-4-18-9z"/><path d="M22 30l5 27c2 4 24 4 26 0l5-27M27 40l10 17M53 40L43 57"/>',
  populacao: '<circle cx="40" cy="27" r="7"/><path d="M27 58V48q0-9 13-9t13 9v10"/><circle cx="23" cy="34" r="5"/><path d="M15 56v-6q0-6 7-7"/><circle cx="57" cy="34" r="5"/><path d="M65 56v-6q0-6-7-7"/>',
  relacoes: '<path d="M16 34l10-6 12 6 10-6 16 6"/><path d="M16 50l8 2 11 9q4 2 6-2l11-6 12-3"/><path d="M38 34L29 43q4 5 9 0l4-3 12 11"/>',
  territorio: '<path d="M40 62C28 46 24 40 24 32a16 16 0 0 1 32 0c0 8-4 14-16 30z"/><circle cx="40" cy="32" r="6"/><path d="M18 56l-4 8h52l-4-8"/>',
  moradia: '<path d="M16 40l24-22 24 22"/><path d="M23 36v24h34V36"/><path d="M35 60V47q5-5 10 0v13"/>',
  ambiente: '<path d="M40 16c10 11 14 18 14 25a14 14 0 0 1-28 0c0-7 4-14 14-25z"/><path d="M40 54V38M40 46l-6-5M40 42l6-5"/><path d="M20 62q5-4 10 0t10 0 10 0 10 0"/>',
  saude: '<path d="M40 60V30M40 46c-10 0-16-6-17-15 10 0 16 5 17 15zM40 40c9 0 15-6 16-15-9 0-15 5-16 15z"/><path d="M29 60h22"/>'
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
  c.append(el('h3', `Selos: ${J.selos.length} de 20`)); if (J.selos.length) c.append(fileiraSelos(J.selos)); else c.append(el('p', 'Os selos chegam na etapa 3.', 'nota'));
  c.append(el('h3', 'Colar do conhecimento'), ui.colar(J.contas), el('p', 'Cada conta é uma pergunta do ancião que vocês acertaram.', 'nota'));
  c.append(el('h3', 'Descobertas')); if (!J.album.length) c.append(el('p', 'Ainda não há nenhuma. Explore o lugar e converse com as pessoas.', 'nota')); J.album.forEach(id => c.append(carta(id, cartas[id])));
  const tot = Object.keys(observar).length; c.append(el('h3', `Olhar atento: ${J.vistos.length} de ${tot}`)); if (!J.vistos.length) c.append(el('p', 'Na etapa 4, o ancião vai pedir que vocês observem sete detalhes.', 'nota'));
  const lv = el('ul', null, 'vistos'); J.vistos.forEach(i => { const li = el('li'); li.append(el('b', observar[i].nome), el('span', observar[i].saber)); lv.append(li); }); if (J.vistos.length) c.append(lv);
  const b = el('button', 'Voltar ao jogo', 'cheio'); b.onclick = () => { ui.fecharPainel(); fim(); }; c.append(b);
});
// lista dos cinco passos: "atual" vai de 1 a 5; 6 quer dizer que a jornada terminou
ui.trilha = atual => { const l = el('ol', null, 'trilha'); ui.etapas.forEach(([n, q], i) => { const e = i + 1 < atual ? 'feita' : i + 1 === atual ? 'agora' : '', li = el('li', null, e), d = el('div'); d.append(el('strong', n), el('p', q)); li.append(el('b', e === 'feita' ? '✓' : i + 1), d); if (e) li.append(el('em', e === 'feita' ? 'Concluída' : 'Agora')); l.append(li); }); return l; };
ui.passo = n => { document.querySelectorAll('#obj-p i').forEach((e, i) => e.className = i + 1 < n ? 'feita' : i + 1 === n ? 'agora' : ''); };
ui.caminho = (atual, titulo, nota, botao, vistos = null) => new Promise(fim => {
  const c = abrirPainel(); c.append(el('h2', titulo), el('p', nota), ui.trilha(atual)); if (vistos) c.append(ui.detalhes(vistos));
  const b = el('button', botao, 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(b); if (atual > 1) c.querySelector('.agora')?.scrollIntoView({ block: 'nearest' });
});
ui.detalhes = vistos => { const d = el('div'), l = el('ul', null, 'checar'); Object.entries(observar).forEach(([i, o]) => { const ok = vistos.includes(i); l.append(el('li', `${ok ? '✓' : '○'} ${o.nome}`, ok ? 'feita' : '')); }); d.append(el('h3', `Detalhes observados: ${vistos.length} de ${Object.keys(observar).length}`), l); return d; };
ui.missaoCompleta = (n, m, premios, novos, salvo, contas) => new Promise(fim => {
  const c = abrirPainel(); c.append(el('p', `Etapa ${n} de 5 concluída`, 'nota'), el('h2', m.nome, 'certo'), el('p', m.resumo)); const f = el('div', null, 'premios'), l = el('ul', null, 'resumo'); if (novos.length) f.append(fileiraSelos(novos, true)); c.append(f); premios.forEach(([r, v]) => { const i = el('li'); i.append(el('b', '+' + v), el('span', r)); l.append(i); }); f.append(l); c.append(ui.colar(contas)); if (salvo) c.append(el('p', 'Progresso salvo neste aparelho. Dá para parar aqui e continuar depois.', 'nota'));
  const b = el('button', `Ir para a etapa ${n + 1}: ${ui.etapas[n][0]}`, 'cheio'); b.onclick = () => { som.toque(); ui.fecharPainel(); fim(); }; c.append(b); som.acerto();
});
ui.selos = fileiraSelos;
let rm; ui.missao = (n, m) => { const e = $('#missao'); $('#aviso').classList.remove('on'); $('#missao b').textContent = m.nome; $('#missao span').textContent = `Etapa ${n} de 5: ${m.disciplina}`; e.classList.add('on'); clearTimeout(rm); rm = setTimeout(() => e.classList.remove('on'), 4200); };

// mapa físico da África com as quatro regiões; devolve a região escolhida
ui.mapa = (titulo, sobre, botao, fora = []) => new Promise(fim => {
  const c = abrirPainel(true), d = el('div', null, 'mapa'), t = el('div', null, 'mapa-t'), M = mapa; const R = Object.keys(regioes);
  d.innerHTML = `<svg viewBox="0 0 ${M.largura} ${M.altura}" role="group" aria-label="Mapa da África"><defs><clipPath id="af"><path d="${M.africa}"/></clipPath></defs><rect width="${M.largura}" height="${M.altura}" fill="#8fbcc0"/><path d="${M.vizinhos}" fill="#d9cdb4"/><path d="${M.africa}" fill="#c9b458"/><g clip-path="url(#af)"><path d="${M.deserto.join('')}" fill="#efd495"/><path d="${M.floresta.join('')}" fill="#4f8a4c"/></g><path d="${M.rios.join('')}" fill="none" stroke="#2c6f9c" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="${M.lago[0]}" cy="${M.lago[1]}" rx="7" ry="8" fill="#2c6f9c"/><path d="M0 ${M.equador}H${M.largura}" stroke="#5a3a2a" stroke-width="1.6" stroke-dasharray="7 6"/><text x="12" y="${M.equador - 7}" font-size="16" fill="#3b2016">Equador</text>${R.map((r, i) => `<g class="reg" data-r="${r}" tabindex="${fora.includes(r) ? -1 : 0}" role="button" aria-label="${regioes[r].nome}" transform="translate(${M.regioes[r]})"${fora.includes(r) ? ' aria-disabled="true"' : ''}><circle r="34" fill="transparent"/><circle class="b" r="21"/><text y="8" text-anchor="middle">${i + 1}</text></g>`).join('')}</svg><p class="legenda"><i style="background:#c9b458"></i>Savana e campos <i style="background:#efd495"></i>Deserto <i style="background:#4f8a4c"></i>Floresta <i style="background:#2c6f9c"></i>Rios</p>`;
  const nome = el('h3', 'Toque em um número do mapa'), tx = el('p', 'Cada número é uma região para conhecer.'), b = el('button', botao, 'cheio'); b.disabled = true; let sel = null; t.append(el('p', sobre, 'nota'), el('h2', titulo), nome, tx, b); c.append(d, t);
  d.querySelectorAll('.reg').forEach(g => { const ir = () => { sel = g.dataset.r; som.toque(); d.querySelectorAll('.reg').forEach(x => x.classList.toggle('sel', x === g)); nome.textContent = regioes[sel].nome; tx.textContent = regioes[sel].texto; b.disabled = fora.includes(sel); }; g.onclick = ir; g.onkeydown = e => { if (/^(Enter|Space)$/.test(e.code)) { e.preventDefault(); ir(); } }; });
  b.onclick = () => { som.toque(); fim(sel); };
});
// texto curto e opcional
ui.escrever = (titulo, nota, max, { botao = 'Contar o mito', min = 0, modelo = '' } = {}) => new Promise(fim => { const c = abrirPainel(), lb = el('label', titulo), t = el('textarea'), ok = el('button', botao, 'cheio'); t.placeholder = modelo; const ver = () => { ok.disabled = t.value.trim().length < min; }; t.oninput = ver; ver(); lb.htmlFor = t.id = 'texto-livre'; t.maxLength = max; t.rows = 3; c.append(lb, t, el('p', nota, 'nota'), ok); ok.onclick = () => { t.blur(); ui.fecharPainel(); fim(t.value.trim().replace(/\s+/g, ' ')); }; });
ui.livre = (montar, largo) => { const c = abrirPainel(largo); montar(c); return c; };

ui.objetivo = (t, n = '', m = null) => { const o = $('#objetivo'); if (m !== null) $('#obj-m').textContent = m; const igual = $('#obj-t').textContent === t; o.hidden = !t; $('#obj-t').textContent = t || ''; $('#obj-n').textContent = n; if (t && !igual) { o.classList.remove('novo'); void o.offsetWidth; o.classList.add('novo'); } };
let ra; ui.aviso = (t, ms = 2600) => { const a = $('#aviso'); $('#missao').classList.remove('on'); a.textContent = t; a.classList.add('on'); clearTimeout(ra); ra = setTimeout(() => a.classList.remove('on'), ms); };
ui.pontos = p => { for (const [k, v] of Object.entries(p)) { const e = $('#p-' + k); e.hidden = !v; if (e.lastChild.textContent !== String(v)) { e.lastChild.textContent = v; e.classList.remove('sobe'); void e.offsetWidth; e.classList.add('sobe'); } } };
