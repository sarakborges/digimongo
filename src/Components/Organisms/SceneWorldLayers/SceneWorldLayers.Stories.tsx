import { SceneWorldLayers } from './Index'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/SceneWorldLayers',
  component: SceneWorldLayers,
  tags: ['autodocs'],
  beforeEach: () => {
    useWorldInteractionStore.getState().reset()
    return () => useWorldInteractionStore.getState().reset()
  }
} satisfies Meta<typeof SceneWorldLayers>

export default meta
type Story = StoryObj<typeof meta>

export const ReadyMap: Story = {}
