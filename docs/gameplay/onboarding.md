# Fluxo de primeiro acesso e criação de perfil

**Status:** especificação funcional da primeira versão  
**Escopo:** onboarding local, sem autenticação ou backend

## 1. Objetivo

Definir a experiência apresentada quando o jogador abre o Digimongo pela primeira vez, coleta seu nome e segue para o carregamento da localização.

Nesta primeira versão, a criação de conta é apenas a criação de um perfil local no navegador. Não há cadastro remoto, senha, autenticação ou sincronização entre dispositivos.

O perfil será salvo em `localStorage`, usando a chave `digimongo_profile`. Esse registro servirá como base para futuras informações do jogador.

## 2. Fluxo geral

O fluxo depende da existência de um perfil válido no armazenamento local.

```text
Abertura do jogo
       |
       v
Existe um perfil válido em localStorage?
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
Salvar digimongo_profile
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
6. O jogo salva o perfil em `localStorage`.
7. Somente depois da gravação bem-sucedida, o jogo apresenta **Taking you to the Digital World** e inicia o fluxo de localização.

### 2.2 Próximas aberturas

Quando `digimongo_profile` já contiver um perfil válido, o jogo não deve reapresentar Welcome, Create new account, diálogo ou modal de nome.

O fluxo deve seguir diretamente para **Taking you to the Digital World**.

## 3. Tela de boas-vindas

A tela de boas-vindas é o ponto de entrada para jogadores sem perfil salvo.

### Conteúdo

- Título: **WELCOME TO DIGIMON GO!**
- Ação principal: **CREATE NEW ACCOUNT**

### Comportamento

- É exibida somente quando não existe um perfil local válido.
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
4. Salvar o JSON em `localStorage` com a chave `digimongo_profile`.
5. Após confirmar a gravação, fechar o modal e avançar para **Taking you to the Digital World**.

Se a gravação falhar, o jogo não deve avançar para a localização como se o perfil tivesse sido salvo. O modal deve continuar disponível e apresentar um erro compreensível.

## 6. Persistência local

### Chave

```text
digimongo_profile
```

### Estrutura inicial

O valor armazenado deve ser uma string JSON representando um objeto:

```json
{
  "name": "Nome do jogador"
}
```

Exemplo de gravação:

```ts
const profile = {
  name: playerName.trim()
}

