# AGENTS.md — Diretrizes obrigatórias de desenvolvimento

Este arquivo deve ser lido integralmente antes de qualquer tarefa que altere código, estilos, configuração ou estrutura do Digimongo. As instruções se aplicam a toda a aplicação e devem ser mantidas nas próximas sessões de desenvolvimento.

Antes de implementar uma funcionalidade:

1. Ler este arquivo.
2. Ler a documentação de gameplay e arquitetura diretamente relacionada à tarefa.
3. Inspecionar os componentes, hooks, tipos e helpers existentes que serão afetados.
4. Confirmar a branch de trabalho. Não desenvolver diretamente em `main`, não fazer merge, rebase, force-push ou deploy sem solicitação explícita.
5. Implementar em unidades pequenas, coerentes e verificáveis.

## 1. Referência arquitetural

A organização e a nomenclatura devem se inspirar no projeto **Into the Digital World**, adaptadas ao stack e às necessidades do Digimongo. Reutilizar seus padrões de clareza e separação de responsabilidades; não copiar sistemas ou abstrações sem necessidade.

### Componentes

Cada componente de interface deve ter seu próprio diretório:

```text
Components/
  ComponentName/
    ComponentName.component.tsx
    ComponentName.style.css
    index.ts
```

Regras:

- Usar PascalCase no nome do componente, diretório e arquivo.
- O arquivo principal deve terminar em `.component.tsx`.
- Os estilos devem ficar ao lado do componente em `.style.css`.
- O arquivo `index.ts` deve expor a API pública do diretório.
- Usar named exports; evitar exports default para componentes.
- Extrair componentes menores quando tiverem responsabilidade própria, reutilização real ou complexidade visual independente.
- Não criar abstrações genéricas prematuramente nem concentrar telas inteiras em um único componente.
- Os componentes de `src/DesignSystem` devem ser independentes de regras específicas de gameplay.
- Componentes de tela coordenam apresentação e callbacks; regras de domínio ficam fora deles.

### Tamanho e decomposição de componentes

- Meta obrigatória de revisão: cada arquivo `.component.tsx` deve ter **até 100
  linhas**. Ultrapassar 100 linhas exige avaliar e justificar a permanência do
  conteúdo no mesmo componente; o padrão esperado é decompor.
- Componentes devem ser pequenos, coesos, reutilizáveis quando houver reutilização
  real e fáceis de compreender isoladamente.
- Um componente deve ter uma responsabilidade visual ou de interação clara.
  Componentes de tela devem compor subcomponentes, não implementar seções
  inteiras, fluxos de domínio e detalhes de infraestrutura no mesmo arquivo.
- Extrair seções com estrutura, estado, comportamento ou complexidade visual
  próprios para diretórios de componente independentes, seguindo o padrão
  `.component.tsx`, `.style.css` e `index.ts`.
- Extrair lógica de domínio e regras de gameplay para helpers; extrair coordenação
  de estado, efeitos e ciclo de vida para hooks.
- Reutilizar componentes existentes antes de criar equivalentes. Quando houver
  JSX repetido com a mesma finalidade, avaliar um componente compartilhado.
- Não atingir o limite por meio de microcomponentes artificiais, wrappers sem
  significado, fragmentação de uma única responsabilidade ou abstrações que
  aumentem o acoplamento. A divisão deve melhorar a leitura e a manutenção.
- Componentes auxiliares não devem ser declarados dentro do módulo de outro
  componente quando tiverem responsabilidade ou ciclo de vida próprios; devem
  ter módulo independente.

### Atomic Design — obrigatório

Todos os componentes de aplicação devem ser organizados diretamente em uma destas categorias:

```text
src/Components/
  atoms/
  molecules/
  organisms/
  templates/
  pages/
```

