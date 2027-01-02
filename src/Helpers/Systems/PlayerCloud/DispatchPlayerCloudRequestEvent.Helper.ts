export function dispatchPlayerCloudRequestEvent(
  name: string,
  requestId: string,
  message?: string
) {
  if (typeof window === 'undefined') return

  window.dispatchEvent(
    new CustomEvent(name, { detail: { requestId, message } })
  )
}
