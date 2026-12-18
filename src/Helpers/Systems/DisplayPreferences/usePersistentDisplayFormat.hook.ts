import { useEffect, useState } from 'react'

export type DisplayFormat = 'list' | 'table'

function readDisplayFormat(storageKey: string): DisplayFormat {
  try {
    return window.localStorage.getItem(storageKey) === 'table'
      ? 'table'
      : 'list'
  } catch {
    return 'list'
  }
}

export function usePersistentDisplayFormat(storageKey: string) {
  const [displayFormat, setDisplayFormat] = useState<DisplayFormat>(() =>
    readDisplayFormat(storageKey)
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, displayFormat)
    } catch {
      return
    }
  }, [displayFormat, storageKey])

  return [displayFormat, setDisplayFormat] as const
}