- **Atoms:** unidades visuais fundamentais, sem composição de outras partes da aplicação.
- **Molecules:** combinações coesas de átomos que executam uma função de interface.
- **Organisms:** seções completas da interface, compostas por átomos e moléculas.
- **Templates:** estruturas de página e layouts reutilizáveis, sem conteúdo de uma tela específica.
- **Pages:** telas concretas, conectadas aos dados e aos sistemas da aplicação.

Cada componente deve estar em exatamente uma camada. Classificar pela responsabilidade real, não pelo tamanho, nome atual ou consumidor. Não manter diretórios adicionais por área ou domínio abaixo dessas camadas.

O `DesignSystem`, mantido diretamente em `src/` e independente de gameplay, fica restrito a primitivos compartilhados, conceitualmente pertencentes à camada de atoms. Não duplicar um primitivo no `DesignSystem` e em `Components/atoms`.

Um elemento nativo isolado, como um `span`, não justifica por si só um componente. Criar um átomo somente quando houver semântica, apresentação, comportamento, acessibilidade ou reutilização próprios.

### GameData e catálogos

- Cada entidade individual deve ter um arquivo `.ts` próprio no diretório do domínio, com sufixo semântico. O nome-base preserva o identificador canônico do catálogo: Digimons mantêm a grafia oficial em PascalCase (`Agumon.digimon.ts`, `DORUmon.digimon.ts`); catálogos com identificadores normalizados usam kebab-case (`san-no-awa-fast.attack.ts`, `digimental-courage.item.ts`, `baumon-to-loogamon.pattern.ts`); `ReferenceAttacks` preserva os identificadores estáveis em minúsculas (`drillhornspecial.reference-attack.ts`). Não alterar a grafia de nomes oficiais nem inventar separadores para IDs que não os possuem.
- O `index.ts` do domínio exporta explicitamente as entidades desse diretório. Não criar arquivos que apenas reexportem módulos intermediários sem agregar uma API útil.
- Não manter catálogos de entidades como grandes arrays JSON quando cada entrada pode ser um arquivo tipado individual.
- Pools, perfis, modificadores, pontos e áreas de spawn são dados de domínio exclusivos do backend. Não manter cópias desses dados no frontend.
- O frontend recebe instâncias já resolvidas em `WorldSnapshot.spawns` pelo `world.snapshot`; não seleciona espécies, aplica pesos/modificadores nem gera encontros naturais.
- Não usar `catalog-manifest`; a lista de entidades é determinada pelos exports do diretório do domínio.

### Sistemas, helpers e domínio

Organizar código por responsabilidade, seguindo a separação usada no Into the Digital World:

```text
src/
  Assets/
    main.css
    reset.css
    vars.css
  Components/
    atoms/
    molecules/
    organisms/
    templates/
    pages/
  DesignSystem/
  stores/
  Helpers/
    Systems/
      SystemName/
        useSystemFeature.hook.ts
        index.ts
    DomainName/
      helperName.helper.ts
      anotherHelper.helper.ts
      index.ts
  Constants/
  Types/
public/
  digimons/
```

- `DesignSystem` fica diretamente em `src/DesignSystem`, fora de `Components`.
- Os componentes de aplicação ficam exclusivamente nas cinco camadas de Atomic Design; não manter agrupamentos paralelos por área (`Global`, `Main`, `Game`) ou diretórios de contexto que recriem hierarquias arbitrárias.
- Os diretórios de cada componente ficam como irmãos dentro da camada correspondente. Nunca aninhar um componente no diretório de outro.
- CSS global e tokens ficam em `src/Assets`; estilos específicos permanecem ao lado dos componentes.
- Imagens estáticas servidas sem import ficam em `public/<categoria>`, organizadas por finalidade, como `public/digimons`.
- Hooks de React ficam em `Helpers/Systems/<System>` e seguem o padrão `use<Name>.hook.ts`.
- Cada função helper deve ter seu próprio arquivo `<name>.helper.ts`; não agrupar várias funções independentes em um único arquivo por domínio.
- Funções puras e utilitários sem estado ficam em `Helpers/<Domain>`.
- Configurações imutáveis ficam em `Constants`.
- Tipos compartilhados ficam em `Types`, com nomes explícitos e sufixo `.type.ts`.
- Não colocar regras de gameplay dentro de componentes de apresentação.
- Não acessar APIs externas, armazenamento ou DOM em helpers que deveriam ser funções puras.
- Manter uma única fonte de verdade para cada estado. Não duplicar estado derivável.
- Stores Zustand ficam em `src/stores`, separados dos hooks de integração e dos helpers. Um store representa somente estado/ações realmente compartilhados; dados remotos permanecem no TanStack Query.

