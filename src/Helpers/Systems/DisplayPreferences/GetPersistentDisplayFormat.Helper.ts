export function getPersistentDisplayFormat(
  storageKey: string
): 'list' | 'table' {
  try {
    return window.localStorage.getItem(storageKey) === 'table'
      ? 'table'
      : 'list'
  } catch {
    return 'list'
  }
}
