// Qual jornada abrir. O endereço pode terminar em #1, #2, #3 ou #4; sem isso, abre a primeira jornada que ainda não terminou.
export const lerSave = n => { try { const s = JSON.parse(localStorage.getItem(`minha-civilizacao-jornada-${n}`)); return s && s.v === 1 && s.povo ? s : null; } catch { return null; } };
export const PRONTAS = 4;
// quem escolhe na lista deixa um recado para a próxima abertura, caso o endereço não guarde o #
const recado = () => { try { const r = sessionStorage.getItem('minha-civilizacao-abrir'); sessionStorage.removeItem('minha-civilizacao-abrir'); return r; } catch { return null; } };
const pedida = Number(recado() || (location.hash.match(/^#([1-8])$/) || [])[1]);
export const jornada = pedida >= 1 && pedida <= PRONTAS ? pedida : lerSave(1)?.etapa !== 'fim' ? 1 : lerSave(2)?.etapa !== 'fim' ? 2 : lerSave(3)?.etapa !== 'fim' ? 3 : 4;
export const abrirJornada = n => { try { sessionStorage.setItem('minha-civilizacao-abrir', n); } catch {} location.hash = `#${n}`; location.reload(); };
