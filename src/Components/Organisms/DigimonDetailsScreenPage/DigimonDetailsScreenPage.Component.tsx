import type { FC } from 'react'

import type { DigimonDetailsScreenPageProps } from './DigimonDetailsScreenPage.Type'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon/Index'
import { getTexts } from '@/Helpers/Language/Index'

import { ScreenBackdrop } from '@/Components/Atoms/ScreenBackdrop/Index'
import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { CapturedAt } from '@/Components/Molecules/CapturedAt/Index'
import { DigimonAttacksSection } from '@/Components/Organisms/DigimonAttacksSection/Index'
import { DigimonEvaluation } from '@/Components/Organisms/DigimonEvaluation/Index'
import { DigimonEvolutionCard } from '@/Components/Organisms/DigimonEvolutionCard/Index'
import { DigimonHero } from '@/Components/Organisms/DigimonHero/Index'
import { DigimonTrainingPanel } from '@/Components/Organisms/DigimonTrainingPanel/Index'

import './DigimonDetailsScreenPage.Style.css'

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
