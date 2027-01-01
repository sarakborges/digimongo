import type { CSSProperties } from 'react'

import type { SpeciesIdentityProps } from './SpeciesIdentity.Type'
import { FaPencil } from 'react-icons/fa6'

import { getDigimonAttributePresentation } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'
import { DigimonClassification } from '@/Components/Molecules/DigimonClassification/Index'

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
            src={species?.image}
            alt={species?.name ?? ''}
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
        <DigimonClassification
          attribute={attribute}
          attributeImage={attributeImage}
          fields={species?.fields ?? []}
        />
      </div>
    </div>
  )
}
