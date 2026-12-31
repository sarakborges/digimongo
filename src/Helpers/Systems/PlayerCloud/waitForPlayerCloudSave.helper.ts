import { playerCloudPersistenceState } from './playerCloudPersistence.state'

export async function waitForPlayerCloudSave(): Promise<void> {
  const currentSave = playerCloudPersistenceState.savePromise

  if (currentSave) await currentSave
}
