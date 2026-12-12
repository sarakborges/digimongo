import type { CSSProperties, TransitionEventHandler } from 'react'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { DigimonDetailsScreenPage } from '../DigimonDetailsScreenPage'

type DigimonDetailsCarouselPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  position: 'previous' | 'current' | 'next'
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  pageStyle: CSSProperties
  interactionClass: string
  onTrain: () => Promise<boolean>
  onRequestRename?: () => void
  onTransitionEnd?: TransitionEventHandler<HTMLDivElement>
}

export function DigimonDetailsCarouselPage({
  digimon,
  species,
  position,
  idSuffix,
  digitalEnergy,
  speciesCodes,
  pageStyle,
  interactionClass,
  onTrain,
  onRequestRename,
  onTransitionEnd
}: DigimonDetailsCarouselPageProps) {
  return (
    <div
      className={[
        'digimon-details-screen-page',
        'game-screen-surface',
        'digimon-details-screen-page-' + position,
        interactionClass
      ]
        .filter(Boolean)
        .join(' ')}
      style={pageStyle}
      aria-hidden={position === 'current' ? undefined : true}
      onTransitionEnd={onTransitionEnd}
    >
      <DigimonDetailsScreenPage
        key={digimon.id}
        digimon={digimon}
        species={species}
        idSuffix={idSuffix}
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        onTrain={onTrain}
        onRequestRename={onRequestRename}
      />
    </div>
  )
}
