import type { FC } from 'react'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { DigitalEncyclopediaScreen } from '@/Components/pages/DigitalEncyclopediaScreen'
import type { GameMenuLayerProps } from '@/Components/Main/Game/GameMenuLayer/GameMenuLayer.type'
import { InventoryScreen } from '@/Components/pages/InventoryScreen'
import { MainMenuScreen } from '@/Components/pages/MainMenuScreen'
import { PlayerProfileScreen } from '@/Components/pages/PlayerProfileScreen'
import { QuestsScreen } from '@/Components/pages/QuestsScreen'
import { ResearchScreen } from '@/Components/pages/ResearchScreen'

export const GameMenuLayer: FC<GameMenuLayerProps> = ({
  screen,
  onNavigate,
  onLogout
}) => {
  const { profile, markPageSeen } = usePlayerProfile()

  return (
    <>
      {screen === 'menu' && (
        <MainMenuScreen onNavigate={onNavigate} onLogout={onLogout} />
      )}
      {screen === 'inventory' && (
        <InventoryScreen onBack={() => onNavigate('menu')} />
      )}
      {screen === 'encyclopedia' && (
        <DigitalEncyclopediaScreen
          showIntroduction={!profile?.seenPages.includes('encyclopedia')}
          onDismissIntroduction={() => markPageSeen('encyclopedia')}
          onBack={() => onNavigate('menu')}
        />
      )}
      {screen === 'research' && (
        <ResearchScreen
          showIntroduction={!profile?.seenPages.includes('research')}
          onDismissIntroduction={() => markPageSeen('research')}
          onBack={() => onNavigate('menu')}
        />
      )}
      {screen === 'quests' && (
        <QuestsScreen
          showIntroduction={!profile?.seenPages.includes('quests')}
          onDismissIntroduction={() => markPageSeen('quests')}
          onClose={() => onNavigate('map')}
        />
      )}
      {screen === 'profile' && profile && (
        <PlayerProfileScreen onClose={() => onNavigate('map')} />
      )}
    </>
  )
}
