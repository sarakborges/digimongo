import type { CSSProperties } from 'react'

import { getTexts } from '@/Helpers/Language'

import '@/Components/organisms/DigimonHero/DigimonHero.style.css'
import type { DigimonHeroProps } from '@/Components/organisms/DigimonHero/DigimonHero.type'
import { SpeciesIdentity } from '@/Components/molecules/SpeciesIdentity'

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
