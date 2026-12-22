// TEXTOS E PERGUNTAS DA JORNADA 2: NOMADISMO
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
// {povo} é trocado pelo nome do povo da dupla.
//
// A ideia que atravessa a jornada é a de paisagem em Milton Santos: olhar não basta.
// Diante de cada marca, a dupla passa por três passos: ver (tocar em três pistas), como foi feita e por que está ali.
// Entre o "como" e o "por quê", a memória do lugar mostra as pessoas que fizeram a marca.

export const etapas2 = [
  ['Ler as marcas', 'Geografia: ver, perguntar como e perguntar por quê'],
  ['Viver do que a terra dá', 'História: coleta, pesca, caça e fogo'],
  ['Seca e chuva', 'Geografia: montar o quadro das duas estações'],
  ['O acampamento virtual', 'Inclusão Digital: montar a cena e escrever as legendas'],
  ['As marcas que ficam', 'Partir e olhar para trás']
];

export const missoes2 = {
  1: { disciplina: 'Geografia', nome: 'Ler as marcas', resumo: 'Vocês não só olharam: perguntaram como e por que cada marca surgiu. Esse é o olhar geográfico.' },
  2: { disciplina: 'História', nome: 'Viver do que a terra dá', resumo: 'Vocês coletaram, pescaram, seguiram um rastro e acenderam o fogo. Viver sem morada fixa exige muito conhecimento.' },
  3: { disciplina: 'Geografia', nome: 'Seca e chuva', resumo: 'Vocês compararam o mesmo lugar em duas estações e montaram o quadro de recursos do povo.' },
  4: { disciplina: 'Inclusão Digital', nome: 'O acampamento virtual', resumo: 'Vocês montaram uma cena digital e escreveram legendas que explicam, em vez de só dar nome às coisas.' },
  5: { disciplina: 'Encerramento', nome: 'As marcas que ficam' }
};

export const abertura2 = ['Quatro dias de caminhada depois.', 'O rio da terra antiga secou. O grupo seguiu os animais.'];

