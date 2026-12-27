import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'
import type { HeaderSearchProps } from '@/DesignSystem/HeaderSearch/HeaderSearch.type'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import '@/DesignSystem/HeaderSearch/HeaderSearch.style.css'

export function HeaderSearch({
  id,
  label,
  placeholder,
  value,
  clearLabel,
  onChange
}: HeaderSearchProps) {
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
