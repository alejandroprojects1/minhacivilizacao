// TEXTOS E PERGUNTAS DA JORNADA 8: CULMINÂNCIA
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira. O jogo embaralha as opções.
//
// A pergunta da jornada é: o que a nossa civilização ensina?
// {povo} vira o nome do povo da dupla. Os outros nomes entre chaves são trocados pelas escolhas dela.

export const etapas8 = [
  ['A corda do tempo', 'História: montar a linha do tempo do povo'],
  ['O ensaio', 'Inclusão Digital: preparar uma fala de cinco minutos'],
  ['A Mostra', 'Geografia: receber os convidados e responder às perguntas'],
  ['A roda dos povos', 'Geografia: comparar os caminhos da turma'],
  ['A versão definitiva', 'Inclusão Digital: revisar, publicar e se avaliar']
];
export const missoes8 = {
  1: { disciplina: 'História', nome: 'A corda do tempo', resumo: 'Vocês mediram a história em nós de corda e montaram a linha do tempo do povo.' },
  2: { disciplina: 'Inclusão Digital', nome: 'O ensaio', resumo: 'Vocês escolheram o que contar, dividiram as vozes e ensaiaram.' },
  3: { disciplina: 'Geografia', nome: 'A Mostra', resumo: 'Vocês receberam os convidados, seguiram o mapa e responderam às perguntas.' },
  4: { disciplina: 'Geografia', nome: 'A roda dos povos', resumo: 'Vocês compararam caminhos e escolhas de povos diferentes.' },
  5: { disciplina: 'Inclusão Digital', nome: 'A versão definitiva' }
};
export const abertura8 = ['Uma fogueira na savana. Uma mão pintada na rocha. Um caminho longo.', 'Uma aldeia que mudou e continuou de pé.', 'Agora, alguém precisa contar essa história.'];

export const falas8 = {
  semNome: ['Que bom ver você. Me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    'Você veio! Hoje, a aldeia vai receber convidados.',
    'Eles querem saber quem somos. Quem vai contar não sou eu: é você.',
    'Para contar bem uma história, é preciso saber o tamanho dela.'
  ],
  corda: ['Estendi uma corda pelo caminho, da primeira fogueira até aqui. Ela tem trinta nós.', 'Cada nó vale dez mil anos. A primeira fogueira é o começo. Aqui, junto do fogo, é hoje.', 'Siga a corda até o começo e finque a primeira estaca.'],
  cordaVista: ['Olhe a corda do alto. O que está em vermelho é o tempo de andar.', 'O verde é o tempo de plantar e ficar.', 'As primeiras cidades e a escrita cabem em meio nó.'],
  linha: ['A corda conta a história de muita gente. Agora, a nossa.'],
  ensaio: ['Uma fala boa não conta tudo. Ela escolhe.', 'São cinco partes, uma para cada minuto. Em cada uma, escolha a marca que não pode faltar.'],
  vozes: ['Agora, as vozes. As duas pessoas da dupla precisam falar.'],
  treinar: ['Eu e as crianças seremos o público. Fale em voz alta, sem pressa.', 'Não leia tudo: olhe para quem escuta.'],
  convidados: ['Escute os passos no caminho. Eles chegaram!', 'Comece pelo portal e siga as luzes. O mapa das rotas guia a visita.'],
  depoisDaMostra: ['Os convidados não querem ir embora. Isso é bom sinal.', 'Você reparou? Ninguém perguntou só “o quê”. Quiseram saber “como” e “por quê”.'],
  roda: ['Vieram outros povos também. Cada um fez o seu caminho.', 'Sente comigo na roda. Vamos comparar.'],
  publicar: ['Falta pouco. O que fica pronto precisa ser revisto antes de sair pelo mundo.', 'Mas antes: o que a nossa civilização ensina?'],
  avaliar: ['Uma jornada termina quando a gente olha para trás.', 'Agora, cada pessoa responde sozinha. Depois, a dupla conversa.'],
  legado: ['Chegue mais perto. Está vendo este bastão? Quem o segura conta a história.', 'Recebi de quem veio antes de mim. Hoje, ele é seu.'],
  fim: ['O nosso povo não acaba aqui. Ele continua em quem conta.', 'Olhe para o lugar em que você vive. Pergunte como e por que ele ficou assim.', 'Boa caminhada.'],
  dicas: {
    corda: 'Siga a corda e finque as estacas. Cada nó vale dez mil anos.',
    mostra: 'Siga a luz até a próxima parte da Mostra. Os convidados esperam por você.',
    fim: 'A história está em boas mãos. Mostre a apresentação à turma!'
  },
  gente: {
    'Mãe': 'Pus os potes mais bonitos para fora. Hoje, tudo é parte da história.',
    'Mulher do grupo': 'Teci o caminho do povo em um pano. Cada cor é um lugar por onde passamos.',
    'Caçador': 'Varri a frente do celeiro. Quero que vejam como guardamos.',
    'Jovem': 'Chamei os povos das trocas. Vem gente de longe!',
    'Menina': 'Eu também sei contar! Começa assim: era uma vez uma fogueira…',
    'Menino': 'Posso segurar uma lanterna? Por favor!',
    'Homem da montanha': 'Vim ouvir. No meu povo, quem escuta bem senta na frente.',
    'Mulher do litoral': 'Trouxe amigos. Eles nunca viram uma aldeia como esta.',
    'Visitante': 'Andei muitos dias para chegar aqui. Valeu a pena.',
    'Família do litoral': 'Lá em casa, a gente vai contar tudo o que ouviu hoje.'
  }
};
export const nomes8 = { 'Mãe': 'Oleira', 'Mulher do grupo': 'Tecelã', 'Caçador': 'Guarda do celeiro', 'Jovem': 'Guia das trocas', 'Família do litoral': 'Família do litoral', 'Visitante': 'Visitante' };

