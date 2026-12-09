import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import { Button } from '../Button'
import { Input } from '../Input'

import './SearchField.style.css'

type SearchFieldProps = {
  id: string
  label: string
  value: string
  placeholder: string
  onChange: (value: string) => void
  onClear?: () => void
  clearLabel?: string
}

export function SearchField({
  id,
  label,
  value,
  placeholder,
  onChange,
  onClear,
  clearLabel
}: SearchFieldProps) {
  return (
    <div className="search-field">
      <FaMagnifyingGlass className="search-field-icon" aria-hidden="true" />
      <Input
        id={id}
        label={label}
        type="search"
        className="search-field-input"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
      />
      {value && onClear && (
        <Button
          type="button"
          className="search-field-clear"
          aria-label={clearLabel}
          title={clearLabel}
          onClick={onClear}
        >
          <FaXmark aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
