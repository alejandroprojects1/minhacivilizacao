// Som ambiente feito por código: vento, fogo, rio, aves, passos e tambores
let ctx, geral, fogo, rio, vento, chuva, quantoChove = 0, quantoVenta = 0, fogoAceso = 1, ligado = true, abafado = false, proxAve = 3, proxGrilo = 1;
const ruido = () => { const b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0); let u = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; u = .97 * u + .03 * w; d[i] = w * .35 + u * 2.2; } return b; };
let R;
const canal = (tipo, f, q, v) => { const s = ctx.createBufferSource(); s.buffer = R; s.loop = true; const fi = ctx.createBiquadFilter(); fi.type = tipo; fi.frequency.value = f; fi.Q.value = q; const g = ctx.createGain(); g.gain.value = v; s.connect(fi).connect(g).connect(geral); s.start(0, Math.random() * 2); return { g: g.gain, f: fi.frequency }; };
export function iniciarSom() {
  if (ctx) return ctx.resume?.();
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)(); geral = ctx.createGain(); geral.gain.value = ligado ? .8 : 0; geral.connect(ctx.destination); R = ruido();
    vento = canal('lowpass', 380, .4, .1); fogo = canal('bandpass', 620, .6, 0); rio = canal('bandpass', 950, .45, 0); chuva = canal('highpass', 1500, .3, 0); ctx.resume?.();
  } catch { ctx = null; }
}
// o ambiente fica mais baixo enquanto alguém lê em voz alta
const volume = () => { if (ctx) geral.gain.setTargetAtTime(!ligado ? 0 : abafado ? .22 : .8, ctx.currentTime, .08); };
export function ligarSom(v) { ligado = v; volume(); }
export function abafar(v) { abafado = v; volume(); }
export const definirChuva = v => { quantoChove = v; }, definirVento = v => { quantoVenta = v; }, definirFogo = v => { fogoAceso = v ? 1 : 0; };
// para quem monta a própria trilha (a corrida)
export const saida = () => ctx ? { ctx, geral } : null;
export const pausarSom = p => { if (ctx) p ? ctx.suspend() : ctx.resume(); };
const nota = (f, dur, vol, { tipo = 'sine', ate = f, em = 0, ataque = .01 } = {}) => { if (!ctx || !ligado) return; const t = ctx.currentTime + em, o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, ate), t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(geral); o.start(t); o.stop(t + dur + .05); };
const sopro = (f, dur, vol, tipo = 'bandpass', em = 0) => { if (!ctx || !ligado) return; const t = ctx.currentTime + em, s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = R; fi.type = tipo; fi.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(fi).connect(g).connect(geral); s.start(t, Math.random() * 2); s.stop(t + dur); };
const tambor = (f, vol, em) => { nota(f, .45, vol, { ate: f * .5, em, ataque: .004 }); sopro(900, .05, vol * .4, 'lowpass', em); };
// o chão muda o som dos passos: terra, areia, lama e neve
let piso = 'terra'; export const definirPiso = p => { piso = p; };
const PASSOS = { terra: () => sopro(700 + Math.random() * 500, .09, .1), areia: () => sopro(1500 + Math.random() * 400, .13, .07), lama: () => { sopro(360 + Math.random() * 120, .15, .2, 'lowpass'); sopro(1100, .07, .05, 'bandpass', .1); }, neve: () => { sopro(2300 + Math.random() * 500, .11, .16); sopro(1500 + Math.random() * 300, .13, .14, 'bandpass', .07); } };
export const som = {
  passo: () => PASSOS[piso](), escovar: () => sopro(2600 + Math.random() * 900, .12, .09), toque: () => nota(520, .09, .06, { tipo: 'triangle', ate: 640 }),
  colher: () => { sopro(1500, .16, .3); nota(392, .16, .1, { tipo: 'triangle', em: .06 }); nota(523, .22, .1, { tipo: 'triangle', em: .15 }); },
  erro: () => { nota(220, .22, .13, { tipo: 'triangle' }); nota(185, .32, .13, { tipo: 'triangle', em: .15 }); },
  acerto: () => [392, 494, 587, 784].forEach((f, i) => nota(f, .4, .12, { tipo: 'triangle', em: i * .09 })),
  tambores: () => [[0, 92, .7], [.32, 92, .45], [.48, 140, .4], [.8, 92, .7], [1.12, 140, .4], [1.28, 140, .4], [1.6, 82, .85]].forEach(([t, f, v]) => tambor(f, v, t)),
  pincel: () => sopro(1900 + Math.random() * 500, .07, .1), estrela: () => { const f = [784, 880, 988, 1175][Math.floor(Math.random() * 4)]; nota(f, 1.4, .045, { ataque: .05 }); nota(f * 1.5, 1.6, .02, { ataque: .1, em: .1 }); },
  voz: () => { const f = 96 + Math.random() * 38; nota(f, .13, .05, { tipo: 'triangle', ate: f * (.86 + Math.random() * .3), ataque: .02 }); sopro(420 + Math.random() * 380, .1, .035); },
  conta: () => { sopro(3400, .05, .2); [659, 988].forEach((f, i) => nota(f, .3, .09, { tipo: 'triangle', em: i * .1 })); },
  asas: () => { for (let i = 0; i < 5; i++) sopro(900 + i * 160, .06, .2 - i * .03, 'bandpass', i * .055); nota(2300, .12, .03, { ate: 1500, em: .04 }); }, pio: () => { nota(2500, .07, .03, { ate: 3100 }); nota(2700, .08, .026, { ate: 2100, em: .11 }); },
  remo: () => { sopro(620 + Math.random() * 160, .42, .13, 'lowpass'); sopro(1500, .1, .035, 'bandpass', .3); },
  bater: () => tambor(170 + Math.random() * 60, .3, 0),
  // corrida: pulo, chegada ao chão, escorregada, tropeço, água e a voz do leão
  pulo: () => { sopro(900, .18, .12); nota(260, .2, .05, { tipo: 'triangle', ate: 520 }); }, pousar: () => { sopro(420, .13, .26, 'lowpass'); tambor(120, .16, 0); }, agachar: () => { sopro(620, .34, .2, 'lowpass'); sopro(1500, .16, .05); },
  tropeco: () => { tambor(95, .55, 0); sopro(500, .3, .4, 'lowpass', .02); nota(240, .28, .1, { tipo: 'triangle', ate: 120, em: .05 }); }, agua: () => { sopro(1700, .35, .34); sopro(700, .5, .3, 'lowpass', .06); },
  junta: n => nota([523, 587, 659, 784, 880, 1047, 1175, 1319][Math.min(7, n)], .16, .07, { tipo: 'triangle' }), deslize: () => sopro(1100, .12, .1),
  rugido(v = 1) {
    if (!ctx || !ligado) return; const t = ctx.currentTime, d = 1.7, s = ctx.createGain(), f = ctx.createBiquadFilter(), tr = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(260, t); f.frequency.linearRampToValueAtTime(900, t + .3); f.frequency.linearRampToValueAtTime(240, t + d);
    s.gain.setValueAtTime(.0001, t); s.gain.exponentialRampToValueAtTime(.55 * v, t + .16); s.gain.setValueAtTime(.55 * v, t + .75); s.gain.exponentialRampToValueAtTime(.0001, t + d); tr.gain.value = .62; lfo.frequency.setValueAtTime(29, t); lfo.frequency.linearRampToValueAtTime(19, t + d); lg.gain.value = .38; lfo.connect(lg).connect(tr.gain); tr.connect(f).connect(s).connect(geral); lfo.start(t); lfo.stop(t + d);
    for (const [q, w] of [[1, .5], [1.51, .28], [2.02, .2]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(66 * q, t); o.frequency.linearRampToValueAtTime(104 * q, t + .28); o.frequency.exponentialRampToValueAtTime(43 * q, t + d); g.gain.value = w; o.connect(g).connect(tr); o.start(t); o.stop(t + d); }
    const n = ctx.createBufferSource(), ng = ctx.createGain(); n.buffer = R; ng.gain.value = .9; n.connect(ng).connect(tr); n.start(t, Math.random()); n.stop(t + d);
  },
  // pedra que lasca, pedra que só bate, coração de quem se esconde, sopro na brasa e lenha no fogo
  lasca: () => { sopro(5200, .05, .5, 'highpass'); [2350, 3480, 5100].forEach((f, i) => nota(f, .11 - i * .02, .09 - i * .02, { tipo: 'triangle', ate: f * .93, ataque: .002 })); sopro(1800, .3, .06, 'bandpass', .09); }, choque: () => { tambor(230, .3, 0); sopro(900, .07, .3); },
  coracao: () => { tambor(58, .55, 0); tambor(52, .4, .17); }, assoprar: () => sopro(760, .5, .34), lenha: () => { tambor(150, .3, 0); for (let i = 0; i < 9; i++) sopro(1800 + Math.random() * 2600, .05, .34, 'bandpass', .05 + i * .045); },
  alerta: () => { nota(185, .5, .12, { tipo: 'triangle', ate: 175 }); nota(196, .5, .1, { tipo: 'triangle', ate: 188, em: .04 }); },
  batida: i => tambor([82, 104, 131, 165, 208][i], .75, 0)   // cinco tambores, do mais grave ao mais agudo
};
export function ambiente(dt, tempo, distFogo, distRio, hora) {
  if (!ctx || !ligado) return; const t = ctx.currentTime, v = (p, x) => p.setTargetAtTime(x, t, .3);
  v(vento.g, .075 + .045 * Math.sin(tempo * .23) + .02 * Math.sin(tempo * .71) + quantoVenta * (.2 + .07 * Math.sin(tempo * .9))); v(vento.f, 360 + 160 * Math.sin(tempo * .19) + quantoVenta * (260 + 180 * Math.sin(tempo * .53)));
  const pf = fogoAceso / (1 + (distFogo / 3) ** 2); v(chuva.g, .11 * quantoChove); v(fogo.g, .13 * pf); v(rio.g, .16 / (1 + (Math.max(0, distRio - 5) / 7) ** 2));
  if (Math.random() < dt * 9 * pf) sopro(1400 + Math.random() * 2600, .03 + Math.random() * .04, .5 * pf);
  if ((proxAve -= dt) < 0 && hora < 1.5) { proxAve = 2.5 + Math.random() * 6; const f = 1700 + Math.random() * 1500, n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) nota(f, .1, .022, { ate: f * (Math.random() < .5 ? 1.35 : .75), em: i * .15 }); }
  const noite = hora > 1.5 ? 1 : Math.max(0, 1 - hora * 2);
  if (noite > .2 && (proxGrilo -= dt) < 0) { proxGrilo = .7 + Math.random() * .9; for (let i = 0; i < 4; i++) nota(4300, .035, .009 * noite, { em: i * .05 }); }
}
