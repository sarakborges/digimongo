import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection,
  DigimonSpecies
} from '../../../../Types'
import { DigimonDetailsScreenPage } from '../DigimonDetailsScreenPage'

type DigimonDetailsCarouselPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  position: 'previous' | 'current' | 'next'
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
  onEvolve?: (
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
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
  fieldCodes,
  attributeCodes,
  onEvolve,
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
        fieldCodes={fieldCodes}
        attributeCodes={attributeCodes}
        onTrain={onTrain}
        onEvolve={position === 'current' ? onEvolve : undefined}
        onRequestRename={onRequestRename}
      />
    </div>
  )
}
