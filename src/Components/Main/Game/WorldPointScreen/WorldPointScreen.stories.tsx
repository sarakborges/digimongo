import type { ComponentProps } from 'react'

import { WorldPointScreen } from './WorldPointScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/WorldPointScreen/WorldPointScreen',
  component: WorldPointScreen,
  tags: ['autodocs']
} satisfies Meta<typeof WorldPointScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    variant: 'access-point',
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
    }
  } as unknown as ComponentProps<typeof WorldPointScreen>
}
