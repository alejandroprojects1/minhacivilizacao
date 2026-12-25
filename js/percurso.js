// O percurso da Corrida do Conhecimento: sorteia os obstáculos e garante que sempre exista um caminho possível.
// Não desenha nada, para poder ser testado sozinho.
export const LARGURA = 2.1, CHEGADA = 1200, RAIAS = [-1, 0, 1];
export const PAISAGENS = [{ id: 'savana', de: 0 }, { id: 'mata', de: 400 }, { id: 'areia', de: 800 }];
export const paisagemEm = d => d < 400 ? 0 : d < 800 ? 1 : 2;
// metros por segundo: a corrida fica mais rápida aos poucos
export const velocidade = d => 8.6 + 4.6 * Math.min(1, Math.max(0, d) / 1050);

// o que fazer diante de cada obstáculo: "desviar" (não passa), "pular" ou "abaixar"
export const COMO = { pedra: 'desviar', cupim: 'desviar', tronco: 'pular', espinho: 'pular', riacho: 'pular', galho: 'abaixar', bicho: 'desviar' };
// metade do comprimento de cada um, em metros, na direção da corrida
export const FUNDO = { pedra: .75, cupim: .7, tronco: .3, espinho: .45, riacho: 1.05, galho: .25 };

// ---------- as manadas: em cada paisagem, um grupo cruza a pista na diagonal
// Cada animal tem um lugar de encontro (x, d): é onde ele está no instante em que a pessoa passa por ali. Como o passo dele
// acompanha o da pessoa, a brecha sorteada existe sempre, mesmo com a corrida mais lenta ou mais rápida.
export const BICHOS = ['zebra', 'gnu', 'orix'], DE_LADO = .5, DE_FRENTE = .4;
export function ondeBicho(b, d) { const s = b.d - d, falta = s > 0; return { x: b.x - b.lado * DE_LADO * s * (falta ? 1 : .3), d: b.d + DE_FRENTE * s * (falta ? 1 : 1.6) }; }
// o corpo do animal é comprido: mede ao longo e através dele
const RUMO = Math.hypot(DE_LADO, DE_FRENTE), CO = DE_LADO / RUMO, SE = DE_FRENTE / RUMO;
export function encosta(b, x, d, folga = 0) { const p = ondeBicho(b, d), dx = (x - p.x) * b.lado, dz = p.d - d; return Math.abs(dx * CO + dz * SE) < .98 + folga && Math.abs(dz * CO - dx * SE) < .44 + folga; }

// cada desenho diz o que há nas três raias; "." é caminho livre
const DESENHOS = [
  { de: 0, peso: 3, l: ['P..', '.P.', '..P'] },
  { de: 0, peso: 3, l: ['TTT'] },
  { de: .05, peso: 2, l: ['GGG'] },
  { de: .08, peso: 3, l: ['PP.', '.PP', 'P.P'] },
  { de: .1, peso: 2, l: ['RRR'] },
  { de: .15, peso: 2, l: ['EE.', '.EE', 'E.E'] },
  { de: .25, peso: 3, l: ['PTT', 'TTP', 'PPT', 'TPP', 'PTP'] },
  { de: .35, peso: 3, l: ['PGG', 'GGP'] },
  { de: .45, peso: 2, l: ['PEP', 'EPE', 'TTG', 'GTT'] },
  { de: .6, peso: 2, l: ['PPE', 'EPP', 'PGG', 'GGP', 'PTP'] }
];
// ---------- os portais das perguntas: dois em cada paisagem, com o caminho livre antes, para ler, e depois, para descobrir a resposta
export const PORTAIS = PAISAGENS.flatMap(p => [p.de + 74, p.de + 290]), LEITURA = 34, RESPOSTA = 3.1;
const TIPO = { T: 'tronco', G: 'galho', R: 'riacho', E: 'espinho' };

