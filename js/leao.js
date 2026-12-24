// O leão da corrida. O corpo foi esculpido para este jogo; o rosto parte da escultura "Lion Head", do Poly Haven (domínio público).
// Aqui ficam o pelo, a juba ao vento e os jeitos de andar, galopar e rugir. A figura olha para +z.
import * as T from '../vendor/three.min.js';
import { modelo, textura, esqueleto, vestir } from './pecas.js';

const mix = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), suave = x => { x = lim(x); return x * x * (3 - 2 * x); }, frac = x => x - Math.floor(x), aos = (dt, k) => 1 - Math.exp(-dt * k);

// Cada jeito diz quando cada pata toca o chão (fração do passo), por quanto tempo fica apoiada e até onde vai.
// Ordem das patas: frente direita (D), frente esquerda (E), trás direita, trás esquerda.
const JEITOS = {
  galope: { toque: [.45, .57, .10, .0], apoio: [.21, .21, .23, .23], frente: [1.12, .10], tras: [.12, -1.08], ergue: [.36, .20], ritmo: v => 1.15 + v * .115 },
  andar: { toque: [.75, .25, .5, 0], apoio: [.64, .64, .64, .64], frente: [.86, .30], tras: [-.42, -.98], ergue: [.13, .10], ritmo: v => v / .88 }
};

