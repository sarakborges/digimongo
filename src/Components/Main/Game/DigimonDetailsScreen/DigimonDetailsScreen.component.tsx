import type { FC } from 'react'
import { FaArrowLeft, FaDragon } from 'react-icons/fa6'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

import './DigimonDetailsScreen.style.css'

type DigimonDetailsScreenProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  onBack: () => void
}

export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = ({
  digimon,
  species,
  onBack
}) => {
  const attackIV = digimon.ivs?.attack || 0
  const defenseIV = digimon.ivs?.defense || 0
  const staminaIV = digimon.ivs?.stamina || 0
  const attribute =
    species?.attribute === 'None'
      ? 'NO ATTRIBUTE'
      : species?.attribute ?? 'UNKNOWN'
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
      aria-label={`${digimon.name} details`}
    >
      <header className="digimon-details-screen-header">
        <button
          type="button"
          className="digimon-details-screen-back"
          aria-label="Back to Digimon collection"
          onClick={onBack}
        >
          <FaArrowLeft aria-hidden="true" />
        </button>

        <span> DIGIMON DATA </span>
        <span className="digimon-details-screen-header-spacer" />
      </header>

      <div className="digimon-details-screen-scroll">
        <section className="digimon-details-screen-hero">
          <div className="digimon-details-screen-cp-arc" aria-hidden="true" />

          <div className="digimon-details-screen-cp">
            <span>CP</span>
            <strong>{digimon.cp}</strong>
          </div>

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

          <h1 className="digimon-details-screen-name">{digimon.name}</h1>

          <div className="digimon-details-screen-attribute">
            <span>ATTRIBUTE</span>
            <strong>{attribute}</strong>
          </div>
        </section>

        <section
          className="digimon-details-screen-ivs"
          aria-labelledby="digimon-details-screen-ivs-title"
        >
          <header>
            <h2 id="digimon-details-screen-ivs-title">INDIVIDUAL VALUES</h2>
            <span>IV</span>
          </header>

          <div className="digimon-details-screen-iv-list">
            {ivs.map((iv) => (
              <div className="digimon-details-screen-iv" key={iv.name}>
                <div className="digimon-details-screen-iv-heading">
                  <span>{iv.name}</span>
                  <strong>{iv.value}<small> / 15</small></strong>
                </div>

                <div
                  className="digimon-details-screen-iv-track"
                  role="progressbar"
                  aria-label={`${iv.name} IV`}
                  aria-valuemin={0}
                  aria-valuemax={15}
                  aria-valuenow={iv.value}
                >
                  <span
                    style={{ width: `${(iv.value / 15) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="digimon-details-screen-caught">
          <span>CAUGHT</span>
          <strong>{capturedDate}</strong>
        </section>
      </div>
    </section>
  )
}
