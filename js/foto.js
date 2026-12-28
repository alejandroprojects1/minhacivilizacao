// A foto do acampamento virtual: a dupla gira em volta da cena e só fotografa quando as quatro coisas aparecem
import * as T from '../vendor/three.min.js';
import { altura } from './mundo.js';
import { M, J, cam, ctl, espera, mundo } from './motor.js';
import { som } from './som.js';
import { ui } from './interface.js';
const { el } = ui, PROP = 1200 / 620, lim = (x, a, b) => Math.max(a, Math.min(b, x));

// pontos: o alto de cada objeto, na ordem dos números da foto. Devolve a abertura da lente da foto
export function enquadrarFoto({ pontos, textos, inicio = 0 }) {
  const cx = pontos.reduce((s, p) => s + p.x, 0) / 5, cz = pontos.reduce((s, p) => s + p.z, 0) / 5, R = Math.max(...pontos.map(p => Math.hypot(p.x - cx, p.z - cz))), alvo = new T.Vector3(cx, altura(cx, cz) + .7, cz), v = new T.Vector3();
  const raiz = el('div', null, 'visor'), moldura = el('i'), n = el('span'), b = el('button', textos.botao, 'cheio'), pe = el('div'); n.setAttribute('role', 'status'); pe.append(n, b); raiz.append(moldura, pe); document.body.append(raiz);
  const marcas = pontos.map((_, i) => { const m = el('em', i + 1); raiz.append(m); return m; }); let vista = null, a = inicio, y = 3.4, girou = 0, ult = null, quem = null, dentro = 0, vivo = true;
  // a moldura tem a mesma proporção da foto e ocupa o que a tela deixar
  const medir = () => { const w = innerWidth, t = innerHeight, l = Math.min(w * .94, t * (w > t ? .74 : .5) * PROP), q = l / PROP / t; moldura.style.width = l + 'px'; moldura.style.height = l / PROP + 'px'; return { l, q, abre: 2 * Math.atan(q * Math.tan(cam.fov * Math.PI / 360)) }; };
  J.camera = 'livre'; M.camera = () => {
    const { l, q, abre } = medir(), d = (R + 1.6) / Math.tan(Math.atan(Math.tan(abre / 2) * PROP)) + R * .62 + 1.2, x = alvo.x + Math.sin(a) * d, z = alvo.z + Math.cos(a) * d; cam.position.set(x, Math.max(altura(x, z) + 1.4, alvo.y + y * d / 11), z); cam.lookAt(alvo); cam.updateMatrixWorld(); dentro = 0;
    // nenhuma copa fica entre a câmera e a cena
    if (vista === null || Math.abs(a - vista) > .03) { vista = a; const sx = Math.sin(a), sz = Math.cos(a), larga = Math.tan(abre / 2) * PROP; mundo.abrirVista(p => { const px = p.x - x, pz = p.z - z, f = -(px * sx + pz * sz), l = Math.abs(px * sz - pz * sx); return f > -4 * p.s && f < d - R * .3 && l < Math.max(0, f) * larga + 3.6 * p.s; }); }
    const X = pontos.map((p, i) => { v.copy(p).project(cam); const X = v.x * innerWidth / l, Y = v.y / q, ok = v.z < 1 && Math.abs(X) < .97 && Math.abs(Y) < .97; marcas[i].style.transform = `translate(${(v.x * .5 + .5) * innerWidth}px,${(-v.y * .5 + .5) * innerHeight}px)`; return { X, ok }; }), livre = X.map((p, i) => p.ok && !X.some((o, j) => j !== i && o.ok && Math.abs(o.X - p.X) < .17 && (pontos[j].distanceTo(cam.position) < pontos[i].distanceTo(cam.position)))); livre.forEach((ok, i) => { marcas[i].classList.toggle('sim', ok); dentro += ok ? 1 : 0; });
    n.textContent = girou < .5 && dentro < 4 ? textos.girar : textos.quantos.replace('{n}', dentro); b.disabled = dentro < 4;
  };
  const antes = ctl.aoTocar; ctl.aoTocar = (f, e) => { if (f === 'inicio') { quem = e.pointerId; ult = [e.clientX, e.clientY]; } else if (f === 'mover' && ult && e.pointerId === quem) { const dx = e.clientX - ult[0], dy = e.clientY - ult[1]; a -= dx * .0062; y = lim(y + dy * .018, 1, 7); girou += Math.abs(dx) * .0062; ult = [e.clientX, e.clientY]; } else if (f === 'fim') ult = null; };
  const tecla = e => { const k = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code]; if (k) { a += k * .09; girou += .09; e.preventDefault(); } }; addEventListener('keydown', tecla);
  return new Promise(fim => { b.onclick = async () => { if (!vivo || dentro < 4) return; vivo = false; const { abre } = medir(); removeEventListener('keydown', tecla); ctl.aoTocar = antes; const p = cam.position.clone(), q = cam.quaternion.clone(); M.camera = () => { cam.position.copy(p); cam.quaternion.copy(q); }; raiz.remove(); som.toque(); await espera(60); fim(abre * 180 / Math.PI); }; raiz.girar = v => { a = v; girou = 1; }; enquadrarFoto.girar = raiz.girar; });
}
