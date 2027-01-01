import type { NotifyGameEvent } from '../Notifications/UseGameNotifications.Type'
import { performPlayerCloudAction } from '../PlayerCloud/Index'
import { isDigimonDecomposeActionResult } from './IsDigimonDecomposeActionResult.Helper'

export async function runPlayerCollectionAction(
  action: 'decompose' | 'power-up' | 'evolve',
  path: string,
  targetId: string,
  body: Record<string, string | number | boolean>,
  pendingActionKeys: Map<string, string>,
  inFlightActions: Set<string>,
  notifyGameEvent: NotifyGameEvent
): Promise<boolean> {
  const actionKey = action + ':' + targetId
  if (inFlightActions.has(actionKey)) return false

  inFlightActions.add(actionKey)
  const idempotencyKey =
    pendingActionKeys.get(actionKey) ?? window.crypto.randomUUID()
  pendingActionKeys.set(actionKey, idempotencyKey)

  try {
    const result = await performPlayerCloudAction(path, body, idempotencyKey)

    if (action === 'decompose') {
      if (!isDigimonDecomposeActionResult(result)) {
        throw new Error('Invalid Digimon decompose reward response.')
      }

      notifyGameEvent({ type: 'digimon-decompose-rewards', result })
    }

    pendingActionKeys.delete(actionKey)
    return true
  } catch (error) {
    console.error('Player Digimon action failed.', error)
    return false
  } finally {
    inFlightActions.delete(actionKey)
  }
}
