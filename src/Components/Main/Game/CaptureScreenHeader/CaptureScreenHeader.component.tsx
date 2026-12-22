import { getTexts } from '../../../../Helpers/Language'

import './CaptureScreenHeader.style.css'

type CaptureScreenHeaderProps = {
  name: string
  cp: number | null
}

export function CaptureScreenHeader({ name, cp }: CaptureScreenHeaderProps) {
  return (
    <header className="capture-screen-header">
      <div className="capture-screen-identity">
        <h1 className="capture-screen-name">{name}</h1>
        <span className="game-cp">
          {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
        </span>
      </div>
    </header>
  )
}
