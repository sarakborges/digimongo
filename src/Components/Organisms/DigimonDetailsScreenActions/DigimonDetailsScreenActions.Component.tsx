import type { DigimonDetailsScreenActionsProps } from './DigimonDetailsScreenActions.Type'
import { FaTrashCan } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

export function DigimonDetailsScreenActions({
  displayName,
  onDecompose
}: DigimonDetailsScreenActionsProps) {
  return (
    <Button
      type="button"
      size="control"
      variant="danger"
      data-control="decompose"
      aria-label={getTexts('GAME_DETAILS_DECOMPOSE_LABEL', {
        '{{NAME}}': displayName
      })}
      title={getTexts('GAME_DETAILS_DECOMPOSE_TITLE')}
      onClick={onDecompose}
    >
      <FaTrashCan aria-hidden="true" />
    </Button>
  )
}