// ---------- etapa 1: a corda do tempo. Trinta nós, cada um com dez mil anos
export const corda = {
  objetivo: { origem: 'Siga a corda até o começo, na primeira fogueira', partida: 'Finque a estaca: a partida, há 60 mil anos', ficar: 'Finque a estaca: plantar e ficar, há 12 mil anos' },
  anos: '{n} mil anos atrás', agora: 'Hoje', longe: 'Volte para perto da corda', acao: 'Fincar aqui', certo: 'No lugar certo!',
  // [anos atrás, nome na estaca, texto depois de acertar]
  estacas: {
    origem: [300, 'Origem', 'Os fósseis mais antigos conhecidos da nossa espécie têm cerca de 300 mil anos. A corda começa aqui, na África.'],
    partida: [60, 'A partida', 'Seis nós antes de hoje. Por mais de 200 mil anos, quase toda a nossa espécie viveu na África. Depois, a maior dispersão aconteceu entre 70 e 50 mil anos atrás.'],
    ficar: [12, 'Plantar e ficar', 'Pouco mais de um nó antes de hoje! Alguns povos começaram a plantar nesse tempo. Outros continuaram nômades, e há povos nômades até hoje.'],
    escrita: [5, 'Escrita e cidades', '']
  },
  cedo: 'Aqui é {anos}. É cedo demais: siga a corda na direção do fogo.', tarde: 'Aqui é {anos}. Você passou do ponto: volte na direção da primeira fogueira.',
  conta: { partida: 'Cada nó vale 10 mil anos. Quantos nós há em 60 mil anos? Conte a partir do fogo.', ficar: 'Cada nó vale 10 mil anos. Doze mil anos é pouco mais de um nó. Conte a partir do fogo.' },
  hoje: 'Hoje'
};
export const perguntaCorda = {
  pergunta: 'O que a corda mostra sobre a vida nômade?',
  opcoes: ['Foi o jeito de viver de quase toda a história humana', 'Foi um começo curto, sem saberes importantes', 'Acabou no mesmo dia em todos os lugares'], certa: 0,
  dica: 'Compare o pedaço vermelho com o pedaço verde da corda.',
  explicacao: 'De cada trinta nós, quase vinte e nove são de povos que viviam andando. Foi nesse tempo que surgiram a arte, os barcos, a costura e muitos saberes que usamos até hoje.'
};
export const linha = {
  titulo: 'A linha do tempo do nosso povo', guia: 'Toquem na mudança que mais marcou o povo.', botao: 'Esta foi a nossa virada', sobre: 'Escolha da dupla: aqui não há resposta errada',
  // {…} são trocados pelas escolhas das jornadas anteriores; quando falta alguma, vale um exemplo
  marcos: [
    ['Origem', 'O {povo} acende a primeira fogueira na África.'],
    ['Nomadismo', 'O povo anda conforme as estações e deixa marcas na rocha.'],
    ['Migrações', 'O povo parte: {rota}.'],
    ['Sedentarismo', 'O povo decide ficar na {terra}.'],
    ['Organização social', 'O povo escolhe como decidir: {governo}.'],
    ['Construção', 'O povo abre o caminho, traz a água e ergue o portal.'],
    ['Desafios', 'O desafio é {desafio}. O povo escolhe {saida}.']
  ]
};

