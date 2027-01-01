import { useId } from 'react'

import type { HeaderSearchProps } from './HeaderSearch.Type'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button/Index'
import { Input } from '@/DesignSystem/Input/Index'

import './HeaderSearch.Style.css'

export function HeaderSearch({
  label,
  placeholder,
  value,
  clearLabel,
  onChange
}: HeaderSearchProps) {
  const id = useId()

  return (
    <div className="header-search">
      <Input
        id={id}
        label={label}
        icon={<FaMagnifyingGlass aria-hidden="true" />}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        trailing={
          value && clearLabel ? (
            <Button
              type="button"
              size="control"
              variant="ghost"
              aria-label={clearLabel}
              title={clearLabel}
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
