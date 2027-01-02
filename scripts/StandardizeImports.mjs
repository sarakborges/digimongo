import {
  existsSync,
  readFileSync,
  readdirSync,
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
  '.d.ts',
  '.d.mts',
  '.d.cts',
  '.ts',
  '.tsx',
  '.mts',
  '.cts',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs'
]
const assetExtensions = [
  '.css',
  '.scss',
  '.sass',
  '.less',
  '.json',
  '.svg',
  '.png',
  '.webp',
  '.jpg',
  '.jpeg',
  '.gif',
  '.woff',
  '.woff2',
  '.ttf',
  '.otf'
]
const knownExtensions = [...sourceExtensions, ...assetExtensions]
const semanticSuffixes = new Set([
  'component',
  'type',
  'hook',
  'helper',
  'stories',
  'style',
  'state',
  'error',
  'store',
  'attack',
  'item',
  'itemcategory',
  'pattern',
  'digimon',
  'digitama',
  'referenceattack',
  'reference-attack',
  'texts',
  'constants',
  'context',
  'motion'
])

if (!existsSync(sourceRoot)) {
  console.error('Diretório src não encontrado. Execute na raiz do repositório.')
  process.exit(1)
}

function pathKey(filePath) {
  return path.resolve(filePath).toLowerCase()
}

function toPosix(filePath) {
  return filePath.split(path.sep).join('/')
}

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      return ignoredDirectories.has(entry.name) ? [] : collectFiles(absolute)
    }
    return entry.isFile() ? [absolute] : []
  })
}

function stripKnownExtension(filePath) {
  const extension = knownExtensions.find((item) =>
    filePath.toLowerCase().endsWith(item)
  )
  return extension ? filePath.slice(0, -extension.length) : filePath
}

