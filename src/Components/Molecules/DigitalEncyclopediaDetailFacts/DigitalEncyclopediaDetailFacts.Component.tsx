import type { DigitalEncyclopediaDetailFactsProps } from './DigitalEncyclopediaDetailFacts.Type'

import { getTexts } from '@/Helpers/Language/Index'

import './DigitalEncyclopediaDetailFacts.Style.css'

export function DigitalEncyclopediaDetailFacts({
  species
}: DigitalEncyclopediaDetailFactsProps) {
  const baseStats = [
    {
      label: getTexts('DIGIMON_STAT_ATTACK'),
      value: species.baseStats.attack
    },
    {
      label: getTexts('DIGIMON_STAT_DEFENSE'),
      value: species.baseStats.defense
    },
    {
      label: getTexts('DIGIMON_STAT_STAMINA'),
      value: species.baseStats.stamina
    }
  ]

  return (
    <div className="digital-encyclopedia-detail-facts">
      <section className="digital-encyclopedia-screen-section">
        <div className="digital-encyclopedia-screen-facts">
          <div data-slot="fact">
            <span data-slot="fact-label">
              {getTexts('GAME_ENCYCLOPEDIA_STAGE_LABEL')}
            </span>
            <strong data-slot="fact-value">{species.stage}</strong>
          </div>
        </div>
      </section>

      <section className="digital-encyclopedia-screen-section">
        <h2
          className="digital-encyclopedia-detail-facts-heading"
          data-variant="digimon-details-card-title"
        >
          {getTexts('GAME_ENCYCLOPEDIA_DESCRIPTION_LABEL')}
        </h2>
        <p className="digital-encyclopedia-screen-description">
          {species.description}
        </p>
      </section>

      <section className="digital-encyclopedia-screen-section">
        <h2
          className="digital-encyclopedia-detail-facts-heading"
          data-variant="digimon-details-card-title"
        >
          {getTexts('GAME_ENCYCLOPEDIA_BASE_STATS_LABEL')}
        </h2>
        <div className="digital-encyclopedia-screen-stats">
          {baseStats.map((stat) => (
            <div data-slot="stat" key={stat.label}>
              <span
                className="digital-encyclopedia-detail-facts-heading"
                data-variant="digimon-details-card-title"
                data-slot="stat-label"
              >
                {stat.label}
              </span>
              <strong data-slot="stat-value">{stat.value}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