// devolve as fileiras em ordem: { d, raias: [tipo|null ×3], via: raia sugerida, como: o que fazer nela }
export function sortearPercurso(acaso = Math.random, { de = 0, aprender = false } = {}) {
  const entre = (a, b) => a + (b - a) * acaso(), um = l => l[Math.floor(acaso() * l.length)], filas = []; let d = de + 34, via = 1, antes = '', n = 0, portal = 0, livre = 0; const encontro = PAISAGENS.map((p, k) => p.de + entre(k ? 130 : 185, 240));
  const por = (dist, letras, preferida = null) => {
    const raias = [...letras].map(c => c === '.' ? null : c === 'P' ? (acaso() < .5 ? 'pedra' : 'cupim') : TIPO[c]), bons = RAIAS.map((_, i) => i).filter(i => COMO[raias[i]] !== 'desviar');
    // prefere ir para perto e, quando dá, pelo lado livre
    const antes = via; via = preferida ?? bons.sort((a, b) => Math.abs(a - via) + (raias[a] ? .6 : 0) + acaso() * .5 - Math.abs(b - via) - (raias[b] ? .6 : 0))[0];
    if (Math.abs(via - antes) === 2) dist += velocidade(dist) * .2;   // quem precisa atravessar as três raias ganha tempo
    filas.push({ d: dist, raias, via, como: raias[via] ? COMO[raias[via]] : 'desviar' }); return dist;
  };
  // na primeira vez, os três movimentos aparecem um de cada vez, com espaço de sobra
  if (aprender) { por(de + 30, '.P.', 2); por(de + 62, 'TTT', 2); por(de + 96, 'GGG', 2); d = de + 126; }
  // a manada: duas ou três fileiras seguidas; a brecha anda no máximo uma raia de cada vez
  const passarManada = k => {
    const bicho = BICHOS[k], lado = k === 1 ? -1 : acaso() < .5 ? -1 : 1, total = k ? 3 : 2; d += velocidade(d) * .55; const inicio = d;   // na beira do rio, os gnus saem da água
    for (let i = 0; i < total; i++) {
      const v = velocidade(d); via = i ? um([-1, 0, 1].map(q => via + q).filter(q => q >= 0 && q < 3)) : um(via === 1 ? [0, 1, 2] : [via, 1]);
      const fecha = [0, 1, 2].filter(q => q !== via); if (!i && !k) fecha.splice(Math.floor(acaso() * 2), 1); const raias = [0, 1, 2].map(q => fecha.includes(q) ? 'bicho' : null), por = (x, dd, extra) => ({ x, d: dd, lado, extra, tam: entre(.93, 1.06), fase: acaso() });
      const bichos = fecha.map(q => por((q - 1) * LARGURA + entre(-.12, .12), d + entre(-.3, .3), false)); for (const [l, x] of [[-1, 4.7], [1, 4.7], [-1, 7.6], [1, 7.6]]) bichos.push(por(l * (x + entre(-.4, .5)), d + entre(-2.6, 2.6), true));
      filas.push({ d, raias, via, como: 'desviar', manada: k, bicho, bichos, primeira: !i, ultima: i === total - 1, inicio }); d += v * (i === total - 1 ? 1.5 : 1.16);
    }
    antes = '';
  };
  while (d < CHEGADA - 40) {
    if (portal < PORTAIS.length && d >= PORTAIS[portal] - LEITURA && d > livre && !(encontro[paisagemEm(d)] < d + 60)) { d += LEITURA + velocidade(d) * .5; filas.push({ d, raias: [null, null, null], via: 1, como: 'desviar', portal: portal++ }); d += velocidade(d) * RESPOSTA; livre = d + 26; antes = ''; via = 1; continue; }
    const m = encontro.findIndex((e, i) => d >= e && d < PAISAGENS[i].de + 330); if (m >= 0) { encontro[m] = Infinity; passarManada(m); continue; }
    const k = d / CHEGADA, areia = paisagemEm(d) === 2, l = DESENHOS.filter(x => x.de <= k && !(areia && x.l[0] === 'RRR')).flatMap(x => Array(x.peso).fill(x.l)); let letras = um(um(l)); while (letras === antes) letras = um(um(l)); antes = letras;
    d = por(d, letras); const v = velocidade(d); n++;
    // tempo entre uma fileira e outra: de 1,7 a 1,1 segundo; a cada seis, um respiro
    d += v * (entre(1.02, 1.3) * (1.62 - .5 * k)) + (n % 6 === 0 ? v * 1.1 : 0);
    // a troca de paisagem fica livre, para a dupla olhar em volta
    for (const p of PAISAGENS) if (d > p.de - 9 && d < p.de + 16) d = p.de + 16;
  }
  return filas;
}
// contas espalhadas pelo caminho bom: mostram a raia, o salto e a hora de abaixar
export function porContas(filas, acaso = Math.random) {
  const contas = []; let via = 1, fim = 8;
  filas.forEach((f, i) => {
    const v = velocidade(f.d); if (f.portal !== undefined) { fim = f.d + v * 2; return; }   // nada de contas nos portais: elas mostrariam a resposta
    if (f.bichos) for (let k = -4; k <= 1; k++) contas.push({ d: f.d + k * 1.7, raia: f.via, alto: .8 });   // a fila de contas mostra a brecha
    else if (f.como === 'pular') for (let k = -2; k <= 2; k++) contas.push({ d: f.d + k * v * .13, raia: f.via, alto: 1.05 + 1.05 * (1 - (k / 2.6) ** 2) });
    else if (f.como === 'abaixar') for (let k = -1; k <= 1; k++) contas.push({ d: f.d + k * 1.7, raia: f.via, alto: .42 });
    else for (let k = -1; k <= 1; k++) contas.push({ d: f.d + k * 1.7, raia: f.via, alto: .8 });
    const livre = f.d - fim; if (livre > 13 && i && !f.bichos && acaso() < .62) for (let k = 0; k < 4; k++) contas.push({ d: f.d - v * .55 - k * 1.7, raia: f.via, alto: .8 }); via = f.via; fim = f.d;
  });
  return contas.filter(c => c.d < CHEGADA - 14).sort((a, b) => a.d - b.d);
}
