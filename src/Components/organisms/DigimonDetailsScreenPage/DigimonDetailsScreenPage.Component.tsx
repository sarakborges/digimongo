import type { FC } from 'react'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { DigimonAttacksSection } from '@/Components/organisms/DigimonAttacksSection/Index'
import { CapturedAt } from '@/Components/molecules/CapturedAt/Index'
import { DigimonEvaluation } from '@/Components/organisms/DigimonEvaluation/Index'
import { DigimonHero } from '@/Components/organisms/DigimonHero/Index'
import '@/Components/organisms/DigimonDetailsScreenPage/DigimonDetailsScreenPage.Style.css'
import type { DigimonDetailsScreenPageProps } from '@/Components/organisms/DigimonDetailsScreenPage/DigimonDetailsScreenPage.Type'
import { DigimonEvolutionCard } from '@/Components/organisms/DigimonEvolutionCard/Index'
import { DigimonTrainingPanel } from '@/Components/organisms/DigimonTrainingPanel/Index'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import { ScreenBackdrop } from '@/Components/atoms/ScreenBackdrop/Index'

export const DigimonDetailsScreenPage: FC<DigimonDetailsScreenPageProps> = ({
  digimon,
  onTrain,
  onEvolve,
  onRequestRename
}) => {
  const species = DIGIMON_SPECIES[digimon.speciesId]
  const displayName = getDigimonDisplayName(digimon, species)
  const levelProgress = Math.max(0, Math.min(digimon.level ?? 0, 50)) * 2
  const attacks = [
    { label: getTexts('DIGIMON_ATTACK_FAST'), attack: digimon.fastAttack },
    { label: getTexts('DIGIMON_ATTACK_CHARGED'), attack: digimon.chargedAttack }
  ]

  return (
    <ScrollArea>
      <ScreenBackdrop />
      <div className="digimon-details-screen-page-content">
        <div className="digimon-details-screen-overview">
          <DigimonHero
            displayName={displayName}
            cp={getDigimonCp(species, digimon)}
            levelProgress={levelProgress}
            species={species}
            onRequestRename={onRequestRename}
          />
          <DigimonEvaluation ivs={digimon.ivs} />
        </div>
        <DigimonTrainingPanel digimon={digimon} onTrain={onTrain} />
        <div className="digimon-details-screen-evolution-details">
          <DigimonEvolutionCard species={species} onEvolve={onEvolve} />
          <div className="digimon-details-screen-attack-details">
            <DigimonAttacksSection variant="equipped" attacks={attacks} />
          </div>
          <CapturedAt capturedAt={digimon.capturedAt} city={digimon.city} />
        </div>
      </div>
    </ScrollArea>
  )
}
