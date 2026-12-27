import { DIGITAMA_BY_ID } from '@/GameData/Digitamas'
import { DIGIMON_FIELD_BY_ID } from '@/GameData/Fields'

import { getTexts } from '@/Helpers/Language'

import { GameDataTable } from '@/DesignSystem/GameDataTable'
import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'

import { DigimonCollectionEmptyState } from '@/Components/Main/Game/DigimonCollectionEmptyState'
import '@/Components/Main/Game/DigitamaCollectionList/DigitamaCollectionList.style.css'
import type { DigitamaCollectionListProps } from '@/Components/Main/Game/DigitamaCollectionList/DigitamaCollectionList.type'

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
            <GameDataTableEntry
              visual={
                presentation.image ? (
                  <img
                    className="digitama-collection-list-artwork"
                    src={presentation.image}
                    alt=""
                  />
                ) : null
              }
              title={presentation.name}
              variant="digitama"
            />
          )
        }}
      />
    </div>
  )
}
