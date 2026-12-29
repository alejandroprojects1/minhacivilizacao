// TEXTOS E PERGUNTAS DA JORNADA 5: ORGANIZAÇÃO SOCIAL
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
// {povo} é trocado pelo nome do povo da dupla.
//
// A pergunta da jornada é: quem decide, quem produz, quem ensina?
// A sociedade também aparece na paisagem: um trono, uma cerca e uma casa maior são marcas de como as pessoas se organizam.

export const etapas5 = [
  ['Quem decide', 'História: formas de liderança e de decisão'],
  ['Quem produz', 'Geografia: cada trabalho no seu lugar'],
  ['Quem reparte', 'Geografia e História: colheita, números, trocas e moeda'],
  ['Quem ensina', 'História: educação e normas de convivência'],
  ['O dossiê do povo', 'Inclusão Digital: escrever a quatro mãos e criar um infográfico']
];
export const missoes5 = {
  1: { disciplina: 'História', nome: 'Quem decide' },
  2: { disciplina: 'Geografia', nome: 'Quem produz' },
  3: { disciplina: 'Geografia e História', nome: 'Quem reparte' },
  4: { disciplina: 'História', nome: 'Quem ensina' },
  5: { disciplina: 'Inclusão Digital', nome: 'O dossiê do povo' }
};
export const abertura5 = ['Muitas gerações depois.', 'A aldeia cresceu. Um fogo só já não reúne todo mundo.'];

// ---------- falas curtas: elas tocam enquanto a dupla joga
export const falas5 = {
  semNome: 'Que bom ver vocês! Qual é mesmo o nome do nosso povo?',
  chegada: ['Duas famílias brigaram por causa da colheita. Quem resolve isso?', 'Cada pedra de luz guarda a reunião de um povo antigo. Vão até elas e toquem.'],
  governo: ['Um trono, degraus, uma roda. A forma da reunião mostra quem tem poder.', 'E nós? Vamos levar a briga da colheita a três reuniões diferentes.'],
  roca: ['Bom dia! O celeiro está cheio. Será que todos precisam cuidar da roça?', 'Vão até lá e vejam.'],
  oficinas: 'Cada ofício pede um lugar. Vamos testar, olhando do alto.',
  prontas: 'Água, chão seco, caminho: cada trabalho ficou onde o território ajuda.',
  pote: 'Um ofício se aprende fazendo. A oleira espera vocês.',
  colheita: 'Chegou o tempo da colheita! Ajudem o guarda do celeiro.',
  numeros: 'O guarda se perdeu nas contas. Vão ajudar.',
  feira: 'Minhas lâminas perderam o corte. Levem o pote ao lugar das trocas e consigam a pedra negra, a obsidiana.',
  trocas: 'Que fio! Sal do litoral, pedra da montanha, barro daqui: por isso os povos trocam.',
  noite: ['Tudo o que eu sei está na minha cabeça. Se eu não ensinar, some comigo.', 'A nossa história cabe em cinco batidas. Escutem.'],
  conflitos: ['Quem fica no lugar também briga. A luz mostra três marcas.', 'Perguntem sempre: quem fez isto, e por quê?'],
  normas: 'Três brigas, três combinados. Assim nascem as normas. Mas uma delas não durou.',
  revista: 'Mudar um combinado não é fraqueza. É sinal de que o povo escuta.',
  dossie: 'E quem vier depois de nós? Vamos registrar tudo: uma pessoa escreve, a outra lê e melhora.',
  hoje: ['Ficou bom. Mas um dia estas casas vão cair.', 'Puxem o tempo, bem para a frente.'],
  fim: ['Guardem isso, {povo}: toda forma de viver juntos foi escolhida por alguém. E pode mudar.', 'Falta um lugar para outras pessoas conhecerem tudo isto. Amanhã, começamos a construir.'],
  dicas: {
    visoes: 'São quatro pedras de luz, em volta do círculo. Sigam a luz.',
    roca: 'A roça fica onde está a luz. Vejam quem trabalha lá.',
    olaria: 'A oleira está perto do forno, onde sai fumaça.',
    celeiro: 'O celeiro tem pés de pedra e uma escada na porta.',
    numeros: 'O guarda do celeiro se perde nos riscos. Vão contar com ele.',
    feira: 'O lugar das trocas fica na borda da aldeia. Sigam a luz.',
    conflitos: 'São três marcas: na roça, na água e em uma casa.',
    fim: 'Esta jornada terminou. Descansem. Amanhã, vamos receber visitantes.'
  },
  outros: {
    'Mãe': 'Quem ensina o barro é o próprio barro. Eu só mostro onde pôr a mão.',
    'Mulher do grupo': 'Cada faixa do tecido conta alguma coisa. Esta é do ano da grande chuva.',
    'Caçador': 'Eu cuido do celeiro, mas ele não é meu. É de todos.',
    'Jovem': 'Aprendi três palavras da língua do litoral: sal, concha e obrigado.',
    'Menina': 'Hoje eu busco a água. Amanhã, aprendo a tecer.',
    'Menino': 'Minha tia me ensinou a contar as cabras sem errar.',
    'Homem da montanha': 'De onde eu venho, o chão às vezes treme e solta fumaça.',
    'Mulher do litoral': 'Andei muitos dias. O mar fica depois daqueles morros.'
  }
};
// como cada pessoa é chamada nesta jornada
export const nomes5 = { 'Mãe': 'Oleira', 'Mulher do grupo': 'Tecelã', 'Caçador': 'Guarda do celeiro', 'Jovem': 'Jovem das trocas' };

