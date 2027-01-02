import type { PlayerProfileCategoryMetricGroup } from './PlayerProfileCategoryMetricGroup.Type'
import type { PlayerProfileMetricGroup } from './PlayerProfileMetricGroup.Type'

export type PlayerProfileMetricGroups = {
  metricGroups: PlayerProfileMetricGroup[]
  categoryGroups: PlayerProfileCategoryMetricGroup[]
}
