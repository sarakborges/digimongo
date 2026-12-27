import type { FC } from 'react'

import { DigitalEncyclopediaScreen } from '@/Components/Main/Game/DigitalEncyclopediaScreen'
import type { GameMenuLayerProps } from '@/Components/Main/Game/GameMenuLayer/GameMenuLayer.type'
import { InventoryScreen } from '@/Components/Main/Game/InventoryScreen'
import { MainMenuScreen } from '@/Components/Main/Game/MainMenuScreen'
import { PlayerProfileScreen } from '@/Components/Main/Game/PlayerProfileScreen'
import { QuestsScreen } from '@/Components/Main/Game/QuestsScreen'
import { ResearchScreen } from '@/Components/Main/Game/ResearchScreen'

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
  <>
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
  </>
)
