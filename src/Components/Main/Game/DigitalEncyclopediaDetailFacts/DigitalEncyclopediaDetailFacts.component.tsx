import type { DigitalEncyclopediaDetailFactsProps } from './DigitalEncyclopediaDetailFacts.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaDetailFacts.style.css'

export function DigitalEncyclopediaDetailFacts({
  species
}: DigitalEncyclopediaDetailFactsProps) {
  return (
    <>
      <section className="digital-encyclopedia-screen-section">
        <div className="digital-encyclopedia-screen-facts">
          <div>
            <span>{getTexts('GAME_ENCYCLOPEDIA_STAGE_LABEL')}</span>
            <strong>{species.stage}</strong>
          </div>
        </div>
      </section>

      <section className="digital-encyclopedia-screen-section">
        <h2
          className="game-ui-heading"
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
          className="game-ui-heading"
          data-variant="digimon-details-card-title"
        >
          {getTexts('GAME_ENCYCLOPEDIA_BASE_STATS_LABEL')}
        </h2>
        <div className="digital-encyclopedia-screen-stats">
          <div className="game-card">
            <span
              className="game-ui-heading"
              data-variant="digimon-details-card-title"
            >
              {getTexts('DIGIMON_STAT_ATTACK')}
            </span>
            <strong>{species.baseStats.attack}</strong>
          </div>
          <div className="game-card">
            <span
              className="game-ui-heading"
              data-variant="digimon-details-card-title"
            >
              {getTexts('DIGIMON_STAT_DEFENSE')}
            </span>
            <strong>{species.baseStats.defense}</strong>
          </div>
          <div className="game-card">
            <span
              className="game-ui-heading"
              data-variant="digimon-details-card-title"
            >
              {getTexts('DIGIMON_STAT_STAMINA')}
            </span>
            <strong>{species.baseStats.stamina}</strong>
          </div>
        </div>
      </section>
    </>
  )
}
