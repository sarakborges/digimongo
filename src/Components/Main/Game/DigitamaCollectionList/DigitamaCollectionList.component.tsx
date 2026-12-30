import { DIGITAMA_BY_ID } from '@/GameData/Digitamas'
import { DIGIMON_FIELD_BY_ID } from '@/GameData/Fields'

import { getTexts } from '@/Helpers/Language'

import { GameDataTable } from '@/DesignSystem/GameDataTable'
import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'

import type { DigitamaCollectionListProps } from '@/Components/Main/Game/DigitamaCollectionList/DigitamaCollectionList.type'
import { GameEmptyState } from '@/Components/Main/Game/GameEmptyState'
import '@/Components/Main/Game/DigitamaCollectionList/DigitamaCollectionList.style.css'

export function DigitamaCollectionList({
  digitamas
}: DigitamaCollectionListProps) {
  if (digitamas.length === 0) {
    return (
      <GameEmptyState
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
          const fieldId = DIGITAMA_BY_ID[digitama.digitamaId ?? '']?.fieldId
          const field = DIGIMON_FIELD_BY_ID[fieldId ?? '']

          return (
            <GameDataTableEntry
              visual={
                field ? (
                  <img
                    className="digitama-collection-list-artwork"
                    src={`/digitamas/${field.id}.png`}
                    alt=""
                  />
                ) : null
              }
              title={field?.name ?? getTexts('DIGIMON_FIELD_UNKNOWN')}
            />
          )
        }}
      />
    </div>
  )
}
