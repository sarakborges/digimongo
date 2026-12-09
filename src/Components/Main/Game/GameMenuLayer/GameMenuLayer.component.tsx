import type { FC } from 'react'

import { DigitalEncyclopediaScreen } from '../DigitalEncyclopediaScreen'
import { MainMenuScreen } from '../MainMenuScreen'
import { PlayerProfileScreen } from '../PlayerProfileScreen'
import { QuestsScreen } from '../QuestsScreen'
import { ResearchScreen } from '../ResearchScreen'
import type { GameMenuLayerProps } from './GameMenuLayer.type'

import './GameMenuLayer.style.css'

export const GameMenuLayer: FC<GameMenuLayerProps> = ({
  screen,
  speciesById,
  playerName,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  showEncyclopediaIntroduction,
  showResearchIntroduction,
  showQuestsIntroduction,
  onCloseMenu,
  onOpenDigimons,
  onOpenEncyclopedia,
  onOpenResearch,
  onOpenQuests,
  onDismissEncyclopediaIntroduction,
  onDismissResearchIntroduction,
  onDismissQuestsIntroduction,
  onCloseProfile,
  onBackToMenu
}) => (
  <div className="game-menu-layer">
    {screen === 'menu' && (
      <MainMenuScreen
        onClose={onCloseMenu}
        onOpenDigimons={onOpenDigimons}
        onOpenEncyclopedia={onOpenEncyclopedia}
        onOpenResearch={onOpenResearch}
        onOpenQuests={onOpenQuests}
      />
    )}
    {screen === 'encyclopedia' && (
      <DigitalEncyclopediaScreen
        speciesById={speciesById}
        showIntroduction={showEncyclopediaIntroduction}
        onDismissIntroduction={onDismissEncyclopediaIntroduction}
        onBack={onBackToMenu}
      />
    )}
    {screen === 'research' && (
      <ResearchScreen
        discoveredPatternsCount={discoveredPatternsCount}
        digimonsComposed={statistics.digimonsComposed}
        showIntroduction={showResearchIntroduction}
        onDismissIntroduction={onDismissResearchIntroduction}
        onBack={onBackToMenu}
      />
    )}
    {screen === 'quests' && (
      <QuestsScreen
        showIntroduction={showQuestsIntroduction}
        onDismissIntroduction={onDismissQuestsIntroduction}
        onBack={onBackToMenu}
      />
    )}
    {screen === 'profile' && (
      <PlayerProfileScreen
        name={playerName}
        experience={experience}
        digitalEnergy={digitalEnergy}
        codeFragments={codeFragments}
        discoveredPatternsCount={discoveredPatternsCount}
        statistics={statistics}
        onClose={onCloseProfile}
      />
    )}
  </div>
)
