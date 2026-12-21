import type { ComponentProps } from 'react'

import { DigimonDetailsClassification } from './DigimonDetailsClassification.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonDetailsClassification/DigimonDetailsClassification',
  component: DigimonDetailsClassification,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsClassification>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attribute: 'Vaccine',
    fields: ['Sample value']
  } as unknown as ComponentProps<typeof DigimonDetailsClassification>
}
