import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionScreen } from '@/Components/pages/DigimonCollectionScreen'

const meta = {
  title: 'Components/pages/DigimonCollectionScreen',
  component: DigimonCollectionScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onBack: () => undefined,
    onSelect: () => undefined
  }
}
