import { FaTrashCan } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import type { DigimonDetailsScreenActionsProps } from '@/Components/organisms/DigimonDetailsScreenActions/DigimonDetailsScreenActions.Type'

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
