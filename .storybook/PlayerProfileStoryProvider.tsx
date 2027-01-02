import type { ReactNode } from 'react'
import { useEffect } from 'react'

import { useQueryClient } from '@tanstack/react-query'

import { PLAYER_CLOUD_STATE_QUERY_KEY } from '@/Helpers/Systems/PlayerCloud/PlayerCloud.Constants'
import type { PlayerCloudState } from '@/Helpers/Systems/PlayerCloud/PlayerCloudState.Type'

const profileStoryState: PlayerCloudState = {
  profile: {
    name: 'Agumon',
    experience: 1450,
    digitalEnergy: 1200,
    availableGifts: 2,
    speciesCodes: {},
    fieldCodes: {},
    attributeCodes: {},
    codeFragments: 4,
    discoveredPatterns: [],
    seenPages: [],
    statistics: {
      totalDigimonsCaught: 8,
      speciesCaught: ['agumon', 'gabumon'],
      fieldsCaught: ['Nature Spirits'],
      attributesCaught: ['Vaccine'],
      fieldCaptureCounts: { 'Nature Spirits': 8 },
      attributeCaptureCounts: { Vaccine: 8 },
      digitamasHatched: 2,
      digitamasFound: 3,
      digimonsComposed: 1
    },
    dailyStreaks: {
      captures: { lastDate: '', days: 0 },
      accessPoints: { lastDate: '', days: 0 }
    }
  },
  collection: [],
  digitamas: [],
  inventory: [],
  inventoryStatus: 'ready',
  spawnState: {
    encounters: {},
    dismissed: {}
  },
  friends: {
    friendCode: '987654321012',
    friends: [
      {
        id: 'sample-id',
        friendshipId: 'friendship-id',
        name: 'Agumon',
        friendCode: '123456789012',
        pendingGiftReceivedAt: null,
        pendingGiftSentAt: null,
        profile: {
          id: 'sample-id',
          name: 'Agumon',
          experience: 1450,
          dailyStreaks: {
            captures: { lastDate: '', days: 0 },
            accessPoints: { lastDate: '', days: 0 }
          },
          availableGifts: 2,
          giftStatus: 'received'
        }
      }
    ],
    sentRequests: [],
    receivedRequests: []
  }
}

export function PlayerProfileStoryProvider({
  children
}: {
  children: ReactNode
}) {
  const queryClient = useQueryClient()

  useEffect(() => {
    queryClient.setQueryData(PLAYER_CLOUD_STATE_QUERY_KEY, profileStoryState)

    return () => {
      queryClient.removeQueries({ queryKey: PLAYER_CLOUD_STATE_QUERY_KEY })
    }
  }, [queryClient])

  return <>{children}</>
}
