// TEXTOS E PERGUNTAS DO JOGO
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
// Quem pergunta é sempre o ancião. "dica" é o que ele diz quando a dupla pede uma pista.

export const abertura = ['África, há cerca de 300 mil anos.'];

// Falas curtas: quase todas tocam enquanto a dupla joga, sem parar a cena.
// {povo} é trocado pelo nome que a dupla escolher.
export const falas = {
  // começo: a chuva e o fogo
  acorda: ['Acordem! A chuva está apagando o fogo!', 'Há lenha seca embaixo da árvore. Corram!'],
  palha: 'Agora, palha seca. Depressa!',
  brasa: 'Soprem a brasa! Todos juntos!',
  fogoVoltou: ['O fogo voltou! Vocês salvaram o grupo.', 'E que nome este grupo deve ter?'],
  nome: ['{povo}. É um bom nome.', 'A chuva abriu a margem do rio. Há algo na terra. Vão ver!'],
  // etapa 1
  lascar: ['Esta pedra corta dos dois lados.', 'Façam uma igual, ali na oficina.'],
  lascou: 'Agora vocês têm uma ferramenta.',
  subir: 'Subam a colina e descubram onde estamos.',
  // etapa 2
  leao: ['Silêncio! Há um leão ali embaixo.', 'Ele percebe quem se mexe. Quando ele olhar, parem!'],
  juntar: 'Peguem galhos e capim para o abrigo. A fumaça mostra o caminho de volta.',
  fuga: 'Corram para o fogo!',
  salvos: 'Ele tem medo do fogo. Aqui, estamos a salvo.',
  porque: 'Por que vocês escolheram este lugar?',
  // etapa 3
  recado: 'Alguém deixou um recado naquela pedra. Leiam para mim!',
  simbolo: 'Que símbolo bonito! Agora, todos saberão quem vive aqui.',
  // etapa 4
  sumiu: ['A menina sumiu! Sigam as pegadas dela.', 'Vão depressa. Logo vai anoitecer.'],
  achou: 'Vocês me acharam! Eu estava atrás das gazelas.',
  // etapa 5
  noite: ['As crianças perguntam de onde viemos.', 'Olhem para o céu e me ajudem a contar.'],
  fim: ['É uma bela história, {povo}.', 'Mas o rio está baixando, e os animais já partiram. Amanhã, vamos aprender a viver andando.'],
  // o que ele diz logo depois de cada resposta (vale para todas as jornadas)
  acertou: ['Isso mesmo!', 'Muito bem!', 'Você escuta com atenção.', 'Uma conta para o seu colar!'],
  errou: ['Ainda não.', 'Pense comigo mais uma vez.', 'Não foi desta vez.'],
  // o que ele diz quando a dupla vai falar com ele no meio de uma tarefa
  dicas: {
    rio: 'Sigam até a água. A margem fica depois do capim.',
    lascar: 'A oficina fica do outro lado do fogo.',
    mirante: 'Subam a colina, do lado esquerdo do acampamento.',
    colher: 'Os galhos ficam embaixo das acácias. Cuidado com o leão!',
    pedra: 'A pedra grande está aqui perto, do lado do rio.',
    olhar: 'Procurem as pegadas pequenas no chão.',
    fim: 'Esta jornada terminou. Descansem. Amanhã, a caminhada começa cedo.'
  },
  outros: [
    'O fogo nos aquece e afasta os animais. Não podemos deixá-lo apagar.',
    'Vi girafas ao amanhecer. Onde elas comem, costuma haver água por perto.',
    'Quando eu crescer, quero ver o que existe depois daqueles montes!',
    'Estou de olho no capim alto. Pode haver um leão por ali.',
    'As frutas daqui estão acabando. Precisamos andar cada vez mais longe.'
  ]
};

