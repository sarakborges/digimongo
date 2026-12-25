import type { DigimonDetailsCapturedAtProps } from './DigimonDetailsCapturedAt.type'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import './DigimonDetailsCapturedAt.style.css'

export function DigimonDetailsCapturedAt({
  capturedAt,
  city
}: DigimonDetailsCapturedAtProps) {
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
