import { playerCloudPersistenceState } from './playerCloudPersistenceState'

export async function waitForPlayerCloudSave(): Promise<void> {
  const currentSave = playerCloudPersistenceState.savePromise

  if (currentSave) await currentSave
}
