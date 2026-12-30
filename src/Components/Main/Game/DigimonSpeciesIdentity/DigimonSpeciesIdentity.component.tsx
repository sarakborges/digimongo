import { FaPencil } from 'react-icons/fa6'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { DigimonDetailsClassification } from '@/Components/Main/Game/DigimonDetailsClassification'
import '@/Components/Main/Game/DigimonSpeciesIdentity/DigimonSpeciesIdentity.style.css'
import type { DigimonSpeciesIdentityProps } from '@/Components/Main/Game/DigimonSpeciesIdentity/DigimonSpeciesIdentity.type'

export function DigimonSpeciesIdentity({
  displayName,
  species,
  onRequestRename
}: DigimonSpeciesIdentityProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species?.attribute
  )

  return (
    <div className="digimon-species-identity">
      <div className="digimon-species-identity-visual">
        <DigimonArtwork
          className="digimon-species-identity-artwork"
          src={species?.image}
          alt={species?.name ?? ''}
          draggable={false}
        />
      </div>
      <div className="digimon-species-identity-details">
        <div className="digimon-species-identity-name-row">
          <h1 className="digimon-species-identity-name">
            <span className="digimon-species-identity-name-label">
              {displayName}
            </span>
            {onRequestRename && (
              <Button
                type="button"
                size="control-mini"
                aria-label={getTexts('GAME_DETAILS_RENAME_LABEL', {
                  '{{NAME}}': displayName
                })}
                title={getTexts('GAME_DETAILS_RENAME_LABEL', {
                  '{{NAME}}': displayName
                })}
                onClick={onRequestRename}
              >
                <FaPencil aria-hidden="true" />
              </Button>
            )}
          </h1>
        </div>
        <DigimonDetailsClassification
          attribute={attribute}
          attributeImage={attributeImage}
          fields={species?.fields ?? []}
        />
      </div>
    </div>
  )
}
