# Sistema de spawn

**Status:** spawns naturais operacionais; nests integrados na primeira versão  
**Escopo:** geração de encontros selvagens, distribuição geográfica, seleção de espécies e ciclo de vida dos spawns.

Este documento define o comportamento desejado para o sistema de spawn do Digimon GO. Ele separa decisões de produto, referências observadas no Pokémon GO e funcionalidades que ainda não foram implementadas. A implementação deve atualizar este documento sempre que um contrato ou comportamento mudar.

## 1. Objetivo

Na interface e na documentação funcional, os pontos geográficos são chamados de **Access Points**. Identificadores internos legados como `PointOfInterest`, `poi` e `pois.geojson` permanecem inalterados.s

O sistema deve:

- Distribuir pontos de spawn pelo mundo, independentemente da posição atual de cada jogador.
- Manter cada ponto em uma localização geográfica estável.
- Gerar encontros em ciclos controlados, em vez de criar novos encontros a cada atualização do GPS.
- Selecionar espécies por pools ponderados e modificadores de contexto.
- Permitir que ambiente, horário, clima, temporadas, eventos e nests alterem a distribuição sem recriar os pontos geográficos.
- Entregar os mesmos encontros e horários para jogadores que consultem a mesma região, mantendo estado individual de captura.
- Consultar e renderizar somente a região relevante para o jogador.
- Manter os dados geográficos e as configurações do mundo em arquivos JSON/GeoJSON locais e versionados no repositório.
- Calcular os encontros deterministicamente no cliente a partir dos mesmos arquivos e do mesmo ciclo, sem depender de backend.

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

### 5.1 Arquivos locais do mundo

Os dados de spawn seguem o mesmo modelo já adotado para Access Points: arquivos estáticos versionados no repositório, disponibilizados pelo diretório `public/data/` e carregados pelo cliente. O jogo não consulta serviços externos nem um backend para buscar spawn points durante a execução.

A estrutura está criada em `public/data/spawns/`:

- `manifest.json`: versão do schema/dataset e nomes dos arquivos ativos.
- `spawn-points.geojson`: coordenadas dos pontos e propriedades de perfil, habitat, offset e habilitação.
- `habitats.geojson`: polígonos geográficos que classificam habitats.
- `nests.geojson`: polígonos de nests com referência ao pool de migração.
- `profiles.json`: intervalos, duração e associação aos pools.
- `pools.json`: espécies elegíveis e pesos do spawn natural.
- `nest-pools.json`: espécies elegíveis e pesos usados na rotação dos nests.
- `modifiers.json`: regras contextuais e multiplicadores.

O carregador `loadSpawnDataset` lê o manifesto e os seis arquivos, valida o formato e converte os pontos GeoJSON para os contratos `SpawnPoint`. GeoJSON é usado para geometrias; JSON, para configurações e catálogos. O jogo não instala ferramentas geoespaciais nem executa importação a cada inicialização.

O primeiro conjunto geográfico será Porto Alegre, limitado pela relação municipal OSM `relation/242397`. O script `scripts/import-spawns.mjs` consulta vias/caminhos e polígonos ambientais do OpenStreetMap, recorta as amostras pelo limite municipal e grava os resultados localmente. Não copia Access Points nem usa estabelecimentos como pontos de spawn. Os IDs são derivados do ID da via e da distância ao longo dela; offsets de ciclo são derivados por hash, sem aleatoriedade por sessão.

O espaçamento base varia por classe de via: aproximadamente 55–70 m em caminhos e áreas pedonais, 85–150 m em vias locais e 180–300 m em vias de maior hierarquia. A amostragem é ajustada por habitat e os pontos finais passam por deduplicação com distância mínima de 35 m. Polígonos fechados de uso do solo e áreas naturais são exportados para `habitats.geojson`; áreas de água são usadas para evitar spawns dentro delas. Relações complexas de habitat que não estejam representadas como ways fechadas ainda não são incorporadas nesta primeira versão.

