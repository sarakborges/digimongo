import { useId, useState } from 'react'
import { FaChevronDown, FaChevronRight } from 'react-icons/fa6'

import type {
  GameListGroupProps
} from '@/Components/Main/Game/GameListGroup/GameListGroup.type'
import '@/Components/Main/Game/GameListGroup/GameListGroup.style.css'

export function GameListGroup({ label, children }: GameListGroupProps) {
  const [expanded, setExpanded] = useState(true)
  const contentId = useId()

  return (
    <section className="game-list-group" aria-label={label}>
      {label && (
        <h2 className="game-list-group-heading">
          <button
            type="button"
            id={contentId + '-toggle'}
            className="game-list-group-title"
            aria-expanded={expanded}
            aria-controls={contentId}
            onClick={() => setExpanded((current) => !current)}
          >
            <span>{label}</span>
            {expanded ? (
              <FaChevronDown
                data-slot="toggle-icon"
                aria-hidden="true"
              />
            ) : (
              <FaChevronRight
                data-slot="toggle-icon"
                aria-hidden="true"
              />
            )}
          </button>
        </h2>
      )}
      <div
        id={contentId}
        className="game-list-group-content"
        hidden={!expanded}
      >
        {children}
      </div>
    </section>
  )
}
