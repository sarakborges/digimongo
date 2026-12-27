import type { DigimonDetailsClassificationProps } from '@/Components/Main/Game/DigimonDetailsClassification/DigimonDetailsClassification.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonDetailsClassification/DigimonDetailsClassification.style.css'

const fieldImagePaths: Record<string, string> = {
  'Dark Area': '/fields/da.webp',
  "Dragon's Roar": '/fields/dr.webp',
  'Deep Savers': '/fields/ds.webp',
  'Jungle Troopers': '/fields/jt.webp',
  'Metal Empire': '/fields/me.webp',
  'Nightmare Soldiers': '/fields/nso.webp',
  'Nature Spirits': '/fields/nsp.webp',
  'Virus Busters': '/fields/vb.webp',
  'Wind Guardians': '/fields/wg.webp'
}

export function DigimonDetailsClassification({
  attribute,
  attributeImage,
  fields,
  alignment = 'center'
}: DigimonDetailsClassificationProps) {
  const label = [
    attribute && getTexts('GAME_DETAILS_ATTRIBUTE_LABEL') + ': ' + attribute,
    ...fields.map((field) => getTexts('DIGIMON_FIELDS_LABEL') + ': ' + field)
  ].join('; ')

  return (
    <div
      className="digimon-details-screen-classifications"
      data-alignment={alignment}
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
          const image = fieldImagePaths[field]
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
