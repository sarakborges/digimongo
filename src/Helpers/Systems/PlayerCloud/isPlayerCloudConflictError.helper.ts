import { PlayerCloudRequestError } from './PlayerCloudRequestError.error'

export function isPlayerCloudConflictError(error: unknown): boolean {
  return error instanceof PlayerCloudRequestError && error.status === 409
}
