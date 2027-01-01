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
const knownExtensions = [...sourceExtensions, ...assetExtensions]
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

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      return ignoredDirectories.has(entry.name) ? [] : collectFiles(absolute)
    }
    return entry.isFile() ? [absolute] : []
  })
}

function stripKnownExtension(filePath) {
  const extension = knownExtensions.find(item =>
    filePath.toLowerCase().endsWith(item)
  )
  return extension ? filePath.slice(0, -extension.length) : filePath
}

function stripSemanticSuffix(fileName) {
  const match = fileName.match(/\.([^.]+)$/)
  if (!match || !semanticSuffixes.has(match[1].toLowerCase())) return fileName
  return fileName.slice(0, -(match[1].length + 1))
}

function fileKey(filePath) {
  return path.resolve(filePath).toLowerCase()
}

const allFiles = collectFiles(sourceRoot)
const filesByPath = new Map(allFiles.map(file => [fileKey(file), file]))
const sourceFiles = allFiles.filter(file =>
  sourceExtensions.some(extension => file.toLowerCase().endsWith(extension))
)
const filesByDirectory = new Map()
const filesByName = new Map()

for (const file of allFiles) {
  const directoryKey = path.dirname(file).toLowerCase()
  const siblings = filesByDirectory.get(directoryKey) ?? []
  siblings.push(file)
  filesByDirectory.set(directoryKey, siblings)

  const stem = stripKnownExtension(path.basename(file)).toLowerCase()
  const names = filesByName.get(stem) ?? []
  names.push(file)
  filesByName.set(stem, names)
}

function getExactPathCandidates(basePath) {
  const candidates = [basePath]
  const hasKnownExtension = knownExtensions.some(extension =>
    basePath.toLowerCase().endsWith(extension)
  )

  if (!hasKnownExtension) {
    for (const extension of knownExtensions) candidates.push(basePath + extension)
    for (const extension of sourceExtensions) {
      candidates.push(path.join(basePath, 'Index' + extension))
      candidates.push(path.join(basePath, 'index' + extension))
    }
  }

  return candidates
    .map(candidate => filesByPath.get(fileKey(candidate)))
    .filter(Boolean)
}

