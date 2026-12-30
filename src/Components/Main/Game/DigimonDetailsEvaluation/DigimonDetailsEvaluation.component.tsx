import { useId } from 'react'
import type { CSSProperties } from 'react'

import { FaStar } from 'react-icons/fa6'

import { getDigimonAppraisalStars } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonDetailsEvaluation/DigimonDetailsEvaluation.style.css'
import type { DigimonDetailsEvaluationProps } from '@/Components/Main/Game/DigimonDetailsEvaluation/DigimonDetailsEvaluation.type'
import '@/Components/Main/Game/DigimonDetailsEvaluation/DigimonDetailsEvaluationBars.style.css'

export function DigimonDetailsEvaluation({
  ivs
}: DigimonDetailsEvaluationProps) {
  const titleId = useId()
  const appraisalStars = getDigimonAppraisalStars(ivs)
  const stats = [
    { name: getTexts('DIGIMON_STAT_ATTACK'), value: ivs?.attack || 0 },
    { name: getTexts('DIGIMON_STAT_DEFENSE'), value: ivs?.defense || 0 },
    { name: getTexts('DIGIMON_STAT_STAMINA'), value: ivs?.stamina || 0 }
  ]

  return (
    <section className="digimon-details-screen-ivs" aria-labelledby={titleId}>
      <header data-slot="header">
        <h2 id={titleId} className="digimon-details-screen-card-title">
          {getTexts('DIGIMON_EVALUATION_LABEL')}
        </h2>
        <div
          className="digimon-details-screen-appraisal"
          role="img"
          aria-label={getTexts('GAME_DETAILS_IV_APPRAISAL_LABEL', {
            '{{COUNT}}': String(appraisalStars)
          })}
        >
          {Array.from({ length: 3 }, (_, index) => (
            <FaStar
              data-slot="appraisal-star"
              key={index}
              data-state={index < appraisalStars ? 'active' : 'inactive'}
              aria-hidden="true"
            />
          ))}
        </div>
      </header>
      <div className="digimon-details-screen-iv-list">
        {stats.map((stat) => (
          <div className="digimon-details-screen-iv" key={stat.name}>
            <div className="digimon-details-screen-iv-heading">
              <span data-slot="stat-name">{stat.name}</span>
              <strong data-slot="stat-value">
                {stat.value}
                <small data-slot="stat-maximum">
                  {getTexts('DIGIMON_IV_MAXIMUM')}
                </small>
              </strong>
            </div>
            <div
              className="digimon-details-screen-iv-track"
              style={
                {
                  '--iv-progress': (stat.value / 15) * 100 + '%'
                } as CSSProperties
              }
              role="progressbar"
              aria-label={getTexts('GAME_DETAILS_IV_ARIA_LABEL', {
                '{{STAT}}': stat.name
              })}
              aria-valuemin={0}
              aria-valuemax={15}
              aria-valuenow={stat.value}
            >
              <span data-slot="track-fill" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