// ---------- etapa 2: a fala em cinco partes, com quatro dimensões em cada uma
export const partes = [
  { id: 'somos', nome: 'Quem somos', onde: 'No portal', dimensoes: ['identidade', 'comunicacao', 'religiosidade', 'cultura'], comeco: 'Nós somos o {povo}.', mostrar: 'Mostrem o símbolo do povo.', porque: 'Por que escolheram este nome e este símbolo?' },
  { id: 'caminho', nome: 'De onde viemos', onde: 'No mapa das rotas', dimensoes: ['territorio', 'populacao', 'relacoes', 'ambiente'], comeco: 'A nossa história começa na África e segue um longo caminho.', mostrar: 'Passem o dedo pela rota no mapa.', porque: 'Por que partiram? Por que foram por ali?' },
  { id: 'vivemos', nome: 'Como vivemos', onde: 'Junto da água', dimensoes: ['alimentacao', 'moradia', 'saude', 'infraestrutura'], comeco: 'Um dia, o povo decidiu ficar. Tudo teve de mudar.', mostrar: 'Mostrem a planta da comunidade.', porque: 'Por que as casas e as roças ficam onde estão?' },
  { id: 'decidimos', nome: 'Como nos organizamos', onde: 'Na área coletiva', dimensoes: ['politica', 'social', 'economia', 'normas'], comeco: 'Viver com muita gente pede combinados.', mostrar: 'Mostrem o dossiê do povo.', porque: 'Por que decidem deste jeito? Quem pode discordar?' },
  { id: 'mudamos', nome: 'O que mudou', onde: 'Na obra do mutirão', dimensoes: ['educacao', 'tecnologia', 'defesa', 'transformacoes'], comeco: 'Então, veio um desafio.', mostrar: 'Mostrem o Diário da Civilização.', porque: 'Por que decidiram assim? O que isso ensina?' }
];
// uma frase para cada dimensão. O jogo completa com as escolhas da dupla
export const frases8 = {
  identidade: 'O nosso símbolo está no portal, nos potes e na porta das casas.',
  comunicacao: 'Aprendemos a deixar mensagens: primeiro na rocha, hoje em códigos.',
  religiosidade: 'Temos um mito de origem. {mito}',
  cultura: 'Pintamos a rocha, enfeitamos os potes e temos o nosso ritmo.',
  territorio: 'Ficamos na {terra}. {motivo}.',
  populacao: 'Partimos em um grupo de {quantos}. Hoje, somos muito mais.',
  relacoes: 'No caminho, conhecemos o Povo da Costa. {relacao}',
  ambiente: 'Tiramos coisas da terra e combinamos como cuidar dela: {cuidado}.',
  alimentacao: 'Aprendemos a coletar, a pescar e, depois, a plantar e a guardar.',
  moradia: 'As nossas casas são de {material}, porque é o que o lugar oferece.',
  saude: 'Conhecemos plantas que curam, e a água de beber fica longe da sujeira.',
  infraestrutura: 'Abrimos um caminho, trouxemos água limpa e erguemos um celeiro.',
  politica: '{politica}',
  social: 'Cada pessoa tem um trabalho, e todo trabalho tem valor.',
  economia: 'Repartimos a colheita {regra} e guardamos uma reserva.',
  educacao: '{ensino}',
  normas: 'Quando surge um conflito, vale o combinado: {norma}.',
  tecnologia: 'Do fogo ao celeiro, cada invenção nasceu de um problema.',
  defesa: 'Vigiamos o caminho, mas o portal recebe quem chega em paz.',
  transformacoes: 'O nosso desafio foi {desafio}. O povo escolheu {saida}.'
};
export const nomesDoDesafio = { seca: 'a grande seca', cheia: 'a cheia', recem: 'a chegada de outro povo', doenca: 'a doença na aldeia', excedente: 'o excesso da colheita', solo: 'o cansaço do solo' };
export const roteiro = {
  passo: 'Parte {n} de 5', guia: 'Qual marca não pode faltar nesta parte?', titulo: 'O roteiro da fala',
  vozes: ['Primeira voz', 'Segunda voz', 'As duas vozes'], guiaVozes: 'Toquem em cada parte para trocar a voz.', pouco: 'Cada pessoa precisa falar em duas partes ou mais. Troquem uma voz.', certo: 'Cada pessoa tem a sua vez. Combinem quem é a primeira voz.', botao: 'Combinado'
};
export const perguntaComeco = {
  pergunta: 'Qual começo prende mais a atenção do público?',
  opcoes: ['“Bom dia. Este é o nosso trabalho da escola.”', '“Vamos ler tudo o que está escrito aqui.”', '“Se a história humana fosse uma corda de trinta nós, as cidades caberiam em meio nó.”'], certa: 2,
  dica: 'Qual delas faz quem escuta querer saber mais?',
  explicacao: 'Uma imagem forte, uma pergunta ou uma surpresa chama o público para dentro da história. Vocês podem usar este começo ou inventar outro.'
};
export const ensaio = {
  titulo: 'Ensaio', nota: 'Uma parte, cerca de um minuto', comecar: 'Começar o ensaio', proxima: 'Próxima parte', acabar: 'Terminar o ensaio', digam: 'Digam por quê:',
  explica: 'As fichas vão aparecer uma por uma, com um relógio. Falem em voz alta. As fichas ajudam a lembrar: não é preciso ler.',
  tempo: 'Tempo da fala: {t}', de: 'Meta: até 5 minutos', deNovo: 'Ensaiar de novo', seguir: 'Seguir para a Mostra',
  curto: 'Foi rápido! Na sala, contem um “porquê” em cada parte. É ele que explica as marcas.', bom: 'Ótimo ritmo! Cabe em cinco minutos e sobra tempo para as perguntas.', longo: 'Passou de cinco minutos. Escolham o que pode sair: uma fala curta é mais fácil de lembrar.'
};

