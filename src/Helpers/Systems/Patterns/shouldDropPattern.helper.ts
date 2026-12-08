export function shouldDropPattern(
  dropChance: number,
  randomValue = Math.random()
): boolean {
  if (
    !Number.isFinite(dropChance) ||
    dropChance < 0 ||
    dropChance > 1 ||
    !Number.isFinite(randomValue) ||
    randomValue < 0 ||
    randomValue >= 1
  ) {
    throw new RangeError('Pattern drop chance and random value are invalid.')
  }

  return randomValue < dropChance
}
