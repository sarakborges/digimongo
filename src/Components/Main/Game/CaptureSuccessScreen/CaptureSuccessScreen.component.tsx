import type { FC } from 'react'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

import { Button } from '../../../../DesignSystem/Button'

import './CaptureSuccessScreen.style.css'

type CaptureSuccessScreenProps = {
  digimon: CapturedDigimon
  species: DigimonSpecies
  collectionCount: number
  persisted: boolean
  onReturnToMap: () => void
}

export const CaptureSuccessScreen: FC<CaptureSuccessScreenProps> = ({
  digimon,
  species,
  collectionCount,
  persisted,
  onReturnToMap
}) => (
  <section
    className="capture-success-screen"
    role="dialog"
    aria-modal="true"
    aria-labelledby="capture-success-screen-title"
  >
    <div className="capture-success-screen-content">
      <p className="capture-success-screen-eyebrow">CAPTURE COMPLETE</p>

      <div className="capture-success-screen-visual">
        <div className="capture-success-screen-orbit" aria-hidden="true" />
        <img src={species.image} alt={species.name} draggable={false} />
      </div>

      <p className="capture-success-screen-result">DATA CAUGHT!</p>

      <h1
        id="capture-success-screen-title"
        className="capture-success-screen-name"
      >
        {digimon.name}
      </h1>

      <p className="capture-success-screen-cp">
        <span>CP</span>
        {digimon.cp}
      </p>

      <p className="capture-success-screen-collection">
        {persisted
          ? `Added to your collection · ${collectionCount}`
          : 'Added for this session only'}
      </p>

      <Button
        autoFocus
        type="button"
        className="capture-success-screen-button"
        onClick={onReturnToMap}
      >
        RETURN TO MAP
      </Button>
    </div>
  </section>
)
