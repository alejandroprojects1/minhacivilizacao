// TEXTOS E PERGUNTAS DA JORNADA 7: DESAFIOS
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira. O jogo embaralha as opções.
//
// A pergunta da jornada é: o que acontece quando tudo muda?
// Os desafios estão em desafios7.js. Não existe saída certa: vale a decisão bem justificada.

export const etapas7 = [
  ['A carta de desafio', 'História: achar causas e consequências'],
  ['O debate', 'História: ouvir as saídas, decidir e justificar'],
  ['A planta muda', 'Geografia: ver o que se perde e construir o que falta'],
  ['Vinte anos depois', 'História: o que mudou e o que permaneceu'],
  ['Diário e visita', 'Inclusão Digital: registrar, compartilhar, navegar e comentar']
];
export const missoes7 = {
  1: { disciplina: 'História', nome: 'A carta de desafio', resumo: 'Vocês leram os sinais e separaram causas de consequências.' },
  2: { disciplina: 'História', nome: 'O debate', resumo: 'Vocês ouviram as saídas, decidiram e escreveram a justificativa.' },
  3: { disciplina: 'Geografia', nome: 'A planta muda', resumo: 'Vocês viram o que mudou no território e construíram o que faltava.' },
  4: { disciplina: 'História', nome: 'Vinte anos depois', resumo: 'Vocês seguiram uma decisão no tempo e viram o que mudou e o que ficou.' },
  5: { disciplina: 'Inclusão Digital', nome: 'Diário e visita' }
};
export const abertura7 = ['A aldeia tem caminho, água limpa, celeiro e portal.', 'Tudo parece pronto. Mas nada fica parado para sempre.'];

