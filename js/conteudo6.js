// TEXTOS E PERGUNTAS DA JORNADA 6: CONSTRUÇÃO DIGITAL
// Os professores podem editar este arquivo sem mexer no resto do código.
// Em cada pergunta, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
//
// A pergunta da jornada é: como tudo isso vira um lugar?
// Um lugar também é uma história contada com formas. Por isso, cada coisa precisa combinar com o seu tempo, o seu chão e as outras escolhas.

export const etapas6 = [
  ['O que é deste tempo', 'História: achar anacronismos e justificar as escolhas'],
  ['Caminho, água e canoa', 'Geografia: ler o relevo e o rio para chegar mais longe'],
  ['Guardar e proteger', 'Geografia e História: comida, terreno e vizinhos'],
  ['Um só lugar', 'Inclusão Digital: modelar em 3D, reunir e dar crédito'],
  ['A visita', 'Inclusão Digital: testar com quem não conhece o lugar']
];
export const missoes6 = {
  1: { disciplina: 'História', nome: 'O que é deste tempo', resumo: 'Vocês tiraram o que não era deste tempo e explicaram suas escolhas.' },
  2: { disciplina: 'Geografia', nome: 'Caminho, água e canoa', resumo: 'Vocês leram o relevo, abriram um caminho, trouxeram água limpa e fizeram uma canoa.' },
  3: { disciplina: 'Geografia e História', nome: 'Guardar e proteger', resumo: 'Vocês protegeram a comida, as casas e quem chega à noite.' },
  4: { disciplina: 'Inclusão Digital', nome: 'Um só lugar', resumo: 'Vocês modelaram um portal, reuniram os trabalhos e deram os créditos.' },
  5: { disciplina: 'Inclusão Digital', nome: 'A visita' }
};
export const abertura6 = ['O povo tem acampamento, rota, planta e dossiê.', 'Falta juntar tudo em um lugar que outras pessoas possam visitar.'];

export const falas6 = {
  semNome: ['Que bom ver você. Me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    'Bom dia! Hoje, começamos a construir um lugar que conte a nossa história.',
    'Mas algo estranho aconteceu. As pedras de luz guardam muitos tempos, e algumas coisas escaparam delas.',
    'Há cinco coisas esquisitas na aldeia. Vá ver uma por uma e pergunte: isto é daqui? É do nosso tempo?'
  ],
  intrusos: ['Quatro coisas foram embora, e uma ficou. Agora, cada uma precisa voltar para o seu tempo.'],
  porques: ['Quem visita vai perguntar: por que vocês fizeram assim? “Porque sim” não é resposta.'],
  acampamento: ['Reconhece este lugar? Foi aqui que passamos o nosso primeiro ano.', 'A visita precisa começar aqui e chegar à aldeia sem ninguém se perder.', 'Vamos traçar o caminho. Olhe bem o relevo: a linha reta nem sempre é a melhor.'],
  tracado: ['Pronto: o caminho está no chão. Só há um jeito de saber se ele é bom.', 'Ande por ele até a aldeia. Encontro você lá.'],
  chegou: ['Cheguei antes de você! E nem cansei.'],
  agua: { varzea: ['Agora, a água. O rio está perto, mas, na cheia, ela vem turva.', 'Debaixo do chão há água limpa. É só saber onde cavar.'], encosta: ['Agora, a água. A nascente é limpa, mas carregar potes toma a manhã inteira.', 'E se a água viesse sozinha até nós? É só achar a descida.'] },
  aguaPronta: { varzea: ['Água fresca, a poucos passos de casa!'], encosta: ['A água vem sozinha, dia e noite!'] },
  canoa: ['O nosso caminho de terra acaba aqui. Mas olhe o rio: ele continua.', 'Muito antes de nós, o povo cruzou o mar em uma jangada, com troncos amarrados.', 'Desta vez, um tronco só basta. Vamos fazer uma canoa!'],
  troncos: ['A chuva derrubou estas três árvores. Não é preciso cortar nenhuma.', 'Só uma delas serve. Olhe bem antes de escolher.'],
  fogo: ['O topo já está reto. Aqui ninguém tem metal: quem ajuda a escavar é o fogo.', 'Ele queima só a parte de cima. Depois, a gente raspa o carvão e acende de novo.', 'Fique de olho na barra. No verde, é hora de raspar!'],
  navega: ['Ela flutua! E quem olhar de longe vai saber: aí vem o nosso povo.'],
  guardar: ['Caminho, água e canoa. E a comida?', 'O guarda do celeiro quer mostrar uma coisa para você.'],
  obra: ['Ouviu o trovão? As grandes chuvas estão chegando.', 'Água demais também é problema. Onde vamos segurá-la?'],
  vigia: ['A água não entrou. Falta pensar em quem chega.', 'À noite, alguém precisa ficar de olho no caminho. De onde se vê melhor?'],
  portal: ['Nenhum muro faria isso por nós. Comida guardada, gente atenta e acordos também protegem.', 'Falta a porta da aldeia.', 'Quem chega precisa saber: aqui começa a nossa aldeia. Vamos levantar um portal.'],
  paradas: ['Que portal! Agora, as histórias.', 'O que você e sua dupla criaram vai ficar à vista de quem passa: são quatro paradas no caminho.'],
  teste: ['Está tudo no lugar. Mas nós conhecemos o caminho de cor. E quem nunca veio aqui?', 'Chamei uma senhora do litoral. Ela vai andar do acampamento até a aldeia.', 'A regra é uma só: observe e não ajude. Se ela parar, o problema não é dela: é do lugar.'],
  capa: ['Você viu? Os dois chegaram sem ajuda. O lugar já conta a nossa história sem nós.', 'Falta a capa do guia. É ela que faz alguém querer entrar.'],
  hoje: ['O guia ficou pronto. Qualquer pessoa pode levar o nosso povo na mão.'],
  fim: ['Este lugar está aberto. Quem vier de longe pode entrar.', 'Mas nada fica parado para sempre. O rio sobe, a chuva falha, gente nova chega.', 'Amanhã, vamos descobrir o que acontece quando tudo muda.'],
  dicas: {
    intrusos: 'Siga a luz. Diante de cada coisa, pergunte: ela é deste lugar? É deste tempo?',
    andar: 'O caminho está marcado no chão. Siga as pedras claras até a aldeia.',
    guardar: 'O guarda está perto do celeiro, aquele com pés de pedra. Siga a luz.',
    teste: 'Acompanhe a visitante de longe. Quando ela parar, descubra por quê.',
    fim: 'Esta jornada terminou. Abra o modo visita e convide alguém para conhecer o nosso povo.'
  },
  outros: {
    'Mãe': 'Eu fazia só potes. Agora, quem passa pergunta como se faz. Gosto disso.',
    'Mulher do grupo': 'Vou tecer um pano para o portal. Quem chega vê primeiro as nossas cores.',
    'Caçador': 'Um celeiro cheio dá trabalho: é preciso olhar o telhado, o chão e a porta.',
    'Jovem': 'Aprendi a dizer “seja bem-vinda” na língua do litoral.',
    'Menina': 'Eu já sei o caminho inteiro. Mas quem vem de fora não sabe.',
    'Menino': 'Contei os passos: do acampamento até aqui, são muitos!',
    'Homem da montanha': 'Cheguei seguindo as pedras do caminho. Não precisei perguntar nada.',
    'Mulher do litoral': 'Minha mãe quer conhecer a aldeia de vocês. Ela anda devagar.'
  }
};
// como cada pessoa é chamada nesta jornada
export const nomes6 = { 'Mãe': 'Oleira', 'Mulher do grupo': 'Tecelã', 'Caçador': 'Guarda do celeiro', 'Jovem': 'Jovem das trocas', 'Visitante': 'Senhora do litoral', 'Filho': 'Jovem do litoral' };