// ---------- etapa 1: quatro povos, quatro reuniões. Em cada uma, a dupla faz um gesto e descobre quem decide
export const visoes = {
  egito: { nome: 'Egito antigo', quando: 'há 4.500 anos', curto: 'Um decide', fazer: 'Este lavrador tem um pedido. Levem o pedido até quem decide.', pede: 'Quem recebe o pedido?', lugares: ['Lavrador', 'Escriba', 'Faraó'], pulou: 'Ninguém fala direto com o faraó. Primeiro, o escriba.', desce: 'O faraó decidiu. A ordem desce até todos.', fim: 'No Egito, uma pessoa tinha a última palavra: o faraó.', explicacao: 'O faraó tinha a última palavra. Funcionários e escribas levavam as ordens e cuidavam dos celeiros.' },
  roma: { nome: 'Roma, na República', quando: 'há 2.200 anos', curto: 'Poucos decidem', fazer: 'Muita gente, uma decisão. Toquem em quem decide.', lugares: ['Senado', 'O povo, do lado de fora'], errado: 'Eles esperam em pé, do lado de fora. Olhem os degraus.', fim: 'O povo votava, mas o Senado, com cerca de trezentos homens ricos, pesava muito mais.', explicacao: 'O Senado tinha cerca de 300 homens, quase todos de famílias poderosas. O povo também votava, mas o Senado pesava muito.' },
  atenas: { nome: 'Atenas, na Grécia', quando: 'há 2.400 anos', curto: 'Os cidadãos votam', fazer: 'É hora de votar! Toquem em cada grupo: quem pode levantar a mão?', pede: 'Quem pode votar?', lugares: ['Cidadãos: votam', 'Mulheres: não votam', 'Estrangeiros: não votam', 'Pessoas escravizadas: não votam'], fim: 'Muitos decidiam juntos. Mas a maior parte da cidade ficava de fora.', explicacao: 'Os cidadãos votavam na assembleia. Mulheres, pessoas escravizadas e estrangeiros ficavam de fora.' },
  tupinamba: { nome: 'Povo Tupinambá, no litoral do Brasil', quando: 'há 500 anos', curto: 'Um conselho conversa', fazer: 'Aqui não há trono. Passem a palavra de pessoa em pessoa.', pede: 'Passem a palavra', fim: 'Em tempo de paz, o chefe seguia o conselho. Os Tupinambá vivem até hoje, no sul da Bahia.', explicacao: 'Em tempo de paz, o chefe seguia o conselho dos mais velhos e dos chefes das famílias. Os Tupinambá vivem até hoje, no sul da Bahia.' }
};
export const textosVisao = { objetivo: 'Toquem nas pedras de luz', acao: 'Tocar a pedra', legenda: 'Em dourado, quem decide.' };
// a mesma briga em três reuniões: a dupla sente a demora, a contagem e a pressa antes de escolher. Aqui não há resposta errada
export const governos = {
  conselho: { nome: 'Conselho', texto: 'Cada família escolhe uma pessoa. O conselho conversa até chegar a um acordo.', pesa: 'O conselho ouve muitos lados. Mas a conversa demora.', decide: 'O conselho ouviu os dois lados e combinou.', frase: 'Quem decide é um conselho, com uma pessoa de cada família.', curto: 'Um conselho conversa e decide', fazer: 'Cada família mandou uma pessoa. Passem a palavra.', fim: 'Todos os lados foram ouvidos. Mas a noite inteira passou.' },
  assembleia: { nome: 'Assembleia', texto: 'Todos se reúnem, e cada pessoa vale um voto.', pesa: 'Na assembleia, ninguém fica de fora. Mas quem perde pode ficar contrariado.', decide: 'A assembleia se reuniu, votou e combinou.', frase: 'Quem decide é a assembleia: cada pessoa vale um voto.', curto: 'Todos se reúnem e votam', fazer: 'Cada pessoa vale um voto. Toquem nos dois grupos e contem as mãos.', fim: 'Dezoito contra doze. Ninguém ficou de fora, mas doze foram embora contrariados.', votos: ['18 votos', '12 votos'] },
  lideranca: { nome: 'Liderança escolhida', texto: 'O povo escolhe quem decide, por um tempo.', pesa: 'A liderança decide depressa. Mas pode errar ou querer mandar demais.', decide: 'A liderança ouviu os dois lados e decidiu.', frase: 'Quem decide é uma pessoa, escolhida pelo povo por um tempo.', curto: 'O povo escolhe uma liderança', fazer: 'O povo escolheu uma pessoa. Peçam a decisão.', fim: 'Foi rápido! Mas uma pessoa sozinha pode errar.' }
};
export const escolhaGoverno = { pedir: 'Levem a briga a cada reunião', noite: 'Noite', escolher: 'Como o nosso povo vai decidir?', este: 'Será assim' };
export const limites = { pergunta: 'E se quem decide errar? Escolham um limite.', curtas: ['O povo pode trocar', 'Decidir diante de todos', 'Pedir nova conversa'], este: 'Este limite',
  frases: ['Se houver erro, o povo pode trocar quem decide.', 'As decisões são tomadas diante de todos.', 'Qualquer pessoa pode pedir que se converse de novo.'] };

