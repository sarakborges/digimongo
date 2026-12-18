export type PlayerFriendsRealtimeAction =
  | 'list'
  | 'send'
  | 'accept'
  | 'reject'
  | 'cancel'
  | 'remove'

type PendingFriendsAction = {
  resolve: (friends: unknown) => void
  reject: (error: Error) => void
  timeout: number
}

type RealtimeActionMessage = {
  type?: unknown
  actionId?: unknown
  friends?: unknown
  message?: unknown
}

let socket: WebSocket | null = null
let isAuthenticated = false
const pendingActions = new Map<string, PendingFriendsAction>()
const connectionWaiters = new Set<() => void>()

function createActionId() {
  return (
    window.crypto?.randomUUID?.() ??
    Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
  )
}

function getAuthenticatedSocket() {
  return socket?.readyState === WebSocket.OPEN && isAuthenticated
    ? socket
    : null
}

function notifyConnectionWaiters() {
  connectionWaiters.forEach((notify) => notify())
}

function rejectPendingActions(message: string) {
  pendingActions.forEach((pending) => {
    window.clearTimeout(pending.timeout)
    pending.reject(new Error(message))
  })
  pendingActions.clear()
}

export function setWorldRealtimeConnection(
  connection: WebSocket,
  authenticated: boolean
) {
  socket = connection
  isAuthenticated = authenticated
  notifyConnectionWaiters()
}

export function clearWorldRealtimeConnection(connection: WebSocket) {
  if (socket !== connection) return

  socket = null
  isAuthenticated = false
  rejectPendingActions('A conexão em tempo real foi interrompida.')
  notifyConnectionWaiters()
}

function waitForAuthenticatedSocket(): Promise<WebSocket> {
  const currentSocket = getAuthenticatedSocket()
  if (currentSocket) return Promise.resolve(currentSocket)

  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      connectionWaiters.delete(notify)
      reject(new Error('A conexão em tempo real não está disponível.'))
    }, 10000)

    const notify = () => {
      const readySocket = getAuthenticatedSocket()
      if (!readySocket) return

      window.clearTimeout(timeout)
      connectionWaiters.delete(notify)
      resolve(readySocket)
    }

    connectionWaiters.add(notify)
    notify()
  })
}

export async function performPlayerFriendsRealtimeAction(
  action: PlayerFriendsRealtimeAction,
  payload: Record<string, string> = {}
): Promise<unknown> {
  const connection = await waitForAuthenticatedSocket()
  if (connection !== getAuthenticatedSocket()) {
    throw new Error('A conexão em tempo real foi alterada. Tente novamente.')
  }

  const actionId = createActionId()

  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      pendingActions.delete(actionId)
      reject(new Error('O servidor não respondeu à ação de amigos.'))
    }, 15000)

    pendingActions.set(actionId, { resolve, reject, timeout })

    try {
      connection.send(
        JSON.stringify({
          type: 'friends.action',
          actionId,
          action,
          ...payload
        })
      )
    } catch {
      window.clearTimeout(timeout)
      pendingActions.delete(actionId)
      reject(new Error('Não foi possível enviar a ação de amigos.'))
    }
  })
}

export function consumePlayerFriendsRealtimeMessage(
  message: RealtimeActionMessage
): boolean {
  if (
    message.type !== 'friends.action.result' &&
    message.type !== 'friends.action.error'
  ) {
    return false
  }

  if (typeof message.actionId !== 'string') return true

  const pending = pendingActions.get(message.actionId)
  if (!pending) return true

  pendingActions.delete(message.actionId)
  window.clearTimeout(pending.timeout)

  if (message.type === 'friends.action.result') {
    pending.resolve(message.friends)
  } else {
    pending.reject(
      new Error(
        typeof message.message === 'string'
          ? message.message
          : 'Não foi possível atualizar os amigos.'
      )
    )
  }

  return true
}
