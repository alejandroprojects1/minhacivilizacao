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
  semNome: 'Antes, me lembrem: qual é o nome do nosso povo?',
  chegada: ['{povo}, as chuvas sumiram. Uns querem partir, e outros querem ficar.', 'Antes de decidir, vamos ver o que a terra ainda dá. Procurem água na lagoa.'],
  rosa: ['Para que lado seguir? O sol vai responder. Vão até a vara fincada na areia.'],
  corda: 'Os antigos deixaram este desenho da terra e uma corda com nós. Meçam as duas rotas.',
  encontro: 'Há fumaça na praia. Outro povo vive lá, e conhece bem o mar. Vão até ele.',
  outraMargem: 'Chegamos! Aqui choveu: há capim e água doce. A nossa terra ficou do outro lado do mar.',
  mapa: 'Eu sonhei com a terra inteira, vista do alto. Marquem nela a rota do nosso povo.',
  publicar: 'O mapa pode viajar mais longe do que nós. Antes, vejam o que ele vai mostrar.',
  hoje: 'Sonhei com o futuro. As pessoas continuam partindo, por motivos bem diferentes.',
  geracoes: ['Olhem a praia: são os que vieram antes e os que ainda vão vir.', 'Ninguém fez esta caminhada sem companhia.'],
  fim: ['Guardem isto, {povo}: quem chega traz saberes, e quem recebe também aprende.', 'Este lugar tem água e terra boa. Será que vale a pena ficar?'],
  dicas: {
    sinais: 'Sigam a luz. São três sinais: na lagoa, nos arbustos e nos abrigos.', conta1: 'Água, alimento, gente demais. Reúnam o grupo comigo, perto do fogo.',
    rosa: 'A vara fincada na areia fica à esquerda do acampamento, a caminho da praia.', corda: 'Já temos o rumo. Agora, vamos medir o caminho.',
    encontro: 'O outro povo está na praia, à direita. Vão com calma.',
    troncos: 'O mar deixa troncos na areia. A seta mostra o mais próximo.',
    jangada: 'Levem tudo para a beira da água, onde está a luz.',
    travessia: 'A jangada está pronta. Subam nela, na beira da água.',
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
    'Criança da costa': 'Você fala engraçado! Acho que eu também falo, para você.'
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

// ---------- etapa 1: os sinais de que é hora de partir. "causa", "nome" e "explicacao" vão para o diário
export const sinais3 = {
  lagoa: {
    alvo: 'a lagoa', objetivo: 'Procurem água na lagoa', acao: 'Cavar por água', nome: 'Lagoa seca', causa: 'Água', explicacao: 'A lama racha quando seca devagar. As espinhas de peixe mostram que ali havia água.',
    fazer: 'Cavem! Às vezes, a água se esconde embaixo da lama.', botao: 'Cavar', medidor: 'Água', achou: 'Só um fundo de barro. Não enche nem uma cabaça.',
    de: 'Antes', ate: 'Hoje', puxar: 'Puxem o tempo para trás. Como era a lagoa?', cheia: 'Aqui havia peixe, e todos bebiam desta água.', voltar: 'Agora, tragam o tempo de volta, bem devagar.', fim: 'A água foi embora aos poucos. Sem ela, ninguém consegue ficar.'
  },
  arbustos: {
    alvo: 'os arbustos', objetivo: 'Procurem frutos nos arbustos', acao: 'Procurar frutos', nome: 'Arbustos sem frutos', causa: 'Alimento', explicacao: 'Com pouca chuva, nascem menos frutos. E, quanto mais tempo o grupo fica, menos sobra em volta.',
    fazer: 'Procurem frutos. Toquem em cada galho.', vazio: 'Vazio', alto: 'Alto demais', fruto: 'Um fruto!', achou: 'Um fruto só, para tanta gente.', fim: 'Fomos nós que colhemos os galhos de baixo, dia após dia. Sem chuva, não nasceram outros.'
  },
  abrigos: {
    alvo: 'os abrigos novos', objetivo: 'Levem água aos abrigos novos', acao: 'Repartir a água', nome: 'Abrigos novos', causa: 'População', explicacao: 'Uma população maior precisa de mais água e de mais comida. Muitas vezes, parte do grupo saía para procurar outro lugar.',
    antes: 'Quando chegamos, éramos poucos. Repartam uma cabaça de água.', botao: 'Dar água', medidor: 'Cabaça', sobrou: 'Todos beberam, e ainda sobrou.', hoje: 'Hoje somos muitos. Repartam a mesma cabaça.', fim: 'A água acabou, e ainda tem gente com sede.'
  }
};
// o conselho: cada pessoa fala, e a dupla decide em que lado da balança a pedra cai. "lado" é a resposta certa
export const conselho = {
  chamar: 'Sentem-se comigo. O grupo vai falar, e vocês pesam cada motivo.', ficar: 'Ficar', partir: 'Partir', ouvir: 'Este motivo pesa para que lado?', errou: 'Escutem de novo.',
  falas: [
    { quem: 'Mãe', lado: 'ficar', icone: 'casa', diz: 'Meu filho nasceu aqui. Conheço cada pedra deste lugar.' },
    { quem: 'Menino', lado: 'ficar', icone: 'medo', diz: 'Eu tenho medo do caminho. Ninguém sabe o que há lá.' },
    { quem: 'Mulher do grupo', lado: 'partir', icone: 'agua', diz: 'Ontem andei metade do dia por uma só cabaça de água.' },
    { quem: 'Caçador', lado: 'partir', icone: 'comida', diz: 'As gazelas foram embora. Quase não há o que comer.' },
    { quem: 'Jovem', lado: 'partir', icone: 'gente', diz: 'Somos muitos agora. O que a terra dá não chega para todos.' },
    { quem: 'Menina', lado: 'partir', icone: 'olho', diz: 'E se do outro lado houver um bicho que ninguém viu? Eu quero ver!' }
  ],
  nao: 'Um motivo sozinho não virou a balança.', virou: 'Virou! Foi a soma dos motivos, e não um só.', fim: 'Uma parte do povo vai partir. Outra vai ficar, e cuidar desta terra.'
};
export const populacao = {
  pergunta: 'Quantas pessoas vão partir?', sobre: 'Escolha da dupla: aqui não há resposta errada',
  opcoes: [
    ['Cerca de 30 pessoas', 'Um grupo pequeno anda depressa. Mas cada pessoa que adoece faz muita falta.', 30],
    ['Cerca de 60 pessoas', 'Dá para dividir as tarefas. Será preciso achar bastante água em cada parada.', 60],
    ['Cerca de 120 pessoas', 'Um grupo grande se protege melhor. Mas esgota depressa o que a terra dá.', 120]
  ]
};

// ---------- etapa 2: a sombra que orienta e a corda que mede
export const sombra3 = {
  marcar: 'A sombra anda com o sol. Marquem a ponta dela com uma pedra.', pedra1: 'Pôr a pedra', de: 'Manhã', ate: 'Tarde', puxar: 'Puxem o sol, da manhã até a tarde.', outra: 'A sombra andou! Marquem de novo.', pedra2: 'Pôr outra pedra', linha: 'A primeira pedra fica a oeste. A segunda, a leste.',
  virar: [{ lado: 'leste', nome: 'Leste', pedir: 'Virem-se para o leste: sigam a linha das pedras.', certo: 'É esse! O sol nasce para os lados do leste.' }, { lado: 'norte', nome: 'Norte', pedir: 'De frente para o leste, o norte fica à esquerda. Virem-se para ele.', certo: 'Achamos o norte.' }],
  errou: 'Esse lado é o {lado}.', fim: 'O mar fica a leste. É para lá que o nosso povo vai.'
};
export const corda3 = {
  escala: 'Cada nó da corda vale 500 km', titulo: 'Estiquem a corda pela rota do {rota}', guia: 'Passem o dedo na rota, a partir do acampamento.', nomes: { norte: 'norte', sul: 'sul' }, agua: 'Água', cabe: 4,
  norte: 'A água acabou no quarto nó, no meio do deserto. E ainda faltavam seis nós.', sul: 'Só três nós! Mas há um braço de mar no caminho.',
  escolher: 'E agora: por onde seguir?', opcoes: { norte: 'Pelo norte: 10 nós', sul: 'Pelo sul: 3 nós' }, naoNorte: 'A água não dura dez nós. Olhem a outra rota.', conta: '3 nós × 500 km = 1 500 km', certo: 'Mil e quinhentos quilômetros: cem dias de caminhada. E a costa tem alimento.', botao: 'Seguir pelo sul'
};

// ---------- etapa 3: o encontro com o Povo da Costa
export const encontro = {
  chegar: 'Eles nos viram. Ninguém aqui fala a nossa língua. O que fazer?', medidor: 'Confiança',
  gestos: [
    { id: 'gritar', nome: 'Gritar', diz: 'O grito assustou a criança. Eles recuaram.' },
    { id: 'maos', nome: 'Mostrar as mãos', bom: true, diz: 'Mãos vazias! Eles viram que não trazemos armas.' },
    { id: 'correr', nome: 'Correr até eles', diz: 'Quem corre parece atacar. Eles recuaram.' },
    { id: 'presente', nome: 'Oferecer frutos', bom: true, diz: 'Eles aceitaram os frutos. A criança sorriu.' },
    { id: 'lanca', nome: 'Erguer a lança', diz: 'A lança mostrou força, mas trouxe medo.' },
    { id: 'esperar', nome: 'Parar e esperar', bom: true, diz: 'Esperamos, com calma. A Pescadora deu um passo até nós.' }
  ],
  fim: 'Sem uma palavra, os dois povos se entenderam.',
  bolsa: { couro: 'Couro macio', brasa: 'Brasa acesa', contas: 'Colar de contas', lasca: 'Pedra lascada' }, oferecer: 'O que vamos oferecer?',
  trocas: [
    { quer: 'brasa', pedir: 'O vento apagou a fogueira deles, e a noite vai ser fria.', errou: 'Isso não traz o fogo de volta.', ok: 'O fogo voltou! Em troca, a Pescadora traz fibras de planta.' },
    { quer: 'contas', pedir: 'A criança olha para o nosso pescoço. O que ela quer?', errou: 'Não é isso. Vejam para onde ela olha.', ok: 'O colar passou de um pescoço a outro. Agora somos conhecidos.' }
  ],
  relacao: { pergunta: 'E daqui para a frente? Que relação vamos ter com o Povo da Costa?', sobre: 'Escolha da dupla: aqui não há resposta errada',
    opcoes: [
      ['Aliança', 'Nos tempos difíceis, um povo vai ajudar o outro.'],
      ['Trocas em cada estação', 'De tempos em tempos, os povos vão trocar objetos, saberes e notícias.'],
      ['Uma parte segue junto', 'Algumas famílias vão partir conosco. Vamos aprender outra língua e outros costumes.']
    ] },
  tranca: 'Vejam: ela ensina a trançar uma corda com as fibras.', troncos: 'Com corda e troncos, dá para fazer uma jangada. O mar deixou quatro troncos na praia.'
};
export const tranca3 = {
  dica: 'Puxem a fibra de cima para o meio. Depois, a de baixo.', ajuda: 'Pedir ajuda', sozinhos: 'Agora, sem a pista: qual fibra vem depois?', agoraCima: 'Agora é a vez da fibra de cima.', agoraBaixo: 'Agora é a vez da fibra de baixo.', marca: 'Marca',
  quantas: 'Cada repetição faz um palmo. Faltam 4 palmos até a marca. Quantas vezes repetir?', faltou: 'Ficou curta! Faltam {n} palmos. Quantas vezes repetir?', passou: 'Passou da marca e gastou fibra. Tentem de novo.', pronto: 'Corda pronta! Um passo simples, repetido na conta certa, faz uma corda forte.'
};
export const obraJangada = { empurrar: 'Um tronco já está na água. Empurrem os outros para o lado dele.', botao: 'Empurrar o tronco', amarrar: 'Agora, a corda! Deem um nó em cada travessa.', no: 'Nó firme', carregar: 'Levem só o necessário: água, comida, brasa e remo.', carga: 'Pôr a carga', pronta: 'A jangada está pronta, e o mar está calmo.' };
export const travessia = { inicio: 'A correnteza empurra a jangada. Remem até a luz e desviem das pedras.', toque: 'Polegar esquerdo para os lados: remar.', teclas: 'Use A e D para remar.', bateu: 'A jangada raspou na pedra. A corda aguentou!', meio: 'Já é a metade do caminho! Os golfinhos vieram ver quem passa.', fim: ['Ninguém dormiu. Ao clarear, os pés tocaram a areia do outro lado.'] };

// ---------- etapa 4: o mapa digital. Em cada lugar, a primeira opção de cada linha é a que combina com a ficha.
export const linhasParada = [['chegou', 'Chegou porque'], ['achou', 'Encontrou'], ['partiu', 'Partiu porque']];
export const paradas = {
  arabia: { nome: 'Sul da Arábia', curto: 'Arábia', lon: 53, lat: 17.5, tempo: 'há mais de 50 mil anos', segue: ['india', 'europa'], texto: 'Hoje, quase tudo é deserto. Mas, em épocas de chuva, a Arábia teve rios, lagos e capim.', chegou: ['cruzou o mar por um trecho estreito', 'veio de avião'], achou: ['rios e lagos, em uma época de chuva', 'gelo e neve o ano inteiro'], partiu: ['as chuvas diminuíram, e a terra secou', 'não havia espaço na cidade'] },
  india: { nome: 'Sul da Ásia', curto: 'Sul da Ásia', lon: 78, lat: 15, tempo: 'há cerca de 50 mil anos', segue: ['sudeste'], texto: 'Pela costa havia peixe, marisco e água doce na foz dos rios.', chegou: ['seguiu a costa, onde havia alimento', 'procurava ouro para vender'], achou: ['praias, matas e rios', 'uma terra sem água nenhuma'], partiu: ['o grupo cresceu, e uma parte seguiu adiante', 'todos quiseram voltar no mesmo dia'] },
  sudeste: { nome: 'Sudeste Asiático', curto: 'Sudeste Asiático', lon: 102, lat: 15, tempo: 'há mais de 45 mil anos', segue: ['australia', 'china'], texto: 'O mar estava mais baixo. Onde hoje há muitas ilhas, existia uma grande terra de floresta.', chegou: ['o mar mais baixo deixava andar por terra', 'uma ponte de ferro ligava as ilhas'], achou: ['florestas quentes, com muita chuva', 'um deserto de areia'], partiu: ['buscava novos lugares para caçar e coletar', 'a floresta foi vendida'] },
  australia: { nome: 'Norte da Austrália', curto: 'Austrália', lon: 133, lat: -13, tempo: 'há cerca de 50 mil anos ou mais', segue: [], fica: true, texto: 'Mesmo com o mar mais baixo, foi preciso navegar. Os povos aborígenes vivem ali até hoje.', chegou: ['soube navegar em mar aberto', 'achou um caminho todo por terra'], achou: ['cangurus e outros animais que não conhecia', 'elefantes e girafas'], partiu: ['aprendeu a viver ali, e seus descendentes ainda estão lá', 'o mar secou para sempre'] },
  europa: { nome: 'Sudeste da Europa', curto: 'Europa', lon: 25, lat: 43, tempo: 'há cerca de 45 mil anos', segue: ['siberia'], texto: 'Fazia muito frio, e ali já vivia outro grupo humano: os neandertais.', chegou: ['seguiu os vales e as manadas', 'fugia do calor das cidades'], achou: ['frio e outro grupo humano, os neandertais', 'uma terra onde ninguém jamais tinha vivido'], partiu: ['seguiu as manadas pelos campos frios', 'aprendeu a dirigir'] },
  china: { nome: 'Norte da China', curto: 'China', lon: 116, lat: 40, tempo: 'há cerca de 40 mil anos', segue: ['siberia'], texto: 'Os invernos eram longos. Em sítios da região há agulhas feitas de osso.', chegou: ['subiu para o norte atrás de caça', 'queria ver a Grande Muralha'], achou: ['invernos longos, que pediam roupa costurada', 'calor e praias tropicais'], partiu: ['as manadas iam cada vez mais para o norte', 'a agulha de osso quebrou'] },
  siberia: { nome: 'Sibéria', curto: 'Sibéria', lon: 135, lat: 68, tempo: 'há mais de 30 mil anos', segue: ['beringia'], texto: 'Um dos lugares mais frios do planeta. Peles, ossos e presas de mamute ajudavam a viver ali.', chegou: ['aprendeu a se proteger do frio extremo', 'procurava um lugar para plantar milho'], achou: ['mamutes, renas e um frio enorme', 'florestas quentes e úmidas'], partiu: ['seguiu os animais por terras geladas a leste', 'a neve derreteu em um só dia'] },
  beringia: { nome: 'Beríngia', curto: 'Beríngia', lon: 191, lat: 65, tempo: 'há mais de 20 mil anos', segue: ['norte'], texto: 'Na época do gelo, uma larga faixa de terra unia a Ásia e a América. Hoje, ali é mar.', chegou: ['o mar mais baixo descobriu uma faixa de terra', 'construiu um navio de metal'], achou: ['campos frios, com capim e grandes animais', 'um vulcão que cobria tudo de fogo'], partiu: ['o gelo foi abrindo caminhos para o sul', 'a América ainda não existia'] },
  norte: { nome: 'América do Norte', curto: 'América do Norte', lon: 254, lat: 33, tempo: 'há mais de 20 mil anos', segue: ['brasil', 'chile'], texto: 'Na lama de um antigo lago há pegadas de gente. Muitas são de jovens e crianças.', chegou: ['seguiu a costa ou os vales sem gelo', 'veio nas caravelas de Colombo'], achou: ['lagos, com pegadas de animais enormes', 'prédios abandonados'], partiu: ['parte do grupo continuou para o sul', 'as pegadas apagaram o caminho'] },
  brasil: { nome: 'Serra da Capivara, no Brasil', curto: 'Brasil', lon: -42.5, lat: -8.5, tempo: 'há mais de 12 mil anos', segue: [], fica: true, texto: 'No Piauí, os paredões guardam milhares de pinturas. A data da chegada ainda está em debate.', chegou: ['gerações atravessaram a América até aqui', 'chegou com Cabral, em 1500'], achou: ['paredões de pedra, bons para abrigo e pintura', 'um lugar sem nenhum animal'], partiu: ['aprendeu a viver ali e deixou sua arte na pedra', 'a pedra era macia demais'] },
  chile: { nome: 'Monte Verde, no Chile', curto: 'Chile', lon: -73, lat: -41.5, tempo: 'data em debate', segue: [], fica: true, texto: 'Ali se conservaram abrigos de madeira e plantas medicinais. A idade do sítio está em debate.', chegou: ['seguiu o litoral do Pacífico para o sul', 'atravessou o Atlântico a nado'], achou: ['um riacho, bosques e o mar por perto', 'areia quente e camelos'], partiu: ['ergueu abrigos e conhecia as plantas do lugar', 'usava as algas como dinheiro'] }
};
// o nome do lugar com o artigo, para usar no meio de uma frase
export const comArtigo = id => (id === 'chile' ? '' : /^(siberia|beringia|norte|brasil)$/.test(id) ? 'a ' : 'o ') + paradas[id].nome;
// o que vem escrito nos mapas do mundo
export const atlas3 = {
  mapa: 'Mapa do mundo com a rota do povo', partida: 'Partida', sol: ['mais Sol', 'menos Sol'], seca: 'Terra que o mar cobriu depois',
  linhas: ['Círculo Polar Ártico', 'Trópico de Câncer', 'Equador', 'Trópico de Capricórnio'],
  letreiros: ['ÁFRICA', 'ÁSIA', 'EUROPA', 'OCEANIA', 'AMÉRICA', 'Brasil', 'Oceano|Pacífico', 'Oceano|Índico']
};
// a Terra vista de longe, antes do mapa: a dupla gira, acha o Brasil e abre a bola
export const globo3 = {
  abre: 'Esta é a Terra, vista de longe.', guia: 'Girem com o dedo até achar o Brasil.', partida: 'Partida', ate: 'Brasil',
  achou: ['Aqui está o Brasil!', 'Mas este mar é grande demais para a nossa jangada. O povo vai pelo outro lado.'], abrir: 'Abrir a Terra',
  plano: ['A bola virou mapa.', 'Perto dos polos, o desenho estica.'], usar: 'Usar o mapa'
};
export const mapaDigital = {
  minimo: 4, titulo: 'A rota do nosso povo', comeco: 'Toquem no lugar que pisca.', escolher: 'Para onde o povo vai?',
  lado: 'Para que lado fica {lugar}? Toquem na letra.', erroLado: 'Olhem o N, no alto do mapa. Para que lado fica o lugar?', certoLado: 'Isso: para o {lado}!',
  erro: 'Isso não combina com este lugar ou com esta época.', completar: 'O que completa a legenda?', pronta: 'Legenda pronta!', por: 'Pôr no mapa',
  encerrar: 'Terminar a rota aqui',
  // o que aparece enquanto o povo anda no mapa
  passam: ['Partem os avós, com os filhos nos braços…', '…os filhos crescem no caminho…', '…os netos seguem adiante…', '…e os netos dos netos chegam.'],
  escrever: 'O que o povo de vocês aprendeu no caminho?', nota: 'O texto vai aparecer no mapa. Não usem nomes de vocês.', modelo: 'Aprendemos que cada lugar pede um jeito de viver.'
};
// a dupla escolhe o que o mapa mostra; no aplicativo, tudo começa ligado
export const publicar3 = {
  titulo: 'Publicar o mapa', texto: 'O aplicativo já veio com tudo ligado. O que todo mundo pode ver?', treino: 'É um treino: nada vai para a internet.', botao: 'Publicar',
  itens: [
    { id: 'povo', nome: 'Nome do povo', fica: true, dica: 'Sem o nome do povo, ninguém sabe de quem é esta história.' },
    { id: 'nomes', nome: 'Nome completo da dupla', etiqueta: 'Nome e sobrenome', dica: 'Com o nome completo, um desconhecido pode encontrar vocês.' },
    { id: 'fonte', nome: 'Fonte e data', fica: true, dica: 'Sem fonte e data, ninguém consegue conferir o mapa.' },
    { id: 'local', nome: 'Onde vocês estão agora', etiqueta: 'Estamos aqui, agora', dica: 'A localização mostra onde vocês estão. Só com um adulto de confiança.' }
  ],
  certo: 'Publicado com segurança!', pronto: 'O mapa mostra a história do povo, e não os dados de vocês.', botaoFim: 'Continuar'
};
// ---------- os lugares que a dupla visita em 3D, um para cada clima
// "de" diz qual clima cada parada tem; cada clima é visitado uma vez, na primeira parada em que ele aparece.
// a primeira parada, na Arábia, é visitada sempre; nas outras, a dupla escolhe se entra agora, depois ou nunca.
export const climas3 = {
  de: { arabia: 'seco', india: 'umido', sudeste: 'umido', europa: 'frio', china: 'frio', siberia: 'neve', beringia: 'frio' },
  // o palpite antes da visita: a distância até o Equador ajuda a prever o clima
  prever: {
    sobre: 'Um palpite antes de chegar', pergunta: 'Que clima vocês esperam {em} {lugar}?', guia: 'Olhem as linhas e as cores do mapa.', entrar: 'Conhecer o lugar',
    nomes: { seco: 'Calor seco', umido: 'Calor e chuva', frio: 'Frio e vento', neve: 'Neve e gelo' }, em: { siberia: 'na', beringia: 'na' }, dito: { seco: 'calor seco', umido: 'calor e chuva', frio: 'frio e vento', neve: 'neve e gelo' },
    certo: 'Isso mesmo: {clima}!', errado: 'Surpresa! Aqui é {clima}.',
    porque: { seco: 'Perto dos trópicos, o ar é seco. É ali que ficam muitos desertos.', umido: 'Perto do Equador, o Sol esquenta muito, e o vento do mar traz chuva.', frio: 'Longe do Equador, o Sol chega inclinado e esquenta menos. E era a época do gelo.', neve: 'Perto do Círculo Polar, o Sol passa baixo e quase não esquenta. E era a época do gelo.' }
  },
  gostaria: { sobre: 'A visita também fica aberta no fim da jornada', pergunta: '{lugar} tem outro clima. Querem conhecer este lugar por dentro?', opcoes: ['Visitar agora', 'Seguir a rota'] },
  rever: { titulo: 'Os climas do caminho', texto: 'Cada visita leva poucos minutos. Escolham um lugar:', botao: 'Visitar os climas', voltar: 'Voltar' },
  seco: {
    nome: 'Calor seco', lugar: 'Sul da Arábia', medida: 'Calor do corpo', abertura: 'As chuvas diminuíram.', carta: 'lagosVelhos',
    fala: 'Aqui já houve lagos. Hoje, o sol tira a força de quem anda sem parar. Quando vamos até a água?',
    quando: [{ id: 'alto', nome: 'Com o sol alto', diz: 'O sol está forte! Vão de sombra em sombra.' }, { id: 'baixo', nome: 'Quando o sol baixar', diz: 'Boa ideia! Muita gente do deserto anda nas horas frescas.' }],
    objetivo: 'Vão até a água, de sombra em sombra', ande: 'Sigam a luz até a próxima sombra', descanse: 'Descansem até o calor baixar', cheguem: 'Olhem as margens da água', limite: 'O corpo pediu descanso. Fiquem na sombra até o calor baixar.', acao: 'Olhar as margens',
    faixas: 'A água deixou faixas no chão. Qual delas é a margem mais antiga?', anel: ['Aqui a água parou há pouco tempo.', 'Antes desta, houve uma margem maior.', 'É esta! O lago já chegou até aqui.'], nomes: ['Nova', 'Do meio', 'A mais antiga'], fim: 'Com menos chuva, o lago encolheu. Por isso o povo partiu outra vez.',
    dica: 'Sigam a luz de sombra em sombra. Na sombra, esperem o calor do corpo baixar.', outros: { 'Mãe': 'Levo água em ovos de avestruz. Cada gole é dividido.', 'Caçador': 'Os animais também procuram a sombra. Ao meio-dia, nada se mexe aqui.' }
  },
  umido: {
    nome: 'Calor úmido e chuva', lugar: 'Sudeste Asiático', medida: null, abertura: 'Faz calor, e chove quase todo dia.', carta: 'estacas',
    fala: 'Aqui, a chuva cobre o chão em pouco tempo. Juntem bambu, folhas largas e cipó para um abrigo.',
    objetivo: 'Juntem bambu, folhas e cipó', contagem: '{n} de 3', feixes: [['Bambu', 'Pegar o bambu', 'Bambu: leve, oco e muito forte.'], ['Folhas', 'Pegar as folhas', 'Folhas largas: a chuva escorre por elas.'], ['Cipó', 'Pegar o cipó', 'Cipó: amarra tudo, sem prego nenhum.']],
    obra: 'Ergam o abrigo na clareira', acao: 'Erguer o abrigo',
    passos: [
      { pedir: 'Onde fica o piso?', opcoes: [['No chão', 'chao'], ['No alto, sobre estacas', 'alto']], certa: 1, errou: 'A água cobriu o piso! Onde ele ficaria seco?', ok: 'No alto, a água passa por baixo, e o piso fica seco.' },
      { pedir: 'Como fica o telhado?', opcoes: [['Bem inclinado', 'inclinado'], ['Reto', 'reto']], certa: 0, errou: 'A água parou em cima e vazou. Por onde ela correria?', ok: 'Inclinado, ele deixa a chuva escorrer.' },
      { pedir: 'E os lados?', opcoes: [['Fechados', 'fechado'], ['Abertos', 'aberto']], certa: 1, errou: 'Ficou quente e abafado lá dentro!', ok: 'Com os lados abertos, o vento leva o calor embora.' }
    ],
    fim: 'Na Amazônia de hoje, muitas casas ficam sobre estacas. Por trás da forma, há um saber sobre a chuva e o rio.',
    dica: 'Juntem os três feixes: bambu, folhas largas e cipó. Depois, ergam o abrigo na clareira.', outros: { 'Mãe': 'A pele fica molhada o dia todo, mesmo sem chuva. É o ar daqui.', 'Caçador': 'Aqui não se enxerga longe. A gente caça com os ouvidos.' }
  },
  frio: {
    nome: 'Frio e vento', lugar: 'Sudeste da Europa', medida: 'Frio no corpo', abertura: 'O inverno é longo, e o vento não para.', carta: 'ossos',
    fala: 'O vento rouba o calor do corpo. Achem um lugar calmo para a tenda. As tiras de couro mostram o vento.',
    objetivo: 'Vejam a tira de couro na vara', primeira: '', acao: 'Sentir o vento', venta: 'A tira voa esticada! Procurem uma barreira que segure o vento.', procure: 'Achem um lugar sem vento', procureN: 'A pedra grande pode ajudar', aindaVenta: 'A tira continua voando. Procurem perto da pedra grande.', calmo: 'A tira caiu, parada: a pedra segura o vento. A tenda fica aqui!', limite: 'O frio apertou. Aqueçam as mãos no fogo e tentem de novo.',
    porta: { pedir: 'De que lado fica a porta da tenda?', lados: ['Lado do vento', 'Lado calmo'], errou: 'O vento entrou e apagou o fogo! Tentem o outro lado.', ok: 'Do lado calmo, o calor do fogo fica na tenda.' },
    viver: 'Faz muito frio, e mesmo assim há gente aqui. O que ajuda a viver? Toquem nos três círculos.', ajuda: { manada: ['Manadas', 'As manadas dão carne e pele.'], fogo: ['Fogo', 'O fogo aquece e reúne o grupo.'], roupa: ['Roupa de pele', 'Duas peles, uma sobre a outra, guardam o calor.'] }, fim: 'O clima pesa, mas não decide sozinho. Cada povo cria o seu jeito de viver.',
    dica: 'As tiras de couro mostram o vento. Procurem o lugar em que a tira fica parada, perto da pedra grande.', outros: { 'Caçador': 'O capim daqui alimenta manadas enormes. É por elas que ficamos.', 'Mulher do grupo': 'Duas peles, uma por cima da outra: é o ar entre elas que esquenta.' }
  },
  neve: {
    nome: 'Neve e gelo', lugar: 'Sibéria', medida: 'Frio no corpo', abertura: 'O rio virou gelo. Está tudo branco.', carta: 'agulha',
    fala: 'O casaco está aberto dos lados. Vão até a estaca vermelha e vejam se dá para seguir as renas assim.',
    objetivo: 'Vão até a estaca vermelha', estaca: 'O casaco está aberto dos lados', gelou: 'Voltem! O vento passou pelas aberturas. Fechem as costuras, com agulha de osso e fio de tendão.',
    costura: { titulo: 'Costurem o casaco', texto: 'Toquem nos furos, de um lado para o outro, a partir da agulha.', erro: 'O fio cruza de um lado para o outro. Qual é o próximo furo?', pronto: 'Costura fechada! Agora o calor do corpo fica dentro da roupa.', botao: 'Vestir o casaco' },
    siga: 'Sigam os rastros das renas', sigaN: 'Com o casaco fechado, o frio entra devagar', limite: 'O frio apertou. Aqueçam-se no fogo e sigam os rastros outra vez.',
    alto: 'Olhem! As renas e, mais atrás, os mamutes. O que eles dão a quem mora no gelo?', dao: { carne: ['Carne', 'A carne é o alimento.'], pele: ['Pele', 'A pele vira roupa e tenda.'], osso: ['Osso', 'Do osso, eles fazem agulhas.'] },
    fim: 'Uma agulha de osso, com um furo na ponta, conta um modo de vida: caçar, preparar o couro e costurar.',
    dica: 'Sigam as marcas de casco na neve. Se o frio apertar, voltem para perto do fogo.', outros: { 'Caçador': 'Casco redondo e aberto: é rena. Ela anda sobre a neve quase sem afundar.', 'Mulher do grupo': 'O fio de tendão incha quando molha e tapa o furo da agulha. Aprendi com a minha avó.' }
  }
};

// ---------- etapa 5: as migrações de ontem e de hoje
export const partidas = [
  { id: 'caminhao', nome: 'Brasil, século XX', pedir: 'Quem partiu em busca de trabalho e de uma vida melhor?', dica: 'O que uma família leva quando vai morar em outra cidade para trabalhar?', explicacao: 'Milhões de nordestinos partiram por causa da seca e da falta de trabalho. Ajudaram a construir grandes cidades.' },
  { id: 'fronteira', nome: 'Hoje', pedir: 'Quem fugiu de guerra, crise ou perseguição?', dica: 'Quem sairia de casa tão depressa, só com uma mochila?', explicacao: 'Quem foge de guerra ou perseguição pode pedir refúgio. É um direito. O Brasil recebeu, por exemplo, pessoas da Síria e da Venezuela.' },
  { id: 'navio', nome: 'Séculos XVI a XIX', pedir: 'E quem foi levado à força?', grave: true, dica: 'Estas pessoas puderam escolher se iam ou não?', explicacao: 'Milhões de africanos foram sequestrados e escravizados. Isso não é escolha: é violência. Seus saberes e suas lutas ajudaram a formar o Brasil.' }
];
export const receber3 = {
  chegar: 'Vejam! Outro grupo chegou do mar, com sede e com medo. Como vamos receber estas pessoas?', medidor: 'Acolhida',
  gestos: [
    { id: 'costas', nome: 'Virar as costas', diz: 'Eles pararam, sem saber para onde ir.' },
    { id: 'maos', nome: 'Mostrar as mãos', bom: true, diz: 'Mãos vazias, como fizemos na praia. Eles respiraram.' },
    { id: 'embora', nome: 'Mandar embora', diz: 'E se alguém tivesse nos mandado embora?' },
    { id: 'agua', nome: 'Dar água', bom: true, diz: 'A água passou de mão em mão. Ninguém precisou de palavras.' },
    { id: 'lanca', nome: 'Erguer a lança', diz: 'Nós já sentimos esse medo. Eles recuaram.' },
    { id: 'fogo', nome: 'Abrir lugar no fogo', bom: true, diz: 'Há lugar no fogo. Eles trazem sementes e histórias.' }
  ],
  fim: 'Um dia, nós chegamos. Hoje, nós recebemos.'
};
export const perguntaFinal3 = {
  antes: 'Agora, a última pergunta. Ela é sobre o tempo de vocês.',
  pergunta: 'Chegou à escola alguém de outro país, que fala pouco português. O que fazer?', opcoes: ['Esperar que aprenda sem ajuda', 'Acolher, ouvir e ajudar: todos aprendem', 'Pedir que esqueça os costumes de lá'], certa: 1,
  dica: 'Lembrem-se do que aconteceu na praia, com o Povo da Costa.', explicacao: 'Quem chega tem direito a respeito, e a convivência faz todos aprenderem.'
};
export const cartas3 = {
  lagos: { nome: 'Quando a chuva muda', texto: 'O clima da África alternou épocas de muita e de pouca chuva. Quando lagos e campos encolhiam, animais e pessoas precisavam se mudar.' },
  sombra: { nome: 'A sombra que orienta', texto: 'Uma vara fincada no chão ajuda a achar os pontos cardeais. Ao longo do dia, a sombra dela vai do lado oeste para o lado leste.' },
  portas: { nome: 'Duas portas de saída', texto: 'Foram muitas saídas da África, em tempos diferentes. Os grupos podem ter passado pelo Sinai, ao norte, ou pelo estreito de Bab-el-Mandeb, ao sul. Os pesquisadores ainda comparam as provas.' },
  avestruz: { nome: 'Contas que viajam', texto: 'Há contas de casca de ovo de avestruz com cerca de 50 mil anos, muito parecidas, no leste e no sul da África. Elas indicam contato entre grupos distantes.' },
  lagosVelhos: { nome: 'A Arábia já foi verde', texto: 'Marcas de lagos antigos mostram que a Arábia teve várias épocas de chuva, com capim e animais. Nessas épocas, grupos humanos passaram por lá. Depois, o deserto voltava.' },
  estacas: { nome: 'Casas no alto', texto: 'Folhas, bambu e cipó apodrecem: quase nada restou dos abrigos de floresta tão antigos. O que vocês ergueram é um abrigo possível. Hoje, povos da Ásia e da Amazônia ainda fazem casas sobre estacas, longe da água.' },
  ossos: { nome: 'Círculos de osso', texto: 'Nas planícies frias do leste da Europa, há grandes círculos feitos com ossos de mamute, com até 25 mil anos. Podem ter sido abrigos ou depósitos de carne: os pesquisadores ainda estudam.' },
  agulha: { nome: 'A agulha de osso', texto: 'No sul da Sibéria foram achadas agulhas de osso com mais de 40 mil anos. O furo para passar o fio é a pista: já se costurava. Roupa justa, bem fechada, guarda o calor do corpo.' },
  herdeiros: { nome: 'Todos parentes', texto: 'O estudo do DNA mostra que toda a humanidade de hoje tem antepassados africanos. As diferenças entre os povos são pequenas perto do que temos em comum.' }
};
export const agora3 = 'Mostrem o mapa digital aos professores: ele é o produto da semana 3. E perguntem em casa: de onde veio a nossa família?';