// ---------- etapa 2: quem deixa a roça e onde cada ofício trabalha
export const daRoca = {
  objetivo: 'Vão até a roça', acao: 'Ver quem trabalha', fazer: 'Há comida para todos, e sobra. Toquem em quem pode deixar a roça.', pede: 'Quem pode deixar a roça?', medidor: 'Comida', oficios: ['Potes', 'Tecidos', 'Celeiro', 'Trocas'],
  falas: { 'Mãe': 'Eu sei fazer potes!', 'Mulher do grupo': 'E eu sei tecer.', 'Caçador': 'Eu guardo os grãos.', 'Jovem': 'Eu conheço os caminhos. Posso fazer trocas.' },
  fim: ['Agora chega: se mais gente sair, falta comida.', 'Quando sobra alimento, uma parte do povo cuida de outros ofícios. É a divisão do trabalho.']
};
// "curto", "guia" e "confere" servem à planta e ao diário
export const pecas5 = {
  olaria: { quem: 'Mãe', nome: 'Olaria', curto: 'perto da água e longe das casas', pedir: 'Onde fica a olaria?', fazer: 'O barro pede água. Escolham um lugar e testem.', gesto: 'Buscar água', longe: 'Longe demais! Metade da água caiu no caminho.', gesto2: 'Acender o forno', casas: 'A faísca caiu na palha da casa! O forno precisa ficar mais longe.', certo: 'Água perto, casas longe. Aqui o forno pode acender.' },
  tear: { quem: 'Mulher do grupo', nome: 'Tear', curto: 'perto do cercado das cabras', pedir: 'Onde fica o tear?', fazer: 'Eu teço com o pelo das cabras. Escolham e testem.', gesto: 'Levar o pelo', longe: 'Que fardo pesado! Daqui, o cercado fica longe.', certo: 'O pelo chega depressa. Aqui eu posso tecer.' },
  celeiro: { quem: 'Caçador', nome: 'Celeiro de todos', curto: 'em chão seco e perto da área coletiva' },
  feira: { quem: 'Jovem', nome: 'Lugar das trocas', curto: 'na borda da aldeia' }
};
export const oficinas = {
  ref: { olaria: 'Água', tear: 'Cercado' }, agua: 'Água no pote', pelo: 'Força', erguer: 'Toquem para erguer', resto: 'O celeiro fica no chão seco, à vista de todos. As trocas, na borda, por onde chegam os viajantes.',
  confere: {
    olaria: ['A olaria tem água perto e está longe das casas', 'A olaria precisa ficar a até 4 quadrados da água e a pelo menos 2 das casas'],
    tear: ['O tear está perto do cercado', 'O tear precisa ficar a até 3 quadrados do cercado'],
    celeiro: ['O celeiro está em chão seco, à vista de todos', 'O celeiro precisa de chão firme e seco, a até 4 quadrados da área coletiva'],
    feira: ['As trocas acontecem na borda da aldeia', 'O lugar das trocas precisa ficar na borda da planta, em chão firme']
  }
};
// o pote: a dupla puxa as beiradas; cada parte vai de 1 (estreita) a 5 (larga)
export const montagemPote = {
  objetivo: 'Aprendam com a oleira', acao: 'Fazer um pote', mestra: 'Este pote vai buscar água. Puxem as beiradas com o dedo.', pede: 'Arrastem: boca, barriga e base', partes: { boca: 'Boca', barriga: 'Barriga', base: 'Base' }, testar: 'Encher e andar', medidor: 'Água', soprar: 'Soprar o fogo',
  boca: 'A boca larga derrama a cada passo.', barriga: 'A barriga estreita leva pouca água.', base: 'A base estreita não para em pé.', certo: 'Leva muita água, fica em pé e não derrama. A forma serve ao uso!', forno: 'Agora, o fogo. Soprem!', depois: 'O fogo endureceu o barro. O pote é de vocês: ainda vai ser útil.'
};

