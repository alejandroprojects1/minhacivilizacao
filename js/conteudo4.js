// TEXTOS E PERGUNTAS DA JORNADA 4: SEDENTARISMO
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
// {povo} é trocado pelo nome do povo da dupla.
//
// A pergunta da jornada é: vale a pena ficar?
// Ficar traz ganhos e custos. Cada povo respondeu do seu jeito e no seu tempo: não existe um caminho único.

export const etapas4 = [
  ['Sementes e cabras', 'História: a domesticação de plantas e animais'],
  ['Ganhos e custos', 'História: o que muda para quem fica'],
  ['Dois lugares', 'Geografia: comparar água, solo, relevo e clima'],
  ['A planta da comunidade', 'Inclusão Digital: legenda, orientação e escala'],
  ['A paisagem muda', 'O que mudou, por que mudou e como cuidar']
];
export const missoes4 = {
  1: { disciplina: 'História', nome: 'Sementes e cabras', resumo: 'Vocês plantaram, escolheram espigas e reuniram cabras. A domesticação foi feita de muitas escolhas pequenas, repetidas por gerações.' },
  2: { disciplina: 'História', nome: 'Ganhos e custos', resumo: 'Vocês ouviram o grupo e viram que ficar traz ganhos e custos. E que cada povo teve seu ritmo.' },
  3: { disciplina: 'Geografia', nome: 'Dois lugares', resumo: 'Vocês compararam dois territórios, escolheram um e pensaram em como lidar com os riscos dele.' },
  4: { disciplina: 'Inclusão Digital', nome: 'A planta da comunidade', resumo: 'Vocês fizeram uma planta que qualquer pessoa consegue ler, e a comunidade saiu do papel.' },
  5: { disciplina: 'Encerramento', nome: 'A paisagem muda' }
};
export const abertura4 = ['Passaram-se muitas gerações.', 'O frio diminuiu. As chuvas voltaram. E o trigo selvagem tomou conta dos vales.'];

