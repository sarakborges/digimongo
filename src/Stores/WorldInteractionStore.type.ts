import type { DigimonEncounter, PointOfInterest } from '@/Types/Index'

export type WorldInteractionStoreState = {
  selectedEncounter: DigimonEncounter | null
  selectedPointOfInterest: PointOfInterest | null
  selectedDungeon: PointOfInterest | null
  setSelectedEncounter: (encounter: DigimonEncounter | null) => void
  setSelectedPointOfInterest: (point: PointOfInterest | null) => void
  setSelectedDungeon: (dungeon: PointOfInterest | null) => void
  reset: () => void
}