export const falas7 = {
  semNome: ['Que bom ver você. Me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    'Lembra do que eu disse? O rio sobe, a chuva falha, gente nova chega.',
    'Eu guardo seis cartas. Cada uma conta uma mudança que muitos povos já viveram.',
    'Hoje, uma delas é nossa. Não há resposta certa. Há decisões bem pensadas e decisões apressadas.'
  ],
  sinais: ['Antes de decidir, é preciso entender.', 'Há três sinais na aldeia. Em cada um, pergunte: isto causou o problema ou veio depois dele?'],
  porque: ['Você viu os três sinais. Agora, vamos juntar as pontas.'],
  afetados: ['Uma mudança nunca pesa igual para todos.'],
  debate: ['Agora, o povo quer falar. Cada pessoa defende uma saída.', 'Escute todas. Toda saída ajuda em alguma coisa e custa alguma coisa.'],
  decidir: ['Você ouviu todos os lados. Chegou a hora.', 'Não procure a saída perfeita: ela não existe. Procure uma que você saiba explicar.'],
  planta: ['Decidir é o começo. A decisão precisa aparecer no chão.', 'Primeiro, veja na planta o que mudou.'],
  construir: ['Agora, o que falta. Escolha bem o lugar de cada construção.'],
  mutirao: ['Isso ninguém faz sozinho. Quando todos trabalham juntos, chamamos de mutirão.', 'Siga a trilha de luz até a obra. O tambor marca o tempo: bata junto com ele.'],
  pronto: ['A aldeia já não é a mesma. Mas será que deu certo?', 'Só o tempo responde. Venha comigo ver os anos passarem.'],
  tempo: ['Passaram-se vinte anos. As crianças que você conhecia cresceram. Estas que correm por aqui são filhas delas.', 'Olhe para o mesmo lugar em dois tempos.', 'Agora, veja de perto. Há três marcas da sua decisão na aldeia.'],
  corrente: ['Você viu o que mudou e o que ficou. Agora, ligue tudo.'],
  diario: ['Uma história que ninguém registra se perde.', 'Vamos escrever o Diário da Civilização: o desafio, a decisão, o motivo e o que mudou.'],
  privacidade: ['O Diário está pronto. Outros povos vão querer ler.', 'Mas nem tudo se conta a todo mundo. O que pode sair daqui?'],
  codigo: ['Agora, a nossa civilização cabe em um desenho de quadradinhos. Pode levar.'],
  comentar: ['Antes de visitar outro povo, aprenda a comentar.'],
  navegar: ['Outra civilização mora longe, na beira do rio. Vá de canoa, entre com respeito e deixe um comentário que ajude.', 'Cuidado: há pedras escondidas. Quem não lê a água só vê espuma.'],
  voltou: ['Você voltou! O que o outro povo faz diferente de nós?'],
  hoje: ['Um desafio, uma decisão, vinte anos. Vejo que você cresceu também.'],
  fim: ['O nosso povo mudou e continua sendo o nosso povo.', 'Agora, muita gente vai querer nos conhecer.', 'Prepare a sua voz: em breve, será a hora de contar a nossa história para todos.'],
  dicas: {
    sinais: 'Siga a luz. Olhe cada sinal e pense: ele veio antes ou depois do problema?',
    mutirao: 'Siga a trilha de luz até a obra. Bata junto com o tambor: no mesmo ritmo, a força soma.',
    marcas: 'Siga a luz. Algumas coisas mudaram como se esperava. Outras, ninguém previu.',
    navegar: 'A canoa está na beira do rio. Fale comigo quando quiser partir.',
    visitar: 'Outra civilização espera a sua visita. Fale comigo quando quiser ir.',
    fim: 'Esta jornada terminou. Mostre o Diário e o código da nossa civilização a outra dupla.'
  },
  durante: {
    'Mãe': 'Nunca vi nada assim. Minhas mãos tremem até no barro.',
    'Mulher do grupo': 'Minha avó contava que, quando tudo muda, a primeira coisa é escutar.',
    'Caçador': 'Todos vêm me perguntar da reserva. Eu queria ter uma resposta.',
    'Jovem': 'Fala-se de tudo na aldeia. Cada pessoa tem uma ideia.',
    'Menina': 'Os adultos estão falando baixo. O que vai acontecer?',
    'Menino': 'Eu também quero ajudar!',
    'Homem da montanha': 'Meu povo já passou por coisa parecida. Cada povo resolve de um jeito.',
    'Mulher do litoral': 'Lá no litoral também há dias assim. Vocês não estão sozinhos.'
  },
  depois: {
    'Mãe': 'Ensinei muita gente a fazer potes. Agora, aprendo com quem ensinei.',
    'Mulher do grupo': 'Teci um pano que conta o que aconteceu. Quem sabe ler os desenhos entende tudo.',
    'Caçador': 'Meus cabelos estão ficando brancos. A aldeia, não: ela só muda.',
    'Jovem': 'Eu era jovem quando tudo mudou. Hoje, os jovens me pedem conselho.',
    'Menina': 'Minha mãe conta que aqui era tudo diferente.',
    'Menino': 'É verdade que antes não havia isto aqui?',
    'Homem da montanha': 'Venho todos os anos. E todos os anos encontro alguma coisa nova.',
    'Mulher do litoral': 'Contei a história de vocês no litoral. Pediram para ouvir de novo.'
  }
};
export const nomes7 = { 'Mãe': 'Oleira', 'Mulher do grupo': 'Tecelã', 'Caçador': 'Guarda do celeiro', 'Jovem': 'Jovem das trocas' };
export const nomesDepois7 = { 'Jovem': 'Guia das trocas' };   // vinte anos depois

// ---------- etapa 1: a carta, os sinais e as causas
export const sorteio = { titulo: 'As seis cartas de desafio', guia: 'Virem uma carta. Ela será o desafio do seu povo.', sala: 'Nossa carta já foi sorteada na sala', guiaSala: 'Toquem na carta que a dupla recebeu.', voltar: 'Voltar ao sorteio', botao: 'Este é o nosso desafio' };
export const sinais = {
  objetivo: 'Procure os sinais da mudança', acao: 'Observar', pergunta: 'O que é isto na nossa história?',
  respostas: ['Uma causa: ajudou a acontecer', 'Uma consequência: veio depois'], certo: ['É uma causa!', 'É uma consequência!'], errado: 'Pensem na ordem.'
};
export const causas = { guia: 'Marquem tudo o que ajuda a explicar. São três causas.', conferir: 'Conferir', errou: 'Uma das marcadas não explica. Troquem.', certo: 'Quase nada na história tem uma causa só.' };
export const perguntaCausa = { pergunta: 'O que os três sinais mostram?', opcoes: ['A natureza é culpada de tudo', 'Acontecimentos da natureza e escolhas humanas se misturam', 'Uma única pessoa causou tudo'], certa: 1, dica: 'Lembrem os sinais. Todos vieram da natureza? Todos vieram das pessoas?', explicacao: 'Para entender uma mudança, é preciso procurar várias causas. Umas vêm da natureza; outras, das escolhas do povo.' };
export const afetados = { sobre: 'Escolha da dupla: aqui não há resposta errada', botao: 'Registrar' };

