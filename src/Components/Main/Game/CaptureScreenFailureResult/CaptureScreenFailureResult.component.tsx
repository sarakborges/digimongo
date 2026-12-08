import type { RefObject } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureScreenFailureResult.style.css'

type CaptureScreenFailureResultProps = {
  resultRef: RefObject<HTMLDivElement | null>
  messageRef: RefObject<HTMLDivElement | null>
  actionRef: RefObject<HTMLDivElement | null>
  onExit: () => void
}

export function CaptureScreenFailureResult({
  resultRef,
  messageRef,
  actionRef,
  onExit
}: CaptureScreenFailureResultProps) {
  return (
    <div
      ref={resultRef}
      className="capture-screen-result capture-screen-result-failed"
    >
      <div ref={messageRef} className="capture-screen-failure-message">
        <h2>{getTexts('GAME_CAPTURE_FAILURE_TITLE')}</h2>
        <p>{getTexts('GAME_CAPTURE_FAILURE_DESCRIPTION')}</p>
      </div>
      <div ref={actionRef}>
        <Button type="button" onClick={onExit}>
          {getTexts('UI_RETURN_TO_MAP')}
        </Button>
      </div>
    </div>
  )
}
