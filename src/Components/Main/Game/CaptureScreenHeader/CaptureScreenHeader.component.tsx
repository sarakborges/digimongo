import { Button } from '../../../../DesignSystem/Button'
import { FaPersonRunning } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureScreenHeader.style.css'

type CaptureScreenHeaderProps = {
  name: string
  cp: number | null
  showExit: boolean
  onExit: () => void
}

export function CaptureScreenHeader({
  name,
  cp,
  showExit,
  onExit
}: CaptureScreenHeaderProps) {
  return (
    <>
      {showExit && (
        <Button
          type="button"
          size="control"
          className="capture-screen-abandon-button"
          aria-label={getTexts('GAME_CAPTURE_ABANDON_LABEL')}
          title={getTexts('GAME_CAPTURE_ABANDON_TITLE')}
          onClick={onExit}
        >
          <FaPersonRunning aria-hidden="true" />
        </Button>
      )}
      <header className="capture-screen-header">
        <div className="capture-screen-identity">
          <h1 className="capture-screen-name">{name}</h1>
          <span className="game-cp">
            {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
          </span>
        </div>
      </header>
    </>
  )
}
