import type { HTMLAttributes } from 'react'

export type GameScreenContentPanelProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  variant?:
    | 'capture-success'
    | 'loading'
    | 'quests'
    | 'research'
    | 'friend-profile'
  animation?: 'slide-in'
}
