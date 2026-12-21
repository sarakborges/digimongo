import type { CaptureRewards, DigimonSpecies } from '../../../Types'
import { getTexts } from '../../Language'

const FIELD_ABBREVIATIONS: Record<string, string> = {
  'nature spirits': 'NSp',
  'deep savers': 'DS',
  'nightmare soldiers': 'NSo',
  'wind guardians': 'WG',
  'metal empire': 'ME',
  'virus busters': 'VB',
  "dragon's roar": 'DR',
  'jungle troopers': 'JT',
  'dark area': 'DA',
  'saiyu warriors': 'SW',
  'toho braves': 'TB',
  'celestial walker': 'CW',
  'astral sentinel': 'AS',
  unknown: 'UK'
}

const ATTRIBUTE_ABBREVIATIONS: Record<string, string> = {
  data: 'Da',
  vaccine: 'Va',
  virus: 'Vi',
  none: 'No',
  free: 'Fr',
  variable: 'Ba',
  unknown: 'Uk'
}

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
      '{{NAME}}':
        FIELD_ABBREVIATIONS[field.toLowerCase()] ?? field.toUpperCase()
    }),
    value: '+' + numberFormatter.format(quantity)
  }))
  const attributeCodeEntries = rewards.attributeCodes.map(
    ({ attribute, quantity }) => ({
      label: getTexts('GAME_CAPTURE_ATTRIBUTE_CODE_SHORT_LABEL', {
        '{{NAME}}':
          ATTRIBUTE_ABBREVIATIONS[attribute.toLowerCase()] ??
          attribute.toUpperCase()
      }),
      value: '+' + numberFormatter.format(quantity)
    })
  )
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
