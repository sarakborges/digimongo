import { QuestsScreen } from './QuestsScreen.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/QuestsScreen',
  component: QuestsScreen,
  tags: ['autodocs']
} satisfies Meta<typeof QuestsScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
