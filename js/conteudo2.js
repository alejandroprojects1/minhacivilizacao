// TEXTOS E PERGUNTAS DA JORNADA 2: NOMADISMO
// Os professores podem editar este arquivo sem mexer no resto do código.
// {povo} é trocado pelo nome do povo da dupla. As falas são curtas e tocam em voz alta enquanto a dupla joga.
// Uma fala com texto novo passa a ser lida pela voz do aparelho, até ser gravada.
//
// A ideia que atravessa a jornada é a de paisagem em Milton Santos: olhar não basta.
// Diante de cada marca, a dupla dá três passos: vê, refaz a marca com as próprias mãos (como?) e procura na paisagem o motivo dela (por quê?).

export const etapas2 = [
  ['Ler as marcas', 'Geografia: refazer cada marca e descobrir por que ela está ali'],
  ['Viver do que a terra dá', 'História: colher de memória, pescar, seguir rastros e acender o fogo'],
  ['Seca e chuva', 'Geografia: puxar o tempo e escolher um lugar seguro'],
  ['O acampamento virtual', 'Inclusão Digital: montar, fotografar e procurar imagens'],
  ['As marcas que ficam', 'Partir com pouco e olhar para trás']
];

export const missoes2 = {
  1: { disciplina: 'Geografia', nome: 'Ler as marcas' },
  2: { disciplina: 'História', nome: 'Viver do que a terra dá' },
  3: { disciplina: 'Geografia', nome: 'Seca e chuva' },
  4: { disciplina: 'Inclusão Digital', nome: 'O acampamento virtual' },
  5: { disciplina: 'Encerramento', nome: 'As marcas que ficam' }
};

export const abertura2 = ['Quatro dias de caminhada depois.', 'O rio da terra antiga secou, e a água acabou.'];

