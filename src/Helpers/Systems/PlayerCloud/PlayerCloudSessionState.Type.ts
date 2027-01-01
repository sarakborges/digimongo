import type { WorldSnapshot } from '@/Types/Index'

export type PlayerCloudSessionState = {
  initializationPromise: Promise<WorldSnapshot> | null
  initialWorldSnapshot: WorldSnapshot | null
  sessionVersion: number
}
