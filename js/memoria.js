// A memória do lugar: pessoas de outro tempo, feitas de luz, mostram como uma marca surgiu
import * as T from '../vendor/three.min.js';
import { altura, suave } from './mundo.js';
import { mancha } from './texturas.js';
import { pessoa, estatua } from './figuras.js';
import { PASSOS_TRILHA, noCaminho, compr } from './marcas.js';
import { cam } from './motor.js';

const uT = { value: 0 }, OURO = '#ffc46a', AZUL = '#a9dcff';
const luz = (uA, uC, uF, anda) => new T.ShaderMaterial({
  transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uT, uA, uC, uF, uK: { value: anda ? 1 : 0 } },
  // quem anda balança as pernas e, ao contrário, os braços
  vertexShader: `uniform float uF,uK;varying float vB,vY;void main(){vec3 p=position;float s=clamp(p.x/.07,-1.,1.),g=sin(uF)*uK;
    p.z+=max(0.,.88-p.y)*s*g*.52;p.z-=max(0.,1.32-p.y)*step(.88,p.y)*smoothstep(.17,.24,abs(p.x))*s*g*.5;p.y+=abs(cos(uF))*.03*uK;
    vec4 q=modelViewMatrix*vec4(p,1.);vB=abs(dot(normalize(normalMatrix*normal),normalize(-q.xyz)));vY=(modelMatrix*vec4(p,1.)).y;gl_Position=projectionMatrix*q;}`,
  fragmentShader: `uniform float uT,uA;uniform vec3 uC;varying float vB,vY;void main(){float f=pow(1.-vB,1.7);gl_FragColor=vec4(uC*(.17+.95*f+.05*sin(vY*34.-uT*2.6))*uA,1.);
    #include <colorspace_fragment>
  }`
});
export function criarMemoria(cena, camp) {
  let atual = null; const modelo = n => camp.todos.find(g => g.userData.nome === n), chama = mancha('255,255,255'); let estudante = null;
  // cada vulto é a forma parada da pessoa, sem duplicar a geometria
  const vulto = (m, cor = OURO, anda = false) => { const uA = { value: 0 }, uF = { value: Math.random() * 6 }, mat = luz(uA, { value: new T.Color(cor) }, uF, anda), g = new T.Group(), v = new T.Mesh(estatua(m), mat); v.renderOrder = 5; g.scale.copy(m.scale); g.add(v); return { g, uA, uF, mat }; };
  const por = (v, x, z, olhar, dy = 0) => { v.g.position.set(x, altura(x, z) + dy, z); if (olhar) v.g.rotation.y = Math.atan2(olhar[0] - x, olhar[1] - z); return v; };
  const brilho = (cor, r) => { const m = new T.Mesh(new T.CircleGeometry(r, 28).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: chama, color: cor, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: T.AdditiveBlending })); m.renderOrder = 4; return m; };
  const CENAS = {
    // muitas noites, muitos fogos: três rodas de gente, uma depois da outra. Com o.noite, é a dupla quem puxa o tempo: { n: qual noite, f: força do fogo }
    fogueira(o, G) {
      const { x, z } = o;
      const fogo = Array.from({ length: 5 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: chama, color: ['#ff7a24', '#ffa53c', '#ffdf8c', '#ff8c2e', '#ffc257'][i], transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); s.renderOrder = 6; G.add(s); return s; }), chao = brilho('#ff8a35', 3.6); chao.position.set(x, altura(x, z) + .1, z); G.add(chao);
      const rodas = [[['Mulher do grupo', .6], ['Menino', 1.7], ['Menina', 3.1]], [['Menina', .1], ['Mulher do grupo', 2.3], ['Mulher do grupo', 3.6], ['Menino', 5.4]], [['Menino', .9], ['Menina', 2], ['Mulher do grupo', 2.9], ['Mulher do grupo', 5.7]]].map(r => r.map(([n, a]) => { const v = por(vulto(modelo(n)), x + Math.cos(a) * 1.95, z + Math.sin(a) * 1.95, [x, z]); G.add(v.g); return v; }));
      return (t, k) => { const c = 3.6, u = (t % c) / c, n = (o.noite ? o.noite.n : Math.floor(t / c)) % 3, f = o.noite ? o.noite.f : suave(0, .22, u) * (1 - suave(.8, 1, u)); rodas.forEach((r, i) => r.forEach(v => { v.uA.value = i === n ? f * k : 0; v.g.visible = i === n; v.g.position.y = altura(v.g.position.x, v.g.position.z); })); fogo.forEach((s, i) => { const h = .62 - i * .06 + .08 * Math.sin(t * (7 + i) + i * 2); s.position.set(x + .1 * Math.sin(t * (3 + i) + i), altura(x, z) + .3 + h * .55 + i * .07, z + .06 * Math.cos(t * 4 + i)); s.scale.set(.75 - i * .1, h * 2.1, 1); s.material.opacity = .85 * f * k; }); chao.material.opacity = f * k * (.6 + .07 * Math.sin(t * 9)); };
    },
    // muitos pés: gente que vai ao rio e volta
    trilha(o, G) {
      const tam = compr(PASSOS_TRILHA), L = ['Caçador', 'Mãe', 'Caçador', 'Mãe', 'Mãe', 'Caçador', 'Caçador'].map((n, i) => { const v = vulto(modelo(n), OURO, true); v.k = i === 2 || i === 4 ? .68 : 1; v.g.scale.multiplyScalar(v.k); v.s = i / 7 * tam * 2; v.l = i % 2 ? .2 : .1; G.add(v.g); return v; }); let ant = 0;
      return (t, k) => { const dt = t - ant; ant = t; for (const v of L) { v.s = (v.s + dt * 1.25) % (tam * 2); v.uF.value += dt * 4.6 / v.k; const vai = v.s < tam, d = vai ? v.s : tam * 2 - v.s, [x, z, g] = noCaminho(PASSOS_TRILHA, d), l = vai ? v.l : -v.l - .22; por(v, x + Math.cos(g) * l, z - Math.sin(g) * l, null); v.g.rotation.y = vai ? g : g + Math.PI; v.uA.value = k * suave(0, 1, d) * suave(tam, tam - 1.4, d) * suave(1.5, 3.4, Math.hypot(x - cam.position.x, z - cam.position.z)); } };   // quem chega perto da dupla some, para não tapar o caminho
    },
    // muitas refeições: cada concha jogada aumenta o monte
    conchas({ x, z }, G) {
      const Q = [['Mulher do grupo', 2.15], ['Menina', 2.95], ['Menino', 1.3], ['Mulher do grupo', .35]].map(([n, a]) => { const v = por(vulto(modelo(n)), x + Math.cos(a) * 2.5, z + Math.sin(a) * 2.15, [x, z]); G.add(v.g); return v; }), pe = por(vulto(modelo('Mãe')), x - 2.6, z - .6, [x, z]); G.add(pe.g);
      const C = Array.from({ length: 10 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: chama, color: '#fff0cf', transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); s.scale.setScalar(.26); s.renderOrder = 6; G.add(s); return { s, i }; });
      return (t, k) => { [...Q, pe].forEach(v => v.uA.value = k); C.forEach(({ s, i }) => { const u = (t * .55 + i * .37) % 1, n = Math.floor(t * .55 + i * .37), p = Q[(i + n) % 4].g.position, a = i * 2.4 + n, X = x + Math.cos(a) * .7, Z = z + Math.sin(a) * .5, y = p.y + .55; s.position.set(p.x + (X - p.x) * u, y + (altura(x, z) + .5 - y) * u + 1.1 * u * (1 - u) * 4 * .5, p.z + (Z - p.z) * u); s.material.opacity = k * suave(0, .12, u) * (1 - suave(.9, 1, u)); }); };
    },
    // gerações que caminham pela mesma praia: os de antes, em dourado, e os que virão, em azul
    geracoes({ caminho }, G) {
      const tam = compr(caminho), n = 13, L = Array.from({ length: n }, (_, i) => { const azul = i > 7, k = i % 4 === 2 ? .66 : i % 4 === 3 ? .84 : 1, v = vulto(modelo(i % 2 ? 'Mãe' : 'Jovem'), azul ? AZUL : OURO, true); v.k = k; v.g.scale.multiplyScalar(k); v.s = tam * (1 - i / n); v.l = i % 3 * .45 - .45; G.add(v.g); return v; }); let ant = 0;
      return (t, k) => { const dt = t - ant; ant = t; for (const v of L) { v.s = (v.s + dt * 1.15) % tam; v.uF.value += dt * 4.4 / v.k; const [x, z, g] = noCaminho(caminho, v.s); por(v, x + Math.cos(g) * v.l, z - Math.sin(g) * v.l, null); v.g.rotation.y = g; v.uA.value = k * suave(0, 2, v.s) * suave(tam, tam - 2, v.s); } };
    },
    // a lagoa volta a encher por um momento e, aos poucos, encolhe até sumir. Com tempo.v, é a dupla quem puxa: 0 é cheia, 1 é seca
    lagoa({ x, z, tempo }, G) {
      const y = altura(x, z), T1 = 7.5, mat = (cor, a) => new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: a, depthWrite: false, depthTest: false, blending: T.AdditiveBlending }), agua = new T.Mesh(new T.CircleGeometry(5, 56).rotateX(-Math.PI / 2), tempo ? new T.MeshBasicMaterial({ color: '#4d97ad', transparent: true, opacity: 0, depthWrite: false, depthTest: false }) : mat('#1f6fb0', 0)), beira = new T.Mesh(new T.RingGeometry(4.86, 5.04, 72).rotateX(-Math.PI / 2), mat('#cfeaff', 0)), onda = new T.Mesh(new T.RingGeometry(.94, 1, 48).rotateX(-Math.PI / 2), mat('#9fd4ff', 0)); [agua, beira, onda].forEach((m, i) => { m.position.set(x, y + .2 + i * .01, z); m.renderOrder = 4; G.add(m); });
      const L = [['Mulher do grupo', 2.5], ['Menina', 3.4], ['Mãe', 4.3], ['Menino', 5.2], ['Mulher do grupo', .2]].map(([n, a]) => { const v = por(vulto(modelo(n)), x + Math.cos(a) * 5.35, z + Math.sin(a) * 5.35, [x, z]); G.add(v.g); return v; }), P = Array.from({ length: 4 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: chama, color: '#e6f6ff', transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: T.AdditiveBlending })); s.renderOrder = 6; G.add(s); return { s, a: i * 1.7 + .5 }; });
      return (t, k) => { const u = tempo ? .1 + .84 * tempo.v : (t % T1) / T1, r = 1 - .93 * suave(.3, .82, u), f = k * suave(0, .08, u) * (1 - suave(.92, 1, u)); agua.scale.set(r, 1, r); beira.scale.set(r, 1, r); agua.material.opacity = (tempo ? .86 : .62) * f; beira.material.opacity = .85 * f; const o = (t * .4) % 1; onda.scale.setScalar(.3 + o * 4.2 * r); onda.material.opacity = .5 * f * (1 - o) * (1 - suave(.45, .7, u)); L.forEach((v, i) => { v.uA.value = f * (1 - suave(.42 + i * .07, .56 + i * .07, u)); }); P.forEach(({ s, a }, i) => { const p = (t * .7 + i * .29) % 1, R = 2.6 * r; s.position.set(x + Math.cos(a + p) * R, y + .25 + 4 * p * (1 - p) * .75, z + Math.sin(a + p) * R); s.scale.set(.42, .26, 1); s.material.opacity = f * suave(0, .1, p) * (1 - suave(.85, 1, p)) * (1 - suave(.34, .5, u)); }); };
    },
    // os arbustos cheios de frutos: a colheita leva primeiro os galhos de baixo
    arbustos({ x, z }, G) {
      const T1 = 7.5, N = 30, F = Array.from({ length: N }, (_, i) => { const [a, b, q] = [[0, 0, 1.25], [1.9, .9, 1.05], [-1.3, 1.7, 1.1], [1, -1.7, .9]][i % 4], g = i * 2.4, X = x + a + Math.cos(g) * .68 * q, Z = z + b + Math.sin(g) * .68 * q, h = .42 + (i / N) * .98, s = new T.Sprite(new T.SpriteMaterial({ map: chama, color: i % 3 ? '#ff8a4a' : '#ffc45a', transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); s.position.set(X, altura(X, Z) + h, Z); s.scale.setScalar(.36); s.renderOrder = 6; G.add(s); return { s, some: .16 + .62 * (i / N) }; });
      const L = [['Mãe', 3.5], ['Jovem', 5.4], ['Menina', 2.3], ['Mãe', .7]].map(([n, a]) => { const v = por(vulto(modelo(n)), x + Math.cos(a) * 2.75, z + Math.sin(a) * 2.6, [x, z]); G.add(v.g); return v; });
      return (t, k) => { const u = (t % T1) / T1, f = k * suave(0, .08, u) * (1 - suave(.92, 1, u)); F.forEach(({ s, some }, i) => { s.material.opacity = f * (i > N - 5 ? 1 : 1 - suave(some, some + .05, u)) * (.85 + .15 * Math.sin(t * 3 + i)); }); L.forEach(v => { v.uA.value = f; }); };
    },
    // o grupo que cresce: poucas pessoas, mais pessoas, muitas pessoas. Com roda, a dupla reparte a água: { gente: quantos vieram, bebeu: quantos já beberam }
    abrigos({ x, z, roda }, G) {
      const T1 = 8, Q = ['Mãe', 'Jovem', 'Menina', 'Mulher do grupo', 'Caçador', 'Menino', 'Mãe', 'Menina', 'Jovem', 'Mulher do grupo', 'Menino', 'Mãe'], L = Q.map((n, i) => { const a = 2.2 + i * .53 % 3.6, r = 2.5 + (i % 3) * .75, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r, v = por(vulto(modelo(n)), X, Z, [x + (i % 4 - 1.5), z + 3]); v.onda = i < 3 ? 0 : i < 7 ? 1 : 2; v.c = new T.Color(OURO); v.mat.uniforms.uC.value = v.c; G.add(v.g); return v; }), azul = new T.Color(AZUL); if (roda) { roda.onde = L.map(v => v.g.position); return (t, k) => L.forEach((v, i) => { v.uA.value += ((i < roda.gente ? k : 0) - v.uA.value) * .07; if (i < roda.bebeu) v.c.lerp(azul, .08); else v.c.set(OURO); }); }
      return (t, k) => { const u = (t % T1) / T1, fim = 1 - suave(.93, 1, u); L.forEach((v, i) => { const e = v.onda * .27 + (i % 4) * .025; v.uA.value = k * fim * suave(e, e + .09, u); }); };
    },
    // alguém do futuro encontra a marca do povo
    futuro({ x, z, de }, G) {
      if (!estudante) estudante = pessoa({ pose: 'em pe', tom: 1, roupa: '#fff', cabelo: 'curto', crianca: true, escala: .86 });
      const d = Math.hypot(de[0] - x, de[1] - z), L = [-.62, .62].map((l, i) => { const v = vulto(estudante, AZUL, true); const mo = new T.Mesh(new T.CapsuleGeometry(.15, .2, 4, 10), new T.ShaderMaterial()); mo.material = luz(v.uA, { value: new T.Color(AZUL) }, v.uF, false); mo.scale.set(1, 1, .6); mo.position.set(0, 1.18, -.2); mo.renderOrder = 5; v.g.add(mo); v.l = l; v.g.scale.multiplyScalar(i ? .94 : 1); G.add(v.g); return v; }), ux = (de[0] - x) / d, uz = (de[1] - z) / d;
      return (t, k) => L.forEach((v, i) => { const u = suave(0, 1, Math.min(1, (t - i * .35) / 4.2)), r = d + (1.35 - d) * u, X = x + ux * r - uz * v.l, Z = z + uz * r + ux * v.l; por(v, X, Z, [x, z]); v.mat.uniforms.uK.value = 1 - suave(.86, 1, u); v.uF.value = u * d * 4 + i; v.g.rotation.x = .1 * suave(.9, 1, u); v.uA.value = k * suave(0, .15, u + .02); });
    }
  };
  return {
    mostrar(nome, o) { this.tirar(true); const G = new T.Group(); cena.add(G); atual = { G, quadro: CENAS[nome](o, G), t: 0, k: 0, alvo: 1 }; atual.quadro(0, 0); },
    tirar(ja) { if (!atual) return; if (ja) { this.limpar(); } else atual.alvo = 0; },
    limpar() { const G = atual.G; cena.remove(G); G.traverse(m => m.material?.dispose()); atual = null; },
    atualizar(dt, t) { uT.value = t; if (!atual) return; const a = atual; a.t += dt; a.k += Math.sign(a.alvo - a.k) * Math.min(Math.abs(a.alvo - a.k), dt * 1.3); if (!a.alvo && a.k <= 0) return this.limpar(); a.quadro(a.t, a.k); }
  };
}
