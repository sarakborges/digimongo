import type { WorldSnapshot } from '../../../Types'

export type PlayerCloudSessionState = {
  initializationPromise: Promise<WorldSnapshot> | null
  initialWorldSnapshot: WorldSnapshot | null
  sessionVersion: number
}
