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
  const formatExperience = (value: number) =>
    getTexts('GAME_REWARD_EXP_VALUE', {
      '{{COUNT}}': numberFormatter.format(value)
    })
  const experienceEntries = [
    ...(rewards.experience > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_BASE_EXP_LABEL'),
            value: formatExperience(rewards.experience)
          }
        ]
      : []),
    ...(rewards.firstSpeciesBonus > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_FIRST_SPECIES_BONUS_LABEL'),
            value: formatExperience(rewards.firstSpeciesBonus)
          }
        ]
      : []),
    ...(rewards.dailyBonus > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_DAILY_BONUS_LABEL'),
            value: formatExperience(rewards.dailyBonus)
          }
        ]
      : []),
    ...(rewards.noErrorsBonus > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_NO_ERRORS_BONUS_LABEL'),
            value: formatExperience(rewards.noErrorsBonus)
          }
        ]
      : [])
  ]
  const fieldCodeEntries = rewards.fieldCodes.map(({ field, quantity }) => ({
    label: getTexts('GAME_CAPTURE_FIELD_CODE_SHORT_LABEL', {
      '{{NAME}}': field.toUpperCase()
    }),
    value: '+' + numberFormatter.format(quantity)
  }))
  const attributeCodeEntries = rewards.attributeCodes.map(
    ({ attribute, quantity }) => ({
      label: getTexts('GAME_CAPTURE_ATTRIBUTE_CODE_SHORT_LABEL', {
        '{{NAME}}': attribute.toUpperCase()
      }),
      value: '+' + numberFormatter.format(quantity)
    })
  )
  const codeEntries = [
    ...(rewards.speciesCode > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_SPECIES_CODE_SHORT_LABEL', {
              '{{NAME}}': species.name.toUpperCase()
            }),
            value: `+${numberFormatter.format(rewards.speciesCode)}`
          }
        ]
      : []),
    ...fieldCodeEntries,
    ...attributeCodeEntries,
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
            label: getTexts('GAME_CAPTURE_DIGITAL_ENERGY_LABEL'),
            value: `+${numberFormatter.format(rewards.digitalEnergy)}`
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
