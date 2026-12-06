import { type FC, type ImgHTMLAttributes, useEffect, useState } from 'react'

const FALLBACK_ARTWORK = '/digimons/fallback.svg'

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
      src={useFallback || !src ? FALLBACK_ARTWORK : src}
      onError={() => setUseFallback(true)}
    />
  )
}
