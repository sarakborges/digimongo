import type { ComponentProps } from 'react'

import { DigimonDetailsScreenActions } from './DigimonDetailsScreenActions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonDetailsScreenActions/DigimonDetailsScreenActions',
  component: DigimonDetailsScreenActions,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsScreenActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Sample value',
    onBack: () => undefined,
    onDecompose: () => undefined
  } as unknown as ComponentProps<typeof DigimonDetailsScreenActions>
}
