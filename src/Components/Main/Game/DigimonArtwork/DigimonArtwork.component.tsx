import { type FC, useState } from 'react'

import { DIGIMON_FALLBACK_ARTWORK } from '../../../../Constants/Digimon.constants'
import type { DigimonArtworkProps } from './DigimonArtwork.type'

export type { DigimonArtworkProps } from './DigimonArtwork.type'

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
