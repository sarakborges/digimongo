import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonDetailsScreenActions } from '@/Components/organisms/DigimonDetailsScreenActions'

const dialogs = {
  nicknameOpen: true,
  decomposeOpen: false,
  nickname: 'Agumon',
  setNickname: () => undefined,
  openNickname: () => undefined,
  cancelNickname: () => undefined,
  saveNickname: async () => undefined,
  retryNicknameSave: async () => undefined,
  nicknameIsSaving: false,
  nicknameHasError: false,
  openDecompose: () => undefined,
  cancelDecompose: () => undefined,
  confirmDecompose: async () => undefined,
  retryDecompose: async () => undefined,
  decomposeIsSaving: false,
  decomposeHasError: false
}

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
    onDecompose: () => undefined,
    dialogs
  }
}
