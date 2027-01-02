import type { ListViewControlsProps } from './ListViewControls.Type'
import { FaList, FaTableCells } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import './ListViewControls.Style.css'

export function ListViewControls({
  format,
  onFormatChange,
  children
}: ListViewControlsProps) {
  const viewButtonLabel = getTexts('UI_SWITCH_VIEW_FORMAT_LABEL', {
    '{{FORMAT}}': getTexts(
      format === 'table' ? 'UI_VIEW_FORMAT_LIST' : 'UI_VIEW_FORMAT_TABLE'
    )
  })

  return (
    <>
      <div className="list-view-control">
        <Button
          type="button"
          size="control"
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
      </div>
      {children}
    </>
  )
}