export const falas2 = {
  // chegada
  sede: ['A água acabou. Precisamos achar mais!', 'Olhem o céu: as cegonhas voam em roda onde há água.'],
  semNome: 'Antes, me lembrem: qual é o nome do nosso povo?',
  bebeu: ['Água boa! Vamos parar aqui, {povo}.', 'Mas outro grupo já viveu neste lugar e deixou marcas.', 'Não fiquem só no olhar. Perguntem como cada marca foi feita e por que está ali.'],
  // sonhos
  sonhos: ['Vocês não viram só conchas, chão e cinza. Viram pessoas, trabalho e tempo.', 'Agora, olhem os meus sonhos: paisagens de um futuro distante.'],
  olhar: 'Olhar mostra as formas. Compreender é perguntar como e por que elas surgiram.',
  // viver do que a terra dá
  mapa: ['Quem vive andando guarda o mapa na cabeça.', 'Olhem de cima: são cinco lugares. Guardem todos!'],
  semSeta: 'Agora, sem seta. Achem os cinco.',
  perdidos: 'Eu ajudo. Sigam a seta até o próximo.',
  lembrou: 'Que memória boa! Hoje ninguém passa fome.',
  pesca: 'O rio está baixo, e os peixes ficam no raso. Venham pescar!',
  noite: 'Está anoitecendo. Falta o nosso fogo!',
  fogo: 'O fogo cozinha, aquece, protege e reúne a gente.',
  // seca e chuva
  estacoes: ['Agora é tempo de seca. Toquem nos círculos e vejam o que há.'],
  puxar: 'Agora, arrastem o tempo até as chuvas.',
  mudou: 'É o mesmo lugar, mas tudo mudou. Toquem de novo.',
  armar: 'A chuva vem aí. Onde a gente arma o abrigo?',
  rumo: 'Quem é nômade não anda sem rumo: muda de lugar conforme a estação.',
  // acampamento virtual
  mao: 'Outro grupo deixou as mãos naquela rocha. Deixem a de vocês também.',
  montar: ['Sonhei com pedras de luz que guardam imagens. Vamos guardar o nosso acampamento!', 'Cada coisa tem um lugar, e cada lugar tem um motivo.'],
  foto: 'Girem até os quatro aparecerem. Depois, fotografem.',
  busca: 'Nas pedras de luz, há imagens de todo mundo. Achem uma pintura muito antiga, feita na pedra.',
  buscou: 'Quem usa a imagem de alguém diz de quem ela é.',
  // partida
  partida: ['As nuvens chegaram. Vamos para um terreno mais alto.', 'Só vai o que cabe nas costas. Escolham bem!'],
  cabeca: 'O resto a gente faz de novo. O que vocês sabem vai na cabeça e não pesa.',
  restos: ['Olhem para trás. Agora, as marcas são nossas.', 'Qual delas vocês querem que o futuro encontre?'],
  futuro: 'Arrastem o tempo, para muito, muito longe.',
  acharam: 'Um dia, alguém encontra a marca de vocês e pergunta: como? Por quê?',
  fim: ['Guardem isto: a paisagem conta muito a quem sabe perguntar.', 'Amanhã, vamos escolher para onde seguir.'],
  dicas: {
    marcas: 'A seta mostra a próxima marca. Cheguem perto dela.',
    conta1: 'Venham olhar os meus sonhos.',
    colher: 'Fruta fica no arbusto. Raiz fica embaixo da terra.',
    pescar: 'Os peixes ficam na parte rasa do rio.',
    rastro: 'O nosso caçador está perto dos rastros, depois da rocha pintada.',
    acender: 'A lenha está no centro do acampamento. Falta o fogo.',
    mao: 'A rocha pintada fica do lado esquerdo do acampamento.',
    fim: 'Descansem. Amanhã, vamos escolher o caminho.'
  },
  outros: {
    'Mulher do grupo': 'Quando caminho, vou guardando na memória onde há fruta, sombra e água.',
    'Menina': 'As mãos na rocha são de quem? Uma delas é do tamanho da minha!',
    'Menino': 'Eu sei carregar o fogo! A gente leva a brasa bem protegida até o próximo lugar.',
    'Caçador': 'Um rastro é uma história: conta quem passou, quando passou e para onde foi.',
    'Mãe': 'Conheço as plantas que aliviam a dor e as que fazem mal. Minha mãe me ensinou.'
  }
};

// a sede: o nome da barra, o que fazer e o texto dos botões
export const sede = { nome: 'Fôlego', objetivo: 'Sigam as cegonhas até a água', ajoelhar: 'Beber água', botao: 'Beber', etapa: 'Chegada' };

