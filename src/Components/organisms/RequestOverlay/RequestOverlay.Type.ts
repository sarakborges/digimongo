export type RequestOverlayProps = {
  forceVisible?: boolean
}

export type RequestOverlayPhase = 'entering' | 'active' | 'exiting' | null

export type GameRequestEvent = CustomEvent<{ requestId: string }>
