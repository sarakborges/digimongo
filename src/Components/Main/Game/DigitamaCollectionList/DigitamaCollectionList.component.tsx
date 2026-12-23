import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import { DIGITAMA_BY_ID } from '../../../../GameData/Digitamas'
import { DIGIMON_FIELD_BY_ID } from '../../../../GameData/Fields'
import type { PlayerDigitama } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { FaEgg } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigitamaCollectionList.style.css'

type DigitamaCollectionListProps = {
  digitamas: PlayerDigitama[]
}

function getDigitamaFieldName(digitamaId?: string) {
  const fieldId = DIGITAMA_BY_ID[digitamaId ?? '']?.fieldId

  return (
    DIGIMON_FIELD_BY_ID[fieldId ?? '']?.name ??
    getTexts('DIGIMON_FIELD_UNKNOWN')
  )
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
        renderItem={(digitama) => (
          <article className="game-data-table-entry digitama-collection-entry">
            <span className="game-data-table-entry-visual digitama-collection-entry-visual">
              <FaEgg aria-hidden="true" />
            </span>
            <strong className="game-data-table-entry-title">
              {getDigitamaFieldName(digitama.digitamaId)}
            </strong>
          </article>
        )}
      />
    </div>
  )
}
