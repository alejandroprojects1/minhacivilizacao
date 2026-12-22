// TEXTOS E PERGUNTAS DO JOGO
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.

export const abertura = [
  'África, há cerca de 300 mil anos.',
  'Choveu a noite inteira. O fogo resistiu.'
];

// {povo} é trocado pelo nome que a dupla escolher.
export const falas = {
  anciao1: [
    'Você acordou. Que bom. Chegue mais perto do fogo.',
    'A chuva levou o nosso abrigo, mas estamos todos aqui. Isso é o que importa.',
    'Outros grupos perguntam quem somos. Ainda não temos um nome. Qual deve ser?'
  ],
  anciao2: [
    '{povo}. É um bom nome. Vamos levá-lo por onde andarmos.',
    'A água abriu a margem do rio, e apareceu uma coisa estranha na terra: ossos duros como pedra.',
    'Vá até lá e olhe com cuidado. O chão guarda histórias.'
  ],
  aposColher: 'Já há material para o abrigo. Escolha bem o lugar.',
  porque: 'Antes de descansar, me diga: por que você escolheu este lugar?',
  simbolo: [
    'Bom abrigo! Agora, repare naquela pedra grande, perto do acampamento.',
    'Alguém passou por aqui e deixou uma mensagem nela. Eu já não enxergo bem para ler.',
    'Descubra o que ela diz. Depois, pinte o nosso símbolo, para que todos saibam quem vive aqui.'
  ],
  noite: [
    'Sente-se. A noite é a hora das histórias.',
    'As crianças perguntam de onde viemos. Você achou ossos antigos, e eles contam uma parte.',
    'A outra parte somos nós que contamos. Olhe para o céu e me ajude.'
  ],
  fim: [
    'É uma bela história, {povo}. Quem a ouvir vai lembrar de nós.',
    'Mas repare no rio: a cada dia, a água fica mais baixa, e os animais já estão indo embora.',
    'Amanhã, vamos precisar aprender a viver andando.'
  ],
  dicas: {
    rio: 'A margem fica depois do capim, à direita do sol. Vá com calma.',
    mirante: 'Suba a colina, do lado esquerdo do acampamento. De lá se vê longe.',
    colher: 'Procure os galhos embaixo das acácias e o capim alto, já seco.',
    pedra: 'A pedra grande está aqui perto, do lado do rio.',
    fim: 'Descanse. Amanhã, a caminhada começa cedo.'
  },
  outros: [
    'O fogo nos aquece e afasta os animais. Não podemos deixá-lo apagar.',
    'Vi girafas ao amanhecer. Onde elas comem, costuma haver água por perto.',
    'Quando eu crescer, quero ver o que existe depois daqueles montes!',
    'Estou de olho no capim alto. Pode haver um leão por ali.',
    'As frutas daqui estão acabando. Precisamos andar cada vez mais longe.'
  ]
};

// Missão 1: as duas primeiras aparecem sempre; as outras entram quando há erro.
export const perguntas = [
  {
    pergunta: 'Os ossos estavam em uma camada funda do solo. O que isso costuma indicar?',
    opcoes: ['Que são mais antigos do que os objetos das camadas de cima', 'Que alguém os perdeu ontem', 'Que são mais novos do que os objetos das camadas de cima'],
    certa: 0,
    explicacao: 'O solo se acumula em camadas. Quando elas não foram reviradas, as mais fundas costumam ser as mais antigas.'
  },
  {
    pergunta: 'Ao lado dos ossos havia uma pedra lascada nos dois lados. O que ela revela?',
    opcoes: ['Que caiu um raio naquele lugar', 'Que alguém fabricou uma ferramenta', 'Que ali existia uma cidade'],
    certa: 1,
    explicacao: 'Lascas tiradas de propósito, dos dois lados, mostram trabalho humano. Objetos assim são fontes históricas, mesmo sem nenhuma palavra escrita.'
  },
  {
    pergunta: 'Por que os cientistas afirmam que a nossa espécie surgiu na África?',
    opcoes: ['Porque a África é o maior continente', 'Porque um livro antigo conta essa história', 'Porque lá estão os fósseis mais antigos de Homo sapiens'],
    certa: 2,
    explicacao: 'Os fósseis mais antigos conhecidos da nossa espécie têm cerca de 300 mil anos e foram achados em Jebel Irhoud, no Marrocos. Estudos genéticos também apontam para a África.'
  },
  {
    pergunta: 'Como podemos conhecer povos que não deixaram nada escrito?',
    opcoes: ['Não há como saber nada sobre eles', 'Estudando ossos, ferramentas, pinturas e restos de fogueiras', 'Só pelos filmes'],
    certa: 1,
    explicacao: 'Tudo o que as pessoas deixaram pode ser fonte histórica: objetos, ossos, pinturas, restos de comida e até marcas no chão.'
  },
  {
    pergunta: 'Por que os arqueólogos limpam os achados devagar, com pincéis?',
    opcoes: ['Para não danificar o achado nem perder pistas sobre a posição dele', 'Para que o achado brilhe no museu', 'Porque é proibido usar as mãos'],
    certa: 0,
    explicacao: 'A posição de cada objeto também é uma informação. Se tudo for arrancado às pressas, essa pista se perde para sempre.'
  }
];

