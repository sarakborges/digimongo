export type GameRequestOverlayProps = {
  forceVisible?: boolean
}

export type GameRequestOverlayPhase = 'entering' | 'active' | 'exiting' | null

export type GameRequestEvent = CustomEvent<{ requestId: string }>
