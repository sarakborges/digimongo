import { PlayerCloudRequestError } from './PlayerCloudRequestError.Error'

export function isPlayerCloudConflictError(error: unknown): boolean {
  return error instanceof PlayerCloudRequestError && error.status === 409
}
