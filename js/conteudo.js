// TEXTOS E PERGUNTAS DO JOGO
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
// Quem pergunta é sempre o ancião. "dica" é o que ele diz quando a dupla pede uma pista.

export const abertura = [
  'África, há cerca de 300 mil anos.',
  'Choveu a noite inteira. O fogo resistiu.'
];

// {povo} é trocado pelo nome que a dupla escolher.
export const falas = {
  anciao1: [
    'Você acordou. Que bom. Chegue mais perto do fogo.',
    'A chuva levou o nosso abrigo, mas estamos todos aqui. Isso é o que importa.',
    'Eu guardo os saberes do grupo. Cada conta deste colar é uma coisa que alguém aprendeu.',
    'Outros grupos perguntam quem somos. Ainda não temos um nome. Qual deve ser?'
  ],
  anciao2: [
    '{povo}. É um bom nome. Vamos levá-lo por onde andarmos.',
    'A água abriu a margem do rio, e apareceu uma coisa estranha na terra: ossos duros como pedra.',
    'Vá até lá, olhe com cuidado e volte para me contar. O chão guarda histórias.'
  ],
  // antes de cada rodada de perguntas
  conta1: [
    'Deixe-me ver. Ossos que viraram pedra, e uma pedra que alguém trabalhou.',
    'Quero saber o que você entendeu. Para cada resposta certa, uma conta para o seu colar.'
  ],
  conta2: [
    'Então, lá do alto, você viu o rio, as acácias, os montes e os animais.',
    'Nos meus sonhos, voo como as garças e enxergo a terra inteira. Vou riscá-la aqui no chão.'
  ],
  conta3: [
    'Que símbolo bonito! Agora, qualquer um saberá quem vive aqui.',
    'Às vezes, sonho com gente de um tempo muito distante, que carrega pedras de luz cheias de desenhos.',
    'Acho que o que você aprendeu na pedra também serve para elas. Vamos ver.'
  ],
  olhar: [
    'Você já sabe escavar, ler a terra e ler a pedra. Falta treinar o olhar.',
    'Há sete detalhes neste lugar que contam como nós vivemos. Uma luz vai mostrar cada um deles.',
    'Siga a luz, chegue perto e observe. Depois do sétimo, volte aqui: a noite vai fechar esta jornada.'
  ],
  // o que ele diz logo depois de cada resposta
  acertou: ['Isso mesmo!', 'Muito bem!', 'Você escuta com atenção.', 'Uma conta para o seu colar!'],
  errou: ['Ainda não.', 'Pense comigo mais uma vez.', 'Não foi desta vez.'],
  aposColher: 'Já há material para o abrigo. Escolha bem o lugar.',
  porque: 'Antes de descansar, me diga: por que você escolheu aquele lugar?',
  simbolo: [
    'Bom abrigo! Agora, repare naquela pedra grande, perto do acampamento.',
    'Alguém passou por aqui e deixou uma mensagem nela. Eu já não enxergo bem para ler.',
    'Descubra o que ela diz. Depois, pinte o nosso símbolo ali e volte para me contar.'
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
    olhar: 'Procure a luz no chão e vá até ela. A seta mostra o caminho.',
    fim: 'Esta jornada terminou. Descanse. Amanhã, a caminhada começa cedo.'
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
    pergunta: 'Você achou os ossos em uma camada funda do solo. O que isso costuma indicar?',
    opcoes: ['Que são mais antigos do que os objetos das camadas de cima', 'Que alguém os perdeu ontem', 'Que são mais novos do que os objetos das camadas de cima'],
    certa: 0,
    dica: 'Pense nas folhas que caem perto do abrigo. As primeiras a cair ficam embaixo ou em cima?',
    explicacao: 'O solo se acumula em camadas. Quando elas não foram reviradas, as mais fundas costumam ser as mais antigas.'
  },
  {
    pergunta: 'Ao lado dos ossos havia uma pedra lascada nos dois lados. O que ela revela?',
    opcoes: ['Que caiu um raio naquele lugar', 'Que alguém fabricou uma ferramenta', 'Que ali existia uma cidade'],
    certa: 1,
    dica: 'Olhe a pedra na sua mão. O vento e a chuva fariam um corte tão certinho dos dois lados?',
    explicacao: 'Lascas tiradas de propósito, dos dois lados, mostram trabalho humano. Objetos assim são fontes históricas, mesmo sem nenhuma palavra escrita.'
  },
  {
    pergunta: 'Sonhei com pessoas do futuro que estudam ossos. Elas dizem que a nossa espécie surgiu na África. Por quê?',
    opcoes: ['Porque a África é o maior continente', 'Porque um livro antigo conta essa história', 'Porque lá estão os fósseis mais antigos de Homo sapiens'],
    certa: 2,
    dica: 'Quem estuda o passado procura provas, como a que você achou na margem do rio.',
    explicacao: 'Os fósseis mais antigos conhecidos da nossa espécie têm cerca de 300 mil anos e foram achados em Jebel Irhoud, no Marrocos. Estudos genéticos também apontam para a África.'
  },
  {
    pergunta: 'Nós não escrevemos nada. Como alguém poderá nos conhecer daqui a muito tempo?',
    opcoes: ['Não haverá como saber nada sobre nós', 'Estudando ossos, ferramentas, pinturas e restos de fogueiras', 'Só pelos filmes'],
    certa: 1,
    dica: 'Olhe em volta. O que vai sobrar deste acampamento quando formos embora?',
    explicacao: 'Tudo o que as pessoas deixaram pode ser fonte histórica: objetos, ossos, pinturas, restos de comida e até marcas no chão.'
  },
  {
    pergunta: 'Você limpou a terra devagar, sem arrancar nada. Por que esse cuidado é importante?',
    opcoes: ['Para não danificar o achado nem perder pistas sobre a posição dele', 'Para que o achado fique brilhando', 'Porque é proibido usar as mãos'],
    certa: 0,
    dica: 'Se eu tirar um osso do lugar, ainda vou saber ao lado do que ele estava?',
    explicacao: 'A posição de cada objeto também é uma informação. Se tudo for arrancado às pressas, essa pista se perde para sempre.'
  }
];

