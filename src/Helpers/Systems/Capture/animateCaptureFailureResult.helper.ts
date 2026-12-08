type CaptureFailureResultElements = {
  result: HTMLElement | null
  message: HTMLElement | null
  action: HTMLElement | null
}

export function animateCaptureFailureResult(
  elements: CaptureFailureResultElements,
  reducedMotion: boolean
) {
  const duration = reducedMotion ? 260 : 560
  const animations: Animation[] = []

  if (elements.result) {
    animations.push(
      elements.result.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration,
        easing: 'ease-out',
        fill: 'both'
      })
    )
  }

  const messageFrames = [
    { opacity: 0, transform: 'translateY(14px)' },
    { opacity: 1, transform: 'translateY(0)' }
  ]

  if (elements.message) {
    animations.push(
      elements.message.animate(messageFrames, {
        duration: duration * 0.85,
        delay: duration * 0.08,
        easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        fill: 'both'
      })
    )
  }

  if (elements.action) {
    animations.push(
      elements.action.animate(messageFrames, {
        duration: duration * 0.85,
        delay: duration * 0.2,
        easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        fill: 'both'
      })
    )
  }

  return animations
}
