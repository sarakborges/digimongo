const INTEGER_LEVEL_CPM = [
  0,
  0.0939999968,
  0.1663978696,
  0.2157324702,
  0.2557200491,
  0.2902498841,
  0.3210875988,
  0.3492126763,
  0.3752355874,
  0.3995672762,
  0.4225000143,
  0.4431075454,
  0.4627983868,
  0.481684953,
  0.499858439,
  0.5173939466,
  0.5343543291,
  0.5507926941,
  0.5667545199,
  0.5822789073,
  0.5974000096,
  0.6121572852,
  0.6265671253,
  0.6406529546,
  0.6544356346,
  0.6679340005,
  0.6811649203,
  0.6941436529,
  0.7068842053,
  0.7193990946,
  0.7317000031,
  0.7377694845,
  0.7437894344,
  0.749761045,
  0.7556855083,
  0.7615638375,
  0.7673971653,
  0.7731865048,
  0.7789327502,
  0.7846369743,
  0.7903000116,
  0.7953000069,
  0.8003000021,
  0.8052999973,
  0.8102999926,
  0.8152999878,
  0.820299983,
  0.8252999783,
  0.8302999735,
  0.8353000283,
  0.8403000236
] as const

export function getCombatPowerMultiplier(level: number): number {
  if (
    !Number.isFinite(level) ||
    level < 1 ||
    level > 50 ||
    !Number.isInteger(level * 2)
  ) {
    throw new RangeError('Digimon level must be between 1 and 50 in half-level steps.')
  }

  const lowerLevel = Math.floor(level)
  const lowerMultiplier = INTEGER_LEVEL_CPM[lowerLevel]

  if (Number.isInteger(level)) {
    return lowerMultiplier
  }

  const upperMultiplier = INTEGER_LEVEL_CPM[lowerLevel + 1]

  return Math.sqrt(
    (lowerMultiplier ** 2 + upperMultiplier ** 2) / 2
  )
}
