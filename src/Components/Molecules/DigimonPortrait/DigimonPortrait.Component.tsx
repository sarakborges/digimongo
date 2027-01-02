import type { CSSProperties } from 'react'

import type { DigimonPortraitProps } from './DigimonPortrait.Type'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'

import './DigimonPortrait.Style.css'

export function DigimonPortrait({
  image,
  alt,
  progress
}: DigimonPortraitProps) {
  const style =
    progress === undefined
      ? undefined
      : ({ '--level-progress': progress + '%' } as CSSProperties)

  return (
    <div
      className="digimon-portrait-progress-ring"
      data-progress={progress !== undefined}
      style={style}
    >
      <div className="digimon-portrait-progress-ring-background" />
      <div className="digimon-portrait-visual">
        <DigimonArtwork
          className="digimon-portrait-artwork"
          src={image}
          alt={alt}
          draggable={false}
        />
      </div>
    </div>
  )
}
