import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const root = process.cwd()
const sourceRoot = path.join(root, 'src')
const applyChanges = process.argv.includes('--write')
const ignoredDirectories = new Set(['node_modules', 'dist', 'coverage', '.git'])
const extensions = ['.ts', '.tsx', '.js', '.jsx', '.css', '.scss', '.json', '.svg', '.png', '.webp']

if (!existsSync(sourceRoot)) {
  console.error('Diretório src não encontrado. Execute o comando na raiz do repositório.')
  process.exit(1)
}

function toPascalCase(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map(part => part.charAt(0).toLocaleUpperCase('en-US') + part.slice(1))
    .join('')
}

function normalizeFileName(fileName) {
  const extension = path.extname(fileName)
  const stem = fileName.slice(0, -extension.length)
  const suffixes = ['component', 'type', 'hook', 'helper', 'stories', 'style', 'state', 'error']
  const suffix = suffixes.find(item => stem.toLowerCase().endsWith('.' + item))
  const base = suffix ? stem.slice(0, -(suffix.length + 1)) : stem
  const normalizedBase = toPascalCase(base)
  const normalizedSuffix = suffix ? '.' + toPascalCase(suffix) : ''
  return normalizedBase + normalizedSuffix + extension
}

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolutePath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      if (ignoredDirectories.has(entry.name)) return []
      return collectFiles(absolutePath)
    }
    return [absolutePath]
  })
}

function collectDirectories(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (!entry.isDirectory() || ignoredDirectories.has(entry.name)) return []
    const absolutePath = path.join(directory, entry.name)
    return [absolutePath, ...collectDirectories(absolutePath)]
  })
}

const files = collectFiles(sourceRoot)
const directories = collectDirectories(sourceRoot)
const relative = absolutePath => path.relative(root, absolutePath).split(path.sep).join('/')
const renameMap = new Map()

for (const directory of directories) {
  const parent = path.dirname(directory)
  const nextName = toPascalCase(path.basename(directory))
  renameMap.set(relative(directory), relative(path.join(parent, nextName)))
}

for (const file of files) {
  const oldPath = relative(file)
  const segments = oldPath.split('/')
  segments[segments.length - 1] = normalizeFileName(segments.at(-1))
  for (let index = 1; index < segments.length; index += 1) {
    const oldDirectory = segments.slice(0, index).join('/')
    const renamedDirectory = renameMap.get(oldDirectory)
    if (renamedDirectory) segments.splice(0, index, ...renamedDirectory.split('/'))
  }
  renameMap.set(oldPath, segments.join('/'))
}

const destinations = new Map()
for (const [source, destination] of renameMap) {
  const key = destination.toLocaleLowerCase('en-US')
  const previous = destinations.get(key)
  if (previous && previous !== source) {
    console.error('Conflito de nomes:', previous, 'e', source, '=>', destination)
    process.exitCode = 1
  }
  destinations.set(key, source)
}
if (process.exitCode) process.exit(process.exitCode)

function resolveImport(importer, specifier) {
  let base
  let alias = false
  if (specifier.startsWith('@/')) {
    base = path.join(root, 'src', specifier.slice(2))
    alias = true
  } else if (specifier.startsWith('.')) {
    base = path.resolve(path.dirname(importer), specifier)
  } else {
    return null
  }

  const candidates = [base]
  if (!path.extname(base)) {
    for (const extension of extensions) candidates.push(base + extension)
    for (const extension of extensions) candidates.push(path.join(base, 'index' + extension))
  }
  const match = candidates.find(candidate => existsSync(candidate) && statSync(candidate).isFile())
  if (!match) return null

  const oldTarget = relative(match)
  const newTarget = renameMap.get(oldTarget) ?? oldTarget
  const newImporter = renameMap.get(relative(importer)) ?? relative(importer)
  const targetAbsolute = path.join(root, newTarget)
  let nextSpecifier

  if (alias) {
    nextSpecifier = '@/' + path.relative(path.join(root, 'src'), targetAbsolute).split(path.sep).join('/')
  } else {
    const importerAbsolute = path.join(root, newImporter)
    nextSpecifier = path.relative(path.dirname(importerAbsolute), targetAbsolute).split(path.sep).join('/')
    if (!nextSpecifier.startsWith('.')) nextSpecifier = './' + nextSpecifier
  }

  const hadExtension = Boolean(path.extname(specifier))
  if (!hadExtension) {
    const targetExtension = path.extname(nextSpecifier)
    if (targetExtension) nextSpecifier = nextSpecifier.slice(0, -targetExtension.length)
  }
  return nextSpecifier
}

const textFiles = files.filter(file => /\.(?:[cm]?[jt]sx?|css|scss|json)$/.test(file))
const contentUpdates = []
for (const file of textFiles) {
  const content = readFileSync(file, 'utf8')
  const sourceFile = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true)
  const edits = []
  function visit(node) {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const current = node.moduleSpecifier.text
      const next = resolveImport(file, current)
      if (next && next !== current) {
        edits.push({ start: node.moduleSpecifier.getStart(sourceFile) + 1, end: node.moduleSpecifier.getEnd() - 1, value: next })
      }
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments.length === 1 &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      const current = node.arguments[0].text
      const next = resolveImport(file, current)
      if (next && next !== current) {
        edits.push({ start: node.arguments[0].getStart(sourceFile) + 1, end: node.arguments[0].getEnd() - 1, value: next })
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)

  let updated = content
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    updated = updated.slice(0, edit.start) + edit.value + updated.slice(edit.end)
  }
  if (updated !== content) contentUpdates.push({ file, content: updated, count: edits.length })
}

const changes = [...renameMap].filter(([source, destination]) => source !== destination)
console.log(`Arquivos/diretórios a renomear: ${changes.length}`)
console.log(`Imports a atualizar: ${contentUpdates.reduce((total, item) => total + item.count, 0)}`)
for (const [source, destination] of changes) console.log(`  ${source} -> ${destination}`)

if (!applyChanges) {
  console.log('\nSimulação concluída. Para aplicar, execute: npm run standardize:names -- --write')
  process.exit(0)
}

for (const update of contentUpdates) writeFileSync(update.file, update.content, 'utf8')

// Stage file moves through unique temporary names to support case-only renames.
const fileMoves = changes.filter(([source]) => files.some(file => relative(file) === source))
const stagedFiles = []
for (const [source, destination] of fileMoves) {
  const sourcePath = path.join(root, source)
  const temporaryPath = sourcePath + '.standardize-tmp'
  renameSync(sourcePath, temporaryPath)
  stagedFiles.push({ temporaryPath, destination })
}

// Move directories deepest-first to temporary paths, then into their final names.
const directoryMoves = changes.filter(([source]) => directories.some(directory => relative(directory) === source))
const stagedDirectories = []
for (const [source, destination] of directoryMoves.sort((a, b) => b[0].length - a[0].length)) {
  const sourcePath = path.join(root, source)
  if (!existsSync(sourcePath)) continue
  const temporaryPath = sourcePath + '.standardize-tmp'
  renameSync(sourcePath, temporaryPath)
  stagedDirectories.push({ temporaryPath, destination })
}
for (const item of stagedDirectories.sort((a, b) => a.destination.split('/').length - b.destination.split('/').length)) {
  const destinationPath = path.join(root, item.destination)
  renameSync(item.temporaryPath, destinationPath)
}
for (const item of stagedFiles) {
  const destinationPath = path.join(root, item.destination)
  renameSync(item.temporaryPath, destinationPath)
}

console.log('\nPadronização aplicada. Execute npm run build e npm run format:check para validar.')
