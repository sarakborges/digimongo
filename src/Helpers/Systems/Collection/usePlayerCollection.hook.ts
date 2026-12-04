import { useCallback, useState } from 'react'

import type { CapturedDigimon, DigimonEncounter } from '../../../Types'

export function usePlayerCollection() {
  const [collection, setCollection] = useState<CapturedDigimon[]>([])

  const addDigimon = useCallback((encounter: DigimonEncounter) => {
    const capturedDigimon: CapturedDigimon = {
      id: `${encounter.id}-${Date.now()}`,
      speciesId: encounter.speciesId,
      name: encounter.name,
      cp: encounter.cp,
      capturedAt: Date.now()
    }

    setCollection((currentCollection) => [
      ...currentCollection,
      capturedDigimon
    ])

    return capturedDigimon
  }, [])

  return { collection, addDigimon }
}
