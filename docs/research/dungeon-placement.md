# Distribuição de dungeons no Digimon GO

A distribuição geográfica de dungeons usa os Access Points existentes como âncoras. Não cria coordenadas artificiais nem mantém arquivos locais de POIs ou dungeons.

## Referência espacial

A pesquisa sobre Pokémon GO identificou a utilização de células S2 em duas escalas:

- **S2 L17:** referência de granularidade para organizar Access Points.
- **S2 L14:** região usada pelo Digimon GO para dividir o cálculo em áreas estáveis.

A semelhança com Pokémon GO é apenas uma referência de organização espacial. Os limites de quantidade observados naquele jogo não são usados como regra do Digimon GO.

## Regra adotada

O backend calcula a distribuição a partir dos Access Points persistidos no PostgreSQL:

1. Cada Access Point válido é candidato a âncora e mantém suas coordenadas originais.
2. Os candidatos são agrupados pela célula S2 L14.
3. Dentro de cada célula, a seleção gulosa determinística escolhe a âncora que cobre a maior quantidade de Access Points ainda não cobertos, repetindo até cobrir todo o grupo.
4. Um Access Point está coberto quando existe uma dungeon a no máximo **200 metros** dele.
5. Empates são resolvidos por hash FNV-1a do identificador estável do Access Point; o ID lexical desempata colisões.

A distribuição é calculada separadamente por célula L14. Assim, o resultado de uma região não depende de quais células vizinhas estão incluídas no snapshot enviado ao jogador. Cada Access Point de uma célula com dados fica a até 200 metros de uma dungeon; células sem Access Points não recebem pontos inventados.

## Fonte de dados e sincronização

- A fonte única é a tabela de Access Points no PostgreSQL.
- A importação/sincronização de Access Points pertence ao backend (npm run db:sync:access-points).
- O backend calcula as dungeons ao montar o snapshot do mundo. Não cria tabela de dungeons, arquivo local ou dataset separado.
- O world.snapshot envia Access Points, dungeons e spawns juntos.
- O formato de coleção de pontos usado na mensagem é apenas o contrato de dados consumido pelo MapLibre em memória; não é um arquivo armazenado no frontend.

## Implementação

A regra está em src/access-points/dungeon-distribution.helper.ts no repositório digimongo-backend. O serviço consulta os Access Points das células relevantes em uma única consulta SQL e passa os registros ao helper de distribuição.

A versão do algoritmo é incrementada quando a estratégia de seleção muda. A saída é ordenada por célula e ID, e a escolha é independente da ordem de retorno do PostgreSQL.

## Limites conhecidos

A regra garante cobertura em relação aos Access Points importados. Ela não garante uma dungeon em áreas sem Access Points cadastrados, e não corrige lacunas na origem geográfica. A cobertura da cidade depende da qualidade e abrangência dos dados sincronizados no PostgreSQL.

A regra de 200 metros é um limite de cobertura, não uma exigência de colocar dungeons em uma grade geométrica regular. As dungeons continuam sendo posicionadas somente em Access Points existentes.
