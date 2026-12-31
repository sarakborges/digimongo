import type { Meta, StoryObj } from '@storybook/react-vite'

import { QuestsScreen } from '@/Components/pages/QuestsScreen/QuestsScreen.component'

const meta = {
  title: 'Components/pages/QuestsScreen',
  component: QuestsScreen,
  tags: ['autodocs']
} satisfies Meta<typeof QuestsScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    showIntroduction: true,
    onDismissIntroduction: () => undefined,
    onClose: () => undefined
  }
}
