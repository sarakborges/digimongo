import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import type { GameSearchInputProps } from './GameSearchInput.type'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import './GameSearchInput.style.css'

export function GameSearchInput({
  id,
  label,
  placeholder,
  value,
  clearButtonLabel,
  onChange
}: GameSearchInputProps) {
  return (
    <div className="game-search-input">
      <Input
        id={id}
        label={label}
        icon={<FaMagnifyingGlass aria-hidden="true" />}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        trailing={
          clearButtonLabel && value ? (
            <Button
              type="button"
              size="control"
              variant="ghost"
              aria-label={clearButtonLabel}
              title={clearButtonLabel}
              onClick={() => onChange('')}
            >
              <FaXmark aria-hidden="true" />
            </Button>
          ) : undefined
        }
      />
    </div>
  )
}
