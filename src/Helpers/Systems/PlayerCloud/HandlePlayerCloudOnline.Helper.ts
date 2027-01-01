import { flushPlayerCloudPersistence } from './FlushPlayerCloudPersistence.Helper'

export function handlePlayerCloudOnline(): void {
  void flushPlayerCloudPersistence().catch((error) => {
    console.error('Could not synchronize player state after reconnect.', error)
  })
}
