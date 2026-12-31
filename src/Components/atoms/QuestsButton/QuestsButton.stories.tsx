import type { Meta, StoryObj } from '@storybook/react-vite'

import { QuestsButton } from '@/Components/atoms/QuestsButton'

const meta = {
  title: 'Components/atoms/QuestsButton',
  component: QuestsButton,
  tags: ['autodocs']
} satisfies Meta<typeof QuestsButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onClick: () => undefined
  }
}
