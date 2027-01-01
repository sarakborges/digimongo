import type { CSSProperties } from 'react'

import type { DigimonHeroProps } from './DigimonHero.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { SpeciesIdentity } from '@/Components/Molecules/SpeciesIdentity/Index'

import './DigimonHero.Style.css'

export function DigimonHero({
  cp,
  levelProgress,
  ...identity
}: DigimonHeroProps) {
  return (
    <section className="digimon-details-screen-hero">
      <span className="digimon-details-screen-cp">
        {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
      </span>
      <div
        className="digimon-details-screen-cp-arc"
        style={{ '--level-progress': levelProgress + '%' } as CSSProperties}
        aria-hidden="true"
      />
      <SpeciesIdentity {...identity} />
    </section>
  )
}
