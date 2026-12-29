import type { FC } from 'react'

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
  onNavigate,
  onLogout,
  notifyGameEvent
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
        <PlayerProfileScreen
          notifyGameEvent={notifyGameEvent}
          onClose={() => onNavigate('map')}
        />
      )}
    </>
  )
}
