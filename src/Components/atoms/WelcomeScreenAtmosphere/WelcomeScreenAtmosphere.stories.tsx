import { WelcomeScreenAtmosphere } from './WelcomeScreenAtmosphere.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Onboarding/WelcomeScreenAtmosphere',
  component: WelcomeScreenAtmosphere,
  tags: ['autodocs']
} satisfies Meta<typeof WelcomeScreenAtmosphere>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div
      style={{
        position: 'relative',
        minHeight: '640px',
        isolation: 'isolate',
        overflow: 'hidden'
      }}
    >
      <WelcomeScreenAtmosphere />
    </div>
  )
}
