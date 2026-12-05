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
        capturedAt,
        level: encounter.level,
        ivs: { ...encounter.ivs },
        fastAttack: { ...encounter.fastAttack },
        chargedAttack: { ...encounter.chargedAttack },
        ...(encounter.city ? { city: encounter.city } : {})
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

  const removeDigimon = useCallback((digimonId: string): boolean => {
    const nextCollection = collectionRef.current.filter(
      (digimon) => digimon.id !== digimonId
    )

    if (nextCollection.length === collectionRef.current.length) {
      return false
    }

    collectionRef.current = nextCollection
    setCollection(nextCollection)

    return writePlayerCollection(nextCollection)
  }, [])

  return { collection, addDigimon, removeDigimon }
}
