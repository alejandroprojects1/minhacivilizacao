// Quem corre na Corrida do Conhecimento. O corpo parte da malha livre do MakeHuman; a cabeça mistura rostos da biblioteca Rocketbox (Microsoft, licença MIT); roupa, tranças, contas e pintura foram feitas para este jogo.
// A corrida e o salto vêm de capturas de movimento de pessoas de verdade (CMU); as outras poses foram feitas à mão. A figura olha para +z.
import * as T from '../vendor/three.min.js';
import { modelo, textura, esqueleto, vestir } from './pecas.js';

const mix = (a, b, t) => a + (b - a) * t, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), aos = (dt, k) => 1 - Math.exp(-dt * k), frac = x => x - Math.floor(x);

// passadas completas por segundo
const CADENCIA = v => v < 7 ? mix(1.15, 1.55, lim(v / 7)) : 1.55 + .35 * lim((v - 7) / 6), PASSA = { correr: .24, pular: .13, abaixar: .15, tropecar: .14, arrancar: .3, parar: .3, cansado: .7, comemorar: .5 }, TROPECO = .85;

export async function criarCorredor({ leve = false, dobrar = m => m, velho = false, tom = '#fff' } = {}) {
  const [M, ...tx] = await Promise.all([modelo('gente'), textura(velho ? 'cenario/rosto_idosa' : 'cenario/rosto_mulher1', { cor: true, nitidez: 8 }), textura(velho ? 'cenario/rosto_n_velho' : 'cenario/rosto_n_jovem'), textura('gente_pele', { cor: true }), textura('gente_pele_n'), textura('gente_pano', { cor: true, nitidez: 8 }), textura('gente_pano_n'), textura('cenario/olho', { cor: true }), textura('gente_perna', { cor: true, nitidez: 8 }), textura('gente_perna_n', { nitidez: 8 }), textura('cenario/rosto_tinta')]);
  const g = new T.Group(), S = esqueleto(M.ossos), o = S.por, NB = M.ossos.length, vento = { value: new T.Vector4() }, queda = { value: new T.Vector3() }, qc = new T.Quaternion(); g.add(S.raiz);
  const COR = '#include <color_vertex>\n  float solto = 1.0 - vColor.a; vColor.a = 1.0; vColor.rgb = pow(vColor.rgb, vec3(2.2));';
  // pele: a luz entra um pouco e volta quente na passagem da luz para a sombra; na borda há um brilho fino de suor
  const pele = (mapa, rel, chave, tinta) => { const m = new T.MeshStandardMaterial({ map: mapa, normalMap: rel, roughness: .5, vertexColors: true }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <color_vertex>', COR);
      if (tinta) { s.uniforms.tinta = { value: tinta }; s.fragmentShader = 'uniform sampler2D tinta;\n' + s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.81, .72, .54) * (.72 + .28 * smoothstep(.02, .12, diffuseColor.g)), texture2D(tinta, vMapUv).r * .9);\n#include <color_fragment>').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n  reflectedLight.directSpecular *= mix(.2, .7, smoothstep(.015, .07, diffuseColor.r));'); }
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ float b = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.5); vec3 L = reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(.02)); float q = saturate(max(L.r, L.g)); outgoingLight += diffuseColor.rgb * vec3(.55, .16, .08) * q * (1.0 - q) * 1.6 + vec3(.5, .36, .24) * b * .22 * smoothstep(.02, .06, diffuseColor.r) * (ambientLightColor + .25); }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => chave; return dobrar(m, chave); };
  const mCab = pele(tx[0], tx[1], 'gente-cabeca', tx[9]), mPele = pele(tx[2], tx[3], 'gente-pele'), mPerna = pele(tx[7], tx[8], 'gente-pele'), mOlho = dobrar(new T.MeshStandardMaterial({ map: tx[6], color: '#d8cfc4', vertexColors: true, roughness: .14, envMapIntensity: 1.1 }), 'gente-olho');
  const mPano = new T.MeshStandardMaterial({ map: tx[4], normalMap: tx[5], roughness: .78, vertexColors: true, side: T.DoubleSide, alphaTest: .45, alphaToCoverage: true, color: tom });
  // as tranças ficam numa faixa da textura: em quem é idoso, elas são brancas
  mPano.onBeforeCompile = s => { s.uniforms.uVento = vento; s.uniforms.uBranco = { value: velho ? 1 : 0 }; s.fragmentShader = 'uniform float uBranco;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  if (vMapUv.y > .11 && vMapUv.y < .2) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .39, .35) + 2.2 * dot(sampledDiffuseColor.rgb, vec3(.33)), uBranco);'); s.uniforms.uQueda = queda; s.vertexShader = 'uniform vec4 uVento; uniform vec3 uQueda;\n' + s.vertexShader.replace('#include <color_vertex>', COR).replace('#include <begin_vertex>', `#include <begin_vertex>
      { if (uv.y < .2) transformed += solto * solto * uQueda; float k = solto * solto, f = position.x * 23.0 + position.y * 5.0; transformed += k * (uVento.xyz + length(uVento.xyz) * .35 * vec3(sin(uVento.w * 1.1 + f), .5 * sin(uVento.w * 1.7 + f), .6 * sin(uVento.w * 1.4 + f * .7)) + .006 * vec3(sin(uVento.w * .8 + f), 0.0, cos(uVento.w * .7 + f))); }`); }; mPano.customProgramCacheKey = () => 'gente-pano'; dobrar(mPano, 'gente-pano');
  // rosto que pisca, sorri e se assusta
  const gc = M.malhas.cabeca.g, nv = gc.attributes.position.count, R = M.dados.rostos; gc.morphAttributes.position ||= M.H.rostos.map((_, k) => { const a = new Float32Array(nv * 3); for (let i = 0; i < a.length; i++) a[i] = R[k * nv * 3 + i] * 1e-5; return new T.BufferAttribute(a, 3); }); gc.morphTargetsRelative = true;
  const cab = vestir(M.malhas.cabeca, mCab, S); cab.updateMorphTargets(); const olho = vestir(M.malhas.olho, mOlho, S); olho.castShadow = false; g.add(cab, vestir(M.malhas.pele, mPele, S), vestir(M.malhas.perna, mPerna, S), vestir(M.malhas.roupa, mPano, S), olho); g.traverse(m => { if (m.isMesh) m.receiveShadow = true; });

  // cada movimento é uma fila de quadros; na passagem de um para outro, a diferença some aos poucos e a captura toca inteira, sem ficar mole
  const Q = M.dados.mov, LUGAR = M.dados.lugar, MOV = M.H.movs, agora = new Float32Array(NB * 4), alvo = new Float32Array(NB * 4), falta = new Float32Array(NB * 4), base = o.Hips.onde, q = new T.Quaternion(), e = new T.Euler(), ondeAlvo = [0, 0, 0], onde = [0, 0, 0], faltaOnde = [0, 0, 0]; let passagem = 1, demora = .3;
  function somar(nome, f, peso = 1) {
    const [ini, n, , volta] = MOV[nome], a = Math.floor(f), u = f - a, A = ini + (volta ? ((a % n) + n) % n : lim(a, 0, n - 1)), B = ini + (volta ? (((a + 1) % n) + n) % n : lim(a + 1, 0, n - 1));
    for (let i = 0; i < NB; i++) for (const [F, w] of [[A, 1 - u], [B, u]]) { if (!w) continue; const p = (F * NB + i) * 4, k = i * 4, d = alvo[k] * Q[p] + alvo[k + 1] * Q[p + 1] + alvo[k + 2] * Q[p + 2] + alvo[k + 3] * Q[p + 3], s = (d < 0 ? -1 : 1) * w * peso / 32767; for (let c = 0; c < 4; c++) alvo[k + c] += Q[p + c] * s; }
    for (let c = 0; c < 3; c++) ondeAlvo[c] += peso * mix(LUGAR[A * 3 + c], LUGAR[B * 3 + c], u) * 1e-4;
  }
  const inteiro = v => { for (let i = 0; i < NB; i++) { const k = i * 4, n = 1 / (Math.hypot(v[k], v[k + 1], v[k + 2], v[k + 3]) || 1); for (let c = 0; c < 4; c++) v[k + c] *= n; } };
  // guarda, osso a osso, quanto falta para sair da pose de agora e chegar à do novo movimento
  const trocar = (seg = .3) => { for (let i = 0; i < NB; i++) { const k = i * 4, [ax, ay, az, aw] = [agora[k], agora[k + 1], agora[k + 2], agora[k + 3]], [bx, by, bz, bw] = [-alvo[k], -alvo[k + 1], -alvo[k + 2], alvo[k + 3]], r = [aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz], s = r[3] < 0 ? -1 : 1; for (let c = 0; c < 4; c++) falta[k + c] = r[c] * s; } for (let c = 0; c < 3; c++) faltaOnde[c] = onde[c] - ondeAlvo[c]; passagem = 0; demora = seg; };
  const aplicar = () => { const u = lim(passagem), w = 1 - u * u * u * (u * (6 * u - 15) + 10); for (let i = 0; i < NB; i++) { const k = i * 4; if (w > .001) { const x = falta[k] * w, y = falta[k + 1] * w, z = falta[k + 2] * w, W = 1 - w + falta[k + 3] * w, n = 1 / Math.hypot(x, y, z, W), [bx, by, bz, bw] = [alvo[k], alvo[k + 1], alvo[k + 2], alvo[k + 3]]; agora[k] = n * (W * bx + x * bw + y * bz - z * by); agora[k + 1] = n * (W * by - x * bz + y * bw + z * bx); agora[k + 2] = n * (W * bz + x * by - y * bx + z * bw); agora[k + 3] = n * (W * bw - x * bx - y * by - z * bz); } else for (let c = 0; c < 4; c++) agora[k + c] = alvo[k + c]; S.B[i].quaternion.set(agora[k], agora[k + 1], agora[k + 2], agora[k + 3]); } for (let c = 0; c < 3; c++) onde[c] = ondeAlvo[c] + faltaOnde[c] * w; S.raiz.position.set(base[0] + onde[0], base[1] + onde[1], base[2] + onde[2]); };
  const girar = (n, x, y = 0, z = 0) => o[n].quaternion.premultiply(q.setFromEuler(e.set(x, y, z)));

  let fase = 0, giro = 0, pisca = 2.5, jv = 0, sobe = 0; const cara = [0, 0, 0];
  const E = { corpo: g, pose: 'parado', aoPisar: () => {}, olhar: 0, humor: null, fala: false, salto: .5, desce: .5, desde: 0, antes: 'parado', ritmo: 1, atraso: 0, materiais: [mCab, mPele, mPerna, mPano, mOlho], osso: n => o[n], fase: () => fase,
    alvoDa(t) {
      alvo.fill(0); ondeAlvo.fill(0); const p = E.pose, [, n, fps, volta] = MOV[p], s = E.desde;
      somar(p, p === 'correr' ? fase * n : p === 'pular' ? lim(E.salto) * (n - 1) : p === 'abaixar' ? lim(E.desce) * (n - 1) : p === 'tropecar' ? s / TROPECO * (n - 1) : volta ? (t * E.ritmo + E.atraso) * fps : Math.min(n - 1, s * fps)); inteiro(alvo);
    },
    fixar(nome, t = 0) { E.pose = E.antes = nome; E.desde = 0; E.alvoDa(t); agora.set(alvo); for (let c = 0; c < 3; c++) onde[c] = ondeAlvo[c]; passagem = 1; aplicar(); },
    // "vel" é a velocidade em metros por segundo; o passo acelera junto com ela
    atualizar(dt, t, vel = 0) {
      const p = E.pose, corre = p === 'correr', muda = E.antes !== p; E.desde = muda ? 0 : E.desde + dt; if (muda && corre && M.H.depois[E.antes] !== undefined) fase = M.H.depois[E.antes]; else if (corre) { const a = fase; fase = frac(fase + dt * CADENCIA(vel)); M.H.pisa.forEach((x, i) => { if (frac(fase - x) < frac(a - x)) E.aoPisar(i); }); }
      E.alvoDa(t); if (muda) { trocar(PASSA[p] || .35); E.antes = p; } passagem += dt / demora; aplicar();
      // respiração: no peito, nos ombros e na cabeça, que compensa
      const f = p === 'cansado' ? 5.4 : p === 'sentado' ? 3.8 : 1.75, fo = p === 'cansado' ? .055 : p === 'sentado' ? .03 : /parado|susto|apoiado/.test(p) ? .012 : 0, r = Math.sin(t * f) + .25 * Math.sin(t * f * 2 + .6); if (fo) { girar('Spine', -fo * r * .8); girar('Spine1', -fo * r); girar('Neck', fo * 1.3 * r); girar('LeftShoulder', 0, 0, fo * r); girar('RightShoulder', 0, 0, -fo * r); }
      if (p === 'sentado') { girar('LeftLeg', .10 + .16 * Math.sin(t * 1.7)); girar('RightLeg', .13 * Math.sin(t * 1.3 + 2)); }
      giro = mix(giro, E.olhar, aos(dt, 6)); if (Math.abs(giro) > .002) { girar('Spine1', 0, giro * .22); girar('Neck', 0, giro * .30); girar('Head', 0, giro * .48); }
      pisca -= dt; if (pisca < -.16) pisca = 1.6 + 3.4 * frac(t * 7.13); const medo = p === 'susto' || p === 'tropecar' ? 1 : p === 'correr' || p === 'pular' || p === 'abaixar' ? .45 : p === 'sentado' ? .25 : 0, ale = E.humor === 'feliz' ? 1 : 0, w = aos(dt, 9);
      cara[0] = pisca < 0 ? Math.sin(-pisca / .16 * Math.PI) : 0; cara[1] = mix(cara[1], ale, w); cara[2] = mix(cara[2], ale ? 0 : medo, w); for (let i = 0; i < 3; i++) cab.morphTargetInfluences[i] = cara[i];
      // as tranças pendem para baixo, para onde quer que a cabeça se incline
      g.updateWorldMatrix(false, true); g.getWorldQuaternion(q); o.Head.getWorldQuaternion(qc); queda.value.set(0, -1, 0).applyQuaternion(q).applyQuaternion(qc.invert()); queda.value.y += 1; queda.value.multiplyScalar(.17);
      // tranças, contas e franja: para trás com a velocidade, e um pulinho a cada passo
      jv = mix(jv, /correr|pular|tropecar|abaixar/.test(p) ? Math.min(1, vel / 10) : 0, aos(dt, 5)); sobe = mix(sobe, p === 'pular' ? (.5 - E.salto) * -.22 : 0, aos(dt, 8)); const b = Math.cos(12.566 * (fase - .02)); vento.value.set(corre ? .025 * Math.sin(6.283 * fase) : 0, jv * (.035 + .035 * b) + sobe, -.13 * jv + .02 * jv * b, t * (2.4 + 8 * jv));
    } };
  E.fixar('parado'); return E;
}
