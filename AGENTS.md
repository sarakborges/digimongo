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
- Reservar `src/GameData/Catalogs` para conjuntos de dados do mundo e composições que sejam catálogos de fato, como wild Digimon pools, nests e configurações equivalentes.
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

A nomenclatura é definida pela responsabilidade do módulo. Não aplicar uma única convenção de caixa a todos os caminhos.

### Diretórios

- As cinco camadas de Atomic Design usam nomes fixos em minúsculas: `atoms`, `molecules`, `organisms`, `templates` e `pages`.
- Cada diretório de componente é nomeado em PascalCase e fica diretamente dentro de sua camada: `Components/organisms/DataView`. Não criar subdiretórios por domínio dentro das camadas nem aninhar um componente no diretório de outro.
- Os diretórios de componentes do `DesignSystem` também usam PascalCase: `DesignSystem/DataGrid`.
- Diretórios de domínio/sistema em `Helpers` e `GameData` usam PascalCase: `Helpers/Systems/PlayerCloud`, `Helpers/DigimonEvolution`, `GameData/ReferenceAttacks`.
- Os diretórios-raiz definidos pela arquitetura mantêm exatamente a grafia estabelecida: `Assets`, `Components`, `Constants`, `DesignSystem`, `GameData`, `Helpers`, `Types` e `stores`.
- Diretórios de idioma usam o código adotado pelo projeto em PascalCase, como `Texts/En`. Não criar `General` ou outra pasta intermediária quando ela for a única subdivisão; os arquivos de texto ficam diretamente no diretório do idioma.
- Categorias em `public` usam kebab-case, por exemplo `public/digimons`.

### Arquivos

| Responsabilidade | Padrão | Exemplo |
| --- | --- | --- |
| Componente | `ComponentName.component.tsx` | `DataView.component.tsx` |
| Estilo do componente | `ComponentName.style.css` | `DataView.style.css` |
| Story do componente | `ComponentName.stories.tsx` | `DataView.stories.tsx` |
| Tipo local do componente | `ComponentName.type.ts` | `DataView.type.ts` |
| Hook React | `useFeatureName.hook.ts` | `usePlayerProfile.hook.ts` |
| Função helper | `functionName.helper.ts` | `getPlayerLevel.helper.ts` |
| Store Zustand | `storeName.store.ts` | `gameNavigation.store.ts` |
| Módulo de estado | `stateName.state.ts` | `playerCloudSession.state.ts` |
| Classe de erro | `ErrorName.error.ts` | `PlayerCloudRequestError.error.ts` |
| Tipo compartilhado | `TypeName.type.ts` | `DigimonField.type.ts` |
| Entidade de GameData | `<catalog-key>.<entity-type>.ts` | `Agumon.digimon.ts`, `digimental-courage.item.ts` |
| Textos de interface | `DomainName.texts.ts` | `Authentication.texts.ts` |
| Barrel público | `index.ts` | `Components/organisms/DataView/index.ts` |

Regras complementares:

- Componentes, tipos e classes de erro usam PascalCase. Funções, variáveis, propriedades, hooks, stores e módulos de estado usam camelCase. Constantes globais usam SCREAMING_SNAKE_CASE.
- Arquivos de componentes, estilos, stories e tipos locais repetem exatamente o nome PascalCase do componente/diretório. Não abreviar nem introduzir variações de caixa entre o diretório e seus arquivos.
- Tipos usados por um único componente podem ficar em seu diretório como `ComponentName.type.ts`. Tipos compartilhados ficam em `src/Types`, em arquivos próprios `TypeName.type.ts`.
- Cada função helper fica em arquivo próprio. Não agrupar helpers independentes no mesmo módulo.
- Cada entidade individual de `GameData` fica em arquivo `.ts` próprio, com o identificador canônico do catálogo e sufixo semântico. Preservar a grafia oficial das espécies Digimon; usar kebab-case nos domínios com IDs normalizados e minúsculas nos identificadores estáveis de `ReferenceAttacks`. Catálogos e dados não usam `.tsx`.
- Não criar arquivos de passagem que apenas reexportem outro módulo, nem diretórios cujo único papel seja repetir o nome do domínio.
- Ao renomear, atualizar o caminho, o nome exportado quando aplicável, todos os imports, barrels, stories, títulos de stories e seletores CSS no mesmo conjunto de mudança.

### Classes CSS

Classes CSS usam nomes semânticos em kebab-case, escopados pelo componente. Seguir o padrão plano do Into the Digital World; o projeto não utiliza BEM.

Exemplos do padrão:

```css
.dialog {
}
.dialog-speaker {
}
.dialog-text {
}
.dialog-internal-text {
}
.dialog-hidden {
}
.start-screen-options {
}
.insert-player-name {
}
```

Regras para classes:

- Cada elemento do DOM deve ter **no máximo uma classe CSS**. Não empilhar a classe-base com classes de estado, layout ou aparência; não montar arrays de classes, usar `join` ou alternar `className` condicionalmente.
- Usar uma única classe semântica e estável para identificar o elemento/componente. Estados, posições e diferenças de apresentação devem ser expressos por atributos `data-*`.
- Variantes dos componentes de `DesignSystem` devem ser declaradas por props semânticas, como `variant` e `size`, e refletidas em atributos `data-*`. Não usar `className` arbitrário para personalizar esses componentes.
- Primitivos compartilhados do design system, como `Button`, `Input` e `Modal`, não devem expor passagem livre de `className`; adicionar uma variante/prop explícita quando uma necessidade de apresentação for realmente compartilhada.
- Não usar delimitadores BEM `__` ou `--` em novas classes.
- Manter os nomes semânticos e específicos do componente; não usar nomes vagos como `.wrapper`, `.container`, `.content` ou `.active` sem contexto.
- Usar nesting dos estilos quando isso melhorar a leitura; no CSS atual, manter seletores explícitos e próximos ao componente.
- Não depender de seletores globais para estilizar componentes.
- Não usar IDs como mecanismo de estilização.
- Não criar classes para elementos que não precisem de estilo ou identificação própria.
- Ao alterar código legado, preservar classes existentes que não façam parte do escopo; renomeá-las apenas quando a migração estiver incluída na tarefa.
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
- Valores de espaçamento, tipografia, ícones, controles, bordas, raios e tempos de transição devem usar tokens de `src/Assets/vars.css` sempre que existir equivalência semântica. Não repetir valores em px/ms que já tenham token equivalente.
- Quando um valor se repetir em mais de um componente, criar um token nomeado pela finalidade compartilhada e aplicá-lo em todos os usos.
- Toda medida dimensional fixa deve ser expressa em `px` e definida como token em `src/Assets/vars.css`, inclusive coordenadas e dimensões exclusivas de ilustrações. Não deixar literais de medidas fixas nas folhas de estilo; usar o token correspondente.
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
