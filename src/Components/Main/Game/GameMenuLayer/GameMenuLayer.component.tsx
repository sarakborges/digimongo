import type { FC } from 'react'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { DigitalEncyclopediaScreen } from '@/Components/Main/Game/DigitalEncyclopediaScreen'
import type { GameMenuLayerProps } from '@/Components/Main/Game/GameMenuLayer/GameMenuLayer.type'
import { InventoryScreen } from '@/Components/Main/Game/InventoryScreen'
import { MainMenuScreen } from '@/Components/Main/Game/MainMenuScreen'
import { PlayerProfileScreen } from '@/Components/Main/Game/PlayerProfileScreen'
import { QuestsScreen } from '@/Components/Main/Game/QuestsScreen'
import { ResearchScreen } from '@/Components/Main/Game/ResearchScreen'

export const GameMenuLayer: FC<GameMenuLayerProps> = ({
  screen,
  onCloseMenu,
  onLogout,
  onOpenDigimons,
  onOpenInventory,
  onOpenEncyclopedia,
  onOpenResearch,
  notifyGameEvent,
  onCloseProfile,
  onBackToMenu
}) => {
  const { profile, renamePlayerName, markPageSeen } = usePlayerProfile()

  return (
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
          speciesById={DIGIMON_SPECIES}
          showIntroduction={!profile?.seenPages.includes('encyclopedia')}
          onDismissIntroduction={() => markPageSeen('encyclopedia')}
          onBack={onBackToMenu}
        />
      )}
      {screen === 'research' && (
        <ResearchScreen
          showIntroduction={!profile?.seenPages.includes('research')}
          onDismissIntroduction={() => markPageSeen('research')}
          onBack={onBackToMenu}
        />
      )}
      {screen === 'quests' && (
        <QuestsScreen
          showIntroduction={!profile?.seenPages.includes('quests')}
          onDismissIntroduction={() => markPageSeen('quests')}
          onClose={onCloseMenu}
        />
      )}
      {screen === 'profile' && profile && (
        <PlayerProfileScreen
          name={profile.name}
          experience={profile.experience}
          digitalEnergy={profile.digitalEnergy}
          codeFragments={profile.codeFragments}
          discoveredPatternsCount={profile.discoveredPatterns.length}
          statistics={profile.statistics}
          dailyStreaks={
            profile.dailyStreaks ?? {
              captures: { lastDate: '', days: 0 },
              accessPoints: { lastDate: '', days: 0 }
            }
          }
          onRenamePlayerName={renamePlayerName}
          notifyGameEvent={notifyGameEvent}
          onClose={onCloseProfile}
        />
      )}
    </>
  )
}