// ---------- etapa 1: o que não combina com a aldeia. A aldeia vive em um tempo de cerca de 8 mil anos atrás
export const TEMPO_DA_ALDEIA = 8000;
export const respostasTempo = ['É do nosso tempo e pode ficar', 'É de outro tempo', 'É do nosso tempo, mas de outro lugar'];
export const textosTempo = { objetivo: 'Procure o que não combina', acao: 'Examinar', pergunta: 'Isto combina com a nossa aldeia?', certo: ['Pode ficar!', 'Anacronismo!', 'Veio de longe!'], errado: 'Pensem de novo.', saiu: 'Já voltou para o lugar dela.' };
// certa: a posição em "respostasTempo"; anos: há quantos anos surgiu
export const intrusos = {
  lampada: { nome: 'Lâmpada elétrica', alvo: 'Luz estranha', ver: 'Uma bola de vidro brilha sem fogo e sem fumaça.', certa: 1, anos: 150, quando: 'há cerca de 150 anos', dica: 'Ela precisa de eletricidade. O que ilumina a nossa noite?', explicacao: 'A nossa aldeia vive há cerca de 8 mil anos. A lâmpada elétrica tem só uns 150. Uma coisa fora do seu tempo se chama anacronismo.' },
  espelho: { nome: 'Espelho de pedra', alvo: 'Pedra que brilha', ver: 'Uma pedra negra, tão polida que mostra o rosto de quem olha.', certa: 0, dica: 'Vocês já seguraram uma pedra negra assim. De onde ela veio?', explicacao: 'É obsidiana polida. Em Çatalhöyük, na Turquia, já havia espelhos assim há quase 8 mil anos. Parecer moderno não é ser moderno.' },
  moedas: { nome: 'Moedas de metal', alvo: 'Discos brilhantes', ver: 'Pequenos discos de metal, com um leão gravado.', certa: 1, anos: 2600, quando: 'há cerca de 2.600 anos', dica: 'Como vocês conseguiram a obsidiana? Alguém usou dinheiro?', explicacao: 'Aqui se troca uma coisa por outra. As primeiras moedas surgiram na Lídia, onde hoje é a Turquia, há cerca de 2.600 anos.' },
  milho: { nome: 'Espigas de milho', alvo: 'Cesto diferente', ver: 'Um cesto cheio de espigas grandes, com grãos amarelos e redondos.', certa: 2, dica: 'O grão da nossa roça é o trigo. Quem plantava esta espiga, e onde?', explicacao: 'O milho já era plantado nesta época, mas na América. Ele só atravessou o oceano depois de 1492.' },
  roda: { nome: 'Rodas de carro', alvo: 'Madeira redonda', ver: 'Duas rodas de madeira, presas por um eixo.', certa: 1, anos: 5500, quando: 'há cerca de 5.500 anos', dica: 'Como os cestos chegam ao celeiro: em um carro ou nos braços?', explicacao: 'Parece simples, mas as rodas de carro só aparecem há cerca de 5.500 anos. Na nossa aldeia, a carga vai nos braços e nas costas.' }
};
export const linhaDoTempo = { titulo: 'Devolvam cada coisa ao seu tempo', guia: 'Toquem do mais antigo para o mais recente.', errou: 'Esta veio depois. Qual surgiu antes?', pronto: 'Olhem o tamanho do vazio: entre a nossa aldeia e a primeira roda passaram-se cerca de 2.500 anos.', aldeia: 'Nossa aldeia', hoje: 'Hoje' };
export const perguntaTempo = { pergunta: 'Por que tirar a lâmpada da nossa aldeia?', opcoes: ['Porque ela é feia', 'Porque quem visita entenderia errado o nosso tempo', 'Porque vidro quebra com facilidade'], certa: 1, dica: 'Quem visita não viveu aqui. Só sabe o que o lugar mostra.', explicacao: 'Uma história precisa ser coerente: cada coisa combina com o seu tempo, com o seu lugar e com as outras escolhas.' };
// a primeira resposta de cada escolha é a certa; o jogo embaralha
export const porques = {
  titulo: 'Os porquês do povo', guia: 'Liguem cada escolha ao seu porquê.', outra: 'Este porquê explica outra escolha. Leiam de novo.', pronto: 'Agora, quem visita vai entender as escolhas do povo.', certo: 'Isso explica.', explica: ['A explicação mostra o que o lugar oferece e que perigo ele evita.', 'A forma da casa mostra o que o lugar oferece e o que o povo sabe fazer.', 'A explicação mostra como o povo resolve os seus problemas.'], erradas: ['Gostar não explica. O que esta escolha resolve?', 'Nem todos os povos fizeram assim. O que esta escolha resolve aqui?'],
  lugar: {
    varzea: ['Moramos na várzea, perto do rio.', ['A água e a terra fértil ficam perto, e as casas ficam fora da parte que alaga', 'Porque o rio é bonito', 'Porque todos os povos antigos moravam na várzea']],
    encosta: ['Moramos na encosta, perto da nascente.', ['A nascente dá água limpa, e a cheia do rio não alcança as casas', 'Porque a vista é bonita', 'Porque todos os povos antigos moravam no alto']]
  },
  casa: {
    varzea: { barro: ['As casas são de barro e palha.', ['O barro da beira e a palha da roça estão perto', 'Porque a cor combina', 'Porque naquele tempo só existia casa de barro']], pedra: ['As casas são de pedra e galhos.', ['A pedra vem de longe, mas aguenta muitos anos de chuva', 'Porque pedra é mais elegante', 'Porque naquele tempo só existia casa de pedra']] },
    encosta: { barro: ['As casas são de barro e palha.', ['O barro vem de longe, mas mantém a casa fresca', 'Porque a cor combina', 'Porque naquele tempo só existia casa de barro']], pedra: ['As casas são de pedra e galhos.', ['O morro oferece pedra à vontade, e as paredes aguentam o vento', 'Porque pedra é mais elegante', 'Porque naquele tempo só existia casa de pedra']] }
  },
  governo: {
    conselho: ['Quem decide é um conselho.', ['Cada família tem alguém que fala por ela', 'Porque conselho é uma palavra bonita', 'Porque todos os povos antigos tinham um conselho']],
    assembleia: ['Quem decide é a assembleia.', ['Quem vive as consequências também participa da decisão', 'Porque é divertido levantar a mão', 'Porque todos os povos antigos votavam']],
    lideranca: ['Quem decide é uma liderança escolhida.', ['Na hora do perigo é preciso decidir depressa, e o povo pode trocar quem decide', 'Porque é bonito ter alguém no alto', 'Porque todos os povos antigos tinham um chefe']]
  }
};