// ---------- o que aparece durante cada ação
export const acaoFogo = {
  nome: 'Fogo', etapa: 'O fogo está apagando!', lenha: 'Pegue a lenha seca', palha: 'Pegue a palha seca', por: 'Volte e ponha no fogo', pegar: 'Pegar', botao: 'Pôr no fogo',
  ritmo: { nome: 'Soprar a brasa', dica: 'Toquem quando o círculo fechar.', rotulo: 'Soprar no ritmo', botao: 'Soprar', juntos: ['Isso!', 'A brasa acendeu!', 'Mais um!', 'Que força!'], fora: 'Quase! Esperem o círculo.' }
};
// as camadas, de cima para baixo: o que a dupla encontra em cada uma
export const escavacao = {
  comeco: 'Esfreguem a terra para limpar.', meio: 'Está aparecendo!', perto: 'Falta pouco!', descer: 'Mais fundo!',
  camadas: [
    { id: 'cinzas', nome: 'Carvão', achou: 'Carvão de uma fogueira!' },
    { id: 'biface', nome: 'Pedra lascada', achou: 'Uma pedra lascada!' },
    { id: 'cranio', nome: 'Crânio', achou: 'Um crânio que virou pedra!' }
  ],
  ordem: 'Toquem do mais antigo ao mais novo.', antigo: 'Mais antigo', novo: 'Mais novo',
  raso: 'Esse estava mais perto da superfície.', certo: 'Isso! Quanto mais fundo, mais antigo.'
};
export const lascas = {
  comeco: 'Puxem a pedra até a parte clara e soltem.', virar: 'Agora, o outro lado!', ajuda: 'Bater com ajuda',
  fraco: 'Fraco demais.', forte: 'Forte demais!', torto: 'O ângulo não serviu.', boas: ['Que lasca!', 'Boa batida!', 'Está ficando afiada!', 'Mais uma!'], fim: 'Corta dos dois lados!'
};
export const espreita = {
  anda: 'Podem andar', atento: 'Atenção…', parado: 'Parados!', visto: 'Ele viu vocês! Um galho caiu no susto.', vistoSem: 'Ele viu vocês! Fiquem parados.', objetivo: 'Juntem material sem o leão ver'
};
export const corrida1 = {
  ate: 'Até o fogo', pular: 'Deslizem para cima!', pularTecla: 'Pulem: seta para cima!', lado: 'Deslizem para o lado!', ladoTecla: 'Desviem: seta para o lado!',
  perto: 'O leão está ao lado!', fugir: 'Saiam da frente dele!', escapou: 'Escaparam!', pego: 'Ele quase pegou vocês!', tropeco: 'Cuidado!', recuo: 'O caçador gritou, e o leão recuou!', chegando: 'O fogo está logo ali!'
};

// Perguntas do ancião: só uma por etapa, sobre o que a dupla acabou de fazer.
export const perguntas = [
  {
    pergunta: 'Nós não escrevemos nada. Como alguém vai nos conhecer no futuro?',
    opcoes: ['Por ossos, ferramentas e restos de fogueira', 'Só por livros', 'Não vai haver como'],
    certa: 0,
    dica: 'Lembrem-se do que vocês acharam na terra.',
    explicacao: 'Tudo o que as pessoas deixam pode ser fonte histórica.'
  }
];

// Etapa 4: as pegadas da menina passam por três detalhes, nesta ordem. "pista" é o que a dupla descobre em cada parada.
export const trilhaDaMenina = [
  ['ovos', 'Ela bebeu água aqui, nos ovos de avestruz.'],
  ['pegadas', 'Pés pequenos ao lado de cascos: ela seguiu as gazelas.'],
  ['baoba', '']
];
// Os sete detalhes do lugar. Três estão no caminho da menina; os outros quatro são para quem quiser explorar.
export const observar = {
  fogo: { alvo: 'a fogueira', nome: 'Fogueira', ver: 'As pedras em volta impedem o fogo de se espalhar.', saber: 'Restos de fogueiras com centenas de milhares de anos já foram achados na África e em outras regiões.' },
  ovos: { alvo: 'os ovos de avestruz', nome: 'Ovos de avestruz', ver: 'As cascas guardam água.', saber: 'Na África do Sul, foram achadas cascas gravadas há cerca de 60 mil anos, que podem ter guardado água. No jogo, adiantamos essa história.' },
  oficina: { alvo: 'a oficina de pedra', nome: 'Oficina de pedra', ver: 'Há lascas por toda parte. Alguém trabalhou aqui ontem.', saber: 'Pelas lascas que sobram, os arqueólogos descobrem como a ferramenta foi feita.' },
  varal: { alvo: 'o varal de carne', nome: 'Varal de carne', ver: 'As tiras secam ao sol e ao vento.', saber: 'Carne seca demora mais para estragar. Muitos povos ainda conservam alimentos assim.' },
  cupinzeiro: { alvo: 'o cupinzeiro', nome: 'Cupinzeiro', ver: 'Parece uma pedra, mas é uma construção de terra.', saber: 'Insetos bem pequenos trabalham juntos para erguer essas torres. Na savana africana, algumas passam de cinco metros.' },
  baoba: { alvo: 'o baobá', nome: 'Baobá', ver: 'O tronco é tão largo que esconde uma pessoa.', saber: 'O baobá guarda muita água no tronco e resiste à seca. Alguns viveram mais de mil anos.' },
  pegadas: { alvo: 'as pegadas', nome: 'Pegadas', ver: 'São cascos de gazela, e todos vão para o rio.', saber: 'Ler pegadas é ler o território: elas contam que animal passou, para onde foi e onde há água.' }
};