// ---------- etapa 3: repartir, guardar, contar e trocar
export const partilha = {
  objetivo: 'Vão até o celeiro de todos', acao: 'Ajudar no celeiro', fazer: 'A roça deu doze cestos. Eles são de todos. Como vamos repartir?', pede: 'Cestos para repartir: {n}', voltar: 'Voltar um', pronto: 'Repartir assim',
  total: 12, colheitaSeca: 4, precisa: 7,
  destinos: {
    comer: { nome: 'Comida', min: 5, falta: 'Assim falta comida: são precisos cinco cestos para todos.' },
    semente: { nome: 'Semente', min: 2, falta: 'E a semente? Sem dois cestos, parte da roça fica vazia.' },
    reserva: { nome: 'Reserva', min: 0 },
    troca: { nome: 'Trocas', min: 0 }
  },
  bom: 'O povo comeu, plantou e guardou. Um ano se passou.', semReserva: 'O povo comeu e plantou, mas guardou pouco. Um ano se passou.',
  seca: 'A chuva não veio! A roça deu só quatro cestos, e precisamos de sete.', abrir: 'Abrir a reserva', pedir: 'Pedir ao povo vizinho', salvou: 'A reserva salvou o ano. Ninguém passou fome!', ajuda: 'Não bastou. Um povo vizinho emprestou, e vamos devolver.'
};
// a dupla serve doze porções a três casas e depois testa as três regras. adulto: foi à roça neste ano
export const regras = { pergunta: 'Como repartir a comida entre as casas?', servir: 'Doze porções. Toquem nas casas para servir.', pedir: 'Agora, testem as três regras.', botao: 'Escolher esta regra', restam: 'Porções', voltar: 'Voltar uma',
  casas: [['adulto', 'adulto', 'crianca', 'crianca', 'idoso', 'idoso'], ['adulto', 'adulto', 'adulto'], ['adulto', 'crianca', 'idoso']], casa: 'Casa', todos: 'Todos comem', falta: 'Falta para', sobra: 'Sobra',
  pessoas: { adulto: 'pessoa que foi à roça', crianca: 'criança', idoso: 'pessoa idosa' },
  opcoes: [
    { nome: 'Conforme as pessoas', partes: [6, 3, 3], texto: 'Uma porção para cada pessoa. Mas é preciso contar todo mundo, todo ano.', depois: 'Combinado. Todo ano, vou de porta em porta contar as pessoas.', frase: 'conforme o número de pessoas de cada família' },
    { nome: 'Partes iguais', partes: [4, 4, 4], texto: 'Cada casa recebe o mesmo. Mas igual é sempre justo?', depois: 'Combinado. E quem tiver sobra divide com a casa cheia.', frase: 'em partes iguais para cada família, e quem tem sobra divide com quem precisa' },
    { nome: 'Conforme o trabalho', partes: [4, 6, 2], texto: 'Duas porções para quem foi à roça. E cuidar de criança e de idoso não é trabalho?', depois: 'Combinado. Mas, antes, separo uma parte para crianças, idosos e doentes.', frase: 'conforme o trabalho, com uma parte garantida para crianças, idosos e doentes' }
  ] };
