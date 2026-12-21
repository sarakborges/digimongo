import type { ComponentProps } from 'react'

import { DigimonDetailsScreenDialogs } from './DigimonDetailsScreenDialogs.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonDetailsScreenDialogs/DigimonDetailsScreenDialogs',
  component: DigimonDetailsScreenDialogs,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsScreenDialogs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Sample value',
    nicknameOpen: true,
    decomposeOpen: true,
    nickname: 'Agumon',
    onNicknameChange: () => undefined,
    onNicknameCancel: () => undefined,
    onNicknameSave: () => undefined,
    nicknameIsSaving: true,
    nicknameHasError: true,
    onRetryNicknameSave: async () => undefined,
    onDecomposeCancel: () => undefined,
    onDecomposeConfirm: () => undefined,
    decomposeIsSaving: true,
    decomposeHasError: true,
    onRetryDecompose: async () => undefined
  } as unknown as ComponentProps<typeof DigimonDetailsScreenDialogs>
}