// ---------- etapa 1: as três marcas da paisagem, na ordem em que a dupla passa por elas
export const passosDoOlhar = ['Ver', 'Como?', 'Por quê?'];
// "ver", "antes", "fazer", "feito" e "motivo" são falas do ancião. "como" e "porque" ficam no Diário.
export const marcas = {
  conchas: {
    alvo: 'o monte de conchas', nome: 'Monte de conchas',
    ver: 'Conchas quebradas e espinhas de peixe, umas sobre as outras.',
    antes: 'Voltem no tempo comigo. Antes, aqui não havia nada.',
    fazer: 'Comam uma concha e joguem a casca fora.', botao: 'Comer e jogar a casca', tempos: ['Uma refeição', 'Uma semana', 'Uma estação', 'Muitos anos', 'Muitas famílias'],
    feito: 'Ninguém quis fazer um monte. Foram muitas refeições no mesmo canto.',
    motivo: 'E por que justo aqui? Toquem no motivo.',
    lugares: { rio: 'O rio! Dali saíam os peixes e as conchas.', tronco: 'Do tronco não sai concha. De onde ela vem?', arvore: 'Árvore dá fruto e sombra. Concha vem de outro lugar.' },
    como: { explicacao: 'São sobras de muitas refeições, deixadas no mesmo lugar. No litoral do Brasil, povos antigos ergueram montes de conchas muito maiores, os sambaquis.' },
    porque: { explicacao: 'O rio dava peixes e conchas. As sobras contam o que o grupo comia e que ele sabia pescar.' }
  },
  trilha: {
    alvo: 'o caminho batido', nome: 'Caminho batido',
    ver: 'Um caminho de chão duro, sem capim no meio.',
    antes: 'Antes, era tudo capim. Ninguém tinha passado aqui.',
    fazer: 'Encham a casca de ovo no rio e levem a água até a fogueira.', encham: 'Encham a casca de ovo no rio', encher: 'Encher a casca de ovo', levar: 'Levem a água até a fogueira', deixar: 'Entregar a água',
    meio: 'Olhem para o chão! Cada passo amassa o capim.',
    feito: 'Ninguém planejou este caminho. Ele nasceu debaixo dos pés.',
    motivo: 'O que fazia todo mundo passar aqui, todo dia? Toquem no motivo.',
    lugares: { rio: 'A água! O caminho mostra do que o grupo precisava.', tronco: 'Um tronco caído não chama ninguém todo dia.', garcas: 'As garças são bonitas, mas ninguém vem aqui todo dia por elas.' },
    como: { explicacao: 'De tanto ser pisado, o chão endureceu, e o capim parou de crescer. Até caminhar transforma a paisagem.' },
    porque: { explicacao: 'Todos os dias, alguém buscava água. Trilhas e estradas costumam ligar as pessoas ao que elas precisam.' }
  },
  fogueira: {
    alvo: 'a fogueira antiga', nome: 'Fogueira antiga',
    ver: 'Pedras escuras e cinza em camadas, uma por cima da outra.',
    antes: 'Antes da primeira noite, não havia cinza.',
    fazer: 'Arrastem o tempo. Em cada noite, um fogo.', de: 'Antes', ate: 'Hoje',
    feito: 'Um fogo só não faz tanta cinza. O grupo sempre voltava para cá.',
    motivo: 'Por que voltavam? Toquem em três motivos.',
    lugares: { rio: 'Água', tronco: 'Lenha', conchas: 'Comida' },
    fim: 'Água, lenha e comida. Ninguém escolhe um lugar à toa.',
    como: { explicacao: 'Cada fogo deixou a sua camada de cinza. Se há várias, as pessoas voltaram aqui muitas vezes.' },
    porque: { explicacao: 'Havia água, lenha e alimento por perto. A escolha de parar aqui tinha motivos.' }
  }
};

// os sonhos do ancião: paisagens de outro tempo. A dupla puxa o tempo até o Antes e, no fim, liga cada paisagem ao que ela revela
export const paisagens = [
  { id: 'casarao', nome: 'Uma construção antiga', leitura: 'Uma época da história',
    antes: 'Antes, aqui havia uma aldeia indígena. Os casarões vieram com a colonização, erguidos por pessoas escravizadas.',
    dica: 'Procurem paredes feitas de um jeito antigo.', revela: 'Paredes grossas e janelas antigas: a construção revela outra época.' },
  { id: 'estrada', nome: 'Uma estrada', leitura: 'Mudanças na economia',
    antes: 'Antes, havia mata e uma trilha. A estrada levou mercadorias para longe e derrubou árvores.',
    dica: 'Procurem onde passam mercadorias.', revela: 'Caminhões cheios: a estrada revela o que se produz e se vende.' },
  { id: 'bairro', nome: 'Um bairro', leitura: 'Desigualdades sociais',
    antes: 'Antes, este canal era um rio limpo. A cidade cresceu, e a luz e o esgoto chegaram primeiro a um lado só.',
    dica: 'Procurem dois lados que não receberam a mesma coisa.', revela: 'Um lado tem calçada e esgoto, e o outro não. Isso foi construído, e pode mudar.' }
];
export const sonho = { pedir: 'Arrastem o tempo até o Antes.', hoje: 'Hoje', antes: 'Antes', ligar: 'Toquem na paisagem que revela:' };

