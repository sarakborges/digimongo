import type { DigimonAttribute, DigimonSpecies } from '../../../../Types'

import { type TextKey, getTexts } from '../../../../Helpers/Language'

const attributeTextKeys: Record<DigimonAttribute, TextKey> = {
  Data: 'DIGIMON_ATTRIBUTE_DATA',
  Vaccine: 'DIGIMON_ATTRIBUTE_VACCINE',
  Virus: 'DIGIMON_ATTRIBUTE_VIRUS',
  Free: 'DIGIMON_ATTRIBUTE_FREE',
  Variable: 'DIGIMON_ATTRIBUTE_VARIABLE',
  Unknown: 'DIGIMON_ATTRIBUTE_UNKNOWN',
  None: 'DIGIMON_ATTRIBUTE_NONE'
}

type DigitalEncyclopediaDetailFactsProps = {
  species: DigimonSpecies
}

export function DigitalEncyclopediaDetailFacts({
  species
}: DigitalEncyclopediaDetailFactsProps) {
  return (
    <>
      <section className="digital-encyclopedia-screen-section">
        <div className="digital-encyclopedia-screen-facts">
          <div>
            <span>{getTexts('GAME_ENCYCLOPEDIA_STAGE_LABEL')}</span>
            <strong>{species.stage}</strong>
          </div>
          <div>
            <span>{getTexts('GAME_DETAILS_ATTRIBUTE_LABEL')}</span>
            <strong>{getTexts(attributeTextKeys[species.attribute])}</strong>
          </div>
        </div>

        <div className="digital-encyclopedia-screen-fields">
          <h2>{getTexts('DIGIMON_FIELDS_LABEL')}</h2>
          {species.fields.length > 0 ? (
            <div className="digital-encyclopedia-screen-tags">
              {species.fields.map((field) => (
                <span key={field}>{field}</span>
              ))}
            </div>
          ) : (
            <p>—</p>
          )}
        </div>
      </section>

      <section className="digital-encyclopedia-screen-section">
        <h2>{getTexts('GAME_ENCYCLOPEDIA_DESCRIPTION_LABEL')}</h2>
        <p className="digital-encyclopedia-screen-description">
          {species.description}
        </p>
      </section>

      <section className="digital-encyclopedia-screen-section">
        <h2>{getTexts('GAME_ENCYCLOPEDIA_BASE_STATS_LABEL')}</h2>
        <div className="digital-encyclopedia-screen-stats">
          <div>
            <span>{getTexts('DIGIMON_STAT_ATTACK')}</span>
            <strong>{species.baseStats.attack}</strong>
          </div>
          <div>
            <span>{getTexts('DIGIMON_STAT_DEFENSE')}</span>
            <strong>{species.baseStats.defense}</strong>
          </div>
          <div>
            <span>{getTexts('DIGIMON_STAT_STAMINA')}</span>
            <strong>{species.baseStats.stamina}</strong>
          </div>
        </div>
      </section>
    </>
  )
}
