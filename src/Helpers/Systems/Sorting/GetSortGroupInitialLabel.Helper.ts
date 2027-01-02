export function getSortGroupInitialLabel(value: string, locale: string) {
  return value.trim().charAt(0).toLocaleUpperCase(locale) || '#'
}