export const cartas2 = {
  olhar: { nome: 'O olhar geográfico', texto: 'Milton Santos (1926–2001), geógrafo nascido na Bahia, ensinou que a paisagem reúne marcas de vários tempos. Ver as formas é o começo. Compreender é perguntar como e por que elas foram construídas.' },
  plantas: { nome: 'Plantas que protegem', texto: 'Na caverna de Sibudu, na África do Sul, as pessoas forravam o chão com folhas que espantam insetos. Os restos têm cerca de 77 mil anos.' },
  arpao: { nome: 'Arpão de osso', texto: 'Em Katanda, na República Democrática do Congo, foram achadas pontas de osso com farpas, usadas na pesca, com cerca de 80 a 90 mil anos. No jogo, adiantamos essa história.' },
  rastro: { nome: 'Ler rastros', texto: 'No sul da África, rastreadores do povo san leem pegadas com tanta precisão que já ajudaram cientistas a interpretar marcas de pés deixadas há milhares de anos em cavernas da França.' },
  fogo: { nome: 'Domínio do fogo', texto: 'Na caverna de Wonderwerk, na África do Sul, há sinais de uso do fogo com cerca de 1 milhão de anos. O fogo cozinha, aquece, protege e reúne as pessoas.' },
  mao: { nome: 'Mãos na pedra', texto: 'Soprar tinta em volta da mão deixa o contorno dela na rocha. Há mãos assim em vários continentes. No Brasil, a Serra da Capivara, no Piauí, guarda um dos maiores conjuntos de pinturas rupestres das Américas.' }
};

// ---------- etapa 2: coleta, pesca, caça e fogo
// "texto" é dito pela mãe na primeira vez que a dupla colhe cada coisa
export const colheita = {
  fruto: { acao: 'Colher frutos', nome: 'Frutos', texto: 'Fruta é comida pronta, mas só dura alguns dias.' },
  raiz: { acao: 'Desenterrar raízes', nome: 'Raízes', texto: 'A raiz fica guardada na terra durante toda a seca.' },
  folha: { acao: 'Colher folhas', nome: 'Folhas', texto: 'Folha de cheiro forte espanta mosquito. Vai para o chão do abrigo.' }
};
export const pesca2 = {
  dica: 'Toquem para lançar o arpão. Mirem no peixe!', engano: 'A água engana os olhos: o peixe está mais embaixo.', mire: 'Mirem um pouco abaixo do peixe.', pegou: 'Pegou!', fim: 'Três peixes! É o bastante para hoje.', ajuda: 'Usar o cesto'
};
export const rastro = {
  falas: ['Três animais passaram por aqui, e só um serve para nós: o órix.', 'O casco dele é partido em dois. Sigam o rastro certo!'],
  erros: { pata: 'Parem! Pata larga, com quatro dedos: isso é leão!', dois: 'Dois dedos, um grande e um pequeno: isso é avestruz.' },
  perto: 'Isso! Os passos são curtos: ele anda devagar. Está perto.',
  vento: ['Silêncio! Se eles sentirem o nosso cheiro, fogem.', 'Soltem um pouco de poeira e vejam para onde o vento vai.'],
  soltar: 'Soltar poeira',
  lado: 'Cheguem pelo lado para onde a poeira foi.',
  errou: 'O vento levou o nosso cheiro até eles! Olhem de novo para onde a poeira vai.',
  acertou: 'Muito bem! O vento vem deles para nós.',
  depois: 'Caçamos só o que vamos comer. E nada se perde: carne, pele e osso.',
  volta: ['O grupo volta ao acampamento no fim da tarde.']
};
// uma pergunta só: as outras respostas a dupla já deu fazendo
export const perguntasHistoria = [
  {
    pergunta: 'No futuro, alguns vão chamar os nômades de "atrasados". O que vocês diriam a eles?',
    opcoes: ['Que eles têm razão: nômade não sabe nada', 'Que viver andando exige conhecer muito bem o território', 'Que ninguém foi nômade por escolha'], certa: 1,
    dica: 'Pensem em tudo o que vocês precisaram saber hoje.',
    explicacao: 'O nomadismo é um modo de vida, não um atraso. Ainda hoje existem povos nômades.'
  }
];

