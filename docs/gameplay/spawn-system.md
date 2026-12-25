# Sistema de spawn

**Status:** spawns naturais operacionais; nests integrados na primeira versão  
**Escopo:** geração de encontros selvagens, distribuição geográfica, seleção de espécies e ciclo de vida dos spawns.

Este documento define o comportamento desejado para o sistema de spawn do Digimon GO. Ele separa decisões de produto, referências observadas no Pokémon GO e funcionalidades que ainda não foram implementadas. A implementação deve atualizar este documento sempre que um contrato ou comportamento mudar.

## 1. Objetivo

Na interface e na documentação funcional, os pontos geográficos são chamados de **Access Points**. Identificadores internos legados como `PointOfInterest`, `poi` e `pois.geojson` permanecem inalterados.

O sistema deve:

- Distribuir pontos de spawn pelo mundo, independentemente da posição atual de cada jogador.
- Manter cada ponto em uma localização geográfica estável.
- Gerar encontros em ciclos controlados, em vez de criar novos encontros a cada atualização do GPS.
- Selecionar espécies por pools ponderados e modificadores de contexto.
- Permitir que ambiente, horário, clima, temporadas, eventos e nests alterem a distribuição sem recriar os pontos geográficos.
- Entregar os mesmos encontros e horários para jogadores que consultem a mesma região, mantendo estado individual de captura.
- Consultar e renderizar somente a região relevante para o jogador.
- Manter os dados geográficos e as configurações do mundo em arquivos JSON/GeoJSON locais e versionados no repositório.
- Calcular os encontros deterministicamente no backend a partir do dataset e do mesmo ciclo, sem depender do navegador.

## 2. Conceitos

### 2.1 Spawn point

Ponto geográfico persistente que funciona como origem de encontros selvagens. Possui identificador estável, coordenadas, habitat opcional, perfil associado, offset de agenda e estado habilitado. O contrato TypeScript atual é `SpawnPoint`. O habitat é estável e pode ser substituído por um valor explícito no contexto usado para uma instância.

Um spawn point:

- Não é um Access Point, PokéStop, parque ou estabelecimento.
- Não pertence a um jogador.
- Não deve ser criado novamente quando o jogador se movimentar.
- Pode permanecer ativo mesmo quando nenhum jogador estiver próximo.
- Pode estar habilitado ou desabilitado e usar um perfil de spawn próprio.

A distribuição dos spawn points é responsabilidade da camada geográfica do mundo. A seleção da espécie é responsabilidade do resolver de spawn.

### 2.2 Spawn profile

Configuração reutilizável associada a um spawn point ou a um grupo de pontos. Define o pool base, sua própria versão, o intervalo entre ciclos e a duração de cada encontro. O contrato atual é `SpawnProfile`.

Perfis permitem que diferentes ambientes tenham distribuições diferentes sem duplicar a lógica de seleção.

### 2.3 Spawn pool

Conjunto versionado de espécies candidatas. Cada espécie possui um peso relativo: quanto maior o peso, maior sua probabilidade em comparação às demais candidatas do mesmo pool. Os contratos atuais são `SpawnPool` e `SpawnPoolEntry`.

O peso não é uma porcentagem. A probabilidade final é calculada depois da aplicação dos modificadores e da normalização dos pesos.

Uma espécie só pode participar do sorteio se estiver liberada para spawn selvagem no contexto atual.

### 2.4 Spawn modifier

Regra que modifica o peso ou a elegibilidade de espécies sem mudar a localização ou o calendário dos spawn points.

Modificadores previstos:

- Habitat/bioma.
- Período do dia.
- Clima.
- Temporada.
- Evento temporário.
- Nest.
- Futuras condições especiais de gameplay.

Modificadores devem ser dados/configuração, não cadeias de condições específicas dentro de componentes React. Cada modificador possui ID e versão; alterações em suas condições, pesos ou exclusões exigem incrementar a versão.

O contrato `SpawnModifier` aceita condições opcionais em `conditions`. Um modificador sem condições é global. Campos preenchidos em `conditions` precisam corresponder ao contexto atual. Quando `eventIds` possui mais de um ID, todos devem estar ativos para o modificador ser aplicado.

### 2.5 Spawn instance

Encontro gerado por um spawn point em um ciclo específico. Tem identidade própria e mantém localização, espécie e datas estáveis durante sua janela de disponibilidade.

