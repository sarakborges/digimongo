import type { CSSProperties, FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  CapturedDigimon,
  DigimonAttribute,
  DigimonSpecies
} from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonTrainingPanel } from '../DigimonTrainingPanel'
import { FaPencil, FaStar } from 'react-icons/fa6'

import {
  getDigimonAppraisalStars,
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import {
  type TextKey,
  getTextLocale,
  getTexts
} from '../../../../Helpers/Language'

import './DigimonDetailsScreenPage.style.css'

type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  onTrain: () => void
  onRequestRename?: () => void
}

const attributeTextKeys: Record<DigimonAttribute, TextKey> = {
  Data: 'DIGIMON_ATTRIBUTE_DATA',
  Vaccine: 'DIGIMON_ATTRIBUTE_VACCINE',
  Virus: 'DIGIMON_ATTRIBUTE_VIRUS',
  Free: 'DIGIMON_ATTRIBUTE_FREE',
  Variable: 'DIGIMON_ATTRIBUTE_VARIABLE',
  Unknown: 'DIGIMON_ATTRIBUTE_UNKNOWN',
  None: 'DIGIMON_ATTRIBUTE_NONE'
}

const attributeImagePaths: Partial<Record<DigimonAttribute, string>> = {
  Data: '/attributes/da.webp',
  None: '/attributes/na.webp',
  Vaccine: '/attributes/va.webp',
  Virus: '/attributes/vi.webp'
}

const fieldImagePaths: Record<string, string> = {
  'Dark Area': '/fields/da.webp',
  "Dragon's Roar": '/fields/dr.webp',
  'Deep Savers': '/fields/ds.webp',
  'Jungle Troopers': '/fields/jt.webp',
  'Metal Empire': '/fields/me.webp',
  'Nightmare Soldiers': '/fields/nso.webp',
  'Nature Spirits': '/fields/nsp.webp',
  'Virus Busters': '/fields/vb.webp',
  'Wind Guardians': '/fields/wg.webp'
}

