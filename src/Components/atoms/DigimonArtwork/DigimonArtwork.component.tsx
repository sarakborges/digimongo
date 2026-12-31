import { type FC, useState } from 'react'

import { DIGIMON_FALLBACK_ARTWORK } from '@/Constants/Digimon.constants'

import type { DigimonArtworkProps } from '@/Components/atoms/DigimonArtwork/DigimonArtwork.type'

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