export const falas4 = {
  semNome: ['Que bom ver você. Me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    'O cajado passou de mão em mão até chegar a mim. As histórias do povo {povo} vieram junto.',
    'Veja aquele trigo. Ninguém plantou. Ele nasceu onde, no ano passado, deixamos cair os grãos.',
    'E se, desta vez, a gente semear de propósito? Leve estes grãos até a terra que limpamos.'
  ],
  crescer: ['Vieram as chuvas. Alguém precisou ficar por perto, para tirar o mato.', 'O trigo está quase maduro. Os pássaros também já perceberam. Ajude a vigiar a roça!'],
  colher: ['O trigo ficou alto e amadureceu. É hora de colher.', 'Nas pedras de luz, eu vejo também as colheitas que ainda vão vir. Venha ver comigo.'],
  cabras: ['O que você viu levou mais de mil anos. Nenhum de nós verá o fim. Mas o começo é agora.', 'Com os animais é parecido. Há três cabras por perto. Uma é mansa: segue as pessoas. As outras têm medo.', 'Leve as três até o cercado. Chegue por trás, com calma. O cão vai com você.'],
  conta1: ['As espigas que seguram os grãos. As cabras que ficam por perto. Você percebeu o que há de parecido?'],
  ouvir: ['Faz um ano que não mudamos o acampamento de lugar. Nem todos pensam a mesma coisa sobre isso.', 'Converse com cinco pessoas do grupo. Depois de ouvir cada uma, decida: é um ganho, um custo ou os dois?'],
  mundo: ['Você ouviu bem. Ficar tem um preço, e partir também tem.', 'Nos meus sonhos com as pedras de luz, eu vejo outros povos fazendo a mesma pergunta. Toque em cada lugar do mapa.'],
  mundoDepois: ['Seis lugares, seis plantas, seis tempos. O que isso conta para você?'],
  lugares: ['Então o povo quer ficar. Mas ficar onde?', 'Há dois lugares bons: a várzea, ao lado do rio, e a encosta, no alto do morro. Vá até os dois.', 'Em cada um, olhe para quatro coisas: a água, o solo, o relevo e o clima.'],
  escolha: ['Você andou pelos dois lugares. Antes de escolher, vamos pôr um ao lado do outro.'],
  risco: { varzea: ['A várzea, então. Terra boa e água perto.', 'Mas você viu os galhos secos presos no alto dos arbustos. Eu também vi.'], encosta: ['A encosta, então. Chão firme e vista longe.', 'Mas você viu os sulcos abertos na terra. Eu também vi.'] },
  planta: ['Uma casa se ergue em poucos dias. Uma comunidade precisa de um desenho.', 'Vamos fazer a planta: o lugar visto de cima, como um pássaro vê.'],
  material: ['A planta está pronta. Agora, olhe em volta: do que vão ser feitas as casas?'],
  pronta: ['O desenho virou lugar. Cada coisa está onde vocês marcaram.'],
  prova: ['Quem não estava aqui também vai entender esta planta? Vamos pôr à prova.', 'Escondi três coisas pela comunidade. Desta vez, não há luz nem seta. Só a planta.'],
  conta4: ['Você achou as três coisas, e eu não apontei o caminho. A planta falou por mim.'],
  impactos: ['Você viu o que mudou em dez anos. Mas ver ainda não é entender.', 'A luz mostra as três marcas. Diante de cada uma, pergunte: quem a fez, e por quê?'],
  hoje: ['Você leu as três marcas. Em todas elas, há uma escolha do nosso povo.', 'É assim em toda paisagem. Um dia, alguém vai olhar para uma cidade e perguntar: quem fez isto, e por quê?'],
  fim: ['Guarde isso, {povo}: ficar foi a nossa escolha, não a única escolha possível.', 'Já somos muitos. Há celeiro para cuidar, água para dividir e crianças para ensinar.', 'Quem decide? Quem produz? Quem ensina? Amanhã, vamos conversar sobre isso.'],
  dicas: {
    semear: 'A terra limpa fica à direita, onde está a luz. São quatro covas.',
    cabras: 'Fique atrás da cabra e ande com calma: ela foge para o lado contrário. A mansa vem sozinha.',
    ouvir: 'Converse com quem está perto da fogueira. A seta mostra quem ainda falta.',
    prova: 'Abra a planta. Ela diz tudo: a legenda, a seta do norte e a escala.',
    lugares: 'A várzea fica à esquerda, para o lado do rio. A encosta fica à direita, no morro.',
    impactos: 'Siga a luz. São três marcas: nas árvores, na roça e na água.',
    fim: 'Esta jornada terminou. Descanse. Amanhã, vamos falar de quem decide, quem produz e quem ensina.'
  },
  outros: {
    'Mulher do grupo': 'O trigo dá trabalho até virar comida: é preciso bater, peneirar e moer na pedra.',
    'Menina': 'O cão dorme do meu lado. Meu avô disse que o avô do avô dele já tinha um cão.',
    'Menino': 'Contei os grãos de uma espiga. Deu mais do que os dedos das minhas mãos e dos meus pés!',
    'Caçador': 'Ainda saio para caçar. Mas agora volto sempre para o mesmo lugar.',
    'Mãe': 'Meu filho está pesado. Neste ano, não precisei carregá-lo por três vales.',
    'Jovem': 'Meu tio seguiu com outro grupo. Ele diz que uma casa parada é uma casa sem histórias.'
  },
  // o que as pessoas dizem depois que a comunidade está pronta
  outrosDepois: {
    'Mulher do grupo': 'Guardei uma parte dos grãos no celeiro. Essa ninguém come: é para semear.',
    'Menina': 'Eu sei andar de olhos fechados daqui até a água. São sempre os mesmos passos!',
    'Menino': 'Eu cuido das cabras de manhã. À tarde, é a vez da minha prima.',
    'Caçador': 'As gazelas agora passam longe daqui. Preciso andar mais para encontrá-las.',
    'Mãe': 'Aqui eu posso ter coisas que não cabem numa trouxa: potes, uma pedra de moer, um berço.',
    'Jovem': 'Meu tio veio visitar a gente. Trouxe conchas do mar e contou do que viu pelo caminho.'
  }
};
export const cao = 'O rabo dele abana. Os cães foram os primeiros animais a viver com as pessoas, muito antes das plantações.';

