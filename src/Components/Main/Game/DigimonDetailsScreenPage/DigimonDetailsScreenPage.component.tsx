import type { FC } from 'react'

import {
  getDigimonAppraisalStars,
  getDigimonAttributePresentation,
  getDigimonCp,
  getDigimonDisplayName
} from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { DigimonDetailsAttacks } from '@/Components/Main/Game/DigimonDetailsAttacks'
import { DigimonDetailsCapturedAt } from '@/Components/Main/Game/DigimonDetailsCapturedAt'
import { DigimonDetailsEvaluation } from '@/Components/Main/Game/DigimonDetailsEvaluation'
import { DigimonDetailsHero } from '@/Components/Main/Game/DigimonDetailsHero'
import '@/Components/Main/Game/DigimonDetailsScreenPage/DigimonDetailsScreenPage.style.css'
import type { DigimonDetailsScreenPageProps } from '@/Components/Main/Game/DigimonDetailsScreenPage/DigimonDetailsScreenPage.type'
import { DigimonEvolutionCard } from '@/Components/Main/Game/DigimonEvolutionCard'
import { DigimonTrainingPanel } from '@/Components/Main/Game/DigimonTrainingPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'

export const DigimonDetailsScreenPage: FC<DigimonDetailsScreenPageProps> = ({
  digimon,
  species,
  idSuffix,
  digitalEnergy,
  speciesCodes,
  fieldCodes,
  attributeCodes,
  backdrop,
  onTrain,
  onEvolve,
  onRequestRename
}) => {
  const displayName = getDigimonDisplayName(digimon, species)
  const { attribute, attributeImage } = getDigimonAttributePresentation(
    species?.attribute
  )
  const levelProgress = Math.max(0, Math.min(digimon.level ?? 0, 50)) * 2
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
  const evaluationTitleId = 'digimon-evaluation-' + idSuffix

  return (
    <GameScreenScrollArea>
      {backdrop}
      <div className="digimon-details-screen-page-content">
        <div className="digimon-details-screen-overview">
          <DigimonDetailsHero
            displayName={displayName}
            cp={getDigimonCp(species, digimon)}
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
            appraisalStars={getDigimonAppraisalStars(digimon.ivs)}
            ivs={ivs}
          />
        </div>
        <DigimonTrainingPanel digimon={digimon} onTrain={onTrain} />
        <div className="digimon-details-screen-evolution-details">
          <DigimonEvolutionCard
            species={species}
            resources={{
              digitalEnergy,
              speciesCodes,
              fieldCodes,
              attributeCodes
            }}
            onEvolve={onEvolve}
          />
          <div className="digimon-details-screen-attack-details">
            <DigimonDetailsAttacks attacks={attacks} />
          </div>
          <DigimonDetailsCapturedAt
            capturedAt={digimon.capturedAt}
            city={digimon.city}
          />
        </div>
      </div>
    </GameScreenScrollArea>
  )
}
