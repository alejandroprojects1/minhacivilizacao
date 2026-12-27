// Lê os modelos das pastas corrida/ e cenario/: um cabeçalho com nomes e tamanhos e, depois, os números das malhas, dos ossos e dos movimentos.
import * as T from '../vendor/three.min.js';

// sem pasta no nome, o arquivo é da corrida
const lugar = nome => new URL('../' + (nome.includes('/') ? nome : 'corrida/' + nome), import.meta.url).href, TIPO = { f4: Float32Array, i1: Int8Array, u1: Uint8Array, u2: Uint16Array, u4: Uint32Array, i2: Int16Array };
const carregador = new T.TextureLoader(), guardadas = new Map(), modelos = new Map();
// quanto do material já chegou, para mostrar a espera a quem vai correr
export const carga = { pedidos: 0, prontos: 0, aviso: null }; export const contar = p => { carga.pedidos++; return p.then(x => { carga.prontos++; carga.aviso?.(carga.prontos / carga.pedidos); return x; }); };

// uma textura só é baixada uma vez; "cor" separa as imagens de cor das de relevo
export function textura(nome, { cor = false, repete = false, nitidez = 4 } = {}) {
  if (guardadas.has(nome)) return guardadas.get(nome); const p = contar(carregador.loadAsync(lugar(nome + '.webp'))).then(t => { if (cor) t.colorSpace = T.SRGBColorSpace; if (repete) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = nitidez; return t; }); guardadas.set(nome, p); return p;
}

export function modelo(nome) { if (!modelos.has(nome)) modelos.set(nome, contar(ler(nome))); return modelos.get(nome); }
async function ler(nome) {
  const r = await fetch(lugar(nome + '.bin')); if (!r.ok) throw new Error(`${nome}: ${r.status}`); const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), ini = 4 + n;
  const parte = ([p, q, t]) => new TIPO[t](b, ini + p, q), malhas = {};
  for (const m of H.malhas) {
    const g = new T.BufferGeometry(), por = (k, nome, tam, norm) => { if (m[k]) g.setAttribute(nome, new T.BufferAttribute(parte(m[k]), tam, norm)); };
    por('p', 'position', 3, false); por('n', 'normal', 4, true); por('u', 'uv', 2, true); por('r', 'uv', 2, false); por('c', 'color', 4, true); por('j', 'skinIndex', 4, false); por('w', 'skinWeight', 4, true); g.setIndex(new T.BufferAttribute(parte(m.i), 1)); malhas[m.nome] = { g, mat: m.mat };
  }
  const dados = {}; for (const k in H.dados || {}) { const [p, q, t, ...forma] = H.dados[k]; dados[k] = parte([p, q, t]); dados[k].forma = forma; }
  return { malhas, ossos: H.ossos, dados, H };
}

// ossos sem giro no repouso: cada um só tem o lugar, e girar em x é sempre inclinar para a frente ou para trás
export function esqueleto(lista) {
  const B = lista.map(([nome, , p]) => { const b = new T.Bone(); b.name = nome; b.onde = p; return b; }), por = {}; let raiz = null;
  lista.forEach(([nome, pai, p], i) => { por[nome] = B[i]; if (pai < 0) { raiz = B[i]; B[i].position.set(...p); } else { const q = lista[pai][2]; B[i].position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); B[pai].add(B[i]); } });
  const inv = lista.map(([, , p]) => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2])); return { raiz, por, B, esq: new T.Skeleton(B, inv) };
}

export function vestir(malha, material, E) { const m = new T.SkinnedMesh(malha.g, material); m.bind(E.esq, new T.Matrix4()); m.frustumCulled = false; m.castShadow = true; return m; }