// ---------- etapa 1: semear, escolher espigas e reunir as cabras
export const plantio = { objetivo: 'Semeie as quatro covas', acao: 'Semear', aviso: ['Uma cova. Os grãos ficam cobertos, longe dos pássaros.', 'Duas covas.', 'Três covas. Falta uma.'], pronto: 'A terra está semeada. Agora, é esperar.' };
// entre a semeadura e a colheita, os pássaros descem para comer os grãos
export const vigiar = {
  titulo: 'Pássaros espantados', toque: 'Toquem em cada pássaro para espantar.', tecla: 'Cliquem em cada pássaro, ou apertem E.', foi: ['Esse já foi!', 'Lá se vai mais um.', 'Continuem de olho na roça.'], comeu: 'Esse comeu e foi embora. Ainda há muito trigo.',
  todos: 'Nenhum pássaro encheu o papo hoje!', alguns: 'Os pássaros levaram um pouco. Ainda sobra muito trigo.', porque: 'Foi assim por muitos dias. Quem planta precisa vigiar, e quem vigia não pode ir longe.'
};
export const espigas = {
  titulo: 'A colheita', pedir: 'Toquem nas espigas para colher. Encham o cesto.', olhar: 'Olhem bem: há espigas fechadas e espigas que já se abrem.', conta: 'seguram os grãos', cesto: 'No cesto', semear: 'Semear estes grãos', continuar: 'Continuar', caiu: 'Ao toque, os grãos caíram no chão. Assim é o trigo selvagem.', ficou: 'Os grãos ficaram presos. Esta vai para o cesto.',
  rodadas: [
    { quando: 'Primeira colheita', firmes: 2, cesto: 2, fim: 'Poucas espigas seguram os grãos. São esses que chegam ao cesto. E são esses que vocês semeiam depois.' },
    { quando: 'Muitas colheitas depois', firmes: 5, cesto: 3, fim: 'Agora há mais espigas firmes. Os filhos das plantas colhidas se parecem com elas.' },
    { quando: 'Mais de mil anos depois', firmes: 7, cesto: 4, fim: 'Quase todas seguram os grãos. O trigo passou a depender das pessoas para nascer. E as pessoas, a depender do trigo.' }
  ]
};
export const pastoreio = { objetivo: 'Leve as cabras até o cercado', mansa: 'Esta é mansa: ela vem atrás de vocês.', entrou: 'Uma cabra no cercado!', pronto: 'As três estão no cercado!', depois: ['As cabras mansas ficaram perto das pessoas, e os filhotes delas também.', 'De geração em geração, nasceram cabras cada vez mais calmas. E o grupo passou a ter leite, pelo e carne por perto.'] };
export const perguntasDomesticar = [
  { pergunta: 'Como o trigo selvagem virou o trigo das plantações?', opcoes: ['Uma pessoa inventou o trigo em um dia', 'As pessoas semeavam os grãos que conseguiam colher, por muitas gerações', 'O trigo mudou sozinho, sem ninguém por perto'], certa: 1, dica: 'Que espigas chegavam ao cesto? E quais grãos eram semeados depois?', explicacao: 'Ninguém planejou tudo. Colher e semear, ano após ano, foi mudando a planta. Isso se chama domesticação.' },
  { pergunta: 'O que é domesticar um animal?', opcoes: ['Mudar a espécie aos poucos, criando os mais mansos perto das pessoas', 'Prender um animal selvagem por um dia', 'Ensinar um animal a falar'], certa: 0, dica: 'Qual das cabras ficou perto das pessoas? Com quem os filhotes dela se parecem?', explicacao: 'Domesticar leva muitas gerações. Os mais mansos ficam, têm filhotes, e a espécie muda.' },
  { pergunta: 'Que animal viveu com as pessoas antes de todos os outros?', opcoes: ['A galinha', 'A vaca', 'O cão'], certa: 2, dica: 'Ele andou atrás de você enquanto você reunia as cabras.', explicacao: 'O cão descende de lobos e já vivia com caçadores há mais de 14 mil anos, bem antes das plantações.' }
];

