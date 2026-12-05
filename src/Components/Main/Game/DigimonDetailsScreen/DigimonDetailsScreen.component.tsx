import type { CSSProperties, FC } from 'react'
import { FaArrowLeft, FaDragon, FaStar, FaTrashCan } from 'react-icons/fa6'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

import {
  getDigimonAppraisalStars,
  getDigimonCp
} from '../../../../Helpers/Digimon'

import { Button } from '../../../../DesignSystem/Button'

import './DigimonDetailsScreen.style.css'

type DigimonDetailsScreenProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  onBack: () => void
  onDecompose: () => void
}

export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = ({
  digimon,
  species,
  onBack,
  onDecompose
}) => {
  const attackIV = digimon.ivs?.attack || 0
  const defenseIV = digimon.ivs?.defense || 0
  const staminaIV = digimon.ivs?.stamina || 0
  const cp = getDigimonCp(species, digimon)
  const appraisalStars = getDigimonAppraisalStars(digimon.ivs)
  const attribute =
    species?.attribute === 'None'
      ? 'NO ATTRIBUTE'
      : species?.attribute ?? 'UNKNOWN'
  const levelProgress =
    (Math.min(Math.max(digimon.level ?? 0, 0), 50) / 50) * 100
  const capturedDate = new Date(digimon.capturedAt).toLocaleDateString(
    'en-US',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }
  )
  const ivs = [
    { name: 'ATTACK', value: attackIV },
    { name: 'DEFENSE', value: defenseIV },
    { name: 'STAMINA', value: staminaIV }
  ]

  return (
    <section
      className="digimon-details-screen"
      aria-label={digimon.name + ' details'}
    >
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label="Back to Digimon collection"
        title="Back to collection"
        onClick={onBack}
      >
        <FaArrowLeft aria-hidden="true" />
      </Button>

      <div className="digimon-details-screen-scroll">
        <section className="digimon-details-screen-hero">
          <div
            className="digimon-details-screen-cp-arc"
            style={
              {
                '--level-progress': levelProgress + '%'
              } as CSSProperties
            }
            aria-hidden="true"
          />

          <div className="digimon-details-screen-visual">
            {species ? (
              <img
                src={species.image}
                alt={species.name}
                draggable={false}
              />
            ) : (
              <FaDragon aria-hidden="true" />
            )}
          </div>

          <h1 className="digimon-details-screen-name">
            <span className="digimon-details-screen-name-label">
              {digimon.name}
            </span>
            <span className="game-cp digimon-details-screen-cp">
              CP {cp ?? '—'}
            </span>
          </h1>

          <div className="digimon-details-screen-attribute">
            <span>ATTRIBUTE</span>
            <strong>{attribute}</strong>
          </div>

          <section className="digimon-details-screen-caught">
            <span>CAUGHT</span>
            <strong>{capturedDate}</strong>
          </section>
        </section>

        <section
          className="digimon-details-screen-ivs"
          aria-labelledby="digimon-details-screen-ivs-title"
        >
          <header>
            <h2 id="digimon-details-screen-ivs-title">STATS</h2>
            <div
              className="digimon-details-screen-appraisal"
              role="img"
              aria-label={`IV appraisal: ${appraisalStars} of 3 stars`}
            >
              {Array.from({ length: 3 }, (_, index) => (
                <FaStar
                  key={index}
                  className={
                    index < appraisalStars
                      ? 'digimon-details-screen-appraisal-star-active'
                      : 'digimon-details-screen-appraisal-star-inactive'
                  }
                  aria-hidden="true"
                />
              ))}
            </div>
          </header>

          <div className="digimon-details-screen-iv-list">
            {ivs.map((iv) => (
              <div className="digimon-details-screen-iv" key={iv.name}>
                <div className="digimon-details-screen-iv-heading">
                  <span>{iv.name}</span>
                  <strong>
                    {iv.value}
                    <small> / 15</small>
                  </strong>
                </div>

                <div
                  className="digimon-details-screen-iv-track"
                  style={
                    {
                      '--iv-progress': (iv.value / 15) * 100 + '%'
                    } as CSSProperties
                  }
                  role="progressbar"
                  aria-label={iv.name + ' IV'}
                  aria-valuemin={0}
                  aria-valuemax={15}
                  aria-valuenow={iv.value}
                >
                  <span />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Button
        type="button"
        className="game-control-button digimon-details-screen-decompose"
        aria-label={'Decompose ' + digimon.name}
        title="Decompose Digimon"
        onClick={onDecompose}
      >
        <FaTrashCan aria-hidden="true" />
      </Button>
    </section>
  )
}
