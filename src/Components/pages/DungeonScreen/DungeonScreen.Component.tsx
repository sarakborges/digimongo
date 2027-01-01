import { getTexts } from '@/Helpers/Language'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal/Index'
import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton/Index'
import { WorldPointDetails } from '@/Components/organisms/WorldPointDetails/Index'

export function DungeonScreen() {
  const { profile, markDungeonIntroductionSeen } = usePlayerProfile()
  const point = useWorldInteractionStore((state) => state.selectedDungeon)
  const setSelectedDungeon = useWorldInteractionStore(
    (state) => state.setSelectedDungeon
  )
  const triggerTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )

  if (!point) return null

  return (
    <WorldPointDetails
      variant="dungeon"
      point={point}
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_POI_BACK_LABEL')}
          onClick={() => {
            setSelectedDungeon(null)
            triggerTransition()
          }}
        />
      }
    >
      {!profile?.seenPages.includes('dungeon') && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_DUNGEON_INTRODUCTION_TITLE')}
          description={getTexts('GAME_DUNGEON_INTRODUCTION_DESCRIPTION')}
          onContinue={markDungeonIntroductionSeen}
        />
      )}
    </WorldPointDetails>
  )
}
