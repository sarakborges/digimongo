import { getTexts } from '@/Helpers/Language'

import '@/Components/molecules/CaptureRewardsResourceList/CaptureRewardsResourceList.style.css'
import type { CaptureRewardsResourceListProps } from '@/Components/molecules/CaptureRewardsResourceList/CaptureRewardsResourceList.type'

export function CaptureRewardsResourceList({
  entries,
  patternName,
  density = 'standard'
}: CaptureRewardsResourceListProps) {
  if (entries.length === 0 && !patternName) return null

  return (
    <>
      {entries.length > 0 && (
        <div
          className="capture-rewards-list-resources"
          data-density={density}
        >
          {entries.map((entry) => (
            <div className="capture-rewards-list-resource" key={entry.label}>
              <span data-slot="resource-label">{entry.label}</span>
              <strong data-slot="resource-value">{entry.value}</strong>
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
