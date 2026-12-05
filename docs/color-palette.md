# Paleta de cores

A aplicação usa uma única paleta global em `src/Assets/vars.css`. Componentes e camadas do MapLibre reutilizam as mesmas dez cores-base:

| Token               | Cor      | Valor     |
| ------------------- | -------- | --------- |
| `--palette-navy`    | Navy     | `#081a35` |
| `--palette-blue`    | Azul     | `#0875c9` |
| `--palette-cyan`    | Ciano    | `#36dce9` |
| `--palette-yellow`  | Amarelo  | `#dfa620` |
| `--palette-orange`  | Laranja  | `#f05424` |
| `--palette-violet`  | Violeta  | `#44346f` |
| `--palette-green`   | Verde    | `#0c765f` |
| `--palette-magenta` | Magenta  | `#e66bff` |
| `--palette-white`   | Branco   | `#fff`    |
| `--palette-red`     | Vermelho | `#ef4444` |

Não criar tokens para variações de texto, superfícies, componentes, estados ou camadas individuais do mapa. Quando uma cor precisar de transparência ou mistura, usar a cor-base correspondente com `color-mix()` diretamente no estilo.

Uma nova cor só deve entrar na paleta quando houver uma necessidade visual que não possa ser atendida pelas cores existentes.
