import { useId, useState } from 'react'

import { FaChevronDown, FaChevronRight } from 'react-icons/fa6'

import '@/Components/molecules/CollapsibleListGroup/CollapsibleListGroup.style.css'
import type { CollapsibleListGroupProps } from '@/Components/molecules/CollapsibleListGroup/CollapsibleListGroup.type'

export function CollapsibleListGroup({
  label,
  children
}: CollapsibleListGroupProps) {
  const [expanded, setExpanded] = useState(true)
  const contentId = useId()

  return (
    <section className="collapsible-list-group" aria-label={label}>
      {label && (
        <h2 className="collapsible-list-group-heading">
          <button
            type="button"
            id={contentId + '-toggle'}
            className="collapsible-list-group-title"
            aria-expanded={expanded}
            aria-controls={contentId}
            onClick={() => setExpanded((current) => !current)}
          >
            <span>{label}</span>
            {expanded ? (
              <FaChevronDown data-slot="toggle-icon" aria-hidden="true" />
            ) : (
              <FaChevronRight data-slot="toggle-icon" aria-hidden="true" />
            )}
          </button>
        </h2>
      )}
      <div
        id={contentId}
        className="collapsible-list-group-content"
        hidden={!expanded}
      >
        {children}
      </div>
    </section>
  )
}
