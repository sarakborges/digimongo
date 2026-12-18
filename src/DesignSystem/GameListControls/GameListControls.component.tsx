import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { Button } from '../Button'
import { FaList, FaTableCells } from 'react-icons/fa6'

import './GameListControls.style.css'

export type GameListSortOption = {
  value: string
  label: string
  icon: ReactNode
}

type GameListControlsProps = {
  format: 'table' | 'list'
  sortValue: string
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption[]
  sortMenuLabel: string
  viewButtonLabel: string
  sortButtonLabel: string
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (value: string) => void
}

export function GameListControls({
  format,
  sortValue,
  sortDirection,
  sortOptions,
  sortMenuLabel,
  viewButtonLabel,
  sortButtonLabel,
  onFormatChange,
  onSortChange
}: GameListControlsProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const controlsRef = useRef<HTMLDivElement | null>(null)
  const selectedOption = sortOptions.find(
    (option) => option.value === sortValue
  )

  useEffect(() => {
    if (!menuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !controlsRef.current?.contains(event.target)
      ) {
        setMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <div className="game-list-controls" ref={controlsRef}>
      <Button
        type="button"
        size="control"
        className="game-list-controls-view"
        aria-label={viewButtonLabel}
        title={viewButtonLabel}
        onClick={() => onFormatChange(format === 'table' ? 'list' : 'table')}
      >
        {format === 'table' ? (
          <FaList aria-hidden="true" />
        ) : (
          <FaTableCells aria-hidden="true" />
        )}
      </Button>
      <Button
        type="button"
        size="control"
        className="game-list-controls-sort"
        aria-label={sortButtonLabel}
        title={sortButtonLabel}
        aria-haspopup="menu"
        aria-controls="game-list-sort-menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {selectedOption?.icon}
        <span className="game-list-controls-direction" aria-hidden="true">
          {sortDirection === 'ascending' ? '↑' : '↓'}
        </span>
      </Button>
      {menuOpen && (
        <div
          className="game-list-controls-menu"
          id="game-list-sort-menu"
          role="menu"
          aria-label={sortMenuLabel}
        >
          {sortOptions.map((option) => (
            <Button
              key={option.value}
              type="button"
              variant="ghost"
              className="game-list-controls-option"
              role="menuitemradio"
              aria-checked={option.value === sortValue}
              onClick={() => {
                onSortChange(option.value)
                setMenuOpen(false)
              }}
            >
              <span>{option.icon}</span>
              <span>{option.label}</span>
              {option.value === sortValue && (
                <span
                  className="game-list-controls-option-direction"
                  aria-hidden="true"
                >
                  {sortDirection === 'ascending' ? '↑' : '↓'}
                </span>
              )}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
