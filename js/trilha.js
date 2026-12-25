// Trilha da Corrida do Conhecimento: mbira, arco musical, balafon, tambores, chocalho e agogô em compasso de doze tempos.
// A música é montada na hora: ganha camadas e acelera conforme a corrida avança e o leão chega perto.
import { saida } from './som.js';
// onde começa e quanto dura cada som dentro de corrida/sons.mp3
const MAPA = { m0: [0.37, 1.5], m1: [1.94, 1.4], m2: [3.41, 1.5], m3: [4.98, 1.4], m4: [6.45, 1.35], m5: [7.87, 1.3], m6: [9.24, 1.2], m7: [10.51, 1.2], m8: [11.78, 1.1], m9: [12.95, 1], m10: [14.02, 0.9], b0: [14.99, 0.42], b1: [15.48, 0.42], b2: [15.97, 0.42], b3: [16.46, 0.42], fendaA: [16.95, 0.55], fendaG: [17.57, 0.42], tumba1: [18.06, 0.5], tumba2: [18.63, 0.5], conga1: [19.2, 0.36], conga2: [19.63, 0.36], seca: [20.06, 0.32], quinto1: [20.45, 0.34], quinto2: [20.86, 0.34], aro: [21.27, 0.75], bumbo: [22.09, 2.2], rufo: [24.36, 2.6], agogoA: [27.03, 0.34], agogoG: [27.44, 0.7], choca1: [28.21, 0.3], choca2: [28.58, 0.34], palma1: [28.99, 0.28], palma2: [29.34, 0.28], palma3: [29.69, 0.28], rugido: [30.04, 4.045], rugido2: [34.155, 2.695], rosnado: [36.92, 2.4], bufo1: [39.39, 0.36], bufo2: [39.82, 0.33], sopra1: [40.22, 0.3], sopra2: [40.59, 0.28], inspira1: [40.94, 0.27], coracao: [41.28, 0.55], arco1: [41.9, 1.5], arco2: [43.47, 1.5], tropel: [45.04, 4.24] };
const ESTALO = .05, lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sorte = v => Math.random() * v, vai = (v, a, b) => lim((v - a) / (b - a));
const arquivo = fetch('corrida/sons.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null);
let ctx, geral, faixa = null, acerto = 0, entrada, veu, musica, sala, rosnado, lugarRosnado, tropel, lugarTropel, abrindo = false;

// caminho do som: música (com um véu que abafa na câmera lenta) e efeitos, os dois com um pouco de eco de campo aberto
export function montarSaida(c, destino) {
  ctx = c; entrada = ctx.createDynamicsCompressor(); entrada.threshold.value = -14; entrada.ratio.value = 5; entrada.attack.value = .004; entrada.release.value = .16; entrada.connect(destino);
  veu = ctx.createBiquadFilter(); veu.type = 'lowpass'; veu.frequency.value = 16000; veu.connect(entrada); musica = ctx.createGain(); musica.gain.value = 0; musica.connect(veu);
  const n = Math.floor(ctx.sampleRate * 1.5), ir = ctx.createBuffer(1, n, ctx.sampleRate), d = ir.getChannelData(0); let u = 0; for (let i = 0; i < n; i++) { u = .72 * u + .28 * (Math.random() * 2 - 1); d[i] = u * Math.exp(-i / n * 5.5) * (i < ctx.sampleRate * .03 ? .15 : 1); }
  const cv = ctx.createConvolver(); cv.buffer = ir; sala = ctx.createGain(); sala.gain.value = .5; sala.connect(cv).connect(entrada);
}
export async function usarFaixa(b) {
  const som = await new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)), x = som.getChannelData(0); let i = 0; while (i < x.length && Math.abs(x[i]) < .3) i++;
  acerto = i / som.sampleRate - ESTALO; if (Math.abs(acerto) > .2) acerto = 0; faixa = som;   // cada navegador abre o mp3 com um atraso diferente
}
export async function abrirTrilha() { if (abrindo) return; const s = saida(); if (!s) return; abrindo = true; geral = s.geral; try { const b = await arquivo; if (!b) return; montarSaida(s.ctx, geral); await usarFaixa(b); } catch { faixa = null; } }

// toca um pedaço da faixa: volume, quando, altura (1 é a original), lado (-1 a 1) e eco
function tocar(nome, v, em = 0, { tom = 1, lado = 0, eco = 0, para = entrada } = {}) {
  if (!faixa || v < .004) return; const [ini, dur] = MAPA[nome], t = Math.max(em, ctx.currentTime), f = ctx.createBufferSource(), g = ctx.createGain(); f.buffer = faixa; f.playbackRate.value = tom; g.gain.value = v; f.connect(g); let s = g;
  if (lado && ctx.createStereoPanner) { s = ctx.createStereoPanner(); s.pan.value = lado; g.connect(s); } s.connect(para); if (eco) { const e = ctx.createGain(); e.gain.value = eco; s.connect(e).connect(sala); } f.start(t, ini + acerto, dur);
}
const toque = (nome, v, t, o) => tocar(nome, v * (.88 + sorte(.24)), t + sorte(.007), { para: musica, ...o });