Dados conceituais:

- Identificador da instância.
- Identificador do spawn point de origem.
- Identificador da espécie.
- Coordenadas fixas.
- Instante de geração.
- Instante de expiração.
- Fonte do spawn.
- Versão do perfil, do pool e de cada modificador aplicado, para auditoria e reprodutibilidade.
- Snapshot do contexto usado na seleção, incluindo habitat, período, clima, temporada, eventos e nest.

Os atributos individuais do Digimon (nível, IVs e ataques) devem ser sorteados no momento definido pelas regras de gameplay e persistidos na instância ou no estado individual do jogador. Não devem ser sorteados novamente a cada render, atualização de GPS ou abertura da tela de captura.

### 2.6 Habitat

Classificação ambiental de uma região ou ponto, derivada de dados geográficos e regras do jogo. Exemplos possíveis: urbano, floresta, água, praia, montanha e área recreativa.

Habitat não deve ser inferido apenas pela proximidade de um Access Point. Um parque pode ser uma área de habitat, mas um PokéStop dentro dele continua sendo uma entidade independente.

### 2.7 Nest

Modificador espacial temporário associado a um polígono geográfico. Uma espécie elegível recebe maior probabilidade nos spawn points que estão dentro da região.

Nest não é spawn point, não substitui o calendário dos pontos e não cria encontros por si só. É um polígono persistente que altera a composição dos encontros naturais dentro de seus limites. Os polígonos iniciais são importados de ways do OpenStreetMap com `leisure=park`, `leisure=garden`, `leisure=nature_reserve` ou `leisure=recreation_ground`.

### 2.8 Fontes de spawn

O sistema deve distinguir as fontes, pois elas possuem ciclos e regras diferentes:

- **Natural:** gerado pelos spawn points do mundo. É a primeira fonte a ser implementada.
- **Lure/atração:** gerado por uma estrutura ou item aplicado a um local.
- **Incense/atração individual:** gerado em função de um jogador e de sua sessão.
- **Especial:** encontros de eventos, pesquisas, tarefas ou outras mecânicas.

Fontes especiais futuras não devem ser simuladas como spawn points naturais.

## 3. Fluxo de geração

A geração de um encontro natural segue esta sequência:

1. O scheduler identifica spawn points habilitados cujo ciclo está pronto para gerar um encontro.
2. O sistema carrega o perfil associado ao ponto e resolve o contexto geográfico/temporal.
3. O pool base é filtrado pelas espécies liberadas para spawn selvagem.
4. Os modificadores aplicáveis ajustam pesos e elegibilidade.
5. O resolver faz uma seleção ponderada entre as espécies com peso final positivo.
6. O sistema cria uma spawn instance com localização e espécie fixas.
7. A instância fica disponível até sua expiração ou até que deixe de ser válida.
8. Os clientes consultam as instâncias próximas e exibem somente aquelas dentro do alcance de gameplay.

A movimentação do jogador deve alterar a região consultada, não a identidade, a espécie ou a localização de encontros já gerados.

## 4. Seleção ponderada de espécies

A seleção deve ser realizada com pesos relativos. Exemplo ilustrativo:

| Espécie   | Peso base |
| --------- | --------: |
| Digimon A |        60 |
| Digimon B |        30 |
| Digimon C |        10 |

Antes dos modificadores, as probabilidades relativas seriam 60%, 30% e 10%. Esses valores são apenas um exemplo matemático, não uma tabela de balanceamento.

### 4.1 Aplicação de modificadores

O resolver deve receber um contexto explícito e aplicar modificadores de forma previsível. A proposta inicial é usar multiplicadores de peso:

`pesoFinal = pesoBase × multiplicadorHabitat × multiplicadorHorario × multiplicadorClima × multiplicadorEvento`

Um multiplicador igual a zero remove a espécie daquele sorteio. Um modificador maior que um aumenta sua presença relativa. Os pesos finais são normalizados no momento do sorteio.

Os helpers `matchesSpawnModifierContext` e `getApplicableSpawnModifiers` já verificam as condições de cada modificador. `resolveSpawnSpecies` aplica somente os modificadores compatíveis com o contexto recebido. `createSpawnInstance` aceita o contexto, inclui as condições aplicáveis na seed determinística e salva uma cópia do contexto na instância.