// As cartas guardam as explicações no Diário, para ler depois ou em aula.
export const cartas = {
  camadas: { nome: 'As camadas do solo', texto: 'O solo se acumula em camadas. Quando ninguém as revirou, as mais fundas costumam ser as mais antigas. Por isso, quem escava anota onde estava cada objeto.' },
  fossil: { nome: 'Crânio fossilizado', texto: 'Com o passar de milhares de anos, minerais podem ocupar o lugar do osso, que endurece como pedra. Os fósseis mais antigos conhecidos da nossa espécie têm cerca de 300 mil anos e foram achados em Jebel Irhoud, no Marrocos.' },
  biface: { nome: 'Pedra lascada', texto: 'Uma ferramenta talhada nos dois lados, chamada biface. Servia para cortar carne, madeira e peles. Foi usada por mais de um milhão de anos.' },
  leao: { nome: 'O fogo e os animais', texto: 'Os leões enxergam muito bem no escuro e percebem movimentos de longe. O fogo afastava os animais, aquecia o grupo, iluminava a noite e cozinhava os alimentos.' },
  abrigo: { nome: 'Abrigo de galhos', texto: 'Uma construção leve, feita com o que existe por perto. Um povo nômade pode deixá-la para trás e erguer outra no próximo acampamento.' },
  pixel: { nome: 'Pixel', texto: 'Cada quadradinho da mensagem é um pixel, o menor ponto de uma imagem digital. O computador guarda números que dizem qual é a cor de cada um. Vocês fizeram o caminho contrário: dos números para a imagem.' },
  ocre: { nome: 'Ocre', texto: 'Terra colorida, rica em ferro, usada como tinta. As gravuras em ocre da caverna de Blombos, na África do Sul, têm mais de 70 mil anos. No jogo, adiantamos um pouco essa história.' },
  mito: { nome: 'Mito de origem', texto: 'Uma história que um povo conta para explicar de onde veio e o que considera importante. Cada povo tem a sua, e todas merecem respeito.' }
};

// "curto" é o botão; "texto" vai para a ficha do povo
export const porques = [
  { id: 'agua', curto: 'Perto da água', texto: 'Está perto da água, mas fora da parte que alaga.', sim: 'Água por perto, e longe da cheia.', nao: 'O rio está longe daqui.' },
  { id: 'alto', curto: 'No alto', texto: 'O terreno é mais alto, e de lá se vê longe.', sim: 'Do alto, dá para ver animais, água e outros grupos.', nao: 'Este ponto não é mais alto.' },
  { id: 'fogo', curto: 'Perto do fogo', texto: 'Está perto do fogo, que aquece e afasta os animais.', sim: 'O fogo aquece e protege.', nao: 'A fogueira ficou distante.' },
  { id: 'espaco', curto: 'Com espaço livre', texto: 'Fica afastado da fogueira, com espaço para o grupo se espalhar.', sim: 'O grupo pode crescer, e as fagulhas não chegam ao capim.', nao: 'O abrigo ficou bem junto da fogueira.' }
];

export const dicaPorque = 'Olhem em volta: o rio, o fogo, a altura e o espaço.';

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
  ['O que o chão guarda', 'História: escavar e fazer uma ferramenta'],
  ['Ler a paisagem', 'Geografia: ler o lugar, escapar do leão e erguer o abrigo'],
  ['A mensagem na pedra', 'Inclusão Digital: decifrar a pedra e criar o símbolo'],
  ['Pegadas na savana', 'Observar: achar a menina pelas marcas do chão'],
  ['A noite do mito', 'Contar a origem do povo e fechar a ficha']
];

