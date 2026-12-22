# Primeiro acesso, autenticação e criação de perfil

**Status:** fluxo implementado com autenticação por e-mail e senha.  
**Escopo:** entrada, autenticação, introdução pós-autenticação, perfil remoto e entrada no Mundo Digital.

## 1. Tela inicial e autenticação

Quando não existe uma sessão autenticada válida, a aplicação apresenta a tela Welcome com as ações **SIGN IN** e **CREATE NEW ACCOUNT**.

- **SIGN IN** abre diretamente o formulário de login.
- **CREATE NEW ACCOUNT** abre diretamente o formulário de cadastro.
- A escolha define o modo inicial do formulário; não há introdução intermediária antes da autenticação.
- A tela Welcome é apresentada novamente sempre que o jogador não estiver autenticado. Não existe uma chave persistente de primeira interação.

Se já houver uma sessão válida, a aplicação restaura a sessão e segue para o jogo sem solicitar login novamente.

## 2. Cadastro e login

A autenticação é feita por e-mail e senha antes de entrar no jogo.

- Cadastro: `POST /api/auth/register`.
- Login: `POST /api/auth/login`.
- O e-mail precisa ser válido e a senha deve ter pelo menos 8 caracteres.
- O backend encaminha as credenciais ao Supabase Auth.
- O fluxo esperado de cadastro retorna uma sessão imediatamente, sem exigir confirmação por e-mail. Se o provedor não devolver tokens, a interface apresenta o estado de confirmação de e-mail.

Após autenticar, o frontend armazena:

- `access_token` em `digimongo_player_session_token`.
- `refresh_token` em `digimongo_player_refresh_token`.

O `access_token` é enviado no cabeçalho `Authorization: Bearer` às rotas protegidas. Ele possui expiração; a aplicação renova a sessão por `POST /api/auth/refresh` com o refresh token. A renovação ocorre na inicialização quando o access token não é aceito e periodicamente durante uma sessão ativa.

Ao sair, a aplicação limpa os dois tokens e o estado remoto mantido em memória. Na próxima abertura, sem uma sessão válida, a tela Welcome é apresentada novamente.

## 3. Primeiro acesso ao jogo e nome do jogador

Depois da autenticação, o frontend carrega `GET /api/players/state`.

- Se o perfil remoto já tiver um nome válido, o jogador prossegue diretamente para a preparação do Mundo Digital.
- Se o perfil não tiver nome, o jogo apresenta a introdução do Gennai.
- Ao selecionar **CONTINUE** na introdução, o jogo abre o modal para definir o nome.
- O nome é normalizado removendo espaços externos e deve conter de 1 a 24 caracteres.
- O cliente envia o nome por `PATCH /api/players/state`.
- O modal só fecha e o fluxo só avança depois que a API confirmar o salvamento.
- Em caso de falha, o jogador permanece no modal e recebe uma mensagem de erro.

O perfil inicial é criado com o nome e os valores padrão de progressão, incluindo `availableGifts: 0`. O cliente não define saldos, XP, códigos, estatísticas ou inventário.

## 4. Persistência e autoridade do backend

O PostgreSQL é a fonte de verdade dos dados do jogador. A linha em `players` é associada ao usuário autenticado identificado pelo access token.

A coluna `players.state` contém:

- `profile`: nome, recursos, XP, estatísticas, streaks e preferências.
- `collection`: Digimons capturados e seus dados individuais.
- `spawnState`: encontros individuais e encontros descartados.

O estado é carregado por `GET /api/players/state`. O `PATCH /api/players/state` aceita exclusivamente preferências editáveis do perfil:

- `profile.name`.
- `profile.seenPages`, com os IDs `poi`, `dungeon`, `research` e `quests`.
- `profile.digimonCollectionSort.method` e `profile.digimonCollectionSort.direction`.

Coleção, níveis, XP, Digital Energy, Codes, estatísticas, streaks, cooldowns e estado dos spawns não podem ser sobrescritos pelo PATCH. Essas alterações usam ações de domínio autenticadas:

- `POST /api/players/captures`: captura um spawn e calcula as recompensas no servidor.
- `POST /api/players/access-points/interactions`: coleta um Access Point.
- `POST /api/players/digimons/decompose`: decompõe uma instância e concede 1 Species Code.
- `POST /api/players/digimons/power-up`: valida custos, consome recursos e aumenta o nível em 0,5.
- `POST /api/players/digimons/nickname`: altera somente o apelido da instância.