export const cartas = {
  fossil: { nome: 'Crânio fossilizado', texto: 'Com o passar de milhares de anos, minerais podem ocupar o lugar do osso, que endurece como pedra. É assim que se forma um fóssil.' },
  biface: { nome: 'Pedra lascada', texto: 'Uma ferramenta talhada nos dois lados, chamada biface. Servia para cortar carne, madeira e peles. Foi usada por mais de um milhão de anos.' },
  abrigo: { nome: 'Abrigo de galhos', texto: 'Uma construção leve, feita com o que existe por perto. Um povo nômade pode deixá-la para trás e erguer outra no próximo acampamento.' },
  ocre: { nome: 'Ocre', texto: 'Terra colorida, rica em ferro, usada como tinta. As gravuras em ocre da caverna de Blombos, na África do Sul, têm mais de 70 mil anos. No jogo, adiantamos um pouco essa história.' },
  mito: { nome: 'Mito de origem', texto: 'Uma história que um povo conta para explicar de onde veio e o que considera importante. Cada povo tem a sua, e todas merecem respeito.' }
};

export const porques = [
  { id: 'agua', texto: 'Está perto da água, mas fora da parte que alaga.', sim: 'Boa leitura do terreno. Água por perto facilita a vida, e a distância protege da cheia.', nao: 'O rio está longe daqui. Olhe em volta e pense em outro motivo.' },
  { id: 'alto', texto: 'O terreno é mais alto, e daqui se vê longe.', sim: 'Isso mesmo. Do alto, é possível avistar animais, água e outros grupos.', nao: 'Este ponto não é mais alto do que o restante do acampamento. Pense em outro motivo.' },
  { id: 'fogo', texto: 'Está perto do fogo, que aquece e afasta os animais.', sim: 'Certo. O fogo dava calor, luz e proteção, e reunia o grupo.', nao: 'A fogueira ficou distante daqui. Pense em outro motivo.' },
  { id: 'espaco', texto: 'Fica afastado da fogueira, com espaço para o grupo se espalhar.', sim: 'Faz sentido. O grupo pode crescer, e as fagulhas não alcançam o capim.', nao: 'Aqui é bem junto da fogueira. Pense em outro motivo.' }
];

export const avisosDeLugar = {
  rio: 'Aqui a margem alaga quando o rio enche.',
  fogo: 'Muito perto do fogo: uma fagulha pode queimar o capim.',
  longe: 'Longe demais: o grupo precisa ficar junto.',
  arvore: 'Há algo no caminho.',
  bom: 'Aqui dá para construir.'
};

// ---------- organização da jornada
export const missoes = {
  1: { disciplina: 'História', nome: 'O que o chão guarda', resumo: 'Vocês escavaram com cuidado e aprenderam a tratar ossos e pedras como fontes históricas.' },
  2: { disciplina: 'Geografia', nome: 'Ler a paisagem', resumo: 'Vocês observaram a paisagem, compararam com o mapa e escolheram um lugar para viver.' },
  3: { disciplina: 'Inclusão Digital', nome: 'A mensagem na pedra', resumo: 'Vocês leram uma imagem escrita em números e criaram o símbolo do seu povo, pixel por pixel.' }
};

// Os selos são as 20 dimensões do projeto. Esta jornada entrega três.
export const selos = {
  comunicacao: { numero: 12, nome: 'Comunicação', texto: 'O povo sabe ler e deixar mensagens.' },
  identidade: { numero: 1, nome: 'Identidade', texto: 'O povo tem nome, símbolo e região de partida.' },
  religiosidade: { numero: 11, nome: 'Religiosidade', texto: 'O povo tem um mito de origem.' }
};

