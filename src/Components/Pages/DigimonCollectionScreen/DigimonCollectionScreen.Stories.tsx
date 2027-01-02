import { DigimonCollectionScreen } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/DigimonCollectionScreen',
  component: DigimonCollectionScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
