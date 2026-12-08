import type { FC } from 'react'

import type { DigimonSpecies, PlayerProfileStatistics } from '../../../../Types'
import { DigitalEncyclopediaScreen } from '../DigitalEncyclopediaScreen'
import { MainMenuScreen } from '../MainMenuScreen'
import { PlayerProfileScreen } from '../PlayerProfileScreen'
import { ResearchScreen } from '../ResearchScreen'
import { QuestsScreen } from '../QuestsScreen'

import './GameMenuLayer.style.css'

type MenuScreen = 'menu' | 'profile' | 'encyclopedia' | 'research' | 'quests'

type GameMenuLayerProps = {
  screen: MenuScreen | null
  speciesById: Record<string, DigimonSpecies>
  playerName: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  onCloseMenu: () => void
  onOpenDigimons: () => void
  onOpenEncyclopedia: () => void
  onOpenResearch: () => void
  onBackToMap: () => void
  showResearchIntroduction: boolean
  showQuestsIntroduction: boolean
  onDismissResearchIntroduction: () => void
  onDismissQuestsIntroduction: () => void
  onCloseProfile: () => void
  onBackToMenu: () => void
}

export const GameMenuLayer: FC<GameMenuLayerProps> = ({
  screen,
  speciesById,
  playerName,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  onCloseMenu,
  onOpenDigimons,
  onOpenEncyclopedia,
  onOpenResearch,
  onBackToMap,
  showResearchIntroduction,
  showQuestsIntroduction,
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
      />
    )}

    {screen === 'encyclopedia' && (
      <DigitalEncyclopediaScreen
        speciesById={speciesById}
        onBack={onBackToMenu}
      />
    )}

    {screen === 'research' && <ResearchScreen showIntroduction={showResearchIntroduction} onDismissIntroduction={onDismissResearchIntroduction} onBack={onBackToMenu} />}
    {screen === 'quests' && <QuestsScreen showIntroduction={showQuestsIntroduction} onDismissIntroduction={onDismissQuestsIntroduction} onBack={onBackToMap} />}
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