// ---------- etapa 2: ganhos, custos e ritmos diferentes. certa: 0 ganho, 1 custo, 2 os dois
export const balanca = {
  pergunta: 'Para o grupo, isso é…', opcoes: ['Um ganho', 'Um custo', 'Os dois'], errado: 'Pensem de novo no que ouviram.',
  pessoas: [
    { quem: 'Mãe', curto: 'Grãos guardados', diz: 'No ano passado, a seca nos pegou sem nada. Neste ano, há grãos guardados.', certa: 0, dica: 'O que acontece quando falta caça e há grãos guardados?', explicacao: 'Grão seco dura meses. Guardar comida ajuda o grupo a passar pelos tempos difíceis.' },
    { quem: 'Caçador', curto: 'Mais trabalho', diz: 'Preparo a terra, tiro o mato, vigio, colho. Nunca trabalhei tantos dias seguidos!', certa: 1, dica: 'Ele parece descansado ou cansado?', explicacao: 'Plantar pede muitas horas de trabalho. Em vários lugares, os ossos dos primeiros agricultores mostram sinais desse esforço.' },
    { quem: 'Menino', curto: 'Doenças', diz: 'Estou com dor de barriga. O lixo, as cabras e a gente ficam todos juntos aqui.', certa: 1, dica: 'Quando o grupo mudava de lugar, o que ficava para trás?', explicacao: 'Com pessoas, animais e lixo no mesmo lugar, as doenças passam com mais facilidade.' },
    { quem: 'Mulher do grupo', curto: 'Casa para os mais velhos', diz: 'Minha mãe já não aguenta andar por três vales. Aqui, ela descansa e ensina as crianças.', certa: 0, dica: 'Para quem a caminhada era mais difícil?', explicacao: 'Ficar ajuda idosos, bebês e pessoas doentes. E dá tempo para ensinar e aprender.' },
    { quem: 'Jovem', curto: 'Mais gente', diz: 'Nasceram sete crianças neste ano. São mais braços na roça e mais bocas para comer!', certa: 2, dica: 'Leiam a frase inteira: ela tem dois lados.', explicacao: 'Com moradia fixa, a população cresce. Há mais gente para ajudar, e é preciso produzir mais comida.' }
  ]
};
// depois de ouvir as cinco pessoas, a dupla põe um ganho e um custo na balança
balanca.pesar = {
  titulo: 'Vale a pena ficar?', ganho: 'Qual ganho pesa mais?', custo: 'Qual custo preocupa mais?', conta: 'E agora: o que pesa mais?', opcoes: ['Os ganhos', 'Os custos', 'Os dois, por igual'],
  fim: ['Para vocês, ficar vale a pena, mesmo com {custo}.', 'Para vocês, ficar tem um preço alto: {custo}.', 'Para vocês, {ganho} e {custo} se equilibram.'],
  mesmo: ['Para vocês, ter mais gente ajuda mais do que atrapalha.', 'Para vocês, ter mais gente atrapalha mais do que ajuda.', 'Para vocês, ter mais gente ajuda e atrapalha na mesma medida.'], depois: 'Cada povo fez essa conta do seu jeito. Por isso, uns ficaram e outros seguiram.', botao: 'Continuar',
  diario: ['O ganho que pesa mais', 'O custo que mais preocupa'],
  // anos depois, o ancião lembra o custo escolhido
  lembra: { 'Caçador': 'Você me disse que o trabalho era o que mais preocupava. Terra cansada dá ainda mais trabalho a quem planta.', 'Menino': 'Você me disse que as doenças eram o que mais preocupava. Água barrenta também adoece. Cuidar da beira é cuidar da saúde.', 'Jovem': 'Você me disse que ter mais gente era o que mais preocupava. Mais gente pede mais casas e mais lenha. Por isso, a mata diminuiu.' }
};
// lugares em que as pessoas começaram a plantar, cada um a seu tempo; anos: há quantos mil anos, em número aproximado
export const ritmos = {
  titulo: 'Quem começou a plantar?', pedir: 'Toquem nos seis lugares do mapa.', aviso: 'Datas aproximadas: os pesquisadores ainda investigam.',
  lugares: {
    crescente: { nome: 'Crescente Fértil', lon: 40, lat: 34, anos: 11, planta: 'trigo', texto: 'Trigo, cevada e lentilha. Também cabras e ovelhas.' },
    amazonia: { nome: 'América do Sul', lon: 296, lat: -13, anos: 10, planta: 'mandioca', texto: 'Mandioca e abóbora no sudoeste da Amazônia. Mais tarde, batata nos Andes.' },
    mexico: { nome: 'México', lon: 260, lat: 18, anos: 9, planta: 'milho', texto: 'O milho veio do teosinto, um capim de espigas pequeninas.' },
    china: { nome: 'China', lon: 113, lat: 32, anos: 9, planta: 'arroz', texto: 'Arroz às margens dos rios e, no norte mais seco, painço.' },
    guine: { nome: 'Nova Guiné', lon: 144, lat: -6, anos: 7, planta: 'banana', texto: 'Banana e taro, plantados em terras altas e úmidas.' },
    sudao: { nome: 'Sudão, na África', lon: 35, lat: 15, anos: 5, planta: 'sorgo', texto: 'Sorgo, um cereal que aguenta a seca. Antes dele, já se criava gado na região.' }
  }
};
export const perguntasRitmo = [
  { pergunta: 'O que o mapa e a linha do tempo mostram?', opcoes: ['Um só povo inventou a plantação e ensinou a todos', 'Todos os povos começaram a plantar no mesmo ano', 'Povos diferentes começaram a plantar em lugares e tempos diferentes'], certa: 2, dica: 'Compare as plantas e as datas de cada lugar.', explicacao: 'Não houve um só começo. Cada povo conhecia as plantas do seu lugar, e cada um teve seu ritmo.' },
  { pergunta: 'Os povos dos sambaquis, no litoral do Brasil, pescavam e ficavam séculos no mesmo lugar. O que isso mostra?', opcoes: ['Que só fica quem planta', 'Que dá para ficar sem viver de plantações', 'Que eles não sabiam pescar'], certa: 1, dica: 'De onde vinha a comida deles? Precisavam mudar de lugar para consegui-la?', explicacao: 'O mar e as lagoas davam comida o ano todo. Ficar não depende só de plantar.' }
];