// os números do povo: dez sinais desenhados pela dupla. O sistema é o mesmo que usamos: dez algarismos, e o lugar muda o valor
export const numeros5 = {
  objetivo: 'Ajudem o guarda a contar', nota: 'Ele se perdeu nos riscos', acao: 'Ajudar a contar',
  intro: ['Faço um risco para cada cesto. São tantos riscos que eu me perco!', 'Criem um sinal para cada quantidade, do zero ao nove.'],
  titulo: 'Os sinais do povo', quadro: 'Quadro do sinal', teclas: 'Use as setas e a barra de espaço para ligar os pontos.', sinal: 'Sinal do', feito: 'pronto', falta: 'falta desenhar', limpar: 'Limpar', desfazer: 'Desfazer', proximo: 'Próximo sinal', pronto: 'Estes são os nossos sinais', igual: 'Este desenho já é o sinal do {n}. Mudem um dos dois.', lista: 'Os dez sinais do povo, de zero a nove',
  ideias: ['Zero. Como mostrar um cesto vazio? Arrastem o dedo para ligar os pontos.', 'Um. Pode ser um dedo, um risco, uma lança.', 'Dois. Pensem em olhos, pés ou asas.', 'Três. Pensem nas pedras que seguram a panela no fogo.', 'Quatro. Quantas patas tem uma cabra?', 'Cinco. Olhem para a mão. Agora, a outra pessoa da dupla desenha.', 'Seis. Que tal uma mão e mais um dedo?', 'Sete. São os dias de uma semana.', 'Oito. Quantas patas tem uma aranha?', 'Nove. Falta só um para completar dez.'],
  // o contador: a cada cesto, o sinal muda; no décimo, os sinais acabam, e a dupla amarra um grupo de dez
  contador: { fazer: 'Vamos contar os cestos com os sinais de vocês.', mais: 'Mais um cesto', acabou: 'Dez cestos, e os sinais acabaram! Amarrem um grupo de dez.', amarrar: 'Amarrar dez', zero: 'Um grupo de dez e nenhum solto. O zero guarda o lugar vazio.', fim: 'Doze! O mesmo sinal vale mais na casa dos grupos de dez.', ate: 12, casas: ['Grupos de dez', 'Soltos'] },
  // para escrever números maiores, os mesmos sinais mudam de lugar
  rodadas: [
    { n: 105, tipo: 'graos', titulo: 'E quantos grãos há aqui?', casas: ['Potes de cem', 'Punhados de dez', 'Soltos'], texto: 'Cada pote guarda cem grãos. Escrevam com os sinais do povo.', certo: 'São 105 grãos. Sem o zero, alguém leria 15.' }
  ],
  casa: 'Casa', vazia: 'vazia', nada: 'nenhum', conferir: 'Conferir', continuar: 'Continuar', falta1: 'Falta um sinal. Contem de novo cada casa.', semZero: 'Com uma casa vazia, parece {n}. Que sinal mostra que ali não há nada?', trocado: 'Assim dá {n}. Os sinais trocaram de casa: o lugar muda o valor.', errado: 'Assim dá {n}. Contem de novo cada casa.',
  depois: 'Dez sinais, e cabe qualquer número! Nunca mais me perco.'
};
// as trocas: cada pessoa quer uma coisa que outra tem, e ninguém quer o pote
export const trocas = {
  objetivo: 'Consigam a obsidiana', nota: 'Levem o pote ao lugar das trocas', acao: 'Oferecer o pote', fazer: 'Ofereçam o pote a cada pessoa.', pede: 'Quem quer o pote?',
  quer: {
    'Homem da montanha': ['Tenho obsidiana. Mas o que me falta é sal.', 'sal'],
    'Mulher do litoral': ['Tenho sal. Mas o que eu quero é um tecido.', 'tecido'],
    'Mulher do grupo': ['Tecido eu faço. O que me falta é uma lâmina de obsidiana.', 'obsidiana']
  },
  volta: ['Viram? Cada pessoa quer o que está com outra. E ninguém quer o pote!', 'E se houvesse uma coisa que todos aceitassem em qualquer troca?'],
  preco: 23, bolsa: [2, 5], vendeu: 'O pote eu compro! Aqui estão vinte e cinco em moedas.', precos: 'Os preços ficam à vista de todos, com os sinais de vocês.', leia: 'Agora eu vendo. Leiam o preço.', comprou: 'Com a moeda, eu compro o meu sal. Boa troca!'   // o preço da obsidiana; e, na bolsa, moedas de dez e de um
};
export const moeda5 = {
  // três materiais passam por duas provas: resistir à pancada e ser difícil de repetir
  provar: 'De que vai ser a nossa moeda? Façam as duas provas.', bater: 'Bater', procurar: 'Fazer outra igual', bateu: 'O barro quebrou, e a concha lascou. O cobre nem amassou.', achou: 'De barro, qualquer pessoa faz muitas. Concha, só na praia. Cobre é raro.', escolher: 'Nenhum é perfeito. Toquem no material da nossa moeda.', provas: { barro: ['quebra', 'fácil de copiar'], concha: ['lasca', 'há muitas na praia'], cobre: ['resiste', 'raro'] },
  feitas: {
    barro: { nome: 'Barro', frase: 'É feita de barro queimado.', pedaco: 'barro' },
    concha: { nome: 'Concha', frase: 'É feita de concha.', pedaco: 'concha' },
    cobre: { nome: 'Cobre', frase: 'É feita de cobre.', pedaco: 'metal' }
  },
  titulo: 'Desenhem a moeda', quadro: 'Face da moeda. Use as setas e a barra de espaço para ligar os pontos.', pedir: 'Que marca representa o povo? Arrastem o dedo para desenhar.', formas: { redonda: 'Redonda', furada: 'Com furo', quadrada: 'Quadrada' }, notas: { redonda: 'Redonda: não tem pontas que gastam.', furada: 'Com furo: dá para levar muitas em um cordão.', quadrada: 'Quadrada: fácil de cortar, mas as pontas gastam.' }, espelho: 'Espelho', desfazer: 'Desfazer', simbolo: 'Usar o símbolo', limpar: 'Limpar', pronta: 'A moeda está pronta',
  duas: 'Uma moeda, dois valores', frente: 'Frente', valor1: 'Vale um', valor10: 'Vale dez', verso: 'No verso, o valor, com os sinais de vocês. Dez pequenas valem uma grande.', perguntaNome: 'Como se chama a moeda do povo?', modeloNome: 'Ex.: sol, onda, grão', combinado: 'Combinado: ela vale', semNome: 'A moeda do povo',
  // a moeda só vale depois do acordo
  bonita: 'É bonita. Mas o que eu faço com ela?', acordo: 'Sozinha, a moeda não vale nada. Toquem em cada pessoa e façam o acordo.', pedeAcordo: 'Quem aceita a moeda?', aceito: 'Aceita', valeu: 'Todos combinaram aceitar. O valor não está na moeda: está no acordo.',
  preco: 'Preço da obsidiana', pagarPedir: 'Toquem nas moedas para juntar o valor.', mesa: 'Sobre o couro', bolso: 'Na bolsa', pagar: 'Pagar', moedaDe: 'Moeda de', por: 'Pôr sobre o couro', tirar: 'Guardar na bolsa', pouco: 'Aí há {n}. Ainda não chega ao preço: leiam os dois sinais.', muito: 'Aí há {n}. É mais do que o preço: leiam os dois sinais.',
  // para quem terminou a Jornada 5 antes de a moeda existir no jogo
  depois: 'Criar os números e a moeda', falta: 'O povo ainda não tem números nem moeda. Vocês podem criar agora.', feito: 'Os números e a moeda do povo', frase: 'Nas trocas, usamos uma moeda: {moeda}.', numeros: 'Os números são escritos com dez sinais nossos.',
  // o couro dos preços, visto por quem visita
  verPrecos: 'Ler os preços', precosDe: 'Os preços do {povo}', ler: 'Este povo inventou os próprios números. Usem os sinais abaixo para descobrir os preços.', voltar: 'Voltar à visita', coisas: { sal: 'sal', pote: 'pote', tecido: 'tecido', obsidiana: 'obsidiana' }, linha: 'Moeda: {moeda}'
};

