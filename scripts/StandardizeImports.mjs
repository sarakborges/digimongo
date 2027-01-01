import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync
} from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const root = process.cwd()
const sourceRoot = path.join(root, 'src')
const write = process.argv.includes('--write')
const ignoredDirectories = new Set(['node_modules', 'dist', 'coverage', '.git'])
const sourceExtensions = [
  '.d.ts', '.d.mts', '.d.cts',
  '.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs'
]
const assetExtensions = [
  '.css', '.scss', '.sass', '.less', '.json',
  '.svg', '.png', '.webp', '.jpg', '.jpeg', '.gif',
  '.woff', '.woff2', '.ttf', '.otf'
]
const supportedExtensions = [...sourceExtensions, ...assetExtensions]
const semanticSuffixes = new Set([
  'component', 'type', 'hook', 'helper', 'stories', 'style',
  'state', 'error', 'store', 'attack', 'item', 'pattern',
  'digimon', 'reference-attack', 'texts', 'constants',
  'context', 'motion'
])

if (!existsSync(sourceRoot)) {
  console.error('Diretório src não encontrado. Execute na raiz do repositório.')
  process.exit(1)
}

function toPosix(filePath) {
  return filePath.split(path.sep).join('/')
}

function isInsideSource(filePath) {
  const relative = path.relative(sourceRoot, filePath)
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))
}

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      return ignoredDirectories.has(entry.name) ? [] : collectFiles(absolute)
    }
    return entry.isFile() ? [absolute] : []
  })
}

function stripSourceExtension(filePath) {
  const extension = sourceExtensions.find(item =>
    filePath.toLowerCase().endsWith(item)
  )
  return extension ? filePath.slice(0, -extension.length) : filePath
}

function stripSemanticSuffix(fileName) {
  const match = fileName.match(/\.([^.]+)$/)
  if (!match || !semanticSuffixes.has(match[1].toLowerCase())) return fileName
  return fileName.slice(0, -(match[1].length + 1))
}

const allFiles = collectFiles(sourceRoot)
const filesByPath = new Map(
  allFiles.map(file => [path.resolve(file).toLowerCase(), file])
)
const sourceFiles = allFiles.filter(file =>
  sourceExtensions.some(extension => file.toLowerCase().endsWith(extension))
)
const filesByDirectory = new Map()

for (const file of allFiles) {
  const directory = path.dirname(file).toLowerCase()
  const files = filesByDirectory.get(directory) ?? []
  files.push(file)
  filesByDirectory.set(directory, files)
}

function findExistingFile(basePath) {
  const direct = [basePath]
  const hasKnownExtension = supportedExtensions.some(extension =>
    basePath.toLowerCase().endsWith(extension)
  )

  if (!hasKnownExtension) {
    for (const extension of supportedExtensions) {
      direct.push(basePath + extension)
    }
    for (const extension of sourceExtensions) {
      direct.push(path.join(basePath, 'Index' + extension))
      direct.push(path.join(basePath, 'index' + extension))
    }
  }

  const match = direct.find(candidate =>
    existsSync(candidate) && statSync(candidate).isFile()
  )
  if (match) {
    const canonicalPath = filesByPath.get(path.resolve(match).toLowerCase()) ?? match
    return { file: canonicalPath, ambiguous: false }
  }

  if (hasKnownExtension) return { file: null, ambiguous: false }

  const requestedName = stripSemanticSuffix(path.basename(basePath)).toLowerCase()
  const siblings = filesByDirectory.get(path.dirname(basePath).toLowerCase()) ?? []
  const semanticMatches = siblings.filter(file => {
    const actualName = stripSourceExtension(path.basename(file))
    return stripSemanticSuffix(actualName).toLowerCase() === requestedName
  })

  if (semanticMatches.length === 1) {
    return { file: semanticMatches[0], ambiguous: false }
  }

  return {
    file: null,
    ambiguous: semanticMatches.length > 1,
    candidates: semanticMatches
  }
}

