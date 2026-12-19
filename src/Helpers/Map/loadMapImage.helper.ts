const DIGIMON_MAP_SPRITE_SIZE = 153
const DIGIMON_MAP_SPRITE_PADDING = 8
const SPRITE_ALPHA_THRESHOLD = 8

export function loadMapImage(
  source: string,
  trimTransparent = false
): Promise<ImageData | null> {
  return new Promise((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      const sourceWidth = image.naturalWidth || image.width
      const sourceHeight = image.naturalHeight || image.height
      let cropX = 0
      let cropY = 0
      let cropWidth = sourceWidth
      let cropHeight = sourceHeight

      if (trimTransparent) {
        const scanCanvas = document.createElement('canvas')
        scanCanvas.width = sourceWidth
        scanCanvas.height = sourceHeight
        const scanContext = scanCanvas.getContext('2d')

        if (!scanContext) {
          resolve(null)
          return
        }

        scanContext.drawImage(image, 0, 0, sourceWidth, sourceHeight)
        const pixels = scanContext.getImageData(
          0,
          0,
          sourceWidth,
          sourceHeight
        ).data
        let left = sourceWidth
        let top = sourceHeight
        let right = -1
        let bottom = -1

        for (let y = 0; y < sourceHeight; y += 1) {
          for (let x = 0; x < sourceWidth; x += 1) {
            const alpha = pixels[(y * sourceWidth + x) * 4 + 3]

            if (alpha <= SPRITE_ALPHA_THRESHOLD) continue

            left = Math.min(left, x)
            top = Math.min(top, y)
            right = Math.max(right, x)
            bottom = Math.max(bottom, y)
          }
        }

        if (right >= left && bottom >= top) {
          cropX = left
          cropY = top
          cropWidth = right - left + 1
          cropHeight = bottom - top + 1
        }
      }

      const canvas = document.createElement('canvas')
      canvas.width = DIGIMON_MAP_SPRITE_SIZE
      canvas.height = DIGIMON_MAP_SPRITE_SIZE
      const context = canvas.getContext('2d')

      if (!context) {
        resolve(null)
        return
      }

      const availableSize = trimTransparent
        ? DIGIMON_MAP_SPRITE_SIZE - DIGIMON_MAP_SPRITE_PADDING * 2
        : DIGIMON_MAP_SPRITE_SIZE
      const scale = Math.min(
        availableSize / cropWidth,
        availableSize / cropHeight
      )
      const width = cropWidth * scale
      const height = cropHeight * scale

      context.imageSmoothingEnabled = true
      context.imageSmoothingQuality = 'high'
      context.drawImage(
        image,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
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