export const jornadas = [
  ['Origem', 'De onde viemos e quem é o nosso povo?'],
  ['Nomadismo', 'Como viver bem sem morada fixa?'],
  ['Migrações', 'Por que partir e por onde seguir?'],
  ['Sedentarismo', 'Vale a pena ficar?'],
  ['Organização social', 'Quem decide, quem produz, quem ensina?'],
  ['Construção', 'Como tudo isso vira um lugar?'],
  ['Desafios', 'O que acontece quando tudo muda?'],
  ['Culminância', 'O que a nossa civilização ensina?']
];

// ---------- missão 2: observar a paisagem e ler o mapa
export const pistas = {
  rio: { nome: 'rio', texto: 'Rio: água para beber, peixes e animais por perto.' },
  arvores: { nome: 'árvores', texto: 'Acácias espalhadas: chove em parte do ano, e o resto é seco.' },
  montes: { nome: 'montes', texto: 'Montes ao longe: ajudam a se orientar no caminho.' },
  animais: { nome: 'animais', texto: 'Gazelas: onde há capim, há animais que comem capim.' }
};

export const textosMapa = {
  comparar: 'Qual região mais se parece com o que vocês viram da colina?',
  compararSobre: 'Desafio de Geografia: compare a paisagem com o mapa',
  partida: 'De qual região partiram os avós do seu povo?',
  partidaSobre: 'Escolha da dupla: aqui não há resposta errada',
  justificar: 'O que torna essa região um bom ponto de partida?',
  acerto: 'O Vale do Rift tem savanas, rios, lagos e montes. Vários fósseis humanos muito antigos foram encontrados lá.'
};

// "comparar" aparece quando a dupla escolhe a região errada na comparação.
// Em "motivos", "certa" segue a mesma regra das perguntas.
export const regioes = {
  rift: {
    nome: 'Vale do Rift', texto: 'Planaltos, lagos, vulcões e savanas com árvores espalhadas, no leste da África.',
    motivos: ['Tem lagos, rios e savanas com muitos animais', 'Fica na beira do mar Mediterrâneo', 'É coberto de gelo o ano todo'], certa: 0,
    explicacao: 'O Vale do Rift fica no leste da África. Lagos, rios e savanas oferecem água, frutos e caça.'
  },
  nilo: {
    nome: 'Vale do Nilo', texto: 'Faixa fértil que atravessa o deserto. As cheias renovavam o solo todos os anos.',
    comparar: 'No Nilo, o verde acompanha o rio, e logo depois começa o deserto. Da colina, vocês viram capim e árvores por toda parte.',
    motivos: ['Chove forte lá todos os dias', 'O rio garante água e terra fértil no meio do deserto', 'Não há rios por perto'], certa: 1,
    explicacao: 'O Nilo atravessa uma área muito seca. É o rio que traz água e deixa o solo fértil nas margens.'
  },
  saara: {
    nome: 'Saara verde', texto: 'Hoje é deserto, mas já teve períodos com lagos e pastagens. O mais recente foi entre cerca de 11 mil e 5 mil anos atrás.',
    comparar: 'Em alguns períodos, o Saara teve lagos e pastagens, mas hoje é deserto. Procurem uma região que hoje tenha savanas e montes.',
    motivos: ['O clima da Terra nunca mudou', 'Sempre foi um deserto sem vida', 'Em períodos úmidos, teve lagos, capim e animais'], certa: 2,
    explicacao: 'O clima muda ao longo do tempo. Nos períodos úmidos, o Saara teve lagos e pastagens. Quando secou, muitos grupos precisaram partir.'
  },
  costa: {
    nome: 'Costa sul', texto: 'Mar, cavernas e mariscos. Na caverna de Blombos há gravuras em ocre com mais de 70 mil anos.',
    comparar: 'Na costa sul, vocês veriam o mar. Da colina, aparecem o rio, o capim e os montes.',
    motivos: ['As cavernas dão abrigo, e o mar oferece alimento', 'É uma floresta fechada, sem saída para o mar', 'Fica no centro do deserto do Saara'], certa: 0,
    explicacao: 'No litoral sul da África, as cavernas serviam de abrigo, e o mar oferecia peixes e mariscos.'
  }
};

