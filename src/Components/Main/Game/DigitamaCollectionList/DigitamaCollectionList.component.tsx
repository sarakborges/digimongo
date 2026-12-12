import type { PlayerDigitama } from '../../../../Types'
import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'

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
      {digitamas.map((digitama) => (
        <article
          className="digimon-collection-screen-digitama-entry"
          key={digitama.id}
        >
          <span className="digimon-collection-screen-digitama-copy">
            <strong>{getTexts('GAME_COLLECTION_DIGITAMA_ENTRY_TITLE')}</strong>
            <span>
              {new Date(digitama.foundAt).toLocaleDateString(getTextLocale())}
            </span>
          </span>
        </article>
      ))}
    </div>
  )
}
