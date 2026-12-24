import type { CSSProperties } from 'react'

import type { CSSProperties } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonDetailsClassification } from '../DigimonDetailsClassification'
import { FaPencil } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonDetailsHero.style.css'
import './DigimonDetailsHeroIdentity.style.css'

type DigimonDetailsHeroProps = {
  displayName: string
  cp: number | null
  levelProgress: number
  speciesImage?: string
  speciesName?: string
  attribute: string
  attributeImage?: string
  fields: string[]
  showProgress?: boolean
  onRequestRename?: () => void
}

export function DigimonDetailsHero({
  displayName,
  cp,
  levelProgress,
  speciesImage,
  speciesName,
  attribute,
  attributeImage,
  fields,
  showProgress = true,
  onRequestRename
}: DigimonDetailsHeroProps) {
  return (
    <section className="digimon-details-screen-hero">
      {showProgress && (
        <>
          <p className="game-cp digimon-details-screen-cp">
            {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
          </p>
          <div
            className="digimon-details-screen-cp-arc"
            style={{ '--level-progress': levelProgress + '%' } as CSSProperties}
            aria-hidden="true"
          />
        </>
      )}
      <div className="digimon-details-screen-visual">
        <DigimonArtwork
          src={speciesImage}
          alt={speciesName ?? ''}
          draggable={false}
        />
      </div>
      <div className="digimon-details-screen-name-row">
        <h1 className="digimon-details-screen-name">
          <span className="digimon-details-screen-name-label">
            {displayName}
          </span>
          {onRequestRename && (
            <Button
              type="button"
              size="control"
              small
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
    </section>
  )
}