export const falas2 = {
  semNome: ['Você caminhou bem. Antes de tudo, me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    '{povo} chegou a uma terra nova. Mas repare: outro grupo viveu aqui antes de nós e deixou marcas.',
    'Olhar para elas é só o começo. Quero que você compreenda o que existe por trás do que vê.',
    'Diante de cada marca, pergunte duas coisas: como ela foi feita? Por que está aqui?',
    'São três marcas, e a luz mostra o caminho. Depois, volte e me conte.'
  ],
  conta1: [
    'Você não viu só cinza, chão pisado e conchas. Viu pessoas, trabalho e tempo.',
    'Também sonho com paisagens de um futuro distante. Elas guardam marcas, como estas.',
    'Olhe comigo. Em cada sonho, descubra o que existe por trás das formas.'
  ],
  viver: [
    'Este lugar é bom. Vamos ficar até a chuva voltar.',
    'Quem vive andando carrega poucas coisas nas mãos e muitas na cabeça.',
    'Mostre que você sabe viver do que a terra dá: colha, pesque, leia um rastro e acenda o nosso fogo.'
  ],
  conta2: ['O fogo está aceso, e há comida para todos. Sente-se um pouco.', 'Agora me diga o que você aprendeu sobre o nosso modo de viver.'],
  estacoes: ['Você conheceu este lugar na seca. Mas ele não é sempre assim.', 'Olhe para o rio e lembre comigo da estação das chuvas.'],
  depoisDaChuva: ['É o mesmo lugar, mas a paisagem é outra. Quem vive andando precisa saber onde estar e quando.', 'Vamos montar um quadro com as duas estações, para ninguém do grupo esquecer.'],
  mao: [
    'Lembra das pedras de luz dos meus sonhos? Elas guardam imagens. Quero que guardem o nosso acampamento.',
    'Primeiro, vá até a rocha pintada, onde o outro grupo deixou as mãos. Deixe a sua também.'
  ],
  montar: ['Agora, monte o nosso acampamento. Cada coisa tem um lugar, e cada lugar tem um motivo.'],
  conta3: ['Que beleza! Quem olhar esta imagem vai ver o acampamento e compreender como vivemos.', 'No tempo das pedras de luz, muita gente vai procurar imagens e usar imagens dos outros. Isso pede cuidado.'],
  partida: [
    'As primeiras nuvens chegaram. Está na hora de seguir para um terreno mais alto.',
    'Levamos o que cabe nas mãos e o que cabe na memória. O resto volta para a terra.',
    'Antes de ir, olhe para trás. Agora, as marcas na paisagem são nossas.'
  ],
  restos: ['Veja o que fica: cinzas, buracos das estacas, lascas de pedra e um caminho no chão. Quem chegar depois vai perguntar como e por quê.'],
  fim: [
    'Guarde isso, {povo}: em qualquer tempo, a paisagem conta muito a quem sabe perguntar.',
    'Há vários caminhos à nossa frente: o vale, o deserto, o mar. Todos têm riscos.',
    'Amanhã, vamos decidir para onde seguir.'
  ],
  dicas: {
    marcas: 'Procure a luz e vá até ela. Diante da marca, pergunte como e por quê.',
    colher: 'Frutos ficam nos arbustos. Raízes, embaixo da terra. A seta mostra o mais próximo.',
    pescar: 'Os peixes ficam na parte rasa do rio. A seta mostra o lugar.',
    rastro: 'O nosso caçador está perto dos rastros, depois da rocha pintada. Fale com ele.',
    seguir: 'Siga a luz ao longo dos rastros, sempre para o norte. Em cada parada há um sinal para ler.',
    acender: 'A lenha está no centro do acampamento. Falta o fogo.',
    mao: 'A rocha pintada fica do lado esquerdo do acampamento.',
    fim: 'Esta jornada terminou. Descanse. Amanhã, vamos escolher o caminho.'
  },
  outros: {
    'Mulher do grupo': 'Quando caminho, vou guardando na memória onde há fruta, sombra e água.',
    'Menina': 'As mãos na rocha são de quem? Uma delas é do tamanho da minha!',
    'Menino': 'Eu sei carregar o fogo! A gente leva a brasa bem protegida até o próximo lugar.',
    'Caçador': 'Um rastro é uma história: conta quem passou, quando passou e para onde foi.',
    'Mãe': 'Conheço as plantas que aliviam a dor e as que fazem mal. Minha mãe me ensinou.'
  }
};

