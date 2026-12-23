import type { FC } from 'react'

import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'
import { DigimonDetailsEvaluation } from '../DigimonDetailsEvaluation'
import { DigimonDetailsHero } from '../DigimonDetailsHero'
import { DigimonDetailsScrollArea } from '../DigimonDetailsScrollArea'
import { DigimonTrainingPanel } from '../DigimonTrainingPanel'
import { DigimonEvolutionCard } from '../DigimonEvolutionCard'
import type { DigimonDetailsScreenPageProps } from './DigimonDetailsScreenPage.type'

import {
  getDigimonAppraisalStars,
  getDigimonAttributePresentation,
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import './DigimonDetailsScreenPage.style.css'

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
  const capturedTime = new Date(digimon.capturedAt).toLocaleString(
    getTextLocale(),
    {
      year: 'numeric',
      month: 'long',
      day: '2-digit'
    }
  )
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
    <DigimonDetailsScrollArea>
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
      <p className="digimon-details-screen-caught">
        {getTexts('GAME_DETAILS_CAUGHT_AT_LABEL', {
          '{{PLACE}}':
            digimon.city ?? getTexts('GAME_DETAILS_UNKNOWN_PLACE_LABEL'),
          '{{TIME}}': capturedTime
        })}
      </p>
    </DigimonDetailsScrollArea>
  )
}
