// Tela inicial e lista das jornadas, iguais para todas
import { ui } from './interface.js';
import { jornadas } from './conteudo.js';
import { retratar } from './abertura.js';
import { lerSave, PRONTAS, abrirJornada, voltarPara } from './qual.js';
const { $, el } = ui;

export function telaInicial({ n, salvo, inicio, retomar, comecar }) {
  const cb = $('#comecar'), nova = $('#nova'), lista = $('#ver-jornadas'), so = f => () => { [cb, nova, lista].forEach(b => b.disabled = true); f(); };
  $('#titulo .cap').textContent = `Jornada ${n}: ${jornadas[n - 1][0]}`;
  // o cordão de contas: uma para cada jornada; as concluídas brilham e a de agora é a maior
  $('#titulo .cordao').replaceChildren(...jornadas.map((_, i) => el('i', null, i + 1 === n ? 'aqui' : i < PRONTAS && lerSave(i + 1)?.etapa === 'fim' ? 'feita' : '')));
  cb.disabled = false; cb.textContent = !salvo ? inicio : salvo.etapa === 'fim' ? 'Ver o fim da jornada' : 'Continuar a jornada'; cb.onclick = so(() => salvo ? retomar(salvo) : comecar());
  $('#titulo').classList.toggle('volta', !!salvo); nova.hidden = !salvo; nova.onclick = () => ui.livre(c => {
    const a = el('button', 'Começar de novo', 'cheio'), b = el('button', 'Voltar', 'vazio'); c.append(el('h2', `Começar a Jornada ${n} de novo?`), el('p', n === 1 ? `O progresso de ${salvo.povo} será apagado deste aparelho quando vocês derem nome ao novo povo.` : `O que ${salvo.povo} fez nesta jornada será apagado deste aparelho. As outras jornadas continuam guardadas.`), a, b);
    a.onclick = () => { ui.fecharPainel(); so(comecar)(); }; b.onclick = ui.fecharPainel;
  });
  retratar(n);
  lista.onclick = () => ui.livre(c => {
    c.append(el('h2', 'As oito jornadas')); const l = el('ol', null, 'jornadas');
    jornadas.forEach(([nome, q], i) => {
      const k = i + 1, s = k <= PRONTAS && lerSave(k), li = el('li', null, k === n ? 'atual' : ''), d = el('div'); d.append(el('strong', nome), el('p', q)); li.append(el('b', k), d);
      if (k > PRONTAS) li.append(el('em', 'Em breve')); else if (k === n) li.append(el('em', s?.etapa === 'fim' ? 'Concluída' : 'Aberta agora'));
      else { const b = el('button', s?.etapa === 'fim' ? 'Rever' : 'Abrir'); b.setAttribute('aria-label', `${b.textContent} a Jornada ${k}: ${nome}`); b.onclick = () => abrirJornada(k); li.append(b); }
      l.append(li);
    });
    const b = el('button', 'Voltar', 'cheio'), g = el('button', 'Galeria da turma', 'vazio'), r = el('button', 'Corrida do Conhecimento', 'vazio'); r.onclick = () => abrirJornada('corrida'); b.onclick = ui.fecharPainel; g.onclick = () => { voltarPara.guardar(null); abrirJornada('G'); }; c.append(l, r, g, b);
  });
}
