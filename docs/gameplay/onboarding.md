# Fluxo de primeiro acesso e criação de perfil

**Status:** especificação funcional da primeira versão  
**Escopo:** sessão anônima no backend, sem login humano

## 1. Objetivo

Definir a experiência apresentada quando o jogador abre o Digimongo pela primeira vez, coleta seu nome e segue para o carregamento da localização.

Nesta versão, o jogador não cria uma conta com e-mail ou senha. O frontend gera um token aleatório por instalação, e o backend usa esse token para restaurar uma sessão anônima. Perfil, coleção, Digitamas e estado dos encontros ficam no PostgreSQL. O token é o único dado do jogador mantido no `localStorage`; ele não permite recuperar a sessão em outro dispositivo.

## 2. Fluxo geral

O fluxo depende de uma sessão anônima válida e do perfil recuperado no backend.

```text
Abertura do jogo
       |
       v
Existe um token de sessão em localStorage?
       |
   +---+---+
   |       |
  Não     Sim
   |       |
   v       v
Welcome   Taking you to the Digital World
   |
   v
Create new account
   |
   v
Tela de diálogo
   |
   v
Continue
   |
   v
Modal de nome
   |
   v
POST /api/players/session
   |
   v
Taking you to the Digital World
```

### 2.1 Primeiro acesso

Quando o jogo não encontrar um perfil válido, deve apresentar a tela de boas-vindas.

1. O jogador seleciona **Create new account**.
2. O jogo faz a transição para a tela de diálogo.
3. A tela apresenta o texto **DIALOG IN PROGRESS** e a ação **CONTINUE**.
4. Ao selecionar **CONTINUE**, abre-se o modal de nome.
5. O jogador informa seu nome e confirma.
6. O jogo envia o perfil inicial e os dados legados para `POST /api/players/session`.
7. O backend persiste os dados no PostgreSQL; somente depois da resposta bem-sucedida o jogo inicia o fluxo de localização.

### 2.2 Próximas aberturas

Quando o token local restaurar uma sessão com perfil válido no backend, o jogo não deve reapresentar Welcome, Create new account, diálogo ou modal de nome.

O fluxo deve seguir diretamente para **Taking you to the Digital World**.

## 3. Tela de boas-vindas

A tela de boas-vindas é o ponto de entrada para jogadores sem perfil salvo.

### Conteúdo

- Título: **WELCOME TO DIGIMON GO!**
- Ação principal: **CREATE NEW ACCOUNT**

### Comportamento

- É exibida somente quando não existe uma sessão válida com perfil no backend.
- Selecionar **CREATE NEW ACCOUNT** inicia a transição para a tela de diálogo.
- A ação não cria imediatamente o perfil; a criação só acontece depois que o nome for informado e salvo.

## 4. Tela de diálogo

A tela de diálogo funciona como uma breve introdução antes da coleta do nome.

### Referência visual

A composição deve se inspirar nas telas de diálogo de missões do Professor em Pokémon GO, usando a imagem fornecida como referência de direção visual:

[Referência — Pokémon GO: Genetic Mastery, Step 1](https://storage.ghost.io/c/8d/80/8d800d5e-1ad8-4bcc-9fab-90c909a44a39/content/images/2026/07/pokemon-go-genetic-mastery-step-1.webp)

A referência orienta o estilo geral da apresentação e da interação. Não é uma instrução para copiar assets, personagens ou identidade visual de Pokémon GO.

### Conteúdo da primeira versão

- Texto único: **DIALOG IN PROGRESS**
- Ação textual: **CONTINUE**

Não haverá múltiplas falas, escolhas, ramificações ou sequência de diálogos nesta etapa.

### Comportamento visual e interação

- A tela deve seguir a linguagem visual das telas de diálogo/quest da referência.
- **CONTINUE** deve parecer uma ação textual, não um botão convencional com grande fundo ou contorno.
- A ação deve ficar na parte inferior da tela.
- Não usar **SKIP**: a ação desta etapa é **CONTINUE**.
- Selecionar **CONTINUE** abre o modal de nome.

## 5. Modal de nome do jogador

O modal coleta a única informação necessária para criar o perfil inicial.

### Conteúdo e ordem

1. Um texto solicitando o nome do jogador.
2. Um campo de texto para digitação.
3. Um botão para confirmar e salvar.

O texto exato da solicitação e o rótulo final do botão ainda podem ser definidos durante a implementação visual.

### Validação

- O campo deve ser obrigatório.
- Espaços no início e no fim devem ser removidos antes de salvar.
- Um valor vazio, inclusive composto somente por espaços, não pode ser salvo.
- Não há, nesta especificação, uma decisão final sobre limite máximo de caracteres.

### Confirmação

Ao confirmar um nome válido:

1. Normalizar o valor removendo espaços externos.
2. Criar o objeto de perfil.
3. Serializar o objeto como JSON.
4. Enviar o perfil para `PATCH /api/players/state` com o token da sessão.
5. Após a confirmação do backend, fechar o modal e avançar para **Taking you to the Digital World**.

Se o backend não confirmar a gravação, o jogo não deve avançar para a localização como se o perfil tivesse sido salvo. O modal deve continuar disponível e apresentar um erro compreensível.

## 6. Persistência e sessão do jogador

O estado de jogo é salvo no PostgreSQL do backend Digimongo. O frontend não grava mais perfil, coleção, Digitamas ou encontros no armazenamento local.

### Chave local

A única chave de jogador mantida no navegador é `digimongo_player_session_token`. Ela contém um token aleatório de 256 bits, codificado em Base64 URL-safe. O token é enviado em `POST /api/players/session` para criar ou restaurar a sessão. O banco armazena somente o hash SHA-256 do token.

### Estado no PostgreSQL

A coluna `players.state` contém o estado JSONB do jogador:

- `profile`: nome e preferências do jogador.
- `collection`: Digimons capturados e seus dados individuais.
- `digitamas`: Digitamas armazenados.
- `spawnState`: encontros individuais e encontros descartados.

No primeiro acesso após a migração, o frontend envia os dados legados encontrados nas antigas chaves locais para `POST /api/players/session`. As chaves antigas só são removidas depois que o backend confirmar a sessão. Nas próximas inicializações, o backend devolve o estado já persistido.

As alterações são enviadas por `PATCH /api/players/state`, com o token no cabeçalho `Authorization: Bearer`. Se não houver conexão, as alterações ficam pendentes em memória e o frontend tenta sincronizar novamente; a persistência depende da conexão com o backend.

### Limites da sessão anônima

O token representa uma instalação do navegador, não uma conta recuperável. Limpar os dados do site ou perder o token impede a recuperação da sessão. Não há login ou transferência de perfil entre dispositivos nesta versão.

## 7. Tela de entrada no Mundo Digital

A tela **TAKING YOU TO THE DIGITAL WORLD** é a etapa imediatamente posterior à existência de um perfil válido. Ela apresenta um checklist com o carregamento da localização do jogador e dos Access Points do mapa.

### Quando deve aparecer

- Depois que um novo perfil tiver sido gravado com sucesso; ou
- Na inicialização de uma sessão futura, quando um perfil válido já estiver salvo.

### Comportamento

- Exibir indicadores giratórios nos itens do checklist enquanto cada etapa estiver em andamento. Os indicadores devem continuar girando independentemente da preferência de movimento reduzido do sistema.
- Apresentar dois itens simples no checklist, sem cards ou contornos: **FIND YOUR LOCATION** e **LOAD ACCESS POINTS**.
- Não exibir subtítulo ou descrição abaixo do título durante o carregamento. Em caso de erro, apresentar somente a mensagem de falha e a ação para tentar novamente.
- Marcar a localização como concluída somente depois que o navegador retornar coordenadas válidas.
- Marcar os Access Points como concluídos somente depois que a fonte GeoJSON `pokestops` terminar de carregar.
- Manter a tela visível até que as duas etapas estejam concluídas e o mapa esteja inicializado.
- Se a localização falhar, mostrar a mensagem de erro e permitir uma nova tentativa. O item da localização deve indicar falha e os Access Points permanecem pendentes até que exista uma posição válida.
- Não exibir esta tela antes de existir um perfil válido.

## 8. Estados e transições

| Estado            | Condição de entrada                      | Próxima ação                                                                         |
| ----------------- | ---------------------------------------- | ------------------------------------------------------------------------------------ |
| `BOOT`            | Abertura do jogo                         | Restaurar sessão usando `digimongo_player_session_token` e carregar o perfil remoto. |
| `WELCOME`         | Sessão ausente ou perfil remoto inválido | **CREATE NEW ACCOUNT** leva a `DIALOG`.                                              |
| `DIALOG`          | Jogador iniciou criação de perfil        | **CONTINUE** abre `NAME_MODAL`.                                                      |
| `NAME_MODAL`      | Modal aberto                             | Nome válido confirmado leva a `PREPARING_WORLD` após confirmação da API.             |
| `PREPARING_WORLD` | Perfil remoto válido já existe           | Carregar a localização e os Access Points do mapa.                                   |

A falha ao persistir o perfil no backend mantém o jogador em `NAME_MODAL`; não deve ocorrer uma transição prematura para `PREPARING_WORLD`.

## 9. Critérios de aceite

- [ ] Uma instalação sem token de sessão válido ou sem perfil remoto abre em **WELCOME TO DIGIMON GO!**.
- [ ] A tela inicial apresenta **CREATE NEW ACCOUNT**.
- [ ] Selecionar essa ação abre a tela de diálogo.
- [ ] A tela de diálogo apresenta somente **DIALOG IN PROGRESS** e **CONTINUE**.
- [ ] **CONTINUE** aparece na parte inferior e tem tratamento visual de ação textual.
- [ ] Selecionar **CONTINUE** abre o modal de nome.
- [ ] O modal apresenta texto, input e botão nessa ordem.
- [ ] Não é possível salvar um nome vazio ou composto somente por espaços.
- [ ] O nome é persistido no PostgreSQL pela API e fica associado à sessão anônima.
- [ ] **TAKING YOU TO THE DIGITAL WORLD** só aparece depois de existir um perfil válido.
- [ ] A tela apresenta um checklist para localização e Access Points.
- [ ] A localização só é marcada como concluída depois do retorno de coordenadas válidas.
- [ ] Os Access Points só são marcados como concluídos depois que a fonte GeoJSON for carregada.
- [ ] A tela desaparece somente após as duas etapas e a inicialização do mapa serem concluídas.
- [ ] Em aberturas futuras, uma sessão válida com perfil remoto pula as telas de onboarding e segue para **TAKING YOU TO THE DIGITAL WORLD**.
- [ ] Um token ausente/inválido ou um perfil remoto ausente não é tratado como sessão válida.

## 10. Fora do escopo desta versão

- Cadastro humano com e-mail, senha ou provedor externo.
- Recuperação de sessão sem o token da instalação.
- Transferência automática de dados entre dispositivos.
- Múltiplos perfis no mesmo navegador.
- Edição ou exclusão da conta/sessão pelo usuário.
- Conteúdo narrativo definitivo para o diálogo.

## 11. Páginas visitadas e introduções de primeira visita

O perfil mantém `seenPages`, uma lista de identificadores de páginas já visitadas. Na primeira visita a uma página com introdução, o jogo exibe o modal explicativo. Ao selecionar **CONTINUE**, o identificador é adicionado à lista. Visitas posteriores não exibem novamente o modal.

- Access Point: explica provisoriamente que Access Points são locais do Mundo Digital onde o jogador pode coletar recompensas e descobrir atividades.
- Dungeon: explica provisoriamente que dungeons são locais especiais com desafios e oportunidades de exploração; funcionalidades adicionais serão implementadas posteriormente.
- Cada modal apresenta título, descrição e a ação **CONTINUE**. Não utiliza ícones.
- Os identificadores atuais são `poi`, `dungeon`, `research` e `quests`.
- Cada página mantém seu próprio estado de visita; ver uma página não marca as demais como vistas.
- Perfis antigos são migrados: `hasSeenPoiIntroduction` e `hasSeenDungeonIntroduction` são convertidos para `poi` e `dungeon` em `seenPages`, sem perder os demais dados.
