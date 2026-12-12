import { useCallback, useEffect, useRef, useState } from 'react'

import type { CapturedDigimon } from '../../../Types'
import { subscribePlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import { readPlayerCollection } from './readPlayerCollection.helper'
import { writePlayerCollection } from './writePlayerCollection.helper'

export function usePlayerCollection() {
  const [collection, setCollection] =
    useState<CapturedDigimon[]>(readPlayerCollection)
  const collectionRef = useRef(collection)

  useEffect(
    () =>
      subscribePlayerCloudState(() => {
        const nextCollection = readPlayerCollection()
        collectionRef.current = nextCollection
        setCollection(nextCollection)
      }),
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

  const updateDigimonNickname = useCallback(
    (digimonId: string, nickname: string): boolean => {
      const normalizedNickname = nickname.trim().slice(0, 24)
      const currentDigimon = collectionRef.current.find(
        (digimon) => digimon.id === digimonId
      )

      if (!currentDigimon) {
        return false
      }

      const nextCollection = collectionRef.current.map((digimon) => {
        if (digimon.id !== digimonId) {
          return digimon
        }

        const updatedDigimon = { ...digimon }

        if (normalizedNickname) {
          updatedDigimon.nickname = normalizedNickname
        } else {
          delete updatedDigimon.nickname
        }

        return updatedDigimon
      })

      if (!writePlayerCollection(nextCollection)) {
        return false
      }

      collectionRef.current = nextCollection
      setCollection(nextCollection)

      return true
    },
    []
  )

  const updateDigimonLevel = useCallback(
    (digimonId: string, level: number): boolean => {
      if (
        !Number.isFinite(level) ||
        level < 1 ||
        level > 50 ||
        !Number.isInteger(level * 2)
      ) {
        return false
      }

      const currentDigimon = collectionRef.current.find(
        (digimon) => digimon.id === digimonId
      )

      if (!currentDigimon) {
        return false
      }

      const nextCollection = collectionRef.current.map((digimon) =>
        digimon.id === digimonId ? { ...digimon, level } : digimon
      )

      if (!writePlayerCollection(nextCollection)) {
        return false
      }

      collectionRef.current = nextCollection
      setCollection(nextCollection)

      return true
    },
    []
  )

  return {
    collection,
    removeDigimon,
    updateDigimonLevel,
    updateDigimonNickname
  }
}
