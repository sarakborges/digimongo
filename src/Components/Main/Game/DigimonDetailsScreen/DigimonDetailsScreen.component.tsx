import { useState, type FC } from 'react'

import type { DigimonDetailsScreenProps } from '../../../../Types'
import { getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import { useDigimonDetailsCarousel } from '../../../../Helpers/Systems/DigimonDetails'
import { DigimonDetailsCarousel } from '../DigimonDetailsCarousel'
import { DigimonDetailsScreenActions } from '../DigimonDetailsScreenActions'
import { DigimonDetailsScreenDialogs } from '../DigimonDetailsScreenDialogs'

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
  const [nicknameOpen, setNicknameOpen] = useState(false)
  const [decomposeOpen, setDecomposeOpen] = useState(false)
  const [nickname, setNickname] = useState(digimon.nickname ?? '')
  const displayName = getDigimonDisplayName(digimon, species)
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious,
    canNavigateNext,
    onNavigate
  })

  const handleOpenNickname = () => {
    setNickname(digimon.nickname ?? '')
    setNicknameOpen(true)
  }
  const handleSaveNickname = () => {
    onRename(digimon.id, nickname)
    setNicknameOpen(false)
  }
  const handleConfirmDecompose = () => {
    setDecomposeOpen(false)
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
        onRequestRename={handleOpenNickname}
        onTransitionEnd={carousel.handleTransitionEnd}
      />
      <DigimonDetailsScreenActions
        displayName={displayName}
        onBack={onBack}
        onDecompose={() => setDecomposeOpen(true)}
      />
      <DigimonDetailsScreenDialogs
        displayName={displayName}
        nicknameOpen={nicknameOpen}
        decomposeOpen={decomposeOpen}
        nickname={nickname}
        onNicknameChange={setNickname}
        onNicknameCancel={() => {
          setNickname(digimon.nickname ?? '')
          setNicknameOpen(false)
        }}
        onNicknameSave={handleSaveNickname}
        onDecomposeCancel={() => setDecomposeOpen(false)}
        onDecomposeConfirm={handleConfirmDecompose}
      />
    </section>
  )
}
