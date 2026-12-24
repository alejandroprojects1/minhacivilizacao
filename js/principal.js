// Abre a jornada escolhida. O roteiro de cada uma fica em jornada1.js, jornada2.js e assim por diante; visitante.js mostra a civilização de outra dupla, turma.js abre a galeria, e corrida.js, a Corrida do Conhecimento.
import { jornada, roteiro } from './qual.js';
import(roteiro ? `./${roteiro}.js` : `./jornada${jornada}.js`).catch(e => { console.error(e); const b = document.querySelector('#comecar'); if (document.querySelector('#sem3d').hidden) { b.disabled = false; b.textContent = 'Tentar de novo'; b.onclick = () => location.reload(); } });
