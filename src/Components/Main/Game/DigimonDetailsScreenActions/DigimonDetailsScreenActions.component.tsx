import { FaTrashCan, FaXmark } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonDetailsScreenActions.style.css'

type DigimonDetailsScreenActionsProps = {
  displayName: string
  onBack: () => void
  onDecompose: () => void
}

export function DigimonDetailsScreenActions({
  displayName,
  onBack,
  onDecompose
}: DigimonDetailsScreenActionsProps) {
  return (
    <>
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_DETAILS_BACK_LABEL')}
        title={getTexts('UI_BACK_TO_COLLECTION')}
        onClick={onBack}
      >
        <FaXmark aria-hidden="true" />
      </Button>
      <Button
        type="button"
        className="game-control-button digimon-details-screen-decompose"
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
