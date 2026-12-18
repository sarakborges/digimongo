import { Button } from '../../../../DesignSystem/Button'
import { FaList, FaTableCells } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionDisplayTrigger.style.css'

type DigimonCollectionDisplayTriggerProps = {
  format: 'table' | 'list'
  onToggle: () => void
}

export function DigimonCollectionDisplayTrigger({
  format,
  onToggle
}: DigimonCollectionDisplayTriggerProps) {
  const nextFormat = format === 'table' ? 'list' : 'table'
  const nextLabel = getTexts(
    nextFormat === 'list'
      ? 'GAME_COLLECTION_VIEW_LIST'
      : 'GAME_COLLECTION_VIEW_TABLE'
  )

  return (
    <Button
      type="button"
      size="control"
      className="digimon-collection-display-trigger"
      aria-label={getTexts('GAME_COLLECTION_VIEW_BUTTON_LABEL', {
        '{{FORMAT}}': nextLabel
      })}
      title={getTexts('GAME_COLLECTION_VIEW_BUTTON_LABEL', {
        '{{FORMAT}}': nextLabel
      })}
      onClick={onToggle}
    >
      {format === 'table' ? (
        <FaList aria-hidden="true" />
      ) : (
        <FaTableCells aria-hidden="true" />
      )}
    </Button>
  )
}
