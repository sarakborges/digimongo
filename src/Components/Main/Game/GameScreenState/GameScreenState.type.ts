export type GameScreenStateProps =
  | {
      variant: 'loading'
      message: string
    }
  | {
      variant: 'error'
      title: string
      description: string
    }
  | {
      variant: 'empty' | 'no-results'
      title: string
      description?: string
    }
