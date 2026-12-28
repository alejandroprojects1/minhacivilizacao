// A busca de imagem: cada palavra tocada muda os resultados. No fim, a dupla escolhe a imagem que diz quem a fez
import { som } from './som.js';
import { ui } from './interface.js';
import { narrar } from './voz.js';
import { rochaPintada } from './oficios.js';
import { FOTOS } from './creditos.js';
const { el } = ui, S = d => `<svg viewBox="0 0 330 220" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${d}</svg>`;
// desenhos simples para os resultados que não servem
const PAREDE = S('<rect width="330" height="220" fill="#d9e4e8"/><path d="M0 0h190v220H0z" fill="#3f8fa8"/><path d="M190 0q10 30-4 60t6 80-6 80" fill="#3f8fa8"/><rect x="150" y="58" width="92" height="34" rx="10" fill="#f3b65c"/><path d="M242 75h26v44h-60v24" fill="none" stroke="#5c5e66" stroke-width="8"/><rect x="199" y="140" width="18" height="66" rx="8" fill="#c4581f"/>');
const CRIANCA = S('<rect width="330" height="220" fill="#fffaf0"/><circle cx="270" cy="46" r="24" fill="#ffd23f"/><g stroke="#ffd23f" stroke-width="6" stroke-linecap="round"><path d="M270 8v-6M308 46h12M297 73l9 9M243 73l-9 9M232 46h-12"/></g><path d="M0 178q80-26 165-6t165-10v58H0z" fill="#6fbf5b"/><path d="M60 170v-62h84v62z" fill="#e8534a"/><path d="M50 110l52-46 52 46z" fill="#7a4a30"/><path d="M92 170v-34h22v34z" fill="#3d1319"/><g fill="none" stroke="#2b4fa8" stroke-width="7" stroke-linecap="round"><circle cx="212" cy="112" r="15"/><path d="M212 127v34M194 142h36M212 161l-13 24M212 161l13 24"/></g>');
const FLORES = S('<rect width="330" height="220" fill="#f7d9e3"/><path d="M130 220l12-84h46l12 84z" fill="#5b93b5"/><g stroke="#5d7a3c" stroke-width="6"><path d="M165 140V84M158 140L112 92M172 140l46-50"/></g><g fill="#c94f7c"><circle cx="165" cy="62" r="27"/><circle cx="102" cy="78" r="24"/><circle cx="230" cy="76" r="24"/></g><g fill="#ffe08a"><circle cx="165" cy="62" r="10"/><circle cx="102" cy="78" r="9"/><circle cx="230" cy="76" r="9"/></g>');
const MURO = S('<rect width="330" height="220" fill="#b9a58c"/><g stroke="#8d7a63" stroke-width="3" fill="none"><path d="M0 44h330M0 88h330M0 132h330M0 176h330M60 0v44M150 0v44M250 0v44M30 44v44M110 44v44M200 44v44M290 44v44M60 88v44M150 88v44M250 88v44M30 132v44M110 132v44M200 132v44M290 132v44M60 176v44M150 176v44M250 176v44"/></g><path d="M40 160q30-110 80-60t70-20 100 20q10 70-70 76T40 160z" fill="#e0457b"/><path d="M76 146q20-60 50-34t52-14 74 12" fill="none" stroke="#2a0e10" stroke-width="13" stroke-linecap="round"/><path d="M76 142q20-60 50-34t52-14 74 12" fill="none" stroke="#ffe14d" stroke-width="7" stroke-linecap="round"/>');
// a cópia sem dono é um desenho do próprio jogo
const copia = () => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 330; c.height = 220; g.fillStyle = '#cfae8a'; g.fillRect(0, 0, 330, 220); g.drawImage((() => { const d = document.createElement('canvas'); d.width = d.height = 512; const h = d.getContext('2d'); h.fillStyle = '#cfae8a'; h.fillRect(0, 0, 512, 512); rochaPintada(h, 512); return d; })(), 0, 170, 512, 341, 0, 0, 330, 220); return c; };
const credito = f => `${f.autor}, ${f.licenca}`;
// o que cada resultado é: as palavras a que ele responde, se é antigo e feito na pedra, o lugar e o crédito
const RESULTADOS = [
  { id: 'capivara', tags: ['pintura', 'rupestre', 'Serra da Capivara'], certo: true, foto: 'capivara' }, { id: 'copia', tags: ['pintura', 'bonita', 'rupestre', 'Serra da Capivara'], erro: 'semAutor', desenho: copia, legenda: 'Pintura rupestre linda', site: 'Autor: não informado' },
  { id: 'lascaux', tags: ['pintura', 'rupestre'], erro: 'lugar', foto: 'lascaux' }, { id: 'maos', tags: ['pintura', 'rupestre'], erro: 'lugar', foto: 'maos' },
  { id: 'quadro', tags: ['pintura', 'bonita'], erro: 'fora', foto: 'quadro' }, { id: 'parede', tags: ['pintura'], erro: 'fora', desenho: PAREDE, legenda: 'Pintura de parede', site: 'Loja de tintas' },
  { id: 'crianca', tags: ['pintura', 'bonita'], erro: 'fora', desenho: CRIANCA, legenda: 'Pintura infantil', site: 'Blog da escola' }, { id: 'flores', tags: ['pintura', 'bonita'], erro: 'fora', desenho: FLORES, legenda: 'Flores para pintar', site: 'Site de desenhos' }, { id: 'muro', tags: ['pintura', 'bonita'], erro: 'fora', desenho: MURO, legenda: 'Pintura no muro', site: 'Página de grafite' }
];
export const buscarImagem = t => new Promise(fim => ui.livre(c => {
  c.classList.add('com-busca'); const usa = new Set(), topo = el('h2', t.pedido), barra = el('div', null, 'busca-b'), lupa = el('span'), campo = el('p'), n = el('b'), fichas = el('div', null, 'palavras'), g = el('div', null, 'imagens'), r = el('p', t.ajuda.vazio, 'pista'); r.setAttribute('role', 'status'); lupa.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="17" cy="17" r="10" fill="none" stroke="#7e2712" stroke-width="5"/><path d="M25 25l10 10" stroke="#7e2712" stroke-width="6" stroke-linecap="round"/></svg>'; barra.append(lupa, campo, n); let dito = '', acabou = false;
  const dizer = (x, voz = true) => { if (x === dito) return; dito = x; r.textContent = x; if (voz) narrar(x, { anciao: true }); };
  const cartao = q => { const b = el('button'), f = FOTOS[q.foto], im = el('div', null, 'mini'); if (f) { const i = el('img'); i.src = f.arquivo; i.alt = f.titulo; im.append(i); } else if (typeof q.desenho === 'function') im.append(q.desenho()); else im.innerHTML = q.desenho; b.dataset.id = q.id; b.append(im, el('strong', f ? f.titulo : q.legenda), el('span', f ? credito(f) : q.site)); b.onclick = () => escolher(q, b); return b; };
  const C = new Map(RESULTADOS.map(q => [q, cartao(q)]));
  const buscar = () => {
    const L = usa.size ? RESULTADOS.filter(q => [...usa].every(p => q.tags.includes(p))) : []; campo.replaceChildren(...(usa.size ? [...usa].map(p => el('i', p)) : [el('span', t.barra)])); n.textContent = usa.size ? `${L.length} ${L.length === 1 ? 'imagem' : t.buscar}` : ''; g.replaceChildren(...L.map(q => C.get(q))); C.forEach(b => { b.disabled = false; b.classList.remove('nao'); });
    dizer(!usa.size ? t.ajuda.vazio : usa.has('bonita') ? t.ajuda.bonita : usa.has('Serra da Capivara') ? t.ajuda.escolher : usa.has('rupestre') ? t.ajuda.perto : t.ajuda.muitas);
  };
  function escolher(q, b) {
    if (acabou) return; if (!q.certo) { som.erro(); b.disabled = true; b.classList.add('nao'); return dizer(t.erros[q.erro]); }
    acabou = true; som.acerto(); b.classList.add('sim'); [...g.children].forEach(x => { if (x !== b) x.remove(); }); const f = FOTOS[q.foto], d = el('div', null, 'ficha-i'); d.append(el('p', `Título: ${f.titulo}`), el('p', `Autoria: ${f.autor}`), el('p', `Licença: ${f.licenca}`), el('p', `Fonte: ${f.fonte}`)); g.classList.add('uma'); g.append(d); fichas.remove(); dizer(t.certo); const ok = el('button', 'Continuar', 'cheio'); ok.onclick = () => { som.toque(); ui.fecharPainel(); fim(q.id); }; c.append(ok); ok.focus({ preventScroll: true });
  }
  t.palavras.forEach(p => { const b = el('button', p); b.setAttribute('aria-pressed', 'false'); b.onclick = () => { if (acabou) return; usa.has(p) ? usa.delete(p) : usa.add(p); b.setAttribute('aria-pressed', usa.has(p)); som.toque(); buscar(); }; fichas.append(b); }); c.append(topo, barra, fichas, r, g); buscar();
}));
