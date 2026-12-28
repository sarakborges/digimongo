import '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.style.css'
import type { DigimonDetailsHeroProps } from '@/Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero.type'
import { DigimonSpeciesIdentity } from '@/Components/Main/Game/DigimonSpeciesIdentity'
import { GameCp } from '@/Components/Main/Game/GameCp'

export function DigimonDetailsHero({
  cp,
  levelProgress,
  ...identity
}: DigimonDetailsHeroProps) {
  return (
    <section className="digimon-details-screen-hero">
      <GameCp value={cp} />
      <DigimonSpeciesIdentity {...identity} visualProgress={levelProgress} />
    </section>
  )
}
