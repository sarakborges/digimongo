import { useState, type FC } from 'react'

import { getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { useDigimonDetailsCarousel } from '../../../../Helpers/Systems/DigimonDetails'
import type { DigimonDetailsScreenProps } from '../../../../Types'
import { DigimonDetailsCarousel } from '../DigimonDetailsCarousel'
import { DigimonDecomposeModal } from '../DigimonDecomposeModal'
import { DigimonDetailsScreenActions } from '../DigimonDetailsScreenActions'
import { DigimonNicknameModal } from '../DigimonNicknameModal'
import { getTexts } from '../../../../Helpers/Language'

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
  const [isNicknameModalOpen, setIsNicknameModalOpen] = useState(false)
  const [isDecomposeModalOpen, setIsDecomposeModalOpen] = useState(false)
  const [nicknameDraft, setNicknameDraft] = useState(digimon.nickname ?? '')
  const displayName = getDigimonDisplayName(digimon, species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious,
    canNavigateNext,
    onNavigate
  })

  const handleOpenNicknameModal = () => {
    setNicknameDraft(digimon.nickname ?? '')
    setIsNicknameModalOpen(true)
  }
  const handleSaveNickname = () => {
    onRename(digimon.id, nicknameDraft)
    setIsNicknameModalOpen(false)
  }
  const handleConfirmDecompose = () => {
    setIsDecomposeModalOpen(false)
    onDecompose()
  }

  return (
    <section
      className="digimon-details-screen game-screen-surface"
      onPointerDown={carousel.handlePointerDown}
      onPointerMove={carousel.handlePointerMove}
      onPointerUp={carousel.handlePointerUp}
      onPointerCancel={carousel.handlePointerCancel}
      aria-label={getTexts('GAME_DETAILS_SCREEN_LABEL', {
        '{{NAME}}': displayName
      })}
    >
      <DigimonDetailsCarousel
        digimon={digimon}
        species={species}
        previousDigimon={previousDigimon}
        previousSpecies={previousSpecies}
        nextDigimon={nextDigimon}
        nextSpecies={nextSpecies}
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        pageStyle={carousel.pageStyle}
        interactionClass={carousel.interactionClass}
        onTrain={onTrain}
        onRequestRename={handleOpenNicknameModal}
        onTransitionEnd={carousel.handleTransitionEnd}
      />
      <DigimonDetailsScreenActions
        displayName={displayName}
        onBack={onBack}
        onDecompose={() => setIsDecomposeModalOpen(true)}
      />
      <DigimonNicknameModal
        open={isNicknameModalOpen}
        displayName={displayName}
        nickname={nicknameDraft}
        onChange={setNicknameDraft}
        onCancel={() => {
          setNicknameDraft(digimon.nickname ?? '')
          setIsNicknameModalOpen(false)
        }}
        onSave={handleSaveNickname}
      />
      <DigimonDecomposeModal
        open={isDecomposeModalOpen}
        displayName={displayName}
        onCancel={() => setIsDecomposeModalOpen(false)}
        onConfirm={handleConfirmDecompose}
      />
    </section>
  )
}
