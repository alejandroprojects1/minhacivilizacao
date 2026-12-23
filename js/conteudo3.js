// TEXTOS E PERGUNTAS DA JORNADA 3: MIGRAÇÕES
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
// {povo} é trocado pelo nome do povo da dupla.
//
// A pergunta da jornada é: por que partir e por onde seguir?
// Partir quase nunca tem um motivo só, e quem parte encontra outras pessoas pelo caminho.

export const etapas3 = [
  ['Por que partir?', 'História: ler os sinais e decidir em grupo'],
  ['Por onde seguir?', 'Geografia: orientação, escala e barreiras'],
  ['O encontro e a travessia', 'História: trocar, aprender e cruzar o mar'],
  ['O mapa digital', 'Inclusão Digital: marcar as paradas da rota'],
  ['Quem parte, quem chega', 'As migrações de ontem e de hoje']
];
export const missoes3 = {
  1: { disciplina: 'História', nome: 'Por que partir?', resumo: 'Vocês leram os sinais da terra e descobriram que uma migração costuma ter vários motivos ao mesmo tempo.' },
  2: { disciplina: 'Geografia', nome: 'Por onde seguir?', resumo: 'Vocês acharam os pontos cardeais pelo sol, mediram a rota com a escala e compararam as barreiras do caminho.' },
  3: { disciplina: 'História', nome: 'O encontro e a travessia', resumo: 'Vocês encontraram outro povo, trocaram objetos e saberes e, com a ajuda dele, cruzaram o mar.' },
  4: { disciplina: 'Inclusão Digital', nome: 'O mapa digital', resumo: 'Vocês montaram um mapa com imagens e legendas que explicam cada parada da rota.' },
  5: { disciplina: 'Encerramento', nome: 'Quem parte, quem chega' }
};
export const abertura3 = ['Muitas estações depois.', 'A chuva atrasou. Depois, quase não veio.'];

export const falas3 = {
  semNome: ['Que bom ver você de pé tão cedo. Me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    '{povo}, esta terra já nos deu muito. Agora, ela está mudando. Alguns querem partir. Outros querem ficar.',
    'Antes de decidir, é preciso entender. A luz mostra três sinais: pergunte o que cada um conta.',
    'Quem pergunta recebe ajuda: o próprio lugar mostra o que ele lembra.'
  ],
  conta1: ['Você leu os três sinais. Vamos ver se eles contam a mesma história para nós dois.'],
  populacao: ['Então está decidido: uma parte do povo vai partir. Mas quantas pessoas devem ir?'],
  rosa: ['Para não andar em círculos, é preciso saber para que lado seguimos. Vá até a vara fincada na areia: ela e o sol vão ajudar você.'],
  aposRosa: ['Agora você sabe se orientar. Falta a distância. Os antigos deixaram este desenho da terra e uma corda com nós.'],
  encontro: ['Há fumaça na praia. Outro povo vive lá e conhece o mar melhor do que nós. Vá até eles.'],
  outraMargem: ['Chegamos. Aqui choveu: há capim, água doce e pegadas de animais. A terra de onde viemos ficou do outro lado do mar.'],
  mapa: [
    'Nenhum de nós verá o fim deste caminho. Os filhos dos nossos filhos vão continuar.',
    'Nos meus sonhos, eu vejo a terra inteira, vista do alto. Vamos marcar nela a rota do nosso povo?',
    'Cada parada pede três respostas: por que chegamos, o que encontramos e por que partimos.'
  ],
  conta4: ['Qualquer pessoa consegue ler o seu mapa e entender os motivos. E o que ele contou para você?'],
  hoje: ['Sonhei de novo com o futuro. As pessoas continuam partindo e chegando. Mas nem toda partida é igual. Olhe com cuidado e me diga: por que cada uma partiu?'],
  geracoes: ['Olhe para a praia. São os que vieram antes e os que ainda vão vir.', 'Uma caminhada que nenhuma pessoa fez sozinha, e que muita gente fez junta.'],
  fim: ['Guarde isso, {povo}: quem chega traz saberes, e quem recebe também aprende.', 'Este lugar tem água, terra boa e sementes que nascem onde caem. Será que vale a pena ficar?'],
  dicas: {
    sinais: 'Siga a luz. São três sinais: na lagoa, nos arbustos e no acampamento.',
    rosa: 'A vara fincada na areia fica à esquerda do acampamento, a caminho da praia.',
    encontro: 'O outro povo está na praia, à direita. Vá com calma e com as mãos à mostra.',
    troncos: 'O mar deixa troncos na areia. A seta mostra o mais próximo.',
    jangada: 'Leve tudo para a beira da água, onde está a luz.',
    travessia: 'A jangada está pronta. Suba nela, na beira da água.',
    fim: 'Esta jornada terminou. Descanse. Um dia, o nosso povo vai pensar se vale a pena ficar.'
  },
  outros: {
    'Mulher do grupo': 'Ontem andei metade do dia para encher uma única cabaça de água.',
    'Menina': 'E se do outro lado tiver um bicho que ninguém nunca viu? Eu quero ver!',
    'Menino': 'Eu tenho medo de ir. Mas tenho mais medo de ficar sozinho.',
    'Caçador': 'As gazelas foram embora há duas luas. Os animais sabem ler a terra antes de nós.',
    'Mãe': 'Meu filho nasceu aqui. Vou contar a ele como era este lugar, para ele não esquecer.',
    'Jovem': 'Minha irmã vai ficar com a outra parte do grupo. Combinamos um sinal para nos reencontrar.',
    'Pescadora': 'O mar parece igual todos os dias, mas a água muda de caminho duas vezes por dia.',
    'Pescador': 'Do outro lado também há terra. Quando o céu está limpo, dá para ver.',
    'Criança da costa': 'Você fala engraçado! Eu também devo falar, para você.'
  },
  // o que as pessoas dizem depois da travessia
  outrosDepois: {
    'Mulher do grupo': 'Aqui a água fica perto. Enchi três cabaças antes de o sol subir.',
    'Menina': 'Já achei um inseto que ninguém do grupo conhece. Vou dar um nome a ele!',
    'Menino': 'Eu tive medo no mar. Mas a corda aguentou, e a gente também.',
    'Caçador': 'Há rastros por toda parte. Preciso aprender como os animais andam aqui.',
    'Mãe': 'Meu filho vai crescer nesta margem. Vou contar a ele como era a outra.',
    'Jovem': 'Deixei três pedras empilhadas na praia de lá. É o sinal para a minha irmã.'
  }
};