// ---------- etapa 2: o debate
export const debate = {
  objetivo: 'Escute quem defende cada saída', titulo: 'As saídas', ouvir: 'Escutar', ouvida: 'Ouvida', nota: 'Toquem em cada saída. Vocês podem mudar de ideia até decidir.', ajuda: 'Ajuda:', custa: 'Custa:', comparar: 'Comparar as saídas', decidir: 'Decidir assim', certo: 'Boa pergunta.', errado: 'Isto não é um risco.',
  cuidado: 'Toda saída tem um custo. Que cuidado o povo vai tomar?', sobreCuidado: 'O novo combinado do povo',
  porque: 'Por que o nosso povo decidiu assim?', notaPorque: 'Digam os motivos e o que se perde com esta escolha. O texto vai para o Diário. Não usem nomes de vocês.', modelo: 'Decidimos assim porque… Sabemos que o lado ruim é…', botao: 'Registrar a decisão'
};
export const perguntaDecisao = { pergunta: 'O que faz uma decisão ser bem justificada?', opcoes: ['Dizer que não havia outro jeito', 'Dar os motivos e reconhecer o que se perde', 'Falar mais alto do que os outros'], certa: 1, dica: 'Pensem em alguém que não concorda. O que faria essa pessoa entender?', explicacao: 'Justificar é mostrar os motivos, comparar com outras saídas e admitir os custos. Assim, até quem discorda entende.' };
// como o povo fecha a conversa, conforme a forma de governo
export const decidiu = { conselho: 'O conselho ouviu todos os lados e chegou a um acordo.', assembleia: 'A assembleia ouviu todos os lados e votou.', lideranca: 'A liderança ouviu todos os lados e decidiu diante do povo.' };

// ---------- etapa 3: a planta e o mutirão
export const planta7 = {
  titulo: 'O que mudou no território', falta: 'Marcados: {n} de {t}.', marcou: 'Foi atingido.', errou: 'Este lugar não foi atingido. Procurem outro.', pronto: 'Vocês marcaram tudo o que mudou.', botao: 'Continuar',
  construir: 'O que precisa ser construído', cheio: 'Tudo está na planta. Toquem em uma peça para tirar, ou confiram.', conferir: 'Conferir', ok: 'A nova planta funciona!', quase: 'Quase lá!', usar: 'Começar o mutirão', ajustar: 'Ajustar a planta', ocupado: 'Aqui já existe uma construção. Escolham outro quadrado.', caminho: 'O caminho da aldeia passa por aqui. Escolham outro quadrado.', obra: 'Aqui já existe uma obra do povo. Escolham outro quadrado.', ideia: 'Ver uma ideia', verIdeia: 'O brilho mostra um lugar possível para a peça escolhida. Há outros!'
};
// "batidas" é quantas batidas certas cada passo pede; "tempos", os milésimos de segundo entre as batidas dos três passos
export const mutirao = {
  objetivo: 'Ajude no mutirão', nota: '{n} de {t} obras prontas', acao: 'Ajudar no mutirão', pronta: 'Obra pronta!', ritmo: '{n} de {t} batidas no ritmo.', batidas: 4, tempos: [1150, 1050, 950],
  dica: 'Toquem no tambor quando o círculo fechar.', botao: 'Juntos!', rotulo: 'Bater no tambor com o povo', juntos: ['Juntos!', 'Força!', 'Isso!', 'Mais uma!'], fora: 'Escutem o tambor e batam com ele.'
};
// o que vigiar depois de construir; as duas respostas erradas são iguais para todas
export const manejo = {
  sobre: 'O ancião pergunta: Geografia', pergunta: 'Esta construção também muda a paisagem. O que é preciso vigiar?',
  erradas: [['Nada: construir não muda a paisagem', 'Toda construção usa terra, água ou madeira. Pensem de onde veio o material.'], ['Só a aparência: se ficar bonito, está bom', 'A beleza conta, mas não segura a terra nem limpa a água.']],
  tipos: {
    silo: ['A mata, que perde madeira e palha para a obra', 'De onde vieram a madeira e a palha?', 'Manejo é usar sem acabar: cortar pouco, em lugares diferentes, e plantar de novo.'],
    pouso: ['O caminho muito pisado, que a chuva pode cavar', 'Quantos pés vão passar por ali?', 'Onde passa muita gente, a terra endurece, e a água abre sulcos. Pedras no caminho e plantas nas beiras seguram o chão.'],
    tanque: ['A água parada, que suja e junta mosquitos', 'O que acontece com a água que ninguém troca?', 'Um tanque guarda vida, mas pede limpeza, sombra e distância dos animais.'],
    palafita: ['As árvores, cortadas para fazer as estacas', 'Quantos troncos sustentam uma casa?', 'Manejo é usar sem acabar: escolher as árvores, deixar as jovens crescerem e plantar outras.'],
    casa: ['A terra sem plantas em volta das casas', 'O que segurava o chão antes da obra?', 'Casas novas ocupam o solo. Árvores entre elas seguram a terra e dão sombra.'],
    novos: ['A mata e a água, usadas por mais gente', 'O que os dois povos usam ao mesmo tempo?', 'Quando mais gente usa o mesmo lugar, é preciso combinar quanto tirar e quando deixar descansar.'],
    cura: ['A água usada na limpeza, que não pode voltar para a fonte', 'Para onde vai a água suja?', 'O que se joga em um lugar chega a outro. A água usada precisa correr para longe de quem bebe.'],
    horta: ['A mata, que pode ser derrubada para plantar mais', 'De onde sai o espaço para uma roça nova?', 'Abrir roças alimenta o povo, mas sem árvores a terra seca e a chuva leva o solo. Vale plantar sem derrubar tudo.'],
    composto: ['A chuva, que pode levar o esterco até a água', 'Para onde corre a água da chuva?', 'O adubo ajuda a roça e estraga a fonte. O lugar certo é longe da água e coberto.'],
    arvores: ['As mudas, que as cabras podem comer', 'Quem gosta de folhas novas?', 'Plantar é o começo. Uma muda precisa de anos de água, cerca e paciência.'],
    cozinha: ['A mata, que perde lenha todos os dias', 'O que mantém o fogo aceso?', 'Manejo é usar sem acabar: juntar galhos caídos, usar um fogo só e deixar as árvores crescerem.']
  }
};

