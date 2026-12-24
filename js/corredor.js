// Quem corre na Corrida do Conhecimento. O corpo parte da malha livre do MakeHuman; roupa, tranças, contas e pintura foram feitas para este jogo.
// A corrida e o salto vêm de capturas de movimento de pessoas de verdade (CMU); as outras poses foram feitas à mão. A figura olha para +z.
import * as T from '../vendor/three.min.js';
import { modelo, textura, esqueleto, vestir } from './pecas.js';

const mix = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), aos = (dt, k) => 1 - Math.exp(-dt * k), frac = x => x - Math.floor(x);

export async function criarCorredor({ leve = false, dobrar = m => m, velho = false, tom = '#fff' } = {}) {
  const [M, ...tx] = await Promise.all([modelo('gente'), textura(velho ? 'gente_cabeca_velho' : 'gente_cabeca', { cor: true, nitidez: 8 }), textura('gente_cabeca_n'), textura('gente_pele', { cor: true }), textura('gente_pele_n'), textura('gente_pano', { cor: true, nitidez: 8 }), textura('gente_pano_n'), textura('gente_olho', { cor: true })]);
  const g = new T.Group(), S = esqueleto(M.ossos), o = S.por, NB = M.ossos.length, vento = { value: new T.Vector4() }; g.add(S.raiz);
  const COR = '#include <color_vertex>\n  float solto = 1.0 - vColor.a; vColor.a = 1.0; vColor.rgb = pow(vColor.rgb, vec3(2.2));';
  // pele: a luz entra um pouco e volta quente na passagem da luz para a sombra; na borda há um brilho fino de suor
  const pele = (mapa, rel, chave) => { const m = new T.MeshStandardMaterial({ map: mapa, normalMap: rel, roughness: .5, vertexColors: true }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <color_vertex>', COR);
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ float b = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.5); vec3 L = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(.02)); float q = saturate(max(L.r, L.g)); outgoingLight += diffuseColor.rgb * vec3(.55, .16, .08) * q * (1.0 - q) * 1.6 + vec3(.5, .36, .24) * b * .22 * (ambientLightColor + .25); }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => chave; return dobrar(m, chave); };
  const mCab = pele(tx[0], tx[1], 'gente-cabeca'), mPele = pele(tx[2], tx[3], 'gente-pele'), mOlho = dobrar(new T.MeshStandardMaterial({ map: tx[6], roughness: .12, envMapIntensity: 1.3 }), 'gente-olho');
  const mPano = new T.MeshStandardMaterial({ map: tx[4], normalMap: tx[5], roughness: .78, vertexColors: true, side: T.DoubleSide, alphaTest: .45, alphaToCoverage: true, color: tom });
  // as tranças ficam numa faixa da textura: em quem é idoso, elas são brancas
  mPano.onBeforeCompile = s => { s.uniforms.uVento = vento; s.uniforms.uBranco = { value: velho ? 1 : 0 }; s.fragmentShader = 'uniform float uBranco;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  if (vMapUv.y > .11 && vMapUv.y < .2) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .39, .35) + 2.2 * dot(sampledDiffuseColor.rgb, vec3(.33)), uBranco);'); s.vertexShader = 'uniform vec4 uVento;\n' + s.vertexShader.replace('#include <color_vertex>', COR).replace('#include <begin_vertex>', `#include <begin_vertex>
      { float k = solto * solto, f = position.x * 23.0 + position.y * 5.0; transformed += k * (uVento.xyz + length(uVento.xyz) * .35 * vec3(sin(uVento.w * 1.1 + f), .5 * sin(uVento.w * 1.7 + f), .6 * sin(uVento.w * 1.4 + f * .7)) + .006 * vec3(sin(uVento.w * .8 + f), 0.0, cos(uVento.w * .7 + f))); }`); }; mPano.customProgramCacheKey = () => 'gente-pano'; dobrar(mPano, 'gente-pano');
  // rosto que pisca, sorri e se assusta
  const gc = M.malhas.cabeca.g, nv = gc.attributes.position.count, R = M.dados.rostos; gc.morphAttributes.position ||= M.H.rostos.map((_, k) => { const a = new Float32Array(nv * 3); for (let i = 0; i < a.length; i++) a[i] = R[k * nv * 3 + i] * 1e-5; return new T.BufferAttribute(a, 3); }); gc.morphTargetsRelative = true;
  const cab = vestir(M.malhas.cabeca, mCab, S); cab.updateMorphTargets(); const olho = vestir(M.malhas.olho, mOlho, S); olho.castShadow = false; g.add(cab, vestir(M.malhas.pele, mPele, S), vestir(M.malhas.roupa, mPano, S), olho); g.traverse(m => { if (m.isMesh) m.receiveShadow = true; });

  const Q = M.dados.mov, ALT = M.dados.alt, MOV = M.H.movs, agora = new Float32Array(NB * 4), alvo = new Float32Array(NB * 4), base = o.Hips.onde[1], q = new T.Quaternion(), e = new T.Euler(); let alto = 0, altoAlvo = 0;
  // soma um quadro do movimento ao alvo; os quadros vizinhos são misturados para o movimento não ter degraus
  function somar(nome, f, peso, volta) {
    const [ini, n] = MOV[nome], a = Math.floor(f), u = f - a, A = ini + (volta ? ((a % n) + n) % n : lim(a, 0, n - 1)), B = ini + (volta ? (((a + 1) % n) + n) % n : lim(a + 1, 0, n - 1));
    for (let i = 0; i < NB; i++) for (const [F, w] of [[A, 1 - u], [B, u]]) { if (!w) continue; const p = (F * NB + i) * 4, k = i * 4, d = alvo[k] * Q[p] + alvo[k + 1] * Q[p + 1] + alvo[k + 2] * Q[p + 2] + alvo[k + 3] * Q[p + 3], s = (d < 0 ? -1 : 1) * w * peso / 32767; for (let c = 0; c < 4; c++) alvo[k + c] += Q[p + c] * s; }
    altoAlvo += peso * mix(ALT[A], ALT[B], u);
  }
  const aplicar = w => { for (let i = 0; i < NB; i++) { const k = i * 4, n = Math.hypot(alvo[k], alvo[k + 1], alvo[k + 2], alvo[k + 3]) || 1, d = (agora[k] * alvo[k] + agora[k + 1] * alvo[k + 1] + agora[k + 2] * alvo[k + 2] + agora[k + 3] * alvo[k + 3]) < 0 ? -1 : 1; let m = 0; for (let c = 0; c < 4; c++) { agora[k + c] = mix(agora[k + c], alvo[k + c] / n * d, w); m += agora[k + c] ** 2; } m = 1 / Math.sqrt(m); for (let c = 0; c < 4; c++) agora[k + c] *= m; S.B[i].quaternion.set(agora[k], agora[k + 1], agora[k + 2], agora[k + 3]); } alto = mix(alto, altoAlvo, w); };
  const girar = (n, x, y = 0, z = 0) => o[n].quaternion.premultiply(q.setFromEuler(e.set(x, y, z)));

  let fase = 0, giro = 0, pisca = 2.5, jv = 0, sobe = 0; const cara = [0, 0, 0];
  const E = { corpo: g, pose: 'parado', aoPisar: () => {}, olhar: 0, humor: null, fala: false, salto: .5, materiais: [mCab, mPele, mPano, mOlho], osso: n => o[n],
    alvoDa(t, vel) {
      alvo.fill(0); altoAlvo = 0; const p = E.pose;
      if (p === 'correr') somar('correr', fase * 24, 1, true); else if (p === 'pular') somar('pular', lim(E.salto) * 13, 1, false);
      else if (p === 'tropecar') { const s = .5 + .5 * Math.sin(t * 15); somar('tropecar1', 0, 1 - s, false); somar('tropecar2', 0, s, false); }
      else if (p === 'comemorar') { const s = Math.abs(Math.sin(t * 4.6)); somar('comemorar1', 0, 1 - s, false); somar('comemorar2', 0, s, false); altoAlvo += .10 * s * s; } else somar(p, 0, 1, false);
    },
    fixar(nome) { E.pose = nome; E.alvoDa(0, 0); agora.set(alvo); aplicar(1); S.raiz.position.y = base + alto; },
    // "vel" é a velocidade em metros por segundo; o passo acelera junto com ela
    atualizar(dt, t, vel = 0) {
      const p = E.pose, corre = p === 'correr'; if (corre) { const a = fase; fase = frac(fase + dt * (.72 + vel * .155)); for (const x of [.21, .71]) if (frac(fase - x) < frac(a - x)) E.aoPisar(x < .5 ? 1 : 0); }
      E.alvoDa(t, vel); aplicar(aos(dt, corre ? 28 : p === 'pular' ? 18 : p === 'abaixar' ? 17 : 11)); S.raiz.position.y = base + alto;
      const f = p === 'cansado' ? 5.2 : p === 'sentado' ? 3.6 : 1.7, fo = p === 'cansado' ? .05 : p === 'sentado' ? .022 : p === 'parado' || p === 'susto' ? .012 : 0, r = Math.sin(t * f); if (fo) { girar('Spine', -fo * r); girar('Spine1', -fo * r); girar('Neck', fo * 1.4 * r); }
      if (p === 'abaixar') { girar('Spine', .02 * Math.sin(t * 31)); girar('RightLeg', .03 * Math.sin(t * 37)); }
      giro = mix(giro, E.olhar, aos(dt, 6)); if (Math.abs(giro) > .002) { girar('Spine1', 0, giro * .22); girar('Neck', 0, giro * .30); girar('Head', 0, giro * .48); }
      pisca -= dt; if (pisca < -.16) pisca = 1.6 + 3.4 * frac(t * 7.13); const medo = p === 'susto' || p === 'tropecar' ? 1 : p === 'correr' || p === 'pular' || p === 'abaixar' ? .45 : p === 'sentado' ? .25 : 0, ale = E.humor === 'feliz' ? 1 : 0, w = aos(dt, 9);
      cara[0] = pisca < 0 ? Math.sin(-pisca / .16 * Math.PI) : 0; cara[1] = mix(cara[1], ale, w); cara[2] = mix(cara[2], ale ? 0 : medo, w); for (let i = 0; i < 3; i++) cab.morphTargetInfluences[i] = cara[i];
      // tranças, contas e franja: para trás com a velocidade, e um pulinho a cada passo
      jv = mix(jv, /correr|pular|tropecar|abaixar/.test(p) ? Math.min(1, vel / 10) : 0, aos(dt, 5)); sobe = mix(sobe, p === 'pular' ? (.5 - E.salto) * -.22 : 0, aos(dt, 8)); const b = Math.cos(12.566 * (fase - .02)); vento.value.set(corre ? .025 * Math.sin(6.283 * fase) : 0, jv * (.035 + .035 * b) + sobe, -.13 * jv + .02 * jv * b, t * (2.4 + 8 * jv));
    } };
  E.fixar('parado'); return E;
}
