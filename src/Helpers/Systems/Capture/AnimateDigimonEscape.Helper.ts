export function animateDigimonEscape(
  target: HTMLElement,
  reducedMotion: boolean
) {
  return target.animate(
    [
      {
        opacity: 1,
        transform: 'translate(-50%, -50%) scale(1)'
      },
      {
        opacity: 0,
        transform: 'translate(calc(-50% + 44px), calc(-50% - 24px)) scale(0.78)'
      }
    ],
    {
      duration: reducedMotion ? 320 : 760,
      easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      fill: 'forwards'
    }
  )
}