A infraestrutura ainda não obtém clima, habitat ou eventos automaticamente. Esses dados precisam ser fornecidos por uma camada própria de contexto; os helpers não consultam APIs externas nem o navegador.

Modificadores também podem declarar elegibilidade ou exclusão. Uma espécie fora do catálogo selvagem não pode voltar ao pool apenas porque recebeu um multiplicador positivo.

Os helpers rejeitam IDs duplicados/vazios, pesos negativos ou não finitos, versões inválidas, entradas repetidas da mesma espécie e condições de evento duplicadas. Isso evita que entradas excluídas ou com peso zero escondam duplicidades no pool.

A política de fallback quando nenhum candidato permanece elegível deve ser explícita: usar o pool base sem os modificadores não obrigatórios ou não gerar uma instância e registrar o motivo. Não realizar sorteio sobre uma lista vazia nem escolher silenciosamente uma espécie arbitrária.

### 4.2 Separação entre frequência e composição

A frequência de geração pertence ao spawn point/scheduler. A distribuição de espécies pertence ao spawn resolver.

Aumentar o peso de uma espécie não deve criar mais instâncias nem acelerar o ciclo do ponto. Da mesma forma, aumentar a densidade de spawn points não deve mudar os pesos do pool.

## 5. Distribuição geográfica dos spawn points

A distribuição é uma camada independente do catálogo de Access Points.

### 5.1 Geração e persistência do dataset

Os dados geográficos são gerados e importados pelo repositório backend, não pelo bundle do frontend. O PostgreSQL é a fonte de verdade do mundo:

- `spawn_points`: coordenadas, habitat, perfil e offset de agenda.
- `spawn_areas`: polígonos de habitats e nests, com bounding boxes.
- `spawn_profiles`: intervalos e duração dos ciclos.
- `spawn_pools`: espécies elegíveis e pesos de spawn natural ou de nest.
- `spawn_modifiers`: condições contextuais e multiplicadores/exclusões.
- `spawn_instances`: espécie, localização, ciclo, expiração e versões da configuração usada.

O gerador `scripts/generate-spawns.mjs`, no backend, consulta o limite municipal de Porto Alegre (relação OSM `relation/242397`), vias/caminhos e polígonos ambientais do OpenStreetMap. Ele mantém cache por tile e suporta retomada. Os arquivos gerados ficam em `.cache/spawns-import/porto-alegre/dataset` e são importados por `npm run db:import:spawns -- --input-dir .cache/spawns-import/porto-alegre/dataset`.

O espaçamento base varia por classe de via: aproximadamente 55–70 m em caminhos e áreas pedonais, 85–150 m em vias locais e 180–300 m em vias de maior hierarquia. A amostragem é ajustada por habitat e os pontos finais passam por deduplicação com distância mínima de 35 m. Polígonos fechados de uso do solo e áreas naturais são importados como habitats; áreas de água são usadas para evitar spawns dentro delas. Relações complexas de habitat que não estejam representadas como ways fechadas ainda não são incorporadas nesta primeira versão.

O perfil `wild-default` configura ciclos de 30 minutos com encontros disponíveis por 30 minutos; o pool `wild-common` contém as 21 espécies In-Training. Os perfis, pools e modificadores são mantidos como configuração do backend e importados junto com o dataset.

- As coordenadas dos pontos são persistentes e globais.
- Access Points podem fornecer contexto ou informação de navegação, mas não criam automaticamente spawn points.
- Parques, áreas verdes, água, edificações e padrões de ocupação contribuem para a classificação de habitat e densidade regional.
- O mapa base e os dados OSM não são tratados como uma lista pronta de spawn points do Pokémon GO.
- Uma mesma região pode conter vários pontos; a distância entre eles e a densidade são definidas por regras de mundo.
- O backend não gera pontos aleatórios em um círculo ao redor de cada jogador nem vincula pontos ao GPS de quem abriu a aplicação.

A API consulta pontos por bounding box no PostgreSQL e refina os resultados por distância geodésica. A resposta contém somente instâncias ativas próximas do jogador, não os arquivos GeoJSON completos.

## 6. Calendário e ciclo de vida

Cada spawn point deve ter um calendário independente da renderização do mapa. A agenda determina quando uma nova instância pode ser gerada. O ciclo de vida da instância determina por quanto tempo ela permanece disponível.

Regras de implementação:

- Nunca gerar instâncias durante o render do React.
- Atualizações de GPS não reiniciam o calendário.
- Uma instância não muda de coordenadas nem de espécie depois de gerada.
- A expiração é calculada a partir do ciclo e do horário atual usando os dados locais; não depende de um timer que precise permanecer ativo.
- O cliente descarta instâncias expiradas da visualização; o backend publica os novos encontros no próximo ciclo.
- Capturar uma instância altera o estado de disponibilidade daquele jogador; não deve remover globalmente o encontro para todos os jogadores.
- Se uma instância expirar, não deve reaparecer por causa de uma nova consulta ou do retorno do jogador à área.
- Instâncias expiradas permanecem persistidas por mais 5 minutos para permitir que uma captura de um encontro já apresentado seja finalizada. Essa tolerância é exclusiva do endpoint transacional de captura: instâncias expiradas continuam fora dos snapshots e da exibição do mapa. Após a tolerância, o backend remove a instância e seus registros de apresentação.
- Mudanças de temporada ou evento podem alterar a seleção dos próximos ciclos. O tratamento de instâncias que já estão ativas deve ser definido explicitamente por cada tipo de evento.

O perfil local configura ciclos de 30 minutos e uma janela de encontro de 30 minutos. Cada spawn point recebe um novo encontro no próximo ciclo após o anterior expirar; a duração individual continua em 30 minutos. Esses valores são decisões de produto do Digimon GO, não parâmetros oficiais do Pokémon GO.

### 6.1 Contrato de calendário implementado

O `SpawnPoint` possui `scheduleOffsetSeconds`, um offset estável e não negativo. O `SpawnProfile` fornece `spawnIntervalSeconds` e `encounterDurationSeconds`. Na resolução, o offset é normalizado pelo intervalo atual com módulo, preservando os pontos importados quando a duração do ciclo muda.

O helper puro `getSpawnCycleWindow` calcula a janela do ciclo atual em milissegundos:

`cycleIndex = floor((now - offset) / interval)`

`startsAt = cycleIndex × interval + offset`

`expiresAt = startsAt + duration`

O offset precisa ser finito e não negativo; o helper o normaliza pelo intervalo atual para manter compatibilidade com datasets importados em versões anteriores. A duração precisa ser positiva e não pode ultrapassar o intervalo. Quando o horário consultado está fora da janela de disponibilidade, o helper retorna `null`. Nenhum timer ou hook React é necessário para calcular o resultado.

### 6.2 Criação determinística de instância

O helper `createSpawnInstance` combina ponto, perfil, pool, modificadores e horário. Ele retorna `null` para pontos desabilitados, ciclos fora da janela ou pools sem candidatos elegíveis.

A instância recebe um ID formado pelo identificador do ponto codificado com `encodeURIComponent` e o início do ciclo. A seed usa uma serialização estruturada do ID do ponto, início do ciclo, versões do perfil/pool/modificadores e contexto. Modificadores e eventos são ordenados de forma estável; as espécies do pool também são ordenadas por ID antes do sorteio. Assim, entradas equivalentes produzem a mesma espécie independentemente da ordem recebida.

Toda alteração em perfil, pool ou modificador que afete a seleção deve incrementar sua versão. O manifesto identifica a revisão do conjunto local; a seed determinística usa o ID do ponto, o início do ciclo, as versões do perfil/pool/modificadores e o contexto. Se coordenadas de um ponto forem alteradas, mantenha o ID estável somente se ele continuar representando a mesma localização.

## 7. Consulta e alcance do jogador

A consulta da região e o alcance de interação são conceitos separados.

Parâmetros de gameplay:

Parâmetros de gameplay:

- **Alcance de exibição/seleção:** 80 m, distância máxima de interação.
- **Raio de pré-busca:** até 1 km, região carregada pelo backend.
- **Deslocamento mínimo para atualização:** 600 m.
- **Intervalo mínimo entre atualizações:** 10 s.
- **Atualização sem movimento:** 60 s.
- **Duração de instância:** 30 min, conforme o perfil `wild-default`.

O frontend mantém uma conexão WebSocket autenticada com o backend e envia a posição atual a cada 5 segundos. O backend envia um snapshot inicial e renova os encontros quando o jogador se desloca pelo menos 600 m (com intervalo mínimo de 10 segundos) ou quando o snapshot chega a 60 segundos de idade. O raio de pré-busca do snapshot é de até 1 km; a interface exibe e permite interagir somente com encontros dentro dos 80 m.