// ---------- etapa 2: o caminho e a água
export const traco = {
  titulo: 'O caminho da visita', guia: 'Toquem no mapa e marquem o caminho, da partida até a chegada.', mais: 'Continuem tocando até a chegada.', pronto: 'O caminho chegou. Toquem em Conferir.', desfazer: 'Desfazer', limpar: 'Apagar tudo', conferir: 'Conferir', ajustar: 'Ajustar o caminho', usar: 'Abrir este caminho', ok: 'É um bom caminho!', falta: 'Quase lá!', perfil: 'O caminho visto de lado', corrigir: 'Vejam onde o mapa pisca. Desfaçam até lá e contornem.', ideia: 'Ver uma ideia', verIdeia: 'Os pontos brancos mostram um caminho possível. Há outros!',
  legenda: { varzea: 'Verde e azul: terra baixa, que vira brejo na chuva. Amarelo e marrom: terra mais alta.', encosta: 'Linhas juntas: ladeira forte. Linhas afastadas: subida suave.' },
  confere: {
    seco: ['Passa sempre em terra firme', 'Um trecho cruza o brejo. Na chuva, ninguém passa'],
    suave: ['A subida é suave', 'Um trecho é uma ladeira forte. Cansa e escorrega'],
    livre: ['Nada bloqueia a passagem', 'Uma pedra ou uma árvore fecha o caminho'],
    curto: ['O tamanho está bom', 'A volta ficou grande demais']
  },
  longe: 'O caminho ainda não chegou à entrada da aldeia.', medida: '{m} metros'
};
export const perguntaCaminho = { pergunta: 'O que decide por onde passa um bom caminho?', opcoes: ['A sorte de quem passou primeiro', 'O relevo: ele evita o brejo e a ladeira', 'A linha reta, que é sempre a melhor'], certa: 1, dica: 'O que fez vocês mudarem o traçado no mapa?', explicacao: 'Todo caminho conta uma história: quem passou, para onde ia e o que precisou evitar. Muitas estradas de hoje seguem trilhas antigas.' };
export const poco = { titulo: 'Onde cavar o poço?', guia: 'Este é o terreno cortado, visto de lado. Toquem em um lugar para cavar.',
  lugares: [['Na beira do rio', 'A água apareceu logo. Mas, na cheia, o rio cobre o poço e suja tudo.'], ['Ao lado do curral', 'Há água, mas o esterco das cabras desce pela terra e suja o poço.'], ['Em chão firme, perto das casas', 'Água limpa! Aqui a cheia não chega, e a água está perto da superfície.'], ['No alto do morro', 'Cavaram, cavaram… e a terra continua seca. A água está funda demais.']], certa: 2, botao: 'Construir o poço', saber: 'Debaixo do chão, a água enche os espaços entre os grãos de terra. Ela se chama água subterrânea.' };
