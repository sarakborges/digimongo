import { MenuOptions } from './MenuOptions.Component'
import type { MenuOptionsProps } from './MenuOptions.Type'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/MenuOptions',
  component: MenuOptions,
  tags: ['autodocs']
} satisfies Meta<typeof MenuOptions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onOpenLogout: () => undefined
  }
}
