# Recheio de Fofura

A confeitaria da Eliz: jogo de confeitaria em uma cozinha de maquete. Para jogar, abra `jogar.html` com dois cliques. Funciona sem internet e o jogo se salva sozinho no navegador.

## Como se joga

- **Fazer doces**: escolha bolo, cupcakes, torta ou docinhos e siga os passos na bancada. Dá para clicar na própria bancada também. Nada queima e nada dá errado.
- **Enfeitar**: escolha o enfeite e toque no doce. "Em volta" repete o enfeite 4, 6, 8 ou 12 vezes. Em cupcakes e docinhos, "Igual em todos" copia para os outros. Arrastar fora do doce gira o prato.
- **Camadas**: depois do forno, o bolo pode ter de 1 a 5 andares, com 2 a 5 camadas cada um. Toque em uma camada e escolha a massa e o recheio; "Mudar" vale para a camada, o andar ou o bolo todo. Na cobertura, "Cobrir" troca um andar de cada vez. "Bolo pelado" e "Escorrendo" deixam as camadas à mostra.
- **Festas**: os enfeites têm abas de aniversário, casamento, chá de bebê, Natal, Páscoa, festa junina e formatura. Encomenda de festa só vale com pelo menos um enfeite daquela festa.
- **Bisnaga**: na hora de enfeitar, escolha o bico (pitanga, liso, concha ou folha) e a cor, aperte e arraste no doce. Um toque só faz uma gotinha. Aceita "Em volta" e "Igual em todos".
- **Louça**: cada doce suja três peças, que se empilham na pia. Com seis, é preciso lavar antes do próximo doce. Esfregue com a esponja até sair tudo; cada peça limpa rende 5 moedas.
- **Receitas**: o livro mostra as 26 receitas, com ingredientes e modo de fazer, e guarda as 12 últimas criações. Dá para começar qualquer uma por ele.
- **Doce pronto**: vai para a vitrine, para quem encomendou, ou enfeita a cozinha.
- **Encomendas**: ficam à esquerda, sem prazo. Clicar em uma já abre a receita certa.
- **Decorar**: escolha a peça e toque onde ela vai ficar. Coisas pequenas ficam em cima de móveis e prateleiras. Mover um móvel leva junto o que está em cima. R ou a roda do mouse gira, Shift ao colocar deixa outra igual na mão, Ctrl+Z desfaz. Devolver uma peça dá todas as moedas de volta.
- **Piso e paredes**: pisos, papéis de parede, barrados e o aumento da cozinha (três vezes).
- **Câmera**: arrastar gira, a roda aproxima, o botão direito anda. No celular, um dedo gira e dois aproximam.
- **Menu**: aparência da Eliz, "Tudo liberado" (decorar sem gastar), musiquinha e qualidade da imagem.

## Para mexer

- `node montar.mjs` refaz o `jogar.html`. `node ferramentas/icone.mjs` refaz o ícone e `python ferramentas/letras.py`, o contorno das letras do título.
- Peças: `js/itens.js`. Doces e enfeites: `js/doces.js`. Passos da bancada e bisnaga: `js/oficina.js`. Enfeites de festa: `js/festa.js`. Louça: `js/louca.js`. Livro de receitas: `js/livro.js`. Sala, pisos e papéis: `js/sala.js`. Pessoas: `js/gente.js`. Abertura: `js/abertura.js`. Desenhos dos menus: `js/glace.js`, com as regras em `docs/IDENTIDADE.md`. O resto está em `js/main.js`.
- `node ver.mjs fotos testes/ARQUIVO.mjs [bonita|media|leve] [intel]` joga no Chrome e fotografa. Testes: `jogar`, `decorar`, `salvar`, `cheia`, `celular`, `folha`, `leve`, `bisnaga`, `louca`, `livro`, `antigo`, `inspecao`, `festa`, `temas`, `pedidofesta`, `festacel`, `abertura`, `filme`, `cara`, `fpsab`. `node testes/itens.mjs`, `doces.mjs`, `soltas.mjs` e `nan.mjs` conferem os modelos sem abrir o jogo.

## De onde veio cada coisa

- A lente de maquete (`Lente`, em `js/luz.js`) foi adaptada do Paiol, do Game Studio 42, AGPL-3.0. Por isso este jogo usa a mesma licença. O Paiol não foi alterado.
- `js/util.js`, `montar.mjs` e `ver.mjs` partem dos arquivos do Mata Fechada.
- three.js (MIT). Letras Bagel Fat One e Figtree (OFL).
- Peças, doces, personagens, desenhos e sons foram feitos aqui, por código.
