import { useCallback, useRef, useState } from 'react'

import type { CapturedDigimon, DigimonEncounter } from '../../../Types'

import { readPlayerCollection } from './readPlayerCollection.helper'
import { writePlayerCollection } from './writePlayerCollection.helper'

type AddDigimonResult = {
  digimon: CapturedDigimon
  persisted: boolean
}

export function usePlayerCollection() {
  const [collection, setCollection] = useState<CapturedDigimon[]>(
    readPlayerCollection
  )
  const collectionRef = useRef(collection)

  const addDigimon = useCallback(
    (encounter: DigimonEncounter): AddDigimonResult => {
      const capturedAt = Date.now()
      const capturedDigimon: CapturedDigimon = {
        id: `${encounter.id}-${capturedAt}`,
        speciesId: encounter.speciesId,
        name: encounter.name,
        cp: encounter.cp,
        capturedAt
      }
      const nextCollection = [...collectionRef.current, capturedDigimon]

      collectionRef.current = nextCollection
      setCollection(nextCollection)

      return {
        digimon: capturedDigimon,
        persisted: writePlayerCollection(nextCollection)
      }
    },
    []
  )

  return { collection, addDigimon }
}