// ---------- etapa 3: a Mostra. Os convidados perguntam, e a dupla responde
export const mostra = {
  objetivo: 'Apresente: {parte}', nota: '{n} de 5 partes contadas', acao: 'Apresentar', chegam: ['Ao fim da tarde, os convidados chegam pelo caminho.'], lanternas: 'Quatro lanternas acesas: {dimensoes}.',
  sobre: 'Um convidado pergunta', certo: 'Boa resposta!', errado: 'A resposta ainda não explica.', todas: 'As vinte dimensões do povo estão acesas.', vagalumes: 'Os vaga-lumes desenham o símbolo do {povo}.'
};
export const duvidas = {
  somos: { quem: 'Visitante', pergunta: 'Ouvi falar do mito de origem deste povo. Foi assim que tudo começou?',
    opcoes: ['É o nosso mito: mostra no que acreditamos. Os fósseis contam outra parte da origem', 'Foi exatamente assim, e quem duvida está errado', 'Não, é tudo mentira. Podem esquecer'], certa: 0,
    dica: 'O mito e o fóssil respondem à mesma pergunta?', explicacao: 'O mito mostra crenças e valores. A ciência investiga evidências. Dá para respeitar os dois e saber a diferença.' },
  caminho: { quem: 'Família do litoral', pergunta: 'Como se sabe que pessoas passaram mesmo por estes lugares do mapa?',
    opcoes: ['Porque está desenhado no mapa', 'Pelos vestígios que ficaram: pegadas, ferramentas, restos de fogueira', 'Porque todo mundo diz que foi assim'], certa: 1,
    dica: 'O mapa mostra a rota. O que prova que ela existiu?', explicacao: 'O mapa é uma representação. A prova está nos vestígios, que são escavados e datados. Com um achado novo, o mapa pode mudar.' },
  vivemos: { quem: 'Visitante', pergunta: 'Por que as casas daqui são de {material}?',
    opcoes: ['Porque só existe um jeito de fazer casa', 'Porque alguém mandou', 'Porque é o que o lugar oferece e serve para o clima daqui'], certa: 2,
    dica: 'De onde vêm os materiais da casa?', explicacao: 'A forma da casa conta uma história: o que a natureza oferece, a técnica que o povo conhece e o jeito como ele vive.' },
  decidimos: { quem: 'Família do litoral', pergunta: 'E se quem decide errar?',
    opcoes: ['{limite}', 'Quem decide nunca erra', 'Aí ninguém pode mais falar do assunto'], certa: 0,
    dica: 'Todo poder precisa de um limite. Qual foi o combinado do povo?', explicacao: 'O povo escolheu como decidir e também como corrigir um erro. Sem limite, quem decide pode mandar demais.' },
  mudamos: { quem: 'Visitante', pergunta: 'Se pudessem voltar no tempo, decidiriam igual?',
    opcoes: ['Sim, porque a nossa decisão foi perfeita', 'A decisão ajudou e também teve um custo. Decidimos com o que sabíamos e cuidamos do lado ruim', 'Não. Nunca mais vamos decidir nada'], certa: 1,
    dica: 'Toda saída ajuda em alguma coisa e custa alguma coisa.', explicacao: 'Reconhecer o custo não enfraquece a resposta: mostra que vocês pensaram antes de decidir.' }
};
export const perguntaMapa = {
  pergunta: 'O mapa das rotas guiou a visita toda. Por que ele ajuda a contar a história?',
  opcoes: ['Porque deixa a visita mais bonita', 'Porque mostra onde cada mudança aconteceu e faz perguntar por que foi ali', 'Porque dispensa qualquer explicação'], certa: 1,
  dica: 'O que se descobre quando se olha onde uma coisa aconteceu?',
  explicacao: 'Tudo acontece em algum lugar, e o lugar ajuda a explicar. Rios, desertos, mares e encontros abriram e fecharam caminhos.'
};