export const canal = { titulo: 'O caminho da água', guia: 'Os números mostram a altura do terreno. Levem a água da nascente até o tanque: ela só desce.', sobe: 'De {a} para {b}? A água não sobe sozinha.', longe: 'Toquem em um quadrado vizinho da água.', sujo: 'Aqui ficam as cabras: a água chegaria suja às casas.', preso: 'A água parou: em volta, tudo é mais alto. Voltem um passo.', certo: 'A água chegou limpa ao tanque, sem ninguém carregar um pote.', voltar: 'Voltar um passo', botao: 'Construir o canal',
  // alturas de cada quadrado, em palmos; N é a nascente, C o curral e T o tanque
  alturas: [['N12', 11, 9, 7, 6], [10, 9, 8, 10, 8], [8, 11, 6, 5, 4], [7, 6, 5, 'C4', 'T2']] };

// a canoa de um tronco só. Em cada carga, o número diz quanto ela pesa; a soma dos dois lados precisa ser igual
export const canoa6 = {
  lugar: 'Na beira do rio.',
  tronco: { sobre: 'A canoa: escolher o tronco', pergunta: 'Qual tronco vira uma boa canoa?', opcoes: ['O tronco 1', 'O tronco 2', 'O tronco 3'], certa: 1, dica: 'A canoa precisa levar gente, andar em linha reta e não deixar a água entrar.', erradas: ['Ele é fino e curvo. Ninguém caberia dentro, e a canoa andaria em círculos.', null, 'Ele tem rachaduras e buracos. A canoa se encheria de água.'], errado: 'Este não serve.', certo: 'Esse mesmo!', explicacao: 'Ele é reto, grosso e sem rachaduras. Cabe gente dentro, e a água fica do lado de fora.' },
  escavar: { nome: 'Fogo e raspador: {n} de 3', botao: 'Raspar', espere: 'O fogo está queimando a madeira. Esperem o verde.', cedo: 'Ainda está dura. Esperem mais um pouco.', tarde: 'Queimou demais! Molhem a borda e esperem de novo.', raspe: 'Agora! Raspem o carvão.', outra: ['Já tem um palmo de fundo. Mais fogo!', 'Cuidado: o casco não pode ficar fino demais.'], pronto: 'O tronco virou canoa!' },
  peso: { titulo: 'A canoa está torta!', firme: 'A canoa está firme!', guia: 'Toquem em uma carga para mudar de lado. Os dois lados precisam do mesmo peso.', cargas: { pote: ['Pote de água', 3], graos: ['Cesto de grãos', 2], lenha: ['Feixe de lenha', 2], peixe: ['Cesto de peixe', 1] }, comeco: { pote: -1, graos: -1, lenha: 1, peixe: -1 }, lados: ['esquerda', 'direita'], pende: 'Ela pende para a {lado}.', certo: 'Equilíbrio! São {n} pesos de cada lado. Com a carga no fundo, a canoa fica firme.', botao: 'Pintar a canoa' },
  pintura: { titulo: 'A marca do nosso povo', guia: 'O símbolo do povo vai na proa, a parte da frente. Escolham a tinta e a faixa.', tinta: 'Tinta', tintas: ['Ocre vermelho', 'Ocre amarelo', 'Carvão'], faixa: 'Faixa', faixas: ['Ondas', 'Pontas', 'Escamas'], botao: 'Levar para o rio' },
  descoberta: 'Da mesma idade da nossa aldeia', depois: 'Fazer a canoa do povo', diario: 'A nossa canoa', conta: 'De um tronco só, escavado com fogo e raspador. Na proa, o símbolo do povo.'
};
export const perguntaCanoa = { pergunta: 'O rio separava os povos. Agora, ele liga. O que mudou?', opcoes: ['O rio mudou de lugar', 'Nós aprendemos a fazer canoas', 'A água ficou mais rasa'], certa: 1, dica: 'O rio é o mesmo. E nós, o que sabemos fazer agora?', explicacao: 'A paisagem é a mesma, mas a técnica mudou o uso dela: o rio era barreira e virou caminho. Ler um lugar é perguntar também o que as pessoas sabem fazer ali.' };

