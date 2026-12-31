import { useGameNavigationStore } from '@/stores/gameNavigation.store'

export function useGameNavigation() {
  return useGameNavigationStore()
}