// ---------- etapa 4: a roda dos povos e a galeria da turma
export const galeria = {
  titulo: 'Galeria da turma', guia: 'Cada povo fez um caminho. Toquem em um deles para visitar.', vizinho: 'Povo vizinho, criado pelo jogo', nosso: 'O nosso povo', visitar: 'Visitar', tirar: 'Tirar da galeria',
  juntar: 'Juntar civilizações', guiaJuntar: 'Colem aqui um ou mais links de outras duplas.', modelo: 'Links das civilizações', por: 'Pôr na galeria', nenhum: 'Nenhum link abriu. Peçam para copiar de novo, inteiro.', juntou: ['Uma civilização entrou na galeria.', '{n} civilizações entraram na galeria.'], jaTem: 'Estas civilizações já estão na galeria.',
  compartilhar: 'Copiar o link da galeria', copiou: 'Link copiado! Quem abrir verá todas estas civilizações.', naoCopiou: 'Toquem no link, segurem e copiem.', aviso: 'Os códigos ficam só neste aparelho, sem nome de estudante.',
  mapa: 'Os caminhos da turma', mapaNota: 'Quanto mais grosso o traço, mais povos passaram por ali.', mapaGuia: 'Toquem em uma parada.', passou: ['Só um povo passou por aqui: {nomes}.', '{n} povos passaram por aqui: {nomes}.'], quadro: 'As escolhas de cada povo', colunas: ['Povo', 'Lugar', 'Quem decide', 'Desafio', 'Decisão'], ensina: 'O que ensina'
};
export const comparar = {
  titulo: 'Iguais e diferentes', confere: 'Toquem em dois povos.',
  // o jogo procura, entre os povos da roda, dois que tenham a mesma escolha
  tarefas: {
    terra: { pergunta: 'Achem dois povos que vivem no mesmo tipo de lugar.', certo: 'Os dois vivem na {valor}. Agora, olhem as outras linhas: quais escolhas são diferentes?', errado: 'Um vive na várzea, e o outro, na encosta.' },
    governo: { pergunta: 'Achem dois povos que decidem do mesmo jeito.', certo: 'Nos dois, {valor}. Povos distantes podem chegar a respostas parecidas.', errado: 'Olhem a linha “quem decide”: cada um escolheu um jeito.' }
  }
};
export const perguntaComparar = {
  pergunta: 'Povos em lugares parecidos fizeram aldeias diferentes. Por quê?',
  opcoes: ['Porque o lugar decide tudo sozinho', 'Porque um povo é melhor do que o outro', 'Porque cada povo juntou o lugar, a sua história e as suas escolhas'], certa: 2,
  dica: 'O lugar era parecido. O que mais entrou na conta?',
  explicacao: 'A paisagem guarda as marcas da natureza e também do trabalho, dos saberes e das decisões de quem vive nela. Por isso, comparar não é dizer quem é melhor: é entender como cada povo chegou ali.'
};

