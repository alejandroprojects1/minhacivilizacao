# Minha Civilização

Jogo educativo em 3D, em primeira pessoa, para o 6º ano. Integra História, Geografia e Inclusão Digital. Esta versão traz a Jornada 1, Origem, que corresponde à semana 1 do projeto. Ela tem cinco etapas: três missões, uma por disciplina; o Olhar atento, em que uma luz guia a dupla por sete detalhes do lugar; e a noite do mito, que encerra a jornada. O ancião é o guardião do conhecimento: é ele quem faz as perguntas, dá pistas e entrega uma conta do colar a cada acerto. O produto final é a ficha de identidade do povo.

O progresso fica salvo só no navegador do aparelho. O jogo não pede nome de estudante e não envia dados.

## Editar textos e perguntas

Todos os textos, perguntas e cartas ficam em `js/conteudo.js`. Não é preciso mexer nos outros arquivos. Cada pergunta tem uma `dica`, que é a pista do ancião, e uma `explicacao`, que aparece depois da resposta.

## Abrir no computador

O navegador não abre o jogo com dois cliques no `index.html`. Na pasta do projeto, rode o comando abaixo e acesse `http://localhost:8000`.

```bash
python3 -m http.server 8000
```

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `js/conteudo.js` | Falas, perguntas, mito, regiões, selos e cartas |
| `js/principal.js` | Roteiro, câmera e construção |
| `js/mundo.js` | Terreno, céu, rio, plantas e animais |
| `js/figuras.js` | Corpo, rosto, roupas e expressões das pessoas |
| `js/texturas.js` | Texturas de terra, palha, couro, pedra e folhas, geradas por código |
| `js/gente.js` | Acampamento, fogueira, objetos para observar, pedra, escavação e abrigo |
| `js/escavacao.js` | Minijogo do fóssil |
| `js/simbolo.js` | Mensagem em pixels e criação do símbolo |
| `js/mapa-africa.js` | Contornos do mapa (Natural Earth, domínio público) |
| `js/controles.js` | Toque, teclado e mouse |
| `js/interface.js` | Conversas e painéis |
| `js/som.js` | Sons, todos gerados por código |

O 3D usa Three.js 0.188.0 (licença MIT, em `vendor/`). As fontes são Bricolage Grotesque e Source Sans 3 (licença OFL).
