import { type FC, type ImgHTMLAttributes, useEffect, useState } from 'react'

import { DIGIMON_DIGIMON_FALLBACK_ARTWORK } from '../../../../Constants/Digimon.constants'

type DigimonArtworkProps = Pick<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt' | 'className' | 'draggable' | 'loading'
> & {
  src?: string
}

export const DigimonArtwork: FC<DigimonArtworkProps> = ({
  src,
  ...imageProps
}) => {
  const [useFallback, setUseFallback] = useState(!src)

  useEffect(() => {
    setUseFallback(!src)
  }, [src])

  return (
    <img
      {...imageProps}
      src={useFallback || !src ? DIGIMON_FALLBACK_ARTWORK : src}
      onError={() => setUseFallback(true)}
    />
  )
}