// ---------- etapa 5: revisar, publicar e se avaliar
export const licao = { titulo: 'O que a nossa civilização ensina?', nota: 'Uma frase para o cartaz e para o fim da apresentação. Não usem nomes de vocês.', modelo: 'A nossa civilização ensina que…', botao: 'Esta é a nossa lição' };
export const revisar = {
  titulo: 'Última revisão', guia: 'Leiam cada texto em voz alta. Tem nome de pessoa, telefone ou endereço? Tem letra trocada? Toquem para corrigir.', textos: { povo: 'Nome do povo', porque: 'Por que decidimos assim', mudou: 'O que mudou', licao: 'O que ensinamos' }, corrigir: 'Corrigir', vazio: 'Ainda sem texto', botao: 'Lemos tudo. Está pronto',
  suspeito: 'Este texto parece ter telefone, e-mail ou endereço. Corrijam antes de publicar.'
};
export const licenca = {
  titulo: 'Como outras pessoas podem usar o trabalho?', sobre: 'Quem cria decide. Conversem e combinem.',
  opcoes: { livre: ['Podem usar e mudar, até para vender', 'É preciso dizer quem criou.', 'Uso livre, com crédito'], credito: ['Podem usar e mudar, sem vender', 'É preciso dizer quem criou.', 'Uso livre, com crédito e sem venda'], perguntar: ['Só com a nossa autorização', 'Quem quiser usar precisa pedir antes.', 'Uso só com autorização'] }
};
export const perguntaCredito8 = {
  pergunta: 'Outra turma quer usar o símbolo de vocês em um cartaz. O que é certo fazer?',
  opcoes: ['Copiar, porque está na internet', 'Ler como o trabalho pode ser usado e dizer quem criou', 'Trocar uma cor e dizer que criou'], certa: 1,
  dica: 'Estar na internet é o mesmo que não ter autoria?',
  explicacao: 'Tudo o que alguém cria tem autoria, mesmo na internet. A licença diz o que pode ser feito, e o crédito mostra de quem é a ideia.'
};
export const publicado = { titulo: 'Publicado: a versão definitiva', guia: 'Este código abre a civilização pronta, com a lição do povo.', notas: ['Mostrem o código na Mostra: os convidados entram pelo celular.', 'Dentro dele não há nome de estudante, e nada fica guardado na internet.'] };
export const avaliacao = {
  titulo: 'Autoavaliação', voz: ['Primeira pessoa', 'Segunda pessoa'], passar: ['Primeira pessoa da dupla: pegue o aparelho. A outra pessoa espera.', 'Agora, passe o aparelho para a outra pessoa. As suas respostas estão guardadas e escondidas.'], pegar: 'Estou com o aparelho', caderno: 'Vou responder no caderno', pergunta: 'Pergunta {n} de 3',
  perguntas: ['Qual decisão do nosso povo foi a mais difícil? Por quê?', 'O que aprendi sobre o modo de vida nômade que mudou o que eu pensava?', 'Como contribuí para a dupla? O que eu faria de outra forma?'],
  nota: 'Responda com sinceridade. Não escreva o seu nome.', modelos: ['A mais difícil foi… porque…', 'Eu pensava que… Agora, sei que…', 'Eu ajudei quando… Da próxima vez, eu…'], botao: 'Guardar', juntos: 'Agora, conversem', guiaJuntos: 'Leiam as respostas. Em que vocês concordam? Alguma resposta surpreendeu?', noCaderno: 'Resposta no caderno', salvar: 'Salvar a autoavaliação', concluir: 'Conversamos'
};
export const perguntaFinal8 = {
  antes: ['Uma última pergunta, e depois quem pergunta é você.'],
  pergunta: 'Para que serve contar a história de um povo?',
  opcoes: ['Para entender como as escolhas de ontem fizeram o lugar de hoje', 'Para decorar datas e nomes', 'Para provar que o nosso povo é o melhor'], certa: 0,
  dica: 'Pense nas marcas que você aprendeu a ler: a fogueira, o caminho, a aldeia.',
  explicacao: 'Toda paisagem guarda marcas. Quem sabe perguntar como e por que elas surgiram entende o presente e pode escolher melhor o futuro.'
};
export const hoje8 = ['O tempo não parou. A aldeia virou vila.', 'A vila virou cidade. As pessoas continuaram chegando.', 'Vocês viram este lugar nascer. Agora, leiam as marcas que ficaram nele.'];
// ---------- as quatro marcas da cidade de hoje: primeiro a dupla dá um palpite; depois, olha para o outro tempo
export const leitura8 = {
  titulo: 'Leiam as marcas da cidade', nota: '{n} de 4 marcas lidas', guia: 'Toquem em uma marca para descobrir o que existe por trás dela.', passo: 'Marca {n} de 4', hoje: 'Hoje', certo: 'Isso mesmo!', outro: 'Olhem de novo.', voltar: 'Voltar para hoje', lida: 'lida',
  fim: ['Hoje, quem lê as marcas do lugar são vocês.', 'Na rua, na praça ou na escola, perguntem: quem fez, quando e por quê?']
};
export const marcas8 = {
  rua: { nome: 'A rua', tempo: 'Muito antes', pergunta: 'Por que esta rua faz tantas curvas?', opcoes: ['Porque segue um caminho antigo', 'Porque alguém errou o desenho'], certa: 0, texto: 'O povo abriu este caminho desviando das casas, das roças e das pedras. Muito depois, a rua foi feita por cima dele, com as mesmas curvas.' },
  praca: { nome: 'A praça', tempo: 'Muito antes', pergunta: 'Por que a praça é redonda e fica bem aqui?', opcoes: ['Porque sobrou um terreno vazio', 'Porque o povo já se reunia aqui'], certa: 1, texto: 'Era a roda do fogo. O povo sentava em volta para contar histórias e decidir. As construções mudaram, mas o lugar do encontro continua.' },
  agua: { nome: 'O chafariz', tempo: 'Muito antes', pergunta: 'Por que há um chafariz neste ponto da cidade?', opcoes: ['Porque aqui o povo buscava água', 'Porque alguém achou bonito'], certa: 0, texto: 'As primeiras casas ficaram perto da água, e a cidade cresceu em volta delas. A água de hoje é a mesma de ontem. Quem cuida dela agora?' },
  bairros: { nome: 'Os dois bairros', tempo: 'E se fosse assim?', pergunta: 'De um lado do muro, há muita luz. Do outro, quase nenhuma. Por quê?', opcoes: ['Porque sempre foi assim', 'Porque pessoas decidiram onde a luz chega primeiro'], certa: 1, texto: 'Um bairro pode mostrar desigualdades. Luz, rua calçada e escola chegam aonde as pessoas decidem que cheguem. Se foi decidido, pode mudar.' }
};

