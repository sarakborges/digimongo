import '@/Components/atoms/ScrollArea/ScrollArea.Style.css'
import type { ScrollAreaProps } from '@/Components/atoms/ScrollArea/ScrollArea.Type'

export function ScrollArea({
  children,
  ...attributes
}: ScrollAreaProps) {
  return (
    <div {...attributes} className="scroll-area">
      {children}
    </div>
  )
}
