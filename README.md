# Minha Civilização

Jogo educativo em 3D, em primeira pessoa, para o 6º ano. Integra História, Geografia e Inclusão Digital. Cada jornada corresponde a uma semana do projeto e tem cinco etapas. Esta versão traz as duas primeiras.

**Jornada 1, Origem.** São três missões, uma por disciplina; o Olhar atento, em que uma luz guia a dupla por sete detalhes do lugar; e a noite do mito, que encerra a jornada. O ancião é o guardião do conhecimento: é ele quem faz as perguntas, dá pistas e entrega uma conta do colar a cada acerto. O produto final é a ficha de identidade do povo.

**Jornada 2, Nomadismo.** A ideia central é a de paisagem em Milton Santos: olhar as formas é só o começo; o olhar geográfico procura compreender como e por que elas foram construídas.

1. Ler as marcas: diante de uma fogueira antiga, de um caminho batido e de um monte de conchas, a dupla passa por três passos (ver, como, por quê). Depois, interpreta uma construção antiga, uma estrada e um bairro.
2. Viver do que a terra dá: coleta, pesca, rastros e fogo.
3. Seca e chuva: a paisagem muda diante do jogador, e a dupla monta o quadro de recursos das duas estações.
4. O acampamento virtual: a dupla deixa a mão na pedra, monta a cena, escolhe e escreve legendas e recebe uma foto que pode ser salva.
5. As marcas que ficam: o grupo parte, e a dupla escolhe que marca deixar para o futuro.

Os produtos finais são o acampamento virtual com legendas e o quadro das estações.

O jogo abre a primeira jornada que ainda não terminou. Para abrir uma delas direto, use `#1` ou `#2` no fim do endereço ou o botão Jornadas. O nome, o símbolo, os pontos e os selos da Jornada 1 passam para a 2; sem eles, a Jornada 2 também funciona.

O progresso fica salvo só no navegador do aparelho. O jogo não pede nome de estudante e não envia dados.

## Editar textos e perguntas

Todos os textos, perguntas e cartas ficam em `js/conteudo.js` (Jornada 1 e lista das jornadas) e `js/conteudo2.js` (Jornada 2). Não é preciso mexer nos outros arquivos. Cada pergunta tem uma `dica`, que é a pista do ancião, e uma `explicacao`, que aparece depois da resposta.

## Abrir no computador

O navegador não abre o jogo com dois cliques no `index.html`. Na pasta do projeto, rode o comando abaixo e acesse `http://localhost:8000`.

```bash
python3 -m http.server 8000
```

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `js/conteudo.js` | Jornada 1: falas, perguntas, mito, regiões e cartas; selos do projeto |
| `js/conteudo2.js` | Jornada 2: falas, marcas, paisagens, perguntas, quadro, legendas e cartas |
| `js/principal.js`, `js/qual.js`, `js/inicio.js` | Escolha da jornada e tela inicial |
| `js/motor.js` | Base comum: câmera, movimento, conversas e perguntas do ancião |
| `js/jornada1.js`, `js/jornada2.js` | Roteiro de cada jornada |
| `js/mundo.js` | Terreno, céu, rio, plantas e animais |
| `js/figuras.js` | Corpo, rosto, roupas e expressões das pessoas |
| `js/texturas.js` | Texturas de terra, palha, couro, pedra e folhas, geradas por código |
| `js/gente.js` | Acampamento, fogueira, objetos para observar, pedra, escavação e abrigo |
| `js/parada.js` | Lugar da Jornada 2: marcas, colheita, objetos da cena e o que fica no chão |
| `js/escavacao.js` | Minijogo do fóssil |
| `js/oficios.js` | Minijogos da pesca, do fogo e da mão na pedra |
| `js/paisagens.js` | Desenhos das paisagens e dos rastros |
| `js/paineis2.js` | Quadro das estações, foto com legendas e diário da Jornada 2 |
| `js/simbolo.js` | Mensagem em pixels e criação do símbolo |
| `js/mapa-africa.js` | Contornos do mapa (Natural Earth, domínio público) |
| `js/controles.js` | Toque, teclado e mouse |
| `js/interface.js` | Conversas e painéis |
| `js/som.js` | Sons, todos gerados por código |

O 3D usa Three.js 0.188.0 (licença MIT, em `vendor/`). As fontes são Bricolage Grotesque e Source Sans 3 (licença OFL).