// Etapa 4: os sete detalhes que a dupla observa, um de cada vez, seguindo a luz.
// "alvo" completa as frases "Observar..." e "Siga a luz até...".
export const observar = {
  fogo: { alvo: 'a fogueira', nome: 'Fogueira', ver: 'As pedras em volta seguram o calor e impedem o fogo de se espalhar pelo capim.', saber: 'Restos de fogueiras com centenas de milhares de anos já foram achados na África e em outras regiões.' },
  ovos: { alvo: 'os ovos de avestruz', nome: 'Ovos de avestruz', ver: 'As cascas estão furadas em cima e tampadas com couro. Dentro delas há água.', saber: 'Na África do Sul, foram achadas cascas gravadas há cerca de 60 mil anos, que podem ter guardado água. No jogo, adiantamos essa história.' },
  oficina: { alvo: 'a oficina de pedra', nome: 'Oficina de pedra', ver: 'Há lascas espalhadas em volta de uma pedra maior. Alguém trabalhou aqui ontem.', saber: 'Uma pedra batia na outra até soltar lascas. Pelas lascas que sobram, os arqueólogos descobrem como a ferramenta foi feita.' },
  varal: { alvo: 'o varal de carne', nome: 'Varal de carne', ver: 'As tiras são finas e estão penduradas ao sol e ao vento.', saber: 'Carne seca demora mais para estragar. Muitos povos ainda conservam alimentos assim.' },
  cupinzeiro: { alvo: 'o cupinzeiro', nome: 'Cupinzeiro', ver: 'Parece uma pedra, mas é uma construção de terra, dura e cheia de túneis.', saber: 'Insetos bem pequenos trabalham juntos para erguer essas torres. Na savana africana, algumas passam de cinco metros.' },
  baoba: { alvo: 'o baobá', nome: 'Baobá', ver: 'O tronco é tão largo que o grupo inteiro precisaria dar as mãos para abraçá-lo.', saber: 'O baobá guarda muita água no tronco e resiste à seca. Alguns viveram mais de mil anos.' },
  pegadas: { alvo: 'as pegadas', nome: 'Pegadas', ver: 'São marcas de casco dividido em dois, como o das gazelas. Todas vão na direção do rio.', saber: 'Ler pegadas é ler o território: elas contam que animal passou, para onde foi e onde há água.' }
};