// ---------- etapa 1: os sinais de que é hora de partir
export const sinais3 = {
  lagoa: { alvo: 'a lagoa', nome: 'Lagoa seca', causa: 'Água', pergunta: 'O chão da lagoa está rachado, e há espinhas de peixe no meio. O que isso conta?', opcoes: ['A água sumiu aos poucos, e a seca já dura bastante tempo', 'Alguém quebrou o chão com pedras', 'A lagoa nunca teve água'], certa: 0, dica: 'Se há espinhas de peixe, o que existia aqui antes?', explicacao: 'A lama racha quando seca devagar. Os peixes mostram que ali havia água. Sem água, ninguém consegue ficar.' },
  arbustos: { alvo: 'os arbustos', nome: 'Arbustos sem frutos', causa: 'Alimento', pergunta: 'Os arbustos estão secos, e os galhos baixos foram todos colhidos. O que isso conta?', opcoes: ['As plantas mudaram de lugar sozinhas', 'Os frutos deste lugar são venenosos', 'Há menos alimento, e o grupo já colheu tudo o que alcançava'], certa: 2, dica: 'Quem colheu os galhos baixos? E por que não nasceram outros frutos?', explicacao: 'Com pouca chuva, nascem menos frutos. E, quanto mais tempo o grupo fica, menos sobra em volta.' },
  abrigos: { alvo: 'os abrigos novos', nome: 'Abrigos novos', causa: 'População', pergunta: 'O grupo ergueu mais abrigos, e há crianças por toda parte. O que isso conta?', opcoes: ['O grupo está fugindo de um animal', 'O grupo cresceu e precisa de mais água e comida', 'As pessoas trocam de casa todos os dias'], certa: 1, dica: 'Compare: a terra dá menos, e há mais gente para comer.', explicacao: 'Uma população maior precisa de mais recursos. Muitas vezes, parte do grupo saía para procurar outro lugar.' }
};
export const perguntasCausas = [
  { pergunta: 'Você viu a lagoa seca, os arbustos vazios e os abrigos novos. Por que, então, vamos partir?', opcoes: ['Por um único motivo: a falta de água', 'Por vários motivos que se juntaram', 'Sem motivo nenhum, só por costume'], certa: 1, dica: 'Um sinal sozinho já bastaria? E os três ao mesmo tempo?', explicacao: 'Uma migração quase sempre tem várias causas: clima, alimento, população, conflitos e também a curiosidade.' },
  { pergunta: 'Alguém do futuro vai dizer: "Os primeiros humanos saíram da África em uma única viagem". O que você responderia?', opcoes: ['Que foram muitas saídas, em tempos diferentes, ao longo de gerações', 'Que é verdade: todos saíram no mesmo dia', 'Que ninguém nunca saiu da África'], certa: 0, dica: 'Nem todos aqui querem partir agora. Alguns vão depois, outros vão ficar.', explicacao: 'Grupos saíram e voltaram várias vezes. A maior dispersão aconteceu entre cerca de 70 e 50 mil anos atrás. E muita gente permaneceu na África.' },
  { pergunta: 'O que é migrar?', opcoes: ['Passear e voltar no mesmo dia', 'Trocar o nome do povo', 'Mudar-se de um lugar para viver em outro'], certa: 2, dica: 'Pense no que vamos fazer: é um passeio?', explicacao: 'Migrar é mudar o lugar onde se vive. Pode ser para perto ou para longe, por escolha ou por necessidade.' }
];
export const populacao = {
  pergunta: 'Quantas pessoas vão partir?', sobre: 'Escolha da dupla: aqui não há resposta errada',
  opcoes: [
    ['Cerca de 30 pessoas', 'Um grupo pequeno anda depressa e precisa de pouca comida. Mas cada pessoa que adoece faz muita falta.', 30],
    ['Cerca de 60 pessoas', 'Dá para dividir as tarefas e cuidar das crianças. Será preciso achar bastante água em cada parada.', 60],
    ['Cerca de 120 pessoas', 'Um grupo grande se protege melhor e guarda muitos saberes. Mas esgota depressa os recursos do lugar.', 120]
  ]
};