// ---------- etapa 1: as três marcas da paisagem
export const passosDoOlhar = ['Ver', 'Como?', 'Por quê?'];
export const marcas = {
  fogueira: {
    alvo: 'a fogueira antiga', nome: 'Fogueira antiga',
    ver: 'Pedras escurecidas, em círculo, com várias camadas de cinza, umas sobre as outras.',
    pistas: { camadas: ['Camadas de cinza', 'Há cinza clara, cinza escura e carvão, em várias camadas.'], pedras: ['Pedras escurecidas', 'As pedras estão pretas só do lado de dentro.'], osso: ['Osso no meio da cinza', 'É o osso de um animal pequeno. Está queimado nas pontas.'] },
    lembranca: ['Uma noite, um fogo. Outra noite, outro fogo. A cinza de um ficou por cima da cinza do outro.', 'Mudavam as pessoas, mas o lugar era o mesmo. Cada camada é um pedaço do tempo.'],
    como: {
      pergunta: 'Como essa marca foi feita?',
      opcoes: ['Com muitos fogos acesos no mesmo lugar', 'Com um raio que caiu uma única vez', 'Com pedras que a cheia do rio trouxe'], certa: 0,
      dica: 'Repare nas camadas de cinza. Um fogo só deixaria tantas?',
      explicacao: 'Cada fogo deixou a sua camada. Se há várias, as pessoas voltaram aqui muitas vezes.'
    },
    porque: {
      pergunta: 'Por que voltavam sempre para cá?',
      opcoes: ['Porque era proibido acender fogo em outro lugar', 'Porque aqui há água, lenha e alimento por perto', 'Porque não conheciam nenhum outro lugar'], certa: 1,
      dica: 'Olhe em volta. Do que um grupo precisa para passar alguns dias?',
      explicacao: 'O lugar oferecia o que o grupo precisava. A escolha de parar aqui tinha motivos.'
    }
  },
  trilha: {
    alvo: 'o caminho batido', nome: 'Caminho batido',
    ver: 'Uma faixa de chão duro, sem capim, que liga a fogueira antiga ao rio.',
    pistas: { pes: ['Marcas de pés', 'Há pegadas de gente grande e de gente pequena.'], chao: ['Chão duro', 'A terra está lisa e firme, como se tivesse sido apertada.'], capim: ['Capim só dos lados', 'O capim cresce dos dois lados, mas não no meio.'] },
    lembranca: ['Um dia, alguém passou por aqui. No outro dia, passaram mais dois. Depois, todos.', 'Ninguém planejou este caminho. Ele surgiu porque as pessoas precisavam dele.'],
    como: {
      pergunta: 'Como essa marca foi feita?',
      opcoes: ['Com o vento, que soprou em linha reta', 'Com uma máquina que abriu o chão', 'Com muitos pés passando pelo mesmo caminho'], certa: 2,
      dica: 'O que acontece com a grama quando todo mundo corta caminho pelo mesmo canto?',
      explicacao: 'De tanto ser pisado, o chão endureceu, e o capim parou de crescer. Até caminhar transforma a paisagem.'
    },
    porque: {
      pergunta: 'Por que o caminho vai até o rio?',
      opcoes: ['Porque todos os dias alguém buscava água e alimento', 'Porque o rio empurrou o caminho para lá', 'Porque a linha enfeitava o lugar'], certa: 0,
      dica: 'Quantas vezes por dia você precisa de água?',
      explicacao: 'O caminho mostra uma necessidade do grupo. Trilhas e estradas costumam ligar as pessoas ao que elas buscam.'
    }
  },
  conchas: {
    alvo: 'o monte de conchas', nome: 'Monte de conchas',
    ver: 'Um monte de conchas quebradas, com espinhas de peixe no meio, perto da água.',
    pistas: { conchas: ['Conchas abertas', 'São centenas, quase todas abertas ou quebradas.'], espinhas: ['Espinhas de peixe', 'Há espinhas inteiras entre as conchas, sem a carne.'], rio: ['Água logo ali', 'O rio fica a poucos passos do monte.'] },
    lembranca: ['Hoje, cinco conchas. Amanhã, mais dez. O grupo comia aqui e deixava as sobras no mesmo canto.', 'Ninguém quis construir um monte. Mas o costume de muita gente mudou a paisagem.'],
    como: {
      pergunta: 'Como essa marca foi feita?',
      opcoes: ['Com uma chuva que trouxe conchas', 'Com restos de muitas refeições, deixados no mesmo lugar', 'Com conchas vivas que subiram o barranco'], certa: 1,
      dica: 'O que sobra depois de comer um peixe ou um marisco?',
      explicacao: 'São sobras de comida. No litoral do Brasil, povos antigos ergueram montes de conchas muito maiores, chamados sambaquis.'
    },
    porque: {
      pergunta: 'Por que esse monte importa para quem estuda o passado?',
      opcoes: ['Porque mostra o que o grupo comia e que ele sabia pescar', 'Porque conchas quebradas valem muito dinheiro', 'Porque prova que ali existia uma cidade'], certa: 0,
      dica: 'Se alguém olhasse o lixo da sua casa, o que descobriria sobre a sua família?',
      explicacao: 'Até o que se joga fora é marca da história. As sobras contam como as pessoas viviam.'
    }
  }
};

