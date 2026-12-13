# Access Points

**Status:** ações de coleta executadas no backend.  
**Escopo:** descoberta no mapa, atualização de posição, alcance, cooldown e recompensas.

## 1. Consulta e apresentação

Os Access Points são locais persistentes do mundo. A consulta ao backend retorna os pontos da região solicitada; o frontend não calcula recompensas nem altera o inventário por conta própria.

O mapa informa a posição do jogador ao backend:

- Na inicialização da experiência de mapa.
- A cada 15 segundos enquanto o mapa está ativo.
- Quando o jogador retorna à aba do jogo.

A posição é associada à conta autenticada e armazenada com o horário de registro.

## 2. Condições de coleta

A coleta é realizada por `POST /api/players/access-points/interactions`.

O corpo contém somente:

```json
{ "accessPointId": "..." }
```

O usuário é identificado pelo access token no cabeçalho `Authorization: Bearer`. O cliente não envia ID de jogador, quantidade de recompensa, saldo, XP ou cooldown.

O backend exige:

- Access Point existente e marcado como disponível.
- Posição do jogador registrada nos últimos 45 segundos.
- Distância de no máximo 80 metros entre a última posição registrada e o Access Point.
- Cooldown de cinco minutos desde a última coleta bem-sucedida.

A ação usa o cabeçalho `Idempotency-Key`. Repetições da mesma requisição retornam o resultado anterior, sem duplicar recompensas.

## 3. Recompensas

A coleta concede:

- 50 XP base.
- Bônus diário de XP: 500 XP no primeiro evento de Access Point do dia; 2500 XP no sétimo dia consecutivo.
- Bônus diário de Digital Energy: 10 unidades no primeiro evento do dia; 25 unidades no sétimo dia consecutivo.

Os streaks de Access Points são independentes dos streaks de captura. A data é calculada no fuso `America/Sao_Paulo`. Uma segunda coleta no mesmo dia não concede novamente o bônus diário, mas continua sujeita ao cooldown de cinco minutos.

O cooldown e as recompensas são calculados no backend e persistidos na mesma transação.

## 4. Limites da validação de localização

O backend valida a distância usando as coordenadas reportadas pelo navegador. Isso bloqueia coletas baseadas somente em um ID arbitrário, mas não constitui prova criptográfica de presença física: um cliente modificado pode falsificar a localização.

## 5. Resposta e interface

A resposta da ação contém o estado atualizado do jogador, as recompensas e o timestamp `cooldownUntil`. O frontend atualiza o estado remoto a partir dessa resposta e apresenta a recompensa ao jogador.

A interface não deve incrementar recursos nem calcular cooldown localmente como fonte de verdade.