// ---------- etapa 3: guardar e proteger
export const guardar = {
  objetivo: 'Vá até o celeiro', acao: 'Ouvir o guarda', intro: ['Três coisas estragam o grão: a chuva, a umidade do chão e os ratos.', 'Este celeiro enfrenta as três. Será que você descobre como?'],
  titulo: 'Três perigos, três respostas', pedir: 'O que protege o grão contra {p}? Toquem no celeiro.', perigos: { chuva: 'a chuva', umidade: 'a umidade do chão', ratos: 'os ratos' },
  partes: { telhado: 'Telhado inclinado', pes: 'Piso alto, com vão embaixo', porta: 'Porta alta e fechada' }, resposta: { chuva: 'telhado', umidade: 'pes', ratos: 'porta' },
  certo: { chuva: 'A água escorre pela palha e cai longe da parede.', umidade: 'O ar passa por baixo, e o grão fica seco. O piso alto também atrapalha os ratos.', ratos: 'A porta fica longe do chão, e a escada sai à noite.' }, nao: 'Esta parte ajuda em outra coisa.', depois: ['Isso! Cada parte tem um motivo. É por isso que comemos o ano inteiro.', 'O céu está escuro. Vá falar com o ancião: vem uma chuva grande.'] };
export const obra = {
  varzea: { titulo: 'Onde erguer o dique?', texto: 'Um dique é um monte de terra que segura a água. Testem um lugar.', certa: 1, botao: 'Erguer o dique', nome: 'dique',
    lugares: [['Na beira do rio', 'O rio bateu com toda a força e rompeu o dique. E a roça ficou sem a lama fértil da cheia.'], ['Entre a parte que alaga e as casas', 'As casas ficaram secas. E a cheia ainda deixou lama fértil na parte baixa.'], ['Atrás das casas', 'A água chegou primeiro às casas. O dique ficou do lado errado.']],
    chuva: ['O rio subiu a noite inteira…', '…e parou no dique. Ninguém precisou acordar as crianças.'] },
  encosta: { titulo: 'Onde erguer as muretas?', texto: 'Na chuva forte, a água desce o morro e leva a terra. Muretas de pedra seguram as duas. Testem um lugar.', certa: 2, botao: 'Erguer as muretas', nome: 'mureta',
    lugares: [['Abaixo das casas', 'A água passou pelas casas antes de chegar às pedras.'], ['Morro abaixo, ao lado do sulco', 'A mureta virou um corredor: a água desceu ainda mais depressa.'], ['Acima das casas, atravessadas na descida', 'A água perdeu força e entrou na terra. O solo ficou no lugar.']],
    chuva: ['A água desceu o morro com força…', '…e perdeu a pressa nas muretas. As casas estão secas.'] },
  testar: 'Testar', outro: 'Escolher outro lugar'
};
export const perguntaObra = {
  varzea: { pergunta: 'Por que não fechar o rio inteiro com o dique?', opcoes: ['Porque faltaria terra no mundo', 'Porque a cheia também traz lama fértil para a roça', 'Porque o rio ficaria triste'], certa: 1, dica: 'O que fica no chão da roça quando o rio baixa?', explicacao: 'A mesma cheia que ameaça as casas alimenta a roça. Lidar com o rio não é vencer a água: é dar lugar a ela.' },
  encosta: { pergunta: 'Além das muretas, o que segura a terra do morro?', opcoes: ['O vento', 'As raízes das plantas e das árvores', 'O peso das casas'], certa: 1, dica: 'O que existia no morro antes de cortarmos as árvores?', explicacao: 'As raízes prendem o solo, e as folhas quebram a força da chuva. Cuidar da mata no alto protege quem mora embaixo.' }
};
export const vigia = { titulo: 'O posto de vigia', guia: 'À noite, o vigia enxerga até 20 metros, e as casas tapam a vista. Toquem no mapa: a parte clara é o que ele vê.', guia2: 'O que está tapando a vista? Testem outro lugar.', conta: 'Ele vê {n} de {t} pontos do caminho.', meta: 'É preciso ver pelo menos {n}.', ruim: { casa: 'Aqui já existe uma construção.', brejo: 'Aqui alaga. O posto afundaria.', caminho: 'Aqui passa o caminho. Ponham o posto ao lado.', arvore: 'Aqui há uma árvore ou uma pedra.' }, botao: 'Erguer o posto aqui', pronto: 'Daqui dá para ver quase todo o caminho.' };
export const noite = {
  ver: ['Lá embaixo! Luzes no caminho. São pessoas, e vêm para cá.'],
  pergunta: 'Chega gente à noite. O que fazemos?', opcoes: ['Atacar antes que cheguem', 'Apagar o fogo e nos esconder', 'Levantar uma tocha e perguntar quem são'], certa: 2, dica: 'O que sabemos sobre essas pessoas? Como podemos descobrir?', erradas: ['E se forem amigos? Quem ataca sem saber pode criar uma briga que dura gerações.', 'O medo continuaria a noite inteira. E ainda não saberíamos quem são.'], explicacao: 'Conversar com cuidado também protege. Era a família da mulher do litoral, perdida depois da chuva.',
  visita: ['Obrigada! Vimos a sua luz de longe.', 'Quando o seu povo passar pelo litoral, também vai achar uma tocha acesa.'], botao: 'Continuar'
};

