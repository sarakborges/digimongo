import type { ComponentProps } from 'react'

import { GamePointLayer } from './GamePointLayer.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GamePointLayer/GamePointLayer',
  component: GamePointLayer,
  tags: ['autodocs']
} satisfies Meta<typeof GamePointLayer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    pointOfInterest: {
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
    dungeon: {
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
    showPoiIntroduction: true,
    showDungeonIntroduction: true,
    onCollectReward: async () => undefined,
    onDismissPoiIntroduction: () => undefined,
    onDismissDungeonIntroduction: () => undefined,
    onClosePointOfInterest: () => undefined,
    onCloseDungeon: () => undefined
  } as unknown as ComponentProps<typeof GamePointLayer>
}
