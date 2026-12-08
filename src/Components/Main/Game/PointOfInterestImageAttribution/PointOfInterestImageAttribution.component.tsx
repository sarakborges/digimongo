import type { FC } from 'react'

import type { PointOfInterestImageAttribution as Attribution } from '../../../../Types'

import './PointOfInterestImageAttribution.style.css'

type PointOfInterestImageAttributionProps = {
  attribution?: Attribution
  variant: 'poi' | 'dungeon'
}

export const PointOfInterestImageAttribution: FC<
  PointOfInterestImageAttributionProps
> = ({ attribution, variant }) => {
  if (!attribution) {
    return null
  }

  const credits = [attribution.artist, attribution.credit].filter(
    (value, index, values) => value && values.indexOf(value) === index
  )

  return (
    <p
      className={
        'point-of-interest-image-attribution point-of-interest-image-attribution-' +
        variant
      }
    >
      {credits.map((credit) => (
        <span key={credit}>{credit}</span>
      ))}
      {attribution.license &&
        (attribution.licenseUrl ? (
          <a href={attribution.licenseUrl} target="_blank" rel="noreferrer">
            {attribution.license}
          </a>
        ) : (
          <span>{attribution.license}</span>
        ))}
      {attribution.sourceUrl ? (
        <a href={attribution.sourceUrl} target="_blank" rel="noreferrer">
          {attribution.source}
        </a>
      ) : (
        <span>{attribution.source}</span>
      )}
    </p>
  )
}
