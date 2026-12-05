import type { CSSProperties, FC } from 'react'
import { FaArrowLeft, FaDragon, FaStar, FaTrashCan } from 'react-icons/fa6'

import type { CapturedDigimon, DigimonAttribute, DigimonSpecies } from '../../../../Types'

import {
  getDigimonAppraisalStars,
  getDigimonCp
} from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts, type TextKey } from '../../../../Helpers/Language'

import { Button } from '../../../../DesignSystem/Button'

import './DigimonDetailsScreen.style.css'

const attributeTextKeys: Record<DigimonAttribute, TextKey> = {
  Data: 'DIGIMON_ATTRIBUTE_DATA',
  Vaccine: 'DIGIMON_ATTRIBUTE_VACCINE',
  Virus: 'DIGIMON_ATTRIBUTE_VIRUS',
  Free: 'DIGIMON_ATTRIBUTE_FREE',
  Variable: 'DIGIMON_ATTRIBUTE_VARIABLE',
  Unknown: 'DIGIMON_ATTRIBUTE_UNKNOWN',
  None: 'DIGIMON_ATTRIBUTE_NONE'
}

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
  const attribute = species
    ? getTexts(attributeTextKeys[species.attribute])
    : getTexts('DIGIMON_ATTRIBUTE_UNKNOWN')
  const levelProgress =
    (Math.min(Math.max(digimon.level ?? 0, 0), 50) / 50) * 100
  const capturedDate = new Date(digimon.capturedAt).toLocaleDateString(
    getTextLocale(),
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }
  )
  const ivs = [
    { name: getTexts('DIGIMON_STAT_ATTACK'), value: attackIV },
    { name: getTexts('DIGIMON_STAT_DEFENSE'), value: defenseIV },
    { name: getTexts('DIGIMON_STAT_STAMINA'), value: staminaIV }
  ]
  const attacks = [
    {
      label: getTexts('DIGIMON_ATTACK_FAST'),
      attack: digimon.fastAttack
    },
    {
      label: getTexts('DIGIMON_ATTACK_CHARGED'),
      attack: digimon.chargedAttack
    }
  ]

  return (
    <section
      className="digimon-details-screen"
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': digimon.name
      })}
    >
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_DETAILS_BACK_LABEL')}
        title={getTexts('UI_BACK_TO_COLLECTION')}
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
              {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
            </span>
          </h1>

          <div className="digimon-details-screen-attribute">
            <span>{getTexts('GAME_DETAILS_ATTRIBUTE_LABEL')}</span>
            <strong>{attribute}</strong>
          </div>

          {species && species.fields.length > 0 && (
            <section className="digimon-details-screen-fields">
              <span>{getTexts('DIGIMON_FIELDS_LABEL')}</span>
              <strong>{species.fields.join(' · ')}</strong>
            </section>
          )}

          <section className="digimon-details-screen-caught">
            <span>{getTexts('GAME_DETAILS_CAUGHT_LABEL')}</span>
            <strong>{capturedDate}</strong>
          </section>
        </section>

        <section
          className="digimon-details-screen-attacks"
          aria-labelledby="digimon-details-screen-attacks-title"
        >
          <h2 id="digimon-details-screen-attacks-title">
            {getTexts('DIGIMON_ATTACKS_LABEL')}
          </h2>
          <div className="digimon-details-screen-attack-list">
            {attacks.map(({ label, attack }) => (
              <article className="digimon-details-screen-attack" key={label}>
                <div className="digimon-details-screen-attack-heading">
                  <span>{label}</span>
                  <strong>{attack?.name ?? getTexts('DIGIMON_ATTACK_UNAVAILABLE')}</strong>
                </div>
                {attack && (
                  <div className="digimon-details-screen-attack-meta">
                    <span>{attack.element}</span>
                    <span>
                      {getTexts('DIGIMON_ATTACK_DAMAGE', {
                        '{{VALUE}}': String(attack.damage)
                      })}
                    </span>
                    <span>
                      {getTexts('DIGIMON_ATTACK_COOLDOWN', {
                        '{{VALUE}}': String(attack.cooldown)
                      })}
                    </span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section
          className="digimon-details-screen-ivs"
          aria-labelledby="digimon-details-screen-ivs-title"
        >
          <header>
            <h2 id="digimon-details-screen-ivs-title">
              {getTexts('GAME_DETAILS_STATS_LABEL')}
            </h2>
            <div
              className="digimon-details-screen-appraisal"
              role="img"
              aria-label={getTexts('GAME_DETAILS_IV_APPRAISAL_LABEL', {
                '{{COUNT}}': String(appraisalStars)
              })}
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
                    <small>{getTexts('DIGIMON_IV_MAXIMUM')}</small>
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
                  aria-label={getTexts('GAME_DETAILS_IV_ARIA_LABEL', {
                    '{{STAT}}': iv.name
                  })}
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
        aria-label={getTexts('GAME_DETAILS_DECOMPOSE_LABEL', {
          '{{NAME}}': digimon.name
        })}
        title={getTexts('GAME_DETAILS_DECOMPOSE_TITLE')}
        onClick={onDecompose}
      >
        <FaTrashCan aria-hidden="true" />
      </Button>
    </section>
  )
}