function resolveOriginalPath(importer, specifier) {
  const modulePath = specifier.split(/[?#]/, 1)[0]
  const isAlias = modulePath.startsWith('@/') 
  const isRootRelative = modulePath.startsWith('/src/')
  const isRelative = modulePath.startsWith('.')
  if (!isAlias && !isRootRelative && !isRelative) return null

  const basePath = isAlias
    ? path.join(sourceRoot, modulePath.slice(2))
    : isRootRelative
      ? path.join(root, modulePath.slice(1))
      : path.resolve(path.dirname(importer), modulePath)

  return getExactPathCandidates(basePath)[0] ?? null
}

function findByImportFileName(importer, specifier) {
  const pathWithoutQuery = specifier.split(/[?#]/, 1)[0]
  const requestedName = path.basename(pathWithoutQuery)
  const exactStem = stripKnownExtension(requestedName).toLowerCase()
  const semanticStem = stripSemanticSuffix(exactStem).toLowerCase()
  const importerDirectory = path.dirname(importer).toLowerCase()
  const siblings = filesByDirectory.get(importerDirectory) ?? []

  // First check whether the imported filename exists beside the importer.
  const sameDirectoryExact = siblings.filter(file =>
    stripKnownExtension(path.basename(file)).toLowerCase() === exactStem
  )
  if (sameDirectoryExact.length === 1) return { target: sameDirectoryExact[0] }
  if (sameDirectoryExact.length > 1) return { ambiguous: true }

  const sameDirectorySemantic = siblings.filter(file =>
    stripSemanticSuffix(stripKnownExtension(path.basename(file))).toLowerCase() === semanticStem
  )
  if (sameDirectorySemantic.length === 1) return { target: sameDirectorySemantic[0] }
  if (sameDirectorySemantic.length > 1) return { ambiguous: true }

  // Otherwise find the referenced filename anywhere under src.
  const globalExact = filesByName.get(exactStem) ?? []
  if (globalExact.length === 1) return { target: globalExact[0] }
  if (globalExact.length > 1) {
    const pathMatch = resolveOriginalPath(importer, specifier)
    return pathMatch && globalExact.includes(pathMatch)
      ? { target: pathMatch }
      : { ambiguous: true }
  }

  const globalSemantic = allFiles.filter(file =>
    stripSemanticSuffix(stripKnownExtension(path.basename(file))).toLowerCase() === semanticStem
  )
  if (globalSemantic.length === 1) return { target: globalSemantic[0] }
  if (globalSemantic.length > 1) {
    const pathMatch = resolveOriginalPath(importer, specifier)
    return pathMatch && globalSemantic.includes(pathMatch)
      ? { target: pathMatch }
      : { ambiguous: true }
  }

  return { target: null }
}

function resolveTarget(importer, specifier) {
  const modulePath = specifier.split(/[?#]/, 1)[0]
  const isLocal = modulePath.startsWith('@/') ||
    modulePath.startsWith('/src/') ||
    modulePath.startsWith('.')
  if (!isLocal) return { ignored: true }

  // Determine locality from the matched file's real directory, not ../ depth.
  const match = findByImportFileName(importer, specifier)
  if (match.ambiguous) return { unresolved: true, ambiguous: true, specifier }

  // Directory-barrel imports may resolve to an Index file.
  const target = match.target ?? resolveOriginalPath(importer, specifier)
  if (!target) return { unresolved: true, specifier }
  return { target, specifier }
}

function createModuleSpecifier(importer, target, originalSpecifier) {
  const querySuffix = originalSpecifier.match(/[?#].*$/)?.[0] ?? ''
  const isAsset = assetExtensions.some(extension =>
    target.toLowerCase().endsWith(extension)
  )
  const targetPath = isAsset ? target : stripKnownExtension(target)
  const sameDirectory =
    path.dirname(importer).toLowerCase() === path.dirname(target).toLowerCase()

  const modulePath = sameDirectory
    ? './' + path.basename(targetPath)
    : '@/' + toPosix(path.relative(sourceRoot, targetPath))

  return modulePath + querySuffix
}

function getImportLiteral(node) {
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

  if (
    ts.isImportTypeNode(node) &&
    ts.isLiteralTypeNode(node.argument) &&
    ts.isStringLiteral(node.argument.literal)
  ) {
    return node.argument.literal
  }

  if (
    ts.isNewExpression(node) &&
    ts.isIdentifier(node.expression) &&
    node.expression.text === 'URL' &&
    node.arguments?.length === 2 &&
    ts.isStringLiteral(node.arguments[0])
  ) {
    const secondArgument = node.arguments[1]
    if (
      ts.isPropertyAccessExpression(secondArgument) &&
      secondArgument.name.text === 'url' &&
      secondArgument.expression.kind === ts.SyntaxKind.MetaProperty
    ) {
      return node.arguments[0]
    }
  }

  return null
}

const updates = []
const unresolved = []
let inspectedImports = 0

for (const file of sourceFiles) {
  const content = readFileSync(file, 'utf8')
  const source = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true)
  const edits = []

  function visit(node) {
    const literal = getImportLiteral(node)
    if (literal) {
      inspectedImports += 1
      const resolved = resolveTarget(file, literal.text)

      if (resolved.unresolved) {
        unresolved.push({
          importer: toPosix(path.relative(root, file)),
          specifier: literal.text,
          ambiguous: resolved.ambiguous
        })
      } else if (!resolved.ignored) {
        const next = createModuleSpecifier(file, resolved.target, literal.text)
        if (next !== literal.text) {
          edits.push({
            start: literal.getStart(source) + 1,
            end: literal.getEnd() - 1,
            value: next,
            previous: literal.text
          })
        }
      }
    }

    ts.forEachChild(node, visit)
  }

  visit(source)

  let updated = content
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    updated = updated.slice(0, edit.start) + edit.value + updated.slice(edit.end)
  }

  if (updated !== content) updates.push({ file, content: updated, edits })
}

console.log('Arquivos src analisados:', sourceFiles.length)
console.log('Imports/referências analisados:', inspectedImports)
console.log('Arquivos com imports atualizados:', updates.length)
console.log('Imports alterados:', updates.reduce((sum, item) => sum + item.edits.length, 0))

for (const update of updates) {
  console.log(toPosix(path.relative(root, update.file)))
  for (const edit of update.edits) {
    console.log('  ' + edit.previous + ' -> ' + edit.value)
  }
}

if (unresolved.length) {
  console.error('\\nImports locais não resolvidos ou ambíguos; nenhuma alteração será aplicada:')
  for (const item of unresolved) {
    console.error(
      item.importer + ' -> ' + item.specifier +
      (item.ambiguous ? ' (nome de arquivo ambíguo)' : '')
    )
  }
  process.exit(1)
}

if (!write) {
  console.log('\\nSimulação concluída. Para aplicar: node scripts/StandardizeImports.mjs --write')
  process.exit(0)
}

for (const update of updates) {
  writeFileSync(update.file, update.content, 'utf8')
}

console.log('\\nImports padronizados. Valide com npm run build.')