As ações com consumo ou concessão de recursos usam `Idempotency-Key` para que uma repetição de requisição não duplique efeitos.

Ao autenticar uma conta, o frontend limpa as antigas chaves locais de perfil, coleção e estado de spawn. Não há restauração ou migração automática do progresso local antigo para a nova conta.

## 5. Tela de entrada no Mundo Digital

A tela **TAKING YOU TO THE DIGITAL WORLD** é apresentada depois que a sessão autenticada e o perfil com nome válido estiverem disponíveis. Ela acompanha a preparação da localização e dos Access Points.

- Apresentar **FIND YOUR LOCATION** e **LOAD ACCESS POINTS**.
- Marcar cada etapa como concluída somente depois que a operação correspondente terminar com sucesso.
- Se a localização falhar, mostrar a mensagem de erro e permitir uma nova tentativa.
- Manter a tela até que a localização, os Access Points e a inicialização do mapa estejam concluídos.
- Não avançar para o mapa se a sessão ou o perfil remoto não puderem ser carregados.

## 6. Estados e transições

| Estado                 | Condição de entrada                       | Próxima ação                                      |
| ---------------------- | ----------------------------------------- | ------------------------------------------------- |
| `WELCOME`              | Não existe sessão válida                  | Escolher Sign In ou Sign Up                       |
| `AUTHENTICATION`       | Jogador escolhe uma opção na tela Welcome | Enviar login ou cadastro                          |
| `SESSION_RESTORE`      | Existem tokens de sessão                  | Validar access token ou renovar com refresh token |
| `PROFILE_INTRODUCTION` | Sessão válida e perfil sem nome           | Exibir introdução do Gennai                       |
| `PROFILE_NAME`         | Jogador continua a introdução             | Solicitar nome e aguardar confirmação da API      |
| `PREPARING_WORLD`      | Sessão e perfil com nome válidos          | Carregar localização e Access Points              |
| `GAME`                 | Mundo inicializado                        | Entrar no mapa                                    |

A falha ao salvar o nome mantém o jogador em `PROFILE_NAME`. A falha de autenticação ou restauração mantém o jogador fora do jogo e retorna à tela Welcome.

## 7. Páginas visitadas e introduções de primeira visita

O perfil mantém `seenPages`, uma lista de identificadores de páginas já visitadas. Ao selecionar **CONTINUE** em uma introdução, o identificador correspondente é adicionado ao perfil remoto.

- Access Point: `poi`.
- Dungeon: `dungeon`.
- Research: `research`.
- Quests: `quests`.

Cada página mantém seu próprio estado de visita. O `PATCH /api/players/state` valida esses quatro identificadores e não aceita outros valores.

## 8. Critérios de aceite

- [ ] Sem sessão válida, a aplicação sempre apresenta a tela Welcome.
- [ ] Sign In abre diretamente o formulário de login.
- [ ] Sign Up abre diretamente o formulário de cadastro.
- [ ] Não existe chave de localStorage para controlar a exibição da tela Welcome.
- [ ] A sessão é armazenada com access token e refresh token.
- [ ] Uma sessão válida é restaurada sem reapresentar o login.
- [ ] Quando o access token não é aceito, o frontend tenta renová-lo usando o refresh token.
- [ ] Uma conta sem nome remoto apresenta a introdução do Gennai depois da autenticação.
- [ ] O botão Continue da introdução abre o modal de nome.
- [ ] O modal só fecha depois da confirmação bem-sucedida de `PATCH /api/players/state`.
- [ ] Falhas de persistência mantêm o modal aberto e exibem erro.
- [ ] O backend identifica o jogador pelo usuário autenticado; o cliente não envia ID de jogador.
- [ ] O PATCH aceita somente nome, preferências de ordenação e IDs de páginas visitadas permitidos.
- [ ] Coleção, progressão, recursos, estatísticas e estado dos spawns são atualizados por ações de domínio.
- [ ] Logout remove access token, refresh token e estado remoto em memória.
- [ ] O loading do Mundo Digital só começa com sessão e perfil válidos.

## 9. Fora do escopo

- Migração automática dos dados de sessões anônimas antigas para contas novas.
- Transferência de progresso entre contas.
- Recuperação de senha e gerenciamento de e-mail.
- Funcionalidades de gameplay de Digitamas, ainda não implementadas.
