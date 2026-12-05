import {
  type CSSProperties,
  type FC,
  type AnimationEvent as ReactAnimationEvent,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  CapturedDigimon,
  DigimonAttribute,
  DigimonSpecies
} from '../../../../Types'
import { FaArrowLeft, FaDragon, FaStar, FaTrashCan } from 'react-icons/fa6'

import {
  getDigimonAppraisalStars,
  getDigimonCp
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

type SwipeDirection = -1 | 1

type PageTurnState = {
  direction: SwipeDirection
  progress: number
  status: 'dragging' | 'turning' | 'returning'
}

type PageTurnStyle = CSSProperties & {
  '--page-turn-start-angle'?: string
  '--page-turn-shadow': string
}

type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
}

type DigimonDetailsScreenProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  previousDigimon?: CapturedDigimon
  previousSpecies?: DigimonSpecies
  nextDigimon?: CapturedDigimon
  nextSpecies?: DigimonSpecies
  onBack: () => void
  onDecompose: () => void
  onNavigate: (direction: SwipeDirection) => void
  canNavigatePrevious: boolean
  canNavigateNext: boolean
}

const DigimonDetailsScreenPage: FC<DigimonDetailsScreenPageProps> = ({
  digimon,
  species,
  idSuffix
}) => {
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
            <img src={species.image} alt={species.name} draggable={false} />
          ) : (
            <FaDragon aria-hidden="true" />
          )}
        </div>

        <h1 className="digimon-details-screen-name">
          <span className="digimon-details-screen-name-label">
            {digimon.name}
          </span>
        </h1>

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
  onBack,
  onDecompose,
  onNavigate,
  canNavigatePrevious,
  canNavigateNext
}) => {
  const dragStartRef = useRef<{
    x: number
    y: number
    width: number
    pointerId: number
  } | null>(null)
  const [pageTurn, setPageTurn] = useState<PageTurnState | null>(null)

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (pageTurn !== null) {
      return
    }

    if (event.pointerType === 'mouse' && event.button !== 0) {
      return
    }

    if (
      event.target instanceof Element &&
      event.target.closest(
        'button, a, input, textarea, select, [role="button"]'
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

    if (
      !dragStart ||
      dragStart.pointerId !== event.pointerId ||
      pageTurn?.status === 'turning' ||
      pageTurn?.status === 'returning'
    ) {
      return
    }

    const deltaX = event.clientX - dragStart.x
    const deltaY = event.clientY - dragStart.y

    if (Math.abs(deltaX) < 10 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) {
      return
    }

    const direction: SwipeDirection = deltaX < 0 ? 1 : -1
    const canNavigate = direction === -1 ? canNavigatePrevious : canNavigateNext

    if (!canNavigate) {
      return
    }

    const progress = Math.min(
      Math.abs(deltaX) / Math.max(dragStart.width, 1),
      0.82
    )

    setPageTurn({
      direction,
      progress,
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

    if (Math.abs(deltaX) < 70 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) {
      setPageTurn((current) =>
        current?.status === 'dragging'
          ? { ...current, status: 'returning' }
          : current
      )
      return
    }

    const direction: SwipeDirection = deltaX < 0 ? 1 : -1
    const canNavigate = direction === -1 ? canNavigatePrevious : canNavigateNext

    if (!canNavigate) {
      setPageTurn((current) =>
        current?.status === 'dragging'
          ? { ...current, status: 'returning' }
          : current
      )
      return
    }

    const progress = Math.max(
      pageTurn?.direction === direction ? pageTurn.progress : 0,
      Math.min(Math.abs(deltaX) / Math.max(dragStart.width, 1), 0.82)
    )

    setPageTurn({
      direction,
      progress,
      status: 'turning'
    })
  }

  const handlePointerCancel = () => {
    dragStartRef.current = null
    setPageTurn((current) =>
      current?.status === 'dragging'
        ? { ...current, status: 'returning' }
        : current
    )
  }

  const handlePageAnimationEnd = (
    event: ReactAnimationEvent<HTMLDivElement>
  ) => {
    if (
      event.target !== event.currentTarget ||
      pageTurn?.status !== 'turning'
    ) {
      return
    }

    onNavigate(pageTurn.direction)
    setPageTurn(null)
  }

  const handlePageTransitionEnd = (
    event: ReactTransitionEvent<HTMLDivElement>
  ) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform'
    ) {
      return
    }

    setPageTurn((current) => (current?.status === 'returning' ? null : current))
  }

  const pageTurnAngle = pageTurn
    ? (pageTurn.direction === 1 ? -1 : 1) * pageTurn.progress * 180
    : 0
  const currentPageStyle: PageTurnStyle = {
    '--page-turn-shadow':
      pageTurn?.status === 'dragging' ? String(pageTurn.progress) : '0'
  }

  if (pageTurn) {
    currentPageStyle.transformOrigin =
      pageTurn.direction === 1 ? 'left center' : 'right center'
    currentPageStyle['--page-turn-start-angle'] = pageTurnAngle + 'deg'

    if (pageTurn.status === 'dragging') {
      currentPageStyle.transform = 'rotateY(' + pageTurnAngle + 'deg)'
    }

    if (pageTurn.status === 'returning') {
      currentPageStyle.transform = 'rotateY(0deg)'
    }
  }

  const currentPageClassName = [
    'digimon-details-screen-page',
    'digimon-details-screen-page-current',
    pageTurn?.status === 'dragging'
      ? 'digimon-details-screen-page-dragging'
      : '',
    pageTurn?.status === 'returning'
      ? 'digimon-details-screen-page-returning'
      : '',
    pageTurn?.status === 'turning' && pageTurn.direction === 1
      ? 'digimon-details-screen-page-turn-next'
      : '',
    pageTurn?.status === 'turning' && pageTurn.direction === -1
      ? 'digimon-details-screen-page-turn-previous'
      : ''
  ]
    .filter(Boolean)
    .join(' ')
  const previousPageClassName = [
    'digimon-details-screen-page',
    'digimon-details-screen-page-previous',
    pageTurn?.direction === -1
      ? 'digimon-details-screen-page-underlay-active'
      : ''
  ]
    .filter(Boolean)
    .join(' ')
  const nextPageClassName = [
    'digimon-details-screen-page',
    'digimon-details-screen-page-next',
    pageTurn?.direction === 1
      ? 'digimon-details-screen-page-underlay-active'
      : ''
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      className="digimon-details-screen"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': digimon.name
      })}
    >
      {previousDigimon && (
        <div className={previousPageClassName} aria-hidden="true">
          <DigimonDetailsScreenPage
            digimon={previousDigimon}
            species={previousSpecies}
            idSuffix="previous"
          />
        </div>
      )}

      {nextDigimon && (
        <div className={nextPageClassName} aria-hidden="true">
          <DigimonDetailsScreenPage
            digimon={nextDigimon}
            species={nextSpecies}
            idSuffix="next"
          />
        </div>
      )}

      <div
        className={currentPageClassName}
        style={currentPageStyle}
        onAnimationEnd={handlePageAnimationEnd}
        onTransitionEnd={handlePageTransitionEnd}
      >
        <DigimonDetailsScreenPage
          digimon={digimon}
          species={species}
          idSuffix="current"
        />
      </div>

      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_DETAILS_BACK_LABEL')}
        title={getTexts('UI_BACK_TO_COLLECTION')}
        onClick={onBack}
      >
        <FaArrowLeft aria-hidden="true" />
      </Button>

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
