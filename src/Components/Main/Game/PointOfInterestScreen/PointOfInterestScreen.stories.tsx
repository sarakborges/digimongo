import type { ComponentProps } from 'react'

import { PointOfInterestScreen } from './PointOfInterestScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PointOfInterestScreen/PointOfInterestScreen',
  component: PointOfInterestScreen,
  tags: ['autodocs']
} satisfies Meta<typeof PointOfInterestScreen>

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
    onCollectReward: async () => undefined,
    onClose: () => undefined
  } as unknown as ComponentProps<typeof PointOfInterestScreen>
}
