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
  onTrain,
  onEvolve,
  onRequestRename
}) => {
  const displayName = getDigimonDisplayName(digimon, species)
  const cp = getDigimonCp(species, digimon)
  const appraisalStars = getDigimonAppraisalStars(digimon.ivs)
  const { attribute, attributeImage } = getDigimonAttributePresenta¶»§q«^