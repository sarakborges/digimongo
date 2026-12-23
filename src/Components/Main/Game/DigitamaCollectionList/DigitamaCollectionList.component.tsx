import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import { DIGITAMA_BY_ID } from '../../../../GameData/Digitamas'
import type { PlayerDigitama } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { FaEgg } from 'react-icons/fa6'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import './DigitamaCollectionList.style.css'

type DigitamaCollectionListProps = {
  digitamas: PlayerDigitama[]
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
              {DIGITAMA_BY_ID[digitama.digitamaId ?? '']?.name ??
                getTexts('GAME_COLLECTION_DIGITAMA_ENTRY_TITLE')}
            </strong>
            <span className="game-data-table-entry-meta">
              {new Date(digitama.foundAt).toLocaleDateString(getTextLocale())}
            </span>
          </article>
        )}
      />
    </div>
  )
}
