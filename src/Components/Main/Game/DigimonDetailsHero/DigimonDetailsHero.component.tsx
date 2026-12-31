import type { CSSProperties } from 'react'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.style.css'
import type { DigimonDetailsHeroProps } from '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.type'
import { DigimonSpeciesIdentity } from '@/Components/Main/Game/DigimonSpeciesIdentity'

export function DigimonDetailsHero({
  cp,
  levelProgress,
  ...identity
}: DigimonDetailsHeroProps) {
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
      <DigimonSpeciesIdentity {...identity} />
    </section>
  )
}