A posição virtual do joystick é a referência de distância quando o jogador estiver usando movimento virtual. A conexão não substitui os endpoints transacionais de captura e descarte.

## 8. Pools e contexto de seleção

A composição do pool pode considerar várias camadas:

1. **Disponibilidade global:** espécies liberadas para encontros selvagens.
2. **Temporada:** conjunto e pesos vigentes no período.
3. **Evento:** modificadores temporários e espécies especiais.
4. **Habitat:** afinidade entre a espécie e o ambiente.
5. **Período do dia:** regras temporais.
6. **Clima:** modificadores ambientais.
7. **Nest:** bônus espacial aplicado a pontos dentro de um polígono.

A ordem acima descreve as dimensões do contexto, não exige que todos os filtros sejam eliminatórios. Sempre que possível, ambiente, horário e clima devem alterar probabilidades em vez de impedir toda a variedade.

Temporadas e eventos devem ser configuráveis por dados e intervalos de início/fim. Encerrar um evento precisa restaurar automaticamente o contexto anterior sem editar spawn points individualmente.

## 9. Nests

A mecânica de nests está implementada sobre spawn points naturais.

Regras da primeira versão:

- Um nest é um polígono persistente, independente dos Access Points.
- Cada nest seleciona uma espécie residente do pool `nest-common`, que contém todas as espécies do catálogo, independentemente do estágio.
- O bônus é aplicado somente a pontos dentro da geometria.
- O nest não aumenta o número de ciclos nem cria pontos adicionais.
- Cada nest referencia o pool completo `nest-common` no banco e recebe uma espécie residente por migração determinística. O pool de nests espelha os pesos de `wild-common`, permitindo que qualquer In-Training ou Rookie seja residente.
- A migração global ocorre a cada 14 dias, com períodos iniciados às quintas-feiras às 00:00 UTC.
- A espécie é derivada do ID do nest, início do período de migração e versão do pool. O backend calcula a mesma espécie residente para cada nest, a partir do ID, período e versão do pool.
- Um ciclo de spawn usa o período de migração vigente no início daquele ciclo. Uma migração não altera encontros que já começaram.
- Dentro do nest, a residente recebe 25% de chance de seleção. Os 75% restantes são resolvidos pelo pool natural sem duplicar a residente.
- Se o pool natural não tiver outra espécie elegível, a residente é usada em 100% dos encontros para preservar a frequência de spawn.
- A migração muda a composição dos próximos encontros, não as coordenadas, IDs ou horários dos pontos.

## 10. Dados do mundo e estado individual

O backend é a autoridade para o mundo de spawns. Os arquivos geográficos não são enviados ao navegador nem carregados do diretório `public/data`.

O frontend recebe `world.snapshot` pela conexão WebSocket autenticada. A mesma mensagem contém Access Points, Dungeons e os encontros ativos próximos. O backend seleciona os pontos de spawn no PostgreSQL, resolve ciclo, perfil, pool ponderado, modificadores e nests de forma determinística, grava as instâncias ativas e envia os encontros dentro do raio de pré-busca. O ID da instância é estável entre jogadores e durante o ciclo.

O backend gera os atributos individuais do encontro — level, IVs, ataque rápido e ataque carregado — de forma determinística a partir do ID da instância e os persiste em `spawn_instances.encounter_data`. O mesmo encontro mantém os mesmos atributos para todos os jogadores durante o ciclo. O estado individual de cada jogador em `players.state.spawnState` guarda os encontros descartados. Ao fugir de um encontro, o frontend chama `POST /api/spawns/dismiss`; o backend valida se o spawn foi apresentado àquela conta e registra seu descarte até a expiração. A consulta de spawns ignora descartes ainda válidos, e a captura rejeita um spawn descartado. Os encontros ativos recebidos pelo WebSocket são apenas um cache em memória no frontend. As capturas e recompensas são persistidas pelo backend. A captura e o descarte alteram a disponibilidade apenas para aquele jogador, não para o mundo.

A separação é:

- **Dados do mundo:** spawn points, habitats, nests, perfis, pools e modificadores são persistidos no PostgreSQL.
- **Instâncias naturais:** resolvidas pelo backend, com espécie e janela estáveis para cada ponto/ciclo.
- **Estado individual:** perfil, coleção e encontros descartados ficam em `players.state`, associados ao usuário autenticado.
- **Cache de encontros ativos:** o frontend mantém em memória os spawns recebidos em `world.snapshot`; reconectar cria uma nova sessão e solicita o snapshot unificado de Access Points, Dungeons e Spawns.
- **Frontend:** guarda access token e refresh token no `localStorage`; não persiste `spawnState` localmente nem o envia pelo PATCH genérico.

Os contratos TypeScript descrevem pontos, perfis, pools, contexto, modificadores, instâncias e janelas de ciclo. A seleção geográfica, a espécie e os atributos individuais do encontro são resolvidos e persistidos pelo backend; o frontend apenas apresenta os dados recebidos.

A sessão é vinculada à conta autenticada. Ao entrar com a mesma conta em outro dispositivo, o estado do jogador é carregado do backend.

## 11. Estado atual do sistema

### Migração para backend

- Contratos TypeScript para pontos, perfis, pools, contexto, modificadores, janelas e estado individual do jogador.
- Geração geográfica de Porto Alegre movida para `scripts/generate-spawns.mjs` no backend.
- PostgreSQL armazena 31.130 spawn points, 4.158 polígonos de habitat e 1.016 nests após a importação inicial.
- API de spawns resolve ciclos, pesos, modificadores e migração de nests de forma determinística.
- Instâncias naturais são persistidas em `spawn_instances` e reutilizadas entre jogadores durante o ciclo.
- O frontend recebe snapshots do WebSocket, consulta a região de pré-busca e mantém o limite de interação de 80 m.
- Perfil, coleção e estado individual dos encontros são persistidos em `players.state`, associados à conta autenticada.
- O navegador mantém access token e refresh token em `localStorage`; os dados de gameplay permanecem no backend.

### Limites ainda existentes

- A primeira cobertura é Porto Alegre (relação OSM 242397). Outras cidades/regiões ainda precisam ser adicionadas ao gerador.
- A primeira versão usa ways OSM para vias/caminhos e polígonos ambientais fechados; relações complexas de habitats ainda não são convertidas.
- Access Points continuam independentes e não são copiados para a base de spawns.
- O catálogo atual contém 76 Digimons: 38 In-Training e 38 Rookies. `wild-common` e `nest-common` são versionados separadamente e contêm as 76 espécies.
- Clima, período do dia, temporadas e eventos ainda não são calculados automaticamente.
- O access token possui expiração e é renovado pelo frontend usando o refresh token.

O sistema permanece sem encontros artificiais ao redor do jogador quando não existem pontos cadastrados na região consultada.

## 12. Plano de implementação

A migração para o backend está sendo dividida em etapas:

1. [Concluído] Definir contratos de domínio para spawn points, perfis, contexto, modificadores, instâncias e dataset.
2. [Concluído] Implementar a seleção ponderada, aplicação de modificadores contextuais e resolução determinística.
3. [Concluído] Gerar o dataset de Porto Alegre a partir de vias e polígonos do OpenStreetMap, com cache por tile e retomada.
4. [Implementado no backend] Criar migrations e importadores para spawn points, habitats, nests, perfis, pools e modificadores.
5. [Implementado no backend] Resolver ciclos e espécies no servidor e persistir instâncias ativas no PostgreSQL.
6. [Implementado no frontend] Consultar instâncias próximas pela API e manter os atributos individuais no estado remoto do jogador.
7. Introduzir detecção de habitat, pools por período do dia, clima, temporada e evento.
8. Melhorar a consulta regional com indexação espacial quando o volume e as métricas justificarem.
9. Validar densidade, performance, estabilidade determinística das instâncias e experiência de exploração.

A entrada em produção ainda depende do merge/deploy dos PRs, da aplicação das migrations pendentes e da importação inicial do dataset.

## 13. Referências

- [Pesquisa de mapa e spawns do Pokémon GO](../research/pokemon-go-spawn-system.md)
- [Pesquisa comunitária sobre spawn points](https://pokemongohub.net/post/research/researching-pokemon-go-spawn-mechanics/)
- [Guia comunitário sobre spawn points](https://pokemongohub.net/post/guide/pokemon-go-spawn-points-guide/)
- [Documentação oficial: como encontrar Pokémon](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2345-how-do-i-find-specific-pokemon/?pgo_client=iOS)