export const missoes = {
  1: { disciplina: 'História', nome: 'O que o chão guarda' },
  2: { disciplina: 'Geografia', nome: 'Ler a paisagem' },
  3: { disciplina: 'Inclusão Digital', nome: 'A mensagem na pedra' },
  4: { disciplina: 'Observação', nome: 'Pegadas na savana' },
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
// "chama" diz o que procurar; "conta", o que aquela marca da paisagem revela. As duas são faladas pelo ancião.
export const pistas = {
  rio: { nome: 'o rio', chama: 'Sigam a seta e achem o rio.', conta: 'Perto da água, tudo fica verde. Por isso, os animais vêm beber aqui.' },
  arvores: { nome: 'a acácia', chama: 'Agora, a acácia: a árvore de copa larga.', conta: 'A chuva aqui demora meses. Por isso, a raiz dela busca água lá no fundo.' },
  montes: { nome: 'o monte', chama: 'Olhem bem longe. O que aparece lá?', conta: 'Aquele monte não muda de lugar. Quem viaja se guia por ele.' },
  animais: { nome: 'as zebras', chama: 'E ali, quem está comendo?', conta: 'Zebras! Onde há capim, há caça. E onde há caça, há leão.' }
};

export const textosMapa = {
  comparar: 'Qual região tem tudo isso?',
  partida: 'De onde vieram os avós do nosso povo?',
  partidaSobre: 'Escolha livre da dupla',
  acerto: 'É aqui, no Vale do Rift, no leste da África.'
};

// "comparar" aparece quando a dupla escolhe a região errada na comparação. "motivo" vai para a ficha do povo.
export const regioes = {
  rift: { nome: 'Vale do Rift', texto: 'Savanas, rios, lagos e montes.', motivo: 'Tem lagos, rios e savanas com muitos animais' },
  nilo: { nome: 'Vale do Nilo', texto: 'Um rio que cruza o deserto.', motivo: 'O rio garante água e terra fértil no meio do deserto', comparar: 'No Nilo, logo depois do rio começa o deserto.' },
  saara: { nome: 'Saara verde', texto: 'Hoje é deserto. Já teve lagos e capim.', motivo: 'Em períodos úmidos, teve lagos, capim e animais', comparar: 'Hoje, o Saara é um deserto. Aqui há acácias e capim.' },
  costa: { nome: 'Costa sul', texto: 'Mar, cavernas e mariscos.', motivo: 'As cavernas dão abrigo, e o mar oferece alimento', comparar: 'Na costa sul, vocês veriam o mar.' }
};

// ---------- missão 3: imagem e código
// Cada linha é uma fileira do desenho: 1 é quadradinho pintado, 0 é vazio.
export const mensagem = {
  desenho: ['0001000', '0011100', '0011100', '0111110', '0111110', '0111110', '0011100'],
  titulo: 'É uma gota: há água por perto!',
  texto: 'De números a imagem: é assim que o computador guarda desenhos.'
};
export const tintas = [['Apagar', null], ['Ocre vermelho', '#a5341a'], ['Ocre amarelo', '#dd9a2e'], ['Carvão', '#2b1c18'], ['Argila branca', '#f5ead4']];
export const perguntasDigital = [
  {
    pergunta: 'Outro grupo quer usar o nosso símbolo. O que ele deve fazer antes?',
    opcoes: ['Pedir permissão e dizer quem criou', 'Copiar sem contar', 'Dizer que o desenho é dele'],
    certa: 0,
    dica: 'O que vocês gostariam que ele fizesse?',
    explicacao: 'Na internet também é assim: todo desenho tem autor.'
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
    pergunta: 'Os ossos do rio e a nossa história falam da origem. Qual é a diferença?',
    opcoes: ['Os ossos são provas; o mito mostra em que acreditamos', 'Não há diferença', 'O mito não serve para nada'],
    certa: 0,
    dica: 'Um deles pode ser medido. O outro mostra a nossa crença.',
    explicacao: 'A ciência estuda provas. O mito mostra crenças e valores.'
  }
];
