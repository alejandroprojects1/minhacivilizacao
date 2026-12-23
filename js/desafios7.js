// AS SEIS CARTAS DE DESAFIO DA JORNADA 7
// Os professores podem editar os textos sem mexer no resto do código. As cartas são as mesmas do projeto impresso.
//
// Em cada carta:
//   sinais    três coisas para observar; em "tipo", 0 quer dizer causa, e 1 quer dizer consequência
//   causas    cinco frases: três explicam o desafio (true) e duas não explicam (false)
//   saidas    o que cada pessoa defende. Nenhuma é a certa: toda saída ajuda em alguma coisa e custa alguma coisa
//   constroi  as duas construções que a saída pede (os nomes estão em "pecas7", no fim do arquivo)
//   prop      o desenho em 3D de cada sinal ou marca (não mudar)

export const desafios = {
  seca: {
    nome: 'A grande seca', texto: 'O rio baixou e a colheita se perdeu. Os depósitos têm alimento para poucos meses.', conversa: 'Racionar, migrar, trocar ou construir? Quem decide?', carta: 'gordura',
    cena: ['O sol voltou todos os dias. A chuva, não.', 'A água baixou, e a lama rachou.', 'A colheita se perdeu.'],
    anciao: ['A água baixou, e a colheita se perdeu. Há alimento para poucos meses.', 'Já vi povos inteiros mudarem de vida por causa da chuva.'],
    sinais: [
      { prop: 'leito', nome: 'A lama rachada', ver: 'A lama rachou onde antes havia água. Há muitas luas não chove na serra.', tipo: 0, explica: 'Sem chuva na serra, a água baixa aqui. O que acontece longe chega até a aldeia.' },
      { prop: 'tocos', nome: 'A mata cortada', ver: 'Aqui havia árvores. Sem raízes nem sombra, a terra perde a água depressa.', tipo: 0, explica: 'A mata foi cortada antes da seca. Sem ela, a terra guarda menos água.' },
      { prop: 'vazios', nome: 'Os cestos vazios', ver: 'Os cestos estão no fundo. O que sobrou alimenta o povo por poucos meses.', tipo: 1, explica: 'Primeiro faltou a chuva. Depois, a colheita. Só então os cestos ficaram vazios.' }
    ],
    causas: { titulo: 'O que explica a seca na aldeia?', itens: [['Faltou chuva na serra, de onde vem a água', true], ['O povo cortou a mata, que guardava umidade', true], ['A aldeia cresceu e gasta mais água', true], ['Os cestos do celeiro ficaram vazios', false, 'Os cestos se esvaziaram depois. Isto é uma consequência.'], ['As cabras beberam toda a água', false, 'As cabras bebem pouco perto do que a natureza traz e leva.']] },
    curta: 'Faltaram chuva e mata',
    afetados: { pergunta: 'Quem foi mais afetado pela seca?', opcoes: [['As crianças e os idosos', 'precisam de comida e de água todos os dias e aguentam menos tempo sem elas'], ['Quem planta', 'perdeu o trabalho de um ano inteiro'], ['Quem busca a água', 'anda cada vez mais longe, com o pote pesado']] },
    perdas: { roca: 'A colheita se perdeu.', agua: 'A água baixou.' }, atingido: 'Onde a seca bateu primeiro? Toquem nos lugares atingidos.',
    lugar: { pergunta: 'Por que a seca atingiu primeiro estes lugares?', opcoes: ['Porque ficam mais perto do sol', 'Porque dependem da água que vem de longe', 'Porque foram mal desenhados na planta'], certa: 1, dica: 'De onde vem a água da aldeia?', explicacao: 'Um lugar depende de outros lugares. A chuva que não cai na serra faz falta aqui embaixo.' },
    saidas: {
      racionar: {
        nome: 'Racionar a comida', curto: 'racionar a comida até a próxima chuva', quem: 'Caçador', defesa: ['Eu defendo racionar. Cada pessoa come um pouco menos, e a comida dura mais.', 'Ninguém precisa sair daqui.'],
        duvida: { pergunta: 'O que o povo arrisca se racionar?', opcoes: ['A comida acabar mais depressa', 'Algumas pessoas esconderem comida, por medo', 'O rio baixar ainda mais'], certa: 1, dica: 'Pensem em como as pessoas ficam quando a comida é pouca.', explicacao: 'Quando falta, cresce a desconfiança. Racionar só funciona se todos souberem quanto há e quanto cada um recebe.' },
        ganho: 'a comida dura até a próxima chuva', custo: 'todos comem pouco, e alguém precisa controlar a conta',
        cuidado: [['Crianças, idosos e doentes comem primeiro.', 'Quem mais precisava não ficou para trás.'], ['A conta do celeiro fica à vista de todos.', 'Como todos viam a conta, ninguém desconfiou de ninguém.']],
        constroi: ['silo', 'horta'], esperada: 'O segundo celeiro guarda alimento para um ano inteiro. Houve outra seca, e o povo não passou fome.', inesperada: { prop: 'placas', texto: 'De tanto contar medidas, o povo passou a fazer marcas no barro. Hoje, as crianças aprendem a registrar.' }, fio: ['O povo aprendeu a guardar', 'Nasceu um jeito de registrar']
      },
      migrar: {
        nome: 'Migrar por uma estação', curto: 'levar uma parte do povo e as cabras rio acima até a chuva voltar', quem: 'Jovem', defesa: ['Eu defendo partir. Um grupo leva as cabras para onde ainda há pasto.', 'Quando a chuva voltar, nós voltamos também.'],
        duvida: { pergunta: 'O que o povo arrisca se uma parte migrar?', opcoes: ['As cabras encontrarem pasto', 'A aldeia gastar menos comida', 'As famílias se separarem em uma viagem longa'], certa: 2, dica: 'Duas opções são vantagens. Qual delas é um problema?', explicacao: 'Partir alivia a aldeia, mas separa pessoas. Quem viaja se cansa, e quem fica trabalha mais.' },
        ganho: 'as cabras acham pasto, e a aldeia gasta menos comida', custo: 'as famílias se separam, e a viagem cansa',
        cuidado: [['Ninguém viaja só.', 'Quem partiu em grupo voltou em grupo.'], ['Quem fica cuida dos idosos e das crianças pequenas.', 'Ninguém ficou sem cuidado, nem na aldeia nem no caminho.']],
        constroi: ['pouso', 'tanque'], esperada: 'Em todo ano seco, um grupo sobe com as cabras e volta com a chuva. O pouso recebe quem chega cansado.', inesperada: { prop: 'plantas', texto: 'Quem viajou trouxe sementes que ninguém conhecia. Hoje, plantas novas crescem aqui.' }, fio: ['Um grupo parte e volta com a chuva', 'Chegaram sementes novas']
      },
      trocar: {
        nome: 'Trocar com outros povos', curto: 'trocar potes e tecidos por alimento de outros povos', quem: 'Mulher do litoral', defesa: ['No litoral choveu. Meu povo tem grão e peixe seco.', 'Troquem conosco: vocês fazem potes e tecidos muito bons.'],
        duvida: { pergunta: 'O que o povo arrisca se depender da troca?', opcoes: ['O outro povo pedir caro, porque a fome tem pressa', 'Chegar comida de longe', 'Conhecer pessoas novas'], certa: 0, dica: 'Quem tem mais força em uma troca: quem precisa muito ou quem tem de sobra?', explicacao: 'A troca aproxima povos, mas quem depende de uma única ajuda fica sem escolha.' },
        ganho: 'chega comida de onde choveu', custo: 'dependemos de outro povo, que pode pedir caro',
        cuidado: [['O preço é combinado antes da entrega.', 'Com o preço combinado, não houve briga nas trocas.'], ['Trocar com mais de um povo.', 'Quando um povo não pôde ajudar, outro pôde.']],
        constroi: ['pouso', 'silo'], esperada: 'Os caminhos vivem cheios. Quando falta grão aqui, ele chega de longe.', inesperada: { prop: 'musica', texto: 'Com as trocas, vieram palavras e músicas. As crianças já cantam em duas línguas.' }, fio: ['As trocas trouxeram alimento', 'Vieram línguas e músicas']
      },
      construir: {
        nome: 'Construir uma reserva', curto: 'construir uma reserva de água e plantar árvores', quem: 'Mãe', defesa: ['Eu trabalho com barro e sei: barro bem batido segura água.', 'Vamos construir uma reserva e plantar árvores. A próxima seca vai nos achar preparados.'],
        duvida: { pergunta: 'O que o povo arrisca se construir agora?', opcoes: ['Guardar a água da chuva', 'Fazer um trabalho pesado com pouca comida', 'Ter sombra perto da roça'], certa: 1, dica: 'Quando a obra fica pronta? E o que o povo come até lá?', explicacao: 'Obras ajudam no futuro, mas cobram trabalho hoje. É preciso pensar no agora e no depois.' },
        ganho: 'a próxima seca encontra o povo preparado', custo: 'dá muito trabalho agora e só ajuda depois',
        cuidado: [['Quem trabalha na obra recebe uma parte a mais de comida.', 'Bem alimentado, o mutirão terminou a obra a tempo.'], ['As famílias se revezam no trabalho.', 'Com o revezamento, ninguém trabalhou além da conta.']],
        constroi: ['tanque', 'arvores'], esperada: 'A reserva guarda a água da chuva. A seca seguinte foi bem menos dura.', inesperada: { prop: 'abelhas', texto: 'As árvores trouxeram pássaros e abelhas. Agora, há mel na aldeia.' }, fio: ['Há água guardada', 'As árvores trouxeram abelhas']
      }
    }
  },
  cheia: {
    nome: 'A cheia', texto: 'A água subiu durante a noite e levou casas e plantações da parte baixa.', conversa: 'Reconstruir no mesmo lugar ou mudar a aldeia? O que a cheia deixou de bom?', carta: 'marajo',
    cena: ['Choveu na serra por muitos dias.', 'À noite, a água subiu. Foi a maior cheia de todas.', 'De manhã, a parte baixa da aldeia não estava mais lá.'],
    anciao: ['Todos saíram a tempo. Mas a água levou casas e plantações.', 'Foi a maior cheia de que me lembro. Ela passou por cima de tudo o que havíamos construído.'],
    sinais: [
      { prop: 'tocos', nome: 'A mata cortada', ver: 'Aqui havia árvores. Sem elas, a chuva não entra na terra: corre toda de uma vez.', tipo: 0, explica: 'A mata foi cortada antes da cheia. Sem raízes para segurar a água, ela desceu mais depressa.' },
      { prop: 'ruina', nome: 'A casa desfeita', ver: 'A água bateu aqui durante a noite. A parede de barro se desfez.', tipo: 1, explica: 'Primeiro a água subiu. Depois, a parede caiu.' },
      { prop: 'lama', nome: 'O barro escuro', ver: 'A água foi embora e deixou um barro escuro. Nele, já nascem folhas novas.', tipo: 1, explica: 'Uma consequência também pode ser boa. Esse barro alimenta as plantas.' }
    ],
    causas: { titulo: 'O que explica tanta perda?', itens: [['Choveu na serra por muitos dias', true], ['Sem a mata, a água desceu mais depressa', true], ['O povo construiu e plantou perto da água', true], ['A parede da casa se desfez', false, 'A parede caiu depois que a água subiu. Isto é uma consequência.'], ['O povo fez barulho na última festa', false, 'Barulho não muda a chuva nem o caminho da água.']] },
    curta: 'Choveu muito, e faltou mata',
    afetados: { pergunta: 'Quem foi mais afetado pela cheia?', opcoes: [['Quem morava na parte baixa', 'perdeu a casa e tudo o que havia nela'], ['Quem planta', 'viu a roça ir embora em uma noite'], ['As crianças e os idosos', 'têm mais dificuldade para sair depressa']] },
    perdas: { casa: 'A água levou esta casa.', roca: 'A água levou a plantação.', agua: 'A água transbordou aqui.', olaria: 'A água entrou na olaria.' }, atingido: 'Onde a água chegou? Toquem nos lugares atingidos.',
    lugar: { pergunta: 'Por que a cheia atingiu estes lugares, e não outros?', opcoes: ['Porque são os maiores', 'Porque foram construídos primeiro', 'Porque ficam mais baixos ou mais perto da água'], certa: 2, dica: 'Olhem onde eles estão na planta. Para onde a água corre?', explicacao: 'A água ocupa as partes baixas. Uma planta bem lida mostra o risco antes que ele aconteça.' },
    saidas: {
      lugar: {
        nome: 'Reconstruir no mesmo lugar', curto: 'reconstruir no mesmo lugar, com casas sobre estacas', quem: 'Mãe', defesa: ['Este lugar me dá água, barro e peixe. Eu quero ficar.', 'Vamos erguer as casas sobre estacas. A água passa por baixo.'],
        duvida: { pergunta: 'O que o povo arrisca se reconstruir no mesmo lugar?', opcoes: ['A água voltar ainda mais alta', 'Ficar perto da roça', 'Ter barro para os potes'], certa: 0, dica: 'Duas opções são vantagens. Qual delas é um perigo?', explicacao: 'As estacas ajudam, mas nenhuma casa é alta para sempre. Quem fica precisa vigiar a água.' },
        ganho: 'o povo continua perto da água, do barro e da roça', custo: 'a água vai voltar, e as estacas gastam muita madeira',
        cuidado: [['Alguém vigia a água em noites de chuva.', 'O aviso chegou a tempo em todas as cheias.'], ['As sementes ficam guardadas na parte alta.', 'Mesmo quando a água subiu, as sementes ficaram secas.']],
        constroi: ['palafita', 'palafita'], esperada: 'A água voltou duas vezes e passou por baixo das casas.', inesperada: { prop: 'cestos', texto: 'À sombra, debaixo das casas, o povo montou uma oficina de cestos. É o lugar mais fresco da aldeia.' }, fio: ['A água passa por baixo das casas', 'Nasceu uma oficina na sombra']
      },
      alto: {
        nome: 'Mudar para o alto', curto: 'mudar as casas para a parte alta', quem: 'Mulher do grupo', defesa: ['Eu não quero acordar com água na porta outra vez.', 'Vamos morar na parte alta. A terra lá é firme.'],
        duvida: { pergunta: 'O que o povo perde se mudar para o alto?', opcoes: ['A vista do vale', 'O tempo: a água e a roça ficam mais longe', 'O perigo da cheia'], certa: 1, dica: 'Pensem em quem carrega água todos os dias.', explicacao: 'Todo lugar tem vantagens e problemas. Mais segurança pode custar mais caminhada.' },
        ganho: 'as casas ficam a salvo da água', custo: 'todos andam mais até a água e a roça',
        cuidado: [['As famílias se revezam para buscar água.', 'O peso da água não ficou sempre com as mesmas pessoas.'], ['O caminho até a água é cuidado por todos.', 'O caminho limpo facilitou a vida de quem carrega peso.']],
        constroi: ['casa', 'casa'], esperada: 'A água subiu outras vezes. Ninguém mais perdeu a casa.', inesperada: { prop: 'descanso', texto: 'O caminho até a água virou ponto de conversa. Ali se combinam festas e casamentos.' }, fio: ['As casas ficaram a salvo', 'O caminho virou lugar de encontro']
      },
      dividir: {
        nome: 'Morar no alto e plantar no barro', curto: 'morar na parte alta e plantar no barro que a cheia deixou', quem: 'Caçador', defesa: ['Viram o barro que a água deixou? Nunca vi terra tão boa.', 'Eu defendo morar no alto e plantar embaixo.'],
        duvida: { pergunta: 'O que o povo arrisca se plantar na parte baixa?', opcoes: ['A água levar a colheita, se subir na hora errada', 'A terra ficar mais fértil', 'As casas ficarem secas'], certa: 0, dica: 'Quando é que a água sobe? E se for antes da colheita?', explicacao: 'O barro da cheia alimenta a roça. Mas quem planta ali precisa conhecer bem o tempo da água.' },
        ganho: 'a roça aproveita o barro, e as casas ficam secas', custo: 'a colheita se perde, se a água subir na hora errada',
        cuidado: [['A colheita acaba antes da época das chuvas.', 'Colher cedo salvou o alimento mais de uma vez.'], ['Uma parte das sementes nunca vai para a roça baixa.', 'Quando a água levou uma roça, havia sementes para recomeçar.']],
        constroi: ['casa', 'horta'], esperada: 'O barro da cheia renova a terra. A colheita quase dobrou.', inesperada: { prop: 'regua', texto: 'Para saber a hora de plantar, o povo passou a marcar a altura da água em uma estaca. As marcas viraram um calendário.' }, fio: ['A colheita cresceu', 'Nasceu um calendário da água']
      }
    }
  },
  recem: {
    nome: 'Os recém-chegados', texto: 'Um grupo com outra língua e outras técnicas pede permissão para viver no território.', conversa: 'Como se comunicar? O que cada povo pode ensinar ao outro?', carta: 'danubio',
    cena: ['Ao entardecer, surgiram luzes no caminho.', 'Era um grupo inteiro: famílias, cestos, cansaço.', 'Falavam uma língua que ninguém daqui conhecia.'],
    anciao: ['Eles não falam como nós. Mas mostraram as mãos vazias, e todo mundo entende esse gesto.', 'Pedem permissão para viver no território. Lembre-se: nós também já fomos recém-chegados.'],
    sinais: [
      { prop: 'desenho', nome: 'O desenho no chão', ver: 'Alguém do grupo desenhou com um graveto: um rio sem água e muitos pés andando.', tipo: 0, explica: 'A água faltou na terra deles. Por isso o grupo partiu.' },
      { prop: 'fila', nome: 'Os potes na fonte', ver: 'Há potes de dois jeitos perto da água. Agora, quem vem buscar água espera a vez.', tipo: 1, explica: 'O grupo chegou, e mais gente passou a usar a mesma água.' },
      { prop: 'tecnica', nome: 'O cesto que segura água', ver: 'Uma criança do outro povo trança um cesto tão fechado que ele segura água. As crianças daqui já aprenderam.', tipo: 1, explica: 'Quem chega traz saberes. Uma consequência também pode ser boa.' }
    ],
    causas: { titulo: 'O que explica a chegada do grupo?', itens: [['A água faltou na terra deles', true], ['Existem caminhos que ligam os dois lugares', true], ['Aqui há água, roça e trocas', true], ['Agora há espera na fonte', false, 'A espera começou depois que eles chegaram. Isto é uma consequência.'], ['Eles não gostam de trabalhar', false, 'Nenhum sinal mostra isso. Quem julga sem conhecer cria preconceito.']] },
    curta: 'Faltou água na terra deles',
    afetados: { pergunta: 'Quem foi mais afetado por esta mudança?', opcoes: [['Quem chegou', 'deixou a própria terra e ainda não sabe se pode ficar'], ['Quem busca água na fonte', 'agora divide a mesma água com mais gente'], ['As crianças dos dois povos', 'são as primeiras a brincar juntas e a aprender as duas línguas']] },
    perdas: { agua: 'Mais gente busca água aqui.', praca: 'Mais gente se reúne aqui.', celeiro: 'O alimento precisa chegar para mais gente.' }, atingido: 'Que lugares vão receber mais gente? Toquem neles.',
    lugar: { pergunta: 'O que estes lugares têm em comum?', opcoes: ['São os mais antigos da aldeia', 'São os que ficam mais longe', 'São de uso de todos'], certa: 2, dica: 'Quem usa a fonte, a praça e o celeiro?', explicacao: 'Quando a população cresce, os lugares de todos são os primeiros a sentir. Por isso, precisam de novos combinados.' },
    saidas: {
      juntos: {
        nome: 'Viver na mesma aldeia', curto: 'acolher o grupo na mesma aldeia', quem: 'Mulher do grupo', defesa: ['Aprendi a tecer com gente de fora. Eu defendo viver juntos.', 'Uma casa nova aqui, um lugar de encontro ali, e viramos um povo maior.'],
        duvida: { pergunta: 'O que pode dar errado se todos viverem juntos?', opcoes: ['Aprender técnicas novas', 'Costumes diferentes gerarem brigas', 'Ter mais gente para trabalhar'], certa: 1, dica: 'Duas opções são vantagens. Qual delas pede cuidado?', explicacao: 'Conviver não é ser igual. Quando os costumes são diferentes, é preciso conversar e combinar.' },
        ganho: 'os dois povos aprendem um com o outro todos os dias', custo: 'costumes diferentes podem gerar brigas',
        cuidado: [['Toda decisão tem gente dos dois povos.', 'Como todos decidiam, todos cumpriam os combinados.'], ['As crianças aprendem as duas línguas.', 'As crianças viraram as melhores tradutoras da aldeia.']],
        constroi: ['casa', 'encontro'], esperada: 'No lugar de encontro, os dois povos decidem juntos. Quem vê de fora já não sabe quem chegou depois.', inesperada: { prop: 'potes', texto: 'Os potes misturam os desenhos dos dois povos. Ninguém combinou: foi acontecendo.' }, fio: ['Dois povos decidem juntos', 'Nasceu um desenho novo nos potes']
      },
      vizinhos: {
        nome: 'Ser vizinhos', curto: 'dividir o território, com uma aldeia ao lado da outra', quem: 'Jovem', defesa: ['Eles têm o jeito deles, e nós temos o nosso.', 'Podem viver ao lado, com casa e roça próprias. Assim, ninguém precisa deixar de ser quem é.'],
        duvida: { pergunta: 'O que pode dar errado entre vizinhos?', opcoes: ['Cada povo manter a sua festa', 'Um povo ajudar o outro na colheita', 'Os dois disputarem a mesma água e a mesma mata'], certa: 2, dica: 'O que os dois povos vão usar ao mesmo tempo?', explicacao: 'O território é um só. Se dois povos usam a mesma água e a mesma mata, precisam combinar juntos.' },
        ganho: 'cada povo mantém o seu jeito e tem ajuda por perto', custo: 'os dois usam a mesma água e a mesma mata',
        cuidado: [['Os dois povos combinam os dias de usar a fonte.', 'Com dias combinados, a água deu para todos.'], ['Os limites são marcados pelos dois povos juntos.', 'Como marcaram juntos, ninguém moveu as pedras.']],
        constroi: ['novos', 'horta'], esperada: 'As duas aldeias se ajudam na colheita e nos anos ruins.', inesperada: { prop: 'descanso', texto: 'De tanto ir e vir, abriu-se um caminho entre as aldeias. Hoje, muitas famílias têm parentes dos dois lados.' }, fio: ['Duas aldeias se ajudam', 'Surgiram famílias dos dois povos']
      },
      estacao: {
        nome: 'Ficar por uma estação', curto: 'receber o grupo por uma estação e conversar de novo depois', quem: 'Caçador', defesa: ['Eu conto o que há no celeiro. Dá para receber todos até a próxima colheita.', 'Depois, conversamos de novo. É cedo para decidir para sempre.'],
        duvida: { pergunta: 'O que esta saída pode custar?', opcoes: ['Conhecer melhor o outro povo', 'Quem chegou viver sem saber se poderá ficar', 'Ter tempo para pensar'], certa: 1, dica: 'Pensem do lado de quem chegou.', explicacao: 'Para quem está de fora, esperar é prudente. Para quem chegou, a espera dá medo. Olhar pelos dois lados ajuda a decidir.' },
        ganho: 'dá tempo de se conhecer antes de decidir', custo: 'quem chegou vive sem saber se poderá ficar',
        cuidado: [['O dia da nova conversa já fica marcado.', 'A conversa aconteceu no dia certo, e a confiança cresceu.'], ['Até lá, água e comida são garantidas a todos.', 'Ninguém passou necessidade durante a espera.']],
        constroi: ['pouso', 'silo'], esperada: 'No fim da estação, os povos conversaram de novo. Uma parte ficou. Outra seguiu viagem, como amiga.', inesperada: { prop: 'cestos', texto: 'Quem partiu deixou um jeito de trançar cestos. Eles são leves, e hoje todos usam.' }, fio: ['Uma parte ficou, outra partiu', 'O jeito de trançar ficou']
      }
    }
  },
  doenca: {
    nome: 'A doença', texto: 'Muitas pessoas adoeceram ao mesmo tempo, depois que a aldeia cresceu.', conversa: 'O que pode ter causado? Que cuidados e normas precisam mudar?', carta: 'multidao',
    cena: ['A aldeia cresceu. Mais casas, mais cabras, mais restos.', 'Em uma semana, muita gente caiu de cama.', 'As portas ficaram fechadas. A roda ficou vazia.'],
    anciao: ['Muita gente adoeceu ao mesmo tempo. Alguns ainda não se levantam.', 'Quando éramos poucos e andávamos, isso não acontecia assim. O que mudou?'],
    sinais: [
      { prop: 'cabras', nome: 'As cabras na água', ver: 'As cabras bebem e sujam a mesma água que enche os potes.', tipo: 0, explica: 'A água suja leva a doença para muitas casas ao mesmo tempo.' },
      { prop: 'lixo', nome: 'Os restos entre as casas', ver: 'Restos de comida se juntam aqui. Há moscas por toda parte.', tipo: 0, explica: 'O lixo atrai moscas, e elas pousam na comida. A aldeia cresceu, e o lixo também.' },
      { prop: 'forno', nome: 'O forno apagado', ver: 'Hoje não há potes no forno. Quem ajudava na olaria está de cama.', tipo: 1, explica: 'Primeiro as pessoas adoeceram. Depois, o trabalho parou.' }
    ],
    causas: { titulo: 'O que explica tanta gente doente?', itens: [['Os animais sujam a água de beber', true], ['O lixo se junta perto das casas', true], ['Muita gente vive em pouco espaço', true], ['O forno da olaria apagou', false, 'O forno apagou depois que as pessoas adoeceram. Isto é uma consequência.'], ['A culpa é de quem veio de fora', false, 'Culpar alguém não explica nada. Os sinais estão na água e no lixo.']] },
    curta: 'Água suja, lixo e aldeia cheia',
    afetados: { pergunta: 'Quem foi mais afetado pela doença?', opcoes: [['As crianças e os idosos', 'têm um corpo que resiste menos'], ['Quem cuida dos doentes', 'dorme pouco e também pode adoecer'], ['Quem vive perto do lixo e do curral', 'fica mais perto do que causa a doença']] },
    perdas: { agua: 'A água está suja.', curral: 'O curral suja a terra e a água em volta.', olaria: 'A olaria parou.' }, atingido: 'Que lugares fazem parte do problema? Toquem neles.',
    lugar: { pergunta: 'O que estes lugares mostram?', opcoes: ['Que o lugar onde se vive influencia a saúde', 'Que os animais devem ir embora', 'Que a aldeia nunca deveria ter crescido'], certa: 0, dica: 'De onde vem a água que todos bebem?', explicacao: 'Água limpa, lixo longe e espaço entre as casas protegem todo mundo. Saúde também é uma questão de território.' },
    saidas: {
      cuidar: {
        nome: 'Cuidar dos doentes', curto: 'cuidar dos doentes em uma casa só para isso', quem: 'Mãe', defesa: ['Primeiro, as pessoas. Quem está de cama precisa de água, comida e descanso.', 'Vamos fazer uma casa de cuidados e plantar ervas que aliviam.'],
        duvida: { pergunta: 'O que esta saída pode custar?', opcoes: ['Quem cuida também adoecer', 'Os doentes descansarem', 'O povo conhecer melhor as plantas'], certa: 0, dica: 'Pensem em quem passa o dia ao lado dos doentes.', explicacao: 'Cuidar é trabalho, e tem risco. Além disso, a água continua suja: tratar os doentes não acaba com a causa.' },
        ganho: 'quem adoeceu recebe água, comida e descanso', custo: 'quem cuida pode adoecer, e a causa continua lá',
        cuidado: [['Quem cuida lava as mãos antes e depois.', 'Com as mãos limpas, menos gente que cuidava adoeceu.'], ['As pessoas se revezam no cuidado.', 'O cuidado virou tarefa de todos, e não só de algumas pessoas.']],
        constroi: ['cura', 'ervas'], esperada: 'Quem adoece tem para onde ir. A maioria se recupera em poucos dias.', inesperada: { prop: 'ervas', texto: 'Quem cuidava aprendeu muito e passou a ensinar. Hoje, vem gente de longe aprender sobre plantas.' }, fio: ['Os doentes têm cuidado', 'A aldeia virou lugar de aprender']
      },
      limpar: {
        nome: 'Limpar a água e a aldeia', curto: 'proteger a água e levar o lixo para longe', quem: 'Jovem', defesa: ['Eu segui o caminho da água. As cabras bebem onde enchemos os potes!', 'Vamos separar a água de beber e levar os restos para longe.'],
        duvida: { pergunta: 'Qual é a parte difícil desta saída?', opcoes: ['A água ficar limpa', 'As moscas irem embora', 'Mudar um costume de todos, todos os dias'], certa: 2, dica: 'O que acontece se só metade do povo cumprir?', explicacao: 'Uma obra se faz em poucos dias. Um costume novo depende de cada pessoa, todos os dias.' },
        ganho: 'ataca a causa: a água suja e o lixo', custo: 'só funciona se todos mudarem de costume',
        cuidado: [['Nenhum animal chega perto da água de beber.', 'Vinte anos depois, a água continua limpa.'], ['Cada família leva o próprio lixo até a fossa.', 'Ninguém precisou recolher o lixo dos outros.']],
        constroi: ['fossa', 'tanque'], esperada: 'A água ficou limpa, e as moscas sumiram. O povo adoece bem menos.', inesperada: { prop: 'plantas', texto: 'Ao lado da fossa antiga, as plantas cresceram muito. O povo descobriu que restos viram adubo.' }, fio: ['O povo adoece menos', 'Os restos viraram adubo']
      },
      espalhar: {
        nome: 'Afastar as casas', curto: 'construir casas mais afastadas umas das outras', quem: 'Homem da montanha', defesa: ['Na montanha, as casas ficam longe umas das outras. Lá, quando alguém adoece, os outros não adoecem juntos.', 'Eu defendo espalhar a aldeia.'],
        duvida: { pergunta: 'O que o povo perde se afastar as casas?', opcoes: ['O barulho', 'A ajuda rápida de quem mora ao lado', 'A doença'], certa: 1, dica: 'Para que serve ter vizinhos por perto?', explicacao: 'Mais espaço dificulta a doença, mas também a convivência. E gasta mais terra.' },
        ganho: 'a doença passa menos de uma casa para outra', custo: 'as famílias ficam mais sozinhas, e a aldeia ocupa mais terra',
        cuidado: [['O povo inteiro se reúne a cada lua cheia.', 'A lua cheia virou o dia mais esperado do mês.'], ['Fumaça escura quer dizer: precisamos de ajuda.', 'Sempre que houve fumaça escura, alguém chegou depressa.']],
        constroi: ['casa', 'casa'], esperada: 'A doença voltou uma vez, mas ficou em poucas casas.', inesperada: { prop: 'musica', texto: 'Cada grupo de casas criou a sua música. A aldeia, que era uma só, agora tem bairros.' }, fio: ['A doença se espalha menos', 'A aldeia ganhou bairros']
      }
    }
  },
  excedente: {
    nome: 'O excedente', texto: 'A colheita foi a maior da história. Sobra alimento pela primeira vez.', conversa: 'Guardar, repartir ou trocar? A quem pertence o que sobra?', carta: 'qullqa',
    cena: ['A chuva veio na hora certa.', 'As espigas pesaram até tocar o chão.', 'Pela primeira vez, sobrou.'],
    anciao: ['Nunca houve uma colheita assim. Sobra alimento, e isso parece só alegria.', 'Mas repare nas conversas. A quem pertence o que sobra?'],
    sinais: [
      { prop: 'espigas', nome: 'As espigas escolhidas', ver: 'Aqui estão as maiores espigas. Há anos, o povo guarda as melhores sementes para plantar.', tipo: 0, explica: 'A colheita grande começou muito antes, com a escolha das sementes.' },
      { prop: 'sobra', nome: 'Os cestos do lado de fora', ver: 'O celeiro está cheio. Há grão do lado de fora, e os ratos já descobriram.', tipo: 1, explica: 'Colheu-se mais do que cabia. O excedente também traz problemas.' },
      { prop: 'vizinhas', nome: 'Duas portas', ver: 'Em uma porta, há cestos até o alto. Na porta vizinha, nenhum.', tipo: 1, explica: 'Quando sobra, pode sobrar mais para uns do que para outros. É a desigualdade.' }
    ],
    causas: { titulo: 'O que explica tanta comida?', itens: [['A chuva veio na hora certa', true], ['O povo guardou as melhores sementes', true], ['Muita gente trabalhou na roça', true], ['O celeiro ficou sem espaço', false, 'O espaço faltou depois da colheita. Isto é uma consequência.'], ['Uma família é melhor do que as outras', false, 'A colheita veio do trabalho de muitos e da chuva, que não é de ninguém.']] },
    curta: 'Chuva certa e boas sementes',
    afetados: { pergunta: 'Quem foi mais afetado por esta mudança?', opcoes: [['As famílias com poucos cestos', 'veem a sobra ao lado e continuam com pouco'], ['Quem guarda o celeiro', 'precisa dizer quem recebe e escuta todas as reclamações'], ['Quem plantou e colheu', 'trabalhou muito e quer participar da decisão']] },
    perdas: { roca: 'A roça produziu mais do que nunca.', celeiro: 'O celeiro não tem mais espaço.' }, atingido: 'Que lugares mudaram com a grande colheita? Toquem neles.',
    lugar: { pergunta: 'O que o território precisa ter quando sobra alimento?', opcoes: ['Menos gente', 'Lugares para guardar, repartir ou trocar', 'Roças menores'], certa: 1, dica: 'Para onde vai o grão depois da colheita?', explicacao: 'Quando a produção muda, o espaço muda junto. Depósitos, cozinhas e caminhos mostram o que um povo faz com o que sobra.' },
    saidas: {
      guardar: {
        nome: 'Guardar para o futuro', curto: 'guardar o que sobra para os anos ruins', quem: 'Caçador', defesa: ['Já vi este celeiro vazio. Eu defendo guardar.', 'Dois celeiros novos, bem separados. Se um pegar fogo, o outro fica.'],
        duvida: { pergunta: 'O que o povo arrisca se guardar tudo?', opcoes: ['Ter comida em um ano ruim', 'Quem controla o celeiro ganhar poder sobre os outros', 'Gastar menos sementes'], certa: 1, dica: 'Quem fica com a chave? E se essa pessoa disser não?', explicacao: 'Quem controla o alimento tem poder. Em muitos povos, a desigualdade cresceu ao redor dos depósitos.' },
        ganho: 'um ano ruim não vai trazer fome', custo: 'quem controla o celeiro ganha poder sobre os outros',
        cuidado: [['Duas pessoas conferem o celeiro juntas.', 'Com duas pessoas na conta, ninguém escondeu grão.'], ['Quem guarda o celeiro muda a cada colheita.', 'Como o cargo muda, ninguém virou dono do celeiro.']],
        constroi: ['silo', 'silo'], esperada: 'Veio um ano quase sem chuva. O grão guardado alimentou o povo inteiro.', inesperada: { prop: 'placas', texto: 'Para lembrar o que entra e o que sai, o povo criou marcas no barro. Quem sabe ler as marcas ganhou importância.' }, fio: ['O grão guardado venceu a fome', 'Nasceu um jeito de registrar']
      },
      repartir: {
        nome: 'Repartir entre todos', curto: 'repartir o que sobra entre todas as famílias', quem: 'Mulher do grupo', defesa: ['Todos plantaram. A chuva caiu para todos. Eu defendo repartir.', 'Uma cozinha coletiva, uma grande refeição, e ninguém fica de fora.'],
        duvida: { pergunta: 'O que o povo arrisca se repartir tudo agora?', opcoes: ['Ninguém passar aperto', 'As famílias comerem juntas', 'Faltar reserva em um ano ruim'], certa: 2, dica: 'E se a próxima colheita for pequena?', explicacao: 'Repartir aproxima as pessoas e diminui a desigualdade. Mas o que se come hoje não alimenta amanhã.' },
        ganho: 'ninguém passa aperto, e o povo fica mais unido', custo: 'a reserva acaba, e um ano ruim pode trazer fome',
        cuidado: [['Uma parte é guardada antes da divisão.', 'A parte guardada salvou o povo em um ano fraco.'], ['Família com mais gente recebe mais.', 'A divisão pelo número de pessoas evitou muita briga.']],
        constroi: ['cozinha', 'encontro'], esperada: 'Depois de cada colheita, o povo cozinha e come junto. Ninguém fica de fora.', inesperada: { prop: 'musica', texto: 'A refeição virou festa, e a festa ficou famosa. Vem gente de longe, e alguns acabam ficando.' }, fio: ['O povo come junto', 'A festa atraiu gente nova']
      },
      trocar: {
        nome: 'Trocar com outros povos', curto: 'trocar o que sobra por coisas de outros lugares', quem: 'Homem da montanha', defesa: ['Na montanha, falta grão e sobra pedra boa.', 'Troquem o que sobra. Assim, ninguém fica com grão estragando.'],
        duvida: { pergunta: 'O que o povo arrisca se trocar o que sobra?', opcoes: ['Conhecer outros lugares', 'Receber sal e pedra', 'Só algumas famílias ficarem com o ganho'], certa: 2, dica: 'Quem faz a troca? Quem fica com o que chega?', explicacao: 'O comércio traz coisas novas, mas o ganho nem sempre chega a todos. Depende do que o povo combina.' },
        ganho: 'o que sobra vira sal, pedra e ferramenta', custo: 'o ganho pode ficar só com algumas famílias',
        cuidado: [['Uma parte de cada troca vai para todos.', 'A parte de todos pagou obras que ajudam a aldeia inteira.'], ['As trocas são feitas à vista de todos.', 'Com as trocas à vista, foi mais fácil cobrar justiça.']],
        constroi: ['pouso', 'silo'], esperada: 'As trocas cresceram. Sal, pedra e ferramentas chegam a toda a aldeia.', inesperada: { prop: 'riqueza', texto: 'Algumas casas têm muito mais do que as outras. A riqueza cresceu, mas não igual para todos.' }, fio: ['As trocas cresceram', 'Algumas casas ficaram mais ricas']
      }
    }
  },
  solo: {
    nome: 'O solo cansado', texto: 'Depois de muitos plantios no mesmo lugar, a terra produz cada vez menos.', conversa: 'Que técnicas podem recuperar o solo? O que muda na paisagem?', carta: 'esterco',
    cena: ['Um ano, outro ano, sempre o mesmo trigo.', 'As espigas foram ficando menores.', 'A terra, que era escura, ficou clara e dura.'],
    anciao: ['Ninguém percebeu em um dia. A terra foi se cansando aos poucos.', 'Uma mudança lenta também é um desafio. É até mais difícil de enxergar.'],
    sinais: [
      { prop: 'cansada', nome: 'O mesmo trigo de sempre', ver: 'Trigo, ano após ano, no mesmo lugar. As espigas estão pequenas e falhadas.', tipo: 0, explica: 'Cada planta tira da terra um tipo de alimento. Sempre a mesma planta, sempre o mesmo gasto.' },
      { prop: 'sulco', nome: 'O sulco da chuva', ver: 'A chuva abriu um sulco e levou a terra escura. Não há plantas para segurar o chão.', tipo: 0, explica: 'A camada escura é a mais fértil. Sem raízes, a água leva essa terra embora: é a erosão.' },
      { prop: 'sementes', nome: 'O pote de sementes', ver: 'As sementes do próximo plantio estão indo para a panela.', tipo: 1, explica: 'A colheita diminuiu, e a fome obrigou o povo a comer as sementes.' }
    ],
    causas: { titulo: 'O que explica o cansaço da terra?', itens: [['O mesmo trigo foi plantado no mesmo lugar', true], ['A terra não teve tempo de descansar', true], ['A chuva levou a camada escura', true], ['O povo está comendo as sementes', false, 'Isso começou depois que a colheita diminuiu. É uma consequência.'], ['As enxadas ficaram velhas', false, 'A ferramenta ajuda no trabalho, mas não muda a força da terra.']] },
    curta: 'O mesmo trigo, sem descanso',
    afetados: { pergunta: 'Quem foi mais afetado por esta mudança?', opcoes: [['Quem planta', 'trabalha igual e colhe cada vez menos'], ['As crianças', 'comem menos hoje e podem herdar uma terra cansada'], ['Quem faz trocas', 'tem menos grão para trocar por sal e pedra']] },
    perdas: { roca: 'A terra daqui se cansou.' }, atingido: 'Onde a terra se cansou? Toquem nos lugares atingidos.',
    lugar: { pergunta: 'Por que o solo se cansou justamente aqui?', opcoes: ['Porque é usado todos os anos para plantar', 'Porque há casas em cima dele', 'Porque fica longe do ancião'], certa: 0, dica: 'O que estes quadrados têm que os outros não têm?', explicacao: 'O uso do lugar deixa marcas. O mesmo trabalho que alimenta o povo pode gastar a terra.' },
    saidas: {
      rodizio: {
        nome: 'Deixar a terra descansar', curto: 'plantar em rodízio, para a terra descansar', quem: 'Mulher do grupo', defesa: ['Eu também me canso quando faço sempre a mesma coisa.', 'Vamos abrir duas roças novas e plantar em rodízio. Enquanto uma produz, outra descansa.'],
        duvida: { pergunta: 'O que esta saída pode custar?', opcoes: ['A terra recuperar a força', 'O povo precisar de mais terra e derrubar mata', 'As espigas ficarem maiores'], certa: 1, dica: 'De onde sai o espaço para as roças novas?', explicacao: 'O rodízio recupera a terra, mas ocupa mais lugar. Se a mata for derrubada, outro problema começa.' },
        ganho: 'a terra descansa e volta a produzir', custo: 'o povo precisa de mais espaço para plantar',
        cuidado: [['Nenhuma árvore é cortada para abrir roça.', 'A mata continua de pé e protege a água.'], ['Uma pedra pintada marca a roça que descansa.', 'Com a pedra à vista, ninguém plantou na hora errada.']],
        constroi: ['horta', 'horta'], esperada: 'As roças se revezam. A terra voltou a dar espigas grandes.', inesperada: { prop: 'cabrasnaroca', texto: 'O povo solta as cabras na roça que descansa. Elas comem as sobras e deixam esterco: a terra agradece.' }, fio: ['A terra voltou a produzir', 'As cabras adubam a roça']
      },
      adubar: {
        nome: 'Devolver força à terra', curto: 'adubar a terra com esterco e plantar lentilha', quem: 'Mãe', defesa: ['Onde as cabras dormem, o mato cresce mais forte. Já repararam?', 'Vamos levar o esterco para a roça e plantar lentilha, que ajuda a terra.'],
        duvida: { pergunta: 'O que o povo arrisca com o adubo?', opcoes: ['A terra ficar fofa', 'As plantas crescerem', 'O esterco sujar a água, se ficar perto dela'], certa: 2, dica: 'Para onde a chuva pode levar o esterco?', explicacao: 'A mesma coisa pode ajudar em um lugar e estragar outro. Adubo é bom na roça, e perigoso na fonte.' },
        ganho: 'esterco e lentilha devolvem força à terra', custo: 'é trabalho pesado, e o esterco pode sujar a água',
        cuidado: [['O adubo fica longe da água.', 'A roça melhorou, e a água continuou limpa.'], ['O monte de adubo fica coberto com palha.', 'Coberto, o adubo não foi levado pela chuva.']],
        constroi: ['composto', 'lentilha'], esperada: 'A terra ficou escura e fofa outra vez. A colheita voltou.', inesperada: { prop: 'panela', texto: 'A lentilha foi plantada para ajudar a terra. Virou o prato preferido da aldeia.' }, fio: ['A terra ficou escura de novo', 'A comida do povo mudou']
      },
      arvores: {
        nome: 'Plantar árvores na roça', curto: 'misturar árvores com a roça', quem: 'Jovem', defesa: ['Na mata, ninguém aduba, e tudo cresce. As folhas caem e viram terra.', 'Vamos plantar árvores junto da roça. As raízes seguram o chão.'],
        duvida: { pergunta: 'O que esta saída pode custar?', opcoes: ['Esperar anos até as árvores crescerem', 'Ter sombra e frutas', 'As raízes segurarem a terra'], certa: 0, dica: 'Quanto tempo uma muda leva para virar árvore?', explicacao: 'Quem planta uma árvore pensa em quem ainda vai nascer. Mas o povo também precisa comer neste ano.' },
        ganho: 'as raízes seguram a terra, e as folhas a alimentam', custo: 'as árvores demoram anos e ocupam lugar do trigo',
        cuidado: [['Cada criança que nasce ganha uma muda para cuidar.', 'As árvores têm a idade das pessoas que cuidam delas.'], ['As mudas ficam cercadas até crescerem.', 'As cabras não comeram nenhuma muda cercada.']],
        constroi: ['arvores', 'composto'], esperada: 'As árvores cresceram junto da roça. A chuva já não leva a terra.', inesperada: { prop: 'abelhas', texto: 'Os pássaros voltaram, e as abelhas também. Agora, há frutas e mel.' }, fio: ['As raízes seguram a terra', 'Voltaram pássaros e abelhas']
      }
    }
  }
};
export const ordemDesafios = ['seca', 'cheia', 'recem', 'doenca', 'excedente', 'solo'];