// ---------- a apresentação e o cartaz
export const apresentacao = {
  abrir: 'Abrir a apresentação', titulo: 'Mostra das Civilizações', fio: 'O mapa é o fio da história', fim: 'Perguntas?', sair: 'Sair', antes: 'Voltar', depois: 'Avançar', iniciar: 'Iniciar o relógio', pausar: 'Pausar',
  dica: 'Liguem o celular a uma tela grande ou mostrem em roda. Toquem nos lados da tela para passar.', codigo: 'Visitem a nossa civilização'
};
export const cartaz = { titulo: 'Mostra das Civilizações', tempo: 'A história humana em trinta nós: cada nó vale dez mil anos', virada: 'A nossa virada', fala: 'O que contamos', ensina: 'O que a nossa civilização ensina', visita: 'Apontem a câmera e entrem', salvar: 'Salvar o cartaz', guia: 'Arrastem a imagem para ver tudo. Ela pode ser salva e impressa.', pe: 'Projeto Minha Civilização, 6º ano. História, Geografia e Inclusão Digital. Mapa: Natural Earth.' };

// ---------- descobertas do álbum
export const cartas8 = {
  lukasa: { nome: 'A tábua que guarda a história', texto: 'Entre os Luba, da República Democrática do Congo, a lukasa é uma tábua com contas e conchas. Quem aprendeu a ler passa os dedos por ela e conta a história dos reis, das viagens e dos lugares.' },
  rotas: { nome: 'Caminhos cantados', texto: 'Na Austrália, povos aborígenes guardam rotas em histórias, cantos e desenhos. Quem conhece os versos sabe por onde seguir, onde há água e como cuidar do lugar.' },
  pessoa: { nome: 'Um museu de histórias de vida', texto: 'O Museu da Pessoa nasceu em São Paulo, em 1991, e hoje funciona na internet. Ele guarda milhares de histórias contadas por gente de todo tipo. Qualquer pessoa pode contar a sua.' },
  licencas: { nome: 'Compartilhar com regras claras', texto: 'Em 2002, a organização Creative Commons lançou licenças prontas e gratuitas. Com elas, quem cria avisa o que as outras pessoas podem fazer com a obra.' }
};
export const agora8 = [
  'Apresentem a civilização à turma e aos convidados, com as duas vozes. Usem o botão “Abrir a apresentação”.',
  'Mandem o link da versão definitiva aos professores, para a galeria da turma.',
  'Entreguem a autoavaliação e conversem sobre as respostas.',
  'Escolham uma marca do lugar em que vocês vivem e investiguem: quem fez, quando e por quê?'
];
