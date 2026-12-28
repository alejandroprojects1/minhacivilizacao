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
  ['Um só lugar', 'Inclusão Digital: modelar em 3D e reunir os trabalhos'],
  ['A visita', 'Inclusão Digital: testar com quem não conhece o lugar']
];
export const missoes6 = {
  1: { disciplina: 'História', nome: 'O que é deste tempo', resumo: 'Vocês tiraram o que não era deste tempo e explicaram suas escolhas.' },
  2: { disciplina: 'Geografia', nome: 'Caminho, água e canoa', resumo: 'Vocês leram o relevo, abriram um caminho, trouxeram água limpa e fizeram uma canoa.' },
  3: { disciplina: 'Geografia e História', nome: 'Guardar e proteger', resumo: 'Vocês protegeram a comida, as casas e quem chega à noite.' },
  4: { disciplina: 'Inclusão Digital', nome: 'Um só lugar', resumo: 'Vocês modelaram um portal e reuniram os trabalhos em um só lugar.' },
  5: { disciplina: 'Inclusão Digital', nome: 'A visita' }
};
export const abertura6 = ['O povo tem acampamento, rota, planta e dossiê.', 'Falta juntar tudo em um lugar que outras pessoas possam visitar.'];

export const falas6 = {
  semNome: ['Que bom ver você. Me lembre: qual é mesmo o nome do nosso povo?'],
  chegada: [
    'Bom dia! Hoje, começamos a construir um lugar que conte a nossa história.',
    'Mas as pedras de luz misturaram os tempos: há quatro coisas esquisitas na aldeia. Vá ver uma por uma e pergunte: isto é daqui? É do nosso tempo?'
  ],
  intrusos: ['Três coisas foram embora, e uma ficou. Duas vieram de outro tempo. De quando?'],
  porques: ['Quem visita também vai perguntar: por que vocês fizeram assim? “Porque sim” não é resposta.'],
  acampamento: ['Reconhece o nosso primeiro acampamento? A visita vai começar aqui.', 'Trace o caminho até a aldeia. Olhe bem o relevo: a linha reta nem sempre é a melhor.'],
  tracado: ['O caminho está no chão. Será que ele é bom? Ande por ele até a aldeia. Encontro você lá.'],
  chegou: ['Um caminho conta quem passou e o que foi preciso evitar. Muitas estradas de hoje seguem trilhas antigas.'],
  agua: { varzea: ['Agora, a água. A do rio fica turva na cheia, mas há água limpa debaixo do chão. É só saber onde cavar.'], encosta: ['Agora, a água. Carregar potes toma a manhã inteira. E se ela viesse sozinha da nascente? É só achar a descida.'] },
  aguaPronta: { varzea: ['Água fresca, a poucos passos de casa!'], encosta: ['A água vem sozinha, dia e noite!'] },
  canoa: ['O caminho de terra acaba aqui, mas o rio continua. O povo antigo cruzou o mar com troncos amarrados. Agora, um tronco só basta: vamos fazer uma canoa!'],
  fogo: ['Aqui ninguém tem metal: o fogo queima a madeira, e a gente raspa o carvão. Fique de olho na barra: no verde, é hora de raspar!'],
  navega: ['Ela flutua! E quem olhar de longe vai saber: aí vem o nosso povo.'],
  guardar: ['Caminho, água e canoa. E a comida? O guarda do celeiro quer mostrar uma coisa para você.'],
  obra: ['Ouviu o trovão? Água demais também é problema. Onde vamos segurá-la?'],
  vigia: ['A água não entrou. Mas, à noite, alguém precisa vigiar o caminho. De onde se vê melhor?'],
  portal: ['Comida guardada, gente atenta e acordos também protegem. Agora, quem chega precisa saber onde começa a aldeia: vamos levantar um portal!'],
  letras: ['Quem chega vê o portal, mas ainda não sabe quem mora aqui.', 'Muitos povos guardam tudo na memória e na voz. O nosso também vai escrever. Vamos criar as nossas letras!'],
  nome: ['O nosso nome! Daqui a muitos anos, alguém ainda vai encontrar estas marcas.'],
  paradas: ['Que portal! Agora, o que você e sua dupla criaram vai ficar à vista de quem passa: são quatro paradas no caminho.'],
  teste: ['As setas já mostram o caminho. Será que isso basta? Uma senhora do litoral, que nunca veio aqui, vai fazer a visita.', 'A regra é uma só: observe e não ajude. Se ela parar, o problema não é dela: é do lugar.'],
  fim: ['Este lugar está aberto. Mas nada fica parado: o rio sobe, a chuva falha, gente nova chega. Amanhã, veremos o que acontece quando tudo muda.'],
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
  milho: { nome: 'Espigas de milho', alvo: 'Cesto diferente', ver: 'Um cesto cheio de espigas grandes, com grãos amarelos e redondos.', certa: 2, dica: 'O grão da nossa roça é o trigo. Quem plantava esta espiga, e onde?', explicacao: 'O milho já era plantado nesta época, mas na América. Ele só atravessou o oceano depois de 1492.' },
  roda: { nome: 'Rodas de carro', alvo: 'Madeira redonda', ver: 'Duas rodas de madeira, presas por um eixo.', certa: 1, anos: 5500, quando: 'há cerca de 5.500 anos', dica: 'Como os cestos chegam ao celeiro: em um carro ou nos braços?', explicacao: 'Parece simples, mas as rodas de carro só aparecem há cerca de 5.500 anos. Na nossa aldeia, a carga vai nos braços e nas costas.' }
};
export const linhaDoTempo = { titulo: 'Devolvam cada coisa ao seu tempo', guia: 'Qual surgiu primeiro?', errou: 'Esta veio depois. Qual surgiu antes?', pronto: 'Olhem o tamanho do vazio: entre a nossa aldeia e a primeira roda passaram-se cerca de 2.500 anos.', aldeia: 'Nossa aldeia', hoje: 'Hoje' };
// a primeira resposta de cada escolha é a certa; o jogo embaralha
export const porques = {
  titulo: 'Os porquês do povo', guia: 'Liguem cada escolha ao seu porquê.', outra: 'Este porquê explica outra escolha. Leiam de novo.', pronto: 'Agora, quem visita vai entender as escolhas do povo.', certo: 'Isso explica.', explica: ['A explicação mostra o que o lugar oferece e que perigo ele evita.', 'A explicação mostra como o povo resolve os seus problemas.'], erradas: ['Gostar não explica. O que esta escolha resolve?', 'Nem todos os povos fizeram assim. O que esta escolha resolve aqui?'],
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
export const poco = { titulo: 'Onde cavar o poço?', guia: 'Este é o terreno cortado, visto de lado. Toquem em um lugar para cavar.',
  lugares: [['Na beira do rio', 'A água apareceu logo. Mas, na cheia, o rio cobre o poço e suja tudo.'], ['Ao lado do curral', 'Há água, mas o esterco das cabras desce pela terra e suja o poço.'], ['Em chão firme, perto das casas', 'Água limpa! Aqui a cheia não chega, e a água está perto da superfície.'], ['No alto do morro', 'Cavaram, cavaram… e a terra continua seca. A água está funda demais.']], certa: 2, botao: 'Construir o poço', saber: 'Debaixo do chão, a água enche os espaços entre os grãos de terra. Ela se chama água subterrânea.' };
export const canal = { titulo: 'O caminho da água', guia: 'Os números mostram a altura do terreno. Levem a água da nascente até o tanque: ela só desce.', sobe: 'De {a} para {b}? A água não sobe sozinha.', longe: 'Toquem em um quadrado vizinho da água.', sujo: 'Aqui ficam as cabras: a água chegaria suja às casas.', preso: 'A água parou: em volta, tudo é mais alto. Voltem um passo.', certo: 'A água chegou limpa ao tanque, sem ninguém carregar um pote.', voltar: 'Voltar um passo', botao: 'Construir o canal',
  // alturas de cada quadrado, em palmos; N é a nascente, C o curral e T o tanque
  alturas: [['N12', 11, 9, 7, 6], [10, 9, 8, 10, 8], [8, 11, 6, 5, 4], [7, 6, 5, 'C4', 'T2']] };

// a canoa de um tronco só. Em cada carga, o número diz quanto ela pesa; a soma dos dois lados precisa ser igual
export const canoa6 = {
  lugar: 'Na beira do rio.',
  tronco: { sobre: 'A canoa: escolher o tronco', ver: 'A chuva derrubou três árvores. Só uma delas serve.', pergunta: 'Qual tronco vira uma boa canoa?', opcoes: ['O tronco 1', 'O tronco 2', 'O tronco 3'], certa: 1, dica: 'A canoa precisa levar gente, andar em linha reta e não deixar a água entrar.', erradas: ['Ele é fino e curvo. Ninguém caberia dentro, e a canoa andaria em círculos.', null, 'Ele tem rachaduras e buracos. A canoa se encheria de água.'], errado: 'Este não serve.', certo: 'Esse mesmo!', explicacao: 'Ele é reto, grosso e sem rachaduras. Cabe gente dentro, e a água fica do lado de fora.' },
  escavar: { nome: 'Fogo e raspador: {n} de 2', botao: 'Raspar', espere: 'O fogo está queimando a madeira. Esperem o verde.', cedo: 'Ainda está dura. Esperem mais um pouco.', tarde: 'Queimou demais! Molhem a borda e esperem de novo.', raspe: 'Agora! Raspem o carvão.', outra: 'Mais fogo! Mas cuidado: o casco não pode ficar fino demais.', pronto: 'O tronco virou canoa!' },
  peso: { titulo: 'A canoa está torta!', firme: 'A canoa está firme!', guia: 'Toquem em uma carga para mudar de lado. Os dois lados precisam do mesmo peso.', cargas: { pote: ['Pote de água', 3], graos: ['Cesto de grãos', 2], lenha: ['Feixe de lenha', 2], peixe: ['Cesto de peixe', 1] }, comeco: { pote: -1, graos: -1, lenha: 1, peixe: -1 }, lados: ['esquerda', 'direita'], pende: 'Ela pende para a {lado}.', certo: 'Equilíbrio! São {n} pesos de cada lado. Com a carga no fundo, a canoa fica firme.', botao: 'Pintar a canoa' },
  pintura: { titulo: 'A marca do nosso povo', guia: 'O símbolo do povo vai na proa, a parte da frente. Escolham a tinta e a faixa.', tinta: 'Tinta', tintas: ['Ocre vermelho', 'Ocre amarelo', 'Carvão'], faixa: 'Faixa', faixas: ['Ondas', 'Pontas', 'Escamas'], botao: 'Levar para o rio' },
  descoberta: 'Da mesma idade da nossa aldeia', depois: 'Fazer a canoa do povo', diario: 'A nossa canoa', conta: 'De um tronco só, escavado com fogo e raspador. Na proa, o símbolo do povo.'
};
export const perguntaCanoa = { pergunta: 'O rio separava os povos. Agora, ele liga. O que mudou?', opcoes: ['O rio mudou de lugar', 'Nós aprendemos a fazer canoas', 'A água ficou mais rasa'], certa: 1, dica: 'O rio é o mesmo. E nós, o que sabemos fazer agora?', explicacao: 'A paisagem é a mesma, mas a técnica mudou o uso dela: a barreira virou caminho. Ler um lugar é perguntar também o que as pessoas sabem fazer ali.' };

// ---------- etapa 3: guardar e proteger
export const guardar = {
  objetivo: 'Vá até o celeiro', acao: 'Ouvir o guarda', intro: ['Três coisas estragam o grão: a chuva, a umidade do chão e os ratos. Será que você descobre como este celeiro enfrenta as três?'],
  titulo: 'Três perigos, três respostas', pedir: 'O que protege o grão contra {p}? Toquem no celeiro.', perigos: { chuva: 'a chuva', umidade: 'a umidade do chão', ratos: 'os ratos' },
  partes: { telhado: 'Telhado inclinado', pes: 'Piso alto, com vão embaixo', porta: 'Porta alta e fechada' }, resposta: { chuva: 'telhado', umidade: 'pes', ratos: 'porta' },
  certo: { chuva: 'A água escorre pela palha e cai longe da parede.', umidade: 'O ar passa por baixo, e o grão fica seco. O piso alto também atrapalha os ratos.', ratos: 'A porta fica longe do chão, e a escada sai à noite.' }, nao: 'Esta parte ajuda em outra coisa.', depois: ['Isso! Mas olhe o céu: vem uma chuva grande. Vá falar com o ancião.'] };
export const obra = {
  varzea: { titulo: 'Onde erguer o dique?', texto: 'Um dique é um monte de terra que segura a água. Testem um lugar.', certa: 1, botao: 'Erguer o dique', nome: 'dique',
    lugares: [['Na beira do rio', 'O rio bateu com toda a força e rompeu o dique. E a roça ficou sem a lama fértil da cheia.'], ['Entre a parte que alaga e as casas', 'As casas ficaram secas. E a cheia ainda deixou lama fértil na parte baixa.'], ['Atrás das casas', 'A água chegou primeiro às casas. O dique ficou do lado errado.']],
    chuva: ['O rio subiu a noite inteira…', '…e parou no dique. Lidar com o rio não é vencer a água: é dar lugar a ela.'] },
  encosta: { titulo: 'Onde erguer as muretas?', texto: 'Na chuva forte, a água desce o morro e leva a terra. Muretas de pedra seguram as duas. Testem um lugar.', certa: 2, botao: 'Erguer as muretas', nome: 'mureta',
    lugares: [['Abaixo das casas', 'A água passou pelas casas antes de chegar às pedras.'], ['Morro abaixo, ao lado do sulco', 'A mureta virou um corredor: a água desceu ainda mais depressa.'], ['Acima das casas, atravessadas na descida', 'A água perdeu força e entrou na terra. O solo ficou no lugar.']],
    chuva: ['A água desceu o morro com força…', '…e perdeu a pressa nas muretas. No alto, as raízes da mata também seguraram a terra.'] },
  testar: 'Testar', outro: 'Escolher outro lugar'
};
export const vigia = { titulo: 'O posto de vigia', guia: 'À noite, o vigia enxerga até 20 metros, e as casas tapam a vista. Toquem no mapa: a parte clara é o que ele vê.', guia2: 'O que está tapando a vista? Testem outro lugar.', conta: 'Ele vê {n} de {t} pontos do caminho.', meta: 'É preciso ver pelo menos {n}.', ruim: { casa: 'Aqui já existe uma construção.', brejo: 'Aqui alaga. O posto afundaria.', caminho: 'Aqui passa o caminho. Ponham o posto ao lado.', arvore: 'Aqui há uma árvore ou uma pedra.' }, botao: 'Erguer o posto aqui', pronto: 'Daqui dá para ver quase todo o caminho.' };
export const noite = {
  ver: 'Lá embaixo há luzes no caminho. São pessoas, e vêm para cá.',
  pergunta: 'Chega gente à noite. O que fazemos?', opcoes: ['Atacar antes que cheguem', 'Apagar o fogo e nos esconder', 'Levantar uma tocha e perguntar quem são'], certa: 2, dica: 'O que sabemos sobre essas pessoas? Como podemos descobrir?', erradas: ['E se forem amigos? Quem ataca sem saber pode criar uma briga que dura gerações.', 'O medo continuaria a noite inteira. E ainda não saberíamos quem são.'], explicacao: 'Conversar com cuidado também protege. Era a família da mulher do litoral, perdida depois da chuva.',
  visita: ['Obrigada! Vimos a sua luz de longe.', 'Quando o seu povo passar pelo litoral, também vai achar uma tocha acesa.'], botao: 'Continuar'
};

// ---------- etapa 4: o portal e as paradas
export const portal = { titulo: 'O portal em 3D', guia: 'Todo objeto em 3D tem três medidas. Mudem uma de cada vez e olhem o portal.', eixos: { x: ['Largura', 'x'], y: ['Altura', 'y'], z: ['Profundidade', 'z'] }, menos: 'Diminuir', mais: 'Aumentar', testar: 'Testar o portal', usar: 'Escolher o material',
  ruim: { x: ['Está estreito: duas pessoas com cestos não passam lado a lado.', 'Está largo demais: a viga entorta no meio.'], y: ['Está baixo: quem é alto bate a cabeça.', 'Está alto demais: ninguém alcança para amarrar a viga.'], z: ['Está fino: o vento derruba.', 'Está fundo demais: parece um túnel, e quem chega não vê a aldeia.'] }, certo: 'Serve para todos! Para o computador, um modelo 3D é uma lista de medidas: mudou o número, mudou a forma.',
  material: { titulo: 'De que ele é feito?', nota: 'Escolha da dupla. No 3D, a imagem que cobre a forma se chama textura.', opcoes: { madeira: 'Madeira', pedra: 'Pedra', barro: 'Barro' }, botao: 'Usar este portal' } };
export const paradas6 = {
  acampamento: { nome: 'O acampamento', semana: 'Jornada 2', texto: 'O começo: abrigos leves e fogo no centro.', longo: 'Vivíamos sem morada fixa, colhendo, pescando e mudando de lugar conforme a chuva e a seca.', autoria: 'Cena, foto e legendas' },
  mapa: { nome: 'A rota', semana: 'Jornada 3', texto: 'De onde viemos e por onde passamos.', longo: 'Cada parada do mapa conta por que chegamos, o que encontramos e por que partimos.', autoria: 'Rota e legendas' },
  planta: { nome: 'A planta', semana: 'Jornadas 4 e 5', texto: 'A aldeia vista de cima.', longo: 'Cada coisa está em um lugar por um motivo: a água, as casas, a roça e os ofícios.', autoria: 'Planta, legenda e ofícios' },
  dossie: { nome: 'Como vivemos', semana: 'Jornada 5', texto: 'Quem decide, quem produz e quem ensina.', longo: 'O infográfico resume os combinados do povo. Pergunte se faria igual.', autoria: 'Dossiê e infográfico' }
};
export const ordemParadas = { titulo: 'Em que ordem contar a história?', guia: 'Quem chega começa no acampamento e termina na aldeia. Toquem na ordem em que tudo aconteceu.', errou: 'Isto veio depois. O que o povo viveu antes?', certo: 'A visita agora tem começo, meio e fim.', botao: 'Montar as paradas' };
export const boasVindas = { titulo: 'O que a placa do portal vai dizer?', nota: 'Uma frase curta, para ler de longe. Não usem nomes de vocês.', botao: 'Gravar na placa', modelo: 'Boas-vindas! Aqui vive…' };

// ---------- etapa 5: o teste com a visitante
export const teste = {
  objetivo: 'Acompanhe a visitante', nota: 'Só observe: {n} de 2', acao: 'Descobrir por quê', parou: 'Por que ela parou?', perto: 'Chegue perto dela', aviso: 'Ela parou. Vá até ela.', certo: 'Boa observação.', errado: 'Observem de novo.',
  duvidas: {
    letra: { pensa: 'Quanta letrinha…', ver: 'Ela chegou perto do painel, apertou os olhos e desistiu de ler.', pergunta: 'Qual é o problema desta parada?', opcoes: ['Ela não gosta de ler', 'A parada deveria ficar escondida', 'As letras são pequenas, e o texto é comprido'], certa: 2, dica: 'Olhem o painel: quanto texto há? De que tamanho?', explicacao: 'Letra grande, texto curto e cor que contrasta ajudam todo mundo: quem enxerga pouco, quem lê de longe e quem tem pressa.' },
    rampa: { pensa: 'Como eu subo isto?', ver: 'Há um degrau alto na entrada. Com o cajado, ela não consegue subir.', pergunta: 'Como resolver para todos?', opcoes: ['Trocar o degrau por uma rampa', 'Pedir que ela volte para casa', 'Carregar cada visitante no colo'], certa: 0, dica: 'A solução precisa funcionar mesmo quando não houver ninguém por perto.', explicacao: 'A rampa serve a quem usa cajado ou cadeira de rodas e a quem carrega cestos. Isso é acessibilidade: o lugar se adapta às pessoas.' }
  },
  segue: 'Ela segue até a entrada da aldeia.', deNovo: ['O lugar mudou. Ela vai tentar outra vez, desde o começo. E, agora, com o filho, que não enxerga.'], chegou: ['Chegamos sem ajuda! Vi o acampamento, a rota, a planta e o jeito de vocês viverem.'],
  filho: ['Eu não enxergo. A rampa me trouxe até aqui, mas as paradas têm imagens. O que há nelas?'], ouviu: ['Agora eu sei como é a aldeia de vocês! Quem não enxerga também quer visitar.']
};
// a descrição da planta para quem não enxerga: as frases certas saem da planta da própria dupla
export const descrever = {
  sobre: 'Uma imagem também se conta com palavras', titulo: 'Descrevam a planta para ele', guia: 'Uma frase já está marcada. Toquem em mais duas que ajudam quem não enxerga.', certo: 'Isso ajuda.', pronto: 'A descrição ficou assim:', nota: 'Em sites e aplicativos, isso se chama texto alternativo.', ouvir: 'Ouvir a descrição',
  frases: ['Planta da aldeia, vista de cima.', '{casas} casas ficam perto da área coletiva.', { varzea: 'O rio corre {agua} das casas, e as roças ficam {roca} da área coletiva.', encosta: 'A nascente fica {agua} das casas, e as roças ficam {roca} da área coletiva.' }],
  fora: [['Ficou muito bonita!', 'Isso é opinião. Ele quer saber o que há na imagem.'], ['Olhe aqui embaixo, à direita.', 'Ele não sabe onde é “aqui”. Digam o que há e de que lado fica.']],
  numeros: ['Nenhuma', 'Uma', 'Duas', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito'],
  // as outras três paradas já vêm com a descrição pronta
  outras: { acampamento: 'Foto do acampamento: abrigos de galhos e palha em volta de uma fogueira.', mapa: 'Mapa-múndi com uma linha que sai do leste da África e passa por {rota}.', dossie: 'Cinco desenhos em roda: quem decide, quem produz, como se reparte, como se ensina e como se convive.' }
};
export const capas = { titulo: 'Qual imagem convida a entrar?', guia: 'Escolham a capa do guia do visitante.', botao: 'Usar esta capa', trocar: 'Trocar a capa do guia', fotos: { chegada: 'A chegada', alto: 'Do alto', fogo: 'Em volta do fogo' } };
export const perguntaFinal6 = {
  antes: ['Os dois chegaram sem ajuda! O lugar já conta a nossa história. Me diga uma última coisa.'],
  pergunta: 'Para que serve uma civilização virtual?', opcoes: ['Para provar que o nosso povo é melhor do que os outros', 'Para que outras pessoas visitem, entendam e façam perguntas', 'Para guardar tudo sem ninguém ver'], certa: 1,
  dica: 'Pense na senhora do litoral. O que ela levou daqui?', explicacao: 'Um lugar virtual reúne imagens, textos e caminhos. Quem visita aprende, compara e até discorda. É assim que o conhecimento cresce.'
};

// ---------- o produto: a civilização virtual e o guia do visitante
export const visita = { titulo: 'Modo visita', entrar: 'Entrar no modo visita', inicio: ['Boas-vindas à civilização virtual do {povo}.', 'Siga as setas e o caminho. São quatro paradas até a aldeia.'], objetivo: 'Siga o caminho até a aldeia', paradas: '{n} de 4 paradas vistas', ler: 'Ler a parada {n}', ouvir: 'Ouvir', proxima: 'Seguir o caminho', fim: 'Vocês chegaram à aldeia!', fimTexto: 'Andem à vontade. Se quiserem, conversem com quem mora aqui.', sair: 'Terminar a visita', pergunta: 'Para conversar: o que vocês fariam diferente? Que pergunta fariam a este povo?' };
export const guia = { titulo: 'Guia do visitante', salvar: 'Salvar o guia', pronto: 'O guia do visitante está pronto!', paradas: 'As paradas', porque: 'Por que é assim', fontes: 'Fontes e autoria', medida: 'Caminho de {m} metros, do acampamento à aldeia' };
export const creditos = [
  'Acampamento, rota, planta, dossiê e portal: criados pela dupla do {povo}.',
  'Contornos do mapa-múndi: Natural Earth, domínio público.',
  'Modelos em 3D: jogo Minha Civilização, com Three.js (licença MIT). Corpos: MakeHuman. Céus, chãos e plantas: Poly Haven (domínio público).',
  'Fatos históricos: Universidade de Tel Aviv (poço de Atlit-Yam); revista PNAS, 2009 (celeiros de Dhra’); revista PLOS ONE, 2019 (muro de Tel Hreiz); Archaeology Magazine (espelhos de Çatalhöyük); Wikipédia (canoa de Dufuna).'
];

// o alfabeto do povo: cada letra lembra uma coisa que começa com o som dela, como nos alfabetos mais antigos. W e Y lembram uma forma
export const letras6 = {
  titulo: 'As letras do nosso nome', tituloCheio: 'O nosso alfabeto', quadro: 'Quadro da letra', teclas: 'Use as setas e a barra de espaço para ligar os pontos.', sinal: 'Letra', feito: 'pronta', falta: 'falta desenhar', limpar: 'Limpar', desfazer: 'Desfazer', proximo: 'Próxima letra', completar: 'Completar o alfabeto', pronto: 'Este é o nosso alfabeto', igual: 'Este desenho já é a letra {n}. Como saber qual é qual? Mudem uma das duas.', arraste: 'Arrastem o dedo para ligar os pontos.', troca: 'Agora, é a vez da outra pessoa.', completou: 'As outras nasceram dos traços de vocês. Toquem em uma letra para mudar.',
  figuras: { A: 'água', B: 'barro', C: 'casa', D: 'dedo', E: 'estrela', F: 'fogo', G: 'galho', H: 'horizonte', I: 'ilha', J: 'jangada', K: 'Kilimanjaro', L: 'lua', M: 'montanha', N: 'ninho', O: 'olho', P: 'peixe', Q: 'queda-d’água', R: 'rio', S: 'sol', T: 'tambor', U: 'uva', V: 'vento', W: 'ondas', X: 'xique-xique', Y: 'forquilha', Z: 'zebra' },
  ideias: { A: 'A de água. Que risco lembra a água?', B: 'B de barro. Pensem em um pote.', C: 'C de casa. Que forma tem o telhado?', D: 'D de dedo. Um risco já basta?', E: 'E de estrela. Quantas pontas ela tem?', F: 'F de fogo. Para onde sobe a chama?', G: 'G de galho. Um risco com folhas?', H: 'H de horizonte, onde o céu encontra a terra.', I: 'I de ilha. É terra com água em volta.', J: 'J de jangada. Uma vela no mar.', K: 'K de Kilimanjaro, a montanha mais alta da África.', L: 'L de lua. Cheia ou fina?', M: 'M de montanha. Um pico ou dois?', N: 'N de ninho. Pensem em uma tigela.', O: 'O de olho. Aberto ou fechado?', P: 'P de peixe. O corpo e a cauda já bastam.', Q: 'Q de queda-d’água. A água cai do alto.', R: 'R de rio. Reto ou cheio de curvas?', S: 'S de sol. Com raios ou sem?', T: 'T de tambor. Visto de lado ou de cima?', U: 'U de uva. São bolinhas juntas.', V: 'V de vento. Como desenhar o que ninguém vê?', W: 'W lembra ondas. O que mais ele lembra?', X: 'X de xique-xique, um cacto do sertão.', Y: 'Y lembra um galho que se abre em dois.', Z: 'Z de zebra. As listras já bastam?' },
  gravar: 'Gravem o nome no portal.', bater: 'Gravar',
  // o computador guarda um número para cada letra, e a fonte escolhe o desenho. Os números são os do código que todos os computadores usam: A é 65, B é 66
  palavra: {
    titulo: 'Uma palavra do povo', guia: 'Que palavra representa vocês? Escrevam com as letras do povo.', vazia: 'Toquem nas letras.', mostra: 'A palavra:', ideias: ['PAZ', 'RIO', 'VIDA'], apagar: 'Apagar a última letra', enviar: 'Ver no computador',
    titulo2: 'O computador guarda números', guia2: 'Cada letra virou um número. Troquem as letras e olhem os números.', fontePovo: 'Letras do povo', fonteHoje: 'Letras de hoje', pronto: 'Guardar a palavra',
    pergunta: { pergunta: 'O que mudou?', opcoes: ['Só o desenho das letras', 'Só os números', 'O desenho e os números'], dicas: ['Olhem de novo: troquem as letras e vejam os números.', 'Troquem mais uma vez. Os números são os mesmos?'], explicacao: 'Isso! O número diz qual é a letra. A fonte diz como ela é desenhada. Vocês criaram uma fonte!' }
  },
  // para quem terminou a Jornada 6 antes de o alfabeto existir no jogo
  depois: 'Criar o alfabeto do povo', faltou: 'O povo ainda não tem letras. Vocês podem criar agora.', feito: 'O alfabeto do povo', lista: 'As letras do povo, em ordem alfabética', uma: 'Uma palavra do povo:', cartaz: 'O alfabeto do povo', salvar: 'Salvar o alfabeto', salvou: 'O alfabeto foi salvo como imagem.', naoSalvou: 'Não foi possível salvar neste aparelho.', descoberta: 'Outras pessoas também criaram letras',
  frase: 'Os números e as letras são sinais nossos.', soLetras: 'Escrevemos com letras criadas por nós.', fala: 'A nossa palavra é {palavra}.',
  // quem visita usa o nome do portal como chave para ler a palavra
  visita: { acao: 'Ler o portal', titulo: 'O portal do {povo}', chave: 'No portal está escrito:', guia: 'O nome no portal é a chave. Que palavra este povo deixou?', soNome: 'Este povo escreve com letras que ele mesmo criou.', casa: 'Letra', falta: 'falta descobrir', errado: 'Procurem este sinal na chave, lá em cima.', certo: 'Vocês leram! A palavra é {palavra}.', voltar: 'Voltar à visita' }
};
export const cartas6 = {
  espelho: { nome: 'Um espelho de vulcão', texto: 'Em Çatalhöyük, na Turquia, pessoas poliam a obsidiana até ela mostrar o rosto. Esses espelhos têm quase 8 mil anos.' },
  peabiru: { nome: 'O Caminho do Peabiru', texto: 'Muito antes das estradas, povos indígenas ligavam o litoral do Brasil aos Andes por uma rede de trilhas com cerca de 3 mil quilômetros.' },
  poco: { nome: 'O poço no fundo do mar', texto: 'Em Atlit-Yam, na costa de Israel, uma aldeia de mais de 8 mil anos tinha um poço de pedra. O mar subiu, e hoje mergulhadores visitam o lugar.' },
  canal: { nome: 'Os primeiros canais', texto: 'Em Choga Mami, no Iraque, as pessoas já abriam canais para levar água às roças há mais de 7 mil anos.' },
  dufuna: { nome: 'A canoa de Dufuna', texto: 'Em Dufuna, na Nigéria, uma canoa feita de um só tronco ficou enterrada por cerca de 8 mil anos. Ela tem mais de 8 metros e é o barco mais antigo já achado na África.' },
  dhra: { nome: 'A despensa de 11 mil anos', texto: 'Em Dhra’, na Jordânia, os celeiros tinham o piso suspenso. O ar passava por baixo, e os ratos não alcançavam o grão. Isso foi há mais de 11 mil anos.' },
  hreiz: { nome: 'Um muro contra o mar', texto: 'Em Tel Hreiz, na costa de Israel, uma aldeia ergueu há 7 mil anos um muro de mais de 100 metros. O mar continuou subindo, e o povo teve de partir.' },
  adlam: { nome: 'Dois irmãos e um alfabeto', texto: 'Na Guiné, na África, dois irmãos de 14 e 10 anos criaram letras para a língua do seu povo, o fula. Foi por volta de 1990. Hoje, o alfabeto adlam funciona em celulares do mundo todo.' },
  boi: { nome: 'O boi dentro do A', texto: 'Virem o A de cabeça para baixo: aparecem dois chifres. Há mais de 3.500 anos, essa letra era o desenho de uma cabeça de boi.' },
  museu: { nome: 'O museu guardado em 3D', texto: 'O Museu Nacional, no Rio de Janeiro, pegou fogo em 2018. Antes disso, peças tinham sido digitalizadas em 3D, como o crânio de Luzia. Com os arquivos, foi possível fazer réplicas.' }
};
export const agora6 = [
  'Abram o modo visita e passem o aparelho para outra dupla. Não ajudem: observem onde ela para.',
  'Salvem o guia do visitante e mostrem aos professores. A civilização virtual é o produto da semana 6.',
  'Olhem a escola: onde há placa, rampa e boa iluminação? Onde falta? Quem fica de fora?',
  'O progresso está salvo. Na Jornada 7, Desafios, a civilização vai enfrentar grandes mudanças.'
];
