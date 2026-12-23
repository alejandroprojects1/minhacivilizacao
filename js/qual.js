// Qual jornada abrir. O endereço pode terminar em #1, #2, #3, #4, #5, #6 ou #7; sem isso, abre a primeira jornada que ainda não terminou.
// Também pode trazer a civilização de outra dupla (#V…) ou um comentário (#C…). O que vem depois do # nunca sai do aparelho.
export const lerSave = n => { try { const s = JSON.parse(localStorage.getItem(`minha-civilizacao-jornada-${n}`)); return s && s.v === 1 && s.povo ? s : null; } catch { return null; } };
export const PRONTAS = 7;
// quem escolhe na lista deixa um recado para a próxima abertura, caso o endereço não guarde o #
const recado = () => { try { const r = sessionStorage.getItem('minha-civilizacao-abrir'); sessionStorage.removeItem('minha-civilizacao-abrir'); return r; } catch { return null; } };
const pedido = recado() || location.hash.slice(1), visitar = /^V./.test(pedido), pedida = /^C./.test(pedido) ? 7 : Number((pedido.match(/^([1-8])$/) || [])[1]);
export const recebido = /^[VC]./.test(pedido) ? pedido : '';   // o que veio no código de outra dupla
export const roteiro = visitar ? 'visitante' : null;
export const jornada = visitar ? 7 : pedida >= 1 && pedida <= PRONTAS ? pedida : [1, 2, 3, 4, 5, 6].find(n => lerSave(n)?.etapa !== 'fim') || PRONTAS;
export const abrirJornada = n => { try { sessionStorage.setItem('minha-civilizacao-abrir', n); } catch {} location.hash = `#${n}`; location.reload(); };
