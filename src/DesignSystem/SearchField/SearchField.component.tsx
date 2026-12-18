import type { InputHTMLAttributes } from 'react'

import { Button } from '../Button'
import { Input } from '../Input'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import './SearchField.style.css'

type SearchFieldProps = {
  id: string
  label: string
  value: string
  placeholder: string
  onChange: (value: string) => void
  onClear?: () => void
  clearLabel?: string
  showIcon?: boolean
  inputProps?: Pick<
    InputHTMLAttributes<HTMLInputElement>,
    'inputMode' | 'maxLength' | 'autoComplete' | 'disabled'
  >
}

export function SearchField({
  id,
  label,
  value,
  placeholder,
  onChange,
  onClear,
  clearLabel,
  showIcon = true,
  inputProps
}: SearchFieldProps) {
  return (
    <div
      className={
        showIcon ? 'search-field' : 'search-field search-field-no-icon'
      }
    >
      {showIcon && (
        <FaMagnifyingGlass className="search-field-icon" aria-hidden="true" />
      )}
      <Input
        id={id}
        label={label}
        type="search"
        className="search-field-input"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
        {...inputProps}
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
