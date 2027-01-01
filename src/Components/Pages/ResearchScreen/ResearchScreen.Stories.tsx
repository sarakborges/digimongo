import { ResearchScreen } from './ResearchScreen.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/ResearchScreen',
  component: ResearchScreen,
  tags: ['autodocs']
} satisfies Meta<typeof ResearchScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
