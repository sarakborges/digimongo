import type { DigimonHeroProps } from './DigimonHero.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { SpeciesIdentity } from '@/Components/Molecules/SpeciesIdentity/Index'

import './DigimonHero.Style.css'

export function DigimonHero({
  cp,
  displayName,
  species,
  onRequestRename,
  visualProgress
}: DigimonHeroProps) {
  return (
    <section className="digimon-details-screen-hero">
      <span className="digimon-details-screen-cp">
        {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
      </span>
      <SpeciesIdentity
        displayName={displayName}
        species={species}
        onRequestRename={onRequestRename}
        visualProgress={visualProgress}
      />
    </section>
  )
}
