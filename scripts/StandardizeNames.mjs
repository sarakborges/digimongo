import {
  existsSync,
  readFileSync,
  readdirSync,
  renameSync,
  statSync,
  writeFileSync
} from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const root = process.cwd()
const sourceRoot = path.join(root, 'src')
const write = process.argv.includes('--write')
const ignored = new Set(['node_modules', 'dist', 'coverage', '.git'])
const extensions = [
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.css',
  '.scss',
  '.json',
  '.svg',
  '.png',
  '.webp'
]
const rel = (file) => path.relative(root, file).split(path.sep).join('/')

if (!existsSync(sourceRoot)) {
  console.error('Diretório src não encontrado. Execute na raiz do repositório.')
  process.exit(1)
}

function pascalCase(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((part) => part[0].toLocaleUpperCase('en-US') + part.slice(1))
    .join('')
}

function getFileExtension(name) {
  const declarationExtensions = ['.d.ts', '.d.mts', '.d.cts']
  return (
    declarationExtensions.find((extension) =>
      name.toLowerCase().endsWith(extension)
    ) ?? path.extname(name)
  )
}

function normalizeFileName(name) {
  const extension = getFileExtension(name)
  const stem = name.slice(0, -extension.length)
  const suffixes = new Map([
    ['component', 'Component'],
    ['type', 'Type'],
    ['hook', 'Hook'],
    ['helper', 'Helper'],
    ['stories', 'Stories'],
    ['style', 'Style'],
    ['state', 'State'],
    ['error', 'Error'],
    ['store', 'Store'],
    ['attack', 'Attack'],
    ['item', 'Item'],
    ['itemcategory', 'ItemCategory'],
    ['pattern', 'Pattern'],
    ['digimon', 'Digimon'],
    ['digitama', 'Digitama'],
    ['field', 'Field'],
    ['referenceattack', 'ReferenceAttack'],
    ['reference-attack', 'ReferenceAttack'],
    ['texts', 'Texts'],
    ['constants', 'Constants'],
    ['context', 'Context'],
    ['motion', 'Motion']
  ])
  const suffix = [...suffixes.keys()].find((item) =>
    stem.toLowerCase().endsWith('.' + item)
  )
  const base = suffix ? stem.slice(0, -(suffix.length + 1)) : stem
  return (
    pascalCase(base) + (suffix ? '.' + suffixes.get(suffix) : '') + extension
  )
}

function findTemporaryArtifacts(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name)
    if (entry.name.endsWith('.standardize-tmp')) return [absolute]
    if (entry.isDirectory() && !ignored.has(entry.name))
      return findTemporaryArtifacts(absolute)
    return []
  })
}

const temporaryArtifacts = findTemporaryArtifacts(sourceRoot)
if (temporaryArtifacts.length) {
  console.error(
    'Arquivos temporários de uma execução anterior foram encontrados:'
  )
  for (const artifact of temporaryArtifacts) console.error(rel(artifact))
  console.error(
    'Restaure esses caminhos antes de executar a padronização novamente.'
  )
  process.exit(1)
}

function walkFiles(directory) {
  const entries = readdirSync(directory, { withFileTypes: true })
  return entries.flatMap((entry) => {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory())
      return ignored.has(entry.name) ? [] : walkFiles(absolute)
    return [absolute]
  })
}

const files = walkFiles(sourceRoot).filter(
  (file) => !path.basename(file).startsWith('.')
)
const directories = walkDirectories(sourceRoot)
function walkDirectories(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory() || ignored.has(entry.name)) return []
    const child = path.join(directory, entry.name)
    return [child, ...walkDirectories(child)]
  })
}

const directoryMap = new Map()
for (const directory of directories.sort(
  (a, b) => a.split(path.sep).length - b.split(path.sep).length
)) {
  const oldPath = rel(directory)
  const oldParent = rel(path.dirname(directory))
  const newParent = directoryMap.get(oldParent) ?? oldParent
  directoryMap.set(
    oldPath,
    path.posix.join(newParent, pascalCase(path.basename(directory)))
  )
}

const renameMap = new Map()
for (const file of files) {
  const oldPath = rel(file)
  const oldParent = rel(path.dirname(file))
  const newParent = directoryMap.get(oldParent) ?? oldParent
  renameMap.set(
    oldPath,
    path.posix.join(newParent, normalizeFileName(path.basename(file)))
  )
}
for (const [source, destination] of directoryMap)
  renameMap.set(source, destination)

const targetOwners = new Map()
for (const [source, destination] of renameMap) {
  const key = destination.toLocaleLowerCase('en-US')
  const previous = targetOwners.get(key)
  if (previous && previous !== source) {
    console.error(
      'Conflito de nomes:',
      previous,
      'e',
      source,
      '=>',
      destination
    )
    process.exit(1)
  }
  targetOwners.set(key, source)
}

const sourcePaths = new Set(
  [...renameMap.keys()].map((item) => item.toLocaleLowerCase('en-US'))
)
for (const [, destination] of renameMap) {
  const target = path.join(root, destination)
  const key = destination.toLocaleLowerCase('en-US')
  if (existsSync(target) && !sourcePaths.has(key)) {
    console.error('O destino já existe e não será sobrescrito:', destination)
    process.exit(1)
  }
}

