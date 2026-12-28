import type { ComponentProps } from 'react'

import { GameCollectionLayer } from './GameCollectionLayer.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameCollectionLayer/GameCollectionLayer',
  component: GameCollectionLayer,
  tags: ['autodocs']
} satisfies Meta<typeof GameCollectionLayer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    screen: 'collection',
    selectedIndex: 1,
    visibleCount: 1,
    onBack: () => undefined,
    onSelect: () => undefined,
    onVisibleIdsChange: () => undefined,
    onTrain: async () => true,
    onEvolve: async () => true,
    onRename: async () => true,
    onBackFromDetails: () => undefined,
    onDecompose: async () => true,
    onNavigate: () => undefined
  } as unknown as ComponentProps<typeof GameCollectionLayer>
}