// os sonhos do ancião: paisagens de outro tempo, com o que existe por trás das formas
export const perguntaPaisagem = 'O que esta paisagem ajuda a compreender?';
export const leituras = ['Uma época da história', 'Transformações na economia', 'Desigualdades sociais'];
export const paisagens = [
  { id: 'casarao', nome: 'Uma construção antiga', certa: 0, ver: 'Casarões de paredes grossas, com janelas e portas iguais. Ao fundo, a torre de uma igreja.',
    dica: 'Hoje se constrói assim? De que tempo seriam essas paredes?',
    explicacao: 'A construção revela como se vivia em outra época. O olhar geográfico pergunta mais: quem mandou construir, quem trabalhou na obra e quem já vivia ali antes?',
    antes: 'No sonho, antes havia uma aldeia indígena. Os casarões vieram com a colonização, e muita gente escravizada trabalhou nas obras.' },
  { id: 'estrada', nome: 'Uma estrada', certa: 1, ver: 'Uma estrada larga corta o morro. Caminhões carregados passam, e há um posto na beira.',
    dica: 'O que vai dentro dos caminhões? Para onde estão levando?',
    explicacao: 'A estrada mostra mudanças na produção e no comércio. O olhar geográfico pergunta mais: o que ela leva e traz, quem ganhou com ela e o que existia ali antes?',
    antes: 'Antes, havia mata e uma trilha de terra. A estrada encurtou viagens e levou mercadorias para longe, mas também derrubou parte da mata.' },
  { id: 'bairro', nome: 'Um bairro', certa: 2, ver: 'De um lado do canal, rua com calçada, árvores e postes de luz. Do outro, casas apertadas, sem calçada e sem rede de esgoto.',
    dica: 'Compare os dois lados. O que existe em um e falta no outro?',
    explicacao: 'Os serviços não chegaram a todos do mesmo jeito. Essa diferença não é natural: foi construída ao longo do tempo e pode mudar.',
    antes: 'Antes, o canal era um rio limpo, com roças em volta. A cidade cresceu depressa, e a rua, a luz e o esgoto chegaram primeiro a um lado só.' }
];
export const voltarNoTempo = { pedir: 'Agora, arrastem o tempo até o Antes.', hoje: 'Hoje', antes: 'Antes', titulo: 'O que havia antes' };

export const cartas2 = {
  olhar: { nome: 'O olhar geográfico', texto: 'Milton Santos (1926–2001), geógrafo nascido na Bahia, ensinou que a paisagem reúne marcas de vários tempos. Ver as formas é o começo. Compreender é perguntar como e por que elas foram construídas.' },
  plantas: { nome: 'Plantas que protegem', texto: 'Na caverna de Sibudu, na África do Sul, as pessoas forravam o chão com folhas que espantam insetos. Os restos têm cerca de 77 mil anos.' },
  arpao: { nome: 'Arpão de osso', texto: 'Em Katanda, na República Democrática do Congo, foram achadas pontas de osso com farpas, usadas na pesca, com cerca de 80 a 90 mil anos. No jogo, adiantamos essa história.' },
  rastro: { nome: 'Ler rastros', texto: 'No sul da África, rastreadores do povo san leem pegadas com tanta precisão que já ajudaram cientistas a interpretar marcas de pés deixadas há milhares de anos em cavernas da França.' },
  fogo: { nome: 'Domínio do fogo', texto: 'Na caverna de Wonderwerk, na África do Sul, há sinais de uso do fogo com cerca de 1 milhão de anos. O fogo cozinha, aquece, protege e reúne as pessoas.' },
  mao: { nome: 'Mãos na pedra', texto: 'Soprar tinta em volta da mão deixa o contorno dela na rocha. Há mãos assim em vários continentes. No Brasil, a Serra da Capivara, no Piauí, guarda um dos maiores conjuntos de pinturas rupestres das Américas.' }
};