// ---------- etapa 4: vinte anos depois
export const tempo7 = {
  ano: 'Ano', anos: [[1, 'A obra é nova. Todos ainda falam do desafio.'], [6, 'O novo combinado já virou costume.'], [11, 'Há crianças que não viram o desafio.'], [16, 'Algo novo aparece na aldeia. Ninguém tinha previsto.'], [20, 'Vinte anos depois.']],
  objetivo: 'Procure as marcas da decisão', acao: 'Observar', pergunta: 'O que é isto, vinte anos depois?',
  respostas: ['Uma mudança que o povo esperava', 'Uma mudança que ninguém esperava', 'Algo que permaneceu'], certo: ['Era o que se esperava!', 'Ninguém previu isto!', 'Isto permaneceu!'], errado: 'Pensem de novo.',
  dicas: ['Foi para isto que o povo tomou a decisão?', 'Alguém falou disto no dia do debate?', 'Isto já existia antes do desafio?'],
  explica: ['Uma boa decisão pensa no que vem depois. Aqui, o plano funcionou.', 'Toda mudança traz surpresas. Uma consequência pode dar início a outra história.', 'Mesmo quando muita coisa muda, um povo guarda o que considera importante. Isso se chama permanência.']
};
// a mesma paisagem em dois tempos: a dupla arrasta a linha para comparar
export const comparar7 = {
  titulo: 'O mesmo lugar, em dois tempos', guia: 'Arrastem a linha até um lado e depois até o outro.', antes: 'Antes do desafio', durante: 'Durante o desafio', depois: 'Vinte anos depois', rotulo: 'Quanto da imagem antiga aparece', escolha: 'Imagem antiga', botao: 'Comparamos',
  conversa: 'Conversem: o que mudou? O que continua no lugar? Por que a mudança foi justamente ali?'
};
export const permanece = {
  conselho: 'O conselho ainda se reúne nesta mesma roda. O símbolo do povo continua no couro.',
  assembleia: 'O povo inteiro ainda se reúne aqui para votar. O símbolo do povo continua no couro.',
  lideranca: 'O povo ainda se reúne aqui para escolher a sua liderança. O símbolo continua no couro.'
};
export const corrente = { titulo: 'Do começo à nova mudança', guia: 'Toquem na ordem em que tudo aconteceu.', nomes: ['Causa', 'Desafio', 'Decisão', 'Consequência', 'Nova mudança'], errou: 'Isto veio depois. O que aconteceu antes?', certo: 'A última mudança já é a causa da próxima história.', botao: 'Continuar' };
export const perguntaTempo7 = { pergunta: 'O que estes vinte anos ensinam?', opcoes: ['Uma decisão de hoje muda a vida de quem ainda vai nascer', 'Toda mudança é boa', 'O passado não tem relação com o presente'], certa: 0, dica: 'Quem vive hoje na aldeia estava no debate?', explicacao: 'As pessoas fazem história com as escolhas que podem fazer. Quem vem depois vive as consequências e faz novas escolhas.' };

