import type { FC } from 'react'

import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'
import { DigimonDetailsCapturedAt } from '../DigimonDetailsCapturedAt'
import { DigimonDetailsEvaluation } from '../DigimonDetailsEvaluation'
import { DigimonDetailsHero } from '../DigimonDetailsHero'
import { DigimonEvolutionCard } from '../DigimonEvolutionCard'
import { DigimonTrainingPanel } from '../DigimonTrainingPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import type { DigimonDetailsScreenPageProps } from './DigimonDetailsScreenPage.type'

import {
  getDigimonAppraisalStars,
  getDigimonAttributePresentation,
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

export const DigimonDetailsScreenPage: FC<DigimonDetailsScreenPageProps> = ({
  digimon,
  species,
  idSuffix,
  digitalEnergy,
  speciesCodes,
  fieldCodes,
  attributeCodes,
  onTrain,
  onEvolve,
  onRequestRename
}) => {
  const displayName = getDigimonDisplayName(digimon, species)
  const cp = getDigimonCp(species, digimon)
  const appraisalStars = getDigimonAppraisalStars(digimon.ivs)
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species?.attribute
  )
  const levelProgress =
    (Math.min(Math.max(digimon.level ?? 0, 0), 50) / 50) * 100
  const ivs = [
    { name: getTexts('DIGIMON_STAT_ATTACK'), value: digimon.ivs?.attack || 0 },
    {
      name: getTexts('DIGIMON_STAT_DEFENSE'),
      value: digimon.ivs?.defense || 0
    },
    { name: getTexts('DIGIMON_STAT_STAMINA'), value: digimon.ivs?.stamina || 0 }
  ]
  const attacks = [
    { label: getTexts('DIGIMON_ATTACK_FAST'), attack: digimon.fastAttack },
    { label: getTexts('DIGIMON_ATTACK_CHARGED'), attack: digimon.chargedAttack }
  ]
  const evaluationTitleId =
    'digimon-details-screen-evaluation-title-' + idSuffix

  return (
    <GameScreenScrollArea gutter="medium">
      <DigimonDetailsHero
        displayName={displayName}
        cp={cp}
        levelProgress={levelProgress}
        speciesImage={species?.image}
        speciesName={species?.name}
        attribute={attribute}
        attributeImage={attributeImage}
        fields={species?.fields ?? []}
        onRequestRename={onRequestRename}
      />
      <DigimonDetailsEvaluation
        titleId={evaluationTitleId}
        appraisalStars={appraisalStars}
        ivs={ivs}
      />
      <DigimonTrainingPanel
        digimon={digimon}
        species={species}
        digitalEnergy={digitalEnergy}
        speciesCodeCount={speciesCodes[digimon.speciesId] ?? 0}
        onTrain={onTrain}
      />
      <DigimonEvolutionCard
        species={species}
        resources={{ digitalEnergy, speciesCodes, fieldCodes, attributeCodes }}
        onEvolve={onEvolve}
      />
      <DigimonDetailsAttacks attacks={attacks} />
      <DigimonDetailsCapturedAt
        capturedAt={digimon.capturedAt}
        city={digimon.city}
      />
    </GameScreenScrollArea>
  )
}
