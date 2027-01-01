import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { DigitalEncyclopediaScreen } from '@/Components/pages/DigitalEncyclopediaScreen/Index'
import { InventoryScreen } from '@/Components/pages/InventoryScreen/Index'
import { MainMenuScreen } from '@/Components/pages/MainMenuScreen/Index'
import { PlayerProfileScreen } from '@/Components/pages/PlayerProfileScreen/Index'
import { QuestsScreen } from '@/Components/pages/QuestsScreen/Index'
import { ResearchScreen } from '@/Components/pages/ResearchScreen/Index'

export function MenuLayer() {
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  return (
    <>
      {activeGameScreen === 'menu' && <MainMenuScreen />}
      {activeGameScreen === 'inventory' && <InventoryScreen />}
      {activeGameScreen === 'encyclopedia' && (
        <DigitalEncyclopediaScreen />
      )}
      {activeGameScreen === 'research' && <ResearchScreen />}
      {activeGameScreen === 'quests' && <QuestsScreen />}
      {activeGameScreen === 'profile' && <PlayerProfileScreen />}
    </>
  )
}