O perfil `wild-default` configura ciclos de 30 minutos com encontros disponíveis por 30 minutos; o pool `wild-common` contém as 21 espécies In-Training, com pesos relativos em três faixas documentadas em [digimon-catalog.md](digimon-catalog.md). O script usa somente Node.js e `fetch` nativo, grava cache por tile em `.cache/spawns-import/porto-alegre/` e permite retomar a importação sem baixar novamente as áreas concluídas.

A atualização dos dados será feita por novos arquivos/commits e uma nova versão publicada do jogo. O manifesto e as versões de perfis, pools e modificadores deverão ser atualizados quando mudanças afetarem a geração determinística.

- As coordenadas dos pontos devem ser persistentes e globais.
- Access Points podem fornecer contexto ou informação de navegação, mas não criam automaticamente spawn points.
- Parques, áreas verdes, água, edificações e padrões de ocupação podem contribuir para a classificação de habitat e densidade regional.
- O mapa base e os dados OSM não devem ser tratados como uma lista pronta de spawn points do Pokémon GO.
- Uma mesma região pode conter vários pontos; a distância entre eles e a densidade devem ser definidas por regras de mundo.
- Não gerar pontos aleatórios em um círculo ao redor de cada jogador no sistema definitivo.
- Não vincular spawn points ao GPS de quem abriu a aplicação.

A indexação espacial precisa permitir consultar rapidamente pontos e instâncias dentro de uma área. Células S2, H3, geohash ou uma grade própria são alternativas. Nenhuma biblioteca ou nível de célula está aprovado ainda. A estratégia deve ficar encapsulada para permitir substituição.

Polígonos de habitat e nest devem ser consultados como geometrias. Não aproximar um polígono pelo centroide quando a regra depende de saber se um spawn point está dentro de seus limites.

O helper `getSpawnPointsInRadius` já filtra pontos habilitados por distância geodésica em relação a um centro e raio fornecidos. Ele valida as coordenadas e o raio, mas percorre a coleção inteira. Ainda não há indexação S2/H3; a primeira distribuição regional é armazenada em um GeoJSON local e a otimização deve ser introduzida quando o volume medido justificar.

## 6. Calendário e ciclo de vida

Cada spawn point deve ter um calendário independente da renderização do mapa. A agenda determina quando uma nova instância pode ser gerada. O ciclo de vida da instância determina por quanto tempo ela permanece disponível.

Regras de implementação:

- Nunca gerar instâncias durante o render do React.
- Atualizações de GPS não reiniciam o calendário.
- Uma instância não muda de coordenadas nem de espécie depois de gerada.
- A expiração é calculada a partir do ciclo e do horário atual usando os dados locais; não depende de um timer que precise permanecer ativo.
- O cliente pode descartar instâncias expiradas da visualização e recalculá-las a partir dos mesmos arquivos locais.
- Capturar uma instância altera o estado de disponibilidade daquele jogador; não deve remover globalmente o encontro para todos os jogadores.
- Se uma instância expirar, não deve reaparecer por causa de uma nova consulta ou do retorno do jogador à área.
- Mudanças de temporada ou evento podem alterar a seleção dos próximos ciclos. O tratamento de instâncias que já estão ativas deve ser definido explicitamente por cada tipo de evento.

O perfil local configura ciclos de 30 minutos e uma janela de encontro de 30 minutos. Cada spawn point gera um novo encontro assim que o anterior expira; a duração individual continua em 30 minutos. Esses valores são decisões de produto do Digimon GO, não parâmetros oficiais do Pokémon GO.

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

Parâmetros provisórios já registrados para o protótipo:

| Parâmetro                   |  Valor | Uso                                            |
| --------------------------- | -----: | ---------------------------------------------- |
| Alcance de exibição/seleção |   80 m | Distância máxima de interação no protótipo     |
| Raio de pré-busca           |  150 m | Margem para carregar encontros próximos        |
| Histerese de saída          |   85 m | Evitar entrada/saída repetida junto ao limite  |
| Deslocamento mínimo         |   15 m | Reduzir consultas em atualizações GPS pequenas |
| Duração de instância        | 30 min | Configuração do perfil local `wild-default`    |

Esses valores são decisões provisórias do Digimon GO. Não são afirmações sobre o raio ou o calendário interno do Pokémon GO.

