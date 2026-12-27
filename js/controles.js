// Controles: toque (direcional à esquerda, visão à direita) e teclado com mouse
export function criarControles(tela, manche, pino) {
  const c = { x: 0, z: 0, olharX: 0, olharY: 0, correr: false, toque: matchMedia('(pointer: coarse)').matches, ativo: false, soOlhar: false, sens: 1, aoAgir: null, aoTocar: null };
  const teclas = new Set(); let mv = null, vi = null;
  const RAIO = 52;
  const digitando = e => /INPUT|TEXTAREA/.test(e.target.tagName);
  addEventListener('keydown', e => {
    if (digitando(e)) return; teclas.add(e.code);
    if (!c.ativo) return;
    if (/^(Arrow|Space)/.test(e.code)) e.preventDefault();
    if (!e.repeat && /^(KeyE|Enter|Space)$/.test(e.code) && e.target.tagName !== 'BUTTON') c.aoAgir?.();
  });
  addEventListener('keyup', e => teclas.delete(e.code)); addEventListener('blur', () => { teclas.clear(); soltar(); });
  const soltar = () => { mv = vi = null; manche.classList.remove('on'); };
  tela.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') { if (!c.toque) { c.toque = true; document.body.classList.add('toque'); } }
    try { tela.setPointerCapture(e.pointerId); } catch {}
    c.aoTocar?.('inicio', e); if (!c.ativo) return;
    if (e.pointerType === 'touch' && e.clientX < innerWidth * .45 && !mv && !c.soOlhar) { mv = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; manche.style.left = e.clientX + 'px'; manche.style.top = e.clientY + 'px'; manche.classList.add('on'); pino.style.transform = ''; }
    else if (!vi) vi = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  tela.addEventListener('pointermove', e => {
    c.aoTocar?.('mover', e); if (!c.ativo) return;
    if (mv?.id === e.pointerId) { let dx = e.clientX - mv.x, dy = e.clientY - mv.y; const d = Math.hypot(dx, dy); if (d > RAIO) { dx *= RAIO / d; dy *= RAIO / d; } mv.dx = dx / RAIO; mv.dy = dy / RAIO; pino.style.transform = `translate(${dx}px,${dy}px)`; }
    else if (vi?.id === e.pointerId) { const k = (e.pointerType === 'touch' ? .0062 : .0042) * c.sens; c.olharX += (e.clientX - vi.x) * k; c.olharY += (e.clientY - vi.y) * k; vi.x = e.clientX; vi.y = e.clientY; }
  });
  const fim = e => { c.aoTocar?.('fim', e); if (mv?.id === e.pointerId) { mv = null; manche.classList.remove('on'); } if (vi?.id === e.pointerId) vi = null; };
  tela.addEventListener('pointerup', fim); tela.addEventListener('pointercancel', fim); tela.addEventListener('contextmenu', e => e.preventDefault());
  c.ler = dt => {
    const t = k => teclas.has(k) ? 1 : 0;
    let x = t('KeyD') - t('KeyA'), z = t('KeyS') + t('ArrowDown') - t('KeyW') - t('ArrowUp');
    if (c.ativo) { c.olharX += (t('ArrowRight') - t('ArrowLeft')) * dt * 1.9; }
    if (mv) { const m = Math.hypot(mv.dx, mv.dy); if (m > .12) { x += mv.dx; z += mv.dy; } }
    const m = Math.hypot(x, z); if (m > 1) { x /= m; z /= m; }
    c.x = c.ativo ? x : 0; c.z = c.ativo ? z : 0; c.correr = !!(t('ShiftLeft') || t('ShiftRight')) || !!(mv && Math.hypot(mv.dx, mv.dy) > .97);
  };
  c.definir = v => { c.ativo = v; if (!v) soltar(); };
  return c;
}
