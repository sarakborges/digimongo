export function getRandomIntegerBetween(minimum: number, maximum: number) {
  if (
    !Number.isSafeInteger(minimum) ||
    !Number.isSafeInteger(maximum) ||
    minimum > maximum
  ) {
    throw new RangeError('A valid integer range is required.')
  }

  return minimum + Math.floor(Math.random() * (maximum - minimum + 1))
}
