import { FaPersonRunning } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import '@/Components/molecules/CaptureHeader/CaptureHeader.Style.css'
import type { CaptureHeaderProps } from '@/Components/molecules/CaptureHeader/CaptureHeader.Type'

export function CaptureHeader({
  name,
  cp,
  showExit,
  onExit
}: CaptureHeaderProps) {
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
          <span data-slot="cp">CP {cp == null ? '—' : cp.toLocaleString()}</span>
        </div>
      </header>
    </>
  )
}