// ---------- etapa 3: dois territórios, quatro critérios
export const criterios = { agua: 'Água', solo: 'Solo', relevo: 'Relevo', clima: 'Clima' };
export const lugares4 = {
  varzea: { nome: 'Várzea', alvo: 'a várzea, perto do rio', botao: 'Ficar na várzea',
    pistas: { agua: ['Água', 'O rio corre ao lado o ano inteiro. Há água para beber, pescar e regar.'], solo: ['Solo', 'A terra é escura, fina e úmida. Quando o rio baixa, deixa uma lama fértil.'], relevo: ['Relevo', 'É quase plano. Mas há galhos secos presos no alto dos arbustos: a água já subiu até lá.'], clima: ['Clima', 'O ar é úmido e abafado. De manhã há neblina e, no fim da tarde, mosquitos.'] },
    tabela: { agua: 'Rio ao lado, o ano inteiro', solo: 'Escuro, úmido e fértil', relevo: 'Plano, mas o rio alaga', clima: 'Úmido e abafado' },
    motivos: ['A terra é fértil e alimenta muita gente', 'A água está sempre perto', 'O chão plano facilita construir e plantar'] },
  encosta: { nome: 'Encosta', alvo: 'a encosta, no morro', botao: 'Ficar na encosta',
    pistas: { agua: ['Água', 'Uma nascente brota entre as pedras. É pouca água, mas é limpa e não seca.'], solo: ['Solo', 'A terra é clara, rasa e pedregosa. Só perto da nascente ela é funda e escura.'], relevo: ['Relevo', 'O chão é inclinado. A água da chuva já abriu sulcos na terra.'], clima: ['Clima', 'O ar é seco e venta mais. As noites são mais frias.'] },
    tabela: { agua: 'Nascente: pouca, mas limpa', solo: 'Raso; bom só na nascente', relevo: 'Inclinado: a chuva abre sulcos', clima: 'Seco, com vento e noites frias' },
    motivos: ['O rio não alcança as casas', 'O ar seco conserva os grãos guardados', 'Do alto, dá para ver longe'] }
};
export const comparar = { titulo: 'Um lugar ao lado do outro', certo: 'Isso mesmo.', errado: 'Olhem a tabela de novo.',
  perguntas: [
    { p: 'Onde uma roça cresce melhor?', r: 'varzea', porque: 'Solo escuro e úmido costuma ter mais alimento para as plantas.' },
    { p: 'Onde os grãos guardados estragam menos?', r: 'encosta', porque: 'O ar seco e o vento evitam o mofo.' },
    { p: 'Onde a água pode entrar nas casas?', r: 'varzea', porque: 'No tempo das chuvas, o rio sobe e cobre a parte baixa.' },
    { p: 'Onde a chuva carrega mais terra?', r: 'encosta', porque: 'No terreno inclinado, a água desce com força e leva o solo. É a erosão.' }
  ],
  escolher: 'Onde o nosso povo vai ficar?', sobre: 'Escolha da dupla: os dois lugares servem, e os dois têm riscos', motivo: 'Qual é o motivo mais forte?' };
export const riscos = {
  varzea: { pergunta: 'O rio sobe todo ano, no tempo das chuvas. O que fazer?', opcoes: ['Casas na parte mais alta e roças na parte baixa', 'Casas bem na beira, para ficar perto da água', 'Tapar o rio com pedras'], certa: 0, dica: 'O que pode ficar molhado por alguns dias: a roça vazia ou a casa?', explicacao: 'A cheia deixa lama fértil para as roças. As casas ficam secas, no terreno mais alto.', curto: 'Casas no alto, roças na parte baixa.' },
  encosta: { pergunta: 'A chuva desce a encosta e leva a terra. O que fazer?', opcoes: ['Arrancar todas as plantas, para a água passar', 'Plantar em cima dos sulcos', 'Fazer degraus de pedra, que seguram a terra e a água'], certa: 2, dica: 'Uma escada faz a água descer mais devagar ou mais depressa?', explicacao: 'Os degraus se chamam terraços. Povos de muitos lugares, como os Andes, plantam assim até hoje.', curto: 'Degraus de pedra para segurar a terra.' }
};

