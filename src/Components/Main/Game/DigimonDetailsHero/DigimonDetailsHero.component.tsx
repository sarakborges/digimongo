import type { CSSProperties } from 'react'

import { GameCp } from '@/Components/Main/Game/GameCp'
import { DigimonSpeciesIdentity } from '@/Components/Main/Game/DigimonSpeciesIdentity'
import type { DigimonDetailsHeroProps } from '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.type'

import '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.style.css'

export function DigimonDetailsHero({
  cp,
  levelProgress,
  ...identity
}: DigimonDetailsHeroProps) {
  return (
    <section className="digimon-details-screen-hero">
      <GameCp value={cp} />
      <div
        className="digimon-details-screen-cp-arc"
        style={{ '--level-progress': levelProgress + '%' } as CSSProperties}
        aria-hidden="true"
      />
      <DigimonSpeciesIdentity {...identity} />
    </section>
  )
}
