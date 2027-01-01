import { type FC, useState } from 'react'

import type { DigimonArtworkProps } from './DigimonArtwork.Type'

import { DIGIMON_FALLBACK_ARTWORK } from '@/Constants/Digimon.Constants'

export const DigimonArtwork: FC<DigimonArtworkProps> = ({
  src,
  ...imageProps
}) => {
  const [imageState, setImageState] = useState({ src, failed: !src })

  if (imageState.src !== src) {
    setImageState({ src, failed: !src })
  }

  return (
    <img
      {...imageProps}
      src={!src || imageState.failed ? DIGIMON_FALLBACK_ARTWORK : src}
      onError={() => setImageState({ src, failed: true })}
    />
  )
}
