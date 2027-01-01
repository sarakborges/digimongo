import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonDetailsScreenActions } from '@/Components/organisms/DigimonDetailsScreenActions/Index'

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
