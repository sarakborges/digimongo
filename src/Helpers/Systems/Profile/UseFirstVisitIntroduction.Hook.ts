import { useCallback } from 'react'

import { usePlayerProfile } from './UsePlayerProfile.Hook'

export function useFirstVisitIntroduction(pageId: string) {
  const { profile, markPageSeen } = usePlayerProfile()
  const handleContinue = useCallback(() => {
    void markPageSeen(pageId)
  }, [markPageSeen, pageId])

  return {
    showIntroduction: !profile?.seenPages.includes(pageId),
    handleContinue
  }
}
