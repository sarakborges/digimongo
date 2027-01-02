import { getTexts } from '@/Helpers/Language/Index'

import './CaptureInstructions.Style.css'

export function CaptureInstructions() {
  return (
    <div className="capture-screen-status">
      <p className="capture-screen-instruction">
        <span>{getTexts('GAME_CAPTURE_INSTRUCTION_PRIMARY')}</span>
        <span>{getTexts('GAME_CAPTURE_INSTRUCTION_SECONDARY')}</span>
      </p>
    </div>
  )
}