// ---------- a música
// linhas da mbira: cada letra é uma lâmina (m0 a m10), cada posição é um dos doze tempos
const FUGA = ['2.48.72.48.a', '2.48.72.49.a', '0.37.50.37.8', '1.69.61.69.4'], FESTA = ['3.6a.83.6a.9', '3.6a.83.68.a', '0.57.80.57.8', '1.69.61.69.a'];
const SINO = 'x.g.xx.g.x.g', PALMAS = 'x..x..x.x.x.', E = { cena: 'titulo', prog: 0, medo: 0, lado: 0, lento: 0, tropel: 0, ladoTropel: 0 }; let prox = 0, n = 0, coracao = 0, bufo = 0, ultimoRufo = -9, medo = 0, festa = 0;
function compor(t) {
  const b = n % 12, c = Math.floor(n / 12) % 4, { cena } = E, corre = cena === 'correndo', fim = cena === 'chegada' || cena === 'fim', quieto = !corre && !fim, p = corre ? E.prog : 0, m = medo, x = (s, i) => s[i] !== '.' ? s[i] : null; n++;
  // arco musical: a corda grave que segura a tensão
  if (b % 6 === 0) toque(b ? 'arco2' : 'arco1', fim ? .10 : quieto ? .20 : .15 + .08 * m, t, { tom: c === 2 ? .794 : c === 3 ? .891 : 1, eco: .35 });
  const l = x((fim ? FESTA : FUGA)[c], b); if (l && (!quieto || b % 3 !== 1)) toque('m' + parseInt(l, 16), (quieto ? .17 : fim ? .30 : .24 + .05 * m) * (b % 3 ? .8 : 1), t, { eco: .28 });
  if (quieto) { if (!b) toque('aro', .22, t, { eco: .4 }); return; }
  if (cena === 'fim') { if (b % 3 === 0) toque('conga' + (1 + b % 2), .10, t); if (x(PALMAS, b) && c % 2) toque('palma' + (1 + n % 3), .07, t, { eco: .3 }); return; }
  // tambores: grave no chão do compasso, médios nos contratempos
  const G = [1, 0, 0, 0, 0, .4, .72, 0, 0, 0, 0, .5][b], M = [0, 0, .4, .8, 0, 0, 0, 0, .5, .85, 0, 0][b], F = .78 + .3 * p + .22 * m;
  if (G) toque('tumba' + (1 + n % 2), .46 * G * F, t, { eco: .12 }); if (M) toque(n % 3 ? 'conga1' : 'conga2', .30 * M * F, t, { eco: .10, lado: -.25 });
  if (!b) { toque('aro', .40 * F, t, { eco: .25 }); if (!(c % 2) || m > .5) toque('bumbo', .30 + .26 * m + .08 * p, t, { eco: .1 }); } else if (b === 6 && m > .45) toque('bumbo', .30 * m, t);
  // o tambor de fenda bate de quatro em quatro contra o três dos outros: é a parte que inquieta
  if (p > .10 || m > .3) { if (b % 4 === 0) toque('fendaG', .20 + .10 * m, t, { lado: .3 }); if (b % 4 === 2) toque('fendaA', .12 + .10 * m, t, { lado: .3 }); }
  toque(b % 2 ? 'choca2' : 'choca1', (b % 3 ? .07 : .15) + .06 * m, t, { lado: -.4 });
  if (p > .36 || m > .55 || fim) { const s = x(SINO, b); if (s) toque(s === 'x' ? 'agogoA' : 'agogoG', .07 + .05 * m, t, { lado: .45, eco: .2 }); }
  if (c === 3 && b > 6 && (p > .2 || fim)) toque(b % 2 ? 'quinto1' : 'quinto2', .16 + .02 * b, t, { lado: .2, eco: .15 }); else if (m > .6 && b % 3 === 1) toque('seca', .20 * m, t, { lado: .2 });
  // com o leão perto, o balafon treme em duas notas vizinhas, que brigam uma com a outra
  if (corre && m > .32) toque('b1', (b % 3 ? .10 : .17) * vai(m, .32, .8), t, { tom: (b % 2 ? .843 : .796) * (c === 3 ? .891 : 1), eco: .3, lado: .1 });
  if (fim && x(PALMAS, b)) for (let k = 1; k < 4; k++) toque('palma' + k, .13, t + k * .006, { lado: (k - 2) * .5, eco: .25, tom: .94 + k * .04 });
  if (corre && p > .66 && !b) toque('b0', .16, t, { tom: [.745, .745, .592, .665][c], eco: .4 });
}

