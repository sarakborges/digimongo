.game {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--palette-navy);
}

.game-map {
  position: absolute;
  z-index: 0;
  inset: 0;
  background: var(--palette-navy);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--game-screen-transition-duration) ease;
}

.game-map[data-visible='true'] {
  opacity: 1;
  pointer-events: auto;
}

.game-canvas {
  position: absolute;
  z-index: 1;
  inset: 0;
  overflow: hidden;
  background: transparent;
  pointer-events: none;
}

.game-map.maplibregl-map {
  width: 100%;
  height: 100%;
  overflow: hidden;
  font: inherit;
  touch-action: none;
  user-select: none;
}

.game-map .maplibregl-canvas {
  outline: none;
}

.game-canvas-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.game-session-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  width: 100%;
  height: 100%;
  padding: var(--space-6);
  color: var(--palette-cyan);
  text-align: center;
}

.game-session-error [data-slot='title'] {
  margin: 0;
  font-size: var(--font-size-lg-plus);
}

.game-session-error [data-slot='description'] {
  max-width: var(--game-content-width-wide);
  margin: 0;
  color: var(--palette-white);
  font-size: var(--font-size-md);
}