// ---------- etapa 2: orientação, escala e barreiras
export const orientacao = [
  { titulo: 'Onde fica o leste? Vire-se para ele.', lado: 'leste', dica: 'O sol nasce para os lados do leste. Procure-o no céu.', certo: 'Isso! O sol nasce para os lados do leste.' },
  { titulo: 'E o norte? Vire-se para ele.', lado: 'norte', dica: 'De frente para o leste, o norte fica à sua esquerda.', certo: 'É esse o norte! De frente para o leste, ele fica à esquerda.' },
  { titulo: 'Olhe para o mar. Agora, vire-se para o oeste.', lado: 'oeste', dica: 'O oeste fica do lado contrário ao do sol nascente.', certo: 'Certo! O oeste fica atrás de quem olha para o leste.' }
];
export const errouLado = 'Você está olhando para o {lado}.';
export const cartaRosa = 'A sombra da vara aponta para o lado contrário ao do sol. De manhã, ela aponta para o oeste.';
export const rota3 = {
  titulo: 'Duas rotas, uma corda', legenda: 'Cada nó da corda vale 500 km',
  medir: 'Meçam a rota do sul: toquem em cada nó, a partir do acampamento.',
  distancia: { sobre: 'A escala da corda', pergunta: 'A corda deu 3 nós, e cada nó vale 500 km. Qual é a distância?', opcoes: ['500 km', '1 500 km', '3 000 km'], certa: 1, dica: 'Somem 500 km para cada nó: 500 mais 500 mais 500.', explicacao: 'São 3 vezes 500, ou seja, 1 500 km. Andando 15 km por dia, seriam 100 dias de caminhada.' },
  escolha: { sobre: 'As barreiras do caminho', pergunta: 'Norte: 10 nós pelo deserto. Sul: 3 nós pela costa, com um braço de mar. Por onde seguir?', opcoes: ['Pelo norte: mais longo é melhor', 'Tanto faz: no mapa, tudo é perto', 'Pelo sul: é mais curta e tem alimento'], certa: 2, dica: 'Comparem a distância e pensem em quantos dias o grupo ficaria sem água.', explicacao: 'A costa tem alimento. Mas o mar também é uma barreira: vamos precisar de ajuda.' }
};

// ---------- etapa 3: o encontro com o Povo da Costa
export const encontro = {
  aproximar: [{ pergunta: 'Eles viram você. Ninguém fala a sua língua. O que você faz primeiro?', opcoes: ['Corro na direção deles, gritando', 'Levanto a lança para mostrar força', 'Paro longe, mostro as mãos vazias e espero'], certa: 2, dica: 'Se um desconhecido chegasse ao nosso acampamento, o que deixaria você tranquilo?', explicacao: 'Gestos calmos são entendidos por muitos povos. Encontros podiam virar troca, aprendizado, união ou disputa. O começo fazia diferença.' }],
  pescadora: ['*Ela aponta para o mar, depois para você, e sorri.*', 'A Pescadora mostra o que falta ao povo dela. Vocês têm uma bolsa com quatro coisas.'],
  titulo: 'A troca',
  bolsa: { couro: 'Couro macio', brasa: 'Brasa acesa', contas: 'Contas de ovo de avestruz', lasca: 'Pedra lascada' },
  rodadas: [
    { quer: 'brasa', mostra: 'A fogueira deles se apagou com o vento. As crianças estão com frio.', ganho: 'Corda trançada', texto: 'Em troca da brasa, ela ensina a trançar corda com fibras de planta.' },
    { quer: 'couro', mostra: 'Um pescador cortou os pés nas pedras da praia.', ganho: 'Leitura das marés', texto: 'Em troca do couro para os pés, ele conta em que hora a água fica calma.' },
    { quer: 'contas', mostra: 'A menina olha o colar de vocês e aponta para o próprio pescoço.', ganho: 'Amizade', texto: 'O colar passa de um pescoço a outro. É um sinal de que os dois povos se conhecem.' }
  ],
  errou: 'Isso não resolve o que eles mostraram. Olhem de novo.',
  relacao: { pergunta: 'Que relação o povo de vocês quer ter com o Povo da Costa?', sobre: 'Escolha da dupla: aqui não há resposta errada',
    opcoes: [
      ['Aliança', 'Os dois povos se ajudam nos tempos difíceis. Em troca, cada um assume um compromisso com o outro.'],
      ['Trocas em cada estação', 'Os povos se encontram de tempos em tempos para trocar objetos, saberes e notícias.'],
      ['Uma parte segue junto', 'Algumas famílias se unem e partem juntas. O povo aprende outra língua e outros costumes.']
    ] },
  jangada: ['A Pescadora desenha na areia: troncos lado a lado, amarrados com a corda.', 'O mar deixou quatro troncos na praia. Juntem todos e levem até a beira da água.']
};
// os passos têm uma ordem: a dupla escolhe o que vem primeiro
export const perguntaObra = { sobre: 'A ordem dos passos', titulo: 'O que fazer agora?', guia: 'Toquem no passo que vem primeiro.', errou: 'Ainda não. Um passo depende do outro: o que precisa estar pronto antes?', pronto: 'A jangada está pronta!', botao: 'Continuar' };
export const obraJangada = [['Alinhar os troncos', 'Os troncos ficam lado a lado, para a jangada não virar.'], ['Amarrar com a corda', 'A corda que vocês aprenderam a trançar segura tudo.'], ['Colocar o remo e a carga', 'Água, comida e brasa: só o que é preciso para a travessia.']];
export const travessia = { inicio: 'A correnteza empurra a jangada. Levem-na até a luz e desviem das pedras.', toque: 'Arraste o polegar esquerdo para os lados para remar.', teclas: 'Use A e D para remar.', bateu: 'A jangada raspou na pedra, mas a corda aguentou!', meio: 'Metade do caminho! Os golfinhos vieram ver quem passa.', fim: ['Ninguém dormiu. Ao clarear, os pés tocaram a areia do outro lado.'] };

