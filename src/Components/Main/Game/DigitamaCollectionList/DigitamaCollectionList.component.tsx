import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import { DIGITAMA_BY_ID } from '../../../../GameData/Digitamas'
import { DIGIMON_FIELD_BY_ID } from '../../../../GameData/Fields'
import type { PlayerDigitama } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'

import { getTexts } from '../../../../Helpers/Language'

import './DigitamaCollectionList.style.css'

type DigitamaCollectionListProps = {
  digitamas: PlayerDigitama[]
}

function getDigitamaPresentation(digitamaId?: string) {
  const fieldId = DIGITAMA_BY_ID[digitamaId ?? '']?.fieldId
  const field = DIGIMON_FIELD_BY_ID[fieldId ?? '']

  return {
    name: field?.name ?? getTexts('DIGIMON_FIELD_UNKNOWN'),
    image: field ? `/digitamas/${field.id}.png` : undefined
  }
}

export function DigitamaCollectionList({
  digitamas
}: DigitamaCollectionListProps) {
  if (digitamas.length === 0) {
    return (
      <DigimonCollectionEmptyState
        title={getTexts('GAME_COLLECTION_NO_DIGITAMAS_TITLE')}
        description={getTexts('GAME_COLLECTION_NO_DIGITAMAS_DESCRIPTION')}
      />
    )
  }

  return (
    <div className="digimon-collection-screen-digitama-list">
      <GameDataTable
        items={digitamas}
        getKey={(digitama) => digitama.id}
        renderItem={(digitama) => {
          const presentation = getDigitamaPresentation(digitama.digitamaId)

          return (
            <article className="game-data-table-entry digitama-collection-entry">
              <span
                className="game-data-table-entry-visual digitama-collection-entry-visual"
                aria-hidden="true"
              >
                {presentation.image && (
                  <img src={presentation.image} alt="" />
                )}
              </span>
              <strong className="game-data-table-entry-title">
                {presentation.name}
              </strong>
            </article>
          )
        }}
      />
    </div>
  )
}
