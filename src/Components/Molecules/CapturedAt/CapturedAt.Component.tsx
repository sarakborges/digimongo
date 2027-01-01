import type { CapturedAtProps } from './CapturedAt.Type'

import { getTextLocale, getTexts } from '@/Helpers/Language/Index'

import './CapturedAt.Style.css'

export function CapturedAt({ capturedAt, city }: CapturedAtProps) {
  const capturedTime = new Date(capturedAt).toLocaleString(getTextLocale(), {
    year: 'numeric',
    month: 'long',
    day: '2-digit'
  })

  return (
    <p className="digimon-details-screen-caught">
      {getTexts('GAME_DETAILS_CAUGHT_AT_LABEL', {
        '{{PLACE}}': city ?? getTexts('GAME_DETAILS_UNKNOWN_PLACE_LABEL'),
        '{{TIME}}': capturedTime
      })}
    </p>
  )
}
