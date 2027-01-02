import type { CapturedDigimon } from '@/Types/Index'

import type { SortedItemGroup } from '@/Helpers/Systems/Sorting/SortedItemGroup.Type'

export type CapturedDigimonListProps = {
  groups: readonly SortedItemGroup<CapturedDigimon>[]
  displayFormat: 'table' | 'list'
  searchTerm: string
  collectionCount: number
  onSearchChange: (value: string) => void
}
