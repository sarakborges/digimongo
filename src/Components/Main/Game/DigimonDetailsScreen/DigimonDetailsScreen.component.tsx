import {
  type CSSProperties,
  type FC,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { Modal } from '../../../../DesignSystem/Modal'
import type {
  DigimonAttribute,
  DigimonDetailsScreenCarouselState,
  DigimonDetailsScreenDragStart,
  DigimonDetailsScreenPageProps,
  DigimonDetailsScreenProps,
  DigimonDetailsScreenSwipeDirection
} from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonTrainingPanel } from '../DigimonTrainingPanel'
import { FaCheck, FaPencil, FaStar, FaTrashCan, FaXmark } from 'react-icons/fa6'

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

const DigimonDetailsScreenPage: FC<DigimonDetailsScreenPageProps> = ({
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

export const DigimonDetailsScreen: FC<DigimonDetailsScreenProps> = ({
  digimon,
  species,
  previousDigimon,
  previousSpecies,
  nextDigimon,
  nextSpecies,
  digitalEnergy,
  speciesCodes,
  onBack,
  onDecompose,
  onNavigate,
  onTrain,
  canNavigatePrevious,
  canNavigateNext,
  onRename
}) => {
  const dragStartRef = useRef<DigimonDetailsScreenDragStart | null>(null)
  const [carouselState, setCarouselState] =
    useState<DigimonDetailsScreenCarouselState | null>(null)
  const [isNicknameModalOpen, setIsNicknameModalOpen] = useState(false)
  const [isDecomposeModalOpen, setIsDecomposeModalOpen] = useState(false)
  const [nicknameDraft, setNicknameDraft] = useState(digimon.nickname ?? '')
  const displayName = getDigimonDisplayName(digimon, species)

  const handleOpenNicknameModal = () => {
    setNicknameDraft(digimon.nickname ?? '')
    setIsNicknameModalOpen(true)
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (carouselState !== null) {
      return
    }

    if (event.pointerType === 'mouse' && event.button !== 0) {
      return
    }

    if (
      event.target instanceof Element &&
      event.target.closest(
        'button, a, input, textarea, select, [role="button"], [role="dialog"], .modal'
      )
    ) {
      return
    }

    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      width: event.currentTarget.getBoundingClientRect().width,
      pointerId: event.pointerId
    }

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const dragStart = dragStartRef.current

    if (!dragStart || dragStart.pointerId !== event.pointerId) {
      return
    }

    const deltaX = event.clientX - dragStart.x
    const deltaY = event.clientY - dragStart.y

    if (Math.abs(deltaX) < 10 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) {
      return
    }

    const direction: DigimonDetailsScreenSwipeDirection = deltaX < 0 ? 1 : -1
    const canNavigate = direction === 1 ? canNavigateNext : canNavigatePrevious

    setCarouselState({
      offsetX: canNavigate ? deltaX : deltaX * 0.15,
      direction: null,
      status: 'dragging'
    })
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const dragStart = dragStartRef.current
    dragStartRef.current = null

    if (!dragStart || dragStart.pointerId !== event.pointerId) {
      return
    }

    const deltaX = event.clientX - dragStart.x
    const deltaY = event.clientY - dragStart.y
    const isHorizontalSwipe =
      Math.abs(deltaX) >= 70 && Math.abs(deltaX) >= Math.abs(deltaY) * 1.25
    const direction: DigimonDetailsScreenSwipeDirection = deltaX < 0 ? 1 : -1
    const canNavigate = direction === 1 ? canNavigateNext : canNavigatePrevious

    if (isHorizontalSwipe && canNavigate) {
      setCarouselState({
        offsetX: direction === 1 ? -dragStart.width : dragStart.width,
        direction,
        status: 'settling'
      })
      return
    }

    if (carouselState?.status === 'dragging') {
      setCarouselState({
        ...carouselState,
        offsetX: 0,
        direction: null,
        status: 'settling'
      })
    }
  }

  const handlePointerCancel = () => {
    dragStartRef.current = null

    setCarouselState((current) =>
      current?.status === 'dragging'
        ? {
            ...current,
            offsetX: 0,
            direction: null,
            status: 'settling'
          }
        : current
    )
  }

  const handleCarouselTransitionEnd = (
    event: ReactTransitionEvent<HTMLDivElement>
  ) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform' ||
      carouselState?.status !== 'settling'
    ) {
      return
    }

    if (carouselState.direction !== null) {
      onNavigate(carouselState.direction)
    }

    setCarouselState(null)
  }

  const carouselOffset = carouselState?.offsetX ?? 0
  const carouselPageStyle: CSSProperties = {
    transform: 'translate3d(' + carouselOffset + 'px, 0, 0)'
  }
  const carouselPageInteractionClass =
    carouselState?.status === 'dragging'
      ? 'digimon-details-screen-page-dragging'
      : carouselState?.status === 'settling'
        ? 'digimon-details-screen-page-settling'
        : ''

  return (
    <section
      className="digimon-details-screen game-screen-surface"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': getDigimonDisplayName(digimon, species)
      })}
    >
      {previousDigimon && (
        <div
          className={
            'digimon-details-screen-page game-screen-surface digimon-details-screen-page-previous ' +
            carouselPageInteractionClass
          }
          style={carouselPageStyle}
          aria-hidden="true"
        >
          <DigimonDetailsScreenPage
            key={previousDigimon.id}
            digimon={previousDigimon}
            species={previousSpecies}
            idSuffix="previous"
            digitalEnergy={digitalEnergy}
            speciesCodes={speciesCodes}
            onTrain={onTrain}
          />
        </div>
      )}

      <div
        className={
          'digimon-details-screen-page game-screen-surface digimon-details-screen-page-current ' +
          carouselPageInteractionClass
        }
        style={carouselPageStyle}
        onTransitionEnd={handleCarouselTransitionEnd}
      >
        <DigimonDetailsScreenPage
          key={digimon.id}
          digimon={digimon}
          species={species}
          idSuffix="current"
          digitalEnergy={digitalEnergy}
          speciesCodes={speciesCodes}
          onTrain={onTrain}
          onRequestRename={handleOpenNicknameModal}
        />
      </div>

      {nextDigimon && (
        <div
          className={
            'digimon-details-screen-page game-screen-surface digimon-details-screen-page-next ' +
            carouselPageInteractionClass
          }
          style={carouselPageStyle}
          aria-hidden="true"
        >
          <DigimonDetailsScreenPage
            key={nextDigimon.id}
            digimon={nextDigimon}
            species={nextSpecies}
            idSuffix="next"
            digitalEnergy={digitalEnergy}
            speciesCodes={speciesCodes}
            onTrain={onTrain}
          />
        </div>
      )}

      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_DETAILS_BACK_LABEL')}
        title={getTexts('UI_BACK_TO_COLLECTION')}
        onClick={onBack}
      >
        <FaXmark aria-hidden="true" />
      </Button>

      <Button
        type="button"
        className="game-control-button digimon-details-screen-decompose"
        aria-label={getTexts('GAME_DETAILS_DECOMPOSE_LABEL', {
          '{{NAME}}': getDigimonDisplayName(digimon, species)
        })}
        title={getTexts('GAME_DETAILS_DECOMPOSE_TITLE')}
        onClick={() => setIsDecomposeModalOpen(true)}
      >
        <FaTrashCan aria-hidden="true" />
      </Button>

      {isNicknameModalOpen && (
        <Modal
          label={getTexts('GAME_DETAILS_RENAME_LABEL', {
            '{{NAME}}': displayName
          })}
        >
          <form
            className="digimon-details-screen-nickname-modal"
            onSubmit={(event) => {
              event.preventDefault()
              onRename(digimon.id, nicknameDraft)
              setIsNicknameModalOpen(false)
            }}
          >
            <h2 className="digimon-details-screen-nickname-modal-title">
              {getTexts('GAME_DETAILS_RENAME_LABEL', {
                '{{NAME}}': displayName
              })}
            </h2>
            <div className="digimon-details-screen-nickname-modal-controls">
              <Input
                id="digimon-nickname-edit"
                label={getTexts('GAME_DETAILS_NICKNAME_LABEL')}
                value={nicknameDraft}
                maxLength={24}
                autoComplete="off"
                autoFocus
                onChange={(event) => setNicknameDraft(event.target.value)}
              />
              <div className="digimon-details-screen-nickname-modal-actions">
                <Button
                  type="button"
                  variant="secondary"
                  className="game-control-button"
                  aria-label={getTexts('GAME_DETAILS_CANCEL_NICKNAME_LABEL')}
                  title={getTexts('GAME_DETAILS_CANCEL_NICKNAME_LABEL')}
                  onClick={() => {
                    setNicknameDraft(digimon.nickname ?? '')
                    setIsNicknameModalOpen(false)
                  }}
                >
                  <FaXmark aria-hidden="true" />
                </Button>
                <Button
                  type="submit"
                  className="game-control-button"
                  aria-label={getTexts('GAME_DETAILS_SAVE_NICKNAME_LABEL')}
                  title={getTexts('GAME_DETAILS_SAVE_NICKNAME_LABEL')}
                >
                  <FaCheck aria-hidden="true" />
                </Button>
              </div>
            </div>
          </form>
        </Modal>
      )}

      {isDecomposeModalOpen && (
        <Modal
          label={getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_TITLE', {
            '{{NAME}}': displayName
          })}
        >
          <div className="digimon-details-screen-decompose-modal">
            <h2 className="digimon-details-screen-nickname-modal-title">
              {getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_TITLE', {
                '{{NAME}}': displayName
              })}
            </h2>
            <p className="digimon-details-screen-decompose-modal-description">
              {getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_DESCRIPTION')}
            </p>
            <div className="digimon-details-screen-decompose-modal-actions">
              <Button
                type="button"
                variant="secondary"
                className="game-control-button"
                aria-label={getTexts('GAME_DETAILS_CANCEL_DECOMPOSE_LABEL', {
                  '{{NAME}}': displayName
                })}
                title={getTexts('GAME_DETAILS_CANCEL_DECOMPOSE_LABEL', {
                  '{{NAME}}': displayName
                })}
                onClick={() => setIsDecomposeModalOpen(false)}
              >
                <FaXmark aria-hidden="true" />
              </Button>
              <Button
                type="button"
                className="game-control-button"
                aria-label={getTexts('GAME_DETAILS_CONFIRM_DECOMPOSE_LABEL', {
                  '{{NAME}}': displayName
                })}
                title={getTexts('GAME_DETAILS_CONFIRM_DECOMPOSE_LABEL', {
                  '{{NAME}}': displayName
                })}
                onClick={() => {
                  setIsDecomposeModalOpen(false)
                  onDecompose()
                }}
              >
                <FaTrashCan aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
