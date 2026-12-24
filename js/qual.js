// Qual jornada abrir. O endereço pode terminar em um número, de #1 a #8; sem isso, abre a primeira jornada que ainda não terminou.
// Também pode trazer a civilização de outra dupla (#V…), um comentário (#C…) ou a galeria da turma (#G ou #G…). A Corrida do Conhecimento, que fica fora das jornadas, abre em #corrida. O que vem depois do # nunca sai do aparelho.
export const lerSave = n => { try { const s = JSON.parse(localStorage.getItem(`minha-civilizacao-jornada-${n}`)); return s && s.v === 1 && s.povo ? s : null; } catch { return null; } };
export const PRONTAS = 8;
// quem escolhe na lista deixa um recado para a próxima abertura, caso o endereço não guarde o #
const recado = () => { try { const r = sessionStorage.getItem('minha-civilizacao-abrir'); sessionStorage.removeItem('minha-civilizacao-abrir'); return r; } catch { return null; } };
const pedido = recado() || location.hash.slice(1), visitar = /^V./.test(pedido), galeria = /^G/.test(pedido), corrida = pedido === 'corrida', pedida = /^C./.test(pedido) ? (lerSave(8) ? 8 : 7) : Number((pedido.match(/^([1-8])$/) || [])[1]);
export const recebido = /^[VCG]./.test(pedido) ? pedido : '';   // o que veio no código de outra dupla
export const roteiro = visitar ? 'visitante' : galeria ? 'turma' : corrida ? 'corrida' : null;
export const jornada = visitar ? 8 : pedida >= 1 && pedida <= PRONTAS ? pedida : [1, 2, 3, 4, 5, 6, 7].find(n => lerSave(n)?.etapa !== 'fim') || PRONTAS;
export const abrirJornada = n => { try { sessionStorage.setItem('minha-civilizacao-abrir', n); } catch {} location.hash = `#${n}`; location.reload(); };
// quem sai da galeria para visitar um povo volta para ela no fim da visita
export const voltarPara = { guardar(l) { try { l ? sessionStorage.setItem('minha-civilizacao-voltar', l) : sessionStorage.removeItem('minha-civilizacao-voltar'); } catch {} }, ler() { try { return sessionStorage.getItem('minha-civilizacao-voltar'); } catch { return null; } } };
if (!roteiro) voltarPara.guardar(null);
