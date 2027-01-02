export function matchesSearchTerm(
  values: readonly string[],
  normalizedSearch: string,
  locale: string
): boolean {
  return (
    !normalizedSearch ||
    values.some((value) =>
      value.toLocaleLowerCase(locale).includes(normalizedSearch)
    )
  )
}