## 2. Convenções de nomenclatura

Todos os nomes de diretórios e todos os nomes-base de arquivos do código da aplicação usam **PascalCase**. Não misturar camelCase, kebab-case ou snake_case em nomes de arquivos ou diretórios. As extensões técnicas (`.ts`, `.tsx`, `.css`, `.json`, `.md`, `.png` etc.) permanecem em minúsculas.

### Diretórios

- Todas as camadas de Atomic Design usam PascalCase: `Atoms`, `Molecules`, `Organisms`, `Templates` e `Pages`.
- Cada diretório de componente usa PascalCase e fica diretamente dentro de sua camada: `Components/Organisms/DataView`. Não criar subdiretórios por domínio dentro das camadas nem aninhar um componente no diretório de outro.
- Diretórios de componentes do `DesignSystem` usam PascalCase: `DesignSystem/DataGrid`.
- Diretórios de domínio e sistema usam PascalCase: `Helpers/Systems/PlayerCloud`, `Helpers/DigimonEvolution`, `GameData/ReferenceAttacks` e `Stores`.
- Novos diretórios dentro de `src` sempre usam PascalCase, inclusive diretórios de stores, assets, helpers, tipos e dados.
- Diretórios exigidos com grafia fixa por ferramentas ou runtimes (por exemplo, `src`, `.github` e diretórios de dependências) preservam o nome exigido. Essa exceção não se aplica a diretórios criados pela aplicação.

### Arquivos

Todo o nome-base do arquivo, incluindo o segmento que identifica sua responsabilidade, usa PascalCase. Somente a extensão real do formato permanece minúscula.

| Responsabilidade         | Padrão                          | Exemplo                                               |
| ------------------------ | ------------------------------- | ----------------------------------------------------- |
| Componente               | `ComponentName.Component.tsx`   | `DataView.Component.tsx`                              |
| Estilo do componente     | `ComponentName.Style.css`       | `DataView.Style.css`                                  |
| Story do componente      | `ComponentName.Stories.tsx`     | `DataView.Stories.tsx`                                |
| Tipo local do componente | `ComponentName.Type.ts`         | `DataView.Type.ts`                                    |
| Hook React               | `UseFeatureName.Hook.ts`        | `UsePlayerProfile.Hook.ts`                            |
| Função helper            | `FunctionName.Helper.ts`        | `GetPlayerLevel.Helper.ts`                            |
| Store Zustand            | `StoreName.Store.ts`            | `GameNavigation.Store.ts`                             |
| Módulo de estado         | `StateName.State.ts`            | `PlayerCloudSession.State.ts`                         |
| Classe de erro           | `ErrorName.Error.ts`            | `PlayerCloudRequestError.Error.ts`                    |
| Tipo compartilhado       | `TypeName.Type.ts`              | `DigimonField.Type.ts`                                |
| Entidade Digimon         | `SpeciesName.Digimon.ts`        | `Agumon.Digimon.ts`, `DoruMon.Digimon.ts`             |
| Entidade de catálogo     | `EntityName.EntityType.ts`      | `DigimentalCourage.Item.ts`, `SanNoAwaFast.Attack.ts` |
| Ataque de referência     | `AttackName.ReferenceAttack.ts` | `Drillhornspecial.ReferenceAttack.ts`                 |
| Textos de interface      | `DomainName.Texts.ts`           | `Authentication.Texts.ts`                             |
| Barrel                   | `Index.ts`                      | `Components/Organisms/DataView/Index.ts`              |

