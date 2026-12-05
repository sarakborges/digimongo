import {
  PLAYER_LEVEL_TOTAL_XP,
  PLAYER_MAX_LEVEL
} from '../../Constants/PlayerProgression.constants'

export type PlayerExperienceProgress = {
  level: number
  currentLevelXp: number
  nextLevelXp: number
  progress: number
}

export function getPlayerExperienceProgress(
  totalExperience: number
): PlayerExperienceProgress {
  const experience = Math.max(0, Math.floor(totalExperience))
  let level = 1

  for (let index = 1; index < PLAYER_LEVEL_TOTAL_XP.length; index += 1) {
    if (experience < PLAYER_LEVEL_TOTAL_XP[index]) {
      break
    }

    level = index + 1
  }

  if (level >= PLAYER_MAX_LEVEL) {
    return {
      level: PLAYER_MAX_LEVEL,
      currentLevelXp: 0,
      nextLevelXp: 0,
      progress: 1
    }
  }

  const currentThreshold = PLAYER_LEVEL_TOTAL_XP[level - 1]
  const nextThreshold = PLAYER_LEVEL_TOTAL_XP[level]
  const currentLevelXp = experience - currentThreshold
  const nextLevelXp = nextThreshold - currentThreshold

  return {
    level,
    currentLevelXp,
    nextLevelXp,
    progress: Math.min(1, currentLevelXp / nextLevelXp)
  }
}