export async function criarLeao({ leve = false, dobrar = m => m } = {}) {
  const [M, ...tx] = await Promise.all([modelo('leao'), textura('leao_corpo', { cor: true }), textura('leao_corpo_n'), textura('leao_rosto', { cor: true, nitidez: 8 }), textura('leao_rosto_n'), textura('leao_juba', { cor: true, nitidez: 8 })]);
  const vento = { value: new T.Vector4() }, g = new T.Group(), S = esqueleto(M.ossos), o = S.por; g.add(S.raiz);
  // pelo: um brilho suave na borda, contra a luz, como o pelo de verdade
  const pelo = (m, chave, juba) => { const antes = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { antes?.call(m, s, r); s.uniforms.uVento = vento;
      if (juba) { s.vertexShader = 'uniform vec4 uVento;\n' + s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vColor.rgb = pow(vColor.rgb, vec3(2.2));').replace('#include <begin_vertex>', `#include <begin_vertex>
        { float k = 1.0 - uv.y, f = position.z * 5.0 + position.x * 7.0 + position.y * 4.0; k *= k; transformed += k * (uVento.xyz + vec3(sin(uVento.w * 1.3 + f), .6 * sin(uVento.w * 1.7 + f * 1.3), .5 * sin(uVento.w + f)) * (.012 + .16 * length(uVento.xyz))); }`);
        s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;'); }
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ float b = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0); outgoingLight += diffuseColor.rgb * b * ${juba ? '.55' : '.35'} * (ambientLightColor + vec3(.9, .7, .45)); }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => chave; return dobrar(m, chave); };
  const mC = pelo(new T.MeshStandardMaterial({ map: tx[0], normalMap: tx[1], roughness: .82, normalScale: new T.Vector2(.9, .9) }), 'leao-corpo'), mR = pelo(new T.MeshStandardMaterial({ map: tx[2], normalMap: tx[3], roughness: .62, side: T.DoubleSide }), 'leao-rosto');
  const mJ = pelo(new T.MeshStandardMaterial({ map: tx[4], vertexColors: true, roughness: .7, side: T.DoubleSide, alphaTest: .4, alphaToCoverage: true }), 'leao-juba', true);
  const malhas = [vestir(M.malhas.corpo, mC, S), vestir(M.malhas.rosto, mR, S), vestir(M.malhas.juba, mJ, S)]; g.add(...malhas);

  // medidas tiradas dos ossos (altura, frente)
  const P = n => { const b = o[n].onde; return [b[1], b[2]]; }, dif = (a, b) => [P(b)[0] - P(a)[0], P(b)[1] - P(a)[1]], tam = v => Math.hypot(v[0], v[1]), ang = v => Math.atan2(v[1], v[0]);   // ângulo a partir de "para cima", virando para a frente
  const gira = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  const perna = (l, tras) => { const n = tras ? ['quadril', 'coxa' + l, 'perna' + l, 'canela' + l, 'pe' + l] : ['escapula' + l, 'braco' + l, 'antebraco' + l, 'punho' + l, 'mao' + l], a = dif(n[1], n[2]), b = dif(n[2], n[3]), c = dif(n[3], n[4]); return { n, tras, a, b, c, La: tam(a), Lb: tam(b), Ta: ang(a), Tb: ang(b), pata: P(n[4]), sai: dif(n[0], n[1]), g: [0, 0, 0, 0, 0] }; };
  const pernas = [perna('D', false), perna('E', false), perna('D', true), perna('E', true)];

  // Leva a pata ao lugar pedido: acha a dobra do cotovelo ou do joelho que faz a perna chegar lá.
  function alcancar(p, raizP, giroPai, alvo, giroPata, giroDedos, w) {
    const pulso = gira(p.c, giroPata), ax = alvo[0] - pulso[0] - raizP[0], az = alvo[1] - pulso[1] - raizP[1]; let d = Math.hypot(ax, az); const D = lim(d, p.tras ? .43 : .27, (p.La + p.Lb) * .996), t = Math.atan2(az, ax), k = Math.acos(lim((p.La * p.La + D * D - p.Lb * p.Lb) / (2 * p.La * D), -1, 1)), q = Math.acos(lim((p.Lb * p.Lb + D * D - p.La * p.La) / (2 * p.Lb * D), -1, 1)), s = p.tras ? 1 : -1;
    const norma = x => Math.atan2(Math.sin(x), Math.cos(x)), g1 = norma(t - s * k - p.Ta), g2 = norma(t + s * q - p.Tb), alvoG = [g1, g2, giroPata, giroDedos]; for (let i = 0; i < 4; i++) p.g[i] = mix(p.g[i], alvoG[i], w);
    const [, a, b, c, e] = p.n; o[a].rotation.x = p.g[0] - giroPai; o[b].rotation.x = p.g[1] - p.g[0]; o[c].rotation.x = p.g[2] - p.g[1]; o[e].rotation.x = p.g[3] - p.g[2];
  }

  let fase = 0, boca = 0, cb = 0, lado = 0, jv = 0; const at = { y: 0, z: 0, tronco: 0, curva: 0, pesc: 0 };
  const E = { corpo: g, jeito: 'parado', rugindo: 0, olhar: 0, olharAlto: 0, aoPisar: () => {}, malhas,
    rugir(s = 1.5) { E.rugindo = s; },
    atualizar(dt, t, vel = 0) {
      const J = JEITOS[E.jeito], corre = E.jeito === 'galope'; E.rugindo = Math.max(0, E.rugindo - dt); const antes = fase; if (J) fase = frac(fase + dt * J.ritmo(vel));
      const f = fase, w = aos(dt, corre ? 45 : 14), w2 = aos(dt, corre ? 30 : 8), onda = a => Math.cos(6.2832 * (f - a));
      // a coluna dobra quando as patas se juntam e estica quando elas se afastam
      const alvo = corre ? { y: -.055 + .055 * Math.cos(12.566 * (f - .39)), tronco: .075 * Math.sin(6.2832 * (f - .40)), curva: onda(.93), pesc: .30 } : J ? { y: -.02 + .012 * Math.cos(12.566 * f), tronco: 0, curva: .12 * Math.sin(12.566 * f), pesc: .22 } : { y: .004 * Math.sin(t * 1.6), tronco: 0, curva: 0, pesc: 0 }; for (const n in alvo) at[n] = mix(at[n], alvo[n], w2);
      const c = at.curva, gQ = at.tronco - (c > 0 ? .42 : .30) * c * (corre ? 1 : .2), gL = at.tronco + .06 * c, gT = at.tronco + (c > 0 ? .24 : .12) * c * (corre ? 1 : .2), pos = (pai, gp, n) => { const q = o[n].position, v = gira([q.y, q.z], gp); return [pai[0] + v[0], pai[1] + v[1]]; };
      const R = [P('raiz')[0] + at.y, P('raiz')[1]]; S.raiz.position.set(0, R[0], R[1]); S.raiz.rotation.x = at.tronco; o.quadril.rotation.x = gQ - at.tronco; o.lombo.rotation.x = gL - at.tronco; o.torax.rotation.x = gT - gL;
      const pL = pos(R, at.tronco, 'lombo'), pT = pos(pL, gL, 'torax'), pQ = pos(R, at.tronco, 'quadril');
      pernas.forEach((p, i) => {
        let alvoP, gP = 0, gD = 0, ge = 0; const par = p.tras ? J?.tras : J?.frente;
        if (J) { const u = frac(f - J.toque[i]), ap = J.apoio[i], al = J.ergue[p.tras ? 1 : 0], fo = corre ? 1 : .32;
          if (u < ap) { const k = u / ap; alvoP = [p.pata[0], mix(par[0], par[1], k)]; gP = fo * (p.tras ? mix(-.18, .95, Math.pow(k, 1.5)) : mix(-.22, .62, Math.pow(k, 2.2))); gD = fo * .75 * suave((k - .62) / .38); ge = mix(-.30, .34, k) * fo; if (corre && frac(antes - J.toque[i]) > .9) E.aoPisar(i); }
          else { const k = (u - ap) / (1 - ap), z = mix(par[1], par[0], suave(k * 1.06)), s = Math.sin(Math.PI * Math.pow(k, .82)); alvoP = [p.pata[0] + al * Math.pow(Math.max(0, s), 1.1), z]; gP = fo * (p.tras ? mix(.95, -.18, suave(k * 1.05)) + .55 * s : mix(.62, -.22, suave((k - .25) / .7)) + 1.35 * Math.pow(Math.max(0, Math.sin(Math.PI * lim(k * 1.25))), 1.2)); gD = gP * .85 + fo * .35 * s; ge = mix(.34, -.30, suave(k)) * fo; }
        } else alvoP = [p.pata[0], p.pata[1]];
        const pai = p.tras ? pQ : pT, gPai = p.tras ? gQ : gT; let topo, gp = gPai;
        if (p.tras) topo = pos(pai, gPai, p.n[1]); else { p.g[4] = mix(p.g[4], ge * .8, w); const e = pos(pai, gPai, p.n[0]); gp = gPai + p.g[4]; o[p.n[0]].rotation.x = p.g[4]; topo = pos(e, gp, p.n[1]); }
        alcancar(p, topo, gp, alvoP, gP, gD, w);
      });
      // cabeça firme, mesmo com o corpo subindo e descendo; no rugido ela sobe e a boca abre
      const r = suave(Math.min(E.rugindo * 3.2, 1)), treme = r * Math.sin(t * 43) * .012; cb = mix(cb, -.30 * r - E.olharAlto, aos(dt, 9)); lado = mix(lado, E.olhar, aos(dt, 5)); boca = mix(boca, r * (.62 + .05 * Math.sin(t * 29)) + (corre ? .13 + .05 * onda(.6) : J ? .03 : .015 * Math.sin(t * 1.6)), aos(dt, 11));
      const pe = at.pesc; o.pescoco1.rotation.set(pe * .8 - gT * .55 + cb * .35, lado * .3, 0, 'YXZ'); o.pescoco2.rotation.set(pe * .35 - gT * .45 + cb * .3, lado * .3, 0, 'YXZ'); o.cabeca.rotation.set(-pe * 1.0 + cb * .35 + treme, lado * .4, lado * -.08, 'YXZ'); o.mandibula.rotation.x = boca;
      for (let i = 1; i <= 5; i++) { const b = o['rabo' + i], k = i - 1; b.rotation.x = mix(b.rotation.x, corre ? [.12, .16, .10, .06, .05][k] + .13 * Math.sin(6.2832 * f - k * .8) - gQ * (k ? 0 : .8) : J ? [-.75, -.30, .28, .42, .40][k] + .04 * Math.sin(t * 2 - k) : [-.85, -.35, .25, .45, .5][k], aos(dt, 12)); b.rotation.y = (corre ? .10 : .16) * Math.sin(t * (corre ? 6 : 1.5) - k * .7); }
      jv = mix(jv, corre ? Math.min(1, vel / 10) : 0, aos(dt, 4)); vento.value.set(0, .035 * jv * (1 + onda(.1)) - .05 * jv * Math.sin(12.566 * (f - .39)), -.13 * jv - .02 * r, t * (3 + 9 * jv));
    } };
  E.atualizar(.5, 0, 0); return E;
}
