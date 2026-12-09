import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaAttackList } from '../DigitalEncyclopediaAttackList'
import { DigitalEncyclopediaCaptureProfile } from '../DigitalEncyclopediaCaptureProfile'
import { DigitalEncyclopediaDetailFacts } from '../DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '../DigitalEncyclopediaDetailHeader'

import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaDetail.style.css'

type DigitalEncyclopediaDetailProps = {
  species: DigimonSpecies
}

export function DigitalEncyclopediaDetail({
  species
}: DigitalEncyclopediaDetailProps) {
  return (
    <div className="digital-encyclopedia-screen-detail">
      <div className="digimon-details-screen-scroll digital-encyclopedia-screen-detail-content">
        <DigitalEncyclopediaDetailHeader species={species} />
        <DigitalEncyclopediaDetailFacts species={species} />
        <DigitalEncyclopediaAttackList attacks={species.attacks} />
        <DigitalEncyclopediaCaptureProfile capture={species.capture} />

        <a
          className="digital-encyclopedia-screen-reference"
          href={species.referenceUrl}
          target="_blank"
          rel="noreferrer"
        >
          {getTexts('GAME_ENCYCLOPEDIA_REFERENCE_LABEL')}
        </a>
      </div>
    </div>
  )
}