// ---------- etapa 4: a planta digital. Cada quadrado vale 5 passos.
export const PASSOS = 5;
export const pecas4 = {
  agua: { nome: 'Ponto de água', plural: 'Ponto de água', n: 1, guia: { varzea: 'Onde o povo vai buscar água? Toquem em um quadrado ao lado do rio.', encosta: 'Onde o povo vai buscar água? Toquem em um quadrado ao lado da nascente.' } },
  casa: { nome: 'Moradia', plural: 'Moradias', n: 3, guia: { varzea: 'Onde ficam as três moradias? Pensem na cheia e na distância até a água.', encosta: 'Onde ficam as três moradias? Evitem os sulcos e o terreno muito inclinado.' } },
  praca: { nome: 'Área coletiva', plural: 'Área coletiva', n: 1, guia: { varzea: 'Onde todos se reúnem? Escolham um lugar perto das três moradias.', encosta: 'Onde todos se reúnem? Escolham um lugar perto das três moradias.' } },
  roca: { nome: 'Cultivo', plural: 'Cultivos', n: 2, guia: { varzea: 'Onde ficam os dois cultivos? Procurem a terra escura.', encosta: 'Onde ficam os dois cultivos? Procurem a terra escura.' } },
  curral: { nome: 'Cercado das cabras', plural: 'Cercado', n: 1, guia: { varzea: 'E o cercado das cabras? Longe da água de beber e das roças.', encosta: 'E o cercado das cabras? Longe da água de beber e das roças.' } }
};
// o que há em cada quadrado, quando a dupla toca nele
export const terrenos = { r: 'Rio', n: 'Nascente', b: 'Beira do rio: alaga na cheia', f: 'Terra escura e fértil', g: 'Terra escura e fértil, que alaga na cheia', t: 'Terra firme', a: 'Mata', p: 'Pedras', i: 'Terreno muito inclinado', s: 'Sulco aberto pela chuva' };
export const naoDa = { r: 'Aqui é o rio. Escolham outro quadrado.', n: 'Aqui brota a nascente. Escolham outro quadrado.', p: 'Há pedras grandes aqui. Escolham outro quadrado.', a: 'Aqui há mata: ela dá sombra, frutos e lenha. Escolham outro quadrado.', agua: 'Aqui não há água por perto. Toquem ao lado dela.', cheio: 'Já está tudo no lugar. Toquem em uma peça para tirar.' };
export const montagem = {
  legenda: { titulo: 'Primeiro, a legenda', texto: 'Escolham um símbolo para cada coisa. Um bom símbolo é simples e não se confunde com os outros.', botao: 'Usar esta legenda', parecidos: 'Os símbolos da moradia e do cercado estão muito parecidos. Quem lê a planta vai se confundir. Troquem um deles.' },
  norte: { titulo: 'Agora, a orientação', texto: { varzea: 'O sol nasce do lado do rio. Girem a seta até ela apontar para o norte.', encosta: 'O sol nasce do lado direito desta planta. Girem a seta até ela apontar para o norte.' }, botao: 'O norte é para cá', dica: 'De frente para o sol nascente, que está no leste, o norte fica à esquerda.', certo: 'Isso! De frente para o leste, o norte fica à esquerda. Nesta planta, ele está em cima.' },
  titulo: 'A planta da comunidade', escala: '1 quadrado = 5 passos', conferir: 'Conferir a planta', ajustar: 'Ajustar a planta', ok: 'A planta funciona!', falta: 'Quase lá!', usar: 'Usar esta planta',
  justificar: 'Por que o nosso povo vai ficar aqui?', nota: 'O texto vai aparecer na planta. Não usem nomes de vocês.', modelo: 'Vamos ficar porque há água perto, a terra é boa e…'
};
// a planta é conferida ponto por ponto
export const conferencia = {
  varzea: { risco: ['As moradias estão fora da parte que alaga', 'Há moradia na parte que alaga na cheia'] }, encosta: { risco: ['As moradias estão fora dos sulcos e do terreno muito inclinado', 'Há moradia em um sulco ou no terreno muito inclinado'] },
  perto: ['A água fica perto das moradias', 'Há moradia longe demais da água: o máximo é 6 quadrados'], roca: ['Os cultivos estão na terra escura', 'Há cultivo fora da terra escura'],
  praca: ['Todos chegam depressa à área coletiva', 'Há moradia longe da área coletiva: o máximo é 3 quadrados'], curral: ['As cabras não sujam a água nem comem a roça', 'O cercado precisa ficar a pelo menos 3 quadrados da água e 2 dos cultivos']
};
export const materiais = { pergunta: 'Do que vão ser feitas as casas?', sobre: 'A casa usa o que o lugar oferece',
  opcoes: { barro: 'Barro e palha', pedra: 'Pedra e galhos', couro: 'Couro e varas' },
  resposta: {
    varzea: { barro: ['Boa escolha', 'A várzea tem barro e capim de sobra. Misturados e secos ao sol, eles viram parede.'], pedra: ['Dá certo, com esforço', 'Na várzea há poucas pedras: será preciso trazê-las do morro. As paredes vão durar muito.'], couro: ['Boa para quem parte', 'A tenda de couro é leve e serve bem a quem viaja. Para ficar, escolham algo que aguente anos de chuva.'] },
    encosta: { barro: ['Dá certo, com esforço', 'Na encosta há pouco barro: será preciso trazê-lo da beira do rio. As casas vão ser frescas.'], pedra: ['Boa escolha', 'O morro oferece pedras à vontade. Empilhadas, elas viram paredes fortes.'], couro: ['Boa para quem parte', 'A tenda de couro é leve e serve bem a quem viaja. Para ficar, escolham algo que aguente anos de vento.'] }
  } };
