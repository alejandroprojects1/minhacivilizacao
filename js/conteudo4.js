// TEXTOS E PERGUNTAS DA JORNADA 4: SEDENTARISMO
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
// {povo} é trocado pelo nome do povo da dupla.
//
// A pergunta da jornada é: vale a pena ficar?
// Ficar traz ganhos e custos. Cada povo respondeu do seu jeito e no seu tempo: não existe um caminho único.

export const etapas4 = [
  ['Sementes e cabras', 'História: como as plantas e os animais mudaram'],
  ['Ganhos e custos', 'História: o que muda para quem fica'],
  ['Dois lugares', 'Geografia: comparar água, solo, relevo e clima'],
  ['A planta da comunidade', 'Inclusão Digital: legenda, orientação e escala'],
  ['A paisagem muda', 'O que mudou, por que mudou e como cuidar']
];
export const missoes4 = {
  1: { disciplina: 'História', nome: 'Sementes e cabras' },
  2: { disciplina: 'História', nome: 'Ganhos e custos' },
  3: { disciplina: 'Geografia', nome: 'Dois lugares' },
  4: { disciplina: 'Inclusão Digital', nome: 'A planta da comunidade' },
  5: { disciplina: 'Encerramento', nome: 'A paisagem muda' }
};
export const abertura4 = ['Muitas gerações depois.', 'As chuvas voltaram. O trigo selvagem tomou conta dos vales.'];

