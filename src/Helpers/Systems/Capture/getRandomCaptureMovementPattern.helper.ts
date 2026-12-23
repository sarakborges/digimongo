import type { DigimonMovementPattern } from '../../../Types'

export function getRandomCaptureMovementPattern(
  patterns: DigimonMovementPattern[]
): DigimonMovementPattern | null {
  const directionalPatterns = patterns.filter((pattern) => pattern !== 'echoing')
  if (!directionalPatterns.length) return null

  const index = Math.floor(Math.random() * directionalPatterns.length)
  return directionalPatterns[index]
}