export const cartas = {
  fossil: { nome: 'Crânio fossilizado', texto: 'Com o passar de milhares de anos, minerais podem ocupar o lugar do osso, que endurece como pedra. É assim que se forma um fóssil.' },
  biface: { nome: 'Pedra lascada', texto: 'Uma ferramenta talhada nos dois lados, chamada biface. Servia para cortar carne, madeira e peles. Foi usada por mais de um milhão de anos.' },
  abrigo: { nome: 'Abrigo de galhos', texto: 'Uma construção leve, feita com o que existe por perto. Um povo nômade pode deixá-la para trás e erguer outra no próximo acampamento.' },
  ocre: { nome: 'Ocre', texto: 'Terra colorida, rica em ferro, usada como tinta. As gravuras em ocre da caverna de Blombos, na África do Sul, têm mais de 70 mil anos. No jogo, adiantamos um pouco essa história.' },
  mito: { nome: 'Mito de origem', texto: 'Uma história que um povo conta para explicar de onde veio e o que considera importante. Cada povo tem a sua, e todas merecem respeito.' }
};

export const porques = [
  { id: 'agua', texto: 'Está perto da água, mas fora da parte que alaga.', sim: 'Boa leitura do terreno. Água por perto facilita a vida, e a distância protege da cheia.', nao: 'O rio está longe do abrigo. Pense em outro motivo.' },
  { id: 'alto', texto: 'O terreno é mais alto, e de lá se vê longe.', sim: 'Isso mesmo. Do alto, é possível avistar animais, água e outros grupos.', nao: 'Aquele ponto não é mais alto do que o restante do acampamento. Pense em outro motivo.' },
  { id: 'fogo', texto: 'Está perto do fogo, que aquece e afasta os animais.', sim: 'Certo. O fogo dava calor, luz e proteção, e reunia o grupo.', nao: 'A fogueira ficou distante do abrigo. Pense em outro motivo.' },
  { id: 'espaco', texto: 'Fica afastado da fogueira, com espaço para o grupo se espalhar.', sim: 'Faz sentido. O grupo pode crescer, e as fagulhas não alcançam o capim.', nao: 'O abrigo ficou bem junto da fogueira. Pense em outro motivo.' }
];

export const dicaPorque = 'Lembre-se do que há em volta do abrigo: o rio, o fogo, a altura do terreno e o espaço livre.';

export const avisosDeLugar = {
  rio: 'Aqui a margem alaga quando o rio enche.',
  fogo: 'Muito perto do fogo: uma fagulha pode queimar o capim.',
  longe: 'Longe demais: o grupo precisa ficar junto.',
  arvore: 'Há algo no caminho.',
  bom: 'Aqui dá para construir.'
};

// ---------- organização da jornada
// Os cinco passos da jornada, sempre visíveis para a dupla. Toque no objetivo, no alto da tela, para ver a lista.
export const etapasDaJornada = [
  ['O que o chão guarda', 'História: escavar a margem do rio'],
  ['Ler a paisagem', 'Geografia: subir a colina, ler o mapa e erguer o abrigo'],
  ['A mensagem na pedra', 'Inclusão Digital: decifrar a pedra e criar o símbolo'],
  ['Olhar atento', 'Observar sete detalhes do lugar'],
  ['A noite do mito', 'Contar a origem do povo e fechar a ficha']
];

export const missoes = {
  1: { disciplina: 'História', nome: 'O que o chão guarda', resumo: 'Vocês escavaram com cuidado e aprenderam a tratar ossos e pedras como fontes históricas.' },
  2: { disciplina: 'Geografia', nome: 'Ler a paisagem', resumo: 'Vocês observaram a paisagem, compararam com o mapa e escolheram um lugar para viver.' },
  3: { disciplina: 'Inclusão Digital', nome: 'A mensagem na pedra', resumo: 'Vocês leram uma imagem escrita em números e criaram o símbolo do seu povo, pixel por pixel.' },
  4: { disciplina: 'Observação', nome: 'Olhar atento', resumo: 'Vocês observaram os sete detalhes do lugar. Olhar com calma é o primeiro passo. Na Jornada 2, vocês vão perguntar como e por que as marcas da paisagem surgiram.' },
  5: { disciplina: 'Encerramento', nome: 'A noite do mito' }
};

