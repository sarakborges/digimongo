import type { CaptureRewards, DigimonSpecies } from '../../../Types'
import { getTexts } from '../../Language'

export type CaptureRewardCategory = {
  label: string
  entries: { label: string; value: string }[]
}

export function getCaptureRewardCategories(
  rewards: CaptureRewards,
  species: DigimonSpecies,
  locale: string
): CaptureRewardCategory[] {
  const numberFormatter = new Intl.NumberFormat(locale)
  const experienceEntries = [
    ...(rewards.experience > 0
      ? [
          {
            label: getTexts('GAME_PLAYER_PROFILE_EXPERIENCE_VALUE_LABEL'),
            value: `+${numberFormatter.format(rewards.experience)} XP`
          }
        ]
      : []),
    ...(rewards.firstSpeciesBonus > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_FIRST_SPECIES_BONUS_LABEL'),
            value: `+${numberFormatter.format(rewards.firstSpeciesBonus)} XP`
          }
        ]
      : []),
    ...(rewards.dailyBonus > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_DAILY_BONUS_LABEL'),
            value: `+${numberFormatter.format(rewards.dailyBonus)} XP`
          }
        ]
      : []),
    ...(rewards.noErrorsBonus > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_NO_ERRORS_BONUS_LABEL'),
            value: `+${numberFormatter.format(rewards.noErrorsBonus)} XP`
          }
        ]
      : [])
  ]
  const codeEntries = [
    ...(rewards.speciesCode > 0
      ? [
          {
            label: getTexts('DIGIMON_SPECIES_CODE_LABEL', {
              '{{NAME}}': species.name.toUpperCase()
            }),
            value: `+${numberFormatter.format(rewards.speciesCode)}`
          }
        ]
      : []),
    ...(rewards.codeFragments > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_CODE_FRAGMENTS_LABEL'),
            value: `+${numberFormatter.format(rewards.codeFragments)}`
          }
        ]
      : [])
  ]
  const otherEntries = [
    ...(rewards.digitalEnergy > 0
      ? [
          {
            label: getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL'),
            value: `+${numberFormatter.format(rewards.digitalEnergy)}`
          }
        ]
      : []),
    ...(rewards.patternDiscovered
      ? [
          {
            label: getTexts('GAME_CAPTURE_PATTERN_DISCOVERED_LABEL'),
            value: getTexts('GAME_CAPTURE_PATTERN_DISCOVERED_VALUE')
          }
        ]
      : [])
  ]

  return [
    {
      label: getTexts('GAME_CAPTURE_REWARDS_CATEGORY_EXP'),
      entries: experienceEntries
    },
    {
      label: getTexts('GAME_CAPTURE_REWARDS_CATEGORY_CODE'),
      entries: codeEntries
    },
    {
      label: getTexts('GAME_CAPTURE_REWARDS_CATEGORY_OTHER'),
      entries: otherEntries
    }
  ].filter(({ entries }) => entries.length > 0)
}