// ---------- as construções novas: onde cabem, o que dizer na conferência e os três passos do mutirão
export const pecas7 = {
  silo: { nome: 'Celeiro novo', curto: 'em chão seco e perto da área coletiva', confere: ['O celeiro novo está em chão seco e perto de todos.', 'O celeiro novo está em lugar úmido ou longe da área coletiva.'], passos: ['fincar os pés', 'erguer as paredes', 'cobrir com palha'] },
  horta: { nome: 'Roça nova', curto: 'perto da água e longe das cabras', confere: ['A roça nova tem água por perto, e as cabras estão longe.', 'A roça nova está longe da água ou perto demais das cabras.'], passos: ['abrir a terra', 'semear', 'regar'] },
  pouso: { nome: 'Pouso dos caminhos', curto: 'na borda da aldeia', confere: ['O pouso fica na borda, por onde chega quem viaja.', 'O pouso está dentro da aldeia ou em lugar de risco. Quem viaja chega pela borda.'], passos: ['fincar os esteios', 'amarrar a cobertura', 'arrumar os bancos'] },
  tanque: { nome: 'Reserva de água', curto: 'perto da roça', confere: ['A reserva fica perto de onde a água é usada.', 'A reserva está longe da roça.'], passos: ['cavar', 'forrar com pedra e barro', 'encher'] },
  arvores: { nome: 'Mata nova', curto: 'perto da roça', confere: ['As árvores ficam perto da roça e protegem a terra.', 'As árvores estão longe da roça que precisam proteger.'], passos: ['abrir as covas', 'plantar as mudas', 'cercar as mudas'] },
  palafita: { nome: 'Casa sobre estacas', curto: 'na parte onde a água chega', confere: ['A água pode passar por baixo da casa.', 'Aqui a água não chega. Em chão seco, as estacas gastam madeira à toa.'], passos: ['fincar as estacas', 'montar o piso', 'erguer as paredes'] },
  casa: { nome: 'Casa nova', curto: 'fora do risco e perto da área coletiva', confere: ['A casa nova está segura e perto de todos.', 'A casa nova está em lugar de risco ou longe da área coletiva.'], passos: ['empilhar os tijolos', 'erguer as paredes', 'cobrir com palha'] },
  novos: { nome: 'Casa dos vizinhos', curto: 'na borda, com água por perto', confere: ['A casa dos vizinhos tem espaço próprio e água por perto.', 'A casa dos vizinhos precisa ficar na borda, sem risco e com água por perto.'], passos: ['fincar os esteios', 'trançar as paredes', 'cobrir com palha'] },
  encontro: { nome: 'Lugar de encontro', curto: 'perto da área coletiva', confere: ['O lugar de encontro fica perto de todos.', 'O lugar de encontro está longe da área coletiva.'], passos: ['fincar os postes', 'estender o pano', 'arrumar os bancos'] },
  cura: { nome: 'Casa de cuidados', curto: 'um pouco afastada das outras casas', confere: ['A casa de cuidados é calma e fica afastada das outras.', 'A casa de cuidados está colada em outra casa, longe demais ou em lugar de risco.'], passos: ['bater o chão', 'erguer as paredes', 'preparar as camas'] },
  ervas: { nome: 'Canteiro de ervas', curto: 'perto da água', confere: ['As ervas têm água por perto.', 'As ervas estão longe da água.'], passos: ['afofar a terra', 'plantar as ervas', 'regar'] },
  fossa: { nome: 'Fossa do lixo', curto: 'longe da água e das casas', confere: ['A fossa fica longe da água e das casas.', 'A fossa está perto demais da água ou das casas.'], passos: ['cavar', 'juntar os restos', 'cobrir com terra'] },
  cozinha: { nome: 'Cozinha coletiva', curto: 'perto da área coletiva', confere: ['A cozinha fica perto de onde o povo se reúne.', 'A cozinha está longe da área coletiva.'], passos: ['montar o forno', 'cobrir com palha', 'arrumar os potes'] },
  composto: { nome: 'Monte de adubo', curto: 'perto do curral e longe da água', confere: ['O adubo fica perto das cabras e longe da água.', 'O adubo está perto da água ou longe do curral.'], passos: ['juntar o esterco', 'misturar folhas e restos', 'cobrir com palha'] },
  lentilha: { nome: 'Roça de lentilha', curto: 'perto da roça cansada', confere: ['A lentilha cresce ao lado da roça e ajuda a terra.', 'A lentilha está longe da roça que precisa de ajuda.'], passos: ['abrir a terra', 'semear', 'regar'] }
};
// na doença, a reserva e as casas seguem outra regra
export const pecasDoenca = {
  tanque: { nome: 'Água de beber', curto: 'longe do curral e perto da área coletiva', confere: ['A água de beber fica longe das cabras e perto de todos.', 'A água de beber está perto do curral ou longe da área coletiva.'] },
  casa: { nome: 'Casa afastada', curto: 'fora do risco e longe das outras casas', confere: ['Há espaço entre as casas.', 'A casa está em lugar de risco ou colada em outra casa.'] }
};
// na cheia, a roça nova fica no barro que a água deixou
export const pecasCheia = {
  horta: { nome: 'Roça no barro novo', curto: 'onde a água chegou, no barro que a cheia deixou', confere: ['A roça nova aproveita o barro que a cheia deixou.', 'Aqui a cheia não chegou e não deixou barro novo.'] }
};
export const textoDaPeca = (carta, t) => ({ ...pecas7[t], ...(carta === 'doenca' ? pecasDoenca[t] : carta === 'cheia' ? pecasCheia[t] : null) });