function resolveTarget(importer, specifier) {
  const alias = specifier.startsWith('@/')
  const rootRelative = specifier.startsWith('/') && !specifier.startsWith('//')
  if (!alias && !rootRelative && !specifier.startsWith('.')) return null
  const base = alias
    ? path.join(sourceRoot, specifier.slice(2))
    : rootRelative
      ? path.join(root, specifier.slice(1))
      : path.resolve(path.dirname(importer), specifier)
  const candidates = [base]
  const hasKnownExtension = extensions.some((extension) =>
    base.toLowerCase().endsWith(extension)
  )
  if (!hasKnownExtension) {
    for (const extension of extensions) candidates.push(base + extension)
    for (const extension of extensions)
      candidates.push(path.join(base, 'index' + extension))
  }
  const match = candidates.find(
    (candidate) => existsSync(candidate) && statSync(candidate).isFile()
  )
  if (!match) return null

  const oldTarget = rel(match)
  const newTarget = renameMap.get(oldTarget) ?? oldTarget
  const newImporter = renameMap.get(rel(importer)) ?? rel(importer)
  const newTargetAbsolute = path.join(root, newTarget)
  let next
  if (alias) {
    next =
      '@/' +
      path.relative(sourceRoot, newTargetAbsolute).split(path.sep).join('/')
  } else if (rootRelative) {
    next =
      '/' + path.relative(root, newTargetAbsolute).split(path.sep).join('/')
  } else {
    next = path
      .relative(path.dirname(path.join(root, newImporter)), newTargetAbsolute)
      .split(path.sep)
      .join('/')
    if (!next.startsWith('.')) next = './' + next
  }

  // Directory imports become explicit Index imports when the barrel file is renamed.
  const wasDirectoryImport = match === base || match.startsWith(base + path.sep)
  if (
    wasDirectoryImport &&
    path.basename(match).toLowerCase().startsWith('index.')
  ) {
    next = next.replace(/\/Index\.(?:[cm]?[jt]sx?)$/i, '/Index')
  } else if (
    !extensions.some((extension) => specifier.toLowerCase().endsWith(extension))
  ) {
    next = next.replace(/\.(?:[cm]?[jt]sx?|css|scss|json)$/i, '')
  }
  return next
}

const updates = []
for (const file of files.filter((item) =>
  /\.(?:[cm]?[jt]sx?|css|scss|json)$/i.test(item)
)) {
  const content = readFileSync(file, 'utf8')
  const source = ts.createSourceFile(
    file,
    content,
    ts.ScriptTarget.Latest,
    true
  )
  const edits = []
  function visit(node) {
    const literal =
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
        ? node.moduleSpecifier
        : ts.isCallExpression(node) &&
            node.expression.kind === ts.SyntaxKind.ImportKeyword &&
            node.arguments.length === 1 &&
            ts.isStringLiteral(node.arguments[0])
          ? node.arguments[0]
          : null
    if (literal) {
      const next = resolveTarget(file, literal.text)
      if (next && next !== literal.text) {
        edits.push({
          start: literal.getStart(source) + 1,
          end: literal.getEnd() - 1,
          value: next
        })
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
  if (updated !== content)
    updates.push({ file, content: updated, count: edits.length })
}

// Keep HTML entry points and asset links in sync with renamed files under src.
const htmlFile = path.join(root, 'index.html')
if (existsSync(htmlFile)) {
  const content = readFileSync(htmlFile, 'utf8')
  let count = 0
  const updated = content.replace(
    /\b(src|href)\s*=\s*(["'])(.*?)\2/gi,
    (match, attribute, quote, specifier) => {
      const next = resolveTarget(htmlFile, specifier)
      if (!next || next === specifier) return match
      count += 1
      return attribute + '=' + quote + next + quote
    }
  )
  if (updated !== content)
    updates.push({ file: htmlFile, content: updated, count })
}

const moves = [...renameMap].filter(
  ([source, destination]) => source !== destination
)
console.log('Renomeações:', moves.length)
console.log(
  'Imports/exports e referências HTML atualizados:',
  updates.reduce((sum, item) => sum + item.count, 0)
)
for (const [source, destination] of moves)
  console.log(source + ' -> ' + destination)

if (!write) {
  console.log(
    '\nSimulação. Para aplicar: node scripts/StandardizeNames.mjs --write'
  )
  process.exit(0)
}

for (const update of updates) writeFileSync(update.file, update.content, 'utf8')

// Stage files first, keeping directories out of the file move list.
const filePaths = new Set(files.map(rel))
const fileMoves = moves.filter(([source]) => filePaths.has(source))
const temporaryFiles = new Map()
for (const [source] of fileMoves) {
  const oldAbsolute = path.join(root, source)
  const temporary = oldAbsolute + '.standardize-tmp'
  renameSync(oldAbsolute, temporary)
  temporaryFiles.set(source, path.basename(temporary))
}

// Stage changed directories deepest-first so nested paths remain addressable.
const directoryMoves = moves
  .filter(([source]) => directoryMap.has(source))
  .sort((a, b) => b[0].split('/').length - a[0].split('/').length)
for (const [source] of directoryMoves) {
  renameSync(
    path.join(root, source),
    path.join(root, source) + '.standardize-tmp'
  )
}

// Restore directories shallowest-first under their final parents.
for (const [source, destination] of [...directoryMoves].sort(
  (a, b) => a[0].split('/').length - b[0].split('/').length
)) {
  const oldParent = path.posix.dirname(source)
  const newParent = directoryMap.get(oldParent) ?? oldParent
  const temporary = path.join(
    root,
    newParent,
    path.posix.basename(source) + '.standardize-tmp'
  )
  renameSync(temporary, path.join(root, destination))
}

// Restore staged files under their final parent and filename.
for (const [source, destination] of fileMoves) {
  const oldParent = path.posix.dirname(source)
  const newParent = directoryMap.get(oldParent) ?? oldParent
  const temporary = path.join(root, newParent, temporaryFiles.get(source))
  renameSync(temporary, path.join(root, destination))
}

console.log(
  'Padronização aplicada. Valide com npm run build e npm run format:check.'
)
