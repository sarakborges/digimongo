import type { CSSProperties, FC } from 'react'

import type {
  CapturedDigimon,
  DigimonAttribute,
  DigimonSpecies
} from '../../../../Types'
import { getDigimonAppraisalStars, getDigimonCp, getDigimonDisplayName } from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts, type TextKey } from '../../../../Helpers/Language'
import { DigimonTrainingPanel } from '../DigimonTrainingPanel'
import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'
import { DigimonDetailsEvaluation } from '../DigimonDetailsEvaluation'
import { DigimonDetailsHero } from '../DigimonDetailsHero'

import './DigimonDetailsScreenPage.style.css'

type DigimonDetailsScreenPageProps = {
  digimon: CapturedDigimon
  species?: DigimonSpecies
  idSuffix: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  onTrain: () => void
  onRequestRename?: () => void
}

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

export const DigimonDetailsScreenPage: FC<DigimonDetailsScreenPageProps> = ({
  digimon,
  species,
  idSuffix,
  digitalEnergy,
  speciesCodes,
  onTrain,
  onRequestRename
}) => {
  const displayName = getDigimonDisplayName(digimon, species)
  const cp = getDigimonCp(species, digimon)
  const appraisalStars = getDigimonAppraisalStars(digimon.ivs)
  const attribute = species
    ? getTexts(attributeTextKeys[species.attribute])
    : getTexts('DIGIMON_ATTRIBUTE_UNKNOWN')
  const attributeImage = species
    ? attributeImagePaths[species.attribute]
    : undefined
  const levelProgress = (Math.min(Math.max(digimon.level ?? 0, 0), 50) / 50) * 100
  const capturedTime = new Date(digimon.capturedAt).toLocaleString(getTextLocale(), {
    year: 'numeric',
    month: 'long',
    day: '2-digit'
  })
  const ivs = [
    { name: getTexts('DIGIMON_STAT_ATTACK'), value: digimon.ivs?.attack || 0 },
    { name: getTexts('DIGIMON_STAT_DEFENSE'), value: digimon.ivs?.defense || 0 },
    { name: getTexts('DIGIMON_STAT_STAMINA'), value: digimon.ivs?.stamina || 0 }
  ]
  const attacks = [
    { label: getTexts('DIGIMON_ATTACK_FAST'), attack: digimon.fastAttack },
    { label: getTexts('DIGIMON_ATTACK_CHARGED'), attack: digimon.chargedAttack }
  ]
  const evaluationTitleId = 'digimon-details-screen-evaluation-title-' + idSuffix

  return (
    <div className="digimon-details-screen-scroll">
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
      <DigimonDetailsAttacks attacks={attacks} />
      <p className="digimon-details-screen-caught">
        {getTexts('GAME_DETAILS_CAUGHT_AT_LABEL', {
          '{{PLACE}}': digimon.city ?? getTexts('GAME_DETAILS_UNKNOWN_PLACE_LABEL'),
          '{{TIME}}': capturedTime
        })}
      </p>
    </div>
  )
}
