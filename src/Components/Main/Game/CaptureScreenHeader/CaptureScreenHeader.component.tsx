import { FaPersonRunning } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/CaptureScreenHeader/CaptureScreenHeader.style.css'
import type { CaptureScreenHeaderProps } from '@/Components/Main/Game/CaptureScreenHeader/CaptureScreenHeader.type'
import { GameCp } from '@/Components/Main/Game/GameCp'

export function CaptureScreenHeader({
  name,
  cp,
  showExit,
  onExit
}: CaptureScreenHeaderProps) {
  return (
    <>
      {showExit && (
        <div className="capture-screen-abandon">
          <Button
            type="button"
            size="control"
            aria-label={getTexts('GAME_CAPTURE_ABANDON_LABEL')}
            title={getTexts('GAME_CAPTURE_ABANDON_TITLE')}
            onClick={onExit}
          >
            <FaPersonRunning aria-hidden="true" />
          </Button>
        </div>
      )}
      <header className="capture-screen-header">
        <div className="capture-screen-identity">
          <h1 className="capture-screen-name">{name}</h1>
          <GameCp value={cp} />
        </div>
      </header>
    </>
  )
}
