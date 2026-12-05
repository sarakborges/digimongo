import { useMemo, useState, type FC } from 'react'
import { FaArrowLeft, FaDragon, FaMagnifyingGlass } from 'react-icons/fa6'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

import './DigimonCollectionScreen.style.css'

type DigimonCollectionScreenProps = {
  collection: CapturedDigimon[]
  speciesById: Record<string, DigimonSpecies>
  hidden?: boolean
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
}

export const DigimonCollectionScreen: FC<DigimonCollectionScreenProps> = ({
  collection,
  speciesById,
  hidden = false,
  onBack,
  onSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('')

  const visibleDigimons = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase()

    return [...collection]
      .sort((left, right) => right.capturedAt - left.capturedAt)
      .filter((digimon) => {
        if (!normalizedSearch) {
          return true
        }

        const speciesName =
          speciesById[digimon.speciesId]?.name ?? digimon.name

        return (
          digimon.name.toLocaleLowerCase().includes(normalizedSearch) ||
          speciesName.toLocaleLowerCase().includes(normalizedSearch)
        )
      })
  }, [collection, searchTerm, speciesById])

  return (
    <section
      className={[
        'digimon-collection-screen',
        hidden ? 'digimon-collection-screen-hidden' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Captured Digimons"
      aria-hidden={hidden}
    >
      <header className="digimon-collection-screen-header">
        <button
          type="button"
          className="digimon-collection-screen-back"
          aria-label="Back to menu"
          onClick={onBack}
        >
          <FaArrowLeft aria-hidden="true" />
        </button>

        <div className="digimon-collection-screen-heading">
          <h1>DIGIMONS</h1>
          <span>{collection.length.toLocaleString()} CAPTURED</span>
        </div>

        <span className="digimon-collection-screen-header-spacer" />
      </header>

      <label className="digimon-collection-screen-search">
        <FaMagnifyingGlass aria-hidden="true" />
        <input
          type="search"
          value={searchTerm}
          placeholder="Search Digimons"
          aria-label="Search captured Digimons"
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </label>

      <div className="digimon-collection-screen-results">
        {visibleDigimons.length > 0 ? (
          <div className="digimon-collection-screen-grid">
            {visibleDigimons.map((digimon) => {
              const species = speciesById[digimon.speciesId]

              return (
                <button
                  key={digimon.id}
                  type="button"
                  className="digimon-collection-card"
                  aria-label={`${digimon.name}, CP ${digimon.cp}`}
                  onClick={() => onSelect(digimon)}
                >
                  <span className="digimon-collection-card-cp">
                    <span>CP</span>
                    {digimon.cp}
                  </span>

                  <span className="digimon-collection-card-visual">
                    {species ? (
                      <img
                        src={species.image}
                        alt=""
                        loading="lazy"
                        draggable={false}
                      />
                    ) : (
                      <FaDragon aria-hidden="true" />
                    )}
                  </span>

                  <span className="digimon-collection-card-name">
                    {digimon.name}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="digimon-collection-screen-empty">
            <FaDragon aria-hidden="true" />
            {collection.length === 0 ? (
              <>
                <h2>NO DIGIMONS YET</h2>
                <p>Explore the map and capture your first Digimon.</p>
              </>
            ) : (
              <>
                <h2>NO RESULTS</h2>
                <p>No captured Digimon matches this search.</p>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
