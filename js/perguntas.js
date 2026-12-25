// As perguntas da Corrida do Conhecimento. Tema de teste: Egito Antigo, para o 6º ano (BNCC EF06HI07: sociedades antigas da África e suas formas de registro).
// Não desenha nada, para poder ser testado sozinho. Para trocar o tema, basta trocar esta lista: a primeira resposta é sempre a certa.
export const TEMA = 'Egito Antigo';
export const BANCO = [
  { id: 'nilo', nivel: 1, p: 'Que rio dava água e alimento ao Egito Antigo?', r: ['Nilo', 'Amazonas', 'Tigre'], porque: 'O Nilo corre no meio do deserto. Dava água, peixes e terra boa para plantar.' },
  { id: 'continente', nivel: 1, p: 'Em que continente nasceu a civilização egípcia?', r: ['África', 'Europa', 'América'], porque: 'O Egito Antigo nasceu no nordeste da África, nas margens do rio Nilo.' },
  { id: 'farao', nivel: 1, p: 'Quem governava o Egito Antigo?', r: ['Faraó', 'Escriba', 'Pescador'], porque: 'O faraó era visto como um deus. Houve mulheres faraós, como Hatshepsut.' },
  { id: 'piramide', nivel: 1, p: 'Para que serviam as grandes pirâmides?', r: ['Túmulo do faraó', 'Casa do povo', 'Depósito de trigo'], porque: 'Eram túmulos. Guardavam o corpo e os objetos do faraó para a outra vida.' },
  { id: 'hieroglifos', nivel: 2, p: 'Como se chama a escrita egípcia feita com desenhos?', r: ['Hieróglifos', 'Alfabeto', 'Cuneiforme'], porque: 'Cada hieróglifo podia representar um som ou uma ideia inteira.' },
  { id: 'papiro', nivel: 2, p: 'Que planta do Nilo virava folha para escrever?', r: ['Papiro', 'Bambu', 'Algodão'], porque: 'Tiras do caule do papiro, prensadas e secas, viravam folhas para escrever.' },
  { id: 'escriba', nivel: 2, p: 'Quem anotava as colheitas e os impostos?', r: ['Escriba', 'Faraó', 'Camponês'], porque: 'O escriba registrava os dados do reino. Hoje, fazemos isso em planilhas.' },
  { id: 'mumia', nivel: 2, p: 'Por que os egípcios faziam múmias?', r: ['Vida após a morte', 'Assustar ladrões', 'Estudar o corpo'], porque: 'Eles acreditavam que a pessoa precisaria do corpo na outra vida.' },
  { id: 'cheia', nivel: 3, p: 'O que a cheia do Nilo deixava nas margens?', r: ['Lama fértil', 'Sal do mar', 'Areia seca'], porque: 'A lama escura adubava o solo. Quando a água baixava, era hora de plantar.' },
  { id: 'bastet', nivel: 3, p: 'Que animal era ligado à deusa Bastet?', r: ['Gato', 'Camelo', 'Cavalo'], porque: 'Bastet protegia as casas. E os gatos caçavam os ratos que comiam os grãos.' },
  { id: 'obra', nivel: 3, p: 'Quem construiu as pirâmides de Gizé?', r: ['Trabalhadores egípcios', 'Extraterrestres', 'Soldados romanos'], porque: 'Perto das pirâmides, foram achados a vila e os túmulos de quem trabalhou na obra.' },
  { id: 'cuxe', nivel: 3, p: 'Que reino africano, ao sul, já governou o Egito?', r: ['Cuxe', 'Mali', 'Congo'], porque: 'Reis de Cuxe, na Núbia, foram faraós. O atual Sudão tem muitas pirâmides.' }
];
const embaralhar = (l, acaso) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(acaso() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// uma rodada: começa pelas mais simples e, em cada nível, prefere o que a pessoa ainda não acertou neste aparelho
// "sei" guarda só quais perguntas já foram acertadas; "total" é o número de portais da corrida
export function criarRodada(sei = {}, total = 6, acaso = Math.random) {
  const niveis = [1, 2, 3], cada = Math.ceil(total / niveis.length), por = niveis.map(n => embaralhar(BANCO.filter(q => q.nivel === n), acaso).sort((a, b) => !!sei[a.id] - !!sei[b.id])), fila = por.flatMap(l => l.slice(0, cada)), reserva = por.flatMap(l => l.slice(cada));
  const feitas = []; let voltam = [], n = 0, ultima = [];
  // a resposta certa não fica três vezes seguidas na mesma porta
  const distribuir = q => { let c = Math.floor(acaso() * 3); while (ultima.length > 1 && ultima.every(x => x === c)) c = Math.floor(acaso() * 3); ultima = [...ultima, c].slice(-2); const outras = embaralhar(q.r.slice(1), acaso), portas = [0, 1, 2].map(i => i === c ? q.r[0] : outras.pop()); return { ...q, portas, certa: c }; };
  return {
    feitas, get acertos() { return feitas.filter(f => f.acertou).length; },
    // quem errou reencontra a pergunta depois de passar por outra
    proxima() { const v = voltam.find(x => n - x.em >= 1); if (v) { voltam = voltam.filter(x => x !== v); return { ...distribuir(v.q), denovo: true }; } const q = fila.shift() || reserva.shift() || embaralhar(BANCO, acaso)[0]; return distribuir(q); },
    responder(q, porta) { const acertou = porta === q.certa, { portas, certa, denovo, ...limpa } = q; n++; feitas.push({ id: q.id, p: q.p, r: q.r[0], porque: q.porque, acertou, denovo: !!denovo }); if (acertou) sei[q.id] = 1; else voltam.push({ q: limpa, em: n }); return acertou; },
    // para rever na chegada: cada pergunta uma vez só, com o último resultado
    resumo() { const m = new Map(); for (const f of feitas) m.set(f.id, { ...f, tentou: (m.get(f.id)?.tentou || 0) + 1 }); return [...m.values()]; }
  };
}