// a planta posta à prova: em cada pista, uma parte da planta resolve. {n} quadrados, {r} passos
export const prova = {
  titulo: 'A planta à prova', pedir: 'Toquem no quadrado certo.', ir: 'Ir até lá', abrir: 'Planta', objetivo: 'Procure {coisa}', semPista: 'Abra a planta e leia a pista', acao: 'Pegar', perto: 'Está perto! Olhem para o chão.', ajuda: 'Uma luz para ajudar: é ali.',
  aqui: 'A seta escura mostra onde vocês estão. Faltam {falta}.', chegaram: 'Vocês já estão no quadrado certo. Olhem para o chão.', achou: ['A legenda funcionou: a flauta está aqui!', 'A direção estava certa: aqui está a pedra de moer!', 'A escala funcionou: aqui está o cesto!'], fim: 'As três coisas foram achadas. Volte ao ancião.',
  coisas: [{ nome: 'a flauta de osso', Nome: 'A flauta de osso' }, { nome: 'a pedra de moer', Nome: 'A pedra de moer' }, { nome: 'o cesto de sementes', Nome: 'O cesto de sementes' }],
  nomes: { praca: ['da área coletiva', 'Da área coletiva', 'a área coletiva'], agua: ['do ponto de água', 'Do ponto de água', 'o ponto de água'], curral: ['do cercado das cabras', 'Do cercado das cabras', 'o cercado das cabras'] },
  pistas: [
    { ideia: 'Leiam a legenda', pista: '{Coisa} está junto do cercado das cabras.', dica: ['Procurem na legenda: que símbolo é o do cercado?', 'O símbolo do cercado está na legenda, em último lugar.', 'O quadrado que pisca é o do cercado.'], certo: 'Isso! A legenda conta o que cada símbolo quer dizer.' },
    { ideia: 'Usem a seta do norte', pista: '{Coisa} está a {n} quadrados {de}, para o {dir}.', dica: ['Achem {ponto} e contem {n} quadrados para o {dir}.', 'A seta mostra o norte. Nesta planta, o {dir} fica {lado}.', 'O quadrado que pisca está {n} quadrados para o {dir}.'], certo: 'Isso! Nesta planta, o {dir} fica {lado}. A seta do norte diz para onde ir.' },
    { ideia: 'Usem a escala', pista: '{Coisa} está a {r} passos {de}, para o {dir}.', dica: ['A escala diz: 1 quadrado vale 5 passos. Quantos quadrados dão {r} passos?', 'São {n} quadrados. Contem a partir {de}, para o {dir}.', 'O quadrado que pisca está a {n} quadrados: {r} passos.'], certo: 'Isso! São {n} quadrados de 5 passos. A escala liga o desenho ao tamanho real.' }
  ]
};
export const perguntasPlanta = [
  { pergunta: 'Uma visitante abre a planta e não sabe o que são os desenhos. Onde ela descobre?', opcoes: ['Na legenda', 'Na seta do norte', 'Na cor do papel'], certa: 0, dica: 'Que parte explica o que cada símbolo quer dizer?', explicacao: 'A legenda explica os símbolos. Sem ela, só entende a planta quem a desenhou.' },
  { pergunta: 'Qual é a diferença entre uma planta e uma foto do chão?', opcoes: ['Nenhuma: as duas são iguais', 'A planta mostra o lugar visto de cima, com símbolos e escala', 'A foto do chão sempre mostra tudo'], certa: 1, dica: 'De onde o pássaro olha?', explicacao: 'Quem desenha a planta escolhe o que mostrar e o que deixar de fora.' }
];

