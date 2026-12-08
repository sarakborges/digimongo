import { type FC, useEffect, useState } from 'react'

import type { PointOfInterest } from '../../../../Types'
import { getTexts } from '../../../../Helpers/Language'

import './PointOfInterestHeader.style.css'

type PointOfInterestHeaderProps = {
  point: PointOfInterest
}

export const PointOfInterestHeader: FC<PointOfInterestHeaderProps> = ({
  point
}) => {
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    setImageFailed(false)
  }, [point.id, point.imageUrl])

  return (
    <>
      {point.imageUrl && !imageFailed && (
        <img
          className="point-of-interest-header-image"
          src={point.imageUrl}
          alt={point.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}
      <header className="point-of-interest-header">
        <p>{getTexts('GAME_POI_CATEGORY_LABEL')}</p>
        <h1>{point.name}</h1>
      </header>
    </>
  )
}
