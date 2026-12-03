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

- Mapa de ruas em tela cheia com OpenStreetMap.
- Solicitação explícita de permissão para acessar a localização.
- Acompanhamento da posição do dispositivo via `watchPosition`.
- Marcador visual do jogador e centralização automática no mapa.
- Interface adaptada para celular e desktop.

## Créditos do mapa

Os dados cartográficos são fornecidos por © OpenStreetMap contributors. Consulte a [política de uso dos tiles](https://operations.osmfoundation.org/policies/tiles/) antes de publicar ou aumentar o tráfego da aplicação.

A localização é processada no navegador e não é enviada a um servidor nesta versão.