# Menu, coleção e detalhes dos Digimons

**Status:** implementação da coleção atualizada em 2026-12-23.  
**Data:** 2026-12-23  
**Escopo:** botão principal do menu, navegação até a coleção de Digimons capturados e tela de detalhes de uma instância.

## 1. Objetivo

Criar uma experiência para consultar os Digimons que o jogador capturou, inspirada na navegação e na apresentação da coleção do Pokémon GO, adaptada à identidade visual digital do Digimongo.

O fluxo será:

```text
Mapa
 |
 | Botão central do rodapé
 v
Menu principal
 |
 | Opção "Digimons"
 v
Coleção de Digimons
 |
 | Selecionar um Digimon
 v
Detalhes do Digimon
```

A coleção pertence ao estado remoto do jogador em `players.state.collection`. As telas devem consumir essa fonte de verdade, sem criar uma segunda coleção local nem alterar a mecânica de captura para introduzir esta navegação.

## 2. Referência visual e princípios

Usar Pokémon GO como referência principal para:

- Botão principal de menu centralizado no rodapé.
- Acesso da coleção por uma opção explícita do menu.
- Listagem em grade, sem cards individuais, com CP, imagem e nome de cada criatura.
- Ordenação por captura recente, nome ou CP, com direção crescente e decrescente.
- Tela individual com ilustração central, CP ao lado do nome e informações organizadas abaixo.

A página de resumo oficial do Pokémon GO descreve a hierarquia de CP, favorito, imagem, nome, HP, tipo, peso, altura, recursos e ações de fortalecimento/evolução. O Digimongo deve adaptar a hierarquia, não inventar dados ou ações que ainda não existem.

