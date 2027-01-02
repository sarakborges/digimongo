import type { ScrollAreaProps } from './ScrollArea.Type'

import './ScrollArea.Style.css'

export function ScrollArea({ children, ...attributes }: ScrollAreaProps) {
  return (
    <div {...attributes} className="scroll-area">
      {children}
    </div>
  )
}
