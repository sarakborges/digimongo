import { GameScreenScrollArea } from '../GameScreenScrollArea'
import type { DigimonDetailsScrollAreaProps } from './DigimonDetailsScrollArea.type'

import './DigimonDetailsScrollArea.style.css'

export function DigimonDetailsScrollArea({
  children
}: DigimonDetailsScrollAreaProps) {
  return <GameScreenScrollArea gutter="medium">{children}</GameScreenScrollArea>
}
