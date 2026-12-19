import { getTexts } from '../../../../Helpers/Language'

import './CaptureRewardsResourceList.style.css'

type CaptureRewardsResourceEntry = {
  label: string
  value: string
}

type CaptureRewardsResourceListProps = {
  entries: CaptureRewardsResourceEntry[]
  patternName?: string
}

export function CaptureRewardsResourceList({
  entries,
  patternName
}: CaptureRewardsResourceListProps) {
  if (entries.length === 0 && !patternName) return null

  return (
    <>
      {entries.length > 0 && (
        <div className="capture-rewards-list-resources">
          {entries.map((entry) => (
            <div className="capture-rewards-list-resource" key={entry.label}>
              <span>{entry.label}</span>
              <strong>{entry.value}</strong>
            </div>
          ))}
        </div>
      )}
      {patternName && (
        <div className="capture-rewards-list-pattern">
          {getTexts('GAME_CAPTURE_PATTERN_ACQUIRED', {
            '{{NAME}}': patternName
          })}
        </div>
      )}
    </>
  )
}
