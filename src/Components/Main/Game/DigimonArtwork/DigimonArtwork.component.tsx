import { type FC, type ImgHTMLAttributes, useState } from 'react'

import { DIGIMON_FALLBACK_ARTWORK } from '../../../../Constants/Digimon.constants'

type DigimonArtworkProps = Pick<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt' | 'className' | 'draggable' | 'loading'
> & {
  src?: string
}

const DigimonArtworkImage: FC<DigimonArtworkProps> = ({
  src,
  ...imageProps
}) => {
  const [useFallback, setUseFallback] = useState(!src)

  return (
    <img
      {...imageProps}
      src={useFallback || !src ? DIGIMON_FALLBACK_ARTWORK : src}
      onError={() => setUseFallback(true)}
    />
  )
}

export const DigimonArtwork: FC<DigimonArtworkProps> = (props) => (
  <DigimonArtworkImage key={props.src ?? 'fallback'} {...props} />
)
