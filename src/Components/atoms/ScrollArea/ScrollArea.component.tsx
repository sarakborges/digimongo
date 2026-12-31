import '@/Components/atoms/ScrollArea/ScrollArea.style.css'
import type { ScrollAreaProps } from '@/Components/atoms/ScrollArea/ScrollArea.type'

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