// ---------- etapa 4: ensinar e conviver
export const ritmo = {
  ouvir: 'Escutem…', repetir: 'Agora repitam.', errou: 'Quase! Escutem de novo.',
  sinais: { rio: 'Rio', passos: 'Passos', jangada: 'Jangada', trigo: 'Trigo', casa: 'Casa' },
  batidas: ['rio', 'passos', 'jangada', 'trigo', 'casa'], conta: 'Rio, caminho, mar, trigo, casa. É a história inteira.',
  // depois, a menina toca, erra uma batida, e a dupla corrige
  ensinar: 'Agora a Menina toca. Se ela errar, ajudem.', troca: { 2: 'casa', 3: 'passos' }, qual: 'Uma batida saiu errada. Qual?', essa: 'Essa ela acertou. Escutem de novo.', certa: 'E qual é a batida certa?', aprendeu: 'Agora eu também sei a história!', fim: 'De uma pessoa para outra, a história não morre.'
};
export const ensinos = { pergunta: 'Como o nosso povo vai ensinar as crianças?', este: 'Será assim', curtas: ['Fazendo com quem sabe', 'Um pouco de tudo', 'Histórias e família'],
  opcoes: [
    ['Cada criança aprende um ofício com quem sabe', 'Cada criança aprende um ofício ao lado de quem sabe, fazendo junto.', 'Aprende-se fazendo, com quem sabe'],
    ['Todas aprendem um pouco de tudo', 'Todas as crianças aprendem um pouco de cada trabalho antes de escolher.', 'Todas aprendem um pouco de tudo'],
    ['Histórias com os mais velhos, trabalho com a família', 'Os mais velhos ensinam as histórias, e as famílias ensinam o trabalho.', 'Os mais velhos contam, a família mostra']
  ] };
