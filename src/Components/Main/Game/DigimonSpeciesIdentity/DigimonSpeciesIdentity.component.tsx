import type { CSSProperties } from 'react'

import { FaPencil } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { DigimonDetailsClassification } from '@/Components/Main/Game/DigimonDetailsClassification'
import '@/Components/Main/Game/DigimonSpeciesIdentity/DigimonSpeciesIdentity.style.css'
import type { DigimonSpeciesIdentityProps } from '@/Components/Main/Game/DigimonSpeciesIdentity/DigimonSpeciesIdentity.type'

export function DigimonSpeciesIdentity({
  displayName,
  speciesImage,
  speciesName,
  attribute,
  attributeImage,
  fields,
  onRequestRename,
  visualProgress
}: DigimonSpeciesIdentityProps) {
  return (
    <div className="digimon-species-identity">
      <div
        className="digimon-species-identity-progress-ring"
        data-progress={visualProgress !== undefined}
        style={
          visualProgress === undefined
            ? undefined
            : ({ '--level-progress': visualProgress + '%' } as CSSProperties)
        }
      >
        <div className="digimon-species-identity-progress-ring-background" />
        <div className="digimon-species-identity-visual">
          <DigimonArtwork
            className="digimon-species-identity-artwork"
            src={speciesImage}
            alt={speciesName ?? ''}
            draggable={false}
          />
        </div>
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
          fields={fields}
        />
      </div>
    </div>
  )
}
