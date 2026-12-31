import { MenuLayer } from './MenuLayer.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/MenuLayer',
  component: MenuLayer,
  tags: ['autodocs']
} satisfies Meta<typeof MenuLayer>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
  args: {
    screen: 'menu',
    onNavigate: () => undefined,
    onLogout: () => undefined,
    notifyGameEvent: () => undefined
  }
}