Regras complementares:

- Componentes, diretórios, arquivos, tipos, hooks, helpers, stores e entidades nomeados em arquivos seguem PascalCase. Identificadores dentro do código continuam seguindo suas regras próprias de linguagem: variáveis/funções em camelCase e constantes em SCREAMING_SNAKE_CASE.
- Os sufixos semânticos (`Component`, `Style`, `Stories`, `Type`, `Hook`, `Helper`, `Store`, `State`, `Error`, `Item`, `Attack`, `Pattern`, `Digimon`, `ReferenceAttack`, `Texts`) também usam PascalCase.
- Não usar `index.ts`; barrels públicos chamam-se `Index.ts`.
- Preservar no conteúdo os IDs, valores, nomes oficiais e chaves de domínio. A conversão do nome do arquivo para PascalCase não altera dados, IDs, exports nem nomes de espécies.
- Ao renomear arquivos ou diretórios, atualizar todos os imports, exports, referências dinâmicas, configurações, stories, scripts e caminhos de assets afetados no mesmo conjunto de mudança.
- Arquivos que ferramentas externas exigem com nome literal (por exemplo, `package.json`, `tsconfig.json`, `.gitignore` e workflows em `.github`) são exceções técnicas; não criar novos arquivos da aplicação usando essas convenções.

### Classes CSS

Classes CSS não são nomes de arquivos nem diretórios. Elas continuam em kebab-case, sem BEM, sem classes condicionais empilhadas e com estados expressos por atributos `data-*`.

Cada elemento do DOM deve ter no máximo uma classe CSS. Manter classes semânticas, estáveis e escopadas pelo componente. Variantes compartilhadas devem ser expressas por props semânticas e atributos `data-*`

## 3. Formatação e organização do código

Prettier é obrigatório. A configuração do Digimongo deve seguir o estilo utilizado no Into the Digital World:

- 2 espaços de indentação.
- Sem ponto e vírgula.
- Aspas simples em JavaScript/TypeScript.
- Sem vírgula final.
- Imports ordenados e separados em grupos.
- Uma linha em branco entre grupos de imports.
- Uma linha em branco entre blocos lógicos distintos.
- JSX organizado em blocos por responsabilidade, sem espaçamento excessivo entre elementos relacionados.
- Não compactar componentes inteiros em uma única expressão quando isso prejudicar a leitura.
- Não reformatar manualmente contra o resultado do Prettier.

Ordem dos imports:

1. React e APIs do React.
2. Dependências externas.
3. Tipos compartilhados.
4. Constantes.
5. Helpers e sistemas.
6. Componentes internos.
7. Arquivo de estilo, sempre por último.

Os imports devem manter os grupos visualmente separados por uma linha em branco. Em todos os arquivos `.component.tsx` de `src/Components` e `src/DesignSystem`, imports internos devem usar caminhos absolutos pelo alias `@/`, incluindo componentes, tipos, helpers, constantes e estilos. Imports internos relativos (`./` e `../`) não são permitidos nesses arquivos.

- O alias `@/` deve apontar para `src` em `tsconfig.app.json` e `vite.config.ts`; não criar aliases paralelos.

## 4. Estilos e interface

- Manter estilos junto ao componente que os utiliza.
- Meta obrigatória de revisão: cada arquivo `.style.css` deve ter **até 100
  linhas**. Ultrapassar esse tamanho exige revisar a separação visual e justificar
  por que os estilos permanecem no mesmo componente.
- Folhas de estilo grandes devem ser reduzidas dividindo a interface em
  subcomponentes semanticamente independentes, cada um com seu próprio diretório
  e stylesheet; não espalhar fragmentos sem coesão.
