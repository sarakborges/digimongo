import { createContext } from 'react'

export const ModalPortalTargetContext = createContext<
  HTMLDivElement | null | undefined
>(undefined)
