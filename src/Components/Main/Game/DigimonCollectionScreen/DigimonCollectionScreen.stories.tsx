import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen/DigimonCollectionScreen.component'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionScreen/DigimonCollectionScreen',
  component: DigimonCollectionScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onBack: () => undefined,
    onSelect: () => undefined,
    onVisibleDigimonIdsChange: () => undefined
  } as unknown as ComponentProps<typeof DigimonCollectionScreen>
}
