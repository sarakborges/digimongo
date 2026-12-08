import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaAttackList } from '../DigitalEncyclopediaAttackList'
import { DigitalEncyclopediaCaptureProfile } from '../DigitalEncyclopediaCaptureProfile'
import { DigitalEncyclopediaDetailFacts } from '../DigitalEncyclopediaDetailFacts'
import { DigitalEncyclopediaDetailHeader } from '../DigitalEncyclopediaDetailHeader'

import { getTexts } from '../../../../Helpers/Language'

import '../DigitalEncyclopediaScreen/DigitalEncyclopediaScreenDetail.style.css'
import '../DigitalEncyclopediaScreen/DigitalEncyclopediaScreenDetailData.style.css'

type DigitalEncyclopediaDetailProps = {
  species: DigimonSpecies
}

export function DigitalEncyclopediaDetail({
  species
}: DigitalEncyclopediaDetailProps) {
  return (
    <div className="digital-encyclopedia-screen-detail">
      <DigitalEncyclopediaDetailHeader species={species} />

      <div className="digital-encyclopedia-screen-detail-content">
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
