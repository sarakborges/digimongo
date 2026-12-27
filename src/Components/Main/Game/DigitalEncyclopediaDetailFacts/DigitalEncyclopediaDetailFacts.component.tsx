import { GameSurfaceCard } from '@/Components/Main/Game/GameSurfaceCard'
import type { DigitalEncyclopediaDetailFactsProps } from '@/Components/Main/Game/DigitalEncyclopediaDetailFacts/DigitalEncyclopediaDetailFacts.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigitalEncyclopediaDetailFacts/DigitalEncyclopediaDetailFacts.style.css'

export function DigitalEncyclopediaDetailFacts({
  species
}: DigitalEncyclopediaDetailFactsProps) {
  return (
    <>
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
          <GameSurfaceCard variant="stat">
            <span
              className="digital-encyclopedia-detail-facts-heading"
              data-variant="digimon-details-card-title"
              data-slot="stat-label"
            >
              {getTexts('DIGIMON_STAT_ATTACK')}
            </span>
            <strong data-slot="stat-value">{species.baseStats.attack}</strong>
          </GameSurfaceCard>
          <GameSurfaceCard variant="stat">
            <span
              className="digital-encyclopedia-detail-facts-heading"
              data-variant="digimon-details-card-title"
              data-slot="stat-label"
            >
              {getTexts('DIGIMON_STAT_DEFENSE')}
            </span>
            <strong data-slot="stat-value">{species.baseStats.defense}</strong>
          </GameSurfaceCard>
          <GameSurfaceCard variant="stat">
            <span
              className="digital-encyclopedia-detail-facts-heading"
              data-variant="digimon-details-card-title"
              data-slot="stat-label"
            >
              {getTexts('DIGIMON_STAT_STAMINA')}
            </span>
            <strong data-slot="stat-value">{species.baseStats.stamina}</strong>
          </GameSurfaceCard>
        </div>
      </section>
    </>
  )
}
