import type { ComponentProps } from 'react'

import { DigimonClassification } from './DigimonClassification.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/molecules/DigimonClassification/DigimonClassification',
  component: DigimonClassification,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonClassification>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attribute: 'Vaccine',
    fields: ['Sample value']
  } as unknown as ComponentProps<typeof DigimonClassification>
}