// ---------- etapa 2: coleta, pesca, caça e fogo
export const colheita = {
  fruto: { acao: 'Colher frutos', nome: 'Frutos', texto: 'Frutos: comida pronta, mas só por alguns dias. Depois, é preciso procurar em outro lugar.' },
  raiz: { acao: 'Desenterrar raízes', nome: 'Raízes', texto: 'Raízes: ficam guardadas na terra durante a seca. Assadas, são mais fáceis de comer.' },
  folha: { acao: 'Colher folhas', nome: 'Folhas', texto: 'Folhas de cheiro forte: no chão do abrigo, espantam mosquitos. Também é cuidado com a saúde.' }
};
export const rastro = {
  falas: ['Três animais passaram por aqui. Quero seguir a gazela, que sustenta o grupo por vários dias.', 'Você já viu as pegadas dela na terra antiga. Ajude-me a encontrar o rastro certo.'],
  pergunta: 'Qual destes rastros é o da gazela?',
  dica: 'A gazela tem o casco dividido em dois.',
  opcoes: { gazela: 'É o casco dividido em dois da gazela. Os rastros vão para o norte, onde ainda há capim.', leao: 'Essa pata larga, com quatro dedos e almofada, é de leão. Melhor não ir por aí!', avestruz: 'Dois dedos, um grande e um pequeno: é a pegada de um avestruz.' },
  seguir: ['Isso mesmo. Os rastros são de hoje cedo e vão para o norte.', 'Vá na frente, sem fazer barulho. Leia cada sinal e pergunte o que ele conta. Eu alcanço você.'],
  // três sinais no caminho até as gazelas
  sinais: [
    { nome: 'pegadas fundas', pergunta: 'As pegadas estão fundas e bem próximas umas das outras. O que isso conta?', opcoes: ['Que a gazela estava correndo de medo', 'Que a gazela andava devagar, sem pressa', 'Que duas gazelas brigaram aqui'], certa: 1, dica: 'Quando você corre, seus pés caem perto ou longe um do outro?', explicacao: 'Quem anda devagar dá passos curtos. Se ela corresse, as marcas ficariam bem separadas.' },
    { nome: 'capim cortado', pergunta: 'O capim novo está cortado, e a ponta ainda está úmida. O que isso conta?', opcoes: ['Que ela comeu aqui há pouco tempo', 'Que choveu só neste ponto', 'Que ela passou por aqui no ano passado'], certa: 0, dica: 'Uma folha arrancada fica úmida por quanto tempo debaixo do sol?', explicacao: 'O corte ainda não secou: ela está perto. Um sinal pequeno conta o que aconteceu e quando.' },
    { nome: 'fim do rastro' }
  ],
  chegada: ['Silêncio... Olhe ali. Você encontrou a manada!', 'Rastro é como marca na paisagem: quem só olha vê buracos no chão. Quem pergunta descobre uma história.'],
  volta: ['O grupo caçou só o necessário para se alimentar.', 'No fim da tarde, vocês voltam ao acampamento.'],
  depois: ['No nosso grupo, caçamos só o que vamos comer e aproveitamos tudo: carne, pele, ossos e tendões.']
};
export const perguntasHistoria = [
  {
    pergunta: 'Sonhei que, no futuro, alguns chamavam os nômades de "atrasados". O que você diria a eles?',
    opcoes: ['Que eles têm razão, porque quem é nômade não sabe nada', 'Que viver andando exige conhecer muito bem o território', 'Que nenhum povo foi nômade por escolha'], certa: 1,
    dica: 'Pense em tudo o que você precisou saber hoje para colher, pescar e seguir um rastro.',
    explicacao: 'O nomadismo é um modo de vida, não um atraso. Ele pede muito conhecimento sobre plantas, animais, água e estações. Ainda hoje existem povos nômades.'
  },
  {
    pergunta: 'O que o domínio do fogo mudou na vida de grupos como o nosso?',
    opcoes: ['Permitiu cozinhar, aquecer, afastar animais e reunir as pessoas', 'Serviu apenas para enfeitar o acampamento', 'Fez as pessoas deixarem de precisar de alimento'], certa: 0,
    dica: 'O que acontece à noite, em volta da nossa fogueira?',
    explicacao: 'Alimentos cozidos são mais fáceis de mastigar e digerir. O fogo também dava luz, calor, proteção e um lugar para conversar.'
  },
  {
    pergunta: 'Por que levamos poucos objetos na caminhada?',
    opcoes: ['Porque não sabemos fabricar objetos', 'Porque os outros grupos proíbem', 'Porque tudo precisa ser carregado, e muita coisa pode ser feita de novo'], certa: 2,
    dica: 'Imagine andar quatro dias com tudo o que você tem em casa.',
    explicacao: 'Quem muda sempre de lugar leva o essencial. O conhecimento para fabricar o resto vai junto, na memória.'
  },
  {
    pergunta: 'Quem conseguia o alimento nos grupos de caçadores e coletores?',
    opcoes: ['Homens e mulheres, com tarefas que variavam de um povo para outro', 'Só o mais forte do grupo', 'Ninguém: a comida aparecia sozinha'], certa: 0,
    dica: 'Lembre-se de tudo o que serviu de comida hoje: frutos, raízes, peixe.',
    explicacao: 'Coleta, pesca e caça sustentavam o grupo. As tarefas mudavam de um povo para outro, e há indícios de que mulheres também caçavam em alguns deles.'
  }
];

