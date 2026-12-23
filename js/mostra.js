// Cenário da Jornada 8: a corda do tempo, os painéis da Mostra, as vinte lanternas, os vaga-lumes, o bastão e a cidade de longe (a de perto está em cidade.js)
import * as T from '../vendor/three.min.js';
import { peca, haste, bola, altura, distRio } from './mundo.js';
import { mancha } from './texturas.js';
import { rotaLivre } from './caminho.js';
import { malha } from './parada.js';
import { rocha } from './gente.js';
import { criarMudancas } from './mudancas.js';
import { criarCidade } from './cidade.js';

const O2 = tex => ({ tex, liso: true }), LISO = { liso: true, var: 0 }, GALHO = '#7d5f48', P = (x, z, y = 0) => [x, altura(x, z) + y, z], dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, texDe = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
const limpar = G => { G.traverse(m => { m.geometry?.dispose(); if (m.userData.tex) { m.material.map?.dispose(); m.material.dispose(); } }); G.clear(); };
export const NOS = 30, ANOS = 300;   // trinta nós, trezentos mil anos

export function criarMostra(cena, mundo) {
  const primeiro = cena.children.length, camp = criarMudancas(cena, mundo), G = Object.fromEntries(['corda', 'estacas', 'cores', 'estacoes', 'lanternas', 'cidade', 'ruas'].map(k => { const g = new T.Group(); cena.add(g); return [k, g]; })), solidos = {}, luzes = [];
  const solido = (de, x, z, r) => { const o = { x, z, r, leve: true }; (solidos[de] ||= []).push(o); mundo.obstaculos.push(o); }, soltar = de => { (solidos[de] || []).forEach(o => { o.r = 0; const i = mundo.obstaculos.indexOf(o); if (i >= 0) mundo.obstaculos.splice(i, 1); }); solidos[de] = []; };

  // ---------- a corda: começa na primeira fogueira, segue o caminho e acaba junto do fogo da aldeia
  const S0 = 1.4, S1 = () => camp.comprimento - .15, sDe = anos => S1() - (S1() - S0) * anos / ANOS, anosDe = s => ANOS * (S1() - s) / (S1() - S0);
  const trecho = (a, b, r, cor, sobe = .045) => { const n = Math.max(6, Math.ceil((b - a) / .4)), pts = Array.from({ length: n + 1 }, (_, i) => { const q = camp.noTrajeto(a + (b - a) * i / n); return new T.Vector3(...P(q.x, q.z, sobe)); }); return peca(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n * 3, r, 7, false), cor, { ...O2('fios'), var: .04 }); };
  const placa = (linhas, { cor = '#7e2712', w = .92, h = .5 } = {}) => { const [c, g] = tela(552, Math.round(552 * h / w)); g.fillStyle = '#f6e6c6'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = cor; g.fillRect(0, 0, c.width, 26); g.fillRect(0, c.height - 14, c.width, 14); g.textAlign = 'center'; linhas.forEach(([t, k, y, tom]) => { g.fillStyle = tom || '#2a0e10'; g.font = `800 ${k}px Titulo,sans-serif`; while (g.measureText(t).width > 516) { k -= 4; g.font = `800 ${k}px Titulo,sans-serif`; } g.fillText(t, 276, y); }); const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map: texDe(c), side: T.DoubleSide, emissive: '#fff', emissiveMap: null, emissiveIntensity: 0 })); m.userData.tex = true; return m; };
  Object.assign(camp, {
    grupos8: G, sDe, anosDe,
    porCorda() {
      limpar(G.corda); limpar(G.estacas); limpar(G.cores); camp.estacas = {}; const L = [trecho(S0, S1(), .042, '#d9b988')];
      for (let i = 0; i <= NOS; i++) { const q = camp.noTrajeto(sDe(i * ANOS / NOS)), dez = i % 10 === 0, cinco = i % 5 === 0, c = dez ? '#a5341a' : cinco ? '#d08a22' : '#c9a26a'; L.push(peca(new T.SphereGeometry(dez ? .13 : .1, 10, 8), c, { p: P(q.x, q.z, .06), s: [1, .72, 1], ...O2('fios') }), peca(new T.TorusGeometry(dez ? .13 : .1, .026, 5, 12).rotateX(Math.PI / 2), '#8a6a3a', { p: P(q.x, q.z, .06), liso: true })); }
      G.corda.add(malha(L)); G.corda.visible = true;
      // três placas dão o tamanho da corda: 300, 200 e 100 mil anos
      for (const a of [200, 100]) { const s = sDe(a), q = camp.noTrajeto(s), l = 1, x = q.x - q.uz * .8 * l, z = q.z + q.ux * .8 * l, g = new T.Group(), m = placa([[`${a} mil`, 118, 150], ['anos atrás', 62, 232]], { cor: '#b98a4a', w: .62, h: .32 }); m.position.y = .62; g.add(m, malha([haste([0, -.2, -.02], [0, .74, -.02], .026, .02, GALHO, 6)])); g.position.set(...P(x, z)); g.rotation.y = Math.atan2(-q.ux, -q.uz); G.corda.add(g); }
    },
    // a estaca fica ao lado da corda, virada para quem vem do começo
    fincar(id, anos, nome, cor) {
      const s = sDe(anos), q = camp.noTrajeto(s), livre = l => { const x = q.x - q.uz * .75 * l, z = q.z + q.ux * .75 * l; return Math.min(...mundo.obstaculos.filter(o => o.r > 0).map(o => Math.hypot(o.x - x, o.z - z) - o.r)); }, l = id === 'escrita' ? (camp.estacas.ficar?.l || 1) * -1 : livre(1) >= livre(-1) - .15 ? 1 : -1, g = new T.Group(), alto = id === 'escrita' ? 1.1 : 1.45, m = placa([[anos ? `${anos} mil anos` : 'Hoje', 92, 128, cor], [nome, 70, 226]], { cor }); m.position.set(0, alto, .05);
      g.add(m, malha([haste([0, -.3, 0], [0, alto + .42, 0], .045, .036, GALHO, 8), haste([-.5, alto + .27, .02], [.5, alto + .27, .02], .026, .024, '#8a6a4e', 6), bola([0, alto + .47, 0], .075, cor, [1, 1, 1], 1), ...[0, 1, 2, 3, 4].map(i => rocha([Math.cos(i * 1.257) * .17, .04, Math.sin(i * 1.257) * .17], [.1, .08, .1], ['#b5a794', '#9b8d7e'][i % 2], i + 1))]));
      g.position.set(...P(q.x - q.uz * .75 * l, q.z + q.ux * .75 * l)); g.rotation.y = Math.atan2(-q.ux, -q.uz); G.estacas.add(g); camp.estacas[id] = { x: g.position.x, z: g.position.z, s, l, g }; return g;
    },
    // pinta a corda: vermelho para o tempo de andar, verde para o tempo de plantar
    // "grossa" serve para a vista do alto, em que a corda precisa aparecer de longe
    pintarCorda(k = 1, grossa = false) { limpar(G.cores); const e = grossa ? .26 : .075, a = sDe(ANOS), b = sDe(12), c = S1(), t = a + (c - a) * k, L = [trecho(a, Math.max(a + .1, Math.min(t, b)), e, '#c23b1f', .06)]; if (t > b + .1) L.push(trecho(b, t, e * 1.12, '#4f9a3c', .065)); if (grossa) for (let i = 0; i <= NOS; i++) { const s = sDe(ANOS - i * ANOS / NOS); if (s > t + .05) break; const q = camp.noTrajeto(s); L.push(peca(new T.SphereGeometry(i % 10 ? .3 : .42, 10, 8), i % 10 ? '#f6e6c6' : '#7e2712', { p: P(q.x, q.z, .25), ...LISO })); } G.cores.add(malha(L)); },
    guardarCorda() { ['corda', 'estacas', 'cores'].forEach(k => limpar(G[k])); camp.estacas = {}; },
    // onde está quem joga: quantos mil anos atrás, e se está perto da corda
    ondeNaCorda(p) { const q = camp.sPerto(p), s = q.s; return { s, anos: Math.max(0, Math.min(ANOS, anosDe(s))), longe: dist(camp.noTrajeto(s), p) }; },

    // ---------- os cinco painéis da Mostra, cada um com quatro lanternas
    // cada painel fica onde cabe, perto da parte da história que ele conta, com a frente aberta para quem olha
    lugaresDaMostra() {
      soltar('estacoes'); const praca = camp.praca, meio = camp.meioDaPraca(), gente = new Set(camp.todos.filter(g => g !== camp.anciao).map(g => g.userData.ob)), nova = camp.novas?.[0], obs = mundo.obstaculos.filter(o => o.r > 0 && !gente.has(o)).map(o => ({ x: o.x, z: o.z, r: o.r, copa: o.arvore ? 1.7 : 0 })).concat((camp.novas || []).map(n => ({ x: n.x, z: n.z, r: n.raio, copa: 0 }))), postas = [];
      const livre = (x, z) => { let f = 9; for (const o of obs) f = Math.min(f, Math.hypot(o.x - x, o.z - z) - Math.max(o.r, o.copa)); return f; }, trilha = (x, z) => Math.min(...camp.trajeto.map(q => Math.hypot(q.x - x, q.z - z)));
      const achar = (o, de, ate) => {
        const l = []; for (let d = de; d <= ate; d += .45) for (let i = 0; i < 24; i++) {
          const u = i / 24 * Math.PI * 2, x = o.x + Math.sin(u) * d, z = o.z + Math.cos(u) * d; if (livre(x, z) < .85 || trilha(x, z) < 1.25 || distRio(x, z) < 7.5) continue; const perto = postas.reduce((n, q) => n + 1.5 * Math.max(0, 3.4 - Math.hypot(q.x - x, q.z - z)), 0) + (d - de) * .16, paraPraca = Math.atan2(praca.x - x, praca.z - z);
          for (let k = 0; k < 16; k++) { const g = k / 16 * Math.PI * 2, sx = Math.sin(g), cz = Math.cos(g); let aberto = 1; for (const t of [.9, 1.7, 2.5, 3.4, 4.4]) aberto = Math.min(aberto, livre(x + sx * t, z + cz * t) - (t < 1 ? .1 : .35)); if (aberto < 0) continue; const a = g - paraPraca, daTrilha = trilha(x + sx * 1.7, z + cz * 1.7); l.push({ x, z, giro: g, n: 2 * aberto + .35 * Math.cos(a) - perto - .12 * daTrilha }); }
        }
        l.sort((a, b) => b.n - a.n); const p = l.slice(0, 40).find(q => rotaLivre(meio, { x: q.x + Math.sin(q.giro) * 1.7, z: q.z + Math.cos(q.giro) * 1.7 }, mundo.obstaculos, .34)) || l[0] || (q => ({ x: q.x, z: q.z, giro: q.giro }))(camp.beira(camp.sEntrada + 2, 2, 1.5)); postas.push(p); return p;
      };
      const F = [achar(camp.noTrajeto(camp.sEntrada + 2.4), 1.3, 4), achar(camp.noTrajeto((camp.sEntrada + camp.comprimento) / 2 + .8), 1.3, 4.4), achar(camp.fonte, 2.3, 6), achar(praca, 3.2, 7.6), nova ? achar(nova, nova.raio + 1.2, nova.raio + 5) : achar(camp.lugares.celeiro.foco, 2.8, 6)];
      camp.estacoes = F.map((p, i) => { const c = Math.cos(p.giro), s = Math.sin(p.giro); for (const l of [-.55, .55]) solido('estacoes', p.x + c * l, p.z - s * l, .3); return { x: p.x, z: p.z, giro: p.giro, h: 2.5, i, frente: { x: p.x + s * 1.7, z: p.z + c * 1.7 } }; }); return camp.estacoes;
    },
    // imagens: um canvas ou uma figura para cada parte
    montarEstacoes(textos, imagens) {
      limpar(G.estacoes); limpar(G.lanternas); luzes.length = 0; camp.estacoes.forEach((p, i) => {
        const g = new T.Group(), W = 1.66, H = 1.2, [c, k] = tela(996, 720), im = imagens[i], iw = im?.naturalWidth || im?.width || 1, ih = im?.naturalHeight || im?.height || 1; k.fillStyle = '#f6e6c6'; k.fillRect(0, 0, 996, 720); k.fillStyle = '#7e2712'; k.fillRect(0, 0, 996, 116); k.fillStyle = '#f3b65c'; k.beginPath(); k.arc(70, 58, 41, 0, 7); k.fill(); k.fillStyle = '#2a0e10'; k.font = '800 54px Titulo,sans-serif'; k.textAlign = 'center'; k.fillText(i + 1, 70, 77); k.textAlign = 'left'; k.fillStyle = '#fdf1da'; k.font = '800 58px Titulo,sans-serif'; k.fillText(textos[i], 132, 78);
        if (im) { const e = Math.min(940 / iw, 566 / ih); k.drawImage(im, 498 - iw * e / 2, 418 - ih * e / 2, iw * e, ih * e); } const tx = texDe(c), m = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshLambertMaterial({ map: tx, emissive: '#fff', emissiveMap: tx, emissiveIntensity: .16 })); m.userData.tex = true; m.position.set(0, 1.46, .05); p.mat = m.material;
        const L = [peca(new T.BoxGeometry(W + .14, H + .14, .06), '#6b4a30', { p: [0, 1.46, 0], ...O2('casca'), var: 0 })]; for (const l of [-1, 1]) L.push(haste([l * .78, -.25, -.06], [l * .78, 2.34, -.06], .05, .042, GALHO, 7)); L.push(haste([-1, 2.24, -.02], [1, 2.24, -.02], .04, .036, '#8a6a4e', 7)); for (let j = 0; j < 9; j++) { const x = -.8 + j * .2; L.push(peca(new T.ConeGeometry(.07, .15, 3), ['#a5341a', '#d08a22', '#2f7f7a', '#efe2c8'][j % 4], { p: [x, 2.13, .02], r: [Math.PI, 0, 0], s: [1, 1, .2], liso: true })); }
        g.add(m, malha(L)); g.position.set(...P(p.x, p.z)); g.rotation.y = p.giro; G.estacoes.add(g); mundo.capinar(p.x, p.z, 1.5); porLanternas(p, i);
      });
    },
    // acende as quatro lanternas de uma parte; "k" vai de 0 a 1
    acender8(i, k = 1) { const l = luzes[i]; if (!l) return; l.k = k; l.quatro.visible = l.halo.visible = k > .02; camp.estacoes[i].mat.emissiveIntensity = .16 + .3 * k; },

    // ---------- quem veio de longe se senta em volta do fogo
    // "olho" é quem joga: a roda se forma diante dele, sem ninguém atrás de casa ou painel
    emRoda(l, olho) {
      const p = camp.praca, usados = [], yaw = Math.atan2(-Math.sin(olho.yaw), -Math.cos(olho.yaw)), obs = mundo.obstaculos.filter(o => o.r >= .5), ve = (x, z) => { const d = Math.hypot(x - olho.x, z - olho.z); let f = 1; for (const o of obs) { const t = Math.max(0, Math.min(1, ((o.x - olho.x) * (x - olho.x) + (o.z - olho.z) * (z - olho.z)) / d ** 2)); f = Math.min(f, Math.hypot(olho.x + (x - olho.x) * t - o.x, olho.z + (z - olho.z) * t - o.z) - o.r); } return Math.min(.5, f); };
      l.forEach(g => { g.userData.ob.r = .3; const q = camp.lugarPerto(p, [1.9, 2.3, 2.7, 3.2, 3.8, 4.5, 5.2], { min: .36, longe: 0, nota: (x, z) => { const a = Math.atan2(x - olho.x, z - olho.z) - yaw, c = Math.cos(a), d = Math.hypot(x - olho.x, z - olho.z); return (c > .72 ? 1.6 : c * 1.2) + 2 * ve(x, z) - 1.5 * Math.max(0, .16 - Math.abs(a)) - .2 * Math.abs(d - 4) - usados.reduce((n, u) => n + 1.6 * Math.max(0, .8 - Math.hypot(u.x - x, u.z - z)), 0); } }); usados.push(q); camp.mudar(g, q.x, q.z, [p.x, p.z]); g.userData.s = null; g.userData.anda = false; });
    },

    // ---------- hoje: do outro lado do rio, as casas viram vila, e a vila vira cidade
    porCidade() {
      if (G.cidade.children.length) return; const [c, g] = tela(128, 256); g.fillStyle = '#1b1c2b'; g.fillRect(0, 0, 128, 256); let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let y = 8; y < 250; y += 15) for (let x = 8; x < 122; x += 15) { const v = rnd(); g.fillStyle = v < .5 ? ['#ffd98a', '#ffe9b8', '#ffc766'][Math.floor(rnd() * 3)] : '#26283a'; g.fillRect(x, y, 9, 9); }
      const tx = texDe(c), mat = new T.MeshBasicMaterial({ map: tx, fog: false }), geo = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), uv = geo.attributes.uv, nor = geo.attributes.normal; for (let i = 0; i < uv.count; i++) if (Math.abs(nor.getY(i)) > .5) uv.setXY(i, .02, .01); const M = new T.Matrix4(), q = new T.Quaternion(), px = camp.praca.x; camp.bairros = [];
      [[60, 1.2, 2.4, 2.4, 1.3, -47, 13], [70, 2.6, 6.5, 2.8, 1.5, -58, 14], [46, 8, 21, 3.4, 1.8, -72, 18]].forEach(([n, h0, h1, l0, l1, z0, dz], b) => {
        const m = new T.InstancedMesh(geo, mat, n), cor = new T.Color(); for (let i = 0; i < n; i++) { const a = (i + .5) / n * 2 - 1 + (rnd() - .5) * .05, x = px + a * (b === 2 ? 46 : 58) + (rnd() - .5) * 3, z = z0 - rnd() * dz, centro = 1 - Math.abs(a) * .72, h = (h0 + (h1 - h0) * rnd() ** 1.6) * centro + .6, l = l0 + l1 * (rnd() - .5); M.compose(new T.Vector3(x, altura(x, z) - .8, z), q.setFromAxisAngle(new T.Vector3(0, 1, 0), (rnd() - .5) * .7), new T.Vector3(l, h + .8, l * (.8 + rnd() * .5))); m.setMatrixAt(i, M); m.setColorAt(i, cor.setHSL(.07 + rnd() * .06, .25, .62 + rnd() * .38)); }
        m.frustumCulled = false; m.visible = false; G.cidade.add(m); camp.bairros.push(m);
      });
      // as luzes da beira, do outro lado do rio
      const v = []; for (let i = 0; i < 26; i++) { const x = px - 50 + i * 4; v.push(x, altura(x, -45) + 2.2, -45 + Math.sin(i) * .6); } const a = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(v, 3)), new T.PointsMaterial({ map: mancha('255,214,140'), size: 1.5, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false })); a.frustumCulled = false; G.ruas.add(a); camp.postes = a.material;
    },
    // "k" vai de 0 (só a aldeia) a 1 (a cidade inteira)
    crescerCidade(k) { G.cidade.visible = G.ruas.visible = true; camp.bairros.forEach((m, i) => { const q = Math.max(0, Math.min(1, k * 3 - i * .9)), e = q * q * (3 - 2 * q); m.visible = e > .01; m.scale.y = Math.max(.01, e); }); camp.postes.opacity = Math.max(0, Math.min(1, k * 2 - .6)) * .95; },
    tirarCidade() { limpar(G.cidade); limpar(G.ruas); camp.bairros = []; },
    // troca a aldeia pela cidade de hoje, no mesmo lugar; só o fogo aparece nos dois tempos
    trocarTempo(hoje) {
      if (hoje === !!guardados) return; if (hoje) { const fica = new Set([camp.grupoFogo, G.cidade, G.ruas]); guardados = cena.children.slice(primeiro).filter(o => o.visible && !fica.has(o) && !camp.daCidade.has(o)); guardados.forEach(o => { o.visible = false; }); } else { guardados.forEach(o => { o.visible = true; }); guardados = null; } camp.mostrarHoje(hoje); G.cidade.visible = G.ruas.visible = hoje;
    },

    // ---------- os vaga-lumes saem das lanternas e desenham o símbolo do povo no céu
    // "pontos" traz a posição e a cor de cada pixel pintado; a função devolvida leva todos de 0 (lanternas) a 1 (desenho)
    soltarVagalumes(pontos, tam = 1.5) {
      const n = pontos.length, de = [], v = new Float32Array(n * 3), c = new Float32Array(n * 3), k0 = new T.Color(); luzes.forEach(l => { const a = l.quatro.geometry.attributes.position; for (let i = 0; i < a.count; i++) de.push([a.getX(i), a.getY(i), a.getZ(i)]); }); pontos.forEach(({ cor }, i) => k0.set(cor).toArray(c, i * 3));
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(v, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); const m = new T.Points(g, new T.PointsMaterial({ map: mancha('255,255,255'), size: tam, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); m.frustumCulled = false; m.renderOrder = 7; cena.add(m);
      const mover = (k, t) => { pontos.forEach(({ p }, i) => { const o = de[i % de.length], q = Math.max(0, Math.min(1, k * 1.5 - (i * 37 % n) / n * .5)), e = q * q * (3 - 2 * q), s = Math.sin(e * Math.PI), f = i * 1.7; v[i * 3] = o[0] + (p.x - o[0]) * e + Math.sin(t * 1.3 + f) * (.12 + 2.2 * s); v[i * 3 + 1] = o[1] + (p.y - o[1]) * e + Math.sin(t * 1.7 + f * 2) * (.1 + 1.1 * s); v[i * 3 + 2] = o[2] + (p.z - o[2]) * e + Math.cos(t * 1.1 + f) * (.12 + 2.2 * s); }); g.attributes.position.needsUpdate = true; m.material.size = tam * (1 + .1 * Math.sin(t * 5)); m.material.opacity = Math.min(1, k * 8); };
      mover.parar = () => { cena.remove(m); g.dispose(); m.material.dispose(); }; return mover;
    },

    limpar8() { if (guardados) camp.trocarTempo(false); camp.tirarHoje(); Object.values(G).forEach(limpar); Object.keys(solidos).forEach(soltar); luzes.length = 0; camp.estacoes = null; }
  });
  // cabaças com brasa dentro, em estacas baixas dos dois lados do painel
  function porLanternas(p, i) {
    const L = [], v = [], c = Math.cos(p.giro), s = Math.sin(p.giro); [[-1.25, .35], [-1.05, .95], [1.05, .95], [1.25, .35]].forEach(([a, b], j) => { const x = p.x + a * c + b * s, z = p.z - a * s + b * c, h = .62 + .12 * (j % 2); L.push(haste(P(x, z, -.2), P(x, z, h), .028, .022, GALHO, 6), peca(new T.LatheGeometry([[0, 0], [.09, .02], [.125, .09], [.1, .18], [.05, .23], [.055, .26]].map(([r, y]) => new T.Vector2(r, y)), 12), ['#c98a3a', '#b9772f'][j % 2], { p: P(x, z, h), ...O2('terra'), var: 0 })); v.push(...P(x, z, h + .13)); });
    const geo = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(v, 3)), ponto = (cor, tam, op) => { const m = new T.Points(geo, new T.PointsMaterial({ map: mancha(cor), size: tam, transparent: true, opacity: op, depthWrite: false, blending: T.AdditiveBlending })); m.visible = false; m.renderOrder = 6; return m; }, quatro = ponto('255,206,110', .62, .95), halo = ponto('255,150,60', 2.3, .4); G.lanternas.add(malha(L), quatro, halo); luzes[i] = { quatro, halo, k: 0 };
  }
  // ---------- o bastão de quem conta a história
  camp.criarBastao = () => { const L = [haste([0, -.75, 0], [0, .6, 0], .024, .028, '#6b4a30', 10, { tex: 'casca' })]; for (let i = 0; i < 8; i++) L.push(peca(new T.TorusGeometry(.03, .009, 6, 14).rotateX(Math.PI / 2), ['#c23b1f', '#f3b65c', '#2f7f7a', '#fdf1da', '#4f9a3c', '#d08a22', '#3d6f86', '#a5341a'][i], { p: [0, .08 + i * .055, 0], ...LISO })); const g = new T.Group(), conta = new T.Mesh(new T.SphereGeometry(.046, 22, 16).scale(1, 1.2, 1), new T.MeshLambertMaterial({ color: '#e8902a', emissive: '#c2570c', emissiveIntensity: .55 })), brilho = new T.Mesh(new T.SphereGeometry(.012, 10, 8), new T.MeshBasicMaterial({ color: '#fff3d0' })), luz = new T.Sprite(new T.SpriteMaterial({ map: mancha('255,180,80'), transparent: true, opacity: .3, depthWrite: false, blending: T.AdditiveBlending })); conta.position.y = luz.position.y = .655; brilho.position.set(-.016, .68, .037); luz.scale.setScalar(.24); L.push(peca(new T.CylinderGeometry(.042, .03, .05, 12), '#4a3020', { p: [0, .6, 0], ...LISO })); g.add(malha(L), conta, brilho, luz); return g; };
  criarCidade(camp, cena, mundo); let guardados = null;
  const antes8 = camp.atualizar; camp.atualizar = function (dt, t, jog, atento, cam) { antes8.call(this, dt, t, jog, atento, cam); luzes.forEach((l, i) => { if (!l || l.k <= .02) return; const f = 1 + .1 * Math.sin(t * 9 + i * 2) + .06 * Math.sin(t * 21 + i); l.quatro.material.size = .62 * f * l.k; l.halo.material.opacity = (.34 + .06 * Math.sin(t * 5 + i)) * l.k; }); };
  return camp;
}
