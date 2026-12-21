import type { ComponentProps } from 'react'

import { DungeonScreen } from './DungeonScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DungeonScreen/DungeonScreen',
  component: DungeonScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DungeonScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    point: {
      id: 'sample-id',
      name: 'Agumon',
      category: 'Sample value',
      categoryValue: 'Sample value',
      available: true,
      osmUrl: 'Sample value',
      latitude: 1,
      longitude: 1,
      tags: {}
    },
    showIntroduction: true,
    onDismissIntroduction: () => undefined,
    onClose: () => undefined
  } as unknown as ComponentProps<typeof DungeonScreen>
}
