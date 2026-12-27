// Desenhos pequenos das pistas da paisagem e das quatro regiões do mapa.
const O = 'stroke-linecap="round" stroke-linejoin="round"';
export const ICONES = {
  rio: `<svg viewBox="0 0 40 40"><path d="M4 13q4-4.5 8 0t8 0 8 0 8 0M4 21.500q4-4.5 8 0t8 0 8 0 8 0M4 30q4-4.5 8 0t8 0 8 0 8 0" fill="none" stroke="#2f7fb8" stroke-width="3.8" ${O}/></svg>`,
  arvores: `<svg viewBox="0 0 40 40"><path d="M18.5 36l.8-13-8-7M20.5 36l-.6-12 9-8" fill="none" stroke="#6b3d1e" stroke-width="3" ${O}/><path d="M2.5 18q3-10 17.5-10t17.5 10q-8-2.5-17.5-2t-17.5 2z" fill="#4d7d34"/></svg>`,
  montes: '<svg viewBox="0 0 40 40"><path d="M23 33l7-13 9 13z" fill="#96828e"/><path d="M1 33L15.5 9 30 33z" fill="#6f5f6e"/><path d="M15.5 9l-5.2 8.6 3.4-1.4 2.3 2.6 2.3-2.8 2.5 1.700z" fill="#fff6e4"/></svg>',
  animais: `<svg viewBox="0 0 40 40"><path d="M7 17q9-4 18-2.200l4.6-8 2.4-2 1 3 3.5 5-1.7 2.2-3.8-1.2-3 7.2.4 13h-3l-1.4-9.500q-6 1.5-11 .2l-1 9.300h-3l-.8-10q-2.4-3-1.2-7z" fill="#fffaf0" stroke="#2a0e10" stroke-width="1.7" ${O}/><path d="M12 16v7.500M16 15v8.500M20 14.800v8.400M24 14.800l1.5 6M27 11.500l3 3.500M29 8.500l3 2.5" fill="none" stroke="#2a0e10" stroke-width="2.1" ${O}/></svg>`
};
const parte = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ICONES[id].replace(/<\/?svg[^>]*>/g, '')}</g>`, cena = (ceu, chao, resto) => `<svg viewBox="0 0 240 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="240" height="92" fill="${ceu}"/>${resto[0] || ''}<path d="M0 50q60-9 120-3t120-2v47H0z" fill="${chao}"/>${resto[1] || ''}</svg>`;
export const CENAS = {
  rift: cena('#bfe0ec', '#d9b45c', [parte('montes', 6, -16, 2), `<path d="M240 62q-60-10-104 4t-136 6v14q90 4 140-8t100-2z" fill="#3f8fc4"/><path d="M0 70q90 0 134-9" fill="none" stroke="#6f9a45" stroke-width="4"/>${parte('arvores', 108, 0, 1.6)}${parte('animais', 186, 30, 1)}${parte('animais', 166, 24, .8)}`]),
  nilo: cena('#f0e3c0', '#ecc981', ['<path d="M0 52q40-20 86 0zM150 52q46-24 90-4v6z" fill="#dcb366"/>', '<path d="M0 66q60-9 120 0t120-2v16q-60 9-120 0t-120 2z" fill="#3f8fc4"/><path d="M0 65q60-9 120 0t120-2M0 83q60 7 120-1t120-1" fill="none" stroke="#5f9a3c" stroke-width="5"/>']),
  saara: cena('#f6e6bd', '#f0cf86', ['<circle cx="196" cy="20" r="11" fill="#fff6d8"/><path d="M0 54q56-34 118-4zM104 54q62-38 136-8v10z" fill="#e2b768"/>', '<path d="M0 70q70-22 140 0t100-6v28H0z" fill="#e7c076"/><path d="M20 82q24-6 48 0M150 80q24-6 48 0" fill="none" stroke="#c99a4c" stroke-width="2.4" stroke-linecap="round"/>']),
  costa: cena('#c4e4ee', '#c7a878', ['<rect y="40" width="240" height="52" fill="#2f86ad"/>', '<path d="M96 92q-8-22 14-34h130v34z" fill="#a98a62"/><path d="M0 50h112q-20 14-14 42H0z" fill="#2f86ad"/><path d="M8 62q8-5 16 0t16 0 16 0 16 0M4 76q8-5 16 0t16 0 16 0 16 0" fill="none" stroke="#bfe6f2" stroke-width="2.6" stroke-linecap="round"/><path d="M160 92q0-26 20-26t20 26z" fill="#33201a"/><path d="M118 84q5-9 10 0zM134 88q4-7 8 0z" fill="#fff3df"/>'])
};
