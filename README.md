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
- Solicitação explícita de permissão para acessar a localização.
- Acompanhamento da posição do dispositivo via `watchPosition`.
- Marcador visual do jogador e centralização automática no mapa.
- Rótulos, nomes de ruas e ícones de pontos de interesse removidos do mapa base.
- Interface adaptada para celular e desktop.

## Créditos do mapa

O mapa utiliza o estilo Positron do [OpenFreeMap](https://openfreemap.org/), com dados do OpenMapTiles e OpenStreetMap. Os créditos são exibidos no próprio mapa. O estilo é vetorial e permite ocultar as camadas de rótulos e ícones sem remover ruas, construções, parques ou cursos d'água.

A localização é processada no navegador e não é enviada a um servidor nesta versão.