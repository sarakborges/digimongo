import type { DigimonCollectionSort } from '@/Types/Index'

import { isDigimonCollectionSort } from '@/Helpers/Systems/Profile/IsDigimonCollectionSort.Helper'

const STORAGE_KEY = 'digimongo.collection.sort-preferences'

export function readDigimonCollectionSortPreference(
  fallback: DigimonCollectionSort
): DigimonCollectionSort {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    if (!storedValue) return fallback

    const parsedValue: unknown = JSON.parse(storedValue)
    return isDigimonCollectionSort(parsedValue) ? parsedValue : fallback
  } catch {
    return fallback
  }
}
