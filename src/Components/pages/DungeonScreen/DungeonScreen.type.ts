import type { PointOfInterest } from '../../../../Types'

export type DungeonScreenProps = {
  point: PointOfInterest
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onClose: () => void
}
