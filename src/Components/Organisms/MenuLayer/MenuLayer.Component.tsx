import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { DigitalEncyclopediaScreen } from '@/Components/Pages/DigitalEncyclopediaScreen/Index'
import { InventoryScreen } from '@/Components/Pages/InventoryScreen/Index'
import { MainMenuScreen } from '@/Components/Pages/MainMenuScreen/Index'
import { PlayerProfileScreen } from '@/Components/Pages/PlayerProfileScreen/Index'
import { QuestsScreen } from '@/Components/Pages/QuestsScreen/Index'
import { ResearchScreen } from '@/Components/Pages/ResearchScreen/Index'

export function MenuLayer() {
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  return (
    <>
      {activeGameScreen === 'menu' && <MainMenuScreen />}
      {activeGameScreen === 'inventory' && <InventoryScreen />}
      {activeGameScreen === 'encyclopedia' && <DigitalEncyclopediaScreen />}
      {activeGameScreen === 'research' && <ResearchScreen />}
      {activeGameScreen === 'quests' && <QuestsScreen />}
      {activeGameScreen === 'profile' && <PlayerProfileScreen />}
    </>
  )
}