- Agrupar regras por responsabilidade visual e manter os seletores escopados ao
  componente. Não manter estilos de múltiplas seções independentes em uma única
  folha apenas por conveniência.
- Manter estilos globais, reset e variáveis em `src/Assets`.
- Manter imagens estáticas em `public`, separadas por categoria; não deixar arquivos de imagem soltos dentro de `src`.
- Reutilizar tokens e variáveis CSS existentes antes de criar valores duplicados.
- Valores fixos de espaçamento, tipografia, ícones, controles, bordas, raios, dimensões e tempos de transição/animação devem ser definidos como tokens em `src/Assets/Vars.css` e consumidos por `var()`. Não deixar literais dimensionais (`px`) ou temporais (`ms`/`s`) nos stylesheets, inclusive para medidas exclusivas de um componente ou ilustração.
- Reutilizar tokens globais existentes sempre que houver equivalência semântica. Quando um valor se repetir em componentes diferentes e ainda não houver token equivalente, criar um token compartilhado nomeado pela finalidade comum.
- A interface usa `--ui-transition-duration` como tempo padrão de transição. Durações específicas de comportamento, como efeitos de captura ou ciclos de animação, também devem usar tokens semânticos globais; não inserir durações literais nos stylesheets.
- Reduzir tokens removendo somente definições sem consumidores, consolidando tokens duplicados ou equivalentes e reutilizando escalas compartilhadas. Não reduzir a contagem transferindo valores fixos para literais CSS. Larguras de conteúdo devem continuar limitadas aos quatro níveis (`small`, `medium`, `large` e `expanded`), além das dimensões-base da viewport do jogo.
- Unidades de viewport (`vw`, `vh`, `dvw`, `dvh` e equivalentes) são permitidas como exceção quando a medida acompanha diretamente os limites ou o cálculo de escala da viewport, como a superfície que ocupa a janela. Não usá-las para dimensionar componentes fixos dentro do viewport do jogo; esses valores continuam em `px` por meio de tokens. Percentuais permanecem permitidos apenas para preenchimento fluido, proporções relativas ao contêiner e alinhamentos dependentes do tamanho do contêiner. `rem` e `em` não devem definir medidas dimensionais. Tempos de animação usam `ms`/`s` em tokens, não `px`.
- Não introduzir props/atributos `variant`, `gutter`, `spacing`, `contentSpacing` ou equivalentes sem diferença real de comportamento ou semântica. Variações que só alteram um gap/padding de um único consumidor pertencem ao CSS do componente dono.
- As telas do jogo devem compartilhar o contrato único de `GameScreenLayout`; não duplicar props de espaçamento nem criar variantes paralelas da mesma área rolável.
- Priorizar layouts responsivos para touchscreen e desktop.
- Respeitar safe areas em dispositivos móveis.
- Usar estados de foco visíveis e semântica acessível.
- Interações de mouse e toque devem funcionar por Pointer Events quando aplicável.
- Animações devem ter cleanup.
- Valores dinâmicos de apresentação podem usar CSS custom properties; não espalhar estilos inline estáticos.
- Não adicionar dependências visuais ou bibliotecas sem necessidade demonstrável.

## 4.1 Localização de textos

