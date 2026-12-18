import { useMutation } from '@tanstack/react-query'

import type { PlayerCloudActionResponse } from './isPlayerCloudActionResponse.helper'
import { performPlayerCloudAction } from './playerCloudStore.helper'

export type PlayerCloudActionVariables = {
  path: string
  body: Record<string, string | number | boolean>
  idempotencyKey?: string
}

export function usePlayerCloudActionMutation() {
  return useMutation<
    PlayerCloudActionResponse,
    Error,
    PlayerCloudActionVariables
  >({
    mutationKey: ['player-cloud', 'action'],
    mutationFn: ({ path, body, idempotencyKey }) =>
      performPlayerCloudAction(path, body, idempotencyKey),
    retry: false
  })
}