function resolveModule(importer, specifier) {
  const suffixIndex = specifier.search(/[?#]/)
  const modulePath = suffixIndex < 0 ? specifier : specifier.slice(0, suffixIndex)
  const querySuffix = suffixIndex < 0 ? '' : specifier.slice(suffixIndex)
  const isAlias = modulePath.startsWith('@/') 
  const isRootRelative = modulePath.startsWith('/src/')
  const isRelative = modulePath.startsWith('.')

  if (!isAlias && !isRootRelative && !isRelative) return { ignored: true }

  const basePath = isAlias
    ? path.join(sourceRoot, modulePath.slice(2))
    : isRootRelative
      ? path.join(root, modulePath.slice(1))
      : path.resolve(path.dirname(importer), modulePath)

  if (!isInsideSource(basePath)) return { ignored: true }

  const result = findExistingFile(basePath)
  if (!result.file) {
    return {
      unresolved: true,
      ambiguous: result.ambiguous,
      candidates: result.candidates ?? [],
      specifier
    }
  }

  return {
    file: result.file,
    querySuffix,
    specifier
  }
}

function createModuleSpecifier(importer, target, querySuffix) {
  const targetWithoutExtension = assetExtensions.some(extension =>
    target.toLowerCase().endsWith(extension)
  )
    ? target
    : stripSourceExtension(target)

  const sameDirectory =
    path.dirname(importer).toLowerCase() === path.dirname(target).toLowerCase()

  const modulePath = sameDirectory
    ? './' + path.basename(targetWithoutExtension)
    : '@/' + toPosix(path.relative(sourceRoot, targetWithoutExtension))

  return modulePath + querySuffix
}

function getStringLiteral(node) {
  if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
    return node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)
      ? node.moduleSpecifier
      : null
  }

  if (
    ts.isCallExpression(node) &&
    node.arguments.length === 1 &&
    ts.isStringLiteral(node.arguments[0]) &&
    (
      node.expression.kind === ts.SyntaxKind.ImportKeyword ||
      (ts.isIdentifier(node.expression) && node.expression.text === 'require')
    )
  ) {
    return node.arguments[0]
  }

  return null
}

const updates = []
const unresolved = []

for (const file of sourceFiles) {
  const content = readFileSync(file, 'utf8')
  const source = ts.createSourceFile(
    file,
    content,
    ts.ScriptTarget.Latest,
    true
  )
  const edits = []

  function visit(node) {
    const literal = getStringLiteral(node)
    if (literal) {
      const resolved = resolveModule(file, literal.text)

      if (resolved.unresolved) {
        unresolved.push({
          importer: toPosix(path.relative(root, file)),
          specifier: literal.text,
          ambiguous: resolved.ambiguous,
          candidates: (resolved.candidates ?? []).map(candidate =>
            toPosix(path.relative(root, candidate))
          )
        })
      } else if (!resolved.ignored) {
        const next = createModuleSpecifier(
          file,
          resolved.file,
          resolved.querySuffix
        )

        if (next !== literal.text) {
          edits.push({
            start: literal.getStart(source) + 1,
            end: literal.getEnd() - 1,
            value: next
          })
        }
      }
    }

    ts.forEachChild(node, visit)
  }

  visit(source)

  let updated = content
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    updated =
      updated.slice(0, edit.start) +
      edit.value +
      updated.slice(edit.end)
  }

  if (updated !== content) {
    updates.push({
      file,
      content: updated,
      count: edits.length
    })
  }
}

console.log('Arquivos com imports atualizados:', updates.length)
console.log(
  'Imports alterados:',
  updates.reduce((sum, item) => sum + item.count, 0)
)

for (const update of updates) {
  console.log(toPosix(path.relative(root, update.file)))
}

if (unresolved.length) {
  console.error('\nImports locais não resolvidos; nenhuma alteração será aplicada:')
  for (const item of unresolved) {
    console.error(
      item.importer + ' -> ' + item.specifier +
      (item.ambiguous
        ? ' (mais de um destino possível: ' + item.candidates.join(', ') + ')'
        : '')
    )
  }
  process.exit(1)
}

if (!write) {
  console.log('\nSimulação concluída. Para aplicar: node scripts/StandardizeImports.mjs --write')
  process.exit(0)
}

for (const update of updates) {
  writeFileSync(update.file, update.content, 'utf8')
}

console.log('\nImports padronizados.')
console.log('Valide com npm run build.')