// ---------- etapa 5: dez anos vistos do alto, e o que mudou na paisagem, por que mudou e como cuidar
export const dezAnos = {
  ano: 'Ano', anos: [[1, 'A comunidade acaba de nascer.'], [3, 'As casas e as cercas pedem madeira. O fogo pede lenha.'], [5, 'Todo ano, o trigo nasce na mesma terra.'], [7, 'Todo dia, pessoas e cabras descem até a água.'], [9, 'Nasceram crianças que nunca dormiram em outro lugar.']],
  titulo: 'O que mudou em dez anos?', guia: 'Comparem as duas imagens. Toquem no que mudou.', botoes: ['Ano 1', 'Ano 10'], conta: '{n} de 3 mudanças', fim: 'Vocês acharam as três. Agora falta saber por quê.', botao: 'Descobrir por quê', nada: 'Aqui quase nada mudou.', caminhos: 'Sim, abriram-se caminhos: são os passos de todo dia. Procurem outras três mudanças.', dicas: { mata: 'Comparem as árvores.', solo: 'Comparem as roças.', agua: 'Comparem a beira da água.' },
  achou: { mata: 'Há menos árvores.', solo: 'Uma roça ficou falhada e clara.', agua: 'A água e a beira ficaram barrentas.' }
};
export const impactos = {
  mata: { alvo: 'as árvores cortadas', nome: 'Árvores cortadas', ver: 'Onde havia mata, há tocos. O chão ficou sem sombra.', pergunta: 'Por que a mata sumiu daqui?', opcoes: ['As árvores morreram de velhas, todas juntas', 'Quem fica usa madeira do mesmo lugar, ano após ano: casas, cercas, lenha', 'O vento levou as árvores'], certa: 1, dica: 'O que as pessoas queimam e constroem todos os dias?', explicacao: 'Antes, o grupo partia, e a mata se refazia. Agora, o corte não para, e ela não tem tempo de voltar.',
    cuidado: 'O que o povo vai combinar?', opcoesCuidado: [['Plantar mudas onde houve corte', 'As mudas levam anos para crescer. Quem planta hoje cuida de quem ainda vai nascer.'], ['Cortar só galhos e deixar o tronco brotar', 'Muitas árvores rebrotam quando o tronco fica vivo. É madeira hoje e amanhã.']] },
  solo: { alvo: 'a roça cansada', nome: 'Roça cansada', ver: 'O trigo nasce baixo e falhado. A terra está clara e dura.', pergunta: 'Por que esta terra dá cada vez menos?', opcoes: ['O trigo não gosta de sol', 'Alguém trocou a terra de noite', 'Todo ano a mesma planta tira os mesmos nutrientes, sem descanso'], certa: 2, dica: 'O que a planta tira do chão? E o que volta para ele?', explicacao: 'O solo se cansa quando só damos trabalho a ele. Sem descanso e sem adubo, cada colheita é menor.',
    cuidado: 'O que o povo vai combinar?', opcoesCuidado: [['Deixar a terra descansar e trocar a planta', 'Lentilhas e favas devolvem força ao solo. Uma roça trabalha enquanto a outra descansa.'], ['Devolver restos de comida, cinza e esterco', 'O que sobra vira alimento para a terra. Na Amazônia, povos indígenas fizeram assim a terra preta.']] },
  agua: { alvo: 'o caminho da água', nome: 'Água turva', ver: 'A beira está pisada e sem plantas. A água corre barrenta.', pergunta: 'Por que a água ficou barrenta?', opcoes: ['Sem plantas na beira e com tanta gente pisando, a terra solta cai na água', 'A água envelheceu', 'Os peixes pintaram a água'], certa: 0, dica: 'O que segurava a terra da beira antes de o caminho existir?', explicacao: 'As raízes seguram a terra. Quando a beira fica nua, a chuva leva o solo para dentro da água.',
    cuidado: 'O que o povo vai combinar?', opcoesCuidado: [['Deixar as plantas da beira crescerem', 'As plantas da margem seguram a terra e filtram o que a chuva traz.'], ['Separar o lugar de beber do lugar de lavar', 'Quem bebe fica mais perto de onde a água vem. Quem lava fica mais abaixo.']] }
};
export const perguntaFinal4 = {
  antes: ['Os viajantes trouxeram histórias, sementes e conchas do mar.', 'Um menino riu deles porque não têm casa. Por isso, quero lhe fazer uma última pergunta.'],
  pergunta: 'O que dizer ao menino sobre o povo que viaja?', opcoes: ['Que ele está atrasado: ainda não aprendeu a ficar', 'Que um dia todos os povos vão viver como nós', 'Que ele fez outra escolha e tem saberes que nós não temos'], certa: 2,
  dica: 'Lembre-se de tudo o que nós sabíamos quando também andávamos.', explicacao: 'Não há um caminho único. Até hoje, há povos que ficam, povos que seguem e povos que fazem as duas coisas.'
};
// um povo que nunca para passa pela comunidade
export const viajantes = {
  chegaram: 'Chegaram viajantes à área coletiva. Vá conversar com eles.', objetivo: 'Converse com os viajantes', acao: 'Conversar',
  falas: { 'Viajante': ['Nossa casa cabe nas costas. O que não cabe, a gente leva na cabeça.', 'Eu sei onde há água em cada mês do ano. E sei que planta cura e que planta faz mal.'], 'Jovem viajante': ['Já vi o mar, o deserto e a montanha. Estas conchas são para vocês.', 'Quando a caça some daqui, nós sabemos para onde ela foi.'] }
};
export const cartas4 = {
  espiga: { nome: 'A espiga que espera', texto: 'O trigo selvagem solta os grãos no chão. O domesticado segura até a colheita. Essa mudança levou mais de mil anos e aparece nos grãos achados em sítios antigos.' },
  cao: { nome: 'O primeiro companheiro', texto: 'O cão descende de lobos e vivia com caçadores há mais de 14 mil anos. Cabras e ovelhas vieram bem depois, há cerca de 10 mil anos.' },
  sambaqui: { nome: 'Ficar sem plantar', texto: 'Sambaquis são montes de conchas, terra e restos, erguidos por povos do litoral do Brasil há milhares de anos. Alguns têm a altura de um prédio.' },
  visto: { nome: 'Vista de cima', texto: 'Em Çatalhöyük, na Turquia, uma pintura de mais de 8 mil anos pode ser a planta de uma aldeia. Outros veem nela uma pele de leopardo. O debate continua.' },
  terrapreta: { nome: 'Terra preta', texto: 'Povos indígenas da Amazônia criaram um solo escuro e fértil com restos de comida, carvão e cerâmica. Milhares de anos depois, ele ainda dá boas roças.' }
};
export const agora4 = [
  'Salvem a planta da comunidade e mostrem aos professores: ela é o produto da semana 4.',
  'Olhem a rua da escola: o que as pessoas mudaram na paisagem? Por que mudaram? Quem cuida dela?',
  'O progresso está salvo. Na Jornada 5, Organização social, o povo vai combinar quem decide, quem produz e quem ensina. Ela já está pronta: toquem em Encerrar por hoje e depois em Jornadas.'
];
