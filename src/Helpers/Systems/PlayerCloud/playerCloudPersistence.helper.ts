import type { PlayerProfile } from '../../../Types'

type EditablePlayerProfile = Partial<
  Pick<PlayerProfile, 'name' | 'seenPages' | 'digimonCollectionSort'>
>
type PendingPlayerCloudPatch = { profile?: EditablePlayerProfile }

type PlayerCloudPersistenceOptions = {
  isReady: () => boolean
  persistPatch: (patch: PendingPlayerCloudPatch) => Promise<void>
}

export function createPlayerCloudPersistence({
  isReady,
  persistPatch
}: PlayerCloudPersistenceOptions) {
  let pendingPatch: PendingPlayerCloudPatch = {}
  let savePromise: Promise<void> | null = null
  let retryTimeout: number | null = null
  let batchDepth = 0

  function scheduleRetry() {
    if (retryTimeout !== null || typeof window === 'undefined') return

    retryTimeout = window.setTimeout(() => {
      retryTimeout = null
      void flush().catch((error) => {
        console.error('Could not retry player state synchronization.', error)
      })
    }, 30000)
  }

  async function flush(): Promise<void> {
    if (!isReady() || Object.keys(pendingPatch).length === 0) return

    if (savePromise) {
      await savePromise
      if (Object.keys(pendingPatch).length > 0 && retryTimeout === null) {
        await flush()
      }
      return
    }

    if (retryTimeout !== null && typeof window !== 'undefined') {
      window.clearTimeout(retryTimeout)
      retryTimeout = null
    }

    savePromise = (async () => {
      while (Object.keys(pendingPatch).length > 0) {
        const patch = pendingPatch
        pendingPatch = {}

        try {
          await persistPatch(patch)
        } catch (error) {
          pendingPatch = {
            profile: {
              ...(patch.profile ?? {}),
              ...(pendingPatch.profile ?? {})
            }
          }
          scheduleRetry()
          throw error
        }
      }
    })()

    try {
      await savePromise
    } finally {
      savePromise = null
    }
  }

  function enqueueProfilePatch(profile: EditablePlayerProfile) {
    pendingPatch = {
      profile: {
        ...(pendingPatch.profile ?? {}),
        ...profile
      }
    }
  }

  async function waitForCurrentSave(): Promise<void> {
    if (savePromise) await savePromise
  }

  function hasPendingChanges() {
    return batchDepth > 0 || Object.keys(pendingPatch).length > 0
  }

  function isBatching() {
    return batchDepth > 0
  }

  async function runBatch<Result>(
    operation: () => Result | Promise<Result>
  ): Promise<Result> {
    batchDepth += 1

    try {
      return await operation()
    } finally {
      batchDepth -= 1
      if (batchDepth === 0) {
        await flush()
      }
    }
  }

  function reset() {
    if (retryTimeout !== null && typeof window !== 'undefined') {
      window.clearTimeout(retryTimeout)
    }

    pendingPatch = {}
    savePromise = null
    retryTimeout = null
    batchDepth = 0
  }

  return {
    enqueueProfilePatch,
    flush,
    waitForCurrentSave,
    hasPendingChanges,
    isBatching,
    runBatch,
    reset
  }
}