// em cada marca: ver, descobrir como, ouvir os dois lados e combinar
export const lerMarca5 = { acao: 'Ler a marca', passos: ['Ver', 'Como?', 'Dois lados', 'Combinar'], objetivo: 'Leiam a marca: {alvo}', ouvir: 'Ouçam os dois lados', pergunta: 'O que fica combinado?', este: 'Combinado' };
export const conflitos = {
  cabras: { alvo: 'a roça pisada', nome: 'Roça pisada', ver: 'As cabras de uma família comeram a roça de outra.',
    como: { fazer: 'Sigam o rastro das cabras.', rastro: ['Pegadas', 'Mais pegadas', 'Cerca caída'], fim: 'A cerca caiu com o vento. Ninguém fez de propósito.' },
    lados: [['Quem plantou', 'Perdi metade do trigo. O que vamos comer na seca?'], ['Quem cuida das cabras', 'O vento derrubou a cerca. Sem as cabras, falta leite para as crianças.']],
    curtas: ['Replantar juntos', 'Cercar as roças'], gestos: ['Semear', 'Pôr estacas'],
    opcoesNorma: [['Quem cuida das cabras ajuda a replantar', 'Quem causou o dano ajuda a consertar. As duas famílias semearam juntas.'], ['Todos ajudam a cercar as roças', 'O problema de dois virou trabalho de todos. As cabras não entraram mais.']] },
  agua: { alvo: 'a cerca na água', nome: 'Cerca na água', ver: 'Uma família cercou o caminho da água.',
    como: { fazer: 'Vocês têm sede. Tentem passar.', botoes: ['Passar', 'Pedir licença'], barrou: 'A cerca fecha o caminho.', nega: 'Hoje, não. Voltem amanhã.', dono: 'Quem pôs a cerca', fim: 'Antes, a água era de todos. Agora, uma família decide quem bebe.' },
    lados: [['Quem pôs a cerca', 'Muita gente pisa na beira e suja a água. Cerquei para proteger.'], ['Quem busca água', 'Ninguém fez o rio! Agora preciso pedir licença para beber?']],
    curtas: ['Ninguém cerca a água', 'Uma ordem para usar'], gestos: ['Tirar a cerca', 'Tirar a cerca'],
    opcoesNorma: [['A água é de todos: ninguém cerca', 'A cerca saiu do caminho e virou lenha para a festa da aldeia.'], ['Há uma ordem: primeiro a sede, depois a roça', 'A cerca saiu do caminho. Quem tem sede passa na frente.']] },
  casa: { alvo: 'a casa maior', nome: 'Casa maior', ver: 'Esta casa ficou maior do que as outras.',
    como: { fazer: 'Contem os potes na porta de cada casa.', potes: ['1 pote', '7 potes'], fim: 'Uma família tem mais do que usa. A paisagem também mostra desigualdade.' },
    lados: [['Quem mora na casa', 'Guardei o celeiro o ano inteiro. É justo ficar com os potes que sobraram.'], ['Quem mora ao lado', 'Estes potes são da colheita de todos. Quem viu a conta?']],
    curtas: ['Trocar quem guarda', 'Contas diante de todos'], gestos: ['Levar os potes', 'Levar os potes'],
    opcoesNorma: [['A guarda do celeiro muda de família todo ano', 'Ninguém fica dono do celeiro. Os potes que sobravam voltaram para lá.'], ['As contas do celeiro são feitas diante de todos', 'Uma marca no barro para cada cesto. Os potes que sobravam voltaram para o celeiro.']] }
};
// um ano depois, a norma da água falha, e a reunião muda o combinado. "casos" segue a norma escolhida
export const revisao = {
  passou: ['Um ano depois, veio a seca.'], titulo: 'A reunião do povo', reuniao: { conselho: 'O conselho se reuniu, com uma pessoa de cada família.', assembleia: 'A assembleia se reuniu. Cada pessoa vale um voto.', lideranca: 'A liderança chamou o povo para ouvir.' }, quem: 'Menina',
  casos: [
    { fala: 'Quem rega a roça chega cedo e leva quase toda a água. O meu pote volta vazio.', curtas: ['Primeiro a sede', 'Potes iguais'], opcoes: [['Na seca, primeiro a sede, depois a roça', 'Na seca, as roças esperaram. E nenhum pote voltou vazio.'], ['Na seca, cada casa enche os mesmos potes', 'Cada casa encheu os mesmos potes. E sobrou água para a noite.']] },
    { fala: 'Nós bebemos primeiro, mas as cabras descem junto e sujam a água.', curtas: ['Pessoas acima, cabras abaixo', 'Cabras só à tarde'], opcoes: [['Pessoas buscam água rio acima, e as cabras bebem rio abaixo', 'A água suja das cabras desce o rio, para longe dos potes.'], ['As cabras só descem ao rio depois das pessoas', 'De manhã, a água é dos potes. À tarde, é das cabras.']] }
  ],
  limite: ['Não foi preciso trocar quem decide: bastou conversar.', 'E a conversa foi diante de todos, como combinado.', 'Qualquer pessoa pode pedir uma nova conversa: desta vez, foi a menina.'],
  escolha: 'O que muda no combinado?', este: 'Combinado', nota: 'Revista um ano depois'
};

