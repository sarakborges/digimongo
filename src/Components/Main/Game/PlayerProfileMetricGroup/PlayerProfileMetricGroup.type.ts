import type { ReactNode } from 'react'

export type PlayerProfileMetricGroupProps = {
  title: string
  children: ReactNode
  variant?: 'summary' | 'categories'
}
