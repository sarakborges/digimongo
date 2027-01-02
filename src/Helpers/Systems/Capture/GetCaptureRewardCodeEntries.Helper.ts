import { DIGIMON_FIELDS } from '@/GameData/Fields/Index'

import type { CaptureRewards, DigimonSpecies } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

export function getCaptureRewardCodeEntries(
  rewards: CaptureRewards,
  species: DigimonSpecies,
  locale: string
) {
  const numberFormatter = new Intl.NumberFormat(locale)
  const fieldName = (field: string) =>
    DIGIMON_FIELDS.find(
      ({ id, name }) =>
        id.toLowerCase() === field.toLowerCase() ||
        name.toLowerCase() === field.toLowerCase()
    )?.name ?? field
  const attributeName = (attribute: string) => {
    const normalized = attribute.toLowerCase()
    const textKeys = {
      data: 'DIGIMON_ATTRIBUTE_DATA',
      virus: 'DIGIMON_ATTRIBUTE_VIRUS',
      vaccine: 'DIGIMON_ATTRIBUTE_VACCINE',
      'no attribute': 'DIGIMON_ATTRIBUTE_NO_ATTRIBUTE'
    } as const
    const textKey = textKeys[normalized as keyof typeof textKeys]

    return textKey ? getTexts(textKey) : attribute
  }
  const fieldCodes = rewards.fieldCodes.map(({ field, quantity }) => ({
    label: getTexts('GAME_CAPTURE_FIELD_CODE_SHORT_LABEL', {
      '{{NAME}}': fieldName(field)
    }),
    value: '+' + numberFormatter.format(quantity)
  }))
  const attributeCodes = rewards.attributeCodes.map(
    ({ attribute, quantity }) => ({
      label: getTexts('GAME_CAPTURE_ATTRIBUTE_CODE_SHORT_LABEL', {
        '{{NAME}}': attributeName(attribute)
      }),
      value: '+' + numberFormatter.format(quantity)
    })
  )

  return [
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
    ...fieldCodes,
    ...attributeCodes,
    ...(rewards.codeFragments > 0
      ? [
          {
            label: getTexts('GAME_CAPTURE_CODE_FRAGMENTS_LABEL'),
            value: `+${numberFormatter.format(rewards.codeFragments)}`
          }
        ]
      : [])
  ]
}
