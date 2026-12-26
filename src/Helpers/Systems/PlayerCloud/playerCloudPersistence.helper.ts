import type { PlayerProfile } from '../../../Types'
import { PlayerCloudRequestError } from './PlayerCloudRequestError.helper'

export type EditablePlayerProfile = Partial<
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
  let sessionVersion = 0

  function scheduleRetry(version: number) {
    if (
      retryTimeout !== null ||
      typeof window === 'undefined' ||
      version !== sessionVersion
    ) {
      return
    }

    retryTimeout = window.setTimeout(() => {
      retryTimeout = null

      if (version !== sessionVersion) return

      void flush().catch((error) => {
        console.error('Could not retry player state synchronization.', error)
      })
    }, 30000)
  }

  async function flush(): Promise<void> {
    const version = sessionVersion

    if (!isReady() || Object.keys(pendingPatch).length === 0) return

    if (savePromise) {
      await savePromise

      if (version !== sessionVersion) return

      if (Object.keys(pendingPatch).length > 0 && retryTimeout === null) {
        await flush()
      }
      return
    }

    if (retryTimeout !== null && typeof window !== 'undefined') {
      window.clearTimeout(retryTimeout)
      retryTimeout = null
    }

    const currentSavePromise = (async () => {
      while (
        version === sessionVersion &&
        Object.keys(pendingPatch).length > 0
      ) {
        const patch = pendingPatch
        pendingPatch = {}

        try {
          await persistPatch(patch)
        } catch (error) {
          if (version === sessionVersion) {
            const isClientError =
              error instanceof PlayerCloudRequestError &&
              error.status >= 400 &&
              error.status < 500

            if (isClientError) {
              if (Object.keys(pendingPatch).length > 0) {
                scheduleRetry(version)
              }
            } else {
              pendingPatch = {
                profile: {
                  ...(patch.profile ?? {}),
                  ...(pendingPatch.profile ?? {})
                }
              }
              scheduleRetry(version)
            }
          }
          throw error
        }
      }
    })()

    savePromise = currentSavePromise

    try {
      await currentSavePromise
    } finally {
      if (savePromise === currentSavePromise) {
        savePromise = null
      }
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
    const currentSave = savePromise
    if (currentSave) await currentSave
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
    const version = sessionVersion
    batchDepth += 1

    try {
      return await operation()
    } finally {
      if (version === sessionVersion) {
        batchDepth -= 1

        if (batchDepth === 0) {
          await flush()
        }
      }
    }
  }

  function reset() {
    sessionVersion += 1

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
