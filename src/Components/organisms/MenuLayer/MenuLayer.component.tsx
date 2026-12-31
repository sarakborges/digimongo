import type { FC } from 'react'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'
import { useGameNavigation } from '@/Helpers/Systems/Navigation'

import { DigitalEncyclopediaScreen } from '@/Components/pages/DigitalEncyclopediaScreen'
import type { MenuLayerProps } from '@/Components/organisms/MenuLayer/MenuLayer.type'
import { InventoryScreen } from '@/Components/pages/InventoryScreen'
import { MainMenuScreen } from '@/Components/pages/MainMenuScreen'
import { PlayerProfileScreen } from '@/Components/pages/PlayerProfileScreen'
import { QuestsScreen } from '@/Components/pages/QuestsScreen'
import { ResearchScreen } from '@/Components/pages/ResearchScreen'

export const MenuLayer: FC<MenuLayerProps> = ({ onLogout }) => {
  const { profile, markPageSeen } = usePlayerProfile()
  const navigation = useGameNavigation()
  const { activeGameScreen } = navigation

  return (
    <>
      {activeGameScreen === 'menu' && (
        <MainMenuScreen
          onNavigate={navigation.transitionTo}
          onLogout={onLogout}
        />
      )}
      {activeGameScreen === 'inventory' && (
        <InventoryScreen onBack={navigation.handleOpenMenu} />
      )}
      {activeGameScreen === 'encyclopedia' && (
        <DigitalEncyclopediaScreen
          showIntroduction={!profile?.seenPages.includes('encyclopedia')}
          onDismissIntroduction={() => markPageSeen('encyclopedia')}
          onBack={navigation.handleOpenMenu}
        />
      )}
      {activeGameScreen === 'research' && (
        <ResearchScreen
          showIntroduction={!profile?.seenPages.includes('research')}
          onDismissIntroduction={() => markPageSeen('research')}
          onBack={navigation.handleOpenMenu}
        />
      )}
      {activeGameScreen === 'quests' && (
        <QuestsScreen
          showIntroduction={!profile?.seenPages.includes('quests')}
          onDismissIntroduction={() => markPageSeen('quests')}
          onClose={navigation.handleReturnToMap}
        />
      )}
      {activeGameScreen === 'profile' && profile && (
        <PlayerProfileScreen onClose={navigation.handleReturnToMap} />
      )}
    </>
  )
}
