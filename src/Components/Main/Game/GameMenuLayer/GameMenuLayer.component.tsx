import type { FC } from 'react'

import { DigitalEncyclopediaScreen } from '../DigitalEncyclopediaScreen'
import { InventoryScreen } from '../InventoryScreen'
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
  dailyStreaks,
  showEncyclopediaIntroduction,
  showResearchIntroduction,
  showQuestsIntroduction,
  onCloseMenu,
  onLogout,
  onOpenDigimons,
  onOpenInventory,
  onOpenEncyclopedia,
  onOpenResearch,
  onDismissEncyclopediaIntroduction,
  onDismissResearchIntroduction,
  onDismissQuestsIntroduction,
  onRenamePlayerName,
  notifyGameEvent,
  onCloseProfile,
  onBackToMenu
}) => (
  <div className="game-menu-layer">
    {screen === 'menu' && (
      <MainMenuScreen
        onClose={onCloseMenu}
        onLogout={onLogout}
        onOpenDigimons={onOpenDigimons}
        onOpenInventory={onOpenInventory}
        onOpenEncyclopedia={onOpenEncyclopedia}
        onOpenResearch={onOpenResearch}
      />
    )}
    {screen === 'inventory' && <InventoryScreen onBack={onBackToMenu} />}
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
        showIntroduction={showResearchIntroduction}
        onDismissIntroduction={onDismissResearchIntroduction}
        onBack={onBackToMenu}
      />
    )}
    {screen === 'quests' && (
      <QuestsScreen
        showIntroduction={showQuestsIntroduction}
        onDismissIntroduction={onDismissQuestsIntroduction}
        onClose={onCloseMenu}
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
        dailyStreaks={dailyStreaks}
        onRenamePlayerName={onRenamePlayerName}
        notifyGameEvent={notifyGameEvent}
        onClose={onCloseProfile}
      />
    )}
  </div>
)
