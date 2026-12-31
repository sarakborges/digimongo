import { useEffect, useState } from 'react'

import type { DigimonCollectionSort } from '../../../Types'
import { readDigimonCollectionSortPreference } from './ReadDigimonCollectionSortPreference.Helper'

const STORAGE_KEY = 'digimongo.collection.sort-preferences'

export function usePersistentDigimonCollectionSort(
  fallback: DigimonCollectionSort
) {
  const [sort, setSort] = useState(() =>
    readDigimonCollectionSortPreference(fallback)
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sort))
    } catch {
      return
    }
  }, [sort])

  return [sort, setSort] as const
}
