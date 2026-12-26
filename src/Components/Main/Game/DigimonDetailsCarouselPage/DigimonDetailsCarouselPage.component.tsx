import { MainScreenBackdrop } from '../../MainScreenBackdrop'
import { DigimonDetailsScreenPage } from '../DigimonDetailsScreenPage'
import type { DigimonDetailsCarouselPageProps } from './DigimonDetailsCarouselPage.type'

export function DigimonDetailsCarouselPage({
  digimon,
  species,
  idSuffix,
  digitalEnergy,
  speciesCodes,
  fieldCodes,
  attributeCodes,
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
        onTrain={onTrain}
        onEvolve={onEvolve}
        onRequestRename={onRequestRename}
      />
    </>
  )
}