// ---------- etapa 4: o mapa digital. Em cada lugar, a primeira opção de cada linha é a que combina com a ficha.
export const linhasParada = [['chegou', 'Chegou porque'], ['achou', 'Encontrou'], ['partiu', 'Partiu porque']];
export const paradas = {
  arabia: { nome: 'Sul da Arábia', lon: 53, lat: 17.5, tempo: 'há mais de 50 mil anos', segue: ['india', 'europa'], texto: 'Hoje é deserto. Mas houve épocas de chuva em que a Arábia teve rios, lagos e capim.', chegou: ['cruzou o mar por um trecho estreito', 'veio de avião'], achou: ['rios e lagos, em uma época de chuva', 'gelo e neve o ano inteiro'], partiu: ['as chuvas diminuíram, e a terra secou', 'não havia espaço na cidade'] },
  india: { nome: 'Sul da Ásia', lon: 78, lat: 15, tempo: 'há cerca de 50 mil anos', segue: ['sudeste'], texto: 'Seguindo a costa, os grupos encontravam peixe, marisco e água doce na foz dos rios. No interior, havia matas e campos.', chegou: ['seguiu a costa, onde havia alimento', 'procurava ouro para vender'], achou: ['praias, matas e rios', 'uma terra sem água nenhuma'], partiu: ['o grupo cresceu, e uma parte seguiu adiante', 'todos quiseram voltar no mesmo dia'] },
  sudeste: { nome: 'Sudeste Asiático', lon: 102, lat: 15, tempo: 'há mais de 45 mil anos', segue: ['australia', 'china'], texto: 'O mar estava mais baixo do que hoje. Onde agora há muitas ilhas, existia uma grande terra coberta de floresta quente e úmida.', chegou: ['o mar mais baixo deixava andar por terra', 'uma ponte de ferro ligava as ilhas'], achou: ['florestas quentes, com muita chuva', 'um deserto de areia'], partiu: ['buscava novos lugares para caçar e coletar', 'a floresta foi vendida'] },
  australia: { nome: 'Norte da Austrália', lon: 133, lat: -13, tempo: 'há cerca de 50 mil anos ou mais', segue: [], fica: true, texto: 'Mesmo com o mar mais baixo, foi preciso navegar. Os povos aborígenes vivem ali desde então e têm uma das culturas vivas mais antigas do mundo.', chegou: ['soube navegar em mar aberto', 'achou um caminho todo por terra'], achou: ['cangurus e outros animais que não conhecia', 'elefantes e girafas'], partiu: ['aprendeu a viver ali, e seus descendentes ainda estão lá', 'o mar secou para sempre'] },
  europa: { nome: 'Sudeste da Europa', lon: 25, lat: 43, tempo: 'há cerca de 45 mil anos', segue: ['siberia'], texto: 'Fazia muito frio. Já vivia ali outro grupo humano, os neandertais. Os dois se encontraram e tiveram filhos: muita gente hoje guarda um pouco dessa herança.', chegou: ['seguiu os vales e as manadas', 'fugia do calor das cidades'], achou: ['frio e outro grupo humano, os neandertais', 'uma terra onde ninguém jamais tinha vivido'], partiu: ['seguiu as manadas pelos campos frios', 'aprendeu a dirigir'] },
  china: { nome: 'Norte da China', lon: 116, lat: 40, tempo: 'há cerca de 40 mil anos', segue: ['siberia'], texto: 'Os invernos eram longos. Para viver no frio, as pessoas costuravam roupas de pele. Em sítios da região, de vários períodos, há agulhas feitas de osso.', chegou: ['subiu para o norte atrás de caça', 'queria ver a Grande Muralha'], achou: ['invernos longos, que pediam roupa costurada', 'calor e praias tropicais'], partiu: ['as manadas iam cada vez mais para o norte', 'a agulha de osso quebrou'] },
  siberia: { nome: 'Sibéria', lon: 135, lat: 68, tempo: 'há mais de 30 mil anos', segue: ['beringia'], texto: 'Um dos lugares mais frios do planeta. As pessoas usavam peles costuradas e aproveitavam ossos e presas de mamute.', chegou: ['aprendeu a se proteger do frio extremo', 'procurava um lugar para plantar milho'], achou: ['mamutes, renas e um frio enorme', 'florestas quentes e úmidas'], partiu: ['seguiu os animais por terras geladas a leste', 'a neve derreteu em um só dia'] },
  beringia: { nome: 'Beríngia', lon: 191, lat: 65, tempo: 'há mais de 20 mil anos', segue: ['norte'], texto: 'Hoje há mar entre a Ásia e a América. Na época do gelo, o nível do mar era mais baixo, e uma larga faixa de terra unia os dois continentes.', chegou: ['o mar mais baixo descobriu uma faixa de terra', 'construiu um navio de metal'], achou: ['campos frios, com capim e grandes animais', 'um vulcão que cobria tudo de fogo'], partiu: ['o gelo foi abrindo caminhos para o sul', 'a América ainda não existia'] },
  norte: { nome: 'América do Norte', lon: 254, lat: 33, tempo: 'há mais de 20 mil anos', segue: ['brasil', 'chile'], texto: 'Em White Sands, nos Estados Unidos, há pegadas de pessoas na lama de um antigo lago. Pesquisas indicam mais de 20 mil anos. Muitas são de jovens e crianças.', chegou: ['seguiu a costa ou os vales sem gelo', 'veio nas caravelas de Colombo'], achou: ['lagos, com pegadas de animais enormes', 'prédios abandonados'], partiu: ['parte do grupo continuou para o sul', 'as pegadas apagaram o caminho'] },
  brasil: { nome: 'Serra da Capivara, no Brasil', lon: -42.5, lat: -8.5, tempo: 'há mais de 12 mil anos', segue: [], fica: true, texto: 'No Piauí, paredões guardam milhares de pinturas de caçadas, danças e animais. Alguns pesquisadores acham que a ocupação é bem mais antiga, e o debate continua.', chegou: ['gerações atravessaram a América até aqui', 'chegou com Cabral, em 1500'], achou: ['paredões de pedra, bons para abrigo e pintura', 'um lugar sem nenhum animal'], partiu: ['aprendeu a viver ali e deixou sua arte na pedra', 'a pedra era macia demais'] },
  chile: { nome: 'Monte Verde, no Chile', lon: -73, lat: -41.5, tempo: 'data em debate', segue: [], fica: true, texto: 'Aqui se conservaram abrigos de madeira, plantas medicinais e até algas. Por décadas, o sítio foi datado em cerca de 14 mil anos. Em 2026, um estudo propôs uma idade bem menor, e outros pesquisadores discordam.', chegou: ['seguiu o litoral do Pacífico para o sul', 'atravessou o Atlântico a nado'], achou: ['um riacho, bosques e o mar por perto', 'areia quente e camelos'], partiu: ['ergueu abrigos e conhecia as plantas do lugar', 'usava as algas como dinheiro'] }
};
// o nome do lugar com o artigo, para usar no meio de uma frase
export const comArtigo = id => (id === 'chile' ? '' : /^(siberia|beringia|norte|brasil)$/.test(id) ? 'a ' : 'o ') + paradas[id].nome;
export const mapaDigital = {
  minimo: 4, titulo: 'A rota do nosso povo', escolher: 'Para onde o povo seguiu? Toquem no mapa.',
  aviso: 'Este mapa tem o oceano Pacífico no meio. Assim, a rota inteira cabe nele.',
  pergunta: 'Para que lado fica {lugar}?', erroLado: 'No mapa, o norte fica em cima, e o leste, à direita.',
  erro: 'Releiam a ficha: algo não combina com ela.', ok: 'A parada explica os três porquês.',
  encerrar: 'Terminar a rota aqui', geracoes: 'Entre uma parada e outra, passaram-se muitas gerações.',
  // o que aparece enquanto o povo anda no mapa
  passam: ['Partem os avós, com os filhos nos braços…', '…os filhos crescem no caminho…', '…os netos seguem adiante…', '…e os netos dos netos chegam.'],
  escrever: 'O que o povo de vocês aprendeu no caminho?', nota: 'O texto vai aparecer no mapa. Não usem nomes de vocês.', modelo: 'Aprendemos que cada lugar pede um jeito de viver.'
};
// ---------- os lugares que a dupla visita em 3D, um para cada clima
// "de" diz qual clima cada parada tem; cada clima é visitado uma vez, na primeira parada em que ele aparece.
// "linha" é a linha da ficha que a visita já respondeu.
export const climas3 = {
  de: { arabia: 'seco', india: 'umido', sudeste: 'umido', europa: 'frio', china: 'frio', siberia: 'neve', beringia: 'frio' },
  // o palpite antes da visita: a distância até o Equador ajuda a prever o clima
  prever: {
    sobre: 'Um palpite antes de chegar', pergunta: 'Que clima vocês esperam {em} {lugar}?', guia: 'Olhem as linhas e as cores do mapa.',
    nomes: { seco: 'Calor seco', umido: 'Calor e chuva', frio: 'Frio e vento', neve: 'Neve e gelo' }, em: { siberia: 'na', beringia: 'na' }, dito: { seco: 'calor seco', umido: 'calor e chuva', frio: 'frio e vento', neve: 'neve e gelo' },
    certo: 'Você esperava {palpite}. Acertou!', errado: 'Você esperava {palpite}, mas encontrou {clima}.',
    porque: { seco: 'Perto dos trópicos, há uma faixa de ar seco. É nela que ficam muitos desertos.', umido: 'Perto do Equador, o Sol aquece muito. E o vento que vem do mar traz chuva.', frio: 'Longe do Equador, o Sol chega inclinado e aquece menos. E ainda era a época do gelo.', neve: 'Perto do Círculo Polar, o Sol passa baixo no céu e quase não aquece. E ainda era a época do gelo.' }
  },
  linha: { arabia: 'partiu' }, viu: 'Vocês viram isto na visita.', gostaria: { sobre: 'Escolha da dupla', pergunta: '{lugar} tem outro clima. Querem conhecer este lugar por dentro?', opcoes: ['Visitar o lugar', 'Fazer só a ficha'] },
  rever: { titulo: 'Os climas do caminho', texto: 'Cada visita leva poucos minutos. Escolham um lugar:', botao: 'Visitar os climas', voltar: 'Voltar' },
  seco: {
    nome: 'Calor seco', lugar: 'Sul da Arábia', medida: 'Calor do corpo', abertura: 'As chuvas diminuíram.', carta: 'lagosVelhos',
    fala: ['Os antigos contam que aqui havia lagos e capim alto. Depois, a chuva foi ficando rara.', 'Precisamos chegar à água. Mas o sol tira a força de quem anda sem parar.'],
    quando: { sobre: 'Decisão da dupla', pergunta: 'Quando vamos andar até a água?', opcoes: [['Agora, com o sol no alto', 'O sol está forte. Vá de sombra em sombra e descanse em cada uma.'], ['Quando o sol baixar', 'Boa ideia. Ainda hoje, muita gente do deserto prefere andar nas horas frescas.']] },
    objetivo: 'Vá até a água, de sombra em sombra', ande: 'Siga a luz até a próxima sombra', descanse: 'Descanse até o calor baixar', cheguem: 'Olhe as margens da água', limite: 'O corpo pediu descanso. Fique na sombra até o calor baixar.', acao: 'Olhar as margens',
    pergunta: { sobre: 'A paisagem conta', pergunta: 'Em volta da água há faixas no chão, uma dentro da outra. O que elas contam?', opcoes: ['Que alguém desenhou círculos na areia', 'Que o lago era grande e foi encolhendo', 'Que a água está subindo agora'], certa: 1, dica: 'Onde a água fica parada, ela deixa uma marca. Qual das faixas é a mais antiga?', explicacao: 'Cada faixa foi a margem do lago em uma época. A paisagem guarda o porquê da partida: com menos chuva, a água já não bastava para todos.' },
    dica: 'Siga a luz de sombra em sombra. Na sombra, espere o calor do corpo baixar.', outros: { 'Mãe': 'Levo água em ovos de avestruz. Cada gole é dividido.', 'Caçador': 'Os animais também procuram a sombra. Ao meio-dia, nada se mexe aqui.' }
  },
  umido: {
    nome: 'Calor úmido e chuva', lugar: 'Sudeste Asiático', medida: null, abertura: 'Faz calor, e chove quase todo dia.', carta: 'estacas',
    fala: ['Aqui o ar é pesado, e a chuva não pede licença. Em pouco tempo, a água cobre o chão.', 'Precisamos de um abrigo que sirva para este lugar. Junte bambu, folhas largas e cipó.'],
    objetivo: 'Junte bambu, folhas e cipó', contagem: '{n} de 3: siga a seta', feixes: [['Bambu', 'Pegar o bambu', 'Bambu: leve, oco e muito forte.'], ['Folhas', 'Pegar as folhas', 'Folhas largas: a chuva escorre por elas.'], ['Cipó', 'Pegar o cipó', 'Cipó: amarra tudo, sem prego nenhum.']],
    obra: 'Erga o abrigo na clareira', acao: 'Erguer o abrigo',
    passos: [
      { pergunta: 'Onde fica o piso do abrigo?', opcoes: ['No alto, sobre estacas', 'Direto no chão'], certa: 0, errado: 'A água cobriu o piso.', dica: 'Olhem como a chuva alaga o chão. Onde o piso ficaria seco?', explicacao: 'No alto, a água passa por baixo, e o ar refresca o piso.' },
      { pergunta: 'Como fica o telhado?', opcoes: ['Bem inclinado', 'Reto, sem inclinação'], certa: 0, errado: 'A água ficou parada em cima e vazou.', dica: 'A chuva precisa ir embora do telhado. Por onde ela corre?', explicacao: 'No telhado inclinado, a chuva escorre pelas folhas e não pinga lá dentro.' },
      { pergunta: 'E os lados do abrigo?', opcoes: ['Abertos, para o vento passar', 'Bem fechados, sem entrada de ar'], certa: 0, errado: 'Ficou quente e abafado lá dentro.', dica: 'Aqui não faz frio. O que ajuda a aguentar o calor?', explicacao: 'Com os lados abertos, o vento leva embora o calor e a umidade.' }
    ],
    pergunta: { sobre: 'A paisagem conta', pergunta: 'Hoje, na Amazônia, muitas casas ficam sobre estacas. O que essa forma conta?', opcoes: ['Que as pessoas dali só querem ver longe', 'Que quem mora ali constrói pensando nas águas', 'Que o clima obriga todos a fazer casas iguais'], certa: 1, dica: 'O que acontece com o chão quando o rio sobe?', explicacao: 'Por trás da forma há um saber sobre a chuva e o rio. O clima pesa na escolha, mas não decide sozinho: cada povo constrói do seu jeito.' },
    dica: 'Junte os três feixes: bambu, folhas largas e cipó. Depois, erga o abrigo na clareira.', outros: { 'Mãe': 'A pele fica molhada o dia todo, mesmo sem chuva. É o ar daqui.', 'Caçador': 'Aqui não se enxerga longe. A gente caça com os ouvidos.' }
  },
  frio: {
    nome: 'Frio e vento', lugar: 'Sudeste da Europa', medida: 'Frio no corpo', abertura: 'O inverno é longo, e o vento não para.', carta: 'ossos',
    antes: { europa: ['Vimos fumaça no vale. Outro grupo vive aqui há muito mais tempo do que nós.'] },
    fala: ['Aqui, o vento rouba o calor do corpo. Escolher bem o lugar da tenda protege o grupo inteiro.', 'Fincamos varas com tiras de couro. Vá até a primeira e veja o que a tira mostra.'],
    objetivo: 'Veja a tira de couro na vara', primeira: 'Siga a luz até a primeira vara', acao: 'Sentir o vento', venta: ['A tira voa esticada. Aqui, o vento leva embora o calor.', 'Procure uma barreira. O que poderia segurar o vento?'], procure: 'Ache um lugar sem vento', procureN: 'A pedra grande pode ajudar', aindaVenta: 'A tira continua voando. Procure perto da pedra grande.', calmo: ['A tira caiu, parada. A pedra grande segura o vento.', 'Vamos montar a tenda bem aqui.'], limite: 'O frio apertou. Aqueça as mãos no fogo e tente de novo.',
    porta: { sobre: 'A tenda', pergunta: 'Para que lado fica a porta?', opcoes: ['De costas para o vento', 'De frente para o vento'], certa: 0, errado: 'O vento entrou e apagou o fogo.', dica: 'O vento vem do lado da pedra. Por onde ele não consegue entrar?', explicacao: 'Com a porta do lado calmo, o calor do fogo fica na tenda.' },
    pergunta: { sobre: 'A paisagem conta', pergunta: 'O frio era duro, e mesmo assim havia gente vivendo ali. Por quê?', opcoes: ['Porque ninguém sabia que existiam lugares quentes', 'Porque quem sente frio não consegue sair do lugar', 'Porque havia manadas, e as pessoas sabiam fazer abrigo, fogo e roupa'], certa: 2, dica: 'Olhem os animais ao longe e o que o grupo aprendeu a construir.', explicacao: 'O clima pesa, mas não decide sozinho. As pessoas avaliaram o que o lugar oferecia e criaram um jeito de viver nele.' },
    dica: 'As tiras de couro mostram o vento. Procure o lugar em que a tira fica parada, perto da pedra grande.', outros: { 'Caçador': 'O capim daqui alimenta manadas enormes. É por elas que ficamos.', 'Mulher do grupo': 'Duas peles, uma por cima da outra: é o ar entre elas que esquenta.' }
  },
  neve: {
    nome: 'Neve e gelo', lugar: 'Sibéria', medida: 'Frio no corpo', abertura: 'O rio virou gelo. Está tudo branco.', carta: 'agulha',
    fala: ['Aqui, o frio entra por qualquer fresta. E o seu casaco ainda está aberto dos lados.', 'As renas passaram ao amanhecer. Vá até a estaca vermelha e sinta se dá para segui-las assim.'],
    objetivo: 'Vá até a estaca vermelha', estaca: 'O casaco está aberto dos lados', gelou: ['Volte, volte! O vento passou pelas aberturas do casaco.', 'Temos agulha de osso e fio de tendão. Feche essas costuras antes de sair.'],
    costura: { titulo: 'Costurem o casaco', texto: 'Toquem nos furos, de um lado para o outro, a partir da agulha.', erro: 'O fio cruza de um lado para o outro. Qual é o próximo furo?', pronto: 'Costura fechada! Agora o calor do corpo fica dentro da roupa.', botao: 'Vestir o casaco' },
    siga: 'Siga os rastros das renas', sigaN: 'Com o casaco fechado, o frio entra devagar', limite: 'O frio apertou. Aqueça-se no fogo e siga os rastros outra vez.',
    alto: ['Olhe! As renas e, mais atrás, os mamutes.', 'Onde elas estão, há carne, pele e osso. Por isso o nosso povo aprendeu a viver aqui.'],
    pergunta: { sobre: 'A paisagem conta', pergunta: 'No sul da Sibéria foi achada uma agulha de osso, com mais de 40 mil anos e um furo na ponta. O que ela conta?', opcoes: ['Que o osso servia para pescar no verão', 'Que as pessoas costuravam roupas para aguentar o frio', 'Que alguém perdeu um brinquedo'], certa: 1, dica: 'Para que serve o furo de uma agulha?', explicacao: 'Um objeto pequeno revela um modo de vida inteiro: caçar, preparar o couro e costurar. Foi assim que as pessoas puderam morar no gelo.' },
    dica: 'Siga as marcas de casco na neve. Se o frio apertar, volte para perto do fogo.', outros: { 'Caçador': 'Casco redondo e aberto: é rena. Ela anda sobre a neve quase sem afundar.', 'Mulher do grupo': 'O fio de tendão incha quando molha e tapa o furo da agulha. Aprendi com a minha avó.' }
  }
};
// uma pergunta de Geografia sobre o mapa e uma de Inclusão Digital; as outras só entram se houver erro
export const perguntasClima = [
  { pergunta: 'O sul da Arábia e o Sudeste Asiático ficam quase à mesma distância do Equador. Um é seco, e o outro, chuvoso. O que isso mostra?', opcoes: ['Que o mapa está errado', 'Que o mar, os ventos e o relevo também mudam o clima', 'Que o Equador não tem nada a ver com o clima'], certa: 1, dica: 'De onde vem a água que chove no Sudeste Asiático?', explicacao: 'Quanto mais longe do Equador, menos calor do Sol. Mas o mar, os ventos e as montanhas também decidem onde chove.' },
  { pergunta: 'Por que faz tanto frio perto do Círculo Polar?', opcoes: ['Porque ninguém mora lá', 'Porque os raios do Sol chegam inclinados e aquecem menos', 'Porque o norte fica em cima no mapa'], certa: 1, dica: 'Ao meio-dia, onde o Sol fica mais alto no céu: no Equador ou perto do polo?', explicacao: 'Com o Sol baixo no céu, o mesmo calor se espalha por uma área maior e aquece menos.' }
];
export const perguntasMapa = [
  { pergunta: 'Um jogo no celular pede para mostrar, a todos os jogadores, onde você está agora. O que fazer?', opcoes: ['Não permitir e conversar com um adulto de confiança', 'Permitir, porque todo mundo permite', 'Mandar também o endereço da escola'], certa: 0, dica: 'Você contaria a um desconhecido na rua onde você mora?', explicacao: 'A localização é um dado pessoal. Só deve ser compartilhada com quem você conhece, com motivo e com a ajuda de um adulto.' },
  { pergunta: 'Dois mapas na internet mostram rotas diferentes para a saída da África. O que isso quer dizer?', opcoes: ['Que os dois são falsos', 'Que os pesquisadores ainda investigam, e é bom conferir a fonte e a data', 'Que vale o mapa mais bonito'], certa: 1, dica: 'Uma descoberta nova pode mudar o que se sabia?', explicacao: 'A ciência revisa suas ideias quando surgem novas provas. Por isso, olhamos quem fez o mapa e quando.' },
  { pergunta: 'Para que serve a legenda de um mapa?', opcoes: ['Para deixar o mapa mais colorido', 'Para esconder os erros', 'Para explicar o que os símbolos e as cores querem dizer'], certa: 2, dica: 'Sem ela, alguém saberia o que são os pontos numerados?', explicacao: 'A legenda faz o mapa ser entendido por quem não estava aqui quando ele foi feito.' }
];

