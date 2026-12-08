import { Button } from '../../../../DesignSystem/Button'
import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaDetail } from '../DigitalEncyclopediaDetail'
import { DigitalEncyclopediaList } from '../DigitalEncyclopediaList'
import { FaArrowLeft, FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { useDigitalEncyclopedia } from '../../../../Helpers/Systems/Encyclopedia'

import './DigitalEncyclopediaScreen.style.css'
import './DigitalEncyclopediaScreenAttacks.style.css'
import './DigitalEncyclopediaScreenDetail.style.css'
import './DigitalEncyclopediaScreenDetailData.style.css'
import './DigitalEncyclopediaScreenDetailHeader.style.css'
import './DigitalEncyclopediaScreenEntry.style.css'
import './DigitalEncyclopediaScreenList.style.css'

type DigitalEncyclopediaScreenProps = {
  speciesById: Record<string, DigimonSpecies>
  onBack: () => void
}

export function DigitalEncyclopediaScreen({
  speciesById,
  onBack
}: DigitalEncyclopediaScreenProps) {
  const {
    searchTerm,
    selectedSpecies,
    speciesList,
    handleBack,
    handleSearchChange,
    handleSelectSpecies
  } = useDigitalEncyclopedia(speciesById, onBack)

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
        <DigitalEncyclopediaDetail species={selectedSpecies} />
      ) : (
        <DigitalEncyclopediaList
          speciesList={speciesList}
          speciesCount={Object.keys(speciesById).length}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onSelectSpecies={handleSelectSpecies}
        />
      )}
    </section>
  )
}
