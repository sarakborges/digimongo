const DIGIMON_MAP_SPRITE_SIZE = 153

export function loadMapImage(source: string): Promise<ImageData | null> {
  return new Promise((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = DIGIMON_MAP_SPRITE_SIZE
      canvas.height = DIGIMON_MAP_SPRITE_SIZE
      const context = canvas.getContext('2d')

      if (!context) {
        resolve(null)
        return
      }

      const sourceWidth = image.naturalWidth || image.width
      const sourceHeight = image.naturalHeight || image.height
      const scale = Math.min(
        DIGIMON_MAP_SPRITE_SIZE / sourceWidth,
        DIGIMON_MAP_SPRITE_SIZE / sourceHeight
      )
      const width = sourceWidth * scale
      const height = sourceHeight * scale

      context.imageSmoothingEnabled = true
      context.imageSmoothingQuality = 'high'
      context.drawImage(
        image,
        (DIGIMON_MAP_SPRITE_SIZE - width) / 2,
        (DIGIMON_MAP_SPRITE_SIZE - height) / 2,
        width,
        height
      )

      resolve(
        context.getImageData(
          0,
          0,
          DIGIMON_MAP_SPRITE_SIZE,
          DIGIMON_MAP_SPRITE_SIZE
        )
      )
    }
    image.onerror = () => resolve(null)
    image.src = source
  })
}