// ---------- etapa 5: o dossiê, escrito a quatro mãos
export const secoes5 = { decide: 'Quem decide', produz: 'Quem produz', reparte: 'Como se reparte', ensina: 'Como se ensina', convive: 'Como se convive' };
export const frases5 = { produz: 'Há quem plante, crie cabras, faça potes, teça, guarde os grãos e troque. Cada trabalho fica no lugar que lhe serve.', reparte: 'A colheita vai para o celeiro de todos. Uma parte é semente e outra é reserva. A comida é dividida {regra}.' };
export const dossie = {
  titulo: 'Dossiê da civilização', pessoas: ['Pessoa 1', 'Pessoa 2'], combinar: ['Duas pessoas, um texto', 'Quem é a Pessoa 1? Quem é a Pessoa 2? Cada uma escreve com uma cor.', 'Já decidimos'],
  escrever: [
    { quem: 0, secao: 'decide', pergunta: 'Por que o nosso povo decide assim?', modelo: 'Escolhemos assim porque…', botao: 'Pronto' },
    { quem: 1, secao: 'reparte', pergunta: 'O que é uma partilha justa para o nosso povo?', modelo: 'Para nós, é justo quando…', botao: 'Pronto' }
  ],
  nota: 'Uma ou duas frases. Não usem nomes de vocês.', passar: 'Passem o aparelho para a {p}.', revisar: 'Leia o que a {p} escreveu. Dá para entender?', claro: 'Está claro', melhorar: 'Melhorar o texto',
  falsas: { reparte: 'A colheita inteira é comida no mesmo dia. Nada fica guardado.', convive: 'Quem é mais forte vence a discussão. Não existe nenhum combinado.' },
  // o histórico: a dupla puxa o tempo do documento, acha a última versão certa e a traz de volta
  historico: { titulo: 'Alguém mexeu no dossiê!', texto: 'Uma frase está errada. Puxem o tempo do texto até antes do erro.', antes: 'Começo', agora: 'Agora', restaurar: 'Restaurar esta versão', versoes: [['10h02', 'O texto do jogo'], ['10h12', 'Pessoa 1 escreveu'], ['10h31', 'Pessoa 2 escreveu'], ['10h47', 'Alguém trocou uma frase'], ['10h50', 'Agora']], cedo: 'Esta versão é antiga demais: falta o que a {p} escreveu depois.', errada: 'Esta versão já tem a frase errada.', certo: 'Texto recuperado! O histórico guarda quem mudou o quê, e quando.' }
};
export const infografico = {
  titulo: 'Como nossa sociedade funciona', montar: 'Infográfico: muito desenho, pouco texto', pedir: 'Que desenho mostra “{p}”?', nao: 'Este desenho não ajuda a entender. Tentem outro.', forma: 'Que forma liga melhor as partes?', formas: { roda: 'Roda: tudo ligado', caminho: 'Caminho: em ordem' }, botao: 'Está pronto',
  pronto: 'O dossiê está pronto!', salvarDossie: 'Salvar o dossiê', salvarInfo: 'Salvar o infográfico', curtoProduz: 'Cada ofício em um bom lugar', curtoReparte: 'Comer, semear, guardar e trocar', curtoConvive: 'Três normas combinadas',
  colheita: 'A colheita de um ano bom: {n} cestos', destinos: { comer: 'Comida', semente: 'Semente', reserva: 'Reserva', troca: 'Trocas' }
};
export const milAnos = { hoje: 'Hoje', depois: 'Daqui a mil anos', puxar: 'Puxem o tempo', fim: 'As casas caíram. Ficaram as marcas no chão. Um dia, alguém vai cavar aqui.' };
export const perguntaFinal5 = {
  pergunta: 'O que as marcas vão contar sobre o nosso povo?', opcoes: ['Nada: sem palavras, ninguém descobre coisa alguma', 'Como nos reuníamos, guardávamos a comida e dividíamos os lugares', 'Só o tamanho das pedras'], certa: 1,
  dica: 'Nas quatro reuniões, a forma já mostrava quem decidia.', explicacao: 'Quem estuda o passado e a paisagem olha as formas e pergunta quem fez, como fez e por quê.'
};
// o que a dupla descobriu em cada etapa, para o Diário
export const saberes5 = [
  ['A forma da reunião mostra o poder', 'Um trono, degraus e uma roda são marcas de como um povo se organiza. O espaço também fala.'],
  ['Divisão do trabalho', 'Quando sobra alimento, parte do povo se dedica a outros ofícios. Cada ofício procura o lugar que oferece o que ele precisa: água, chão seco, caminho.'],
  ['O valor está no acordo', 'A moeda vale porque as pessoas combinaram aceitar. E quem junta muitas moedas também junta poder: por isso, o acordo precisa ser justo.'],
  ['Normas nascem e mudam', 'Uma cerca separa quem pode de quem não pode. Uma casa maior mostra desigualdade. As normas servem para conviver sem violência, e o povo pode mudar uma norma que falha.']
];
export const cartas5 = {
  roda: { nome: 'A roda Tupinambá', texto: 'No litoral do Brasil, os chefes das famílias e os mais velhos se reuniam em conselho, e o povo podia assistir. Os Tupinambá vivem até hoje, como em Olivença, no sul da Bahia.' },
  obsidiana: { nome: 'Uma pedra que viajou', texto: 'A obsidiana é vidro feito por vulcões. Em Çatalhöyük, na Turquia, as pessoas usavam obsidiana de lugares a cerca de 190 quilômetros da aldeia.' },
  casas: { nome: 'Uma aldeia sem palácio', texto: 'Em Çatalhöyük, há 9 mil anos, muita gente vivia em casas de tamanho parecido. Nenhum palácio foi encontrado. Uma aldeia grande não precisa ter um rei.' },
  grio: { nome: 'Os griôs', texto: 'Na África Ocidental, os griôs guardam na memória a história das famílias e dos reinos. Eles contam, cantam, aconselham e ajudam a fazer as pazes.' },
  mandinga: { nome: 'A Carta de Mandinga', texto: 'No século 13, uma assembleia do Império do Mali anunciou regras sobre a paz, a educação e o alimento. Elas foram passadas de boca em boca até hoje.' },
  algarismos: { nome: 'De onde vêm os algarismos', texto: 'Os sinais 0, 1, 2… nasceram na Índia. Por volta do ano 825, o matemático al-Khwarizmi, em Bagdá, ajudou a divulgá-los. Do nome dele veio a palavra algarismo.' },
  moedas: { nome: 'Dinheiro antes do metal', texto: 'Conchas, sal e sementes de cacau já serviram de dinheiro. As primeiras moedas de metal surgiram na Lídia, na atual Turquia, há cerca de 2.600 anos: muito depois das primeiras aldeias.' },
  zimbo: { nome: 'O zimbo do sul da Bahia', texto: 'No século 18, uma conchinha chamada zimbo era recolhida no litoral de Ilhéus e Porto Seguro. No Congo e em Angola, ela era dinheiro, e pagou até o tráfico de pessoas escravizadas.' },
  fichas: { nome: 'Fichas de barro', texto: 'No Oriente Médio, pequenas fichas de barro serviam para contar grãos e animais. Para muitos pesquisadores, elas ajudaram a dar origem à escrita, há mais de 5 mil anos.' }
};
export const agora5 = 'Mostrem o dossiê e o infográfico aos professores: são os produtos da semana 5. E olhem o bairro da escola: quem decidiu onde fica cada coisa?';
