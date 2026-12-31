import { getTexts } from '@/Helpers/Language'

import '@/Components/molecules/CaptureInstructions/CaptureInstructions.style.css'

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
