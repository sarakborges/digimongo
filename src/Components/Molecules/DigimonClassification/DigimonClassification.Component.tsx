import type { DigimonClassificationProps } from './DigimonClassification.Type'
import { DIGIMON_FIELD_BY_NAME } from '@/GameData/Fields/Index'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

import './DigimonClassification.Style.css'

export function DigimonClassification({ species }: DigimonClassificationProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species?.attribute
  )
  const fields = species?.fields ?? []
  const label = [
    getTexts('GAME_DETAILS_ATTRIBUTE_LABEL') + ': ' + attribute,
    ...fields.map((field) => getTexts('DIGIMON_FIELDS_LABEL') + ': ' + field)
  ].join('; ')

  return (
    <div
      className="digimon-details-screen-classifications"
      role="group"
      aria-label={label}
    >
      {attributeImage && (
        <img
          src={attributeImage}
          alt={attribute}
          data-slot="attribute-image"
          title={attribute}
          draggable={false}
        />
      )}
      {attributeImage && fields.length > 0 && (
        <span
          className="digimon-details-screen-classification-divider"
          aria-hidden="true"
        />
      )}
      <div className="digimon-details-screen-fields">
        {fields.map((field) => {
          const image = DIGIMON_FIELD_BY_NAME[field]?.image
          return image ? (
            <img
              key={field}
              src={image}
              alt={field}
              data-slot="field-image"
              title={field}
              draggable={false}
            />
          ) : null
        })}
      </div>
    </div>
  )
}
