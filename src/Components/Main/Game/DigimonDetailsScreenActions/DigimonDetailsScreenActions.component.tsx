import { Button } from '../../../../DesignSystem/Button'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { FaTrashCan } from 'react-icons/fa6'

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
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_DETAILS_BACK_LABEL')}
        title={getTexts('UI_BACK_TO_COLLECTION')}
        onClick={onBack}
      />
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
