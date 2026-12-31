import type { FC } from 'react'

import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { DigitalEncyclopediaScreen } from '@/Components/pages/DigitalEncyclopediaScreen'
import type { MenuLayerProps } from '@/Components/organisms/MenuLayer/MenuLayer.type'
import { InventoryScreen } from '@/Components/pages/InventoryScreen'
import { MainMenuScreen } from '@/Components/pages/MainMenuScreen'
import { PlayerProfileScreen } from '@/Components/pages/PlayerProfileScreen'
import { QuestsScreen } from '@/Components/pages/QuestsScreen'
import { ResearchScreen } from '@/Components/pages/ResearchScreen'

export const MenuLayer: FC<MenuLayerProps> = ({ onLogout }) => {
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  const { profile, markPageSeen } = usePlayerProfile()

  return (
    <>
      {activeGameScreen === 'menu' && <MainMenuScreen onLogout={onLogout} />}
      {activeGameScreen === 'inventory' && <InventoryScreen />}
      {activeGameScreen === 'encyclopedia' && (
        <DigitalEncyclopediaScreen
          showIntroduction={!profile?.seenPages.includes('encyclopedia')}
          onDismissIntroduction={() => markPageSeen('encyclopedia')}
        />
      )}
      {activeGameScreen === 'research' && (
        <ResearchScreen
          showIntroduction={!profile?.seenPages.includes('research')}
          onDismissIntroduction={() => markPageSeen('research')}
        />
      )}
      {activeGameScreen === 'quests' && (
        <QuestsScreen
          showIntroduction={!profile?.seenPages.includes('quests')}
          onDismissIntroduction={() => markPageSeen('quests')}
        />
      )}
      {activeGameScreen === 'profile' && profile && <PlayerProfileScreen />}
    </>
  )
}
