import type { PlayerProfile } from '../../../Types'

export type StoredPlayerProfile = Omit<
  PlayerProfile,
  | 'experience'
  | 'digitalEnergy'
  | 'availableGifts'
  | 'speciesCodes'
  | 'codeFragments'
  | 'discoveredPatterns'
  | 'statistics'
  | 'seenPages'
  | 'hasSeenPoiIntroduction'
  | 'hasSeenDungeonIntroduction'
> &
  Partial<
    Pick<
      PlayerProfile,
      | 'experience'
      | 'digitalEnergy'
      | 'availableGifts'
      | 'speciesCodes'
      | 'codeFragments'
      | 'discoveredPatterns'
      | 'statistics'
      | 'seenPages'
    >
  > & {
    hasSeenPoiIntroduction?: boolean
    hasSeenDungeonIntroduction?: boolean
  }
