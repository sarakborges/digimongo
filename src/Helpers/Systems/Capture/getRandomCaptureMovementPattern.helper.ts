import type { DigimonMovementPattern } from '../../../Types'

export function getRandomCaptureMovementPattern(
  patterns: DigimonMovementPattern[],
  currentPattern?: DigimonMovementPattern | null
): DigimonMovementPattern | null {
  const directionalPatterns = patterns.filter(
    (pattern) => pattern !== 'echoing'
  )
  const alternatives = directionalPatterns.filter(
    (pattern) => pattern !== currentPattern
  )
  const availablePatterns = alternatives.length
    ? alternatives
    : directionalPatterns
  if (!availablePatterns.length) return null

  const index = Math.floor(Math.random() * availablePatterns.length)
  return availablePatterns[index]
}