export const DigimonDetailsScreenPage: FC<DigimonDetailsScreenPageProps> = ({
  digimon,
  species,
  idSuffix,
  digitalEnergy,
  speciesCodes,
  onTrain,
  onRequestRename
}) => {
  const displayName = getDigimonDisplayName(digimon, species)
  const attackIV = digimon.ivs?.attack || 0
  const defenseIV = digimon.ivs?.defense || 0
  const staminaIV = digimon.ivs?.stamina || 0
  const cp = getDigimonCp(species, digimon)
  const appraisalStars = getDigimonAppraisalStars(digimon.ivs)
  const attribute = species
    ? getTexts(attributeTextKeys[species.attribute])
    : getTexts('DIGIMON_ATTRIBUTE_UNKNOWN')
  const attributeImage = species
    ? attributeImagePaths[species.attribute]
    : undefined
  const levelProgress =
    (Math.min(Math.max(digimon.level ?? 0, 0), 50) / 50) * 100
  const capturedTime = new Date(digimon.capturedAt).toLocaleString(
    getTextLocale(),
    {
      year: 'numeric',
      month: 'long',
      day: '2-digit'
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
  const classificationLabel = [
    attribute && getTexts('GAME_DETAILS_ATTRIBUTE_LABEL') + ': ' + attribute,
    ...(species?.fields.map(
      (field) => getTexts('DIGIMON_FIELDS_LABEL') + ': ' + field
    ) ?? [])
  ].join('; ')
  const evaluationTitleId =
    'digimon-details-screen-evaluation-title-' + idSuffix

  return (
    <div className="digimon-details-screen-scroll">
      <section className="digimon-details-screen-hero">
        <p className="game-cp digimon-details-screen-cp">
          {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
        </p>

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
            <DigimonArtwork
              src={species.image}
              alt={species.name}
              draggable={false}
            />
          ) : (
            <DigimonArtwork alt="" />
          )}
        </div>

        <div className="digimon-details-screen-name-row">
          <h1 className="digimon-details-screen-name">
            <span className="digimon-details-screen-name-label">
              {displayName}
            </span>
            {onRequestRename && (
              <Button
                type="button"
                className="game-control-button digimon-details-screen-nickname-edit"
                aria-label={getTexts('GAME_DETAILS_RENAME_LABEL', {
                  '{{NAME}}': displayName
                })}
                title={getTexts('GAME_DETAILS_RENAME_LABEL', {
                  '{{NAME}}': displayName
                })}
                onClick={onRequestRename}
              >
                <FaPencil aria-hidden="true" />
              </Button>
            )}
          </h1>
        </div>

        <div
          className="digimon-details-screen-classifications"
          role="group"
          aria-label={classificationLabel}
        >
          {attributeImage && (
            <img
              src={attributeImage}
              alt={attribute}
              title={attribute}
              draggable={false}
            />
          )}

          {attributeImage && (species?.fields.length ?? 0) > 0 && (
            <span
              className="digimon-details-screen-classification-divider"
              aria-hidden="true"
            />
          )}

          <div className="digimon-details-screen-fields">
            {species?.fields.map((field) => {
              const image = fieldImagePaths[field]

              return image ? (
                <img
                  key={field}
                  src={image}
                  alt={field}
                  title={field}
                  draggable={false}
                />
              ) : null
            })}
          </div>
        </div>
      </section>

      <section
        className="digimon-details-screen-ivs"
        aria-labelledby={evaluationTitleId}
      >
        <header>
          <h2
            id={evaluationTitleId}
            className="digimon-details-screen-card-title"
          >
            {getTexts('DIGIMON_EVALUATION_LABEL')}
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

      <DigimonTrainingPanel
        digimon={digimon}
        species={species}
        digitalEnergy={digitalEnergy}
        speciesCodeCount={speciesCodes[digimon.speciesId] ?? 0}
        onTrain={onTrain}
      />

      <section
        className="digimon-details-screen-attacks"
        aria-label={getTexts('DIGIMON_ATTACKS_LABEL')}
      >
        <div className="digimon-details-screen-attack-list">
          <div className="digimon-details-screen-attack-header" role="row">
            <span
              className="digimon-details-screen-card-title"
              role="columnheader"
            >
              {getTexts('DIGIMON_ATTACK_COLUMN_ATTACK')}
            </span>
            <span
              className="digimon-details-screen-card-title"
              role="columnheader"
            >
              {getTexts('DIGIMON_ATTACK_COLUMN_ELEMENT')}
            </span>
            <span
              className="digimon-details-screen-card-title"
              role="columnheader"
            >
              {getTexts('DIGIMON_ATTACK_COLUMN_DAMAGE')}
            </span>
            <span
              className="digimon-details-screen-card-title"
              role="columnheader"
            >
              {getTexts('DIGIMON_ATTACK_COLUMN_COOLDOWN')}
            </span>
          </div>
          {attacks.map(({ label, attack }) => (
            <article
              className="digimon-details-screen-attack"
              key={label}
              aria-label={
                attack
                  ? label +
                    ': ' +
                    attack.name +
                    ', ' +
                    attack.element +
                    ', ' +
                    getTexts('DIGIMON_ATTACK_DAMAGE', {
                      '{{VALUE}}': String(attack.damage)
                    }) +
                    ', ' +
                    getTexts('DIGIMON_ATTACK_COOLDOWN', {
                      '{{VALUE}}': String(attack.cooldown)
                    })
                  : label + ': ' + getTexts('DIGIMON_ATTACK_UNAVAILABLE')
              }
            >
              <strong className="digimon-details-screen-attack-name">
                {attack?.name ?? getTexts('DIGIMON_ATTACK_UNAVAILABLE')}
              </strong>
              <span className="digimon-details-screen-attack-element">
                {attack?.element ?? '—'}
              </span>
              <span className="digimon-details-screen-attack-damage">
                {attack?.damage ?? '—'}
              </span>
              <span className="digimon-details-screen-attack-cooldown">
                {attack ? attack.cooldown + 's' : '—'}
              </span>
            </article>
          ))}
        </div>
      </section>

      <p className="digimon-details-screen-caught">
        {getTexts('GAME_DETAILS_CAUGHT_AT_LABEL', {
          '{{PLACE}}':
            digimon.city ?? getTexts('GAME_DETAILS_UNKNOWN_PLACE_LABEL'),
          '{{TIME}}': capturedTime
        })}
      </p>
    </div>
  )
}
