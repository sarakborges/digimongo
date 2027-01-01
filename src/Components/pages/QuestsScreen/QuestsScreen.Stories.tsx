import type { Meta, StoryObj } from '@storybook/react-vite'

import { QuestsScreen } from '@/Components/pages/QuestsScreen/QuestsScreen.Component'

const meta = {
  title: 'Components/pages/QuestsScreen',
  component: QuestsScreen,
  tags: ['autodocs']
} satisfies Meta<typeof QuestsScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
