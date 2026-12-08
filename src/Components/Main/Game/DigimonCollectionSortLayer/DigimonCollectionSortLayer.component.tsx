import type { AnimationEvent, RefObject } from 'react'

import type {
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod
} from '../../../../Types'
import { DigimonCollectionSortMenu } from '../DigimonCollectionSortMenu'
import { DigimonCollectionSortTrigger } from '../DigimonCollectionSortTrigger'

import './DigimonCollectionSortLayer.style.css'

type DigimonCollectionSortLayerProps = {
  open: boolean
  closing: boolean
  menuRef: RefObject<HTMLDivElement | null>
  method: DigimonCollectionSortMethod
  direction: DigimonCollectionSortDirection
  methodLabel: string
  directionLabel: string
  onMethodChange: (method: DigimonCollectionSortMethod) => void
  onAnimationEnd: (event: AnimationEvent<HTMLDivElement>) => void
  onOpen: () => void
  onClose: () => void
}

export function DigimonCollectionSortLayer({
  open,
  closing,
  menuRef,
  method,
  direction,
  methodLabel,
  directionLabel,
  onMethodChange,
  onAnimationEnd,
  onOpen,
  onClose
}: DigimonCollectionSortLayerProps) {
  return (
    <div className="digimon-collection-screen-sort" ref={menuRef}>
      {open ? (
        <DigimonCollectionSortMenu
          sortMethod={method}
          sortDirection={direction}
          sortDirectionLabel={directionLabel}
          closing={closing}
          onSelect={onMethodChange}
          onClose={onClose}
          onAnimationEnd={onAnimationEnd}
        />
      ) : (
        <DigimonCollectionSortTrigger
          sortMethod={method}
          sortDirection={direction}
          sortLabel={methodLabel}
          sortDirectionLabel={directionLabel}
          onClick={onOpen}
        />
      )}
    </div>
  )
}
