// A galeria da turma como página: abre sem o 3D, pelo endereço que termina em #G ou pela lista das jornadas
import './interface.js';
import { galeria as Q } from './conteudo8.js';
import { lerSave, recebido, abrirJornada, voltarPara } from './qual.js';
import { guardarCivilizacao, lerCivilizacao, porNaGaleria } from './codigo.js';
import { completarMoeda } from './moeda.js';
import { completarAlfabeto } from './letras.js';
import { abrirGaleria, codigosNoTexto } from './galeria.js';

// a civilização deste aparelho, na versão mais nova
function nosso() { for (const n of [8, 7]) { const s = lerSave(n); if (s?.saida && s.novas?.length === 2) try { return guardarCivilizacao({ ...completarAlfabeto(completarMoeda(s)), rota: lerSave(3)?.rota || [], afetado: s.afetados ?? 0, cuidado: s.cuidado ?? 0, porque: s.decisao, definitiva: !!s.licenca }); } catch (e) { console.error(e); } } return null; }
const meu = nosso(), novos = codigosNoTexto(recebido.slice(1)).filter(s => s !== meu && lerCivilizacao(s)), n = novos.length ? porNaGaleria(...novos) : 0; let recado = recebido ? n ? Q.juntou[n > 1 ? 1 : 0].replace('{n}', n) : Q.jaTem : '';
if (recebido) try { history.replaceState(null, '', location.pathname + location.search + '#G'); } catch {}
document.body.classList.add('so-galeria'); document.querySelector('#titulo').hidden = true; document.title = `${Q.titulo}: Minha Civilização`;
const sair = () => { voltarPara.guardar(null); try { history.replaceState(null, '', location.pathname + location.search); } catch {} abrirJornada(''); };
(async () => { const r = await abrirGaleria(meu, { voltar: 'Ir para as jornadas', vizinhosSempre: false, recado }); if (!r) return sair(); voltarPara.guardar('G'); abrirJornada(r.visitar); })();
