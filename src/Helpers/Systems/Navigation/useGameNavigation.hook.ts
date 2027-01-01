import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

export function useGameNavigation() {
  return useGameNavigationStore()
}
