import { DigitalEncyclopediaScreen } from './DigitalEncyclopediaScreen.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/DigitalEncyclopediaScreen',
  component: DigitalEncyclopediaScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