localStorage.setItem('digimongo_profile', JSON.stringify(profile))
```

### Por que armazenar um objeto

Embora o perfil tenha somente o nome nesta primeira versão, armazená-lo como objeto deixa espaço para acrescentar futuramente outras propriedades do jogador sem alterar o formato básico do armazenamento.

A chave `digimongo_profile` deve continuar sendo a entrada principal do perfil local. Novos dados poderão ser adicionados ao objeto conforme os sistemas forem implementados.

Depois que o jogador alterar a ordenação da coleção, o objeto também pode conter a preferência `digimonCollectionSort`, com o método (`recent`, `name` ou `cp`) e a direção (`ascending` ou `descending`). Essa propriedade é opcional: perfis antigos contendo somente `name` continuam válidos, e uma preferência ausente ou inválida usa Recent/descending.

Exemplo após salvar uma preferência:

```json
{
  "name": "Nome do jogador",
  "digimonCollectionSort": {
    "method": "name",
    "direction": "ascending"
  }
}
```

### Leitura e validação na inicialização

Ao iniciar:

1. Ler `digimongo_profile`.
2. Se a chave não existir, tratar como primeiro acesso.
3. Se existir, tentar interpretar o JSON.
4. Considerar o perfil válido quando o valor for um objeto com `name` preenchido após normalização.
5. Se o JSON estiver inválido ou o nome estiver ausente/vazio, não considerar o perfil válido e apresentar a tela de boas-vindas.
6. Se `digimonCollectionSort` estiver ausente ou inválido, manter o perfil válido e usar a ordenação padrão Recent/descending.

A leitura inválida não deve levar o jogo diretamente ao carregamento da localização.

## 7. Tela de entrada no Mundo Digital

A tela **TAKING YOU TO THE DIGITAL WORLD** é a etapa imediatamente posterior à existência de um perfil válido. Ela apresenta um checklist com o carregamento da localização do jogador e dos pontos de interesse (POIs) do mapa.

### Quando deve aparecer

- Depois que um novo perfil tiver sido gravado com sucesso; ou
- Na inicialização de uma sessão futura, quando um perfil válido já estiver salvo.

### Comportamento

- Exibir indicadores giratórios nos itens do checklist enquanto cada etapa estiver em andamento. Os indicadores devem continuar girando independentemente da preferência de movimento reduzido do sistema.
- Apresentar dois itens simples no checklist, sem cards ou contornos: **FIND YOUR LOCATION** e **LOAD POINTS OF INTEREST**.
- Não exibir subtítulo ou descrição abaixo do título durante o carregamento. Em caso de erro, apresentar somente a mensagem de falha e a ação para tentar novamente.
- Marcar a localização como concluída somente depois que o navegador retornar coordenadas válidas.
- Marcar os pontos de interesse como concluídos somente depois que a fonte GeoJSON `pokestops` terminar de carregar.
- Manter a tela visível até que as duas etapas estejam concluídas e o mapa esteja inicializado.
- Se a localização falhar, mostrar a mensagem de erro e permitir uma nova tentativa. O item da localização deve indicar falha e os POIs permanecem pendentes até que exista uma posição válida.
- Não exibir esta tela antes de existir um perfil válido.

## 8. Estados e transições

| Estado            | Condição de entrada               | Próxima ação                                                 |
| ----------------- | --------------------------------- | ------------------------------------------------------------ |
| `BOOT`            | Abertura do jogo                  | Verificar `digimongo_profile`.                               |
| `WELCOME`         | Perfil ausente ou inválido        | **CREATE NEW ACCOUNT** leva a `DIALOG`.                      |
| `DIALOG`          | Jogador iniciou criação de perfil | **CONTINUE** abre `NAME_MODAL`.                              |
| `NAME_MODAL`      | Modal aberto                      | Nome válido confirmado leva a `PREPARING_WORLD` após salvar. |
| `PREPARING_WORLD` | Perfil válido já existe           | Carregar a localização e os pontos de interesse do mapa.     |

A falha ao persistir o perfil mantém o jogador em `NAME_MODAL`; não deve ocorrer uma transição prematura para `PREPARING_WORLD`.

## 9. Critérios de aceite

- [ ] Uma instalação sem `digimongo_profile` abre em **WELCOME TO DIGIMON GO!**.
- [ ] A tela inicial apresenta **CREATE NEW ACCOUNT**.
- [ ] Selecionar essa ação abre a tela de diálogo.
- [ ] A tela de diálogo apresenta somente **DIALOG IN PROGRESS** e **CONTINUE**.
- [ ] **CONTINUE** aparece na parte inferior e tem tratamento visual de ação textual.
- [ ] Selecionar **CONTINUE** abre o modal de nome.
- [ ] O modal apresenta texto, input e botão nessa ordem.
- [ ] Não é possível salvar um nome vazio ou composto somente por espaços.
- [ ] O nome é salvo em `localStorage` na chave `digimongo_profile`, como propriedade `name` de um objeto JSON.
- [ ] **TAKING YOU TO THE DIGITAL WORLD** só aparece depois de existir um perfil válido.
- [ ] A tela apresenta um checklist para localização e pontos de interesse.
- [ ] A localização só é marcada como concluída depois do retorno de coordenadas válidas.
- [ ] Os pontos de interesse só são marcados como concluídos depois que a fonte GeoJSON for carregada.
- [ ] A tela desaparece somente após as duas etapas e a inicialização do mapa serem concluídas.
- [ ] Em aberturas futuras, um perfil válido pula as telas de onboarding e segue para **TAKING YOU TO THE DIGITAL WORLD**.
- [ ] Um valor ausente ou inválido no armazenamento não é tratado como perfil válido.

## 10. Fora do escopo desta versão

- Cadastro em servidor, autenticação, senha ou e-mail.
- Múltiplos perfis no mesmo navegador.
- Sincronização entre dispositivos.
- Edição ou exclusão do perfil.
- Outros dados de perfil além do nome e da preferência de ordenação da coleção documentada.
- Conteúdo narrativo definitivo para o diálogo.

## 11. Páginas visitadas e introduções de primeira visita

O perfil mantém `seenPages`, uma lista de identificadores de páginas já visitadas. Na primeira visita a uma página com introdução, o jogo exibe o modal explicativo. Ao selecionar **CONTINUE**, o identificador é adicionado à lista. Visitas posteriores não exibem novamente o modal.

- POI: explica provisoriamente que pontos de interesse são locais do Mundo Digital onde o jogador pode coletar recompensas e descobrir atividades.
- Dungeon: explica provisoriamente que dungeons são locais especiais com desafios e oportunidades de exploração; funcionalidades adicionais serão implementadas posteriormente.
- Cada modal apresenta título, descrição e a ação **CONTINUE**. Não utiliza ícones.
- Os identificadores atuais são `poi`, `dungeon`, `research` e `quests`.
- Cada página mantém seu próprio estado de visita; ver uma página não marca as demais como vistas.
- Perfis antigos são migrados: `hasSeenPoiIntroduction` e `hasSeenDungeonIntroduction` são convertidos para `poi` e `dungeon` em `seenPages`, sem perder os demais dados.