// Os selos são as 20 dimensões do projeto. A Jornada 1 entrega três, a Jornada 2, quatro, a Jornada 3, dois, a Jornada 4, três, a Jornada 5, cinco, e a Jornada 6, dois.
export const selos = {
  comunicacao: { numero: 12, nome: 'Comunicação', texto: 'O povo sabe ler e deixar mensagens.' },
  identidade: { numero: 1, nome: 'Identidade', texto: 'O povo tem nome, símbolo e região de partida.' },
  religiosidade: { numero: 11, nome: 'Religiosidade', texto: 'O povo tem um mito de origem.' },
  alimentacao: { numero: 7, nome: 'Alimentação', texto: 'O povo sabe coletar, pescar e conservar o alimento.' },
  tecnologia: { numero: 9, nome: 'Tecnologia', texto: 'O povo domina o fogo e faz as próprias ferramentas.' },
  cultura: { numero: 10, nome: 'Cultura', texto: 'O povo tem uma expressão artística.' },
  saude: { numero: 15, nome: 'Saúde', texto: 'O povo usa plantas e conhece os riscos de cada estação.' },
  populacao: { numero: 3, nome: 'População', texto: 'O povo sabe quantas pessoas partem e por quê.' },
  relacoes: { numero: 18, nome: 'Relações externas', texto: 'O povo sabe conviver e trocar com outros grupos.' },
  territorio: { numero: 2, nome: 'Território', texto: 'O povo escolheu onde ficar e sabe explicar por quê.' },
  moradia: { numero: 8, nome: 'Moradia', texto: 'O povo constrói com o que o lugar oferece e organiza o espaço.' },
  ambiente: { numero: 16, nome: 'Meio ambiente', texto: 'O povo combinou como cuidar da água, do solo e da mata.' },
  politica: { numero: 4, nome: 'Organização política', texto: 'O povo sabe quem decide e qual é o limite desse poder.' },
  social: { numero: 5, nome: 'Organização social', texto: 'O povo dividiu os trabalhos e deu um lugar a cada um.' },
  economia: { numero: 6, nome: 'Economia', texto: 'O povo reparte a colheita, guarda uma reserva e troca o que falta.' },
  educacao: { numero: 13, nome: 'Educação', texto: 'O povo sabe como passar adiante o que aprendeu.' },
  normas: { numero: 14, nome: 'Normas de convivência', texto: 'O povo criou combinados para resolver conflitos.' },
  infraestrutura: { numero: 17, nome: 'Infraestrutura', texto: 'O povo abriu um caminho, trouxe água limpa e construiu um celeiro seguro.' },
  defesa: { numero: 19, nome: 'Defesa e segurança', texto: 'O povo protege as casas e os alimentos e recebe quem chega com cuidado.' },
  transformacoes: { numero: 20, nome: 'Transformações históricas', texto: 'O povo enfrentou um desafio, decidiu e viu o que mudou e o que permaneceu ao longo do tempo.' }
};

