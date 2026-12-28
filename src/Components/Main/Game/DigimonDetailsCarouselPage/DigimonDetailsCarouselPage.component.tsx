import type { DigimonDetailsCarouselPageProps } from '@/Components/Main/Game/DigimonDetailsCarouselPage/DigimonDetailsCarouselPage.type'
import { DigimonDetailsScreenPage } from '@/Components/Main/Game/DigimonDetailsScreenPage'
import { MainScreenBackdrop } from '@/Components/Main/MainScreenBackdrop'

export function DigimonDetailsCarouselPage({
  digimon,
  species,
  idSuffix,
  digitalEnergy,
  speciesCodes,
  fieldCodes,
  attributeCodes,
  itemQuantities,
  onEvolve,
  onTrain,
  onRequestRename
}: DigimonDetailsCarouselPageProps) {
  return (
    <>
      <MainScreenBackdrop />
      <DigimonDetailsScreenPage
        key={digimon.id}
        digimon={digimon}
        species={species}
        idSuffix={idSuffix}
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        fieldCodes={fieldCodes}
        attributeCodes={attributeCodes}
        itemQuantities={itemQuantities}
        onTrain={onTrain}
        onEvolve={onEvolve}
        onRequestRename={onRequestRename}
      />
    </>
  )
}
