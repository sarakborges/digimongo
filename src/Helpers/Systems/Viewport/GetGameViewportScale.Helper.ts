const GAME_VIEWPORT_WIDTH = 360
const GAME_VIEWPORT_HEIGHT = 640

export function getGameViewportScale() {
  return Math.min(
    window.innerWidth / GAME_VIEWPORT_WIDTH,
    window.innerHeight / GAME_VIEWPORT_HEIGHT
  )
}