// ---------- etapa 4: o portal, as paradas e os créditos
export const portal = { titulo: 'O portal em 3D', guia: 'Todo objeto em 3D tem três medidas. Mudem uma de cada vez e olhem o portal.', eixos: { x: ['Largura', 'x'], y: ['Altura', 'y'], z: ['Profundidade', 'z'] }, menos: 'Diminuir', mais: 'Aumentar', testar: 'Testar o portal', usar: 'Escolher o material',
  ruim: { x: ['Está estreito: duas pessoas com cestos não passam lado a lado.', 'Está largo demais: a viga entorta no meio.'], y: ['Está baixo: quem é alto bate a cabeça.', 'Está alto demais: ninguém alcança para amarrar a viga.'], z: ['Está fino: o vento derruba.', 'Está fundo demais: parece um túnel, e quem chega não vê a aldeia.'] }, certo: 'Passa gente com cestos, ninguém bate a cabeça, e o vento não derruba.',
  material: { titulo: 'De que ele é feito?', nota: 'Escolha da dupla. No 3D, a imagem que cobre a forma se chama textura.', opcoes: { madeira: 'Madeira', pedra: 'Pedra', barro: 'Barro' }, botao: 'Usar este portal' } };
export const pergunta3D = { pergunta: 'Para o computador, o que é este portal?', opcoes: ['Uma foto colada na tela', 'Uma lista de formas, com medidas, posição e cor', 'Um desenho feito à mão, folha por folha'], certa: 1, dica: 'O que mudou quando vocês tocaram no botão da altura?', explicacao: 'Um modelo 3D é feito de números. Mudou o número, mudou a forma. Por isso dá para girar, entrar e corrigir sem refazer tudo.' };
export const paradas6 = {
  acampamento: { nome: 'O acampamento', semana: 'Jornada 2', texto: 'O começo: abrigos leves e fogo no centro.', longo: 'Vivíamos sem morada fixa, colhendo, pescando e mudando de lugar conforme a chuva e a seca.', autoria: 'Cena, foto e legendas' },
  mapa: { nome: 'A rota', semana: 'Jornada 3', texto: 'De onde viemos e por onde passamos.', longo: 'Cada parada do mapa conta por que chegamos, o que encontramos e por que partimos.', autoria: 'Rota e legendas' },
  planta: { nome: 'A planta', semana: 'Jornadas 4 e 5', texto: 'A aldeia vista de cima.', longo: 'Cada coisa está em um lugar por um motivo: a água, as casas, a roça e os ofícios.', autoria: 'Planta, legenda e ofícios' },
  dossie: { nome: 'Como vivemos', semana: 'Jornada 5', texto: 'Quem decide, quem produz e quem ensina.', longo: 'O infográfico resume os combinados do povo. Pergunte se faria igual.', autoria: 'Dossiê e infográfico' }
};
export const ordemParadas = { titulo: 'Em que ordem contar a história?', guia: 'Quem chega começa no acampamento e termina na aldeia. Toquem na ordem em que tudo aconteceu.', errou: 'Isto veio depois. O que o povo viveu antes?', certo: 'A visita agora tem começo, meio e fim.', botao: 'Montar as paradas' };
export const boasVindas = { titulo: 'O que a placa do portal vai dizer?', nota: 'Uma frase curta, para ler de longe. Não usem nomes de vocês.', botao: 'Gravar na placa', modelo: 'Boas-vindas! Aqui vive…' };
export const perguntaCredito = { pergunta: 'Qual crédito está completo?', opcoes: ['Mapa: internet', 'Mapa: achamos no celular', 'Contornos do mapa: Natural Earth, domínio público. Rota: feita pela dupla'], certa: 2, dica: 'Quem lê consegue achar a fonte? Dá para saber quem fez cada parte?', explicacao: 'Crédito diz quem fez, de onde veio e se pode usar. Estar na internet não quer dizer que é de todos.' };

