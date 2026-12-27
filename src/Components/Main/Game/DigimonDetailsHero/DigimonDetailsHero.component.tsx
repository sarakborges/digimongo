import type { CSSProperties } from 'react'

import { Button } from '@/DesignSystem/Button'
import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { DigimonDetailsClassification } from '@/Components/Main/Game/DigimonDetailsClassification'
import { GameCp } from '@/Components/Main/Game/GameCp'
import type { DigimonDetailsHeroProps } from '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.type'
import { FaPencil } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.style.css'
import '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHeroIdentity.style.css'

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
    <section
      className="digimon-details-screen-hero"
      data-show-progress={showProgress}
    >
      {showProgress && (
        <>
          <GameCp value={cp} variant="details" />
          <div
            className="digimon-details-screen-cp-arc"
            style={{ '--level-progress': levelProgress + '%' } as CSSProperties}
            aria-hidden="true"
          />
        </>
      )}
      <div className="digimon-details-screen-visual">
        <DigimonArtwork
          className="digimon-details-screen-artwork"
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