// ---------- etapa 3: o mesmo lugar em duas estações
export const estacoes = {
  seca: 'Seca', chuva: 'Chuvas',
  // cada linha do quadro: nome, o que há na seca, o que há nas chuvas
  linhas: [
    ['Água', 'Rio baixo e poças que somem', 'Rio cheio e muitas lagoas'],
    ['Alimento', 'Raízes e peixes presos no raso', 'Frutos, folhas novas e caça espalhada'],
    ['Abrigo', 'Palha leve, perto da água', 'Palha grossa, em terreno alto'],
    ['Risco', 'Falta de água e queimadas', 'Cheias e mosquitos']
  ],
  quadro: 'O quadro das duas estações está no Diário.',
  // os três lugares para o abrigo
  lugares: {
    beira: 'O rio subiu e levou tudo! Procurem um lugar mais alto.',
    longe: 'Aqui é seco, mas a água fica longe demais. Procurem mais perto.',
    alto: 'Alto e perto da água. Aqui a cheia não chega!'
  }
};

// ---------- etapa 4: a cena com legendas. A dupla monta cada legenda com duas peças: do que é feito e para que serve
export const partesDaLegenda = ['Do que é feito?', 'Para que serve?'];
export const objetos = {
  abrigo: {
    nome: 'Abrigo', onde: 'Onde fica o abrigo?', frase: 'Abrigo de {0}, para {1}.',
    partes: [[['galhos e palha'], ['pedra e cimento', 'Olhem de novo: não há pedra nas paredes.'], ['ferro', 'Ainda não se trabalhava com ferro.']], [['proteger do sol e do vento'], ['durar para sempre', 'O grupo vai embora logo. Para que serve hoje?'], ['guardar gado', 'O grupo ainda não cria animais.']]]
  },
  alimento: {
    nome: 'Alimento', onde: 'Onde ficam os alimentos?', frase: '{0}, para {1}.',
    partes: [[['Peixe e carne secos ao sol'], ['Milho da plantação', 'O grupo ainda não planta. Olhem o que está pendurado.'], ['Pão de forno', 'Não há forno aqui. Olhem o que está pendurado.']], [['durar mais na caminhada'], ['vender na feira', 'Ainda não há feira. Quem vai comer isso?'], ['enfeitar o lugar', 'É comida! Por que secar antes de levar?']]]
  },
  ferramentas: {
    nome: 'Ferramentas', onde: 'Onde fica a oficina de ferramentas?', frase: 'Ferramentas de {0}, para {1}.',
    partes: [[['pedra lascada'], ['ferro derretido', 'Ainda não se trabalhava com ferro.'], ['plástico', 'Plástico é invenção muito mais nova!']], [['cortar e raspar'], ['guardar água', 'Reparem no fio da pedra. O que ela faz bem?'], ['tocar música', 'Reparem no fio da pedra. O que ela faz bem?']]]
  },
  cultura: {
    nome: 'Arte', onde: 'Onde fica o couro com o símbolo do povo?',
    escrever: 'Agora, a legenda é toda de vocês', nota: 'O que é, como foi feito e por que é importante? Não usem nomes de vocês.', modelo: 'Couro pintado com terra vermelha. Mostra quem somos.'
  }
};
export const avisos2 = { rio: 'Aqui a margem alaga quando o rio enche.', fogo: 'Muito perto do fogo.', longe: 'Longe demais do grupo.', arvore: 'Há algo no caminho.', perto: 'Muito perto de outro objeto.', bom: 'Bom lugar.' };
export const foto2 = { girar: 'Arrastem para girar', botao: 'Fotografar', quantos: '{n} de 4 na foto' };