// ---------- etapa 5: o teste com a visitante
// antes do teste, a dupla dá palpites; depois, compara com o que aconteceu. As chaves iguais às de "duvidas" são os acertos
export const palpites = {
  sobre: 'Um palpite antes do teste', titulo: 'Onde ela pode parar?', guia: 'Vocês conhecem o caminho. Ela, não. Marquem até três lugares.', cheio: 'São três palpites. Para mudar, toquem em um deles e tirem a marca.', botao: 'Fechar o palpite', lugares: { seta: 'Na partida', um: 'Na parada 1', letra: 'Na parada 2', rampa: 'Na entrada', tres: 'Na parada 3' },
  fim: ['Nenhum palpite acertou o lugar. É por isso que se testa: quem conhece o caminho não vê o que falta.', 'Um palpite de vocês acertou. Os outros problemas, só o teste mostrou.', 'Dois palpites de vocês acertaram! O terceiro problema, só o teste mostrou.', 'Os três palpites acertaram! Vocês já olham o lugar com os olhos de quem chega.']
};
export const teste = {
  objetivo: 'Acompanhe a visitante', nota: 'Só observe: {n} de 3', acao: 'Descobrir por quê', parou: 'Por que ela parou?', perto: 'Chegue perto dela', aviso: 'Ela parou. Vá até ela.', certo: 'Boa observação.', errado: 'Observem de novo.',
  duvidas: {
    seta: { pensa: 'Para que lado eu vou?', ver: 'Ela olha para um lado e para o outro. Não sabe por onde começar.', pergunta: 'O que falta aqui?', opcoes: ['Alguém para gritar o caminho', 'Uma placa com uma seta', 'Um texto que conte tudo sobre a aldeia'], certa: 1, dica: 'Ela precisa de uma informação só: para onde ir.', explicacao: 'Um sinal simples, no lugar certo, guia sem ninguém por perto. Em um site, o menu e os botões fazem isso.' },
    letra: { pensa: 'Quanta letrinha…', ver: 'Ela chegou perto do painel, apertou os olhos e desistiu de ler.', pergunta: 'Qual é o problema desta parada?', opcoes: ['Ela não gosta de ler', 'A parada deveria ficar escondida', 'As letras são pequenas, e o texto é comprido'], certa: 2, dica: 'Olhem o painel: quanto texto há? De que tamanho?', explicacao: 'Letra grande, texto curto e cor que contrasta ajudam todo mundo: quem enxerga pouco, quem lê de longe e quem tem pressa.' },
    rampa: { pensa: 'Como eu subo isto?', ver: 'Há um degrau alto na entrada. Com o cajado, ela não consegue subir.', pergunta: 'Como resolver para todos?', opcoes: ['Trocar o degrau por uma rampa', 'Pedir que ela volte para casa', 'Carregar cada visitante no colo'], certa: 0, dica: 'A solução precisa funcionar mesmo quando não houver ninguém por perto.', explicacao: 'A rampa serve a quem usa cajado ou cadeira de rodas e a quem carrega cestos. Isso é acessibilidade: o lugar se adapta às pessoas.' }
  },
  deNovo: ['O lugar mudou em três pontos. Será que funciona?', 'Ela vai tentar outra vez, desde o começo. E, agora, com o filho, que não enxerga.'], chegou: ['Chegamos sem ajuda! Vi o acampamento, a rota, a planta e o jeito de vocês viverem.'],
  filho: ['Eu não enxergo. O chão firme e a rampa me trouxeram até aqui.', 'Mas as paradas têm imagens. O que há nelas?'], ouviu: ['Agora eu sei como é a aldeia de vocês!', 'Quem não enxerga também quer visitar. É só contar o que há na imagem.']
};
// a descrição da planta para quem não enxerga: as frases certas saem da planta da própria dupla
export const descrever = {
  sobre: 'Uma imagem também se conta com palavras', titulo: 'Descrevam a planta para ele', guia: 'Toquem nas três frases que ajudam quem não enxerga.', certo: 'Isso ajuda.', pronto: 'A descrição ficou assim:', nota: 'Em sites e aplicativos, isso se chama texto alternativo.', ouvir: 'Ouvir a descrição',
  frases: ['Planta da aldeia, vista de cima.', '{casas} casas ficam perto da área coletiva.', { varzea: 'O rio corre {agua} das casas, e as roças ficam {roca} da área coletiva.', encosta: 'A nascente fica {agua} das casas, e as roças ficam {roca} da área coletiva.' }],
  fora: [['Ficou muito bonita!', 'Isso é opinião. Ele quer saber o que há na imagem.'], ['planta-final-2.jpg', 'O nome do arquivo não conta o que há na imagem.'], ['Olhe aqui embaixo, à direita.', 'Ele não sabe onde é “aqui”. Digam o que há e de que lado fica.']],
  numeros: ['Nenhuma', 'Uma', 'Duas', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito'],
  // as outras três paradas já vêm com a descrição pronta
  outras: { acampamento: 'Foto do acampamento: abrigos de galhos e palha em volta de uma fogueira.', mapa: 'Mapa-múndi com uma linha que sai do leste da África e passa por {rota}.', dossie: 'Cinco desenhos em roda: quem decide, quem produz, como se reparte, como se ensina e como se convive.' }
};
export const capas = { titulo: 'Qual imagem convida a entrar?', guia: 'Escolham a capa do guia do visitante.', botao: 'Usar esta capa', fotos: { chegada: 'A chegada', alto: 'Do alto', fogo: 'Em volta do fogo' } };
export const perguntaFinal6 = {
  antes: ['Construímos um lugar que se pode visitar sem estar aqui.', 'Me diga uma última coisa.'],
  pergunta: 'Para que serve uma civilização virtual?', opcoes: ['Para provar que o nosso povo é melhor do que os outros', 'Para que outras pessoas visitem, entendam e façam perguntas', 'Para guardar tudo sem ninguém ver'], certa: 1,
  dica: 'Pense na senhora do litoral. O que ela levou daqui?', explicacao: 'Um lugar virtual reúne imagens, textos e caminhos. Quem visita aprende, compara e até discorda. É assim que o conhecimento cresce.'
};

// ---------- o produto: a civilização virtual e o guia do visitante
export const visita = { titulo: 'Modo visita', entrar: 'Entrar no modo visita', inicio: ['Boas-vindas à civilização virtual do {povo}.', 'Siga as setas e o caminho. São quatro paradas até a aldeia.'], objetivo: 'Siga o caminho até a aldeia', paradas: '{n} de 4 paradas vistas', ler: 'Ler a parada {n}', ouvir: 'Ouvir', proxima: 'Seguir o caminho', fim: 'Vocês chegaram à aldeia!', fimTexto: 'Andem à vontade. Se quiserem, conversem com quem mora aqui.', sair: 'Terminar a visita', pergunta: 'Para conversar: o que vocês fariam diferente? Que pergunta fariam a este povo?' };
export const guia = { titulo: 'Guia do visitante', salvar: 'Salvar o guia', pronto: 'O guia do visitante está pronto!', paradas: 'As paradas', porque: 'Por que é assim', fontes: 'Fontes e autoria', medida: 'Caminho de {m} metros, do acampamento à aldeia' };
export const creditos = [
  'Acampamento, rota, planta, dossiê e portal: criados pela dupla do {povo}.',
  'Contornos do mapa-múndi: Natural Earth, domínio público.',
  'Modelos e texturas em 3D: jogo Minha Civilização, com Three.js (licença MIT).',
  'Fatos históricos: Universidade de Tel Aviv (poço de Atlit-Yam); revista PNAS, 2009 (celeiros de Dhra’); revista PLOS ONE, 2019 (muro de Tel Hreiz); Archaeology Magazine (espelhos de Çatalhöyük); Wikipédia (canoa de Dufuna).'
];

export const cartas6 = {
  espelho: { nome: 'Um espelho de vulcão', texto: 'Em Çatalhöyük, na Turquia, pessoas poliam a obsidiana até ela mostrar o rosto. Esses espelhos têm quase 8 mil anos.' },
  peabiru: { nome: 'O Caminho do Peabiru', texto: 'Muito antes das estradas, povos indígenas ligavam o litoral do Brasil aos Andes por uma rede de trilhas com cerca de 3 mil quilômetros.' },
  poco: { nome: 'O poço no fundo do mar', texto: 'Em Atlit-Yam, na costa de Israel, uma aldeia de mais de 8 mil anos tinha um poço de pedra. O mar subiu, e hoje mergulhadores visitam o lugar.' },
  canal: { nome: 'Os primeiros canais', texto: 'Em Choga Mami, no Iraque, as pessoas já abriam canais para levar água às roças há mais de 7 mil anos.' },
  dufuna: { nome: 'A canoa de Dufuna', texto: 'Em Dufuna, na Nigéria, uma canoa feita de um só tronco ficou enterrada por cerca de 8 mil anos. Ela tem mais de 8 metros e é o barco mais antigo já achado na África.' },
  dhra: { nome: 'A despensa de 11 mil anos', texto: 'Em Dhra’, na Jordânia, os celeiros tinham o piso suspenso. O ar passava por baixo, e os ratos não alcançavam o grão. Isso foi há mais de 11 mil anos.' },
  hreiz: { nome: 'Um muro contra o mar', texto: 'Em Tel Hreiz, na costa de Israel, uma aldeia ergueu há 7 mil anos um muro de mais de 100 metros. O mar continuou subindo, e o povo teve de partir.' },
  museu: { nome: 'O museu guardado em 3D', texto: 'O Museu Nacional, no Rio de Janeiro, pegou fogo em 2018. Antes disso, peças tinham sido digitalizadas em 3D, como o crânio de Luzia. Com os arquivos, foi possível fazer réplicas.' }
};
export const agora6 = [
  'Abram o modo visita e passem o aparelho para outra dupla. Não ajudem: observem onde ela para.',
  'Salvem o guia do visitante e mostrem aos professores. A civilização virtual é o produto da semana 6.',
  'Olhem a escola: onde há placa, rampa e boa iluminação? Onde falta? Quem fica de fora?',
  'O progresso está salvo. Na Jornada 7, Desafios, a civilização vai enfrentar grandes mudanças.'
];
