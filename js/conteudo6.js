// TEXTOS E PERGUNTAS DA JORNADA 6: CONSTRUÇÃO DIGITAL
// Os professores podem editar este arquivo sem mexer no resto do código.
// Na pergunta final, "certa" é a posição da resposta correta: 0 é a primeira opção, 1 a segunda, 2 a terceira.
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
  1: { disciplina: 'História', nome: 'O que é deste tempo', resumo: 'Vocês provaram o que é deste tempo e apontaram os porquês do povo.' },
  2: { disciplina: 'Geografia', nome: 'Caminho, água e canoa', resumo: 'Vocês leram o relevo, abriram um caminho, trouxeram água limpa e fizeram uma canoa.' },
  3: { disciplina: 'Geografia e História', nome: 'Guardar e proteger', resumo: 'Vocês protegeram a comida, as casas e quem chega à noite.' },
  4: { disciplina: 'Inclusão Digital', nome: 'Um só lugar', resumo: 'Vocês modelaram um portal e reuniram os trabalhos em um só lugar.' },
  5: { disciplina: 'Inclusão Digital', nome: 'A visita' }
};
export const abertura6 = ['O povo tem acampamento, rota, planta e dossiê.', 'Falta juntar tudo em um lugar que se possa visitar.'];

export const falas6 = {
  semNome: ['Que bom ver vocês. Me lembrem: qual é mesmo o nome do nosso povo?'],
  chegada: ['Bom dia! Vamos construir um lugar que conte a nossa história.', 'Mas há quatro coisas estranhas na aldeia. Sigam a luz e ponham a mão em cada uma.'],
  porques: ['A aldeia voltou a ser só nossa.', 'Quem visita sempre pergunta: por que assim? “Porque sim” não é resposta.'],
  acampamento: ['Reconhecem? Foi aqui o nosso primeiro acampamento. A visita começa neste fogo.'],
  tracado: ['O caminho está no chão. Andem por ele e deixem três marcos de pedra.'],
  chegou: ['Um caminho guarda os passos de quem passou. Muitas estradas de hoje seguem trilhas antigas.'],
  agua: { varzea: ['Agora, a água. A do rio fica turva na cheia, mas existe água debaixo do chão.'], encosta: ['Agora, a água. Carregar potes toma a manhã inteira. E se ela viesse sozinha da nascente?'] },
  aguaPronta: { varzea: ['Água fresca, a poucos passos de casa!'], encosta: ['A água vem sozinha, dia e noite!'] },
  canoa: ['A terra acaba aqui, mas o rio continua. Vamos fazer uma canoa de um tronco só!'],
  fogo: ['Aqui ninguém tem metal. O fogo queima a madeira, e a gente raspa o carvão.'],
  navega: ['Ela flutua! O rio é o mesmo. Nós é que aprendemos: a barreira virou caminho.'],
  guardar: ['Ouviram o trovão? O guarda do celeiro precisa de ajuda. Corram!'],
  obra: ['O grão está salvo. E as casas? Onde vamos segurar a água?'],
  vigia: ['A água passou. Mas, à noite, alguém precisa olhar o caminho.'],
  portal: ['Quem chega precisa saber onde começa a aldeia. Vamos levantar um portal!'],
  letras: ['Muitos povos guardam tudo na memória e na voz. O nosso também vai escrever. Vamos criar as nossas letras!'],
  nome: ['O nosso nome! Daqui a muitos anos, alguém ainda vai encontrar estas marcas.'],
  paradas: ['Agora, o que vocês criaram vai ficar à vista de quem passa: são quatro paradas no caminho.'],
  teste: ['Uma senhora do litoral, que nunca veio aqui, vai fazer a visita.', 'A regra é uma só: observem e não ajudem. Se ela parar, o problema é do lugar, não dela.'],
  hoje: ['Os dois chegaram sem ajuda! O lugar já conta a nossa história. Me digam uma última coisa.'],
  fim: ['Este lugar está aberto. Mas nada fica parado: o rio sobe, a chuva falha, gente nova chega.', 'Amanhã, veremos o que acontece quando tudo muda.'],
  dicas: {
    intrusos: 'Sigam a luz. Ponham a mão na coisa estranha e pensem: ela é daqui? É do nosso tempo?',
    andar: 'O caminho está marcado no chão. Sigam a luz e deixem os marcos.',
    guardar: 'O guarda está no celeiro, aquele com pés de pedra. Sigam a luz.',
    teste: 'Acompanhem a visitante de longe. Quando ela parar, cheguem perto.',
    fim: 'Esta jornada terminou. Abram o modo visita e convidem alguém para conhecer o nosso povo.'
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
export const textosTempo = {
  objetivo: 'Procurem o que não combina', acao: 'Pôr a mão', palpite: 'E então? É da nossa aldeia?', sim: 'É daqui', nao: 'Não é daqui', conferir: 'Vamos conferir.',
  de: 'Nossa aldeia', ate: 'Hoje', puxar: 'Puxem o tempo de hoje até a aldeia.', ha: 'há {n} anos', agora: 'hoje', anacronismo: 'Uma coisa fora do seu tempo tem nome: anacronismo.', certo: 'Vocês já desconfiavam!', surpresa: 'O tempo mostrou outra coisa.',
  // o que o tempo mostra enquanto a dupla puxa a barra: há quantos anos, e o quê
  marcos: [[150, 'lâmpada elétrica'], [4500, 'grandes pirâmides do Egito'], [5500, 'rodas de carro'], [8000, 'a nossa aldeia']]
};
// anos: há quantos anos a coisa surgiu; sem "anos", ela já existia no tempo da aldeia
export const intrusos = {
  lampada: { nome: 'Lâmpada elétrica', alvo: 'Luz estranha', pede: 'Uma luz sem fogo e sem fumaça. Soprem!', gesto: 'Soprar', fez: 'Nem treme. Isto não é fogo.', fica: false, anos: 150, quando: 'há cerca de 150 anos', explicacao: 'A lâmpada elétrica só existe há cerca de 150 anos. Nós vivemos há cerca de 8 mil.' },
  espelho: { nome: 'Espelho de pedra', alvo: 'Pedra negra', pede: 'Uma pedra negra e lisa. Esfreguem com o dedo.', gesto: 'Esfregar', brilho: 'Brilho', fez: 'Apareceu um rosto! E só com pedra, areia e paciência.', fica: true, explicacao: 'Ela já estava aqui. Havia espelhos de obsidiana há quase 8 mil anos. Parecer moderno não é ser moderno.' },
  milho: { nome: 'Espigas de milho', alvo: 'Cesto diferente', pede: 'Que espiga é esta? Debulhem.', gesto: 'Debulhar', fez: 'Grãos grandes e amarelos. O grão da nossa roça é o trigo.', fica: false, explicacao: 'O milho nasceu na América. Ele só atravessou o oceano depois de 1492.', globo: { abre: 'Ele já existia no nosso tempo. Mas onde?', guia: 'Girem a Terra com o dedo até achar onde o milho nasceu.', achou: ['Aqui! O milho nasceu na América.', 'Entre lá e a nossa aldeia existe um oceano inteiro.'], abrir: 'Voltar à aldeia', partida: 'Nossa aldeia', ate: 'Terra do milho' } },
  roda: { nome: 'Rodas de carro', alvo: 'Madeira redonda', pede: 'Duas rodas e um eixo. Empurrem!', gesto: 'Empurrar', fez: 'Rola sozinho! Mas os nossos cestos vão nos braços.', fica: false, anos: 5500, quando: 'há cerca de 5.500 anos', explicacao: 'Parece simples, mas a roda de carro só aparece há cerca de 5.500 anos. A nossa aldeia é mais antiga.' }
};
// a escolha do povo e o porquê dela: aparecem no diário e no guia do visitante
export const porques = {
  lugar: {
    varzea: ['Moramos na várzea, perto do rio.', 'A água e a terra fértil ficam perto, e as casas ficam fora da parte que alaga'],
    encosta: ['Moramos na encosta, perto da nascente.', 'A nascente dá água limpa, e a cheia do rio não alcança as casas']
  },
  casa: {
    varzea: { barro: ['As casas são de barro e palha.', 'O barro da beira e a palha da roça estão perto'], pedra: ['As casas são de pedra e galhos.', 'A pedra vem de longe, mas aguenta muitos anos de chuva'] },
    encosta: { barro: ['As casas são de barro e palha.', 'O barro vem de longe, mas mantém a casa fresca'], pedra: ['As casas são de pedra e galhos.', 'O morro oferece pedra à vontade, e as paredes aguentam o vento'] }
  },
  governo: {
    conselho: ['Quem decide é um conselho.', 'Cada família tem alguém que fala por ela'],
    assembleia: ['Quem decide é a assembleia.', 'Quem vive as consequências também participa da decisão'],
    lideranca: ['Quem decide é uma liderança escolhida.', 'Na hora do perigo é preciso decidir depressa, e o povo pode trocar quem decide']
  }
};
// a dupla aponta o porquê na própria paisagem
export const apontar = {
  lugares: { rio: 'Rio', nascente: 'Nascente', morro: 'Morro', praca: 'Área coletiva', curral: 'Curral' },
  lugar: { pede: 'Por que moramos aqui? Toquem no que nos trouxe.', nao: 'Isso nós fizemos depois. O que já estava aqui?', certo: { varzea: 'A água e a terra fértil! E as casas ficam fora da parte que alaga.', encosta: 'A nascente! Ela dá água limpa, e a cheia do rio não alcança as casas.' } },
  casa: { pede: 'E as paredes das casas? De onde veio o material?', nao: 'Dali não sai parede. Olhem as casas de novo.', certo: { varzea: { barro: 'Da beira do rio. Barro perto, casa de barro.', pedra: 'Do morro. A pedra vem de longe, mas aguenta muitos anos de chuva.' }, encosta: { barro: 'Da beira do rio. O barro vem de longe, mas a casa fica fresca.', pedra: 'Do morro. Pedra à vontade, e a parede aguenta o vento.' } } },
  governo: { pede: 'E onde o povo decide as coisas?', nao: 'Ali ninguém se reúne para decidir.', certo: { conselho: 'Aqui, em roda. Cada família tem alguém que fala por ela.', assembleia: 'Aqui, todo mundo junto. Quem vive as consequências também decide.', lideranca: 'Aqui, à vista de todos. O povo escolhe quem decide e pode trocar.' } }
};

// ---------- etapa 2: o caminho, a água e a canoa
export const traco = {
  titulo: 'O caminho da visita', guia: 'Arrastem o dedo da partida até a chegada.', mais: 'Continuem da ponta do caminho.', brejo: 'Brejo! Na chuva, ninguém passa. Contornem.', ladeira: 'Ladeira forte! Cansa e escorrega. Contornem.', pedra: 'Aqui está fechado. Passem ao lado.', longo: 'Ficou comprido demais. Voltem um pouco com o dedo.',
  ok: 'É um bom caminho!', usar: 'Abrir este caminho', ideia: 'Ver uma ideia', verIdeia: 'Os pontos brancos mostram um caminho. Há outros!', limpar: 'Recomeçar', perfil: 'O caminho visto de lado', medida: '{m} metros', teclas: 'Mapa do relevo entre o acampamento e a aldeia. Arrastem o dedo ou usem as setas para puxar o caminho.',
  legenda: { varzea: 'Verde e azul: terra baixa, que vira brejo.', encosta: 'Linhas juntas: ladeira forte.' }
};
export const marcos = { objetivo: 'Andem pelo caminho e deixem os marcos', nota: '{n} de 3 marcos', alvo: 'Lugar do marco', acao: 'Pôr um marco', falas: ['Quem se perder vê o marco e sabe voltar.', 'Um marco na curva mostra para onde seguir.', 'Daqui a aldeia já aparece. Falta pouco!'] };
export const poco = { pede: 'Onde cavar o poço? Escolham um lugar.', gesto: 'Cavar', outro: 'Vamos tentar outro lugar.',
  lugares: { rio: ['Beira do rio', 'A água veio logo! Mas o rio sobe, cobre o poço e suja tudo.'], curral: ['Perto do curral', 'Tem água, mas o esterco das cabras desce pela terra e suja o poço.'], firme: ['Chão firme', 'Água limpa! É a água subterrânea: ela fica entre os grãos da terra.'] } };
export const canal = { titulo: 'O caminho da água', guia: 'Arrastem a água da nascente até o tanque. Ela só desce para um número menor.', sobe: 'De {a} para {b}? A água não sobe sozinha.', longe: 'Um quadrado de cada vez, ao lado da água.', sujo: 'Aqui ficam as cabras: a água chegaria suja.', preso: 'A água parou: em volta, tudo é mais alto. Voltem um passo.', certo: 'A água chegou limpa, sem ninguém carregar um pote.', voltar: 'Voltar um passo', botao: 'Abrir o canal',
  // alturas de cada quadrado, em palmos; N é a nascente, C o curral e T o tanque
  alturas: [['N12', 11, 9, 7, 6], [10, 9, 8, 10, 8], [8, 11, 6, 5, 4], [7, 6, 5, 'C4', 'T2']] };

// a canoa de um tronco só. Em cada carga, o número diz quanto ela pesa; a soma dos dois lados precisa ser igual
export const canoa6 = {
  lugar: 'Na beira do rio.',
  tronco: { pede: 'A chuva derrubou três árvores. Qual delas vira canoa?', lista: [['Tronco torto', 'Torto e fino: ninguém cabe dentro, e a canoa anda em círculos.'], ['Tronco reto', 'Reto, grosso e sem rachaduras. Esse mesmo!'], ['Tronco rachado', 'Está rachado: a canoa se encheria de água.']], certo: 1 },
  escavar: { nome: 'Fogo e raspador: {n} de 2', botao: 'Raspar', espere: 'O fogo está queimando a madeira. Esperem o verde.', cedo: 'Ainda está dura. Esperem mais um pouco.', tarde: 'Queimou demais! Molhem a borda e esperem de novo.', raspe: 'Agora! Raspem o carvão.', outra: 'Mais fogo! Mas cuidado: o casco não pode ficar fino demais.', pronto: 'O tronco virou canoa!' },
  peso: { pede: 'A canoa está torta! Toquem em uma carga para ela mudar de lado.', cargas: { pote: ['Água', 3], graos: ['Grãos', 2], lenha: ['Lenha', 2], peixe: ['Peixe', 1] }, comeco: { pote: -1, graos: -1, lenha: 1, peixe: 1 }, conta: 'Esquerda {a}, direita {b}', certo: 'Equilíbrio! São {n} pesos de cada lado.' },
  pintura: { tinta: 'O símbolo do povo vai na proa. Com que tinta?', tintas: ['Ocre vermelho', 'Ocre amarelo', 'Carvão'], faixa: 'E que faixa vai no casco?', faixas: ['Ondas', 'Pontas', 'Escamas'], botao: 'Usar esta' },
  empurrar: 'Empurrar', descoberta: 'Da mesma idade da nossa aldeia', depois: 'Fazer a canoa do povo', diario: 'A nossa canoa', conta: 'De um tronco só, escavado com fogo e raspador. Na proa, o símbolo do povo.'
};

// ---------- etapa 3: guardar e proteger
export const guardar = {
  objetivo: 'Corram até o celeiro', nota: 'O guarda precisa de ajuda', acao: 'Ajudar o guarda', medidor: 'Grão bom', nao: 'Isso protege de outra coisa. Rápido!', partes: { telhado: 'Telhado', pes: 'Vão embaixo', escada: 'Escada' },
  perigos: {
    chuva: { ver: 'A chuva está entrando! Onde arrumar?', parte: 'telhado', gesto: 'Cobrir com palha', certo: 'A água escorre pela palha e cai longe da parede.' },
    umidade: { ver: 'O chão está encharcado, e o grão pode mofar! Onde arrumar?', parte: 'pes', gesto: 'Tirar o barro', certo: 'O ar passa por baixo e seca o grão.' },
    ratos: { ver: 'Ratos! Por onde eles sobem?', parte: 'escada', gesto: 'Puxar a escada', certo: 'Sem a escada, eles não alcançam a porta.' }
  },
  depois: ['O grão está salvo! Mas a chuva grande ainda não passou. Falem com o ancião.'], diario: ['Três perigos, três respostas', 'O telhado inclinado joga a água longe. O vão embaixo deixa o ar passar. Sem a escada, os ratos não alcançam a porta.']
};
export const obra = {
  varzea: { pede: 'Onde vamos erguer o dique?', certa: 1, gesto: 'Erguer o dique', nome: 'dique', diario: 'O dique fica entre a parte que alaga e as casas. A cheia ainda deixa lama fértil na parte baixa.',
    lugares: [['Beira do rio', 'O rio bateu com toda a força e rompeu o dique!'], ['Antes das casas', 'A cheia parou no dique. E ainda deixou lama fértil na parte baixa!'], ['Atrás das casas', 'A água chegou primeiro às casas. O dique ficou do lado errado!']], fim: 'Lidar com o rio não é vencer a água: é dar lugar a ela.' },
  encosta: { pede: 'A água desce o morro e leva a terra. Onde vamos erguer as muretas?', certa: 2, gesto: 'Erguer as muretas', nome: 'mureta', diario: 'As muretas ficam acima das casas, atravessadas na descida. A água perde a pressa e entra na terra.',
    lugares: [['Abaixo das casas', 'A água passou pelas casas antes de chegar às pedras!'], ['Morro abaixo', 'Virou um corredor: a água desceu ainda mais depressa!'], ['Acima das casas', 'A água perdeu a pressa e entrou na terra. O solo ficou no lugar!']], fim: 'No alto, as raízes da mata também seguraram a terra.' },
  chove: 'Vem a chuva grande…', outro: 'Escolham outro lugar.'
};
export const vigia = { titulo: 'O posto de vigia', guia: 'Arrastem o posto pelo mapa. A parte clara é o que ele vê à noite.', conta: '{n} de {t} pontos do caminho', falta: 'As casas e as árvores tapam a vista. Arrastem mais.', ruim: { casa: 'Aqui já existe uma construção.', brejo: 'Aqui alaga. O posto afundaria.', caminho: 'Aqui passa o caminho. Ponham o posto ao lado.', arvore: 'Aqui há uma árvore ou uma pedra.' }, pronto: 'Daqui dá para ver quase todo o caminho!', botao: 'Erguer o posto', teclas: 'Mapa à noite. Arrastem o posto ou usem as setas.' };
export const noite = {
  ver: 'Luzes no caminho! Quem será? O que fazemos?', certa: 'tocha',
  gestos: { apagar: ['Apagar o fogo', 'Ficou tudo escuro. Eles se perderam, e nós continuamos sem saber quem são.'], gritar: ['Gritar e assustar', 'Eles recuaram. E se forem amigos? Um susto pode virar uma briga de gerações.'], tocha: ['Erguer a tocha', 'Uma luz para quem chega. Eles estão vindo!'] },
  visita: ['Obrigada! Vimos a luz de longe. Estávamos perdidos desde a chuva.', 'Quando o povo de vocês passar pelo litoral, também vai achar uma tocha acesa.']
};

// ---------- etapa 4: o portal e as paradas
export const portal = { pede: 'Puxem as três bolinhas: largura, altura e profundidade.', eixos: { x: 'Largura', y: 'Altura', z: 'Profundidade' }, medida: '{m} m', testar: 'Testar o portal',
  ruim: { x: ['Está estreito! Duas pessoas não passam lado a lado.', 'Está largo demais: a viga entorta no meio.'], y: ['Está baixo! Quem é alto bate a cabeça.', 'Está alto demais: ninguém alcança para amarrar a viga.'], z: ['Está fino! O vento derruba.', 'Está fundo demais: parece um túnel.'] }, certo: 'Firme! No computador, um modelo em 3D é uma lista de medidas. Mudou o número, mudou a forma.',
  material: { pede: 'De que ele é feito? No 3D, a imagem que cobre a forma se chama textura.', opcoes: { madeira: 'Madeira', pedra: 'Pedra', barro: 'Barro' }, botao: 'Usar este' } };
export const paradas6 = {
  acampamento: { nome: 'O acampamento', semana: 'Jornada 2', texto: 'O começo: abrigos leves e fogo no centro.', longo: 'Vivíamos sem morada fixa, colhendo, pescando e mudando de lugar conforme a chuva e a seca.', autoria: 'Cena, foto e legendas' },
  mapa: { nome: 'A rota', semana: 'Jornada 3', texto: 'De onde viemos e por onde passamos.', longo: 'Cada parada do mapa conta por que chegamos, o que encontramos e por que partimos.', autoria: 'Rota e legendas' },
  planta: { nome: 'A planta', semana: 'Jornadas 4 e 5', texto: 'A aldeia vista de cima.', longo: 'Cada coisa está em um lugar por um motivo: a água, as casas, a roça e os ofícios.', autoria: 'Planta, legenda e ofícios' },
  dossie: { nome: 'Como vivemos', semana: 'Jornada 5', texto: 'Quem decide, quem produz e quem ensina.', longo: 'O infográfico resume os combinados do povo. Pergunte se faria igual.', autoria: 'Dossiê e infográfico' }
};
export const montagem = { pede: ['O que o povo viveu primeiro?', 'E depois do acampamento?', 'Depois da viagem, o que veio?', 'Falta contar como vivemos.'], errou: 'Isso veio depois. O que o povo viveu antes?', certo: 'A visita agora tem começo, meio e fim.' };
export const boasVindas = { titulo: 'O que a placa do portal vai dizer?', nota: 'Uma frase curta, para ler de longe. Não usem nomes de vocês.', botao: 'Gravar na placa', modelo: 'Boas-vindas! Aqui vive…' };

// ---------- etapa 5: o teste com a visitante
export const teste = {
  comeca: 'No acampamento, a visitante começa a andar.', segue: 'Ela segue até a entrada da aldeia.', objetivo: 'Acompanhem a visitante', nota: 'Só observem: {n} de 2', acao: 'Ver por que ela parou', parou: 'Por que ela parou?', perto: 'Cheguem perto dela', aviso: 'Ela parou. Vão até ela.',
  letra: { pensa: 'Quanta letrinha… Eu não consigo ler.', pede: 'Puxem a bolinha até ela conseguir ler.', alca: 'Letra', ruim: 'Ainda está miúda para mim.', certo: 'Agora eu leio daqui!', saber: 'Letra grande e texto curto. Isso ajuda quem enxerga pouco e também quem tem pressa.' },
  rampa: { pensa: 'Que degrau alto! Como eu subo com o meu cajado?', pede: 'Puxem a rampa até ela conseguir subir.', alca: 'Sobe 1, anda {n}', ruim: 'Ainda é uma ladeira. Eu escorrego!', certo: 'Subi sem ajuda!', saber: 'A rampa serve a quem usa cajado ou cadeira de rodas e a quem carrega cestos. Isso é acessibilidade.' },
  deNovo: ['O lugar mudou. Ela vai tentar outra vez, desde o começo. Agora, com o filho, que não enxerga.'], chegou: ['Chegamos sem ajuda! Vi o acampamento, a rota, a planta e o jeito de vocês viverem.'],
  filho: ['Eu não enxergo. A rampa me trouxe até aqui, mas as paradas têm imagens. Me contam o que há na planta?'], ouviu: ['Agora eu sei como é a aldeia de vocês! Quem não enxerga também quer visitar.']
};
// a descrição da planta para quem não enxerga: o filho pergunta, a dupla acha na planta, e a resposta vira uma frase
export const descrever = {
  sobre: 'Uma imagem também se conta com palavras', nao: 'Isso é outra coisa. Procurem de novo.', nota: 'Em sites e aplicativos, a imagem contada com palavras se chama texto alternativo.', botao: 'Continuar',
  perguntas: { casa: 'Onde ficam as casas?', agua: 'E a água, fica longe?', roca: 'E as roças?' },
  frases: { planta: 'Planta da aldeia, vista de cima.', casa: '{casas} casas ficam perto da área coletiva.', agua: { varzea: 'O rio corre {agua} das casas.', encosta: 'A nascente fica {agua} das casas.' }, roca: 'As roças ficam {roca} da área coletiva.' },
  numeros: ['Nenhuma', 'Uma', 'Duas', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito'],
  // as outras três paradas já vêm com a descrição pronta
  outras: { acampamento: 'Foto do acampamento: abrigos de galhos e palha em volta de uma fogueira.', mapa: 'Mapa-múndi com uma linha que sai do leste da África e passa por {rota}.', dossie: 'Cinco desenhos em roda: quem decide, quem produz, como se reparte, como se ensina e como se convive.' }
};
export const capas = { titulo: 'Qual imagem convida a entrar?', guia: 'Escolham a capa do guia do visitante.', botao: 'Usar esta capa', trocar: 'Trocar a capa', fotos: { chegada: 'A chegada', alto: 'Do alto', fogo: 'Em volta do fogo' } };
export const perguntaFinal6 = {
  pergunta: 'Para que serve uma civilização virtual?', opcoes: ['Para provar que o nosso povo é melhor do que os outros', 'Para que outras pessoas visitem, entendam e façam perguntas', 'Para guardar tudo sem ninguém ver'], certa: 1,
  dica: 'Pensem na senhora do litoral. O que ela levou daqui?', explicacao: 'Quem visita aprende, compara e até discorda. É assim que o conhecimento cresce.'
};

// ---------- o que a dupla descobriu em cada etapa, para o Diário
export const saberes6 = [
  ['Anacronismo', 'É uma coisa fora do seu tempo. A lâmpada e a roda de carro surgiram muito depois da nossa aldeia. O milho já existia, mas do outro lado do oceano. Já o espelho de obsidiana era daqui: parecer moderno não é ser moderno.'],
  ['Ler o relevo', 'A linha reta nem sempre é a melhor: um bom caminho desvia do brejo, da ladeira forte e das pedras. E a técnica muda o uso da paisagem: com a canoa, o rio deixou de ser barreira e virou caminho.'],
  ['Proteger é entender o lugar', 'Cada proteção responde a um perigo: a chuva, a umidade, os ratos, a cheia. Conversar com quem chega também protege.'],
  ['O computador guarda números', 'Um modelo em 3D é uma lista de medidas, e cada letra é um número. A fonte é o desenho que a letra ganha.'],
  ['Um lugar para todos', 'Letra grande, rampa e imagem contada com palavras são acessibilidade: o lugar se adapta às pessoas, e não o contrário.']
];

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
    achado: 'O número é o mesmo, e só o desenho mudou. Isso é uma fonte. Vocês criaram uma!'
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
export const agora6 = 'Agora, na sala: passem o aparelho para outra dupla no modo visita e observem onde ela para. Mostrem o guia do visitante aos professores.';
