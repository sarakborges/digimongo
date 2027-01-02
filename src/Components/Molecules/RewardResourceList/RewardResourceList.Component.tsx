import type {
  RewardResourceListProps
} from '@/Components/Molecules/RewardResourceList/RewardResourceList.Type'
import '@/Components/Molecules/RewardResourceList/RewardResourceList.Style.css'

export function RewardResourceList({
  entries,
  density = 'standard'
}: RewardResourceListProps) {
  if (entries.length === 0) return null

  return (
    <div className="reward-resource-list" data-density={density}>
      {entries.map((entry) => (
        <div className="reward-resource-list-entry" key={entry.label}>
          <span data-slot="resource-label">{entry.label}</span>
          <strong data-slot="resource-value">{entry.value}</strong>
        </div>
      ))}
    </div>
  )
}