// ---------- etapa 5: o Diário, o código e a visita
export const diario = {
  titulo: 'Diário da Civilização', partes: ['O que aconteceu e quem foi mais afetado', 'Quais saídas foram discutidas', 'O que o povo decidiu e por quê', 'O que mudou'], antes: 'Antes', durante: 'O desafio', depois: 'Depois', combinado: 'Novo combinado:', construiu: 'O povo construiu:', surpresa: 'E ninguém esperava:',
  mudou: 'O que mudou no modo de vida do povo?', notaMudou: 'Pensem no trabalho, na comida, nas normas e nas famílias. Não usem nomes de vocês.', modelo: 'Agora, o nosso povo…', botao: 'Fechar o Diário', salvar: 'Salvar o Diário', pronto: 'O Diário da Civilização está pronto!', preparando: 'Preparando a imagem…', falhou: 'Não foi possível criar a imagem neste aparelho. O texto do Diário continua aqui.'
};
export const perguntaVersao = { pergunta: 'Por que guardar a foto de antes junto com a de depois?', opcoes: ['Para comparar e mostrar o que mudou', 'Para gastar a memória do aparelho', 'Para fingir que nada aconteceu'], certa: 0, dica: 'Quem não estava aqui consegue ver a mudança com uma foto só?', explicacao: 'Em um projeto digital, cada etapa guardada é uma versão. Com versões, dá para comparar, voltar atrás e mostrar o caminho até aqui.' };
export const privacidade = {
  titulo: 'O que pode ser compartilhado?', guia: 'Decidam para onde vai cada informação.', vai: 'Pode ir', fica: 'Fica com a dupla', certo: 'Tudo no lugar certo!', fim: 'Compartilhem o trabalho, não os dados pessoais. Depois que algo se espalha, é difícil recolher.', botao: 'Criar o código',
  itens: [
    ['O nome do povo', true, 'É um nome inventado. Não revela quem vocês são.'],
    ['O nome completo de vocês', false, 'É um dado pessoal. O trabalho circula sem ele.'],
    ['A planta da aldeia', true, 'É a criação da dupla, e outras pessoas podem aprender com ela.'],
    ['Uma foto da turma', false, 'Só com autorização de cada família e da escola.'],
    ['A justificativa da decisão', true, 'É o centro do trabalho: mostra como o povo pensou.'],
    ['O telefone de alguém', false, 'É um dado pessoal. Nas mãos erradas, traz perigo.']
  ]
};
export const codigo = {
  titulo: 'A sua civilização em um código', guia: 'Outra dupla abre a câmera do celular e aponta para os quadradinhos. A civilização abre no aparelho dela.', dentro: 'Dentro do código vão o nome do povo, o símbolo, a planta, o desafio, a decisão e os textos. Nada fica guardado na internet.', copiar: 'Copiar o link', copiado: 'Link copiado!', naoCopiou: 'Toquem no link e copiem.', botao: 'Continuar', leia: 'Antes de mostrar, leiam os textos mais uma vez.', deNovo: 'Ver o código'
};
export const perguntaComentario = { pergunta: 'Qual comentário ajuda mais a outra dupla?', opcoes: ['“Legal!”', '“O tanque ficou perto da roça, e isso poupa trabalho. E se ele secar?”', '“Não gostei.”'], certa: 1, dica: 'Qual deles mostra que alguém olhou com atenção?', explicacao: 'Um bom comentário aponta algo que está lá, explica por quê e abre uma conversa. Vale para elogiar e para discordar.' };
export const irVisitar = {
  titulo: 'Visitar outra civilização', guia: 'Escolham como fazer a visita.', camera: 'Usar o código de outra dupla', comoCamera: 'Abram a câmera do celular e apontem para o código da outra dupla. No fim da visita, voltem a esta jornada pela lista de jornadas.', colar: 'Colar um link', rotulo: 'Link da outra civilização', abrir: 'Visitar', ruim: 'Este link não tem uma civilização. Confiram e colem de novo.', vizinho: 'Visitar um povo vizinho', notaVizinho: 'Para quando não há outra dupla por perto', voltar: 'Voltar'
};
export const perguntaFinal7 = {
  antes: ['Outro povo recebeu uma carta e fez outra escolha. E nenhum dos dois errou.', 'Me diga uma última coisa.'],
  pergunta: 'Por que um desafio não tem uma única resposta certa?', opcoes: ['Porque tanto faz o que se decide', 'Porque cada saída traz ganhos e perdas, conforme o povo e o lugar', 'Porque só quem manda conhece a resposta'], certa: 1,
  dica: 'A sua decisão serviria para o povo que você visitou?', explicacao: 'O que funciona em um lugar pode falhar em outro. Por isso, quem decide bem conhece o território, escuta as pessoas e explica as escolhas.'
};

