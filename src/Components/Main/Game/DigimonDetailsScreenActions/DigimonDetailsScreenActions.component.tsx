import { Button } from '../../../../DesignSystem/Button'
import { FaTrashCan } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonDetailsScreenActions.style.css'

type DigimonDetailsScreenActionsProps = {
  displayName: string
  onDecompose: () => void
}

export function DigimonDetailsScreenActions({
  displayName,
  onDecompose
}: DigimonDetailsScreenActionsProps) {
  return (
    <>
      <Button
        type="button"
        size="control"
        className="digimon-details-screen-decompose"
        aria-label={getTexts('GAME_DETAILS_DECOMPOSE_LABEL', {
          '{{NAME}}': displayName
        })}
        title={getTexts('GAME_DETAILS_DECOMPOSE_TITLE')}
        onClick={onDecompose}
      >
        <FaTrashCan aria-hidden="true" />
      </Button>
    </>
  )
}
