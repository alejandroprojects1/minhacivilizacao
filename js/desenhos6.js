// Desenhos simples da Jornada 6: escolhas da etapa 1, tintas e faixas da canoa, gestos da noite e materiais do portal
import { TINTAS } from './canoa.js';
const tr = (d, l = 3.2, mais = '') => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${mais}/>`, ch = (d, c = 'currentColor') => `<path d="${d}" fill="${c}"/>`;
const FOGO = 'M20 6q9 8 9 17a9 9 0 0 1-18 0q0-6 4-9 0 4 3 5 1-7 2-13z', quadro = (fundo, dentro) => `<rect x="3" y="3" width="34" height="34" rx="7" fill="${fundo}"/>${dentro}`;
const FAIXA = ['M2 20q6-9 12 0t12 0 12 0', 'M2 27l8-14 8 14 8-14 8 14 4-7', 'M2 13a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0M8 22a6 6 0 0 0 12 0 6 6 0 0 0 12 0'];
const D = {
  sim: ch('M20 3l15 12v21H5V15z') + tr('M12 24l6 6 11-13', 4, 'style="stroke:#fdf1da"'), nao: tr('M22 7H6v26h16', 3.4) + tr('M16 20h20M29 12l8 8-8 8', 4),
  apagar: ch(FOGO) + tr('M7 34h26', 4) + tr('M5 6l30 28', 4, 'style="stroke:#ffb09a"'), gritar: ch('M4 15h7l11-8v26l-11-8H4z') + tr('M27 13q5 7 0 14M32 8q9 12 0 24'), tocha: ch('M20 1q8 7 7 13a7 7 0 0 1-14 0q0-4 3-6 0 3 2 4 1-5 2-11z') + ch('M14 23h12l-3 15h-6z'),
  madeira: quadro('#8f6a48', tr('M7 13q13-4 26 0M7 21q13 4 26 0M7 29q13-4 26 0', 2.2, 'style="stroke:#5b3f2a"')), pedra: quadro('#a89a8a', tr('M3 15h34M3 26h34M15 3v12M27 15v11M12 26v11', 2.4, 'style="stroke:#6d6156"')), barro: quadro('#c08a5c', tr('M9 11h4M20 9h5M29 17h3M11 22h5M22 26h5M8 32h4M28 32h3', 2.4, 'style="stroke:#8a5a36"'))
};
TINTAS.forEach((c, i) => { D['tinta' + i] = `<circle cx="20" cy="20" r="15" fill="${c}" stroke="#fdf1da" stroke-width="3"/>`; D['faixa' + i] = tr(FAIXA[i], 3.4); });
export const desenho6 = id => `<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">${D[id]}</svg>`;