// ---------- etapa 5: as migrações de ontem e de hoje
export const motivos = ['Foram levadas à força', 'Buscavam trabalho e uma vida melhor', 'Fugiam de guerra, crise ou perseguição'];
export const partidas = [
  { id: 'navio', nome: 'O navio', quando: 'Brasil, séculos XVI a XIX', certa: 0, ver: 'Um navio cruza o Atlântico. No porão, pessoas acorrentadas.', dica: 'Estas pessoas puderam escolher se iam ou não?', explicacao: 'Milhões de africanos foram sequestrados e escravizados. Isso não é migração por escolha: é violência. Mesmo assim, seus saberes e lutas ajudaram a formar o Brasil.' },
  { id: 'caminhao', nome: 'O caminhão', quando: 'Brasil, século XX', certa: 1, ver: 'Famílias viajam na carroceria de um caminhão, com malas e redes.', dica: 'O que uma família leva quando vai morar em outra cidade para trabalhar?', explicacao: 'Milhões de nordestinos foram para outras regiões por causa da seca e da falta de trabalho. Com seu trabalho, ajudaram a construir grandes cidades.' },
  { id: 'fronteira', nome: 'A fronteira', quando: 'Hoje', certa: 2, ver: 'Uma família chega a pé à fronteira, com mochilas. Alguém oferece água.', dica: 'Por que alguém sairia de casa tão depressa, só com uma mochila?', explicacao: 'Quem foge de guerra ou perseguição pode pedir refúgio, um direito reconhecido pela lei brasileira. O Brasil recebeu, por exemplo, pessoas da Síria e da Venezuela.' }
];
export const perguntaPartida = 'Por que estas pessoas partiram?';
export const perguntaFinal3 = {
  antes: ['Quando chegamos a uma terra desconhecida, alguém nos recebeu na praia. Por isso, quero lhe fazer uma última pergunta.'],
  pergunta: 'Chegou à escola uma estudante de outro país, que fala pouco português. O que fazer?', opcoes: ['Deixá-la sozinha até aprender', 'Acolher, ouvir e ajudar: todos aprendem', 'Pedir que ela esqueça os costumes dela'], certa: 1,
  dica: 'Lembre-se do que aconteceu quando encontramos o Povo da Costa.', explicacao: 'Os povos se formaram em encontros. Quem chega tem direito a respeito, e a convivência faz todos aprenderem.'
};
export const cartas3 = {
  lagos: { nome: 'Quando a chuva muda', texto: 'O clima da África alternou épocas de muita e de pouca chuva. Quando lagos e campos encolhiam, animais e pessoas precisavam se mudar.' },
  sombra: { nome: 'A sombra que orienta', texto: 'Uma vara fincada no chão ajuda a achar os pontos cardeais. Ao longo do dia, a sombra dela vai do lado oeste para o lado leste.' },
  portas: { nome: 'Duas portas de saída', texto: 'Os grupos podem ter saído da África pelo Sinai, ao norte, ou pelo estreito de Bab-el-Mandeb, ao sul. Os pesquisadores ainda comparam as provas.' },
  avestruz: { nome: 'Contas que viajam', texto: 'Há contas de casca de ovo de avestruz com cerca de 50 mil anos, muito parecidas, no leste e no sul da África. Elas indicam contato entre grupos distantes.' },
  lagosVelhos: { nome: 'A Arábia já foi verde', texto: 'Marcas de lagos antigos mostram que a Arábia teve várias épocas de chuva, com capim e animais. Nessas épocas, grupos humanos passaram por lá. Depois, o deserto voltava.' },
  estacas: { nome: 'Casas no alto', texto: 'Folhas, bambu e cipó apodrecem: quase nada restou dos abrigos de floresta tão antigos. O que vocês ergueram é um abrigo possível. Hoje, povos da Ásia e da Amazônia ainda fazem casas sobre estacas, longe da água.' },
  ossos: { nome: 'Círculos de osso', texto: 'Nas planícies frias do leste da Europa, há grandes círculos feitos com ossos de mamute, com até 25 mil anos. Podem ter sido abrigos ou depósitos de carne: os pesquisadores ainda estudam.' },
  agulha: { nome: 'A agulha de osso', texto: 'No sul da Sibéria foram achadas agulhas de osso com mais de 40 mil anos. O furo para passar o fio é a pista: já se costurava. Roupa justa, bem fechada, guarda o calor do corpo.' },
  herdeiros: { nome: 'Todos parentes', texto: 'O estudo do DNA mostra que toda a humanidade de hoje tem antepassados africanos. As diferenças entre os povos são pequenas perto do que temos em comum.' }
};
export const agora3 = [
  'Salvem o mapa digital e mostrem aos professores: ele é o produto da semana 3.',
  'Perguntem em casa: de onde veio a nossa família? Marquem os lugares em um mapa.',
  'O progresso está salvo. Na Jornada 4, Sedentarismo, o povo vai decidir se vale a pena ficar. Ela já está pronta: toquem em Encerrar por hoje e depois em Jornadas.'
];