// ---------- etapa 3: o quadro de recursos
export const estacoes = {
  visao: ['Primeiro vêm as nuvens, escuras e pesadas.', 'Depois, a água cai por muitos dias, e o rio sobe.', 'O capim fica verde, e as árvores se enchem de folhas.'],
  titulo: 'Em qual estação isso acontece?',
  // cada linha: nome, o que há na seca, o que há nas chuvas
  linhas: [
    ['Água', 'Rio baixo e poças que somem', 'Rio cheio e muitas lagoas'],
    ['Alimento', 'Raízes e peixes presos nas poças', 'Frutos, folhas novas e caça espalhada'],
    ['Abrigo', 'Palha leve, perto da água', 'Palha grossa, em terreno alto'],
    ['Risco', 'Falta de água e queimadas', 'Cheias e mosquitos']
  ],
  erro: 'Lembre-se do que você viu: isso combina com muita chuva ou com quase nenhuma?',
  pronto: 'Ele mostra que um bom lugar depende também da época do ano.'
};
export const perguntasEstacao = [
  {
    pergunta: 'O rio está baixo, mas as nuvens já se juntam ao longe. O que o grupo deve planejar?',
    opcoes: ['Esperar a cheia chegar até o abrigo', 'Mudar para um terreno mais alto antes das chuvas fortes', 'Esquecer a chuva, porque ela não volta'], certa: 1,
    dica: 'Olhe no quadro o risco e o abrigo da estação das chuvas.',
    explicacao: 'Quem é nômade não anda sem rumo. Muda de lugar conforme a água, o alimento e os riscos de cada estação.'
  },
  {
    pergunta: 'Por que muitos grupos voltavam a lugares que já conheciam?',
    opcoes: ['Porque sempre se perdiam', 'Porque só existia um caminho', 'Porque sabiam o que cada lugar oferecia em cada época'], certa: 2,
    dica: 'Lembre-se das camadas de cinza da fogueira antiga.',
    explicacao: 'Os deslocamentos seguiam um conhecimento guardado por gerações: onde há água, fruto ou peixe em cada estação.'
  }
];

// ---------- etapa 4: a cena com legendas
export const objetos = {
  abrigo: {
    nome: 'Abrigo', onde: 'Onde fica o abrigo?',
    legendas: ['Um abrigo.', 'Abrigo de galhos e palha: fácil de erguer e de deixar para trás.', 'Casa de pedra, feita para durar para sempre.'], certa: 1,
    retorno: ['Essa legenda só diz o que se vê. Falta explicar como foi feito e por que é assim.', 'Boa legenda! Ela diz do que é feito e por que combina com quem vive andando.', 'Olhe de novo: o abrigo é de galhos e palha, e o grupo não vai ficar aqui para sempre.']
  },
  alimento: {
    nome: 'Alimento', onde: 'Onde ficam os alimentos?',
    legendas: ['Peixe e carne secam ao sol, para durar mais na caminhada.', 'Plantação do grupo, que será colhida no ano que vem.', 'Comida.'], certa: 0,
    retorno: ['Boa legenda! Ela conta como o alimento é preparado e para que serve isso.', 'O grupo ainda não planta. Ele vive da coleta, da pesca e da caça.', 'Essa legenda só dá um nome. Falta contar como o alimento é preparado e por quê.']
  },
  ferramentas: {
    nome: 'Ferramentas', onde: 'Onde fica a oficina de ferramentas?',
    legendas: ['Ferramentas de ferro, derretidas no fogo.', 'Umas pedras no chão.', 'Pedras lascadas, batidas uma na outra para cortar e raspar.'], certa: 2,
    retorno: ['Ainda não se trabalhava com ferro. Estas ferramentas são de pedra, osso e madeira.', 'É isso que se vê. Mas quem fez essas lascas, e para quê?', 'Boa legenda! Ela explica a técnica e o uso.']
  },
  cultura: {
    nome: 'Arte', onde: 'Onde fica o couro pintado com o símbolo do povo?',
    escrever: 'Escrevam a legenda do couro pintado', nota: 'Contem o que é, como foi feito e por que é importante para o povo. Não usem nomes de vocês.', modelo: 'Couro pintado com terra vermelha. Mostra quem somos.'
  }
};
export const avisos2 = { rio: 'Aqui a margem alaga quando o rio enche.', fogo: 'Muito perto do fogo: uma fagulha pode queimar tudo.', longe: 'Longe demais: o grupo precisa ficar junto.', arvore: 'Há algo no caminho.', perto: 'Muito perto de outro objeto.', bom: 'Bom lugar.' };
export const perguntasPesquisa = [
  {
    pergunta: 'Você quer uma foto de pinturas antigas feitas em pedra. Qual busca na internet ajuda mais?',
    opcoes: ['pintura', 'desenho bonito', 'pintura rupestre Serra da Capivara'], certa: 2,
    dica: 'Qual delas diz o tipo de imagem e também o lugar?',
    explicacao: 'Palavras específicas, como o tipo de imagem e o lugar, trazem resultados mais úteis.'
  },
  {
    pergunta: 'Você encontrou a foto e pode usá-la no trabalho. O que deve aparecer junto dela?',
    opcoes: ['O nome da dupla, como se a foto fosse dela', 'O autor, o título e o endereço de onde ela veio', 'Nada, porque tudo na internet é de todos'], certa: 1,
    dica: 'Se a foto fosse sua, o que você gostaria de ver escrito embaixo?',
    explicacao: 'Dar crédito é respeitar quem criou. O endereço também ajuda outras pessoas a conferir de onde veio a imagem.'
  },
  {
    pergunta: 'Um site mostra uma pintura, mas não diz quem escreveu nem de onde tirou a informação. O que fazer?',
    opcoes: ['Conferir em outras fontes, como museus e universidades', 'Acreditar, porque está na internet', 'Copiar depressa, antes que saia do ar'], certa: 0,
    dica: 'Se um desconhecido lhe contasse algo estranho, você confirmaria com alguém?',
    explicacao: 'Uma boa pesquisa compara fontes. Autor, data e instituição ajudam a saber em quem confiar.'
  }
];