// ---------- a visita à civilização de outra dupla
export const visita7 = {
  titulo: 'Visita', cap: 'Visita à civilização do {povo}', inicio: 'Entrar na aldeia', abertura: ['Boas-vindas à civilização do {povo}.', 'Este povo enfrentou um grande desafio.'],
  objetivo: 'Conheça a aldeia', nota: '{n} de 4 lugares vistos', acao: 'Observar', paradas: ['Quem vive aqui', 'O desafio', 'A decisão', 'O que mudou'], seguir: 'Seguir',
  chegada: ['Boas-vindas! Nós somos o {povo}.', 'Há quatro pedras de luz na aldeia. Elas contam o que nos aconteceu.', 'Veja todas. Depois, volte aqui e me conte o que você entendeu.'],
  volta: 'Conte ao ancião o que você entendeu', voltaNota: '4 de 4 lugares vistos', dica: 'Siga a luz. Faltam lugares para ver.',
  teste: { sobre: 'O teste da civilização', pergunta: 'O que este povo decidiu?', dica: 'A resposta está na pedra “A decisão”.', certo: 'A história está clara!', errado: 'Leiam de novo a pedra “A decisão”.', explicacao: 'Se quem visita entende a decisão e o motivo, a civilização cumpriu a sua tarefa.' },
  comentario: { titulo: 'O comentário da dupla', guia: 'Escrevam algo que ajude. Sem nomes e com respeito.', gostei: 'O que chamou a atenção e por quê?', modeloG: 'Chamou a atenção… porque…', pergunta: 'Que pergunta vocês fariam a este povo?', modeloP: 'Como vocês…?', sugestao: 'Que sugestão pode ajudar? (se quiserem)', modeloS: 'Vocês poderiam…', botao: 'Entregar o comentário' },
  entregue: 'Comentário entregue!', mostrar: 'Mostrem este código à dupla que criou a civilização. O comentário abre no aparelho dela.', vizinho: 'O povo vizinho leu o comentário e agradece.', sair: 'Voltar à Jornada {n}', sairLista: 'Voltar às jornadas', sairGaleria: 'Voltar à galeria da turma', ensina: 'O que este povo ensina', visitarOutra: 'Visitar outra civilização', rever: 'Andar mais um pouco', obrigado: ['Você olhou com atenção. Volte quando quiser!']
};
export const recebido = { titulo: 'Chegou um comentário!', de: 'De: dupla do {povo}', gostei: 'O que chamou a atenção', pergunta: 'A pergunta', sugestao: 'A sugestão', conversa: 'Conversem: o que vocês responderiam? O comentário muda alguma coisa na sua civilização?', guardar: 'Guardar no Diário', outro: 'Este comentário é para outra civilização. Abram o link no aparelho em que ela foi criada.', vazio: 'Nenhum comentário ainda. Mostrem o código da civilização a outra dupla.' };