// como dizer as duas construções em uma frase; quando são iguais, vale o plural
const EM_DOBRO = { palafita: 'duas casas sobre estacas', casa: 'duas casas novas', silo: 'dois celeiros novos', horta: 'duas roças novas' };
export const nomesDasPecas = (carta, [a, b]) => a === b ? (carta === 'doenca' && a === 'casa' ? 'duas casas afastadas' : EM_DOBRO[a]) : [a, b].map(t => { const n = textoDaPeca(carta, t).nome; return n[0].toLowerCase() + n.slice(1); }).join(' e ');

// ---------- três povos vizinhos, para visitar quando não há outra dupla por perto
export const vizinhos = [
  { povo: 'Povo da Garça', terra: 'varzea', governo: 'assembleia', carta: 'cheia', saida: 'lugar', cuidado: 0, afetado: 0, rota: ['arabia', 'india', 'sudeste', 'australia'], licao: 'Quem conhece o rio não briga com ele: aprende a hora de subir.', porque: 'Decidimos ficar porque a água nos dá peixe, barro e terra boa. Sabemos que ela volta, e por isso vigiamos o rio nas noites de chuva.', mudou: 'Agora, vivemos acima da água, e as crianças aprendem cedo a nadar e a ler o rio.', cor: 1 },
  { povo: 'Povo da Pedra Alta', terra: 'encosta', governo: 'conselho', carta: 'solo', saida: 'arvores', cuidado: 0, afetado: 1, rota: ['arabia', 'europa', 'siberia', 'beringia', 'norte', 'brasil'], licao: 'A terra de hoje é um empréstimo de quem ainda vai nascer.', porque: 'Escolhemos as árvores porque a chuva levava a nossa terra. Demora, mas quem ainda vai nascer precisa deste lugar.', mudou: 'Agora, cada pessoa tem uma árvore da sua idade, e ninguém corta sem perguntar.', cor: 2 },
  { povo: 'Povo do Sol Poente', terra: 'varzea', governo: 'lideranca', carta: 'excedente', saida: 'trocar', cuidado: 0, afetado: 0, rota: ['arabia', 'india', 'sudeste', 'china'], licao: 'Trocar traz riqueza e perguntas. É preciso conversar sobre as duas.', porque: 'Trocamos o que sobrou porque grão parado estraga. O lado ruim é que algumas famílias ficaram com mais, e ainda discutimos isso.', mudou: 'Agora, chegam pessoas de longe, e a nossa língua ganhou palavras novas.', cor: 3 }
];
