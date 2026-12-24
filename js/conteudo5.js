// TEXTOS E PERGUNTAS DA JORNADA 5: ORGANIZAÇÃO SOCIAL
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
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
  1: { disciplina: 'História', nome: 'Quem decide', resumo: 'Vocês compararam quatro formas de decidir e escolheram a do seu povo.' },
  2: { disciplina: 'Geografia', nome: 'Quem produz', resumo: 'Vocês ouviram quem trabalha e deram a cada ofício o lugar que lhe serve.' },
  3: { disciplina: 'Geografia e História', nome: 'Quem reparte', resumo: 'Vocês repartiram a colheita, criaram os números do povo e uma moeda para as trocas.' },
  4: { disciplina: 'História', nome: 'Quem ensina', resumo: 'Vocês guardaram a história do povo e criaram normas para viver juntos.' },
  5: { disciplina: 'Inclusão Digital', nome: 'O dossiê do povo' }
};
export const abertura5 = ['Passaram-se muitas gerações.', 'A aldeia cresceu. Uma conversa em volta do fogo já não resolve tudo.'];

export const falas5 = {
  semNome: ['Que bom ver você. Me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    'Boa noite. Hoje, duas famílias quase brigaram por causa da colheita.',
    'Quando éramos poucos, todos se sentavam e resolviam. Agora somos muitos. Quem decide?',
    'Aqui há quatro pedras de luz. Cada uma guarda a reunião de um povo antigo. Vá tocá-las.',
    'Olhe a forma de cada reunião: quem está no alto? Quem está no centro? Quem ficou de fora?'
  ],
  governo: ['Quatro povos, quatro formas de decidir. E a forma já mostrava quem mandava.'],
  escolha: ['Agora é a nossa vez. Como vamos decidir?'],
  escolhido: ['Está escolhido. Amanhã, isso começa a valer.'],
  pedidos: ['Dormiu bem? Olhe em volta: hoje sobra comida. Nem todos precisam cuidar da roça.', 'Há quem faça potes, quem teça, quem guarde os grãos e quem troque com outros povos.', 'Cada trabalho pede um lugar. Vá ouvir os quatro pedidos.'],
  oficinas: ['Você ouviu os quatro. Vamos pôr cada trabalho na planta da aldeia.'],
  prontas: ['Agora, quem olha a nossa aldeia de cima vê o trabalho de cada um.', 'E cada trabalho ficou onde o território oferece o que ele precisa: água, barro, chão seco, caminho.'],
  trabalho: ['A aldeia tem mais ofícios do que no tempo do meu avô. Me explique uma coisa.'],
  pote: ['Um ofício não se aprende só ouvindo. A oleira quer lhe mostrar o dela.'],
  colheita: ['O tempo da colheita chegou, e o celeiro de todos está cheio.', 'O guarda do celeiro precisa de ajuda. Repartir é a parte mais difícil.'],
  trocas: ['Sal do litoral, pedra da montanha, barro daqui: cada território oferece uma coisa. Por isso os povos trocam.', 'Sem a moeda, seriam três trocas e muita volta. Com ela, bastaram duas.'],
  noite: ['Eu estou velho. Um dia, não vou mais estar perto deste fogo.', 'Tudo o que sei está na minha cabeça. Se eu não ensinar, some comigo.', 'A nossa história cabe em cinco batidas. Escute e repita.'],
  ensino: ['Viu? Eu ensinei a você, e você ensinou a ela. É assim que uma história não morre.'],
  conflitos: ['Alguns anos se passaram. A aldeia é grande, e as brigas também cresceram.', 'A luz mostra três marcas. Diante de cada uma, pergunte: quem fez isto, e por quê?'],
  normas: ['Três brigas, três combinados. É assim que nasce uma norma: para conviver sem violência.', 'Pergunte sempre quem a criou e quem ela protege.'],
  envelhece: ['Mas uma norma também envelhece. Venha ver o que aconteceu um ano depois.'],
  revista: ['Você viu? Mudar um combinado não é fraqueza. É sinal de que o povo escuta.'],
  dossie: ['Você sabe quem decide, quem produz e quem ensina. E quem vier depois de nós?', 'Vamos registrar. As pedras de luz guardam textos que várias mãos podem escrever.', 'Você e sua dupla vão dividir o trabalho. Uma pessoa escreve, a outra lê e ajuda a melhorar.'],
  hoje: ['Ficou bom. Quem ler vai entender como a nossa sociedade funciona.'],
  fim: ['Guarde isso: toda forma de viver juntos foi escolhida por alguém. E pode ser mudada.', 'Temos acampamento, rota, planta e dossiê. Falta juntar tudo em um só lugar.', 'Um lugar que outras pessoas possam visitar. Amanhã, começamos a construir.'],
  dicas: {
    visoes: 'Siga a luz até a próxima pedra. São quatro, em volta do círculo.',
    pedidos: 'A luz mostra quem ainda não foi ouvido. São quatro pessoas.',
    pote: 'A oleira está perto do forno, onde sai fumaça. Siga a luz.',
    celeiro: 'O celeiro tem pés de pedra e uma escada na porta. Siga a luz.',
    numeros: 'O guarda do celeiro se perde nos riscos. Ajude-o a contar: siga a luz.',
    feira: 'Fale com quem a luz mostra. Cada pessoa quer uma coisa e tem outra.',
    conflitos: 'Siga a luz. São três marcas: na roça, na água e em uma casa.',
    fim: 'Esta jornada terminou. Descanse. Amanhã, vamos construir um lugar para receber visitantes.'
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

// ---------- etapa 1: quatro povos, quatro reuniões. certa: a posição em "opcoesVisao"
export const opcoesVisao = ['Uma pessoa', 'Um grupo pequeno', 'Quem tem direito ao voto', 'Um conselho, em roda'];
export const visoes = {
  egito: { nome: 'Egito antigo', quando: 'há cerca de 4.500 anos', ver: 'Uma pessoa está sentada no alto. Todas as outras olham para ela.', certa: 0, dica: 'Quantas pessoas estão no alto?', explicacao: 'O faraó tinha a última palavra. Funcionários e escribas levavam as ordens e cuidavam dos celeiros.', curto: 'Um decide' },
  roma: { nome: 'Roma, na República', quando: 'há cerca de 2.200 anos', ver: 'Alguns homens estão sentados nos degraus. A multidão espera do lado de fora.', certa: 1, dica: 'Compare quantos estão sentados com quantos estão fora.', explicacao: 'O Senado tinha cerca de 300 homens, quase todos de famílias poderosas. O povo também votava, mas o Senado pesava muito.', curto: 'Poucos decidem' },
  atenas: { nome: 'Atenas, na Grécia', quando: 'há cerca de 2.400 anos', ver: 'Muitos levantam a mão. Outros só olham, de longe.', certa: 2, dica: 'O que as mãos levantadas querem dizer?', explicacao: 'Os cidadãos votavam na assembleia. Mulheres, pessoas escravizadas e estrangeiros ficavam de fora.', curto: 'Os cidadãos votam' },
  tupinamba: { nome: 'Povo Tupinambá, no litoral do Brasil', quando: 'há cerca de 500 anos', ver: 'Há uma roda no centro, e ninguém está mais alto. Em volta, o povo escuta.', certa: 3, dica: 'Existe trono? Que forma as pessoas fazem?', explicacao: 'Em tempo de paz, o chefe seguia o conselho dos mais velhos e dos chefes das famílias. Quem falava bem era mais ouvido.', curto: 'Um conselho conversa' }
};
export const textosVisao = { objetivo: 'Toque nas pedras de luz', acao: 'Tocar a pedra', pergunta: 'Quem decide aqui?', legenda: 'Em dourado, quem decide.', errado: 'Olhem a forma de novo.' };
export const perguntasGoverno = [
  { pergunta: 'O que a forma de uma reunião pode mostrar?', opcoes: ['Que todos os povos decidem do mesmo jeito', 'Que as pessoas gostam de ficar em pé', 'Quem tem mais poder e quem fica de fora'], certa: 2, dica: 'Compare o trono com a roda.', explicacao: 'O espaço também fala. Um trono, um muro e uma roda são marcas de como um povo se organiza.' }
];
// a escolha da dupla: aqui não há resposta errada
export const governos = {
  conselho: { nome: 'Conselho', texto: 'Cada família escolhe uma pessoa. O conselho conversa até chegar a um acordo.', ganho: 'ouve muitos lados.', custo: 'a conversa demora.', decide: 'O conselho ouviu os dois lados e combinou.', frase: 'Quem decide é um conselho, com uma pessoa de cada família.', curto: 'Um conselho conversa e decide' },
  assembleia: { nome: 'Assembleia', texto: 'Todos se reúnem, e cada pessoa vale um voto.', ganho: 'ninguém fica de fora.', custo: 'quem perde a votação pode ficar contrariado.', decide: 'A assembleia se reuniu, votou e combinou.', frase: 'Quem decide é a assembleia: cada pessoa vale um voto.', curto: 'Todos se reúnem e votam' },
  lideranca: { nome: 'Liderança escolhida', texto: 'O povo escolhe quem decide, por um tempo.', ganho: 'decide depressa na hora do perigo.', custo: 'uma pessoa sozinha pode errar ou querer mandar demais.', decide: 'A liderança ouviu os dois lados e decidiu.', frase: 'Quem decide é uma pessoa, escolhida pelo povo por um tempo.', curto: 'O povo escolhe uma liderança' }
};
export const escolhaGoverno = { sobre: 'Cada forma tem um lado bom e um risco', titulo: 'Como o nosso povo decide?', pedir: 'Toquem em cada forma para ver a reunião.', botao: 'Decidir assim' };
export const limites = { pergunta: 'E se quem decide errar?', sobre: 'Todo poder precisa de um limite',
  opcoes: ['O povo pode trocar quem decide', 'As decisões são tomadas diante de todos', 'Qualquer pessoa pode pedir uma nova conversa'],
  frases: ['Se houver erro, o povo pode trocar quem decide.', 'As decisões são tomadas diante de todos.', 'Qualquer pessoa pode pedir que se converse de novo.'] };

// ---------- etapa 2: quatro ofícios pedem quatro lugares
export const pecas5 = {
  olaria: { quem: 'Mãe', nome: 'Olaria', diz: ['Faço potes de barro. Preciso de água por perto.', 'Mas o meu forno solta fumaça e faísca. É melhor ficar longe das casas.'], curto: 'perto da água e longe das casas', guia: 'A oleira pediu um lugar perto da água e longe das casas.' },
  tear: { quem: 'Mulher do grupo', nome: 'Tear', diz: ['Eu teço com o pelo das cabras. Carregar os fardos cansa.', 'Quero trabalhar perto do cercado.'], curto: 'perto do cercado das cabras', guia: 'A tecelã pediu um lugar perto do cercado das cabras.' },
  celeiro: { quem: 'Caçador', nome: 'Celeiro de todos', diz: ['Grão molhado mofa. O celeiro precisa de chão seco e firme.', 'E perto da área coletiva, para todos verem o que entra e o que sai.'], curto: 'em chão seco e perto da área coletiva', guia: 'O celeiro pede chão seco e firme, perto da área coletiva.' },
  feira: { quem: 'Jovem', nome: 'Lugar das trocas', diz: ['Chega gente de longe para trocar. Eles vêm pelos caminhos de fora.', 'O lugar das trocas fica melhor na borda da aldeia.'], curto: 'na borda da aldeia', guia: 'As trocas pedem um lugar na borda da planta, por onde chegam os visitantes.' }
};
export const oficinas = {
  objetivo: 'Ouça os pedidos', acao: 'Ouvir o pedido', titulo: 'Os lugares do trabalho', cheio: 'Os quatro lugares estão na planta. Toquem em um para tirar, ou confiram.', ocupado: 'Aqui já existe uma construção. Escolham outro quadrado.', fixo: 'Isto já faz parte da aldeia. Escolham um quadrado livre.', conferir: 'Conferir os pedidos', ok: 'Pedidos atendidos!', falta: 'Quase lá!', usar: 'Construir', ajustar: 'Ajustar a planta',
  confere: {
    olaria: ['A olaria tem água perto e está longe das casas', 'A olaria precisa ficar a até 4 quadrados da água e a pelo menos 2 das casas'],
    tear: ['O tear está perto do cercado', 'O tear precisa ficar a até 3 quadrados do cercado'],
    celeiro: ['O celeiro está em chão seco, à vista de todos', 'O celeiro precisa de chão firme e seco, a até 4 quadrados da área coletiva'],
    feira: ['As trocas acontecem na borda da aldeia', 'O lugar das trocas precisa ficar na borda da planta, em chão firme']
  }
};
export const perguntasTrabalho = [
  { disc: 0, pergunta: 'Por que algumas pessoas puderam deixar a roça e fazer só potes ou tecidos?', opcoes: ['Porque não precisavam comer', 'Porque a colheita dava comida para todos, com sobra', 'Porque as roças acabaram'], certa: 1, dica: 'O que há dentro do celeiro?', explicacao: 'Quando sobra alimento, parte do povo se dedica a outros ofícios. Isso se chama divisão do trabalho.' }
];
// o pote: cada parte vai de 1 (estreita) a 5 (larga)
export const montagemPote = {
  objetivo: 'Aprenda com a oleira', acao: 'Aprender a fazer um pote', mestra: ['Pegue este barro. Veja: um rolinho em cima do outro.', 'Quero um pote para buscar água: que leve bastante, fique em pé sozinho e não derrame no caminho.'],
  titulo: 'Um pote para buscar água', dica: 'Ele precisa levar bastante água, ficar em pé e não derramar.', partes: { boca: 'Boca', barriga: 'Barriga', base: 'Base' }, menos: 'Estreitar', mais: 'Alargar', testar: 'Testar o pote', queimar: 'Levar ao forno',
  boca: 'A boca está larga: a água derrama a cada passo.', barriga: 'A barriga está estreita: cabe pouca água.', base: 'A base está estreita: o pote tomba.', certo: 'Leva bastante água, fica em pé e não derrama. A forma serve ao uso.', depois: ['O fogo endurece o barro. Agora ele aguenta água.', 'O pote é seu. Leve com você: ele ainda vai ser útil.']
};

// ---------- etapa 3: repartir, guardar e trocar
export const partilha = {
  objetivo: 'Vá até o celeiro de todos', acao: 'Ajudar no celeiro', intro: ['A colheita entrou: doze cestos. Não é minha nem sua: é de todos.', 'Como vamos repartir?'],
  ano: { titulo: 'Um ano bom', cestos: 12, texto: 'A colheita deu 12 cestos. Repartam todos.' }, colheitaSeca: 4, precisa: 7,
  destinos: {
    comer: { nome: 'Comida de todos', nota: 'Também para idosos e doentes', min: 5, falta: 'Faltou comida: são precisos 5 cestos para todos comerem.' },
    semente: { nome: 'Semente', nota: 'Para plantar no próximo ano', min: 2, falta: 'Faltou semente: sem 2 cestos, parte da roça fica vazia no próximo ano.' },
    reserva: { nome: 'Reserva', nota: 'Para um ano ruim', min: 0 },
    troca: { nome: 'Trocas', nota: 'Para conseguir o que falta aqui', min: 0 }
  },
  resta: 'Cestos para repartir', pronto: 'Repartir assim', bom: 'O povo comeu, plantou e guardou.', semReserva: 'O povo comeu e plantou. Mas guardou pouco. E se o próximo ano for ruim?',
  seca: 'O rio baixou. As chuvas não vieram.', pouca: 'A colheita deu só 4 cestos, e o povo precisa de 7.', salvou: 'Mas havia {r} na reserva. Ninguém passou fome, e há semente para plantar.', ajuda: 'Havia só {r} na reserva. Um povo vizinho emprestou {n}, e vamos devolver na próxima colheita.', vazia: 'E não havia reserva. Um povo vizinho emprestou {n}, e vamos devolver na próxima colheita.'
};
// a dupla testa as três regras em três casas (12 pessoas, 12 porções) antes de escolher. adulto: foi à roça neste ano
export const regras = { pergunta: 'Como a comida é dividida entre as famílias?', sobre: 'Doze pessoas, doze porções: testem as três regras', pedir: 'Toquem em cada regra e vejam quem come e quem fica sem.', botao: 'Escolher esta regra',
  casas: [['adulto', 'adulto', 'crianca', 'crianca', 'idoso', 'idoso'], ['adulto', 'adulto', 'adulto'], ['adulto', 'crianca', 'idoso']], casa: 'Casa', todos: 'Todos comem', falta: 'Falta para', sobra: 'Sobra',
  pessoas: { adulto: 'pessoa que foi à roça', crianca: 'criança', idoso: 'pessoa idosa' },
  opcoes: [
    { nome: 'Conforme as pessoas', partes: [6, 3, 3], texto: 'Uma porção para cada pessoa. Mas é preciso contar todo mundo, todo ano.', depois: 'Combinado. Todo ano, vou de porta em porta contar as pessoas.', frase: 'conforme o número de pessoas de cada família' },
    { nome: 'Partes iguais', partes: [4, 4, 4], texto: 'Cada casa recebe o mesmo. É simples de contar. Mas igual é sempre justo?', depois: 'Combinado. E quando faltar na casa cheia, quem tiver sobra divide.', frase: 'em partes iguais para cada família, e quem tem sobra divide com quem precisa' },
    { nome: 'Conforme o trabalho', partes: [4, 6, 2], texto: 'Duas porções para quem foi à roça. Mas cuidar de criança e de idoso não é trabalho também?', depois: 'Combinado. Mas, antes, separo uma parte para crianças, idosos e doentes. Ninguém fica sem.', frase: 'conforme o trabalho, com uma parte garantida para crianças, idosos e doentes' }
  ] };
// os números do povo: dez sinais desenhados pela dupla. O sistema é o mesmo que usamos: dez algarismos, e o lugar muda o valor
export const numeros5 = {
  objetivo: 'Ajude o guarda a contar', nota: 'Ele se perdeu nos riscos', acao: 'Ajudar a contar',
  intro: ['Eu faço um risco para cada cesto. Mas são tantos riscos que eu me perco.', 'Vocês podem criar um sinal para cada quantidade, do zero ao nove?'],
  titulo: 'Os sinais do povo', quadro: 'Quadro do sinal', teclas: 'Use as setas e a barra de espaço para ligar os pontos.', sinal: 'Sinal do', feito: 'pronto', falta: 'falta desenhar', limpar: 'Limpar', desfazer: 'Desfazer', proximo: 'Próximo sinal', pronto: 'Estes são os nossos sinais', igual: 'Este desenho já é o sinal do {n}. Como saber qual é qual? Mudem um dos dois.', lista: 'Os dez sinais do povo, de zero a nove',
  ideias: ['Zero. Como mostrar um cesto vazio? Arrastem o dedo para ligar os pontos.', 'Um. Pode ser um dedo, um risco, uma lança.', 'Dois. Pensem em olhos, pés ou asas.', 'Três. Pensem nas pedras que seguram a panela no fogo.', 'Quatro. Quantas patas tem uma cabra?', 'Cinco. Olhem para a mão. Agora, a outra pessoa da dupla desenha.', 'Seis. Que tal uma mão e mais um dedo?', 'Sete. São os dias de uma semana.', 'Oito. Quantas patas tem uma aranha?', 'Nove. Falta só um para completar dez.'],
  // para escrever números maiores, os mesmos sinais mudam de lugar
  rodadas: [
    { n: 12, tipo: 'cestos', titulo: 'Quantos cestos há aqui?', casas: ['Grupos de dez', 'Soltos'], texto: 'Escrevam com os sinais do povo.', certo: 'São 12 cestos. O mesmo sinal vale mais quando fica na casa dos grupos de dez.' },
    { n: 105, tipo: 'graos', titulo: 'E quantos grãos?', casas: ['Potes de cem', 'Punhados de dez', 'Soltos'], texto: 'Cada pote guarda cem grãos.', certo: 'São 105 grãos. O zero guarda o lugar vazio: sem ele, alguém leria 15.' }
  ],
  casa: 'Casa', vazia: 'vazia', nada: 'nenhum', conferir: 'Conferir', continuar: 'Continuar', falta1: 'Falta um sinal. Contem de novo cada casa.', semZero: 'Com uma casa vazia, parece {n}. Que sinal mostra que ali não há nada?', trocado: 'Assim dá {n}. Os sinais trocaram de casa: o lugar muda o valor.', errado: 'Assim dá {n}. Contem de novo cada casa.',
  depois: ['Dez sinais, e cabe qualquer número! Nunca mais me perco.']
};
// as trocas: de mão em mão dá muita volta, e a dupla cria a moeda do povo
export const trocas = {
  pedido: ['Agora, eu é que preciso de uma coisa: minhas lâminas perderam o corte.', 'Existe uma pedra negra de fio finíssimo, a obsidiana. Ela não existe por aqui. Quem sabe no lugar das trocas?'],
  objetivo: 'Consiga obsidiana', comprar: 'Comprar', entregar: 'Entregar a obsidiana', vendeu: 'Vocês venderam o pote e receberam 25 em moedas.', comprou: 'Vocês pagaram 23 e receberam obsidiana.',
  passos: [
    { quem: 'Homem da montanha', leva: 'pote', diz: ['Obsidiana? Trago dos vulcões, a muitos dias daqui.', 'Na minha terra não há sal, e sem sal a carne estraga. Troco por sal.'], nota: 'Ele quer sal. Falem com a mulher do litoral' },
    { quem: 'Mulher do litoral', leva: 'pote', diz: ['Sal eu tenho. Seco a água do mar em potes, no fogo.', 'Mas as noites no caminho são frias. Troco por um tecido quente.'], nota: 'Ela quer um tecido, e vocês têm um pote. Procurem quem cuida das trocas' },
    { quem: 'Jovem', leva: 'pote', faz: 'moeda', nota: 'Levem as moedas ao homem da montanha' },
    { quem: 'Homem da montanha', leva: 'moedas', faz: 'pagar', diz: ['Uma moeda? Se a mulher do litoral também aceita, com ela eu compro o meu sal.', 'Então eu aceito. Leia o preço.'], nota: 'Levem a obsidiana ao guarda do celeiro' },
    { quem: 'Caçador', leva: 'obsidiana', faz: 'entregar', diz: ['Olhe este fio! Dá para cortar couro, junco e pão.', 'As duas moedas que sobraram ficam aqui, no celeiro de todos.'], nota: '' }
  ], preco: 23, bolsa: [2, 5]   // o preço da obsidiana; e, na bolsa, moedas de dez e de um
};
export const moeda5 = {
  intro: ['Ele quer sal. Ela quer tecido. A tecelã quer outra coisa. Todo dia é esta volta!', 'E se existisse uma coisa que todos aceitassem em qualquer troca?'],
  sobreFeita: 'Tudo tem um lado bom e um problema', perguntaFeita: 'De que é feita a nossa moeda?', pedirFeita: 'Toquem em cada material para comparar.', bom: 'O lado bom:', problema: 'O problema:', usar: 'Usar este material',
  feitas: {
    barro: { nome: 'Barro', ganho: 'temos bastante, e é fácil de marcar.', custo: 'quebra, e qualquer pessoa pode fazer uma igual.', frase: 'É feita de barro queimado.', pedaco: 'barro' },
    concha: { nome: 'Concha', ganho: 'é leve, bonita e difícil de imitar.', custo: 'quem mora na praia acha muitas sem trabalhar.', frase: 'É feita de concha.', pedaco: 'concha' },
    cobre: { nome: 'Cobre', ganho: 'dura muito e não quebra.', custo: 'é raro, e quem acha primeiro fica com mais.', frase: 'É feita de cobre.', pedaco: 'metal' }
  },
  titulo: 'Desenhem a moeda', quadro: 'Face da moeda. Use as setas e a barra de espaço para ligar os pontos.', pedir: 'Que marca representa o povo? Arrastem o dedo para desenhar.', formas: { redonda: 'Redonda', furada: 'Com furo', quadrada: 'Quadrada' }, notas: { redonda: 'Redonda: não tem pontas que gastam.', furada: 'Com furo: dá para levar muitas em um cordão.', quadrada: 'Quadrada: fácil de cortar, mas as pontas gastam.' }, espelho: 'Espelho', desfazer: 'Desfazer', simbolo: 'Usar o símbolo', limpar: 'Limpar', pronta: 'A moeda está pronta',
  duas: 'Uma moeda, dois valores', frente: 'Frente', valor1: 'Vale um', valor10: 'Vale dez', verso: 'No verso, o valor, com os sinais de vocês. Dez pequenas valem uma grande.', perguntaNome: 'Como se chama a moeda do povo?', modeloNome: 'Ex.: sol, onda, grão', combinado: 'Combinado: ela vale', semNome: 'A moeda do povo',
  valendo: ['Combinado: daqui para a frente, todos aceitam a moeda.', 'O pote eu compro por 25. Todo viajante que chega aqui tem sede!'],
  preco: 'Preço da obsidiana', pagarPedir: 'Toquem nas moedas para juntar o valor.', mesa: 'Sobre o couro', bolso: 'Na bolsa', pagar: 'Pagar', moedaDe: 'Moeda de', por: 'Pôr sobre o couro', tirar: 'Guardar na bolsa', pouco: 'Aí há {n}. Ainda não chega ao preço: leiam os dois sinais.', muito: 'Aí há {n}. É mais do que o preço: leiam os dois sinais.',
  // para quem terminou a Jornada 5 antes de a moeda existir no jogo
  depois: 'Criar os números e a moeda', falta: 'O povo ainda não tem números nem moeda. Vocês podem criar agora.', feito: 'Os números e a moeda do povo', frase: 'Nas trocas, usamos uma moeda: {moeda}.', numeros: 'Os números são escritos com dez sinais nossos.',
  // o couro dos preços, visto por quem visita
  verPrecos: 'Ler os preços', precosDe: 'Os preços do {povo}', ler: 'Este povo inventou os próprios números. Usem os sinais abaixo para descobrir os preços.', voltar: 'Voltar à visita', coisas: { sal: 'sal', pote: 'pote', tecido: 'tecido', obsidiana: 'obsidiana' }, linha: 'Moeda: {moeda}'
};
export const perguntaMoeda = { pergunta: 'O que faz a moeda valer?', opcoes: ['O acordo: todos combinaram aceitar', 'O desenho: quanto mais bonito, mais vale', 'A fome: dá para comer a moeda'], certa: 0, dica: 'O homem da montanha queria sal. Por que aceitou a moeda?', explicacao: 'O valor não está na peça, está no acordo entre as pessoas. E quem junta muitas moedas também junta poder: por isso, o acordo precisa ser justo.' };

// ---------- etapa 4: ensinar e conviver
export const ritmo = {
  titulo: 'A história em batidas', ouvir: 'Escutem…', repetir: 'Agora repitam.', errou: 'Quase! Escutem de novo.', outra: 'Ouvir de novo', continuar: 'Continuar', faltam: 'Batida',
  sinais: { rio: 'Rio', passos: 'Passos', jangada: 'Jangada', trigo: 'Trigo', casa: 'Casa' },
  versos: [
    { batidas: ['rio', 'passos', 'jangada'], conta: 'Nascemos perto do rio. Caminhamos. E cruzamos o mar.' },
    { batidas: ['rio', 'passos', 'jangada', 'passos', 'trigo', 'casa'], conta: 'Rio, caminho, mar, caminho, trigo, casa. É a história inteira.' }
  ]
};
// quem aprendeu, ensina: a menina repete a história e troca uma batida
export const ensinar = {
  quem: 'Menina', pede: ['Eu também quero contar! Escutem se está certo.'], sobre: 'Agora, vocês ensinam', ouvir: 'Escutem a menina…', titulo: 'Qual batida ela trocou?', achou: 'É essa mesmo!', errado: 'Esta batida está no lugar certo.', outra: 'Ouvir de novo',
  trocas: [
    { pos: 2, por: 'casa', certo: 'Era a jangada. Sem ela, ninguém cruza o mar.' },
    { pos: 4, por: 'rio', certo: 'Era o trigo. Foi por causa dele que o povo ficou.' },
    { pos: 0, por: 'trigo', certo: 'Era o rio. É lá que a nossa história começa.' }
  ],
  depois: ['Agora eu sei! Vou ensinar ao meu irmão.']
};
export const ensinos = { pergunta: 'Como o nosso povo ensina as crianças?', sobre: 'Escolha da dupla: aqui não há resposta errada',
  opcoes: [
    ['Cada criança aprende um ofício com quem sabe', 'Cada criança aprende um ofício ao lado de quem sabe, fazendo junto.', 'Aprende-se fazendo, com quem sabe'],
    ['Todas aprendem um pouco de tudo', 'Todas as crianças aprendem um pouco de cada trabalho antes de escolher.', 'Todas aprendem um pouco de tudo'],
    ['Histórias com os mais velhos, trabalho com a família', 'Os mais velhos ensinam as histórias, e as famílias ensinam o trabalho.', 'Os mais velhos contam, a família mostra']
  ] };
export const conflitos = {
  cabras: { alvo: 'a roça pisada', nome: 'Roça pisada', ver: 'As cabras de uma família entraram na roça da outra e comeram metade do trigo.',
    lados: [['Quem plantou', 'Perdi metade do trigo. O que a minha família vai comer na seca?'], ['Quem cuida das cabras', 'O vento derrubou a cerca à noite. Sem as cabras, as crianças ficam sem leite.']], pergunta: 'Por que esta briga não acontecia no tempo das caminhadas?', opcoes: ['Porque ninguém ficava com raiva', 'Porque não havia roças nem rebanhos', 'Porque as cabras eram obedientes'], certa: 1, dica: 'O que existe na aldeia que não existia no acampamento?', explicacao: 'Quem fica tem roça, rebanho, casa e celeiro. Com eles surgem brigas novas, e o povo precisa de normas.',
    norma: 'O que fica combinado?', opcoesNorma: [['Quem cuida das cabras ajuda a replantar', 'Quem causou o dano ajuda a consertar. As duas famílias semearam juntas.'], ['Todos ajudam a cercar as roças', 'O problema de dois virou trabalho de todos. As cabras não entraram mais.']] },
  agua: { alvo: 'a cerca na água', nome: 'Cerca na água', ver: 'Uma família pôs uma cerca no caminho da água. Quem quer passar precisa pedir.',
    lados: [['Quem pôs a cerca', 'Muita gente pisa na beira, e a água fica suja. Cerquei para proteger.'], ['Quem busca água', 'Ninguém fez o rio. E agora preciso pedir licença para beber?']], pergunta: 'O que esta cerca mostra?', opcoes: ['Que a água acabou', 'Que ela serve de enfeite', 'Que alguém quer mandar no que era de todos'], certa: 2, dica: 'Agora, quem decide se os outros podem beber?', explicacao: 'Parece só madeira. Mas uma cerca também mostra uma relação de poder: separa quem pode de quem não pode.',
    norma: 'O que fica combinado?', opcoesNorma: [['A água é de todos: ninguém cerca', 'A cerca saiu do caminho e virou lenha para a festa da aldeia.'], ['Há uma ordem: primeiro a sede, depois a roça', 'A cerca saiu do caminho. Quem tem sede passa na frente.']] },
  casa: { alvo: 'a casa maior', nome: 'Casa maior', ver: 'Esta casa ficou maior do que as outras. Na porta, há mais potes do que a família usa.',
    lados: [['Quem mora na casa', 'Guardei o celeiro o ano inteiro. Achei justo ficar com os potes que sobraram.'], ['Quem mora ao lado', 'Esses potes são da colheita de todos. Quem viu a conta?']], pergunta: 'O que esta casa conta sobre a aldeia?', opcoes: ['Que algumas famílias passaram a ter mais do que outras', 'Que a casa cresceu sozinha', 'Que os outros não gostam de casas grandes'], certa: 0, dica: 'Quem ficou com mais? Quem ficou com menos?', explicacao: 'A paisagem também mostra desigualdades. Pergunte sempre: por que aqui há mais, e ali há menos?',
    norma: 'O que fica combinado?', opcoesNorma: [['A guarda do celeiro muda de família todo ano', 'Ninguém fica dono do celeiro. Os potes que sobravam voltaram para lá.'], ['As contas do celeiro são feitas diante de todos', 'Uma marca no barro para cada cesto. Os potes que sobravam voltaram para o celeiro.']] }
};
export const ouvirOsLados = { sobre: 'Antes de decidir', titulo: 'Ouçam os dois lados', pedir: 'Toquem em cada pessoa para ouvir.', um: 'Falta ouvir o outro lado.', botao: 'Decidir o que fica combinado' };
// um ano depois, a norma da água falha, e a reunião muda o combinado. "casos" segue a norma escolhida
export const revisao = {
  passou: ['Um ano depois, veio a seca.', 'Uma das normas não deu conta.'], titulo: 'A reunião do povo', reuniao: { conselho: 'O conselho se reuniu, com uma pessoa de cada família.', assembleia: 'A assembleia se reuniu. Cada pessoa vale um voto.', lideranca: 'A liderança chamou o povo para ouvir.' }, quem: 'Menina',
  casos: [
    { fala: ['A água é de todos, sim. Mas, na seca, quem rega a roça chega cedo e leva quase tudo.', 'Quando eu chego, o pote volta vazio.'], opcoes: [['Na seca, primeiro a sede, depois a roça', 'Na seca, as roças esperaram. E nenhum pote voltou vazio.'], ['Na seca, cada casa enche os mesmos potes', 'Cada casa encheu os mesmos potes. E sobrou água para a noite.']] },
    { fala: ['Nós bebemos primeiro, sim. Mas as cabras descem junto e sujam a água.', 'Meu irmão bebeu e passou mal.'], opcoes: [['Pessoas buscam água rio acima, e as cabras bebem rio abaixo', 'A água suja das cabras desce o rio, para longe dos potes.'], ['As cabras só descem ao rio depois das pessoas', 'De manhã, a água é dos potes. À tarde, é das cabras.']] }
  ],
  limite: ['O povo tinha combinado: se houver erro, dá para trocar quem decide. Desta vez, bastou conversar.', 'A conversa foi diante de todos, como o povo tinha combinado.', 'O povo tinha combinado: qualquer pessoa pode pedir uma nova conversa. A menina pediu.'],
  sobre: 'A norma da água', escolha: 'O que muda no combinado?', mudou: 'O que mudou', nota: 'Revista um ano depois'
};

// ---------- etapa 5: o dossiê, escrito a quatro mãos
export const secoes5 = { decide: 'Quem decide', produz: 'Quem produz', reparte: 'Como se reparte', ensina: 'Como se ensina', convive: 'Como se convive' };
export const frases5 = { produz: 'Há quem plante, crie cabras, faça potes, teça, guarde os grãos e troque. Cada trabalho fica no lugar que lhe serve.', reparte: 'A colheita vai para o celeiro de todos. Uma parte é semente e outra é reserva. A comida é dividida {regra}.' };
export const dossie = {
  titulo: 'Dossiê da civilização', pessoas: ['Pessoa 1', 'Pessoa 2'], combinar: ['Duas pessoas, um texto', 'Decidam quem é a Pessoa 1 e quem é a Pessoa 2. Cada uma tem uma cor, para saberem quem escreveu o quê.', 'Já decidimos'],
  escrever: [
    { quem: 0, secao: 'decide', pergunta: 'Por que o nosso povo decide assim?', modelo: 'Escolhemos assim porque…', botao: 'Pronto' },
    { quem: 1, secao: 'reparte', pergunta: 'O que é uma partilha justa para o nosso povo?', modelo: 'Para nós, é justo quando…', botao: 'Pronto' }
  ],
  nota: 'Uma ou duas frases. Não usem nomes de vocês.', passar: 'Passem o aparelho para a {p}.', revisar: 'Leia o que a {p} escreveu. Dá para entender?', claro: 'Está claro', melhorar: 'Melhorar o texto',
  erro: { titulo: 'Alguém mexeu no dossiê', texto: 'Uma frase não combina com o que vocês decidiram. Toquem nela.', nao: 'Esta frase está de acordo com o que vocês combinaram.', achou: 'Achamos! O texto antigo ainda existe: ele está no histórico de versões.', botao: 'Abrir o histórico' },
  falsas: { reparte: 'A colheita inteira é comida no mesmo dia. Nada fica guardado para o ano ruim.', convive: 'Quem é mais forte vence a discussão. Não existe nenhum combinado.' },
  historico: { titulo: 'Histórico de versões', texto: 'Qual versão vocês querem de volta?', versoes: [['10h12', 'Pessoa 1 escreveu “Quem decide”.', 'Esta é antiga demais: vocês perderiam o que a Pessoa 2 escreveu depois.'], ['10h31', 'Pessoa 1 e Pessoa 2 revisaram o texto inteiro.', ''], ['10h47', 'Alguém trocou uma frase.', 'Esta já tem a frase errada.']], certa: 1, ok: 'Texto recuperado. O documento guarda quem mudou o quê, e quando.' }
};
export const perguntasDossie = [
  { pergunta: 'Qual destes textos funciona melhor em um infográfico?', opcoes: ['Guardamos grãos para o ano ruim', 'Grãos e outras coisas', 'Depois da colheita, as pessoas levam os cestos ao celeiro e, após muita conversa, separam uma parte'], certa: 0, dica: 'Qual se entende em um piscar de olhos?', explicacao: 'Infográfico é imagem com pouco texto: frases curtas, claras e perto do desenho certo.' }
];
export const infografico = {
  titulo: 'Como nossa sociedade funciona', passo: 'O infográfico', icones: { titulo: 'Um desenho para cada ideia', texto: 'Escolham o desenho que melhor explica cada parte. Quem olhar deve entender sem ler.', botao: 'Usar estes desenhos', nao: 'Este desenho não ajuda a entender a parte “{p}”. Escolham outro.' },
  forma: { titulo: 'Como organizar as partes?', texto: 'A forma também explica.', roda: ['Roda', 'Tudo está ligado: uma parte depende da outra.'], caminho: ['Caminho', 'Uma parte leva à próxima, em ordem.'] },
  pronto: 'O dossiê está pronto!', salvarDossie: 'Salvar o dossiê', salvarInfo: 'Salvar o infográfico', curtoProduz: 'Cada ofício em um bom lugar', curtoReparte: 'Comer, semear, guardar e trocar', curtoConvive: 'Três normas combinadas',
  colheita: 'A colheita de um ano bom: {n} cestos', destinos: { comer: 'Comida', semente: 'Semente', reserva: 'Reserva', troca: 'Trocas' }
};
export const perguntaFinal5 = {
  antes: ['Um dia, estas casas vão cair, e o vento vai cobrir tudo de terra.', 'Muito tempo depois, alguém vai cavar aqui e achar só as marcas no chão.'],
  pergunta: 'O que as marcas vão contar sobre o nosso povo?', opcoes: ['Nada: sem palavras, ninguém descobre coisa alguma', 'Como nos reuníamos, guardávamos a comida e dividíamos os lugares', 'Só o tamanho das pedras'], certa: 1,
  dica: 'Nas quatro reuniões, você entendeu quem decidia só pela forma.', explicacao: 'Quem estuda o passado e a paisagem faz isso: olha as formas e pergunta quem fez, como fez e por quê.'
};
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
export const agora5 = [
  'Salvem o dossiê e o infográfico e mostrem aos professores: são os produtos da semana 5.',
  'Olhem o bairro da escola: quem decidiu onde fica cada coisa? O que as casas, os muros e as ruas mostram?',
  'O progresso está salvo. A Jornada 6, Construção digital, já está pronta: tudo o que o povo criou vai virar um lugar para visitar.'
];