O sistema de localização deve filtrar ruído de GPS e evitar consultas excessivas. A posição virtual do joystick também deve ser a referência de distância quando o jogador estiver usando movimento virtual.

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
- Cada nest possui uma espécie dominante elegível durante um ciclo.
- O bônus é aplicado somente a pontos dentro da geometria.
- O nest não aumenta o número de ciclos nem cria pontos adicionais.
- Cada nest referencia um pool em `nest-pools.json` e recebe uma espécie residente por migração determinística.
- A migração global ocorre a cada 14 dias, com períodos iniciados às quintas-feiras às 00:00 UTC.
- A espécie é derivada do ID do nest, início do período de migração e versão do pool. Clientes com os mesmos dados calculam a mesma residente.
- Um ciclo de spawn usa o período de migração vigente no início daquele ciclo. Uma migração não altera encontros que já começaram.
- Dentro do nest, a residente recebe 25% de chance de seleção. Os 75% restantes são resolvidos pelo pool natural sem duplicar a residente.
- Se o pool natural não tiver outra espécie elegível, a residente é usada em 100% dos encontros para preservar a frequência de spawn.
- A migração muda a composição dos próximos encontros, não as coordenadas, IDs ou horários dos pontos.

## 10. Dados locais e estado individual

A fonte de dados do mundo será composta por arquivos JSON/GeoJSON locais e versionados no repositório. O cliente carrega os arquivos estáticos de `public/data/spawns/` e usa os helpers de domínio para consultar os pontos próximos e resolver as instâncias ativas.

A separação é:

- **Dados do mundo:** spawn points, habitats, nests, perfis, pools e modificadores ficam nos arquivos locais.
- **Instâncias naturais:** são calculadas deterministicamente a partir dos dados, do contexto e do ciclo atual. Não precisam ser gravadas em um servidor.
- **Estado individual:** capturas e indisponibilidade de encontros para aquele jogador ficam no armazenamento local do perfil/jogo. Capturar um encontro não altera o arquivo mundial nem remove o encontro para outros jogadores.

Com os mesmos arquivos, versões, contexto e horário, os clientes calculam a mesma espécie e a mesma janela para um ponto. Como não há backend, o estado individual não será sincronizado automaticamente entre dispositivos ou instalações. Os arquivos locais também não devem ser apresentados como um serviço autoritativo protegido contra adulteração pelo cliente.

Contratos TypeScript criados:

- `SpawnPoint`: ID, coordenadas, habitat opcional, perfil, offset de agenda e estado habilitado.
- `SpawnProfile`: versão, pool, intervalo e duração.
- `SpawnPool` e `SpawnPoolEntry`: versão do pool, espécies e pesos.
- `SpawnContext` e `SpawnModifier`: condições e multiplicadores/exclusões versionados.
- `SpawnInstance`: ID estável, ponto, espécie, coordenadas, datas, fonte, versões aplicadas e snapshot de contexto.
- `SpawnCycleWindow`: índice, início e expiração do ciclo.

Helpers de consulta e resolução:

- `getSpawnPointsInRadius`: filtra pontos habilitados dentro de um raio geodésico.
- `resolveSpawnInstances`: recebe pontos, perfis, pools, modificadores, contextos por ponto, polígonos de nests, pools de migração e um timestamp; resolve o nest que contém cada ponto e usa o habitat do ponto como padrão.
- `resolveSpawnInstancesInRadius`: compõe a filtragem geográfica com a resolução em lote para uma região de pré-busca. O raio é fornecido pelo chamador e não é confundido com o alcance de interação.

IDs de instâncias são derivados do ponto e do início do ciclo. A geração não pode depender do sorteio independente de cada navegador.

O carregador já lê os JSON/GeoJSON locais e valida o manifesto, os pontos e as coleções de polígonos. A base não possui backend de spawn: os arquivos versionados são a fonte de dados do mundo.

## 11. Estado atual do sistema

### Implementado na branch `feature/spawn-nests`

