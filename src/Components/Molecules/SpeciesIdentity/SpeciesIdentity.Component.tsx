import type { SpeciesIdentityProps } from './SpeciesIdentity.Type'
import { FaPencil } from 'react-icons/fa6'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { DigimonClassification } from '@/Components/Molecules/DigimonClassification/Index'
import { DigimonPortrait } from '@/Components/Molecules/DigimonPortrait/Index'

import './SpeciesIdentity.Style.css'

export function SpeciesIdentity({
  displayName,
  species,
  onRequestRename,
  visualProgress
}: SpeciesIdentityProps) {
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species?.attribute
  )

  return (
    <div className="digimon-species-identity">
      <DigimonPortrait
        image={species?.image}
        alt={species?.name ?? ''}
        progress={visualProgress}
      />
      <div className="digimon-species-identity-details">
        <div className="digimon-species-identity-name-row">
          <h1 className="digimon-species-identity-name">
            <span className="digimon-species-identity-name-label">
              {displayName}
            </span>
            {onRequestRename && (
              <Button
                type="button"
                size="compact"
                iconOnly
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
        <DigimonClassification
          attribute={attribute}
          attributeImage={attributeImage}
          fields={species?.fields ?? []}
        />
      </div>
    </div>
  )
}