// a busca de imagem: cada palavra tocada muda os resultados
export const busca2 = {
  pedido: 'Procurem: uma pintura feita na pedra, há milhares de anos', barra: 'Toquem nas palavras', buscar: 'imagens',
  palavras: ['pintura', 'bonita', 'rupestre', 'Serra da Capivara'],
  ajuda: { vazio: 'Toquem em uma palavra para começar.', muitas: 'Há imagens de todo tipo. Que palavra diz o que vocês procuram?', bonita: '"Bonita" não ajuda: cada pessoa acha uma coisa bonita.', perto: 'Está quase! Que palavra diz o lugar?', escolher: 'Agora, toquem na imagem que diz quem fez a foto.' },
  erros: { fora: 'Essa não foi feita na pedra há milhares de anos. Usem outra palavra.', lugar: 'É antiga, mas é de outro lugar. Digam o lugar na busca.', semAutor: 'Essa não diz quem fez nem de onde veio. Procurem a que diz.' },
  certo: 'Essa diz quem fez, onde fica e como pode ser usada!'
};

// ---------- etapa 5: partir e olhar para trás
// cada coisa: nome, peso e o que o ancião diz quando ela não serve para a viagem (vazio quando serve)
export const carga2 = {
  titulo: 'O que vai nas costas?', limite: 10, botao: 'Partir', pesado: 'Pesado demais! Tirem alguma coisa.',
  coisas: {
    agua: ['Água na casca de ovo', 3], brasa: ['Brasa protegida', 1], lascas: ['Pedra lascada', 1], arpao: ['Arpão', 2], peixe: ['Peixe seco', 2],
    galhos: ['Galhos do abrigo', 8, 'Há galhos em todo lugar. O abrigo se faz de novo.'], pedrona: ['Pedra de bater', 7, 'Pedra se acha no caminho.'], frutos: ['Cesto de frutos', 5, 'A fruta estraga em poucos dias.']
  },
  faltam: { agua: 'Falta a água! Ninguém anda sem ela.', brasa: 'Falta a brasa! Com ela, o fogo vai junto.', lascas: 'Falta a pedra lascada! Com ela, vocês fazem o resto.' }
};
// as quatro marcas que a dupla pode deixar: o nome e o que ela conta a quem a encontrar
export const nossasMarcas = {
  opcoes: [
    ['A mão pintada na rocha', 'Quem a encontrar vai saber que alguém esteve aqui e quis ser lembrado.'],
    ['As cinzas da fogueira', 'Quem cavar vai descobrir o que comemos e que ficamos por muitas noites.'],
    ['O caminho até o rio', 'Quem seguir o caminho vai entender o que buscávamos todos os dias.'],
    ['As lascas da oficina', 'Quem juntar os pedaços vai descobrir como trabalhávamos.']
  ],
  curtos: ['A mão', 'As cinzas', 'O caminho', 'As lascas'],
  escrever: 'O que essa marca conta sobre o povo de vocês?', nota: 'Se quiserem, escrevam com as palavras da dupla. Não usem nomes de vocês.'
};
export const perguntaFinal = {
  antes: 'Quando chegamos, pedi que vocês não ficassem só no olhar.',
  pergunta: 'Qual é a diferença entre olhar e compreender uma paisagem?',
  opcoes: ['Nenhuma: basta prestar atenção', 'Olhar é ver as formas; compreender é descobrir como e por que elas surgiram', 'Compreender é decorar o nome de tudo'], certa: 1,
  dica: 'Lembrem o que vocês fizeram com as conchas, o caminho e a fogueira.',
  explicacao: 'A paisagem mostra as marcas da história. O olhar geográfico procura compreender como e por que elas foram construídas.'
};
export const agora2 = 'Mostrem o acampamento e o quadro aos professores: eles são o produto da semana 2.';
