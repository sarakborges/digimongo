import type { ComponentProps } from 'react'

import { QuestsScreen } from './QuestsScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/QuestsScreen/QuestsScreen',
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
  } as unknown as ComponentProps<typeof QuestsScreen>
}
