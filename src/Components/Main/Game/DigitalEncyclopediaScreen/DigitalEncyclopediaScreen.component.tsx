import { type FC, useMemo, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import type { DigimonAttribute, DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { FaArrowLeft, FaBookOpen, FaXmark } from 'react-icons/fa6'

import {
  type TextKey,
  getTextLocale,
  getTexts
} from '../../../../Helpers/Language'

import './DigitalEncyclopediaScreen.style.css'
import './DigitalEncyclopediaScreenList.style.css'
import './DigitalEncyclopediaScreenEntry.style.css'
import './DigitalEncyclopediaScreenDetail.style.css'
import './DigitalEncyclopediaScreenDetailHeader.style.css'
import './DigitalEncyclopediaScreenDetailData.style.css'
import './DigitalEncyclopediaScreenAttacks.style.css'

type DigitalEncyclopediaScreenProps = {
  speciesById: Record<string, DigimonSpecies>
  onBack: () => void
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

export const DigitalEncyclopediaScreen: FC<DigitalEncyclopediaScreenProps> = ({
  speciesById,
  onBack
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string | null>(
    null
  )

  const speciesList = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLocaleLowerCase(getTextLocale())

    return Object.values(speciesById)
      .filter((species) => {
        if (!normalizedSearch) {
          return true
        }

        return [
          species.name,
          species.japaneseName,
          species.stage,
          species.attribute,
          ...species.fields
        ].some((value) =>
          value.toLocaleLowerCase(getTextLocale()).includes(normalizedSearch)
        )
      })
      .sort((left, right) =>
        left.name.localeCompare(right.name, getTextLocale(), {
          sensitivity: 'base'
        })
      )
  }, [searchTerm, speciesById])

  const selectedSpecies = selectedSpeciesId
    ? speciesById[selectedSpeciesId]
    : undefined

  const handleBack = () => {
    if (selectedSpecies) {
      setSelectedSpeciesId(null)
      return
    }

    onBack()
  }

  return (
    <section
      className="digital-encyclopedia-screen game-screen-surface"
      aria-label={getTexts('GAME_ENCYCLOPEDIA_SCREEN_LABEL')}
    >
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={
          selectedSpecies
            ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
            : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
        }
        title={
          selectedSpecies
            ? getTexts('GAME_ENCYCLOPEDIA_LIST_BACK_LABEL')
            : getTexts('GAME_ENCYCLOPEDIA_BACK_LABEL')
        }
        onClick={handleBack}
      >
        {selectedSpecies ? (
          <FaArrowLeft aria-hidden="true" />
        ) : (
          <FaXmark aria-hidden="true" />
        )}
      </Button>

      {selectedSpecies ? (
        <div className="digital-encyclopedia-screen-detail">
          <header className="digital-encyclopedia-screen-detail-header">
            <div className="digital-encyclopedia-screen-detail-artwork">
              <DigimonArtwork
                src={selectedSpecies.image}
                alt={selectedSpecies.name}
                draggable={false}
              />
            </div>
            <h1 className="digital-encyclopedia-screen-detail-name">
              {selectedSpecies.name}
            </h1>
            <p className="digital-encyclopedia-screen-detail-japanese">
              <span>{getTexts('GAME_ENCYCLOPEDIA_JAPANESE_NAME_LABEL')}</span>
              {selectedSpecies.japaneseName}
            </p>
            <span className="digital-encyclopedia-screen-detail-id">
              {getTexts('GAME_ENCYCLOPEDIA_SPECIES_ID_LABEL')}:{' '}
              {selectedSpecies.id}
            </span>
          </header>

          <div className="digital-encyclopedia-screen-detail-content">
            <section className="digital-encyclopedia-screen-section">
              <div className="digital-encyclopedia-screen-facts">
                <div>
                  <span>{getTexts('GAME_ENCYCLOPEDIA_STAGE_LABEL')}</span>
                  <strong>{selectedSpecies.stage}</strong>
                </div>
                <div>
                  <span>{getTexts('GAME_DETAILS_ATTRIBUTE_LABEL')}</span>
                  <strong>
                    {getTexts(attributeTextKeys[selectedSpecies.attribute])}
                  </strong>
                </div>
              </div>

              <div className="digital-encyclopedia-screen-fields">
                <h2>{getTexts('DIGIMON_FIELDS_LABEL')}</h2>
                {selectedSpecies.fields.length > 0 ? (
                  <div className="digital-encyclopedia-screen-tags">
                    {selectedSpecies.fields.map((field) => (
                      <span key={field}>{field}</span>
                    ))}
                  </div>
                ) : (
                  <p>—</p>
                )}
              </div>
            </section>

            <section className="digital-encyclopedia-screen-section">
              <h2>{getTexts('GAME_ENCYCLOPEDIA_DESCRIPTION_LABEL')}</h2>
              <p className="digital-encyclopedia-screen-description">
                {selectedSpecies.description}
              </p>
            </section>

            <section className="digital-encyclopedia-screen-section">
              <h2>{getTexts('GAME_ENCYCLOPEDIA_BASE_STATS_LABEL')}</h2>
              <div className="digital-encyclopedia-screen-stats">
                <div>
                  <span>{getTexts('DIGIMON_STAT_ATTACK')}</span>
                  <strong>{selectedSpecies.baseStats.attack}</strong>
                </div>
                <div>
                  <span>{getTexts('DIGIMON_STAT_DEFENSE')}</span>
                  <strong>{selectedSpecies.baseStats.defense}</strong>
                </div>
                <div>
                  <span>{getTexts('DIGIMON_STAT_STAMINA')}</span>
                  <strong>{selectedSpecies.baseStats.stamina}</strong>
                </div>
              </div>
            </section>

            <section className="digital-encyclopedia-screen-section">
              <h2>{getTexts('DIGIMON_ATTACKS_LABEL')}</h2>
              {selectedSpecies.attacks.length > 0 ? (
                <div className="digital-encyclopedia-screen-attacks">
                  {selectedSpecies.attacks.map((attack) => (
                    <article
                      className="digital-encyclopedia-screen-attack"
                      key={attack.id}
                    >
                      <div className="digital-encyclopedia-screen-attack-heading">
                        <strong>{attack.name}</strong>
                        <span>
                          {getTexts(
                            attack.type === 'fast'
                              ? 'DIGIMON_ATTACK_FAST'
                              : 'DIGIMON_ATTACK_CHARGED'
                          )}
                        </span>
                      </div>
                      <div className="digital-encyclopedia-screen-attack-values">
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
                    </article>
                  ))}
                </div>
              ) : (
                <p>—</p>
              )}
            </section>

            <section className="digital-encyclopedia-screen-section">
              <h2>{getTexts('GAME_ENCYCLOPEDIA_CAPTURE_PROFILE_LABEL')}</h2>
              <div className="digital-encyclopedia-screen-capture">
                <div>
                  <span>
                    {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_CLICKS_LABEL')}
                  </span>
                  <strong>{selectedSpecies.capture.clicksRequired}</strong>
                </div>
                <div>
                  <span>
                    {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_MISS_ESCAPE_LABEL')}
                  </span>
                  <strong>
                    {Math.round(
                      selectedSpecies.capture.missEscapeChanceIncrease * 100
                    )}
                    %
                  </strong>
                </div>
                <div>
                  <span>
                    {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_MOVEMENT_LABEL')}
                  </span>
                  <strong>{selectedSpecies.capture.movementPattern}</strong>
                </div>
                <div>
                  <span>
                    {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_SPEED_LABEL')}
                  </span>
                  <strong>{selectedSpecies.capture.movementSpeed}</strong>
                </div>
                <div>
                  <span>
                    {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_HITBOX_LABEL')}
                  </span>
                  <strong>
                    {selectedSpecies.capture.hitboxWidth} ×{' '}
                    {selectedSpecies.capture.hitboxHeight}
                  </strong>
                </div>
                {selectedSpecies.capture.movementSpeedRange && (
                  <div>
                    <span>
                      {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_SPEED_RANGE_LABEL')}
                    </span>
                    <strong>
                      {selectedSpecies.capture.movementSpeedRange.min}–{' '}
                      {selectedSpecies.capture.movementSpeedRange.max}
                    </strong>
                  </div>
                )}
                {selectedSpecies.capture.movementFrequency !== undefined && (
                  <div>
                    <span>
                      {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_FREQUENCY_LABEL')}
                    </span>
                    <strong>{selectedSpecies.capture.movementFrequency}</strong>
                  </div>
                )}
                {selectedSpecies.capture.movementPauseDuration && (
                  <div>
                    <span>
                      {getTexts('GAME_ENCYCLOPEDIA_CAPTURE_PAUSE_LABEL')}
                    </span>
                    <strong>
                      {selectedSpecies.capture.movementPauseDuration.min}–{' '}
                      {selectedSpecies.capture.movementPauseDuration.max}
                    </strong>
                  </div>
                )}
              </div>
            </section>

            <a
              className="digital-encyclopedia-screen-reference"
              href={selectedSpecies.referenceUrl}
              target="_blank"
              rel="noreferrer"
            >
              {getTexts('GAME_ENCYCLOPEDIA_REFERENCE_LABEL')}
            </a>
          </div>
        </div>
      ) : (
        <>
          <header className="digital-encyclopedia-screen-header">
            <div className="digital-encyclopedia-screen-heading">
              <FaBookOpen aria-hidden="true" />
              <div>
                <h1>{getTexts('GAME_ENCYCLOPEDIA_TITLE')}</h1>
                <p>{getTexts('GAME_ENCYCLOPEDIA_DESCRIPTION')}</p>
              </div>
            </div>
            <span className="digital-encyclopedia-screen-count">
              {getTexts('GAME_ENCYCLOPEDIA_SPECIES_COUNT', {
                '{{COUNT}}': String(Object.keys(speciesById).length)
              })}
            </span>
          </header>

          <div className="digital-encyclopedia-screen-search">
            <Input
              id="digital-encyclopedia-search"
              label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
              type="search"
              value={searchTerm}
              placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
              autoComplete="off"
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          {speciesList.length > 0 ? (
            <div className="digital-encyclopedia-screen-list">
              {speciesList.map((species, index) => (
                <Button
                  className="digital-encyclopedia-screen-entry"
                  type="button"
                  key={species.id}
                  onClick={() => setSelectedSpeciesId(species.id)}
                >
                  <span className="digital-encyclopedia-screen-entry-number">
                    {String(index + 1).padStart(3, '0')}
                  </span>
                  <span className="digital-encyclopedia-screen-entry-artwork">
                    <DigimonArtwork
                      src={species.image}
                      alt=""
                      loading="lazy"
                      draggable={false}
                    />
                  </span>
                  <span className="digital-encyclopedia-screen-entry-copy">
                    <strong>{species.name}</strong>
                    <span>{species.stage}</span>
                  </span>
                  <span className="digital-encyclopedia-screen-entry-arrow">
                    ›
                  </span>
                </Button>
              ))}
            </div>
          ) : (
            <div className="digital-encyclopedia-screen-empty">
              <h2>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_TITLE')}</h2>
              <p>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_DESCRIPTION')}</p>
            </div>
          )}
        </>
      )}
    </section>
  )
}
