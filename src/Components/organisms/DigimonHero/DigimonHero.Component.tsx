import type { CSSProperties } from 'react'

import { getTexts } from '@/Helpers/Language'

import '@/Components/organisms/DigimonHero/DigimonHero.Style.css'
import type { DigimonHeroProps } from '@/Components/organisms/DigimonHero/DigimonHero.Type'
import { SpeciesIdentity } from '@/Components/molecules/SpeciesIdentity/Index'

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