function normalizeComparableName(fileName) {
  return fileName
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

function stripSemanticSuffix(fileName) {
  const match = fileName.match(/\.([^.]+)$/)
  if (!match || !semanticSuffixes.has(match[1].toLowerCase())) return fileName
  return fileName.slice(0, -(match[1].length + 1))
}

const allFiles = collectFiles(sourceRoot)
const filesByPath = new Map(allFiles.map((file) => [pathKey(file), file]))
const filesByDirectory = new Map()

for (const file of allFiles) {
  const directoryKey = path.dirname(file).toLowerCase()
  const siblings = filesByDirectory.get(directoryKey) ?? []
  siblings.push(file)
  filesByDirectory.set(directoryKey, siblings)
}

function getBasePath(importer, modulePath) {
  if (modulePath.startsWith('@/')) {
    return path.join(sourceRoot, modulePath.slice(2))
  }
  if (modulePath.startsWith('/src/')) {
    return path.join(root, modulePath.slice(1))
  }
  if (modulePath.startsWith('.')) {
    return path.resolve(path.dirname(importer), modulePath)
  }
  return null
}

function findExactTarget(basePath) {
  const candidates = [basePath]
  const hasKnownExtension = knownExtensions.some((extension) =>
    basePath.toLowerCase().endsWith(extension)
  )

  if (!hasKnownExtension) {
    for (const extension of knownExtensions)
      candidates.push(basePath + extension)
    for (const extension of sourceExtensions) {
      candidates.push(path.join(basePath, 'Index' + extension))
      candidates.push(path.join(basePath, 'index' + extension))
    }
  }

  for (const candidate of candidates) {
    const actualFile = filesByPath.get(pathKey(candidate))
    if (actualFile && statSync(actualFile).isFile()) return actualFile
  }

  return null
}

function findTargetByName(basePath) {
  const requestedName = path
    .basename(stripKnownExtension(basePath))
    .toLowerCase()
  const referencedDirectory = path.dirname(basePath).toLowerCase()
  const sameReferencedDirectory =
    filesByDirectory.get(referencedDirectory) ?? []

  // Match the complete filename first, retaining semantic suffix and asset extension.
  const sameDirectoryExact = sameReferencedDirectory.filter(
    (file) =>
      path.basename(stripKnownExtension(file)).toLowerCase() === requestedName
  )
  if (sameDirectoryExact.length === 1) return { target: sameDirectoryExact[0] }
  if (sameDirectoryExact.length > 1) return { ambiguous: true }

  // Ignore punctuation/case only for lookup; always emit the real filename afterward.
  const normalizedRequestedName = normalizeComparableName(requestedName)
  const sameDirectoryNormalized = sameReferencedDirectory.filter(
    (file) =>
      normalizeComparableName(path.basename(stripKnownExtension(file))) ===
      normalizedRequestedName
  )
  if (sameDirectoryNormalized.length === 1) {
    return { target: sameDirectoryNormalized[0] }
  }
  if (sameDirectoryNormalized.length > 1) return { ambiguous: true }

  const globalExact = allFiles.filter(
    (file) =>
      path.basename(stripKnownExtension(file)).toLowerCase() === requestedName
  )
  if (globalExact.length === 1) return { target: globalExact[0] }
  if (globalExact.length > 1) return { ambiguous: true }

  const globalNormalized = allFiles.filter(
    (file) =>
      normalizeComparableName(path.basename(stripKnownExtension(file))) ===
      normalizedRequestedName
  )
  if (globalNormalized.length === 1) return { target: globalNormalized[0] }
  if (globalNormalized.length > 1) return { ambiguous: true }

  // Only then allow a semantic suffix mismatch, and only within the referenced directory.
  const requestedStem = stripSemanticSuffix(requestedName).toLowerCase()
  const sameDirectorySemantic = sameReferencedDirectory.filter((file) => {
    const candidateName = path.basename(stripKnownExtension(file)).toLowerCase()
    return stripSemanticSuffix(candidateName).toLowerCase() === requestedStem
  })
  if (sameDirectorySemantic.length === 1) {
    return { target: sameDirectorySemantic[0] }
  }
  if (sameDirectorySemantic.length > 1) return { ambiguous: true }

  return { target: null }
}
function resolveTarget(importer, specifier) {
  const suffixIndex = specifier.search(/[?#]/)
  const modulePath =
    suffixIndex < 0 ? specifier : specifier.slice(0, suffixIndex)
  const querySuffix = suffixIndex < 0 ? '' : specifier.slice(suffixIndex)
  const basePath = getBasePath(importer, modulePath)

  if (!basePath) return { ignored: true }
  if (!basePath.startsWith(sourceRoot + path.sep)) return { ignored: true }

  // Resolve the full path first. The basename alone must never override a valid path.
  const exactTarget = findExactTarget(basePath)
  if (exactTarget) return { target: exactTarget, querySuffix }

  const fallback = findTargetByName(basePath)
  if (fallback.target) return { target: fallback.target, querySuffix }
  return {
    unresolved: true,
    ambiguous: fallback.ambiguous ?? false,
    specifier
  }
}

function createModuleSpecifier(importer, target, querySuffix) {
  const isAsset = assetExtensions.some((extension) =>
    target.toLowerCase().endsWith(extension)
  )
  const targetPath = isAsset ? target : stripKnownExtension(target)
  const sameDirectory =
    path.dirname(importer).toLowerCase() === path.dirname(target).toLowerCase()

  // Locality is determined from the resolved target file's actual directory.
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
    (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
      (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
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
    ts.isStringLiteral(node.arguments[0]) &&
    ts.isPropertyAccessExpression(node.arguments[1]) &&
    node.arguments[1].name.text === 'url' &&
    node.arguments[1].expression.kind === ts.SyntaxKind.MetaProperty
  ) {
    return node.arguments[0]
  }

  return null
}

const sourceFiles = allFiles.filter((file) =>
  sourceExtensions.some((extension) => file.toLowerCase().endsWith(extension))
)
const updates = []
const unresolved = []
let inspectedImports = 0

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
        const next = createModuleSpecifier(
          file,
          resolved.target,
          resolved.querySuffix
        )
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
    updated =
      updated.slice(0, edit.start) + edit.value + updated.slice(edit.end)
  }

  if (updated !== content) updates.push({ file, content: updated, edits })
}

console.log('Arquivos src analisados:', sourceFiles.length)
console.log('Imports/referências analisados:', inspectedImports)
console.log('Arquivos com imports atualizados:', updates.length)
console.log(
  'Imports alterados:',
  updates.reduce((sum, item) => sum + item.edits.length, 0)
)

for (const update of updates) {
  console.log(toPosix(path.relative(root, update.file)))
  for (const edit of update.edits) {
    console.log('  ' + edit.previous + ' -> ' + edit.value)
  }
}

if (unresolved.length) {
  console.error(
    '\nImports locais não resolvidos ou ambíguos; nenhuma alteração será aplicada:'
  )
  for (const item of unresolved) {
    console.error(
      item.importer +
        ' -> ' +
        item.specifier +
        (item.ambiguous ? ' (nome de arquivo ambíguo)' : '')
    )
  }
  process.exit(1)
}

if (!write) {
  console.log(
    '\nSimulação concluída. Para aplicar: node scripts/StandardizeImports.mjs --write'
  )
  process.exit(0)
}

for (const update of updates) {
  writeFileSync(update.file, update.content, 'utf8')
}

console.log('\nImports padronizados. Valide com npm run build.')