// ---------- missão 3: imagem e código
// Cada linha é uma fileira do desenho: 1 é quadradinho pintado, 0 é vazio.
export const mensagem = {
  desenho: ['0001000', '0011100', '0011100', '0111110', '0111110', '0111110', '0011100'],
  titulo: 'É uma gota: há água por perto!',
  texto: 'Cada quadradinho é um pixel. O computador guarda imagens assim: transforma cada pixel em números. Vocês acabaram de fazer o caminho contrário, dos números para a imagem.'
};
export const tintas = [['Apagar', null], ['Ocre vermelho', '#a5341a'], ['Ocre amarelo', '#dd9a2e'], ['Carvão', '#2b1c18'], ['Argila branca', '#f5ead4']];
export const perguntasDigital = [
  {
    pergunta: 'Um celular mostra uma foto formada por milhões de pixels. O que é um pixel?',
    opcoes: ['Um tipo de câmera', 'Um pontinho da imagem, com a sua cor', 'O nome de um aplicativo'],
    certa: 1,
    explicacao: 'Pixel é o menor ponto de uma imagem digital. Cada um guarda números que dizem qual é a sua cor.'
  },
  {
    pergunta: 'Vocês querem usar no trabalho um desenho que encontraram na internet. O que devem fazer?',
    opcoes: ['Ver se o uso é permitido e escrever quem é o autor', 'Dizer que foram vocês que desenharam', 'Recortar o nome do autor para ninguém ver'],
    certa: 0,
    explicacao: 'Todo desenho tem autor. Antes de usar, é preciso ver se ele permite e sempre dar o crédito.'
  },
  {
    pergunta: 'Na fileira 0 1 1 1 0, quantos quadradinhos estão pintados?',
    opcoes: ['Cinco', 'Dois', 'Três'],
    certa: 2,
    explicacao: 'Cada número 1 é um quadradinho pintado, e cada 0 é um vazio. Nessa fileira, há três números 1.'
  },
  {
    pergunta: 'A dupla vizinha criou um símbolo de que vocês gostaram muito. Qual é a melhor atitude?',
    opcoes: ['Copiar sem contar para ninguém', 'Elogiar, conversar com a dupla e criar o próprio símbolo', 'Apagar o desenho deles'],
    certa: 1,
    explicacao: 'Dá para se inspirar no trabalho dos outros com respeito: conversando, pedindo permissão e dando crédito.'
  }
];

// ---------- fechamento: o mito de origem
export const mito = [
  { pergunta: 'De onde veio o nosso povo?', partes: [
    ['Do fundo do rio', 'Dizem que o nosso povo nasceu do fundo do rio, quando a água ainda não tinha caminho.'],
    ['Da sombra de uma acácia', 'Dizem que o nosso povo nasceu da sombra da primeira acácia, quando o sol queimava toda a terra.'],
    ['Da primeira chuva', 'Dizem que o nosso povo caiu do céu com a primeira chuva, junto com as sementes.']] },
  { pergunta: 'Quem guiou os primeiros passos?', guia: true, partes: [
    ['Uma girafa', 'Uma girafa enxergou longe e escolheu o caminho.', 'girafa'],
    ['Uma garça', 'Uma garça voou na frente e mostrou o caminho.', 'garca'],
    ['Uma tartaruga', 'Uma tartaruga foi na frente, sem pressa e sem se perder.', 'tartaruga']] },
  { pergunta: 'O que esse guia ensinou?', partes: [
    ['A cuidar do fogo', 'Ela ensinou que o fogo é de todos e não pode se apagar.'],
    ['A ouvir os mais velhos', 'Ela ensinou a ouvir os mais velhos antes de cada partida.'],
    ['A repartir o alimento', 'Ela ensinou a repartir o alimento, mesmo quando há pouco.']] }
];
export const perguntasMito = [
  {
    pergunta: 'O fóssil e o mito falam da origem. Qual é a diferença entre os dois?',
    opcoes: ['Não há diferença: os dois são provas científicas', 'O fóssil é uma evidência que a ciência estuda; o mito mostra as crenças de um povo', 'O mito não serve para nada, porque ninguém o escreveu'],
    certa: 1,
    explicacao: 'A ciência investiga evidências, como os fósseis. O mito expressa crenças e valores. Os dois ajudam a conhecer os povos, cada um do seu jeito.'
  },
  {
    pergunta: 'O que um mito de origem pode revelar sobre um povo?',
    opcoes: ['A data exata em que o povo surgiu', 'O número de pessoas do grupo', 'O que esse povo valoriza e em que acredita'],
    certa: 2,
    explicacao: 'O mito não serve para medir datas. Ele mostra valores, medos, crenças e a relação do povo com a natureza.'
  }
];
