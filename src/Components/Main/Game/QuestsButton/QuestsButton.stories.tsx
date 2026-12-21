import type { ComponentProps } from 'react'

import { QuestsButton } from './QuestsButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/QuestsButton/QuestsButton',
  component: QuestsButton,
  tags: ['autodocs']
} satisfies Meta<typeof QuestsButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onClick: () => undefined
  } as unknown as ComponentProps<typeof QuestsButton>
}