Referência oficial: [Pokémon GO Help Center — Viewing a Pokémon Summary](https://niantic.helpshift.com/hc/en/6-pokemon-go/faq/2391-viewing-a-pokemon-summary/).

### 2.1 Identidade visual do Digimongo

- Manter a identidade visual digital já aplicada ao mapa, às telas de captura e à tela de sucesso: fundo navy, gradientes azuis, detalhes ciano e amarelo, linhas e efeitos discretos.
- Reutilizar o canvas de jogo de 360 × 640 px e seu escalonamento já existente.
- A coleção e os detalhes ocupam o canvas do jogo; não redimensionar o mapa nem mudar a grade externa de três colunas.
- Usar ilustrações existentes em `public/digimons`; não usar imagens de Pokémon nem buscar novos sprites nesta tarefa.
- As telas devem ter hierarquia clara, rolagem interna quando necessário e respeitar safe areas.
- Usar transições suaves de entrada/saída. Respeitar `prefers-reduced-motion`.

## 3. Botão principal do menu

No mapa, exibir um botão circular centralizado horizontalmente no rodapé do canvas do jogo.

- Ícone: menu hambúrguer (`FaBars`), indicando que abre a navegação principal.
- O botão deve ter aparência consistente com os controles circulares do Digimongo, com contraste suficiente sobre o mapa.
- Deve ficar acima do mapa, mas não cobrir o joystick nem os elementos essenciais de gameplay.
- Deve respeitar a safe area inferior.
- Deve possuir nome acessível, por exemplo, `Open main menu`.
- O botão só aparece no estado de mapa livre. Não aparece durante onboarding, carregamento, captura, sucesso de captura, menu, coleção ou detalhes.

Ao acionar o botão, abrir a tela do menu principal.

## 4. Menu principal

O menu é uma tela de navegação dentro do canvas do jogo.

- Exibir somente as opções **DIGIMONS**, **DIGITAL ENCYCLOPEDIA** e **RESEARCH**, cada uma com seu ícone correspondente, título e descrição.
- Não adicionar um título `MENU` acima das opções.
- O botão de fechar retorna ao mapa; voltar de uma tela secundária retorna ao menu principal.
- Não incluir `QUESTS` entre as opções do menu.
- Não exibir atalhos desabilitados, itens, loja ou configurações nesta etapa.

Destinos:

- `DIGIMONS` abre a coleção de Digimons capturados.
- `DIGITAL ENCYCLOPEDIA` abre o catálogo de espécies, sem cabeçalho de página ou numeração de entradas.
- `RESEARCH` abre as abas compartilhadas `COMPOSE` e `PATTERNS`; ambas exibem somente `WORK IN PROGRESS`, sem métricas.
- `QUESTS` permanece acessível pelo botão próprio no mapa e abre uma tela sem cabeçalho, marcada como `WORK IN PROGRESS`.

O menu não deve pausar, desmontar ou reinicializar o mapa; ele apenas coloca uma tela de navegação sobre a experiência existente.

## 5. Coleção de Digimons

A opção `DIGIMONS` abre uma tela de coleção contendo as instâncias retornadas pelo estado remoto do jogador em `players.state.collection`.

### 5.1 Cabeçalho e pesquisa

- Título: `DIGIMONS`.
- Mostrar a quantidade total de instâncias capturadas.
- Usar o componente compartilhado de pesquisa, com ícone de lupa, label visível e input dentro de uma única área delimitada.
- Quando disponível, o botão X também fica dentro dessa área e limpa o texto da busca.
- A pesquisa filtra pelo nome apresentado e pelo nome da espécie, sem diferenciar maiúsculas/minúsculas.
- Não criar filtros por atributo, campo, raridade, tags ou estágio nesta primeira versão.
- O botão de voltar retorna ao menu principal.

### 5.2 Grade

- Exibir os Digimons em grade de **três colunas**, inspirada na listagem do Pokémon GO, sem card individual.
- Cada entrada clicável mostra, nesta ordem visual:
  1. CP em destaque.
  2. Sprite do Digimon.
  3. Nome apresentado na instância.
- A entrada inteira é clicável e abre os detalhes daquela instância específica.
- O sprite da coleção é 25% menor que a dimensão anterior.
- O CP usa a classe compartilhada `game-cp`, evitando padrões diferentes entre telas.
- A ordem inicial é captura mais recente primeiro (`capturedAt` descendente).
- A preferência de ordenação (método e direção) é salva em `profile.digimonCollectionSort` no estado remoto do jogador. Ao abrir a coleção, restaurar essa preferência; perfis sem o campo usam Recent/descending.
- O botão no canto inferior direito abre a ordenação Recent, Name ou CP; seu ícone representa o método atual e a seta no canto indica a direção. Cada opção tem fundo próprio, sem borda. A lista não possui título nem card. Clicar no método já selecionado inverte a direção; não existe controle separado de direção. Selecionar um método mantém o menu aberto.
- A barra de rolagem fica na margem externa, afastada da última coluna.
- Usar `id` da instância como chave; nunca usar `speciesId` como chave, pois várias instâncias da mesma espécie podem existir.
- A rolagem acontece dentro da tela da coleção, não no documento ou na página inteira.

### 5.3 Estado vazio

Quando não existir nenhum Digimon capturado, não mostrar uma grade vazia.

Exibir uma mensagem clara, por exemplo:

```text
NO DIGIMONS YET
Explore the map and capture your first Digimon.
```

Quando a pesquisa não encontrar resultados, mostrar um estado vazio específico para a busca e manter o termo pesquisado.

## 6. Detalhes do Digimon

Ao selecionar uma instância da coleção, abrir sua tela individual. A estrutura deve se inspirar quase integralmente na hierarquia da tela de detalhes do Pokémon GO, adaptando conteúdo e identidade visual.

### 6.1 Hierarquia visual

1. Botão de voltar para a coleção.
2. Arco de CP circular, ligeiramente maior que o círculo de fundo da ilustração e sobreposto à sua borda, com preenchimento proporcional ao level individual.
3. Ilustração do Digimon em tamanho grande, centralizada dentro de um círculo perfeitamente proporcional.
4. Nome da instância com o CP ao lado, no mesmo alinhamento.
5. Atributo da espécie/variante, exibido no lugar onde Pokémon GO apresenta os tipos de Pokémon.
6. Data da captura centralizada logo abaixo do atributo.
7. Seção `EVALUATION` com a classificação por estrelas e os três IVs.
8. Seção `TRAINING`, imediatamente abaixo de Evaluation e acima de Attacks, exibindo Digital Energy, Species Code da espécie, custo do próximo Power Up e previsão de CP.
9. Seção `ATTACKS` com os ataques fast e charged da instância.

O CP deve permanecer legível e visualmente associado ao nome apresentado. A ilustração deve manter sua proporção original com `object-fit: contain`.

- O nome exibido é o apelido individual, quando definido; caso contrário, é o nome da espécie.
- Um ícone de lápis ao lado do nome abre um modal para editar o apelido; o
  campo de entrada não substitui o nome na tela de detalhes.
- O modal apresenta o campo de texto e os botões de salvar/cancelar alinhados
  pelo centro vertical. O painel compartilhado não possui borda, usa padding de
  16 px e apresenta inputs com fundo azul para manter o contraste.
- Salvar um valor vazio remove o apelido e restaura o nome da espécie.
- O apelido pertence à instância capturada, é persistido em `nickname` na coleção remota por uma ação autenticada do backend e não altera o cadastro da espécie.
- A busca da coleção considera o apelido e o nome da espécie; a ordenação por nome considera o nome exibido.

### 6.2 Atributo da espécie

Mostrar o atributo da espécie/variante, não os tipos/taxonomia do Digimon.

Atributos previstos:

- `Data`
- `Vaccine`
- `Virus`
- `No Attribute`, quando a fonte de dados indicar explicitamente ausência de atributo.

O atributo deve ser um campo explícito da definição da espécie/variante e deve ser exibido com a etiqueta `ATTRIBUTE`.

No catálogo In-Training atual, Dorimon declara `attribute: 'No Attribute'` e é apresentado como `NO ATTRIBUTE`. Não classificar Dorimon como Data apenas por semelhança de nome com DORUmon.

Uma variante com atributo próprio deve apontar para a definição correspondente. Não deduzir o atributo pelo nome, estágio ou campo/família.

### 6.3 IVs visíveis

Exibir três valores diretamente na seção `STATS` da tela de detalhes. O level permanece como dado individual e determina o preenchimento do arco de CP, mas não deve ser exibido numericamente nesta tela:

| Indicador | Campo         | Escala |
| --------- | ------------- | ------ |
| ATTACK    | `ivs.attack`  | 0–15   |
| DEFENSE   | `ivs.defense` | 0–15   |
| STAMINA   | `ivs.stamina` | 0–15   |

- Mostrar o valor numérico e uma barra visual de 0 a 15 para cada atributo.
- Os três IVs aparecem juntos, sem exigir taps adicionais.
- O componente deve tolerar instâncias antigas ou Digimons que ainda não possuam `ivs`.
- Quando o campo não existir, exibir zero usando exatamente o fallback no ponto de leitura: `digimon.ivs?.attack || 0`, `digimon.ivs?.defense || 0` e `digimon.ivs?.stamina || 0`.
- Novos tokens recebem level aleatório entre 1 e 30, em passos de 0,5, e IVs independentes entre 0 e 15. Os valores são definidos na geração do token, permanecem iguais ao sair e reabrir sua captura e são persistidos na coleção após uma captura bem-sucedida.
- A estrutura de dados deve tipar `ivs` como opcional para manter compatibilidade com instâncias antigas retornadas pelo backend que ainda não possuam esse campo.

### 6.4 Informações não disponíveis

Não inventar informações só para preencher espaços da tela de Pokémon GO.

Na implementação atual, não exibir:

- HP, enquanto não existir cálculo de HP integrado aos dados da instância.
- Peso, altura e gênero, porque esses dados não existem no contrato atual.
- Habilidades, favorito ou transferência como ações funcionais.

A seção de treinamento permite aumentar o level em 0,5 até o máximo 50. O botão Power Up fica desabilitado quando o jogador não possui Digital Energy ou Species Codes suficientes. A previsão mostra o CP recalculado para o próximo level; o CP continua derivado e não é persistido.

O botão flutuante com ícone de lixeira, no canto inferior direito, envia a instância selecionada para `POST /api/players/digimons/decompose`. O backend remove a instância e concede exatamente +1 Species Code da própria espécie na mesma transação. A listagem é atualizada com o estado retornado pelo servidor.

### 6.5 Navegação

- O botão de voltar retorna à coleção, preservando a pesquisa e a posição de rolagem quando possível.
- Selecionar outro cartão abre os detalhes da outra instância.
- A tela mantém carregadas as instâncias anterior e próxima, além da instância atual, de acordo com a coleção filtrada e ordenada.
- Arrastar para a esquerda desloca o conteúdo atual e revela o próximo Digimon; arrastar para a direita revela o anterior.
- O conteúdo acompanha o movimento horizontal do ponteiro durante o arrasto. Ao soltar após o limite de navegação, o item vizinho desliza até ocupar a tela; abaixo do limite, o conteúdo retorna à posição original.
- Os vizinhos são recalculados a partir da ordenação e da pesquisa atuais. A navegação não ultrapassa os limites da coleção.
- Não criar modal adicional de avaliação: os IVs já ficam visíveis.
- Não exibir o botão do menu principal no rodapé durante os detalhes.

## 7. Contrato de dados e compatibilidade

A fonte de verdade é `players.state.collection` no backend. `usePlayerCollection` lê a coleção do estado remoto e executa mutações por ações autenticadas de domínio.

A preferência de ordenação pertence a `profile.digimonCollectionSort` no estado remoto do jogador, não aos registros individuais da coleção. Persistir método (`recent`, `name` ou `cp`) e direção (`ascending` ou `descending`) juntos, sem substituir o nome ou os demais campos do perfil.

O perfil remoto armazena `digitalEnergy` e `speciesCodes` (quantidade de Species Codes por ID de espécie). Na leitura, campos ausentes recebem os valores padrão `digitalEnergy: 0` e `speciesCodes: {}`.

A implementação precisa:

- Expor a coleção já carregada pelo hook à navegação.
- Continuar usando a instância capturada, com `id`, para abrir os detalhes.
- Adicionar ao tipo `CapturedDigimon` os campos opcionais `nickname`, `level` e `ivs` com `attack`, `defense` e `stamina` opcionais, preservando compatibilidade com instâncias antigas.
- Validar e preservar `nickname` ao carregar a coleção; registros antigos sem apelido continuam exibindo o nome da espécie.
- Adicionar ao tipo `DigimonSpecies` o atributo da espécie/variante.
- Validar IVs presentes ao ler registros persistidos, sem rejeitar registros antigos nos quais `ivs` não existe.
- Preservar nome, ID, data de captura, level e IVs existentes. O CP não é persistido; qualquer campo `cp` de registros antigos é descartado na leitura.
- Derivar o CP a cada exibição a partir dos atributos-base da espécie, level e IVs. Registros legados sem level exibem `CP —` até que tenham os dados necessários para o cálculo.
- Preservar o formato dos registros remotos e a compatibilidade de instâncias antigas; não usar `localStorage` como fonte de verdade da coleção.

O catálogo atual contém 38 espécies In-Training; quando não há atributo definido, os registros declaram `attribute: 'No Attribute'`. Para espécies desconhecidas, o componente deve possuir fallback visual seguro para a imagem, mas não inventar um atributo.

## 8. Arquitetura e responsabilidades

Seguir a arquitetura do Digimongo, criando cada componente em seu próprio diretório:

```text
src/Components/Main/Game/
  MainMenuButton/
  MainMenuScreen/
  DigimonCollectionScreen/
  DigimonDetailsScreen/
```

Os componentes devem ser pequenos, com estilos colocados ao lado deles e `index.ts` como entrada pública.

Responsabilidades:

- `Game`: manter o estado de navegação entre mapa, menu, coleção e detalhes; fornecer a coleção, os saldos do perfil e as ações de navegação/treinamento.
- `DigimonTrainingPanel`: apresentar custos e previsão do Power Up, sem conter regras de custo ou persistência.
- `Profile` system: persistir Digital Energy e Species Codes; conceder recompensas por captura e consumir recursos no treinamento.
- `Digimon` helpers: calcular custo do Power Up por level, fora dos componentes visuais.
- `MainMenuButton`: apresentar o botão circular no rodapé e comunicar sua ação.
- `MainMenuScreen`: apresentar as opções disponíveis e navegar para a coleção, Enciclopédia Digital, Research e Quests.
- `DigimonCollectionScreen`: pesquisa limpável, contagem, ordenação e grade sem cards de instâncias capturadas.
- `game-cp`: apresentação textual única do CP.
- `game-back-button`: posicionamento absoluto e efeitos compartilhados dos botões de voltar, fechar e desistir.
- `DigimonDetailsScreen`: exibir os dados da instância e do cadastro da espécie.
- `CapturedDigimon`: persistir dados individuais opcionais como IVs.
- `DigimonSpecies`: manter o atributo da espécie/variante.
- `Collection` system: manter leitura e gravação da coleção; não duplicar armazenamento dentro dos componentes.

Não mover regras de domínio para CSS ou componentes visuais. Não instalar bibliotecas novas.

## 9. Transições e interação

- A abertura do menu e a navegação entre mapa, menu, coleção e detalhes devem usar uma transição de tela com fade, além da animação de entrada da tela de destino.
- A transição de navegação usa 480 ms no modo normal. Todas as telas de destino usam animações de entrada de 420 ms, incluindo onboarding, menu, coleção, detalhes, captura e telas de localização/atividade. As durações são centralizadas em tokens compartilhados para evitar diferenças entre fluxos.
- As etapas do onboarding e a abertura/fechamento do modal de criação de perfil também devem ter transições. A confirmação do perfil aguarda a transição antes de trocar para o jogo.
- A transição não deve reinicializar o mapa nem a posição virtual do jogador.
- Enquanto menu, coleção ou detalhes estiverem abertos, joystick e botão principal do menu ficam ocultos e não recebem input.
- Fechamento pelo botão de voltar deve retornar ao nível anterior do fluxo, não sempre ao mapa.
- Usar botões semânticos, labels acessíveis, foco visível e suporte a teclado.
- Respeitar `prefers-reduced-motion`: manter fades perceptíveis de aproximadamente 350 ms e reduzir ou desativar movimentos decorativos contínuos.
- Não usar durações de `0.01ms` ou equivalentes nas transições de tela. A preferência de movimento reduzido não deve tornar a navegação instantânea.

## 10. Escopo e exclusões

Incluído:

- Botão centralizado de menu no rodapé.
- Menu com as opções `DIGIMONS`, `DIGITAL ENCYCLOPEDIA`, `RESEARCH` e `QUESTS`, todas sem ícones decorativos.
- Coleção persistida existente, apresentada em grade e com pesquisa.
- Tela de detalhes por instância.
- Exibição do atributo da espécie/variante.
- Exibição direta dos três IVs, com fallback 0 para valores ausentes.
- Training com Power Up, Digital Energy, Species Codes e CP previsto.
- Recompensas iniciais de captura e persistência do perfil e da coleção no backend.

Não incluído:

- XP e progressão de nível do jogador.
- HP e Hyper Training.
- Geração manual ou reroll de IVs depois que o token já foi criado.
- Favoritos, transferência, tags e filtros avançados.
- Codes de atributo e de campo/família como custo do Power Up.
- Batalhas e habilidades.
- Migração automática de dados legados locais para novas contas.

## 11. Critérios de aceite

- [ ] O botão de menu aparece centralizado no rodapé apenas no mapa livre.
- [ ] O botão usa um ícone de menu claro, tem estado de foco e nome acessível.
- [ ] O botão abre uma tela intitulada `MENU` com as opções DIGIMONS, DIGITAL ENCYCLOPEDIA, RESEARCH e QUESTS, sem ícones decorativos.
- [ ] Fechar o menu retorna ao mapa sem reinicializá-lo.
- [ ] `DIGIMONS` abre a coleção carregada de `GET /api/players/state`.
- [ ] A coleção mostra quantidade total, busca com botão X para limpar e grade de três colunas.
- [ ] Cada entrada sem card mostra CP, sprite 25% menor e nome.
- [ ] A coleção lista múltiplas instâncias da mesma espécie sem colisão de chave.
- [ ] A ordenação inclui Recent, Name e CP, com direção crescente e decrescente.
- [ ] Método e direção da ordenação são salvos em `profile.digimonCollectionSort` no backend e restaurados ao reabrir a coleção ou recarregar o jogo; perfis antigos sem preferência usam Recent/descending.
- [ ] O ícone do botão de ordenação corresponde ao método selecionado.
- [ ] A barra de rolagem fica na margem externa, separada das criaturas.
- [ ] A apresentação de CP é compartilhada entre captura, coleção e detalhes.
- [ ] Voltar/fechar e desistir ficam absolutos no canto superior esquerdo e compartilham os mesmos efeitos.
- [ ] As opções do menu do jogador não exibem ícones.
- [ ] RESEARCH apresenta as abas COMPOSE e PATTERNS, ambas com WORK IN PROGRESS e sem ícones no texto.
- [ ] RESEARCH apresenta as métricas PATTERNS FOUND e DIGIMONS COMPOSED.
- [ ] QUESTS pode ser aberto pelo menu e seu botão de voltar retorna ao menu principal.
- [ ] Pesquisa por nome funciona sem diferenciar maiúsculas/minúsculas.
- [ ] A tela apresenta estado vazio quando a coleção está vazia ou a pesquisa não encontra resultados.
- [ ] Selecionar um cartão abre os detalhes da instância correta.
- [ ] Os detalhes mantêm carregados o item anterior, o atual e o próximo; o arrasto acompanha o movimento horizontal e desliza para o vizinho, respeitando a ordenação, a pesquisa e os limites da coleção.
- [ ] Os detalhes apresentam o CP ao lado do nome, sprite, atributo e data de captura centralizada abaixo do atributo.
- [ ] O atributo vem da definição da espécie/variante, não de uma lista de tipos.
- [ ] Dorimon aparece com atributo `No Attribute` quando a espécie não declarar um Attribute na fonte; a apresentação textual segue o rótulo `NO ATTRIBUTE`.
- [ ] Level individual não é exibido textualmente nos detalhes; o arco circular de CP tem diâmetro ligeiramente maior que o círculo da ilustração, sobrepõe sua borda e preenche-se proporcionalmente ao level. Attack, Defense e Stamina aparecem na seção `STATS`, sem selo `IV` separado; o gradiente mantém a mesma escala de 0% a 100%, revelando apenas a porção correspondente ao IV.
- [ ] IVs ausentes em registros antigos aparecem como 0 por meio de `digimon.ivs?.{attribute} || 0`.
- [ ] Level e IVs são definidos na criação do token, não ao abrir a captura, e permanecem iguais se o jogador sair e voltar à captura.
- [ ] Nenhum modal ou clique adicional é necessário para consultar IVs.
- [ ] Registros antigos sem `level` ou `ivs` continuam carregando da coleção.
- [ ] `DECOMPOSE DIGIMON` remove a instância selecionada, concede exatamente +1 Species Code da própria espécie e retorna à listagem.
- [ ] Voltar dos detalhes retorna à coleção e mantém o contexto de pesquisa/rolagem quando possível.
- [ ] Abrir e fechar as telas não altera posição do jogador, mapa ou joystick.
- [ ] Mapa, menu, coleção, detalhes, captura, sucesso, onboarding, modal e carregamento possuem transições de entrada/saída apropriadas.
- [ ] `prefers-reduced-motion` mantém fades perceptíveis; nenhuma regra reduz transições de tela para `0.01ms`.
- [ ] Evaluation, Training e Attacks aparecem nessa ordem, com Training imediatamente entre Evaluation e Attacks.
- [ ] Training apresenta cada custo real do próximo Power Up no formato necessário / disponível, com o custo calculado para o level atual.
- [ ] Quando faltam recursos, a mensagem correspondente substitui POWER UP dentro do próprio botão; não há mensagem de falta de recursos fora dele.
- [ ] Cada captura concede 100 Digital Energy e 1 Species Code; os valores são persistidos no perfil.
- [ ] Power Up consome os dois recursos, persiste o novo level e respeita o limite 50.
- [ ] Power Up fica desabilitado quando falta qualquer um dos recursos ou o Digimon já está no level máximo.
- [ ] O ícone de lápis abre um modal para definir, editar e limpar o apelido de
      uma instância; o campo de entrada não substitui o nome nos detalhes.
- [ ] O input e os botões de salvar/cancelar no modal ficam centralizados
      verticalmente entre si.
- [ ] O apelido persiste após recarregar a aplicação e substitui o nome da espécie na coleção e nos detalhes; sem apelido, o nome da espécie é exibido.
- [ ] Nenhuma ação sem suporte (favoritar, digivolver, transferir) é apresentada como funcional.
- [ ] Build e `npm run format:check` passam.

## 12. Estado de implementação

**Estado atual:** coleção, busca, detalhes, ordenação, navegação, recompensas iniciais e Power Up implementados. Digital Energy e Species Codes ficam no perfil; cada captura concede 100 Digital Energy e 1 Code da espécie; o Power Up consome os recursos correspondentes ao level atual e aumenta 0,5 até 50. A tela de detalhes mantém as instâncias anterior e próxima montadas e usa deslocamento horizontal contínuo na navegação por carousel. O CP é derivado dos atributos-base, level e IVs em cada tela, sem ser armazenado no encontro ou na coleção; o level alimenta o arco de CP e a previsão do treinamento; decompor usa um controle flutuante de lixeira; o menu de ordenação permanece aberto ao selecionar opções; método e direção de ordenação são persistidos no perfil; as barras de rolagem internas ficam alinhadas à margem da tela.

### Nota sobre o padrão de CP

A branch atual ainda não contém uma tela ou componente de batalha. Para evitar introduzir um padrão visual sem referência disponível, o CP foi extraído para a classe compartilhada `game-cp`, reutilizando o formato textual `(CP N)` já usado na captura. A futura tela de batalha deverá reutilizar esse mesmo padrão.

## Estatísticas acumuladas do perfil

O perfil mantém estatísticas de toda a jornada, independentes da coleção atual. Remover ou decompor um Digimon não reduz os totais. Os Fields e Attributes aparecem em grades separadas, com ícone e contador por categoria; os títulos usam `TOTAL DIGIMONS COLLECTED BY FIELDS` e `TOTAL DIGIMONS COLLECTED BY ATTRIBUTES`. `No Attribute` é exibido como `NO ATTRIBUTE`.

- `totalDigimonsCaught`: total de capturas bem-sucedidas.
- `speciesCaught`: conjunto de IDs de espécies capturadas.
- `fieldsCaught`: conjunto de Fields distintos entre as espécies capturadas.
- `attributesCaught`: conjunto de Attributes distintos capturados, incluindo `No Attribute` como `NO ATTRIBUTE`.
- `digitamasFound`: total de Digitamas adicionados ao inventário.
- `digitamasHatched`: total de Digitamas chocados.

Os conjuntos são acumulados sem duplicatas. Os contadores de Digitama são atualizados pelos eventos explícitos de descoberta e incubação.


## 13. Digivolução nos detalhes

A evolução é apresentada como um card dentro dos detalhes da instância, junto às demais informações da forma.

### 13.1 Encyclopedia

O card lista os destinos referenciados pelos `patternIds` da espécie. A Encyclopedia é somente informativa: não apresenta botão EVOLVE, não consulta saldo de recursos e não permite alterar a instância.

### 13.2 Collection

O mesmo card lista cada forma possível e apresenta o botão EVOLVE alinhado à direita. O botão abre um modal para o Pattern correspondente.

O modal apresenta todos os requisitos e a disponibilidade atual de cada recurso, a contribuição percentual por unidade, controles `+` e `-`, barra de progresso acumulado e ações CONFIRM/CANCEL. Cada requisito só pode ser selecionado até o limite que o jogador possui. CONFIRM é habilitado ao atingir 100% ou mais. CANCEL não altera a coleção nem os recursos.

### 13.3 Catálogo e estado

- `DigimonSpecies.patternIds` referencia Patterns estáticos de evolução.
- `patterns.json` declara `id`, `targetSpeciesId` e os requisitos com tipo, recurso, contribuição percentual e unidades por seleção.
- Patterns de evolução não são recompensas coletáveis nem composing patterns e não são armazenados no inventário ou em `discoveredPatterns`.
- O endpoint autenticado `POST /api/players/digimons/evolve` valida a composição e atualiza a coleção e o perfil em transação idempotente.
- A instância mantém o mesmo ID, level, IVs, nickname e data de captura; espécie, nome e ataques passam para a forma de destino.
