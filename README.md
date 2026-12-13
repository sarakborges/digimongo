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

## Documentação de gameplay

- [Fluxo de primeiro acesso e criação de perfil](docs/gameplay/onboarding.md) — tela de boas-vindas, escolha entre login/cadastro, autenticação por e-mail e senha e criação de perfil.
- [Sistema de spawn](docs/gameplay/spawn-system.md) — spawn points, pools, seleção ponderada, modificadores ambientais, ciclo de vida, nests e importação regional.
- [Encontro e captura de Digimons](docs/gameplay/digimon-capture.md) — minigame, movimentação, tempo limite, parâmetros por espécie e aquisição para a coleção.
- [Progressão do jogador e dos Digimons](docs/gameplay/digimon-progression.md) — XP, níveis individuais, atributos, IVs, cálculo de CP/HP, Codes, Power Up e Hyper Training futuro.
- [Menu, coleção e detalhes dos Digimons](docs/gameplay/digimon-collection.md) — navegação principal, grade de capturados, pesquisa, atributos da espécie e IVs na tela de detalhes.
- [Access Points](docs/gameplay/access-points.md) — presença, consulta, alcance, cooldown, recompensas e idempotência.
- [Catálogo de Digimons In-Training](docs/gameplay/digimon-catalog.md) — nomes japoneses, Fields, descrições de referência e balanceamento do catálogo.

## Documentação de arquitetura

- [Auditoria de arquitetura, reutilização e responsabilidades](docs/architecture/reusability-and-responsibility-audit.md) — descobertas, prioridades e plano de reimplementação do PR #48.
- [Localização de textos](docs/localization.md) — catálogos por idioma, uso de `getTexts` e formatação por localidade.
- [Paleta de cores](docs/color-palette.md) — cores-base compartilhadas entre interface e mapa.

## Pesquisa de referência

- [Sistema de mapa e spawns do Pokémon GO](docs/research/pokemon-go-spawn-system.md) — pesquisa técnica sobre distribuição, biomas, pools, eventos, alcance e nests.
- [Posicionamento de ginásios no Pokémon GO](docs/research/dungeon-placement.md) — referência S2 e regra adotada para gerar o dataset local de dungeons.
- [Níveis dos Pokémon e cálculo de CP no Pokémon GO](docs/research/pokemon-go-levels-and-cp.md) — progressão do Treinador, nível individual, CPM, fórmula de CP, IVs e possíveis referências para a progressão de Digimons.

## Dados locais

- `npm run generate:dungeons` gera `public/data/dungeons.geojson` a partir dos POIs e precisa ser executado após uma nova importação.

## Access Points e cache local

`VITE_ACCESS_POINTS_API_URL` aponta para o backend Digimongo e é necessária para sessões de jogador e consultas de spawns. Configure no arquivo `.env` com a origem do backend, sem acrescentar `/api` ao final. Exemplo: `http://localhost:3000`.

Quando a variável está configurada, o cliente:

- Consulta a versão global do banco uma vez ao iniciar o mapa.
- Invalida todas as células armazenadas no IndexedDB quando a versão muda.
- Busca Access Points em células S2 nível 17, mantendo também em cache células
  sem registros para não repetir consultas vazias.
- Persiste as células no IndexedDB e reutiliza os dados entre sessões.
- Não busca células ausentes enquanto a velocidade estimada do jogador exceder
  3 m/s; o mapa atualiza os pontos quando o jogador para ou reduz a velocidade.
- Renderiza e permite interagir somente com Access Points dentro de 80 m.

Sem `VITE_ACCESS_POINTS_API_URL`, os Access Points podem usar o GeoJSON local, mas a sessão do jogador e a consulta de spawns não funcionarão. A sincronização e a importação de Access Points e spawns são executadas pelo backend.

O backend deve permitir a origem do frontend em sua configuração CORS. Consulte
o README de `digimongo-backend` para migrations, importação dos dados e
configuração da API.

## O que existe nesta primeira versão

- Mapa vetorial em tela cheia com MapLibre GL e OpenFreeMap.
- Estilo visual do mapa inspirado no Mundo Digital, usando a mesma paleta compartilhada de 10 cores-base da interface.
- Solicitação de uma única posição GPS ao abrir o jogo; essa coordenada é somente o ponto inicial da sessão.
- Movimento do personagem controlado por joystick virtual, com suporte a toque e mouse.
- O personagem se move pelo mapa a uma velocidade máxima de 100 m/s, enquanto a câmera acompanha seu deslocamento e mantém o zoom 17.
- Mapa criado somente após a primeira coordenada GPS válida e exibido após o marcador do jogador ser adicionado.
- Rótulos, nomes de ruas e ícones de pontos de interesse removidos do mapa base.
- Arrastar para deslocar o mapa está desativado; zoom é permitido e o arrasto horizontal altera a rotação do mapa.
- Círculo de alcance de 80 m acompanhando a posição virtual do personagem.
- Onboarding de primeiro acesso com escolha entre Sign in e Create account; autenticação por e-mail e senha com access token e refresh token armazenados no `localStorage`.
- Carregamento da localização iniciado somente depois da existência de um perfil válido.
- Encontros naturais resolvidos no backend e consultados por região; os pontos e instâncias do mundo ficam no PostgreSQL.
- Gerador geográfico e importador para PostgreSQL no backend: `npm run db:generate:spawns` e `npm run db:import:spawns`.
- Encontros de Digimon renderizados como símbolos do MapLibre usando os assets originais de `public/digimons/`.
- Minigame de captura por cliques/toques sobre a hitbox, com quantidade de acertos, chance de fuga e padrão de movimento configuráveis por espécie, sem cronômetro.
- Configuração do minigame por espécie, incluindo movimento estacionário, linear ou irregular.
- Perfil, coleção, Digitamas e estado individual dos encontros persistidos no PostgreSQL; o navegador mantém os access/refresh tokens da conta autenticada.
- Interface adaptada para celular e desktop.

## Créditos do mapa

O mapa utiliza o estilo Positron do [OpenFreeMap](https://openfreemap.org/), com dados do OpenMapTiles e OpenStreetMap. Os créditos são exibidos no próprio mapa. O estilo é vetorial e permite ocultar as camadas de rótulos e ícones sem remover ruas, construções, parques ou cursos d'água.

A posição GPS é lida uma única vez ao iniciar a sessão e serve apenas como ponto de partida. A movimentação posterior é virtual e acontece pelo joystick. Porto Alegre é a primeira região de spawns. O gerador e importador ficam no backend, que persiste o mundo no PostgreSQL e envia ao cliente somente instâncias próximas.

## Arquitetura do código

A aplicação segue uma separação por responsabilidade, inspirada na organização do projeto Into the Digital World:

- `Components/Main`: composição da experiência e ponto de entrada do jogo.
- `src/DesignSystem`: componentes visuais reutilizáveis e independentes de uma tela específica.
- `Components/<Component>`: componentes de interface com seus estilos colocados junto ao componente.
- `Constants` e `Types`: configurações e contratos de domínio compartilhados.
- `Helpers/Geo` e `Helpers/Map`: operações geográficas e utilitários de apresentação/interação do mapa.
- `Helpers/Systems`: hooks que coordenam ciclos de vida e estado de cada sistema, como localização, movimento, mapa e spawns.

O componente principal deve apenas conectar os sistemas e compor a interface. Regras de domínio, efeitos externos e detalhes de apresentação ficam nas respectivas camadas.
