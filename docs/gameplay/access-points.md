# Access Points

**Status:** ações de coleta executadas no backend.  
**Escopo:** descoberta no mapa, atualização de posição, alcance, cooldown e recompensas.

## 1. Consulta e apresentação

Os Access Points são locais persistentes do mundo. A descoberta no mapa usa o snapshot unificado enviado pela conexão WebSocket autenticada. Não há uma chamada REST separada para buscar células de Access Points nem uma carga independente do GeoJSON de Dungeons.

Enquanto a experiência do mapa está ativa, o cliente mantém uma conexão WebSocket autenticada em `/api/realtime` e envia a posição a cada 5 segundos. Na primeira posição, o backend obtém Access Points e Dungeons em uma consulta ao catálogo e resolve os Spawns. Quando qualquer conjunto precisa ser atualizado, envia uma única mensagem `world.snapshot` contendo `accessPoints`, `dungeons` e `spawns`. Access Points e Dungeons são renovados quando muda a região S2; Spawns são renovados após 600 metros de deslocamento (intervalo mínimo de 10 segundos) ou quando o snapshot chega a 60 segundos. A presença é gravada a cada 15 segundos ou após 40 metros, respeitando o intervalo mínimo de 5 segundos.

A conexão é autenticada com o access token da sessão. Quando ela cai ou atinge a duração máxima da Function na Vercel, o cliente reconecta com backoff e envia a posição atual novamente. A presença e os encontros continuam persistidos no PostgreSQL; o backend não depende do estado em memória da conexão.

## 1.1. Visibilidade e interação no mapa

Access Points, Dungeons e encontros Digimon seguem o mesmo raio de visibilidade e interação de 80 metros. A posição real do marcador é usada para validar o clique. Os três tipos de marcador ficam ocultos enquanto a velocidade do jogador ultrapassa o limite de interação do mundo (3 m/s), e gestos de rotação do mapa não devem disparar seleções.

Embora os dados tenham origens e regras de domínio distintas, o mapa recebe os três conjuntos no mesmo `world.snapshot`. O backend deriva Dungeons deterministicamente dos Access Points nas células S2 de nível 14 e mantém os conjuntos não alterados em cache na sessão WebSocket.

## 2. Condições de coleta

A coleta é realizada por `POST /api/players/access-points/interactions`.

O corpo contém somente:

```json
{ "accessPointId": "..." }
```

O usuário é identificado pelo access token no cabeçalho `Authorization: Bearer`. O cliente não envia ID de jogador, quantidade de recompensa, saldo, EXP ou cooldown.

O backend exige:

- Access Point existente e marcado como disponível.
- Posição do jogador registrada nos últimos 45 segundos.
- Distância de no máximo 80 metros entre a última posição registrada e o Access Point.
- Cooldown de cinco minutos desde a última coleta bem-sucedida.

A ação usa o cabeçalho `Idempotency-Key`. Repetições da mesma requisição retornam o resultado anterior, sem duplicar recompensas.

## 3. Recompensas

A coleta concede:

- 50 EXP base.
- Bônus diário de EXP: 500 EXP no primeiro evento de Access Point do dia; 2500 EXP no sétimo dia consecutivo.
- Bônus diário de Digital Energy: 10 unidades no primeiro evento do dia; 25 unidades no sétimo dia consecutivo.

Os streaks de Access Points são independentes dos streaks de captura. A data é calculada no fuso `America/Sao_Paulo`. Uma segunda coleta no mesmo dia não concede novamente o bônus diário, mas continua sujeita ao cooldown de cinco minutos.

O cooldown, o progresso diário e as recompensas são calculados no backend e persistidos na mesma transação. Cada coleta bem-sucedida concede um Gift até o limite de 20, incrementando `profile.availableGifts`; o saldo não é armazenado em `player_inventory`. Quando há espaço, a Digitama é escolhida entre as nove definições específicas de Field e registrada em `state.digitamas` com `digitamaId` e data de descoberta. Ela não entra em `player_inventory` e aparece somente na seção própria de Digitamas da Collection. O limite de 9 é verificado dentro da transação que coleta o Access Point.

## 4. Limites da validação de localização

O backend valida a distância usando as coordenadas reportadas pelo navegador. Isso bloqueia coletas baseadas somente em um ID arbitrário, mas não constitui prova criptográfica de presença física: um cliente modificado pode falsificar a localização.

## 5. Resposta, notificações e interface

A resposta de `POST /api/players/access-points/interactions` contém `rewards` e `cooldownUntil`, além do estado atualizado do jogador. A resposta confirmada pela request é a única fonte dos valores exibidos nas notificações de recompensa.

O `useGameNotifications` é o controller global de notificações e é o único responsável por formatar e enfileirar os toasts. Depois do sucesso da request, o fluxo de interação entrega o resultado retornado ao controller global; ele gera avisos separados de EXP base, bônus diário, Digital Energy, Digitama e itens usando exclusivamente os campos recebidos em `result.rewards`. Os toasts de Access Point não somam parcelas nem exibem um total de EXP. Não inferir recompensas comparando snapshots do perfil, calcular quantidades no frontend ou manter lógica de toast dentro da tela de Access Point.

A tela de Access Point controla somente o estado da ação, o erro de salvamento e a apresentação do cooldown retornado. Ela não mantém uma lista de recompensas após a coleta.

A interface não deve incrementar recursos nem calcular cooldown localmente como fonte de verdade. A conexão WebSocket é somente o canal de presença e sincronização de mundo; coleta, captura e demais ações transacionais continuam usando endpoints autenticados com as validações e chaves de idempotência existentes.
