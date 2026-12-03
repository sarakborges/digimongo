# DigimonGO

Uma experiência web de exploração inspirada em jogos de mapa com GPS, usando React.

## Requisitos

- Node.js 20.19+ ou 22.12+
- Navegador com suporte à Geolocation API
- HTTPS para testar a localização em dispositivos reais (localhost também é considerado contexto seguro)

## Executar

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite. Em um celular, use a URL HTTPS publicada para permitir o acesso ao GPS.

## Pesquisa de referência

- [Sistema de mapa, alcance e spawns do Pokémon GO](docs/research/pokemon-go-spawn-system.md) — pesquisa técnica e decisões propostas para a futura camada de Digimon.

## O que existe nesta primeira versão

- Mapa vetorial em tela cheia com MapLibre GL e OpenFreeMap.
- Estilo visual do mapa inspirado no Mundo Digital: bairros índigo, edifícios violeta, parques esmeralda, água azul-cobalto, avenidas ciano, rodovias coral/laranja, infraestrutura âmbar e trilhos magenta.
- Solicitação de uma única posição GPS ao abrir o jogo; essa coordenada é somente o ponto inicial da sessão.
- Movimento do personagem controlado por joystick virtual, com suporte a toque e mouse.
- O personagem se move pelo mapa a uma velocidade máxima de 3 m/s, enquanto a câmera acompanha seu deslocamento e mantém o zoom 18.
- Mapa criado somente após a primeira coordenada GPS válida e exibido após o marcador do jogador ser adicionado.
- Rótulos, nomes de ruas e ícones de pontos de interesse removidos do mapa base.
- Interações manuais de arrastar, zoom e rotação do mapa desativadas.
- Círculo de alcance de 50 m acompanhando a posição virtual do personagem.
- Oito tokens de teste gerados aleatoriamente em uma área circular de 50 m ao redor do primeiro GPS válido, apenas no front-end.
- Tokens de Digimon renderizados como símbolos do MapLibre usando a imagem original `src/dorimon.webp` em resolução nativa, com proporção 2× no MapLibre e coordenadas alinhadas à projeção do mapa.
- Interface adaptada para celular e desktop.

## Créditos do mapa

O mapa utiliza o estilo Positron do [OpenFreeMap](https://openfreemap.org/), com dados do OpenMapTiles e OpenStreetMap. Os créditos são exibidos no próprio mapa. O estilo é vetorial e permite ocultar as camadas de rótulos e ícones sem remover ruas, construções, parques ou cursos d'água.

A localização e os tokens de teste são processados no navegador e não são enviados a um servidor nesta versão. Os tokens ficam fixos nas coordenadas geradas durante a sessão, distribuídos em uma área circular de até 50 m do primeiro GPS, e só aparecem enquanto estiverem dentro do raio atual de 50 m; atualizar a página gera um novo conjunto.