export const jornadas = [
  ['Origem', 'De onde viemos e quem é o nosso povo?'],
  ['Nomadismo', 'Como viver bem sem morada fixa?'],
  ['Migrações', 'Por que partir e por onde seguir?'],
  ['Sedentarismo', 'Vale a pena ficar?'],
  ['Organização social', 'Quem decide, quem produz, quem ensina?'],
  ['Construção digital', 'Como tudo isso vira um lugar?'],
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
  comparar: 'Qual região mais se parece com o que você viu da colina?',
  compararSobre: 'O ancião riscou a terra no chão e pergunta:',
  partida: 'De qual região partiram os avós do nosso povo?',
  partidaSobre: 'Escolha da dupla: aqui não há resposta errada',
  justificar: 'Os nossos avós vieram de lá. O que torna essa região um bom ponto de partida?',
  justificarDica: 'Pense na água, no alimento e no abrigo que a região oferece.',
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
    comparar: 'No Nilo, o verde acompanha o rio, e logo depois começa o deserto. Da colina, você viu capim e árvores por toda parte.',
    motivos: ['Chove forte lá todos os dias', 'O rio garante água e terra fértil no meio do deserto', 'Não há rios por perto'], certa: 1,
    explicacao: 'O Nilo atravessa uma área muito seca. É o rio que traz água e deixa o solo fértil nas margens.'
  },
  saara: {
    nome: 'Saara verde', texto: 'Hoje é deserto, mas já teve períodos com lagos e pastagens. O mais recente foi entre cerca de 11 mil e 5 mil anos atrás.',
    comparar: 'Em alguns períodos, o Saara teve lagos e pastagens, mas hoje é deserto. Procure uma região que hoje tenha savanas e montes.',
    motivos: ['O clima da Terra nunca mudou', 'Sempre foi um deserto sem vida', 'Em períodos úmidos, teve lagos, capim e animais'], certa: 2,
    explicacao: 'O clima muda ao longo do tempo. Nos períodos úmidos, o Saara teve lagos e pastagens. Quando secou, muitos grupos precisaram partir.'
  },
  costa: {
    nome: 'Costa sul', texto: 'Mar, cavernas e mariscos. Na caverna de Blombos há gravuras em ocre com mais de 70 mil anos.',
    comparar: 'Na costa sul, você veria o mar. Da colina, aparecem o rio, o capim e os montes.',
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
    pergunta: 'Nas pedras de luz do meu sonho, cada imagem é feita de milhões de pixels. O que é um pixel?',
    opcoes: ['Um tipo de câmera', 'Um pontinho da imagem, com a sua cor', 'O nome de um aplicativo'],
    certa: 1,
    dica: 'Lembre-se dos quadradinhos que você pintou na pedra, um por um.',
    explicacao: 'Pixel é o menor ponto de uma imagem digital. Cada um guarda números que dizem qual é a sua cor.'
  },
  {
    pergunta: 'Se você encontrar na internet um desenho feito por outra pessoa e quiser usá-lo, o que deve fazer?',
    opcoes: ['Ver se o uso é permitido e escrever quem é o autor', 'Dizer que foi você que desenhou', 'Recortar o nome do autor para ninguém ver'],
    certa: 0,
    dica: 'Imagine que outro grupo use o nosso símbolo. O que você gostaria que ele fizesse antes?',
    explicacao: 'Todo desenho tem autor. Antes de usar, é preciso ver se ele permite e sempre dar o crédito.'
  },
  {
    pergunta: 'Na fileira 0 1 1 1 0, quantos quadradinhos estão pintados?',
    opcoes: ['Cinco', 'Dois', 'Três'],
    certa: 2,
    dica: 'O 1 é pintado, e o 0 é vazio. Conte só os pintados.',
    explicacao: 'Cada número 1 é um quadradinho pintado, e cada 0 é um vazio. Nessa fileira, há três números 1.'
  },
  {
    pergunta: 'O grupo vizinho criou um símbolo de que você gostou muito. Qual é a melhor atitude?',
    opcoes: ['Copiar sem contar para ninguém', 'Elogiar, conversar com o grupo e criar o próprio símbolo', 'Apagar o desenho deles'],
    certa: 1,
    dica: 'Pense em como manter a amizade com eles e, ao mesmo tempo, ter um símbolo só nosso.',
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
    pergunta: 'Os ossos do rio e a história que você contou falam da nossa origem. Qual é a diferença entre eles?',
    dica: 'Um deles pode ser medido e estudado. O outro mostra aquilo em que acreditamos.',
    opcoes: ['Não há diferença: os dois são provas científicas', 'Os ossos são evidências que a ciência estuda; o mito mostra as crenças de um povo', 'O mito não serve para nada, porque ninguém o escreveu'],
    certa: 1,
    explicacao: 'A ciência investiga evidências, como os fósseis. O mito expressa crenças e valores. Os dois ajudam a conhecer os povos, cada um do seu jeito.'
  },
  {
    pergunta: 'O que um mito de origem pode revelar sobre um povo?',
    dica: 'Lembre-se do que o guia ensinou na sua história.',
    opcoes: ['A data exata em que o povo surgiu', 'O número de pessoas do grupo', 'O que esse povo valoriza e em que acredita'],
    certa: 2,
    explicacao: 'O mito não serve para medir datas. Ele mostra valores, medos, crenças e a relação do povo com a natureza.'
  }
];
