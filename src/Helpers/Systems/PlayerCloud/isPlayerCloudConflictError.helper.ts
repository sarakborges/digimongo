import { PlayerCloudRequestError } from './PlayerCloudRequestError.helper'

export function isPlayerCloudConflictError(error: unknown): boolean {
  return error instanceof PlayerCloudRequestError && error.status === 409
}