// ---------- falas curtas: elas tocam enquanto a dupla joga
export const falas4 = {
  semNome: 'Que bom ver vocês! Qual é mesmo o nome do nosso povo?',
  chegada: ['No ano passado, caíram grãos aqui. Olhem: nasceu trigo!', 'E se a gente semear de propósito? Levem estes grãos até a terra limpa.'],
  cabras: ['Com os animais foi parecido. Levem as três cabras até o cercado.', 'A mansa segue vocês. As outras fogem: cheguem por trás, com calma.'],
  conselho: 'Um ano inteiro no mesmo lugar! Venham até a fogueira.',
  mundo: 'Nos meus sonhos, eu vejo outros povos fazendo a mesma pergunta. Puxem o tempo.',
  lugares: ['O povo quer ficar. Mas onde?', 'Conheçam os dois lugares: a várzea, perto do rio, e a encosta, no morro.'],
  planta: ['Uma casa se ergue em poucos dias. Uma comunidade pede um desenho.', 'É a planta: o lugar visto de cima, como um pássaro vê.'],
  prova: ['Será que a planta funciona? Escondi três coisas na comunidade.', 'Desta vez, não há luz nem seta. Só a planta.'],
  anos: 'Agora, vejam a comunidade do alto. Passem os anos, um a um.',
  impactos: 'Ver ainda não é entender. Vão até cada marca e descubram como e por que ela surgiu.',
  hoje: 'Chegaram viajantes à área coletiva. Vão conversar com eles.',
  fim: ['Guardem isso, {povo}: ficar foi a nossa escolha, não a única.', 'Já somos muitos. Quem decide? Quem produz? Quem ensina? Essa conversa fica para amanhã.'],
  dicas: {
    semear: 'A terra limpa fica onde está a luz. São quatro covas.',
    colher: 'O trigo está maduro. Vão até a roça e colham.',
    cabras: 'Fiquem atrás da cabra e andem com calma. A mansa vem sozinha.',
    lugares: 'A várzea fica para o lado do rio. A encosta fica no morro.',
    prova: 'Abram a planta. Ela tem a legenda, a seta do norte e a escala.',
    impactos: 'Sigam a luz. São três marcas: nas árvores, na roça e na água.',
    hoje: 'Conversem primeiro com os viajantes.',
    fim: 'Esta jornada terminou. Descansem. Amanhã, vamos falar de quem decide.'
  },
  outros: {
    'Mulher do grupo': 'O trigo dá trabalho até virar comida: é preciso bater, peneirar e moer.',
    'Menina': 'O cão dorme do meu lado. O avô do meu avô já tinha um cão.',
    'Menino': 'Contei os grãos de uma espiga. Deu mais do que os meus dedos!',
    'Caçador': 'Ainda saio para caçar. Mas agora volto sempre para o mesmo lugar.',
    'Mãe': 'Meu filho está pesado. Neste ano, não precisei carregá-lo por três vales.',
    'Jovem': 'Meu tio seguiu com outro grupo. Para ele, casa parada é casa sem histórias.'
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
export const cao = 'O cão já vivia com a gente muito antes das plantações.';

// ---------- etapa 1: semear, puxar o tempo, vigiar, colher por gerações e reunir as cabras
export const plantio = {
  objetivo: 'Semeiem a terra limpa', acao: 'Semear', soltar: 'Soltar os grãos', cobrir: 'Cobrir com terra', cobertos: 'Cobertos com terra, os grãos ficam longe dos pássaros.',
  de: 'Semeadura', ate: 'Colheita', chuvas: 'Puxem o tempo até as chuvas', pronto: 'Está semeado. Agora, puxem o tempo.', mato: 'O mato nasceu junto! Arranquem, antes que ele abafe o trigo.', tocar: 'Toquem no mato para arrancar', limpo: 'Quem planta não pode ir longe.', dourar: 'Puxem o tempo até o trigo dourar', passaros: 'O trigo amadureceu. Os pássaros também viram: espantem!'
};
// entre a semeadura e a colheita, os pássaros descem para comer os grãos
export const vigiar = {
  titulo: 'Pássaros espantados', toque: 'Toquem em cada pássaro.', tecla: 'Cliquem em cada pássaro, ou apertem E.', foi: ['Esse já foi!', 'Lá se vai mais um.', 'De olho na roça!'], comeu: 'Esse comeu e foi embora.',
  todos: 'Nenhum pássaro encheu o papo hoje!', alguns: 'Os pássaros levaram um pouco. Ainda sobra muito trigo.'
};
export const espigas = {
  objetivo: 'Colham o trigo', acao: 'Colher', pedir: 'Toquem nas espigas. Encham o cesto.', caiu: 'Os grãos caíram! O trigo selvagem solta tudo no chão.', ficou: 'Esta segurou os grãos. Vai para o cesto.', medidor: '{n} de 8 seguram os grãos', semear: 'Semear estes grãos', guardar: 'Guardar a colheita',
  rodadas: [
    { quando: 'Primeira colheita', firmes: 2, cesto: 2, fim: 'Só chegaram ao cesto as espigas que seguram os grãos. Semeiem esses.' },
    { quando: 'Muitas colheitas depois', firmes: 5, cesto: 3, fim: 'Já há mais espigas que seguram! Elas puxaram às que vocês semearam.' },
    { quando: 'Mais de mil anos depois', firmes: 7, cesto: 4, fim: 'Quase todas seguram. O trigo precisa da gente para nascer. E a gente, dele.' }
  ],
  fim: 'Muitas escolhas pequenas mudaram a planta. Isso se chama domesticar.'
};
export const pastoreio = { objetivo: 'Levem as cabras até o cercado', mansa: 'Esta é mansa: ela vem atrás de vocês', atras: 'fiquem atrás dela, com calma', entrou: 'Uma cabra no cercado!', depois: ['As mansas ficam por perto, e os filhotes puxam a elas.', 'De geração em geração, nasceram cabras cada vez mais calmas.'] };

// ---------- etapa 2: o conselho dos ganhos e custos. certa: 0 ganho, 1 custo, 2 os dois
export const balanca = {
  pessoas: [
    { quem: 'Mãe', curto: 'Grãos guardados', icone: 'comida', certa: 0, diz: 'No ano passado, a seca nos pegou sem nada. Neste ano, há grãos guardados.', explicacao: 'Grão seco dura meses. Guardar comida ajuda o grupo nos tempos difíceis.' },
    { quem: 'Caçador', curto: 'Mais trabalho', icone: 'trabalho', certa: 1, diz: 'Preparo a terra, tiro o mato, vigio, colho. Nunca trabalhei tantos dias seguidos!', explicacao: 'Em vários lugares, os ossos dos primeiros agricultores mostram sinais desse esforço.' },
    { quem: 'Menino', curto: 'Doenças', icone: 'doenca', certa: 1, diz: 'Estou com dor de barriga. O lixo, as cabras e a gente ficam todos juntos aqui.', explicacao: 'Com pessoas, animais e lixo no mesmo lugar, as doenças passam com mais facilidade.' },
    { quem: 'Mulher do grupo', curto: 'Descanso para os mais velhos', icone: 'casa', certa: 0, diz: 'Minha mãe já não aguenta andar por três vales. Aqui, ela descansa e ensina as crianças.', explicacao: 'Ficar ajuda idosos, bebês e pessoas doentes. E dá tempo para ensinar e aprender.' },
    { quem: 'Jovem', curto: 'Mais gente', icone: 'gente', certa: 2, diz: 'Nasceram sete crianças neste ano. São mais braços na roça e mais bocas para comer!', explicacao: 'Com moradia fixa, a população cresce: há mais ajuda, e é preciso mais comida.' }
  ],
  diario: ['O ganho que pesa mais', 'O custo que mais preocupa'],
  // anos depois, o ancião lembra o custo escolhido
  lembra: { 'Caçador': 'Vocês temiam o trabalho. Terra cansada dá ainda mais.', 'Menino': 'Vocês temiam as doenças. Água suja também adoece.', 'Jovem': 'Vocês temiam ter mais gente. Mais gente gasta mais lenha.' }
};
export const conselho4 = {
  chamar: 'Vale a pena ficar? Ouçam o povo e ponham cada fala na balança.', lados: ['ganho', 'custo'], ganho: 'Ganho', custo: 'Custo', ouvir: 'Ganho ou custo? Ponham a pedra no prato certo.',
  errou: 'Escutem de novo: isso ajuda ou atrapalha o povo?', outro: 'E o outro lado dessa fala?', fim: 'Três ganhos e três custos.',
  pesar: { ganho: 'Que ganho pesa mais para vocês?', custo: 'E que custo preocupa mais?', conta: 'No fim, o que pesa mais?', opcoes: ['Os ganhos', 'Os custos', 'Os dois, por igual'],
    fim: ['Para vocês, os ganhos pesam mais. Outros povos fizeram a conta e seguiram viagem.', 'Para vocês, os custos pesam mais. Então, vamos ficar de olho neles.', 'Para vocês, os dois lados se equilibram. É uma escolha difícil mesmo.'] }
};
// lugares em que as pessoas começaram a plantar, cada um a seu tempo; anos: há quantos mil anos, em número aproximado
export const ritmos = {
  titulo: 'Quem começou a plantar?', pedir: 'Puxem o tempo.', tocar: 'Uma luz no mapa! Toquem nela.', ini: '12 mil anos atrás', hoje: 'Hoje', aviso: 'Datas aproximadas: os pesquisadores ainda investigam.', quando: '{nome}, há cerca de {n} mil anos', botao: 'Continuar',
  fim: 'Não houve um só começo: cada povo, no seu lugar e no seu tempo.',
  lugares: {
    crescente: { nome: 'Crescente Fértil', lon: 40, lat: 34, anos: 11, planta: 'trigo', texto: 'Trigo, cevada e lentilha. Também cabras e ovelhas.' },
    amazonia: { nome: 'América do Sul', lon: 296, lat: -13, anos: 10, planta: 'mandioca', texto: 'Mandioca e abóbora na Amazônia. Mais tarde, batata nos Andes.' },
    mexico: { nome: 'México', lon: 260, lat: 18, anos: 9, planta: 'milho', texto: 'O milho veio do teosinto, um capim de espigas pequeninas.' },
    china: { nome: 'China', lon: 113, lat: 32, anos: 9, planta: 'arroz', texto: 'Arroz às margens dos rios e, no norte mais seco, painço.' },
    sambaqui: { nome: 'Litoral do Brasil', lon: 311, lat: -27, anos: 8, planta: 'conchas', texto: 'Aqui, o mar dava comida o ano todo. O povo ficou sem viver de plantações.' },
    guine: { nome: 'Nova Guiné', lon: 144, lat: -6, anos: 7, planta: 'banana', texto: 'Banana e taro, plantados em terras altas e úmidas.' },
    sudao: { nome: 'Sudão, na África', lon: 35, lat: 15, anos: 5, planta: 'sorgo', texto: 'Sorgo, um cereal que aguenta a seca. Antes dele, já se criava gado.' }
  }
};

// ---------- etapa 3: dois territórios. Em cada um, a dupla enche a cabaça, cava, puxa a chuva e estende grãos ao ar
export const criterios = { agua: 'Água', solo: 'Solo', relevo: 'Relevo', clima: 'Clima' };
export const lugares4 = {
  varzea: { nome: 'Várzea', alvo: 'a várzea, perto do rio', botao: 'Ficar na várzea',
    agua: { vezes: 3, fazer: 'Encham a cabaça no rio.', fim: 'O rio corre aqui o ano inteiro. Água não falta.' },
    solo: { vezes: 3, fazer: 'Cavem. Como é a terra?', fim: 'Escura, fina e úmida. Boa para a roça.' },
    relevo: { fazer: 'O chão é plano. Mas olhem o arbusto: há galhos secos presos no alto!', olhem: 'Galhos secos', quem: 'Quem os pôs ali? Puxem o tempo e vejam.', fim: 'O rio! No tempo das chuvas, ele sobe até aqui.' },
    clima: { fazer: 'Estendam grãos no couro. O ar vai cuidar deles?', fim: 'O ar é úmido e abafado. Os grãos mofaram.' },
    tabela: { agua: 'Rio ao lado, o ano inteiro', solo: 'Escuro, úmido e fértil', relevo: 'Plano, mas o rio alaga', clima: 'Úmido e abafado' },
    motivos: ['A terra é fértil e alimenta muita gente', 'A água está sempre perto', 'O chão plano facilita construir e plantar'] },
  encosta: { nome: 'Encosta', alvo: 'a encosta, no morro', botao: 'Ficar na encosta',
    agua: { vezes: 6, fazer: 'Encham a cabaça na nascente.', fim: 'É pouca água, mas é limpa. E não seca.' },
    solo: { vezes: 3, fazer: 'Cavem aqui também.', fim: 'Rasa e cheia de pedras. Só perto da nascente ela é funda.' },
    relevo: { fazer: 'O chão é inclinado. O que a chuva faz aqui?', fim: 'Ela desce com força, abre sulcos e leva a terra.' },
    clima: { fazer: 'Estendam os grãos. E agora?', fim: 'O ar é seco e venta. Os grãos estão prontos para guardar.' },
    tabela: { agua: 'Nascente: pouca, mas limpa', solo: 'Raso; bom só na nascente', relevo: 'Inclinado: a chuva abre sulcos', clima: 'Seco, com vento e noites frias' },
    motivos: ['O rio não alcança as casas', 'O ar seco conserva os grãos guardados', 'Do alto, dá para ver longe'] }
};
export const conhecer4 = { acao: 'Conhecer o lugar', objetivo: 'Vão até {alvo}', encher: 'Encher a cabaça', cabaca: 'Cabaça', cavar: 'Cavar', galhos: 'Toquem nos galhos secos', estender: 'Estender os grãos', seca: 'Seca', chuvas: 'Chuvas', puxar: 'Puxem o tempo até as chuvas', hoje: 'Hoje', dias: 'Cinco dias depois', secar: 'Puxem cinco dias' };
export const comparar = { abre: 'Os dois lugares, vistos do alto. Toquem no lugar certo.', errado: 'Lembrem do que vocês fizeram lá.',
  perguntas: [
    { p: 'Onde a roça cresce melhor?', r: 'varzea', porque: 'A terra da várzea é escura e úmida.' },
    { p: 'Onde os grãos guardados duram mais?', r: 'encosta', porque: 'Na encosta, o ar seco evita o mofo.' },
    { p: 'Onde a água pode entrar nas casas?', r: 'varzea', porque: 'Na várzea, o rio sobe no tempo das chuvas.' },
    { p: 'Onde a chuva leva mais terra?', r: 'encosta', porque: 'Na encosta. Isso se chama erosão.' }
  ],
  escolher: 'Onde o nosso povo vai ficar?', sobre: 'Os dois lugares servem, e os dois têm riscos.', motivo: 'Qual é o motivo mais forte?' };
// o risco do lugar escolhido: a dupla testa com a chuva até funcionar
export const riscos = {
  varzea: { abre: 'O rio sobe todo ano. Onde vai ficar a primeira casa?', pedir: 'Toquem no lugar da casa', beira: 'Na beira', baixa: 'Na parte baixa', alta: 'Na parte mais alta', testar: 'Agora, puxem as chuvas.', entrou: 'A água entrou na casa! Escolham outro lugar.', certo: 'A casa ficou seca!', fim: 'E a cheia deixou lama fértil na parte baixa: ali vai a roça.',
    explicacao: 'A cheia deixa lama fértil para as roças. As casas ficam secas, no terreno mais alto.', curto: 'Casas no alto, roças na parte baixa.' },
  encosta: { abre: 'A chuva vai descer a encosta. Puxem o tempo e olhem a terra.', medidor: 'Terra boa', levou: 'Ela levou a terra boa! Ponham degraus de pedra no caminho da água.', pedir: 'Toquem para pôr os degraus', testar: 'Puxem a chuva outra vez.', certo: 'Os degraus seguraram a terra!', fim: 'São terraços. Nos Andes, há povos que plantam assim até hoje.',
    explicacao: 'Os degraus se chamam terraços: a água desce devagar e a terra fica. Povos de muitos lugares, como os Andes, plantam assim até hoje.', curto: 'Degraus de pedra para segurar a terra.' }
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
  legenda: { titulo: 'A legenda', texto: 'Escolham um símbolo para cada coisa.', botao: 'Usar esta legenda', parecidos: 'A moradia e o cercado estão muito parecidos. Quem lê vai se confundir: troquem um deles.' },
  norte: { titulo: 'A orientação', texto: { varzea: 'O sol nasce do lado do rio. Girem a seta até o norte.', encosta: 'O sol nasce do lado direito da planta. Girem a seta até o norte.' }, botao: 'O norte é para cá', dica: 'De frente para o sol nascente, o norte fica à esquerda.', certo: 'Isso! Nesta planta, o norte fica em cima.' },
  titulo: 'A planta da comunidade', escala: '1 quadrado = 5 passos', conferir: 'Conferir a planta', ajustar: 'Ajustar a planta', ok: 'A planta funciona!', falta: 'Quase lá!', usar: 'Usar esta planta', cheia: 'Está tudo no lugar. Confiram a planta.', trocar: 'Toquem em uma peça para tirar.',
  erguer: 'Toquem em cada lugar para erguer a comunidade.', pronta: 'O desenho virou lugar. Cada coisa está onde vocês marcaram.',
  justificar: 'Por que o nosso povo vai ficar aqui?', nota: 'O texto vai aparecer na planta. Não usem nomes de vocês.', modelo: 'Vamos ficar porque há água perto, a terra é boa e…', mostrar: 'A planta da comunidade está pronta!'
};
// a planta é conferida ponto por ponto
export const conferencia = {
  varzea: { risco: ['As moradias estão fora da parte que alaga', 'Há moradia na parte que alaga na cheia'] }, encosta: { risco: ['As moradias estão fora dos sulcos e do terreno muito inclinado', 'Há moradia em um sulco ou no terreno muito inclinado'] },
  perto: ['A água fica perto das moradias', 'Há moradia longe demais da água: o máximo é 6 quadrados'], roca: ['Os cultivos estão na terra escura', 'Há cultivo fora da terra escura'],
  praca: ['Todos chegam depressa à área coletiva', 'Há moradia longe da área coletiva: o máximo é 3 quadrados'], curral: ['As cabras não sujam a água nem comem a roça', 'O cercado precisa ficar a pelo menos 3 quadrados da água e 2 dos cultivos']
};
export const materiais = { pergunta: 'Do que vão ser feitas as casas?', escolher: 'Escolham o que o lugar oferece',
  opcoes: { barro: 'Barro e palha', pedra: 'Pedra e galhos', couro: 'Couro e varas' },
  resposta: {
    varzea: { barro: 'Boa escolha: na várzea há barro e capim de sobra.', pedra: 'Dá certo, com esforço: as pedras vão vir do morro.', couro: 'O couro é leve, bom para quem viaja. Para ficar, escolham algo que dure.' },
    encosta: { barro: 'Dá certo, com esforço: o barro vai vir da beira do rio.', pedra: 'Boa escolha: o morro oferece pedras à vontade.', couro: 'O couro é leve, bom para quem viaja. Para ficar, escolham algo que dure.' }
  } };
// a planta posta à prova: em cada pista, uma parte da planta resolve. {n} quadrados, {r} passos
export const prova = {
  titulo: 'A planta à prova', pedir: 'Toquem no quadrado certo.', ir: 'Ir até lá', abrir: 'Planta', objetivo: 'Procurem {coisa}', semPista: 'Abram a planta e leiam a pista', acao: 'Pegar', perto: 'Está perto! Olhem para o chão.', ajuda: 'Uma luz para ajudar: é ali.',
  aqui: 'A seta escura mostra onde vocês estão. Faltam {falta}.', chegaram: 'Vocês já estão no quadrado certo. Olhem para o chão.', achou: ['A legenda funcionou: a flauta está aqui!', 'A direção estava certa: aqui está a pedra de moer!', 'A escala funcionou: aqui está o cesto!'], fim: 'A planta falou por vocês. Ninguém precisou apontar o caminho.',
  coisas: [{ nome: 'a flauta de osso', Nome: 'A flauta de osso' }, { nome: 'a pedra de moer', Nome: 'A pedra de moer' }, { nome: 'o cesto de sementes', Nome: 'O cesto de sementes' }],
  nomes: { praca: ['da área coletiva', 'Da área coletiva', 'a área coletiva'], agua: ['do ponto de água', 'Do ponto de água', 'o ponto de água'], curral: ['do cercado das cabras', 'Do cercado das cabras', 'o cercado das cabras'] },
  pistas: [
    { ideia: 'Leiam a legenda', pista: '{Coisa} está junto do cercado das cabras.', dica: ['Procurem na legenda: que símbolo é o do cercado?', 'O símbolo do cercado está na legenda, em último lugar.', 'O quadrado que pisca é o do cercado.'], certo: 'Isso! A legenda conta o que cada símbolo quer dizer.' },
    { ideia: 'Usem a seta do norte', pista: '{Coisa} está a {n} quadrados {de}, para o {dir}.', dica: ['Achem {ponto} e contem {n} quadrados para o {dir}.', 'A seta mostra o norte. Nesta planta, o {dir} fica {lado}.', 'O quadrado que pisca está {n} quadrados para o {dir}.'], certo: 'Isso! Nesta planta, o {dir} fica {lado}.' },
    { ideia: 'Usem a escala', pista: '{Coisa} está a {r} passos {de}, para o {dir}.', dica: ['1 quadrado vale 5 passos. Quantos quadrados dão {r} passos?', 'São {n} quadrados. Contem a partir {de}, para o {dir}.', 'O quadrado que pisca está a {n} quadrados: {r} passos.'], certo: 'Isso! São {n} quadrados de 5 passos.' }
  ]
};

// ---------- etapa 5: dez anos vistos do alto; depois, o que mudou, como mudou, por que mudou e como cuidar
export const dezAnos = {
  ano: 'Ano', botao: 'Passar um ano', anos: [[2, 'Casas, cercas e fogo pedem madeira.'], [5, 'Todo ano, o trigo nasce na mesma terra.'], [8, 'Todo dia, pessoas e cabras descem até a água.']],
  titulo: 'O que mudou em dez anos?', guia: 'Comparem as duas imagens. Toquem no que mudou.', botoes: ['Ano 1', 'Ano 10'], conta: '{n} de 3 mudanças', seguir: 'Descobrir por quê', nada: 'Aqui quase nada mudou.', caminhos: 'Sim, abriram-se caminhos: são os passos de todo dia. Faltam outras mudanças.', dicas: { mata: 'Comparem as árvores.', solo: 'Comparem as roças.', agua: 'Comparem a beira da água.' },
  achou: { mata: 'Há menos árvores.', solo: 'Uma roça ficou falhada e clara.', agua: 'A água e a beira ficaram barrentas.' }
};
export const impactos = {
  mata: { alvo: 'as árvores cortadas', nome: 'Árvores cortadas', ver: 'Aqui havia mata. Agora há tocos, e o chão ficou sem sombra.', refazer: 'Para onde foi tanta madeira? Toquem.', achar: 'Toquem onde a madeira foi parar', usos: { casa: 'As casas', curral: 'O cercado', praca: 'O fogo de todo dia' }, explicacao: 'Antes, o povo partia, e a mata voltava. Agora, o corte não para.',
    opcoesCuidado: [['Plantar mudas onde houve corte', 'As mudas levam anos para crescer. Quem planta hoje cuida de quem ainda vai nascer.'], ['Cortar só galhos e deixar o tronco brotar', 'Muitas árvores rebrotam quando o tronco fica vivo. É madeira hoje e amanhã.']], curtas: ['Plantar mudas', 'Deixar brotar', 'Cortar mais longe'], gestos: ['Plantar uma muda', 'Cuidar dos brotos'], nao: 'Assim, a marca só muda de lugar.' },
  solo: { alvo: 'a roça cansada', nome: 'Roça cansada', ver: 'O trigo nasce baixo e falhado. A terra ficou clara e dura.', refazer: 'Como ela ficou assim? Voltem no tempo e colham, ano após ano.', botao: 'Colher e semear de novo', anos: ['Ano 3', 'Ano 6', 'Ano 10'], explicacao: 'Sempre a mesma planta, na mesma terra, sem descanso. O solo se cansou.',
    opcoesCuidado: [['Deixar a terra descansar e trocar a planta', 'Lentilhas e favas devolvem força ao solo. Uma roça trabalha enquanto a outra descansa.'], ['Devolver restos de comida, cinza e esterco', 'O que sobra vira alimento para a terra. Na Amazônia, povos indígenas fizeram assim a terra preta.']], curtas: ['Trocar a planta', 'Devolver restos', 'Mais trigo'], gestos: ['Semear lentilhas', 'Espalhar restos e cinza'], nao: 'A terra está cansada. Mais trigo daria menos ainda.' },
  agua: { alvo: 'o caminho da água', nome: 'Água turva', ver: 'A beira está nua, e a água corre barrenta.', refazer: 'Como ela ficou assim? Desçam até a água, dia após dia.', botao: 'Descer até a água', anos: ['Ano 3', 'Ano 6', 'Ano 10'], explicacao: 'Tantos passos mataram as plantas da beira. Sem raízes, a terra cai na água.',
    opcoesCuidado: [['Deixar as plantas da beira crescerem', 'As plantas da margem seguram a terra e filtram o que a chuva traz.'], ['Separar o lugar de beber do lugar de lavar', 'Quem bebe fica mais perto de onde a água vem. Quem lava fica mais abaixo.']], curtas: ['Plantar na beira', 'Separar os lugares', 'Usar outra beira'], gestos: ['Plantar na beira', 'Separar beber e lavar'], nao: 'Logo a outra beira ficaria igual.' }
};
export const cuidar4 = { passos: ['Ver', 'Como?', 'Por quê?', 'Cuidar'], acao: 'Olhar a marca', pergunta: 'Como o povo vai cuidar deste lugar?', objetivo: 'Vão até {alvo}' };
export const perguntaFinal4 = {
  antes: 'Um menino riu dos viajantes porque eles não têm casa.', pergunta: 'O que dizer ao menino sobre o povo que viaja?', opcoes: ['Que ele está atrasado: ainda não aprendeu a ficar', 'Que um dia todos os povos vão viver como nós', 'Que ele fez outra escolha e tem saberes que nós não temos'], certa: 2,
  dica: 'Lembrem-se do que nós sabíamos quando também andávamos.', explicacao: 'Não há um caminho único. Até hoje, há povos que ficam, povos que seguem e povos que fazem as duas coisas.'
};
// um povo que nunca para passa pela comunidade
export const viajantes = {
  objetivo: 'Conversem com os viajantes', acao: 'Conversar',
  falas: { 'Viajante': ['Nossa casa cabe nas costas. O resto, a gente leva na cabeça.', 'Eu sei onde há água em cada mês do ano.'], 'Jovem viajante': ['Já vi o mar, o deserto e a montanha.', 'Estas conchas são para vocês.'] }
};
// o que o Diário guarda de cada etapa, para ler com calma ou retomar em sala
export const saberes4 = [
  ['Domesticar', 'Ninguém planejou tudo. Colher e semear, ano após ano, foi mudando o trigo. Com os animais mais mansos, foi parecido.'],
  ['Vários começos', 'Povos diferentes começaram a plantar em lugares e tempos diferentes. Outros ficaram séculos no mesmo lugar sem viver de plantações, como os povos dos sambaquis.'],
  ['Dois territórios', 'Um lugar se compara pela água, pelo solo, pelo relevo e pelo clima. Todo lugar tem um risco, e cada povo aprendeu a lidar com o seu.'],
  ['Ler uma planta', 'A legenda explica os símbolos. A seta do norte dá a direção. A escala liga o desenho ao tamanho real.'],
  ['Olhar geográfico', 'A paisagem guarda marcas. Diante de cada uma, perguntem: o que é, como surgiu e por que está ali?']
];
export const cartas4 = {
  espiga: { nome: 'A espiga que espera', texto: 'O trigo selvagem solta os grãos no chão. O domesticado segura até a colheita. Essa mudança levou mais de mil anos e aparece nos grãos achados em sítios antigos.' },
  cao: { nome: 'O primeiro companheiro', texto: 'O cão descende de lobos e vivia com caçadores há mais de 14 mil anos. Cabras e ovelhas vieram bem depois, há cerca de 10 mil anos.' },
  sambaqui: { nome: 'Ficar sem plantar', texto: 'Sambaquis são montes de conchas, terra e restos, erguidos por povos do litoral do Brasil há milhares de anos. Alguns têm a altura de um prédio.' },
  visto: { nome: 'Vista de cima', texto: 'Em Çatalhöyük, na Turquia, uma pintura de mais de 8 mil anos pode ser a planta de uma aldeia. Outros veem nela uma pele de leopardo. O debate continua.' },
  terrapreta: { nome: 'Terra preta', texto: 'Povos indígenas da Amazônia criaram um solo escuro e fértil com restos de comida, carvão e cerâmica. Milhares de anos depois, ele ainda dá boas roças.' }
};
export const agora4 = 'Salvem a planta da comunidade: ela é o produto da semana 4.';