// um som que se repete sem parar: devolve o volume e o lugar dele
function girar(nome, t) {
  const [i, d] = MAPA[nome], g = ctx.createGain(), f = ctx.createBufferSource(); g.gain.value = 0; f.buffer = faixa; f.loop = true; f.loopStart = i + acerto + .01; f.loopEnd = i + acerto + d - .03; f.connect(g); let lugar = null;
  if (ctx.createStereoPanner) { lugar = ctx.createStereoPanner(); g.connect(lugar).connect(entrada); } else g.connect(entrada); f.start(t, i + acerto + .01); return [g, lugar];
}

// ---------- quadro a quadro: medo (0 a 1) é quanto o leão está perto; lento é a câmera lenta do treino
export const trilha = {
  get pronta() { return !!faixa; },
  quadro(dt, novo) {
    if (!faixa) return; const t = ctx.currentTime, antes = medo; Object.assign(E, novo); medo += (lim(E.medo) - medo) * Math.min(1, dt * 2.4); const { cena } = E, corre = cena === 'correndo';
    musica.gain.setTargetAtTime(cena === 'pego' ? .25 : cena === 'fim' ? .9 : cena === 'refugio' ? .85 : 1.2 - .2 * medo, t, .25); veu.frequency.setTargetAtTime(E.lento ? 520 : 16000, t, E.lento ? .05 : .12);
    if (cena === 'chegada' && !festa) { festa = 1; n = 0; } else if (cena !== 'chegada' && cena !== 'fim') festa = 0;
    // quem corre: 96 a 128 batidas por minuto; com o leão perto, mais 14
    const bpm = corre ? 98 + 26 * E.prog + 14 * medo : cena === 'chegada' ? 118 : cena === 'fim' ? 100 : 72; if (prox < t - .25) prox = t + .04; while (prox < t + .24) { compor(prox); prox += 60 / bpm / 3; }
    if (corre && antes < .62 && medo >= .62 && t - ultimoRufo > 7) { ultimoRufo = t; tocar('rufo', .5, t, { eco: .2 }); }
    // coração, bufo do galope e rosnado: aparecem com o medo
    const aflito = corre ? vai(medo, .3, .9) : cena === 'abertura' ? .8 : cena === 'refugio' ? .4 : 0; if (aflito > .05 && t > coracao) { coracao = t + 60 / (92 + 62 * aflito); tocar('coracao', .42 * aflito, t); }
    if (corre && medo > .3 && t > bufo) { bufo = t + .40; tocar(Math.random() < .5 ? 'bufo1' : 'bufo2', .34 * vai(medo, .3, 1), t, { tom: .9 + sorte(.2), lado: E.lado * .6, eco: .1 }); }
    if (!rosnado) { [rosnado, lugarRosnado] = girar('rosnado', t); [tropel, lugarTropel] = girar('tropel', t); }
    rosnado.gain.setTargetAtTime(corre ? .30 * vai(medo, .35, 1) * .85 : cena === 'refugio' ? .11 : cena === 'pego' ? .3 : 0, t, .2); lugarRosnado?.pan.setTargetAtTime(E.lado * .6, t, .2);
    // os cascos da manada: o chão ronca de longe e cresce até ela passar
    tropel.gain.setTargetAtTime(corre || cena === 'pego' ? .72 * E.tropel ** 1.6 : 0, t, .12); lugarTropel?.pan.setTargetAtTime(E.ladoTropel * .7, t, .15);
  },
  // respiração de quem corre, no ritmo dos passos
  passo(i, esforco) { if (!faixa) return; const k = i % 8, t = ctx.currentTime; if (k === 0) tocar('sopra1', .05 + .11 * esforco, t); else if (k === 4) tocar('inspira1', .035 + .07 * esforco, t); else if (k === 2 && esforco > .7) tocar('sopra2', .08, t); },
  tropeco() { if (!faixa) return; const t = ctx.currentTime; tocar('bumbo', .8, t, { eco: .3 }); tocar('aro', .6, t, { tom: .8 }); for (const [k, q] of [.5, .53, .75].entries()) tocar('b1', .34, t + k * .012, { tom: q, eco: .5 }); tocar('sopra2', .3, t + .05, { tom: .85 }); ultimoRufo = t; tocar('rufo', .38, t + .35, { eco: .2 }); },
  conta(i) { if (!faixa) return false; const q = [3, 6, 8, 9, 10][i % 5]; tocar('m' + q, .34, ctx.currentTime, { tom: 2, eco: .35 }); tocar('choca1', .10, ctx.currentTime, { tom: 1.4 }); return true; },
  rugido(v, lado = 0, curto = false) { if (!faixa) return false; tocar(curto ? 'rugido2' : 'rugido', .95 * v, ctx.currentTime, { tom: .96 + sorte(.08), lado, eco: .25 }); return true; },
  parou() { if (!faixa) return; tocar('bumbo', .7, ctx.currentTime, { eco: .5 }); }
};
