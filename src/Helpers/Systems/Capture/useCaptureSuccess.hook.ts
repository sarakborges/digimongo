import { useEffect, useRef } from 'react'

import type { DigimonEncounter } from '../../../Types'

type UseCaptureSuccessProps = {
  encounter: DigimonEncounter
  status: 'active' | 'success' | 'failed'
  noErrors: boolean
  onSuccess: (encounter: DigimonEncounter, noErrors: boolean) => void
}

export function useCaptureSuccess({
  encounter,
  status,
  noErrors,
  onSuccess
}: UseCaptureSuccessProps) {
  const successHandledRef = useRef(false)

  useEffect(() => {
    if (status !== 'success' || successHandledRef.current) return
    successHandledRef.current = true
    onSuccess(encounter, noErrors)
  }, [encounter, noErrors, onSuccess, status])
}