// ---------- etapa 5: partir e olhar para trás
export const nossasMarcas = {
  pergunta: 'Qual marca vocês mais querem que o futuro encontre?', sobre: 'Escolha da dupla: aqui não há resposta errada',
  opcoes: [
    ['A mão pintada na rocha', 'Quem a encontrar vai saber que alguém esteve aqui e quis ser lembrado.'],
    ['As cinzas da fogueira', 'Quem cavar vai descobrir o que comemos e que ficamos por muitas noites.'],
    ['O caminho até o rio', 'Quem seguir o caminho vai entender o que buscávamos todos os dias.'],
    ['As lascas da oficina', 'Quem juntar os pedaços vai descobrir como trabalhávamos.']
  ],
  tempo: ['Passam secas e chuvas. Passam muitos e muitos anos.', 'Um dia, alguém do futuro chega a este lugar e encontra a marca de vocês.'],
  escrever: 'O que essa marca conta sobre o povo de vocês?', nota: 'Se quiserem, escrevam com as palavras da dupla. Não usem nomes de vocês.'
};
export const perguntaFinal = {
  antes: ['Que marca bonita! Alguém vai encontrá-la um dia e fazer perguntas.', 'Quando chegamos, eu pedi que você não ficasse só no olhar. Quero saber se isso ficou com você.'],
  pergunta: 'Qual é a diferença entre olhar e compreender uma paisagem?',
  opcoes: ['Não há diferença: basta prestar atenção', 'Olhar é ver as formas; compreender é descobrir como e por que elas surgiram', 'Compreender é decorar o nome de tudo o que aparece'], certa: 1,
  dica: 'Lembre-se dos três passos que você deu diante de cada marca.',
  explicacao: 'A paisagem mostra as marcas da história. O olhar geográfico procura compreender como e por que essas marcas foram construídas.'
};
export const agora2 = [
  'Mostrem o acampamento e o quadro aos professores: eles são o produto da semana 2.',
  'No caminho de casa, escolham uma paisagem. Perguntem como e por que ela ficou assim.',
  'O progresso está salvo. Na Jornada 3, Migrações, o povo vai escolher para onde ir. Ela já está pronta: toquem em Encerrar por hoje e depois em Jornadas.'
];
