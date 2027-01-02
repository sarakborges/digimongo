import type { DigitamaCollectionListProps } from './DigitamaCollectionList.Type'
import { DIGITAMA_BY_ID } from '@/GameData/Digitamas/Index'
import { DIGIMON_FIELD_BY_ID } from '@/GameData/Fields/Index'

import { getTexts } from '@/Helpers/Language/Index'

import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { DataView } from '@/Components/Organisms/DataView/Index'

import './DigitamaCollectionList.Style.css'

export function DigitamaCollectionList({
  digitamas
}: DigitamaCollectionListProps) {
  if (digitamas.length === 0) {
    return (
      <EmptyState
        title={getTexts('GAME_COLLECTION_NO_DIGITAMAS_TITLE')}
        description={getTexts('GAME_COLLECTION_NO_DIGITAMAS_DESCRIPTION')}
      />
    )
  }

  return (
    <div className="digimon-collection-screen-digitama-list">
      <DataView
        groups={[{ label: '', items: digitamas }]}
        displayFormat="table"
        getPresentation={(digitama) => {
          const fieldId = DIGITAMA_BY_ID[digitama.digitamaId ?? '']?.fieldId
          const field = DIGIMON_FIELD_BY_ID[fieldId ?? '']

          return {
            visual: field ? (
              <img
                className="data-view-entry-artwork"
                src={`/digitamas/${field.id}.png`}
                alt=""
              />
            ) : null,
            title: field?.name ?? getTexts('DIGIMON_FIELD_UNKNOWN')
          }
        }}
      />
    </div>
  )
}
