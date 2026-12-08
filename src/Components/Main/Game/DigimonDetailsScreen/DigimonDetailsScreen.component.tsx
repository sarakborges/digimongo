import {
  type CSSProperties,
  type FC,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
  useRef,
  useState
} from 'react'

import { FaCheck, FaTrashCan, FaXmark } from 'react-icons/fa6'

import type {
  DigimonDetailsScreenCarouselState,
  DigimonDetailsScreenDragStart,
  DigimonDetailsScreenProps,
  DigimonDetailsScreenSwipeDirection
} from '../../../../Types'

import { getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { Modal } from '../../../../DesignSystem/Modal'
import { DigimonDetailsScreenPage } from '../DigimonDetailsScreenPage'

import './DigimonDetailsScreen.style.css'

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
                <FaCheck aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