- Contratos TypeScript para pontos, perfis, pools, contexto, modificadores, janelas, datasets e estado individual do jogador.
- Seleção ponderada de espécies e aplicação de modificadores em helpers puros.
- Cálculo determinístico das janelas de ciclo e resolução de instâncias por região.
- Arquivos locais e versionados em `public/data/spawns/`, indexados por `manifest.json`.
- Carregador que lê o manifesto, as FeatureCollections e os pools de migração de nests.
- Hook conectado ao mapa: consulta pontos em um raio de pré-busca de 150 m, exibe encontros somente dentro dos 80 m de alcance e reavalia os ciclos a cada 15 segundos.
- Nível, IVs e ataques gerados uma vez por instância e guardados no `localStorage` do jogador.
- Capturas e fugas descartam a instância para aquele jogador até o fim de sua janela; não alteram os arquivos compartilhados.

### Limitações ainda existentes

- O dataset inicial de Porto Alegre está versionado no repositório: 31.130 spawn points e 4.158 polígonos de habitat; a base atual de nests contém 1.016 áreas elegíveis.
- A cobertura inicial é municipal (relação OSM 242397). Outras cidades/regiões ainda precisam ser adicionadas ao importador e ao manifesto.
- A primeira versão usa ways OSM para vias/caminhos e polígonos ambientais fechados; relações complexas de habitats ainda não são convertidas.
- Os Access Points continuam independentes e não são copiados para a base de spawns.
- O catálogo atual contém 21 Digimon In-Training; o pool natural usa pesos relativos definidos em `docs/gameplay/digimon-catalog.md`. O pool de migração de nests foi sincronizado com as 21 espécies e usa as mesmas faixas relativas do catálogo; sua distribuição está versionada separadamente em `nest-pools.json`.
- A primeira versão de nests usa ways fechadas; relações OSM complexas e multipolígonos derivados de relações ainda precisam de tratamento.
- A consulta regional percorre todos os pontos carregados; ainda não existe indexação espacial por células.
- Clima, período do dia, temporadas e eventos ainda não são calculados automaticamente.
- O estado individual fica no navegador e não é sincronizado entre dispositivos ou jogadores.

O gerador aleatório local em volta do jogador foi removido. Sem coordenadas cadastradas, o sistema permanece sem encontros em vez de mostrar tokens artificiais.

## 12. Plano de implementação

A evolução será dividida em unidades pequenas:

1. [Concluído] Definir contratos de domínio para spawn points, perfis, contexto, modificadores, instâncias e dados locais.
2. [Concluído] Implementar seleção ponderada, aplicação de modificadores contextuais e resolução determinística como funções puras.
3. [Concluído] Separar e remover o gerador aleatório de encontros de teste ao redor do jogador.
4. [Em andamento] Importar o primeiro dataset de Porto Alegre com `npm run import:spawns`; o script, a fonte OSM, o cache por tile e a retomada já estão implementados.
5. [Concluído] Conectar a consulta regional e o cálculo dos ciclos ao hook do mapa. Falta validar a densidade e o comportamento após gerar o dataset municipal.
6. Introduzir detecção de habitat, pools por período do dia, clima, temporada e evento.
7. [Concluído] Importar polígonos elegíveis de Porto Alegre, resolver a área que contém cada spawn point e aplicar migrações determinísticas de nests.
8. Melhorar a consulta regional com indexação espacial quando o volume do dataset justificar.
9. Validar densidade, performance, estabilidade determinística das instâncias e experiência de exploração.

Cada etapa deve manter a consulta local funcional enquanto a camada seguinte é construída. Não adicionar backend ou dependência geoespacial sem uma decisão arquitetural fundamentada.

## 13. Referências

- [Pesquisa de mapa e spawns do Pokémon GO](../research/pokemon-go-spawn-system.md)
- [Pesquisa comunitária sobre spawn points](https://pokemongohub.net/post/research/researching-pokemon-go-spawn-mechanics/)
- [Guia comunitário sobre spawn points](https://pokemongohub.net/post/guide/pokemon-go-spawn-points-guide/)
- [Documentação oficial: como encontrar Pokémon](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2345-how-do-i-find-specific-pokemon/?pgo_client=iOS)
