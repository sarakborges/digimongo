export type GameScreen =
  | 'map'
  | 'menu'
  | 'collection'
  | 'details'
  | 'profile'
  | 'inventory'
  | 'encyclopedia'
  | 'research'
  | 'quests'

export type GameMenuNavigationTarget = Exclude<
  GameScreen,
  'details' | 'profile'
>
