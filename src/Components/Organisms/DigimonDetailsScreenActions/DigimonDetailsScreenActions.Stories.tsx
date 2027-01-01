import { DigimonDetailsScreenActions } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/DigimonDetailsScreenActions',
  component: DigimonDetailsScreenActions,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsScreenActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Agumon',
    onDecompose: () => undefined
  }
}
