import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/CaptureScreenInstructions/CaptureScreenInstructions.style.css'

export function CaptureScreenInstructions() {
  return (
    <div className="capture-screen-status">
      <p className="capture-screen-instruction">
        <span>{getTexts('GAME_CAPTURE_INSTRUCTION_PRIMARY')}</span>
        <span>{getTexts('GAME_CAPTURE_INSTRUCTION_SECONDARY')}</span>
      </p>
    </div>
  )
}