// a viagem de canoa: ler o desenho da água para achar a passagem
export const navegar7 = {
  ler: { titulo: 'O que a água mostra?', guia: 'Visto de cima, o rio desce para o alto do desenho. Por onde a canoa passa?', rotulos: ['A canoa vem daqui', 'O V aponta para longe', 'O V aponta para a canoa'], opcoes: ['Pela esquerda', 'Pela direita'], nao: 'Aqui há uma pedra escondida. Ela divide a água, e a ponta do V vira para quem chega.', sim: 'Isso! Duas pedras apertam a água, e a ponta do V vai para longe. Ali o rio é fundo.', saber: 'Ler a água é ler a paisagem: a forma que se vê mostra o que está escondido.', botao: 'Entrar na canoa' },
  toque: 'Deslize para os lados para guiar a canoa.', teclas: 'Use A e D para guiar a canoa. S vai mais devagar.', objetivo: 'Reme até a fumaça', passos: 'Passagens lidas: {n} de 3',
  avisos: ['Ponta do V para longe: é a passagem!', 'Leiam a água: onde está a passagem?', 'Três desenhos na água. Só um é passagem!'], boa: ['Passagem!', 'Boa leitura!', 'Vocês leram o rio!'], ruim: 'Raspou! A ponta do V estava virada para nós.',
  fim: ['Fumaça, casas, gente acenando.', 'O rio trouxe vocês até outra civilização.'], pular: { titulo: 'No rio', texto: 'A canoa espera por vocês.', seguir: 'Continuar remando', chegar: 'Chegar logo' }, descoberta: 'Canoas guardadas pela água', deNovo: 'Remar outra vez'
};
export const cartas7 = {
  extremoz: { nome: 'As canoas de Extremoz', texto: 'Na Lagoa de Extremoz, no Rio Grande do Norte, a água guardou canoas feitas de um só tronco. A mais antiga já datada tem cerca de 700 anos: é de antes da chegada dos portugueses.' },
  gordura: { nome: 'Potes que contam do clima', texto: 'Há cerca de 8.200 anos, o clima ficou mais frio e seco. Em Çatalhöyük, na Turquia, a gordura presa nos potes mostra que o povo passou a criar mais cabras, que aguentam melhor a seca.' },
  marajo: { nome: 'Os tesos do Marajó', texto: 'Na Ilha de Marajó, no Pará, povos indígenas viviam em tesos: elevações que eles aproveitaram e aumentaram com terra, acima da água das cheias, há mais de mil anos.' },
  danubio: { nome: 'O encontro no Danúbio', texto: 'Na Europa, há cerca de 8.200 anos, gente que pescava e caçava à beira do rio Danúbio recebeu pessoas de povos que plantavam. A química dos ossos mostra quem cresceu longe dali.' },
  multidao: { nome: 'Quando a aldeia lotou', texto: 'Em Çatalhöyük, na Turquia, as casas eram coladas umas nas outras. Os ossos de muitos moradores mostram sinais de infecção: viver com tanta gente junta trouxe doenças novas.' },
  qullqa: { nome: 'As qullqas dos Andes', texto: 'Os incas construíram milhares de depósitos em lugares altos e ventilados: as qullqas. O que sobrava em um ano era guardado e repartido depois, conforme as decisões do governo.' },
  esterco: { nome: 'Adubo de 8 mil anos', texto: 'Os primeiros agricultores da Europa já levavam esterco para a roça. Grãos queimados de quase 8 mil anos ainda guardam o sinal químico desse adubo.' },
  canto: { nome: 'Trabalhar cantando', texto: 'Nos anos 1970, o cineasta Leon Hirszman filmou pessoas que cantavam para trabalhar no mesmo ritmo: no mutirão, em Alagoas, e nas roças de cacau e de cana, na Bahia.' },
  itaunas: { nome: 'A vila debaixo da areia', texto: 'No norte do Espírito Santo, a mata que segurava a areia foi cortada, e as dunas cobriram a antiga vila de Itaúnas, no século 20. O povo refez a vila do outro lado do rio.' },
  qrcode: { nome: 'Quadradinhos que falam', texto: 'O código QR foi criado no Japão, em 1994, para contar peças de carro. A ideia veio de um jogo de tabuleiro com pedras pretas e brancas. Cada quadradinho vale 1 ou 0, como na sua pintura da Jornada 1.' }
};
export const agora7 = [
  'Mostrem o código a outra dupla. Leiam juntos os comentários e conversem sobre o que mudariam.',
  'Salvem o Diário da Civilização e mostrem aos professores. Ele é o produto da semana 7.',
  'Que desafio a sua cidade enfrenta hoje? Quem é mais afetado? Que saídas estão em debate?',
  'O progresso está salvo. Na Jornada 8, Culminância, vocês vão apresentar a civilização a todos.'
];