- Todo texto visível ao jogador deve ficar em catálogos de idioma dentro de `src/GameData/Texts/<Language>`, seguindo a organização do Into the Digital World.
- Componentes e hooks devem obter textos com `getTexts`, de `src/Helpers/Language`; não inserir cópias literais em JSX, atributos acessíveis, títulos, placeholders, mensagens de erro ou notificações.
- Textos compartilhados ficam agrupados por domínio em arquivos `*.texts.ts`, exportados pelo `index.ts` do idioma.
- Use chaves explícitas e parâmetros nomeados no formato `{{NAME}}` para valores dinâmicos. Não concatenar frases localizadas em componentes.
- Strings com interpolação JavaScript devem usar template literals (crases) e interpolação real, como `Hello ${content}`; não escrever `{content}` como placeholder literal dentro de uma string entre aspas simples.
- Para textos localizados em `*.texts.ts` com tokens substituídos por `getTexts` (ex.: `{{NAME}}`), usar template literals com crases, preservando os tokens; não trocar esses marcadores por `${NAME}` nem alterar o contrato do helper.
- Não manter `General` como diretório intermediário quando for a única subdivisão do idioma; os arquivos `*.texts.ts` ficam diretamente em `src/GameData/Texts/<Language>`, com o `index.ts` do idioma exportando-os.
- `getTextLocale` fornece a localidade para datas e formatação dependente do idioma.
- Nomes próprios, nomes de espécies e dados fornecidos pelo jogador não são textos de interface e não devem ser traduzidos automaticamente.
- Ao adicionar um idioma, criar seu catálogo completo, registrá-lo em `src/Constants/Language.constants.ts` e incluí-lo no mapa de traduções de `getTexts`.
- Se um texto novo não existir no catálogo, a implementação está incompleta; não usar strings literais como fallback silencioso.

## 5. React e TypeScript

- Manter TypeScript em modo strict; não introduzir `any` para contornar contratos.
- Definir tipos explícitos para props e contratos de domínio.
- Preferir componentes pequenos com props claras.
- Usar hooks para ciclo de vida, sincronização com APIs do navegador e coordenação de sistemas.
- Não executar efeitos colaterais durante render.
- Limpar timers, listeners, observers e animações no cleanup.
- Tratar erros de armazenamento e APIs do navegador sem deixar a interface em estado inconsistente.
- Não depender de valores de estado obsoletos dentro de callbacks ou animações.
- Evitar efeitos redundantes e atualizações de estado deriváveis.

## 6. Qualidade e validação

Ao concluir cada unidade de trabalho:

1. Executar Prettier em todos os arquivos alterados.
2. Executar `npm run format:check`.
3. Executar `npm run build`.
4. Executar lint e testes quando existirem scripts correspondentes.
5. Revisar imports, exports, nomes de classes, acessibilidade e cleanup de efeitos.
6. Verificar a contagem de linhas de todos os arquivos `.component.tsx` e
   `.style.css` alterados. Arquivos acima de 100 linhas devem ser decompostos ou
   ter uma exceção técnica explicitamente justificada.
7. Informar exatamente o que foi alterado e quais verificações foram executadas.

Não afirmar que build, lint ou testes passaram sem executá-los. Se o ambiente disponível não permitir a execução, declarar a limitação e fazer revisão estática do código.

## 7. Escopo, commits e comunicação

- Trabalhar na branch de desenvolvimento já estabelecida; não mudar para `main` por conveniência.
- Não fazer merge, rebase, force-push, alterar base de PR ou deploy sem solicitação explícita.
- Dividir alterações por responsabilidade e produzir commits pequenos, com mensagens descritivas.
- Não misturar refatorações não relacionadas à tarefa.
- Atualizar a documentação quando o comportamento ou contrato do sistema mudar.
- Reportar checkpoints objetivos: arquivos alterados, comportamento entregue, verificações executadas e pendências/bloqueios.
- Se uma etapa estiver bloqueada, explicar o motivo e não repetir tentativas sem mudança de abordagem.

## 8. Documentação funcional obrigatória

Antes de alterar onboarding, ler:

- `docs/gameplay/onboarding.md`

Antes de alterar encontros, captura ou coleção, ler:

- `docs/gameplay/digimon-capture.md`

Antes de alterar mapa, GPS ou spawns, ler:

- `docs/research/pokemon-go-spawn-system.md`

Quando uma alteração cruzar mais de um domínio, ler todos os documentos aplicáveis. A implementação deve respeitar as decisões documentadas; divergências devem ser registradas no documento antes ou junto da alteração.
